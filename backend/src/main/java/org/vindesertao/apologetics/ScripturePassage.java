package org.vindesertao.apologetics;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;

@Entity
@Table(name = "apologetics_scriptures")
public class ScripturePassage extends PanacheEntityBase {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "objection_id", nullable = false)
    public ApologeticsObjection objection;

    @Column(nullable = false, length = 80)
    public String book;
    @Column(nullable = false, length = 30)
    public String chapter;
    @Column(nullable = false, length = 40)
    public String verses;
    @Column(nullable = false, length = 80)
    public String translation;
    @Column(name = "translation_license", nullable = false, length = 160)
    public String translationLicense;
    @Column(nullable = false, columnDefinition = "TEXT")
    public String text;
    @Column(nullable = false, columnDefinition = "TEXT")
    public String explanation;
    @Column(name = "display_order", nullable = false)
    public Integer displayOrder = 0;
}
