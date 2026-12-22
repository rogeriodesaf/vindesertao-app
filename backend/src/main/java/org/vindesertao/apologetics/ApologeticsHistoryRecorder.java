package org.vindesertao.apologetics;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import org.vindesertao.auth.CurrentUser;

import java.time.OffsetDateTime;

@ApplicationScoped
public class ApologeticsHistoryRecorder {
    @Inject CurrentUser currentUser;

    @Transactional(Transactional.TxType.REQUIRES_NEW)
    public void record(ApologeticsObjection objection) {
        var user = currentUser.entity();
        ApologeticsObjection managedObjection = ApologeticsObjection.findById(objection.id);
        if (managedObjection == null) return;
        ApologeticsStudyHistory item = ApologeticsStudyHistory.<ApologeticsStudyHistory>find(
                "user.id = ?1 and objection.id = ?2", user.id, objection.id).firstResult();
        if (item == null) {
            item = new ApologeticsStudyHistory();
            item.user = user;
            item.objection = managedObjection;
            item.viewCount = 0;
            item.persist();
        }
        item.viewCount++;
        item.viewedAt = OffsetDateTime.now();
    }
}
