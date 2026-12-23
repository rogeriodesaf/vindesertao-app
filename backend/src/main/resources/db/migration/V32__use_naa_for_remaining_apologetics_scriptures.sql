-- Uniformiza em NAA as passagens-base dos demais tópicos de apologética.
-- A categoria Autoridade e confiabilidade da Bíblia já foi convertida e individualizada em V31.

CREATE TEMP TABLE apologetics_naa_scriptures (
  category_slug VARCHAR(80) PRIMARY KEY,
  book VARCHAR(80) NOT NULL,
  chapter VARCHAR(30) NOT NULL,
  verses VARCHAR(40) NOT NULL,
  scripture_text TEXT NOT NULL
);

INSERT INTO apologetics_naa_scriptures VALUES
('existencia-de-deus','Romanos','1','20','Porque os atributos invisíveis de Deus, isto é, o seu eterno poder e a sua divindade, claramente se reconhecem, desde a criação do mundo, sendo percebidos por meio das coisas que Deus fez. Por isso, os seres humanos são indesculpáveis.'),
('santidade-amor-justica','Êxodo','34','6-7','O SENHOR passou diante de Moisés e proclamou: — O SENHOR! O SENHOR Deus compassivo e bondoso, tardio em irar-se e grande em misericórdia e fidelidade; que guarda a misericórdia em mil gerações, que perdoa a maldade, a transgressão e o pecado, ainda que não inocente o culpado, e visita a iniquidade dos pais nos filhos e nos filhos dos filhos, até a terceira e quarta geração!'),
('pecado-natureza-humana','Romanos','3','23-24','pois todos pecaram e carecem da glória de Deus, sendo justificados gratuitamente, por sua graça, mediante a redenção que há em Cristo Jesus'),
('identidade-divindade-jesus','João','1','1,14','No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus. E o Verbo se fez carne e habitou entre nós, cheio de graça e de verdade, e vimos a sua glória, glória como do unigênito do Pai.'),
('morte-ressurreicao-jesus','1 Coríntios','15','3-4','Antes de tudo, entreguei a vocês o que também recebi: que Cristo morreu pelos nossos pecados, segundo as Escrituras, e que foi sepultado e ressuscitou ao terceiro dia, segundo as Escrituras.'),
('salvacao-pela-graca','Efésios','2','8-10','Porque pela graça vocês são salvos, mediante a fé; e isto não vem de vocês, é dom de Deus; não de obras, para que ninguém se glorie. Pois somos feitura dele, criados em Cristo Jesus para boas obras, as quais Deus de antemão preparou para que andássemos nelas.'),
('fe-arrependimento','Atos','20','21','testemunhando tanto a judeus como a gregos o arrependimento para com Deus e a fé em nosso Senhor Jesus Cristo.'),
('boas-obras-religiosidade','Tito','3','5-7','ele nos salvou, não por obras de justiça praticadas por nós, mas segundo a sua misericórdia. Ele nos salvou mediante o lavar regenerador e renovador do Espírito Santo, que ele derramou sobre nós ricamente, por meio de Jesus Cristo, nosso Salvador, a fim de que, justificados por graça, nos tornemos seus herdeiros, segundo a esperança da vida eterna.'),
('ceu-inferno-eternidade','João','5','24','— Em verdade, em verdade lhes digo: quem ouve a minha palavra e crê naquele que me enviou tem a vida eterna, não entra em juízo, mas passou da morte para a vida.'),
('sofrimento-mal','Romanos','8','28','Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.'),
('ciencia-fe','Salmos','19','1','Os céus proclamam a glória de Deus, e o firmamento anuncia as obras das suas mãos.'),
('outras-religioes','João','14','6','Jesus respondeu: — Eu sou o caminho, a verdade e a vida; ninguém vem ao Pai senão por mim.'),
('ateismo-agnosticismo','Atos','17','27-28','para buscarem Deus se, porventura, tateando, o possam achar, ainda que não esteja longe de cada um de nós; pois nele vivemos, nos movemos e existimos, como alguns dos poetas de vocês disseram: “Porque dele também somos geração.”'),
('soberania-eleicao','Efésios','1','4-5','Antes da fundação do mundo, Deus nos escolheu, nele, para sermos santos e irrepreensíveis diante dele. Em amor nos predestinou para ele, para sermos adotados como seus filhos, por meio de Jesus Cristo, segundo o propósito de sua vontade'),
('seguranca-salvacao','João','10','28-29','Eu lhes dou a vida eterna; jamais perecerão, e ninguém as arrebatará da minha mão. Aquilo que meu Pai me deu é maior do que tudo, e da mão do Pai ninguém pode arrebatar.'),
('igreja-hipocrisia','Mateus','7','16','Pelos seus frutos vocês os conhecerão. Por acaso se colhem uvas de espinheiros ou figos de ervas daninhas?'),
('feridas-decepcoes','Mateus','11','28-29','— Venham a mim todos vocês que estão cansados e sobrecarregados, e eu os aliviarei. Tomem sobre vocês o meu jugo e aprendam de mim, porque sou manso e humilde de coração; e vocês acharão descanso para a sua alma.'),
('perdao-culpa','1 João','1','9','Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça.'),
('resistencia-conversao','Hebreus','3','15','Como se diz: “Hoje, se ouvirem a sua voz, não endureçam o coração, como foi na rebelião.”');

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = (
      SELECT naa.scripture_text
      FROM apologetics_objections objection
      JOIN apologetics_categories category ON category.id = objection.category_id
      JOIN apologetics_naa_scriptures naa ON naa.category_slug = category.slug
      WHERE objection.id = apologetics_scriptures.objection_id
    )
WHERE objection_id IN (
  SELECT objection.id
  FROM apologetics_objections objection
  JOIN apologetics_categories category ON category.id = objection.category_id
  JOIN apologetics_naa_scriptures naa ON naa.category_slug = category.slug
);

DROP TABLE apologetics_naa_scriptures;
