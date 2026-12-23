package org.vindesertao;

import io.quarkus.test.junit.QuarkusTest;
import io.quarkus.test.security.TestSecurity;
import io.restassured.http.ContentType;
import org.junit.jupiter.api.Test;
import org.vindesertao.apologetics.ScripturePassage;

import java.util.HashSet;
import java.util.Set;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.equalTo;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

@QuarkusTest
class ApologeticsResourceTest {
    @Test
    @TestSecurity(user = "admin@vindesertao.local", roles = "admin")
    void exposesThePublishedLibraryToAdministrators() {
        given().queryParam("status", "THEOLOGICAL_REVIEW")
                .when().get("/apologetics/objections")
                .then().statusCode(200)
                .body("size()", equalTo(0));

        given().queryParam("status", "PUBLISHED")
                .when().get("/apologetics/objections")
                .then().statusCode(200)
                .body("size()", equalTo(170));

        given().when().get("/apologetics/categories")
                .then().statusCode(200)
                .body("size()", equalTo(20));
    }

    @Test
    @TestSecurity(user = "lider@vindesertao.local", roles = "visualizador")
    void exposesTheReadyToUseBiblicalContentToUsers() {
        given().when().get("/apologetics/objections")
                .then().statusCode(200)
                .body("size()", equalTo(170));

        given().when().get("/apologetics/objections/existencia-de-deus-01")
                .then().statusCode(200)
                .body("status", equalTo("PUBLISHED"))
                .body("scriptures.size()", equalTo(1))
                .body("scriptures[0].translation", equalTo("Nova Almeida Atualizada (NAA)"));

        given().when().get("/apologetics/objections/existencia-de-deus-01")
                .then().statusCode(200)
                .body("slug", equalTo("existencia-de-deus-01"));
    }

    @Test
    void usesNaaAndTheSbbAttributionInEveryApologeticsPassage() {
        assertEquals(0L, ScripturePassage.count("translation <> ?1", "Nova Almeida Atualizada (NAA)"));
        assertEquals(0L, ScripturePassage.count("translationLicense not like ?1", "%© 2017 Sociedade Bíblica do Brasil%"));
    }

    @Test
    @TestSecurity(user = "lider@vindesertao.local", roles = "projetista")
    void completesTheFieldDialogueAboutForgivenessAndGodsJustice() {
        given().when().get("/apologetics/objections/perdao-culpa-01")
                .then().statusCode(200)
                .body("suggestedDialogue", containsString("Se a pessoa responder “sim”"))
                .body("suggestedDialogue", containsString("Romanos 3:25–26"))
                .body("suggestedDialogue", containsString("Deus permanece justo e declara justo quem confia em Cristo"));
    }

    @Test
    @TestSecurity(user = "lider@vindesertao.local", roles = "projetista")
    void explainsAllegedBibleContradictionsClearlyAndFromAReformedPosition() {
        given().when().get("/apologetics/objections/autoridade-confiabilidade-biblia-04")
                .then().statusCode(200)
                .body("status", equalTo("PUBLISHED"))
                .body("quickAnswer", containsString("diferença não é contradição"))
                .body("fullAnswer", containsString("Defina contradição"))
                .body("fullAnswer", containsString("a Escritura interpreta a Escritura"))
                .body("scriptures.size()", equalTo(2))
                .body("scriptures[1].book", equalTo("2 Pedro"))
                .body("doctrinalReferences.size()", equalTo(6));
    }

    @Test
    @TestSecurity(user = "lider@vindesertao.local", roles = "projetista")
    void givesEveryBibleAuthorityObjectionDistinctFieldReadyContent() {
        Set<String> quickAnswers = new HashSet<>();
        for (int number = 1; number <= 9; number++) {
            String slug = "autoridade-confiabilidade-biblia-%02d".formatted(number);
            var response = given().when().get("/apologetics/objections/" + slug)
                    .then().statusCode(200).extract().response();

            quickAnswers.add(response.jsonPath().getString("quickAnswer"));
            assertFalse(response.jsonPath().getString("practicalExample").isBlank(), slug);
            assertFalse(response.jsonPath().getString("suggestedDialogue").isBlank(), slug);
            assertTrue(response.jsonPath().getList("scriptures").size() >= 1, slug);
            response.jsonPath().getList("scriptures.translation", String.class)
                    .forEach(translation -> assertEquals("Nova Almeida Atualizada (NAA)", translation, slug));
            response.jsonPath().getList("scriptures.translationLicense", String.class)
                    .forEach(license -> assertTrue(license.contains("© 2017 Sociedade Bíblica do Brasil"), slug));
            assertTrue(response.jsonPath().getList("doctrinalReferences").size() >= 4, slug);
        }
        assertEquals(9, quickAnswers.size(), "As respostas rápidas não podem repetir o modelo genérico");
    }

    @Test
    @TestSecurity(user = "admin@vindesertao.local", roles = "admin")
    void refusesToPublishWithoutReviewAndLicensedScripture() {
        given().contentType(ContentType.JSON)
                .body("""
                        {
                          "categoryId": 1,
                          "question": "Objeção de teste editorial",
                          "questionVariations": [],
                          "keywords": ["teste"],
                          "quickAnswer": "Resposta curta.",
                          "fullAnswer": "Resposta completa.",
                          "scriptures": [],
                          "relatedObjectionIds": [],
                          "doctrinalReferences": [],
                          "status": "PUBLISHED"
                        }
                        """)
                .when().post("/apologetics/admin/objections")
                .then().statusCode(400);
    }
}
