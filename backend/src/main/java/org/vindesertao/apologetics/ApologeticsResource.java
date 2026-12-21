package org.vindesertao.apologetics;

import jakarta.annotation.security.RolesAllowed;
import jakarta.inject.Inject;
import jakarta.validation.Valid;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.vindesertao.auth.CurrentUser;

import java.util.List;
import java.util.Map;

@Path("/apologetics")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
@RolesAllowed({"admin", "lider", "projetista", "visualizador"})
public class ApologeticsResource {
    @Inject ApologeticsService service;
    @Inject CurrentUser currentUser;

    @GET
    @Path("/categories")
    public List<ApologeticsDtos.CategoryResponse> categories() {
        return service.categories(currentUser.isAdmin());
    }

    @GET
    @Path("/objections")
    public List<ApologeticsDtos.ObjectionSummary> objections(@QueryParam("q") String query,
                                                              @QueryParam("categoryId") Long categoryId,
                                                              @QueryParam("status") ContentStatus status,
                                                              @QueryParam("favorites") @DefaultValue("false") boolean favorites) {
        return service.search(query, categoryId, currentUser.isAdmin(), currentUser.isAdmin() ? status : null, favorites);
    }

    @GET
    @Path("/objections/{slug}")
    public ApologeticsDtos.ObjectionResponse objection(@PathParam("slug") String slug) {
        return service.get(slug, currentUser.isAdmin(), true);
    }

    @GET
    @Path("/history")
    public List<ApologeticsDtos.ObjectionSummary> history() {
        return service.history();
    }

    @POST
    @Path("/favorites/{id}")
    public Map<String, Boolean> favorite(@PathParam("id") Long id) {
        return Map.of("favorite", service.toggleFavorite(id));
    }

    @POST
    @Path("/admin/categories")
    @RolesAllowed("admin")
    public ApologeticsDtos.CategoryResponse createCategory(@Valid ApologeticsDtos.CategoryRequest request) {
        return service.saveCategory(null, request);
    }

    @PUT
    @Path("/admin/categories/{id}")
    @RolesAllowed("admin")
    public ApologeticsDtos.CategoryResponse updateCategory(@PathParam("id") Long id, @Valid ApologeticsDtos.CategoryRequest request) {
        return service.saveCategory(id, request);
    }

    @POST
    @Path("/admin/objections")
    @RolesAllowed("admin")
    public ApologeticsDtos.ObjectionResponse create(@Valid ApologeticsDtos.ObjectionRequest request) {
        return service.save(null, request);
    }

    @PUT
    @Path("/admin/objections/{id}")
    @RolesAllowed("admin")
    public ApologeticsDtos.ObjectionResponse update(@PathParam("id") Long id, @Valid ApologeticsDtos.ObjectionRequest request) {
        return service.save(id, request);
    }

    @DELETE
    @Path("/admin/objections/{id}")
    @RolesAllowed("admin")
    public Response delete(@PathParam("id") Long id) {
        service.delete(id);
        return Response.noContent().build();
    }

    @POST
    @Path("/admin/import")
    @RolesAllowed("admin")
    public ApologeticsDtos.ImportResult importContent(@Valid ApologeticsDtos.ImportRequest request) {
        return service.importContent(request);
    }

    @GET
    @Path("/admin/export")
    @RolesAllowed("admin")
    public Response exportContent() {
        return Response.ok(service.exportContent())
                .header("Content-Disposition", "attachment; filename=apologetica-conteudo.json")
                .build();
    }
}
