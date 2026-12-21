package org.vindesertao.apologetics;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;
import org.vindesertao.user.AppUser;
import java.time.OffsetDateTime;

@Entity
@Table(name = "apologetics_favorites", uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "objection_id"}))
public class ApologeticsFavorite extends PanacheEntityBase {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "user_id", nullable = false) public AppUser user;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "objection_id", nullable = false) public ApologeticsObjection objection;
    @Column(name = "created_at", nullable = false) public OffsetDateTime createdAt;
}
