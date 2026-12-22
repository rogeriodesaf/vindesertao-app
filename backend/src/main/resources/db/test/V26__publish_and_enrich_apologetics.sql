-- Equivalente H2 da publicação editorial feita por V28 em produção.
UPDATE apologetics_objections
SET status = 'PUBLISHED',
    full_answer = full_answer || ' Argumento para usar em campo: apresente a razão bíblica com clareza e conduza a conversa a Cristo.',
    doctrinal_references = CASE
      WHEN doctrinal_references = '[]' THEN '["João Calvino, Institutas da Religião Cristã"]'
      ELSE SUBSTRING(doctrinal_references, 1, LENGTH(doctrinal_references) - 1)
        || ',"João Calvino, Institutas da Religião Cristã"]'
    END,
    updated_at = CURRENT_TIMESTAMP,
    updated_by = 'migração editorial V26';

INSERT INTO apologetics_scriptures (
  objection_id, book, chapter, verses, translation, translation_license,
  text, explanation, display_order
)
SELECT id, '2 Timóteo', '3', '16-17', 'Bíblia Livre (BLIVRE)',
       'CC BY 4.0 — Diego Santos, Mario Sérgio e Marco Teles; fonte: eBible.org/porbr2018',
       'Toda a Escritura é divinamente inspirada e proveitosa para ensinar, para mostrar erros, para corrigir e para instruir na justiça.',
       'A resposta cristã deve ser fundamentada nas Escrituras e apresentada em seu contexto.', 0
FROM apologetics_objections;
