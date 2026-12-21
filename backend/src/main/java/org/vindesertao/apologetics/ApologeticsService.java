package org.vindesertao.apologetics;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.NotFoundException;
import org.vindesertao.audit.AuditService;
import org.vindesertao.auth.CurrentUser;

import java.text.Normalizer;
import java.time.OffsetDateTime;
import java.util.*;
import java.util.stream.Collectors;

@ApplicationScoped
public class ApologeticsService {
    @Inject ObjectMapper mapper;
    @Inject CurrentUser currentUser;
    @Inject AuditService auditService;

    public List<ApologeticsDtos.CategoryResponse> categories(boolean admin) {
        return ApologeticsCategory.<ApologeticsCategory>list("order by displayOrder, name").stream()
                .map(category -> new ApologeticsDtos.CategoryResponse(
                        category.id, category.slug, category.name, category.description, category.displayOrder,
                        admin ? ApologeticsObjection.count("category.id", category.id)
                                : ApologeticsObjection.count("category.id = ?1 and status = ?2", category.id, ContentStatus.PUBLISHED)))
                .filter(category -> admin || category.objectionCount() > 0)
                .toList();
    }

    public List<ApologeticsDtos.ObjectionSummary> search(String query, Long categoryId, boolean admin,
                                                          ContentStatus status, boolean favoritesOnly) {
        List<ApologeticsObjection> rows = admin
                ? ApologeticsObjection.list("order by question")
                : ApologeticsObjection.list("status = ?1 order by question", ContentStatus.PUBLISHED);
        Set<Long> favorites = favoriteIds();
        String needle = normalize(query);
        return rows.stream()
                .filter(row -> categoryId == null || row.category.id.equals(categoryId))
                .filter(row -> status == null || row.status == status)
                .filter(row -> !favoritesOnly || favorites.contains(row.id))
                .map(row -> Map.entry(row, relevance(row, needle)))
                .filter(entry -> needle.isBlank() || entry.getValue() > 0)
                .sorted(Comparator.<Map.Entry<ApologeticsObjection, Integer>>comparingInt(Map.Entry::getValue).reversed()
                        .thenComparing(entry -> entry.getKey().question))
                .map(entry -> summary(entry.getKey(), favorites.contains(entry.getKey().id), entry.getValue()))
                .toList();
    }

    @Transactional
    public ApologeticsDtos.ObjectionResponse get(String slug, boolean admin, boolean recordHistory) {
        ApologeticsObjection row = ApologeticsObjection.<ApologeticsObjection>find("slug", slug).firstResultOptional()
                .orElseThrow(() -> new NotFoundException("Objeção não encontrada."));
        if (!admin && row.status != ContentStatus.PUBLISHED) throw new NotFoundException("Objeção não encontrada.");
        if (recordHistory) recordHistory(row);
        return response(row, admin);
    }

    public List<ApologeticsDtos.ObjectionSummary> history() {
        var user = currentUser.entity();
        Set<Long> favorites = favoriteIds();
        return ApologeticsStudyHistory.<ApologeticsStudyHistory>list("user.id = ?1 order by viewedAt desc", user.id).stream()
                .filter(item -> item.objection.status == ContentStatus.PUBLISHED)
                .limit(50)
                .map(item -> summary(item.objection, favorites.contains(item.objection.id), 0))
                .toList();
    }

    @Transactional
    public boolean toggleFavorite(Long objectionId) {
        var user = currentUser.entity();
        ApologeticsObjection objection = published(objectionId);
        var existing = ApologeticsFavorite.<ApologeticsFavorite>find("user.id = ?1 and objection.id = ?2", user.id, objectionId).firstResultOptional();
        if (existing.isPresent()) {
            existing.get().delete();
            return false;
        }
        ApologeticsFavorite favorite = new ApologeticsFavorite();
        favorite.user = user;
        favorite.objection = objection;
        favorite.createdAt = OffsetDateTime.now();
        favorite.persist();
        return true;
    }

    @Transactional
    public ApologeticsDtos.CategoryResponse saveCategory(Long id, ApologeticsDtos.CategoryRequest request) {
        ApologeticsCategory category = id == null ? new ApologeticsCategory() : ApologeticsCategory.findById(id);
        if (category == null) throw new NotFoundException("Categoria não encontrada.");
        category.name = request.name().trim();
        category.slug = uniqueCategorySlug(slug(request.slug() == null ? request.name() : request.slug()), id);
        category.description = request.description();
        category.displayOrder = request.displayOrder() == null ? 0 : request.displayOrder();
        if (id == null) category.persist();
        return categories(true).stream().filter(item -> item.id().equals(category.id)).findFirst().orElseThrow();
    }

    @Transactional
    public ApologeticsDtos.ObjectionResponse save(Long id, ApologeticsDtos.ObjectionRequest request) {
        ApologeticsCategory category = ApologeticsCategory.findById(request.categoryId());
        if (category == null) throw new IllegalArgumentException("Categoria inválida.");
        ApologeticsObjection row = id == null ? new ApologeticsObjection() : ApologeticsObjection.findById(id);
        if (row == null) throw new NotFoundException("Objeção não encontrada.");
        ContentStatus previousStatus = row.status;
        validateTransition(previousStatus, request);
        row.category = category;
        row.question = request.question().trim();
        row.slug = uniqueObjectionSlug(slug(request.slug() == null ? request.question() : request.slug()), id);
        row.questionVariations = json(request.questionVariations());
        row.keywords = json(request.keywords());
        row.quickAnswer = request.quickAnswer().trim();
        row.fullAnswer = request.fullAnswer().trim();
        row.practicalExample = request.practicalExample();
        row.suggestedDialogue = request.suggestedDialogue();
        row.continuationQuestion = request.continuationQuestion();
        row.pastoralGuidance = request.pastoralGuidance();
        row.doctrinalReferences = json(request.doctrinalReferences());
        row.status = request.status();
        OffsetDateTime now = OffsetDateTime.now();
        if (id == null) row.createdAt = now;
        row.updatedAt = now;
        row.updatedBy = currentUser.entity().email;
        if (id == null) row.persist();
        replaceScriptures(row, request.scriptures());
        replaceRelations(row, request.relatedObjectionIds());
        auditService.log(id == null ? "CREATE" : "UPDATE", "APOLOGETICS_OBJECTION", row.id,
                previousStatus == null ? null : previousStatus.name(), row.status.name());
        return response(row, true);
    }

    @Transactional
    public void delete(Long id) {
        ApologeticsObjection row = ApologeticsObjection.findById(id);
        if (row == null) throw new NotFoundException("Objeção não encontrada.");
        ObjectionRelation.delete("source.id = ?1 or target.id = ?1", id);
        ScripturePassage.delete("objection.id", id);
        ApologeticsFavorite.delete("objection.id", id);
        ApologeticsStudyHistory.delete("objection.id", id);
        row.delete();
        auditService.log("DELETE", "APOLOGETICS_OBJECTION", id, row.status.name(), null);
    }

    @Transactional
    public ApologeticsDtos.ImportResult importContent(ApologeticsDtos.ImportRequest request) {
        int created = 0, updated = 0;
        List<String> warnings = new ArrayList<>();
        for (var item : request.objections() == null ? List.<ApologeticsDtos.ObjectionRequest>of() : request.objections()) {
            String candidate = slug(item.slug() == null ? item.question() : item.slug());
            ApologeticsObjection existing = ApologeticsObjection.<ApologeticsObjection>find("slug", candidate).firstResult();
            try {
                save(existing == null ? null : existing.id, item);
                if (existing == null) created++; else updated++;
            } catch (RuntimeException exception) {
                warnings.add(item.question() + ": " + exception.getMessage());
            }
        }
        return new ApologeticsDtos.ImportResult(created, updated, warnings);
    }

    public List<ApologeticsDtos.ObjectionResponse> exportContent() {
        return ApologeticsObjection.<ApologeticsObjection>list("order by id").stream().map(row -> response(row, true)).toList();
    }

    private ApologeticsDtos.ObjectionResponse response(ApologeticsObjection row, boolean admin) {
        List<ApologeticsDtos.ScriptureResponse> scriptures = ScripturePassage.<ScripturePassage>list("objection.id = ?1 order by displayOrder, id", row.id).stream()
                .map(item -> new ApologeticsDtos.ScriptureResponse(item.id, item.book, item.chapter, item.verses,
                        item.translation, item.translationLicense, item.text, item.explanation, item.displayOrder)).toList();
        List<ApologeticsDtos.RelatedObjection> related = ObjectionRelation.<ObjectionRelation>list("source.id = ?1 order by displayOrder, id", row.id).stream()
                .map(item -> item.target)
                .filter(target -> admin || target.status == ContentStatus.PUBLISHED)
                .map(target -> new ApologeticsDtos.RelatedObjection(target.id, target.slug, target.question, target.category.name)).toList();
        List<Long> relatedIds = related.stream().map(ApologeticsDtos.RelatedObjection::id).toList();
        return new ApologeticsDtos.ObjectionResponse(row.id, row.slug, row.category.id, row.category.name, row.question,
                strings(row.questionVariations), strings(row.keywords), row.quickAnswer, row.fullAnswer, scriptures,
                row.practicalExample, row.suggestedDialogue, row.continuationQuestion, relatedIds, related, row.pastoralGuidance,
                strings(row.doctrinalReferences), row.status, favoriteIds().contains(row.id), row.createdAt, row.updatedAt, row.updatedBy);
    }

    private void replaceScriptures(ApologeticsObjection row, List<ApologeticsDtos.ScriptureRequest> values) {
        ScripturePassage.delete("objection.id", row.id);
        int index = 0;
        for (var value : values == null ? List.<ApologeticsDtos.ScriptureRequest>of() : values) {
            ScripturePassage item = new ScripturePassage();
            item.objection = row; item.book = value.book(); item.chapter = value.chapter(); item.verses = value.verses();
            item.translation = value.translation(); item.translationLicense = value.translationLicense();
            item.text = value.text(); item.explanation = value.explanation();
            item.displayOrder = value.displayOrder() == null ? index++ : value.displayOrder();
            item.persist();
        }
    }

    private void replaceRelations(ApologeticsObjection row, List<Long> ids) {
        ObjectionRelation.delete("source.id", row.id);
        int order = 0;
        for (Long targetId : ids == null ? List.<Long>of() : new LinkedHashSet<>(ids)) {
            if (targetId == null || targetId.equals(row.id)) continue;
            ApologeticsObjection target = ApologeticsObjection.findById(targetId);
            if (target == null) throw new IllegalArgumentException("Relacionamento aponta para objeção inexistente: " + targetId);
            ObjectionRelation relation = new ObjectionRelation();
            relation.source = row; relation.target = target; relation.displayOrder = order++; relation.persist();
        }
    }

    private void recordHistory(ApologeticsObjection row) {
        var user = currentUser.entity();
        ApologeticsStudyHistory item = ApologeticsStudyHistory.<ApologeticsStudyHistory>find("user.id = ?1 and objection.id = ?2", user.id, row.id).firstResult();
        if (item == null) { item = new ApologeticsStudyHistory(); item.user = user; item.objection = row; item.viewCount = 0; item.persist(); }
        item.viewCount++; item.viewedAt = OffsetDateTime.now();
    }

    private Set<Long> favoriteIds() {
        var user = currentUser.entity();
        return ApologeticsFavorite.<ApologeticsFavorite>list("user.id", user.id).stream().map(item -> item.objection.id).collect(Collectors.toSet());
    }

    private ApologeticsObjection published(Long id) {
        ApologeticsObjection row = ApologeticsObjection.findById(id);
        if (row == null || row.status != ContentStatus.PUBLISHED) throw new NotFoundException("Objeção não encontrada.");
        return row;
    }

    private ApologeticsDtos.ObjectionSummary summary(ApologeticsObjection row, boolean favorite, int relevance) {
        return new ApologeticsDtos.ObjectionSummary(row.id, row.slug, row.category.id, row.category.name,
                row.question, row.quickAnswer, row.status, favorite, relevance);
    }

    private int relevance(ApologeticsObjection row, String needle) {
        if (needle.isBlank()) return 1;
        int score = 0;
        String question = normalize(row.question);
        if (question.equals(needle)) score += 100;
        if (question.contains(needle)) score += 50;
        for (String variation : strings(row.questionVariations)) if (normalize(variation).contains(needle) || needle.contains(normalize(variation))) score += 35;
        for (String keyword : strings(row.keywords)) if (needle.contains(normalize(keyword)) || normalize(keyword).contains(needle)) score += 15;
        if (normalize(row.category.name).contains(needle)) score += 10;
        if (normalize(row.quickAnswer).contains(needle)) score += 5;
        for (String token : needle.split(" ")) if (token.length() > 2 && (question.contains(token) || normalize(row.keywords).contains(token))) score += 2;
        return score;
    }

    private void validateTransition(ContentStatus from, ApologeticsDtos.ObjectionRequest request) {
        ContentStatus to = request.status();
        if (to == ContentStatus.PUBLISHED && from != ContentStatus.APPROVED && from != ContentStatus.PUBLISHED)
            throw new IllegalArgumentException("Apenas conteúdo aprovado pode ser publicado.");
        if (to == ContentStatus.APPROVED && (from == null || (from != ContentStatus.THEOLOGICAL_REVIEW && from != ContentStatus.APPROVED)))
            throw new IllegalArgumentException("O conteúdo precisa passar pela revisão teológica antes da aprovação.");
        if (to == ContentStatus.APPROVED || to == ContentStatus.PUBLISHED) {
            if (request.scriptures() == null || request.scriptures().isEmpty())
                throw new IllegalArgumentException("Conteúdo aprovado precisa de ao menos uma passagem bíblica integral e conferida.");
            if (blank(request.practicalExample()) || blank(request.suggestedDialogue()) || blank(request.continuationQuestion()) || blank(request.pastoralGuidance()))
                throw new IllegalArgumentException("Preencha exemplo, diálogo, continuidade e cuidados pastorais antes de aprovar.");
            boolean invalidPassage = request.scriptures().stream().anyMatch(item -> blank(item.text()) || blank(item.translation())
                    || blank(item.translationLicense()) || blank(item.explanation()));
            if (invalidPassage)
                throw new IllegalArgumentException("Cada passagem precisa de texto integral, tradução, licença e explicação contextual.");
        }
    }

    private String uniqueObjectionSlug(String base, Long id) {
        String value = base; int suffix = 2;
        while (id == null ? ApologeticsObjection.count("slug", value) > 0 : ApologeticsObjection.count("slug = ?1 and id <> ?2", value, id) > 0) value = base + "-" + suffix++;
        return value;
    }

    private String uniqueCategorySlug(String base, Long id) {
        String value = base; int suffix = 2;
        while (id == null ? ApologeticsCategory.count("slug", value) > 0 : ApologeticsCategory.count("slug = ?1 and id <> ?2", value, id) > 0) value = base + "-" + suffix++;
        return value;
    }

    private boolean blank(String value) { return value == null || value.isBlank(); }

    private String json(List<String> values) {
        try { return mapper.writeValueAsString(values == null ? List.of() : values.stream().filter(Objects::nonNull).map(String::trim).filter(v -> !v.isBlank()).toList()); }
        catch (Exception exception) { throw new IllegalArgumentException("Lista inválida.", exception); }
    }

    private List<String> strings(String value) {
        try { return value == null || value.isBlank() ? List.of() : mapper.readValue(value, new TypeReference<>() {}); }
        catch (Exception ignored) { return Arrays.stream(Optional.ofNullable(value).orElse("").split("[,;|]" )).map(String::trim).filter(v -> !v.isBlank()).toList(); }
    }

    private String slug(String value) {
        String result = normalize(value).replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
        return result.isBlank() ? "objecao" : result.substring(0, Math.min(110, result.length()));
    }

    private String normalize(String value) {
        return Normalizer.normalize(Optional.ofNullable(value).orElse(""), Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "").toLowerCase(Locale.ROOT).trim();
    }
}
