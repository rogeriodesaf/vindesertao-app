-- Completa o diálogo do tópico Perdão e culpa para que o projetista não faça
-- uma pergunta sem receber também a resposta que deve apresentar em seguida.

UPDATE apologetics_objections
SET suggested_dialogue = '“O Evangelho não diz que seu pecado é irrelevante; diz que a obra de Cristo é suficiente. Você gostaria de ver por que Deus pode perdoar sem deixar de ser justo?”

Se a pessoa responder “sim”, continue:

“Deus não perdoa fingindo que o pecado não aconteceu. Na cruz, Jesus, o justo, assumiu voluntariamente o lugar de pecadores e satisfez a justiça divina. Por isso, Deus permanece justo e declara justo quem confia em Cristo, como ensina Romanos 3:25–26. O perdão é gratuito para nós, mas custou o sangue de Cristo. Nossa esperança não está em compensar a culpa, e sim na obra completa de Jesus.”',
    updated_at = CURRENT_TIMESTAMP,
    updated_by = 'revisão do diálogo de campo sobre perdão e justiça'
WHERE category_id = (SELECT id FROM apologetics_categories WHERE slug = 'perdao-culpa');
