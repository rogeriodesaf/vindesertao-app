-- Torna específica e pastoralmente útil a resposta sobre supostas contradições bíblicas.
-- O texto distingue a doutrina reformada da inerrância de uma harmonização apressada.

UPDATE apologetics_objections
SET question_variations = '["A Bíblia se contradiz","Existem erros na Bíblia","Os evangelhos contam histórias diferentes","Como confiar numa Bíblia com divergências"]',
    keywords = '["autoridade","confiabilidade","biblia","contradicoes","inerrancia","inspiracao","evangelhos","divergencias","erros"]',
    quick_answer = 'Não. A teologia reformada afirma que, nos textos originais, a Bíblia é verdadeira e não se contradiz, porque Deus é seu autor e Deus não mente. Existem passagens difíceis e relatos com perspectivas diferentes, mas diferença não é contradição. Uma contradição só existe quando o mesmo fato é afirmado e negado ao mesmo tempo e no mesmo sentido. Por isso, cada exemplo precisa ser examinado em seu contexto.',
    full_answer = 'Resposta em quatro passos:

1. Defina contradição. Há contradição quando uma afirmação diz “A” e outra diz “não A” sobre o mesmo assunto, no mesmo momento e no mesmo sentido. Relatos que selecionam detalhes diferentes não são automaticamente contraditórios.

2. Leia cada passagem em seu contexto. É preciso considerar autor, propósito, gênero literário, linguagem comum, período histórico e o que o texto realmente afirma. Poesia não deve ser lida como relatório científico; resumo não é negação de detalhes omitidos.

3. Distinga o texto bíblico de cópias e traduções. A doutrina reformada atribui inspiração e plena veracidade aos textos originais produzidos pelos autores bíblicos. Cópias e traduções podem apresentar variantes ou escolhas diferentes, mas os manuscritos permitem que essas diferenças sejam identificadas e comparadas; nenhuma doutrina central da fé cristã depende de uma variante incerta.

4. Examine a dificuldade com honestidade. Algumas aparentes contradições são resolvidas pelo contexto; outras exigem mais estudo. O cristão não precisa inventar uma resposta nem dizer que toda passagem é igualmente fácil. A Confissão de Westminster ensina que a Escritura interpreta a Escritura: passagens mais claras ajudam a compreender as mais difíceis.

Argumento para usar em campo: peça um exemplo específico e verifique se os dois textos realmente afirmam coisas incompatíveis. A posição reformada não é que o leitor nunca terá dúvidas, mas que Deus, que é a própria verdade, falou por autores humanos sem transformar sua Palavra em erro.',
    practical_example = 'Nos relatos da ressurreição, um evangelista pode destacar o anjo que falou, enquanto outro registra que havia dois anjos. Dizer que um anjo falou não significa dizer que havia somente um. Os autores selecionam detalhes conforme seu propósito, sem necessariamente negar os detalhes apresentados pelos demais.',
    suggested_dialogue = '“Qual contradição específica você tem em mente? Vamos ler os dois textos completos. Primeiro verificamos se tratam do mesmo momento e do mesmo sentido; depois observamos contexto, gênero e propósito. Se eu não souber resolver a dificuldade, prefiro admitir e pesquisar a dar uma resposta inventada. A fé reformada confessa que a Escritura é verdadeira porque procede do Deus que não mente, mas também reconhece que nem todas as passagens são igualmente claras.”',
    continuation_question = 'Qual é o exemplo de contradição bíblica que mais dificulta sua confiança na Bíblia?',
    pastoral_guidance = 'Não responda apenas “a Bíblia não tem contradições”. Peça o exemplo concreto, escute a dificuldade e abra os textos. Não ridicularize a pergunta nem force uma harmonização improvável. Se não souber, diga isso com serenidade e combine de pesquisar. A confiança na Escritura não exige fingir que não existem passagens difíceis.',
    doctrinal_references = '["Confissão de Fé de Westminster 1.4–5 — a autoridade e a verdade da Escritura dependem de Deus, seu autor","Confissão de Fé de Westminster 1.7 — nem todas as passagens são igualmente claras","Confissão de Fé de Westminster 1.8 — inspiração dos textos originais, preservação e traduções","Confissão de Fé de Westminster 1.9 — a Escritura interpreta a Escritura","B. B. Warfield, A Inspiração e Autoridade da Bíblia — inspiração e veracidade das Escrituras","João Calvino, Institutas da Religião Cristã, I.7–9 — autoridade da Escritura e testemunho do Espírito"]',
    status = 'PUBLISHED',
    updated_at = CURRENT_TIMESTAMP,
    updated_by = 'revisão editorial sobre contradições bíblicas'
WHERE slug = 'autoridade-confiabilidade-biblia-04';

UPDATE apologetics_scriptures
SET explanation = 'Paulo afirma que a Escritura procede de Deus e, por isso, possui autoridade para ensinar, corrigir e formar o povo de Deus. Na compreensão reformada, a inspiração alcança o que os autores bíblicos escreveram sem apagar sua personalidade, seu estilo ou seu contexto histórico.'
WHERE objection_id = (SELECT id FROM apologetics_objections WHERE slug = 'autoridade-confiabilidade-biblia-04')
  AND book = '2 Timóteo';

INSERT INTO apologetics_scriptures (
  objection_id, book, chapter, verses, translation, translation_license,
  text, explanation, display_order
)
SELECT id, '2 Pedro', '1', '20-21', 'Bíblia Livre (BLIVRE)',
       'CC BY 4.0 — Diego Santos, Mario Sérgio e Marco Teles; fonte: eBible.org/porbr2018',
       'Sabendo primeiramente isto: que nenhuma profecia da Escritura é de interpretação particular. Porque a profecia jamais foi produzida pela vontade humana, mas os santos homens de Deus falaram conduzidos pelo Espírito Santo.',
       'Pedro mantém juntas a verdadeira participação dos autores humanos e a ação soberana do Espírito Santo. A Escritura não nasceu de iniciativa meramente humana: Deus conduziu seus autores, fundamento bíblico para sua autoridade e confiabilidade.', 1
FROM apologetics_objections
WHERE slug = 'autoridade-confiabilidade-biblia-04'
  AND NOT EXISTS (
    SELECT 1
    FROM apologetics_scriptures scripture
    WHERE scripture.objection_id = apologetics_objections.id
      AND scripture.book = '2 Pedro'
      AND scripture.chapter = '1'
      AND scripture.verses = '20-21'
  );
