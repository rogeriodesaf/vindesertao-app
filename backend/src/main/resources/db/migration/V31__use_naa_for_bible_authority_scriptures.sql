-- Usa a Nova Almeida Atualizada nas passagens da categoria Autoridade e confiabilidade da Bíblia.
-- A atribuição acompanha cada citação para também aparecer nas peças de compartilhamento.

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = 'Primeiramente, porém, saibam que nenhuma profecia da Escritura provém de interpretação pessoal; porque nunca jamais qualquer profecia foi dada por vontade humana; entretanto, homens falaram da parte de Deus, movidos pelo Espírito Santo.'
WHERE objection_id IN (
  SELECT id FROM apologetics_objections
  WHERE slug IN ('autoridade-confiabilidade-biblia-01', 'autoridade-confiabilidade-biblia-04')
)
  AND book = '2 Pedro' AND chapter = '1' AND verses = '20-21';

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = 'Porque “toda a humanidade é como a erva do campo, e toda a sua glória é como a flor da erva. A erva seca, e a flor cai; mas a palavra do Senhor permanece para sempre.” Esta palavra é o evangelho que foi anunciado a vocês.'
WHERE objection_id = (SELECT id FROM apologetics_objections WHERE slug = 'autoridade-confiabilidade-biblia-02')
  AND book = '1 Pedro' AND chapter = '1' AND verses = '24-25';

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = 'A seguir, Jesus lhes disse: — São estas as palavras que eu lhes falei, estando ainda com vocês: era necessário que se cumprisse tudo o que está escrito a respeito de mim na Lei de Moisés, nos Profetas e nos Salmos. Então lhes abriu o entendimento para compreenderem as Escrituras.'
WHERE objection_id = (SELECT id FROM apologetics_objections WHERE slug = 'autoridade-confiabilidade-biblia-03')
  AND book = 'Lucas' AND chapter = '24' AND verses = '44-45';

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = 'Toda a Escritura é inspirada por Deus e útil para o ensino, para a repreensão, para a correção, para a educação na justiça, a fim de que o servo de Deus seja perfeito e perfeitamente habilitado para toda boa obra.'
WHERE objection_id = (SELECT id FROM apologetics_objections WHERE slug = 'autoridade-confiabilidade-biblia-04')
  AND book = '2 Timóteo' AND chapter = '3' AND verses = '16-17';

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = 'Eles iam lendo o Livro da Lei de Deus, claramente, dando explicações, de maneira que o povo entendesse o que se lia.'
WHERE objection_id = (SELECT id FROM apologetics_objections WHERE slug = 'autoridade-confiabilidade-biblia-05')
  AND book = 'Neemias' AND chapter = '8' AND verses = '8';

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = 'Então Paulo, levantando-se no meio do Areópago, disse: — Senhores atenienses! Percebo que em tudo vocês são bastante religiosos, porque, andando pela cidade e observando os objetos de culto que vocês têm, encontrei também um altar no qual aparece a seguinte inscrição: “AO DEUS DESCONHECIDO”. Pois esse que vocês adoram sem conhecer é precisamente aquele que eu lhes anuncio. Deus não levou em conta os tempos da ignorância, mas agora ele ordena a todas as pessoas, em todos os lugares, que se arrependam. Porque Deus estabeleceu um dia em que julgará o mundo com justiça, por meio de um homem que escolheu. E deu certeza disso a todos, ressuscitando-o dentre os mortos.'
WHERE objection_id = (SELECT id FROM apologetics_objections WHERE slug = 'autoridade-confiabilidade-biblia-06')
  AND book = 'Atos' AND chapter = '17' AND verses = '22-23,30-31';

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = 'E considerem a longanimidade do nosso Senhor como oportunidade de salvação, como também o nosso amado irmão Paulo escreveu a vocês, segundo a sabedoria que lhe foi dada, ao falar a respeito destes assuntos, como, de fato, costuma fazer em todas as suas cartas. Nelas há certas coisas difíceis de entender, que aqueles que não têm instrução e são instáveis deturparão, como também deturparão as demais Escrituras, para a própria destruição deles.'
WHERE objection_id = (SELECT id FROM apologetics_objections WHERE slug = 'autoridade-confiabilidade-biblia-07')
  AND book = '2 Pedro' AND chapter = '3' AND verses = '15-16';

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = 'Visto que muitos já empreenderam uma narração coordenada dos fatos que entre nós se realizaram, conforme nos transmitiram os que desde o princípio foram deles testemunhas oculares e ministros da palavra, igualmente a mim pareceu bem, depois de cuidadosa investigação de tudo desde a sua origem, dar-lhe por escrito, excelentíssimo Teófilo, uma exposição em ordem, para que você tenha plena certeza das verdades em que foi instruído.'
WHERE objection_id = (SELECT id FROM apologetics_objections WHERE slug = 'autoridade-confiabilidade-biblia-08')
  AND book = 'Lucas' AND chapter = '1' AND verses = '1-4';

UPDATE apologetics_scriptures
SET translation = 'Nova Almeida Atualizada (NAA)',
    translation_license = 'Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.',
    text = 'Porque a palavra de Deus é viva e eficaz, e mais cortante do que qualquer espada de dois gumes, e penetra até o ponto de dividir alma e espírito, juntas e medulas, e é apta para julgar os pensamentos e propósitos do coração. E não há criatura que não seja manifesta na sua presença; pelo contrário, todas as coisas estão descobertas e expostas aos olhos daquele a quem temos de prestar contas.'
WHERE objection_id = (SELECT id FROM apologetics_objections WHERE slug = 'autoridade-confiabilidade-biblia-09')
  AND book = 'Hebreus' AND chapter = '4' AND verses = '12-13';
