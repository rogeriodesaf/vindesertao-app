package org.vindesertao.apologetics;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.OffsetDateTime;
import java.util.List;

public final class ApologeticsDtos {
    private ApologeticsDtos() {}

    public record CategoryResponse(Long id, String slug, String name, String description, Integer displayOrder, long objectionCount) {}

    public record ScriptureRequest(
            @NotBlank String book, @NotBlank String chapter, @NotBlank String verses,
            @NotBlank String translation, @NotBlank String translationLicense,
            @NotBlank String text, @NotBlank String explanation, Integer displayOrder) {}

    public record ScriptureResponse(Long id, String book, String chapter, String verses,
                                    String translation, String translationLicense, String text,
                                    String explanation, Integer displayOrder) {}

    public record ObjectionSummary(Long id, String slug, Long categoryId, String categoryName,
                                   String question, String quickAnswer, ContentStatus status,
                                   boolean favorite, int relevance) {}

    public record RelatedObjection(Long id, String slug, String question, String categoryName) {}

    public record ObjectionResponse(
            Long id, String slug, Long categoryId, String categoryName, String question,
            List<String> questionVariations, List<String> keywords, String quickAnswer,
            String fullAnswer, List<ScriptureResponse> scriptures, String practicalExample,
            String suggestedDialogue, String continuationQuestion,
            List<Long> relatedObjectionIds, List<RelatedObjection> relatedObjections, String pastoralGuidance,
            List<String> doctrinalReferences, ContentStatus status, boolean favorite,
            OffsetDateTime createdAt, OffsetDateTime updatedAt, String updatedBy) {}

    public record ObjectionRequest(
            String slug, @NotNull Long categoryId, @NotBlank String question,
            List<String> questionVariations, List<String> keywords,
            @NotBlank String quickAnswer, @NotBlank String fullAnswer,
            @Valid List<ScriptureRequest> scriptures, String practicalExample,
            String suggestedDialogue, String continuationQuestion, List<Long> relatedObjectionIds,
            String pastoralGuidance, List<String> doctrinalReferences,
            @NotNull ContentStatus status) {}

    public record CategoryRequest(String slug, @NotBlank String name, String description, Integer displayOrder) {}

    public record ImportRequest(List<ObjectionRequest> objections) {}
    public record ImportResult(int created, int updated, List<String> warnings) {}
}
