package org.vindesertao.apologetics;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;

@Entity
@Table(name = "apologetics_objection_relations", uniqueConstraints = @UniqueConstraint(columnNames = {"source_id", "target_id"}))
public class ObjectionRelation extends PanacheEntityBase {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "source_id", nullable = false)
    public ApologeticsObjection source;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "target_id", nullable = false)
    public ApologeticsObjection target;
    @Column(name = "display_order", nullable = false)
    public Integer displayOrder = 0;
}
