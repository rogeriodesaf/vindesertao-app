package org.vindesertao;

import io.quarkus.test.junit.QuarkusTest;
import io.quarkus.test.security.TestSecurity;
import io.restassured.http.ContentType;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

@QuarkusTest
class ApologeticsResourceTest {
    @Test
    @TestSecurity(user = "admin@vindesertao.local", roles = "admin")
    void exposesTheFullReviewQueueToAdministrators() {
        given().queryParam("status", "THEOLOGICAL_REVIEW")
                .when().get("/apologetics/objections")
                .then().statusCode(200)
                .body("size()", equalTo(170));

        given().when().get("/apologetics/categories")
                .then().statusCode(200)
                .body("size()", equalTo(20));
    }

    @Test
    @TestSecurity(user = "lider@vindesertao.local", roles = "visualizador")
    void neverExposesReviewContentToUsers() {
        given().when().get("/apologetics/objections")
                .then().statusCode(200)
                .body("size()", equalTo(0));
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
