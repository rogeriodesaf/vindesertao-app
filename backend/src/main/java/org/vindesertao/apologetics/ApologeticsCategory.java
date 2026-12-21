package org.vindesertao.apologetics;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;

@Entity
@Table(name = "apologetics_categories")
public class ApologeticsCategory extends PanacheEntityBase {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(nullable = false, unique = true, length = 80)
    public String slug;

    @Column(nullable = false, unique = true, length = 140)
    public String name;

    @Column(columnDefinition = "TEXT")
    public String description;

    @Column(name = "display_order", nullable = false)
    public Integer displayOrder = 0;
}
