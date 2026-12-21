package org.vindesertao.apologetics;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "apologetics_objections")
public class ApologeticsObjection extends PanacheEntityBase {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(nullable = false, unique = true, length = 120)
    public String slug;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "category_id", nullable = false)
    public ApologeticsCategory category;

    @Column(nullable = false, length = 500)
    public String question;

    @Column(name = "question_variations", columnDefinition = "TEXT", nullable = false)
    public String questionVariations = "[]";

    @Column(columnDefinition = "TEXT", nullable = false)
    public String keywords = "[]";

    @Column(name = "quick_answer", columnDefinition = "TEXT", nullable = false)
    public String quickAnswer;

    @Column(name = "full_answer", columnDefinition = "TEXT", nullable = false)
    public String fullAnswer;

    @Column(name = "practical_example", columnDefinition = "TEXT")
    public String practicalExample;

    @Column(name = "suggested_dialogue", columnDefinition = "TEXT")
    public String suggestedDialogue;

    @Column(name = "continuation_question", columnDefinition = "TEXT")
    public String continuationQuestion;

    @Column(name = "pastoral_guidance", columnDefinition = "TEXT")
    public String pastoralGuidance;

    @Column(name = "doctrinal_references", columnDefinition = "TEXT", nullable = false)
    public String doctrinalReferences = "[]";

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    public ContentStatus status = ContentStatus.DRAFT;

    @Column(name = "created_at", nullable = false)
    public OffsetDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    public OffsetDateTime updatedAt;

    @Column(name = "updated_by", length = 180)
    public String updatedBy;
}
