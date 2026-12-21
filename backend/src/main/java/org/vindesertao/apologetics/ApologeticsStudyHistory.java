package org.vindesertao.apologetics;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;
import org.vindesertao.user.AppUser;
import java.time.OffsetDateTime;

@Entity
@Table(name = "apologetics_study_history", uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "objection_id"}))
public class ApologeticsStudyHistory extends PanacheEntityBase {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "user_id", nullable = false) public AppUser user;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "objection_id", nullable = false) public ApologeticsObjection objection;
    @Column(name = "viewed_at", nullable = false) public OffsetDateTime viewedAt;
    @Column(name = "view_count", nullable = false) public Integer viewCount = 1;
}
