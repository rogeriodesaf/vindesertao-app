-- Substitui o conteúdo genérico restante da categoria Autoridade e confiabilidade da Bíblia
-- por respostas específicas, pastorais e alinhadas à tradição reformada.

UPDATE apologetics_objections
SET question_variations = '["A Bíblia é apenas um livro humano","Se homens escreveram a Bíblia como ela pode ser divina","Autores humanos podem ter errado"]',
    keywords = '["biblia","autores humanos","inspiracao","espirito santo","palavra de deus","autoria"]',
    quick_answer = 'A Bíblia foi realmente escrita por homens, mas não é meramente humana. A doutrina reformada ensina que o Espírito Santo conduziu autores reais, com seus estilos, contextos e vocabulários, para que escrevessem exatamente o que Deus quis comunicar. A autoria humana explica a diversidade dos livros; a autoria divina fundamenta sua unidade, verdade e autoridade.',
    full_answer = 'A resposta bíblica mantém duas verdades juntas.

1. Os autores foram participantes reais. Lucas pesquisou fontes, Davi escreveu poesia, Paulo redigiu cartas para igrejas concretas e João usou seu próprio vocabulário. Inspiração não significa ditado mecânico nem apaga personalidade e contexto.

2. Deus é o autor supremo. O Espírito Santo governou todo o processo sem transformar os escritores em máquinas e sem permitir que o resultado deixasse de ser a Palavra verdadeira de Deus. A tradição reformada chama isso de inspiração orgânica ou concorrente: Deus age soberanamente por meio das capacidades humanas que ele mesmo formou.

3. Portanto, encontrar marcas humanas na Bíblia não é descobrir um defeito. É encontrar o modo escolhido por Deus para falar de maneira compreensível. O erro está em concluir que participação humana implica necessariamente falsidade. Deus também usou pregadores, profetas e apóstolos humanos para anunciar sua verdade.

Argumento para usar em campo: pergunte por que um texto precisaria deixar de ser verdadeiro somente porque foi escrito por uma pessoa. Em seguida, mostre que a própria Bíblia reconhece a atividade dos autores e, ao mesmo tempo, atribui sua mensagem ao Espírito Santo.',
    practical_example = 'Uma carta de Paulo soa diferente de um salmo de Davi, assim como duas testemunhas verdadeiras podem falar com estilos distintos. A diferença de voz confirma a participação humana; não elimina a supervisão divina declarada pela própria Escritura.',
    suggested_dialogue = '“Sim, homens escreveram a Bíblia, e a fé cristã nunca escondeu isso. A pergunta é se Deus poderia comunicar sua verdade por meio de autores humanos sem apagar quem eles eram. 2 Pedro afirma exatamente isso: homens falaram da parte de Deus conduzidos pelo Espírito Santo. Podemos examinar o que essa afirmação significa?”',
    continuation_question = 'Para você, por que a participação de um autor humano tornaria impossível a ação de Deus?',
    pastoral_guidance = 'Não apresente inspiração como se os autores tivessem entrado em transe ou apenas copiado um ditado. Valorize história, gênero e personalidade literária. Conduza a conversa à ação soberana do Espírito, sem desprezar perguntas sobre o processo humano.',
    doctrinal_references = '["Confissão de Fé de Westminster 1.2–4 — Escritura inspirada e autoridade de Deus","João Calvino, Institutas da Religião Cristã, I.7–8 — autoridade da Escritura e testemunho do Espírito","B. B. Warfield, A Inspiração e Autoridade da Bíblia — autoria divina e instrumentos humanos","Herman Bavinck, Dogmática Reformada, volume 1 — inspiração orgânica das Escrituras"]',
    status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP, updated_by = 'revisão editorial individual V30'
WHERE slug = 'autoridade-confiabilidade-biblia-01';

UPDATE apologetics_objections
SET question_variations = '["A Bíblia foi modificada","Copistas mudaram a Bíblia","Como saber se o texto chegou até nós","Existem muitas variantes nos manuscritos"]',
    keywords = '["biblia","manuscritos","transmissao","variantes textuais","copistas","preservacao"]',
    quick_answer = 'Não há evidência de que a mensagem da Bíblia tenha sido secretamente reescrita. Como os textos antigos foram copiados à mão, existem variantes entre manuscritos, mas elas são conhecidas, comparáveis e normalmente pequenas. A grande quantidade de cópias permite identificar onde estão as diferenças e recuperar com segurança o texto original. Nenhuma doutrina central da fé reformada depende de uma variante incerta.',
    full_answer = 'É importante distinguir alteração deliberada de transmissão manuscrita.

1. Antes da imprensa, todo livro era copiado à mão. Copistas podiam trocar a ordem de palavras, repetir uma expressão, omitir uma linha ou escrever uma grafia diferente. A existência dessas variantes não é segredo e não significa que todo o texto esteja incerto.

2. Manuscritos de lugares e épocas diferentes podem ser comparados. Se uma pessoa tivesse tentado modificar todas as Bíblias, precisaria controlar cópias já espalhadas por regiões, línguas e comunidades distintas. Justamente a multiplicidade de testemunhos torna mudanças localizadas identificáveis.

3. A doutrina reformada não afirma que cada copista foi inspirado. A inspiração pertence aos textos originais; a providência de Deus preservou sua Palavra na tradição manuscrita. A crítica textual é o trabalho público de comparar as evidências, não de inventar uma nova Bíblia.

4. Traduções modernas honestas indicam as variantes relevantes em notas. Isso é transparência, não fraqueza. As passagens discutidas não removem o ensino bíblico sobre Trindade, encarnação, morte e ressurreição de Cristo, pecado, graça ou justificação pela fé.

Argumento para usar em campo: peça um exemplo concreto de alteração e diferencie uma variante de cópia de uma mudança na mensagem. A pergunta correta não é se existem variantes, mas se elas impedem conhecer o texto; a evidência mostra que não.',
    practical_example = 'Se cem cópias de uma carta trazem a mesma frase e duas omitem uma palavra por engano, a existência das duas diferenças não destrói o texto. A comparação entre as cópias ajuda a reconhecer o que ocorreu. O princípio é semelhante no estudo dos manuscritos bíblicos, embora o trabalho real seja muito mais cuidadoso.',
    suggested_dialogue = '“Existem diferenças entre alguns manuscritos, e as Bíblias sérias não escondem isso. Mas variante textual não é o mesmo que alteração da mensagem. Você tem uma passagem específica em mente? Podemos olhar a nota da tradução, comparar as evidências e verificar se alguma doutrina cristã depende dela.”',
    continuation_question = 'Qual suposta alteração da Bíblia você ouviu mencionar e onde encontrou essa informação?',
    pastoral_guidance = 'Não diga que todos os manuscritos são idênticos. Isso é factualmente incorreto e destrói confiança quando a pessoa encontra notas textuais. Explique as variantes com serenidade e não prometa certeza sobre cada detalhe quando os especialistas ainda discutem uma leitura.',
    doctrinal_references = '["Confissão de Fé de Westminster 1.8 — textos originais preservados pela providência e autoridade final","B. B. Warfield, Introdução à Crítica Textual do Novo Testamento","Michael J. Kruger, Canon Revisited — recepção e transmissão do Novo Testamento","Herman Bavinck, Dogmática Reformada, volume 1 — inspiração, preservação e autoridade"]',
    status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP, updated_by = 'revisão editorial individual V30'
WHERE slug = 'autoridade-confiabilidade-biblia-02';

UPDATE apologetics_objections
SET question_variations = '["Como sabemos quais livros são inspirados","Algum livro ficou fora da Bíblia","Por que esses 66 livros","Como reconhecer o cânon"]',
    keywords = '["biblia","canon","livros inspirados","antigo testamento","novo testamento","reconhecimento"]',
    quick_answer = 'Os livros da Bíblia não se tornaram Palavra de Deus porque a igreja os escolheu; a igreja os reconheceu porque já possuíam autoridade dada por Deus. O Antigo Testamento foi recebido pelo povo da aliança e confirmado por Jesus. No Novo Testamento, a igreja reconheceu escritos ligados aos apóstolos, coerentes com o Evangelho recebido e usados amplamente pelo povo de Deus. Esse reconhecimento ocorreu sob a providência e o testemunho do Espírito Santo.',
    full_answer = 'A pergunta envolve autoridade e reconhecimento.

1. Um livro é canônico porque Deus o inspirou, não porque uma instituição posterior votou nele. A autoridade vem antes do reconhecimento. A igreja recebe a Palavra; não cria sua autoridade.

2. Jesus e os apóstolos trataram a Lei, os Profetas e os Salmos como Escritura. Para o Novo Testamento, a origem apostólica foi decisiva: o texto precisava vir de um apóstolo ou de seu círculo autorizado, ensinar o mesmo Evangelho e demonstrar uso amplo e contínuo nas igrejas.

3. Alguns livros foram reconhecidos rapidamente; outros exigiram exame mais prolongado em certas regiões. Essa cautela não prova arbitrariedade. Mostra que a igreja não deveria receber qualquer escrito religioso como inspirado.

4. A tradição reformada também fala do testemunho interno do Espírito. Isso não é um sentimento privado que permite inventar um cânon pessoal. É a obra do Espírito pela qual o povo de Deus reconhece a voz divina nas Escrituras, em harmonia com suas marcas, sua mensagem e sua recepção histórica.

Argumento para usar em campo: a igreja não concedeu autoridade a livros sem autoridade; reconheceu documentos que já funcionavam como regra apostólica de fé e vida.',
    practical_example = 'Um concílio pode reconhecer oficialmente quem é o legítimo autor de uma obra, mas sua decisão não cria retroativamente a autoria. Do mesmo modo, listas e concílios registraram e confirmaram o reconhecimento dos livros; não transformaram livros comuns em Palavra de Deus.',
    suggested_dialogue = '“A igreja não fabricou o cânon. Ela recebeu os livros proféticos e apostólicos que já carregavam autoridade. Podemos observar três questões históricas: ligação com profetas e apóstolos, coerência com a revelação já recebida e uso contínuo entre as igrejas. Depois podemos conversar sobre como o Espírito confirma essa Palavra ao povo de Deus.”',
    continuation_question = 'Existe algum livro específico que você acha que deveria ter entrado ou saído da Bíblia?',
    pastoral_guidance = 'Não reduza o cânon a uma lista de critérios mecânicos nem diga que não houve discussões históricas. Reconheça o processo, explique a diferença entre autoridade e reconhecimento e evite tratar o testemunho do Espírito como mera emoção individual.',
    doctrinal_references = '["Confissão de Fé de Westminster 1.2–5 — livros canônicos, autoridade divina e testemunho do Espírito","João Calvino, Institutas da Religião Cristã, I.7 — a Escritura autenticada pelo Espírito","Michael J. Kruger, Canon Revisited — modelo autocredenciador do cânon","Herman Ridderbos, Redemptive History and the New Testament Scriptures — autoridade apostólica e cânon"]',
    status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP, updated_by = 'revisão editorial individual V30'
WHERE slug = 'autoridade-confiabilidade-biblia-03';

UPDATE apologetics_objections
SET question_variations = '["Traduções da Bíblia são confiáveis","Toda tradução altera o texto","Qual tradução é a certa","Preciso aprender hebraico e grego"]',
    keywords = '["biblia","traducao","hebraico","grego","linguas originais","confiabilidade"]',
    quick_answer = 'Traduções fiéis são confiáveis porque o significado pode ser comunicado entre idiomas. Nenhuma tradução reproduz todos os detalhes do hebraico e do grego, por isso há escolhas de palavras e estilos diferentes. A tradição reformada mantém os textos originais como norma final e, ao mesmo tempo, afirma que a Bíblia deve ser traduzida para que todo o povo de Deus possa lê-la.',
    full_answer = 'Traduzir não é substituir a mensagem, mas comunicá-la em outra língua.

1. Todo tradutor faz escolhas porque idiomas não correspondem palavra por palavra. Uma versão pode priorizar forma mais literal; outra, clareza da frase em português. Diferença de redação não significa necessariamente diferença de doutrina.

2. Os textos hebraico, aramaico e grego permanecem a referência para resolver dúvidas. Isso permite avaliar traduções em vez de depender cegamente de uma editora ou tradição.

3. Boas traduções são feitas por equipes, explicam sua filosofia e indicam leituras alternativas relevantes. Comparar duas versões confiáveis pode tornar o sentido mais claro. Paráfrases podem ajudar na leitura, mas não devem ser a única base para estudo cuidadoso.

4. A Reforma promoveu a tradução porque a Palavra pertence a todo o povo de Deus. A Confissão de Westminster ensina que as Escrituras devem ser traduzidas para a língua de cada nação, para que todos possam conhecer, adorar e obedecer a Deus.

Argumento para usar em campo: pergunte qual diferença de tradução preocupa a pessoa. Compare o trecho em duas versões e mostre se a diferença muda a mensagem ou apenas a forma de expressá-la.',
    practical_example = 'Uma tradução pode dizer “arrependam-se” e outra “mudem de mente e de vida”. As palavras portuguesas diferem, mas ambas procuram comunicar o chamado bíblico para abandonar o pecado e voltar-se para Deus. O contexto e o texto original ajudam a avaliar qual expressão é mais precisa.',
    suggested_dialogue = '“Nenhuma tradução é perfeita em cada escolha, mas isso não significa que nenhuma seja confiável. Qual versículo aparece diferente? Podemos comparar boas traduções, consultar a nota e observar o contexto. A pergunta é se o sentido foi comunicado com fidelidade.”',
    continuation_question = 'Qual diferença entre traduções gerou sua desconfiança?',
    pastoral_guidance = 'Não declare uma tradução portuguesa como inspirada ou perfeita. Recomende versões responsáveis, diferencie tradução de paráfrase e não faça o projetista depender de conhecimento técnico que ele não possui. Quando necessário, consulte pastores e materiais sérios.',
    doctrinal_references = '["Confissão de Fé de Westminster 1.8 — línguas originais e tradução para todas as nações","João Calvino, prefácios e comentários bíblicos — Escritura acessível ao povo","Herman Bavinck, Dogmática Reformada, volume 1 — Palavra de Deus em linguagem humana","Comissão de Tradução da Bíblia de Genebra — princípios reformados de tradução e notas"]',
    status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP, updated_by = 'revisão editorial individual V30'
WHERE slug = 'autoridade-confiabilidade-biblia-05';

UPDATE apologetics_objections
SET question_variations = '["A Bíblia é produto de sua época","Mandamentos bíblicos eram só para aquela cultura","A Bíblia é antiga demais","Como aplicar textos culturais hoje"]',
    keywords = '["biblia","cultura","contexto historico","aplicacao","mandamentos","revelacao"]',
    quick_answer = 'A Bíblia foi escrita em culturas antigas, mas não é prisioneira delas. Deus comunicou sua verdade dentro da história, usando linguagem que os primeiros ouvintes compreendiam, e essa Palavra também confrontou os pecados daquelas culturas. Para aplicá-la hoje, distinguimos contexto, gênero, descrição e mandamento, buscando o princípio revelado e seu cumprimento em Cristo.',
    full_answer = 'Contexto cultural é parte da interpretação, não uma desculpa para descartar o texto.

1. Toda comunicação acontece em uma cultura, inclusive nossas críticas modernas. Deus falou a pessoas reais em épocas reais. Conhecer costumes, política e linguagem ajuda a entender o que o texto significou primeiro.

2. A Bíblia não apenas repete valores antigos. Ela condena idolatria, injustiça, exploração sexual, abuso de poder e dureza de coração presentes em suas próprias sociedades. Muitas narrativas descrevem pecados sem aprová-los.

3. Nem toda ordem bíblica se aplica da mesma forma. Devemos perguntar se o texto é narrativa ou mandamento, a quem foi dirigido, como se relaciona com criação e alianças e como é cumprido em Cristo. Leis cerimoniais dadas a Israel, por exemplo, não são aplicadas à igreja como se Cristo ainda não tivesse vindo; a verdade moral que revelam continua instrutiva.

4. A aplicação fiel preserva o princípio sem copiar cegamente toda forma cultural. Também permite que a Escritura critique nossa cultura, em vez de tornar preferências atuais o juiz supremo da Palavra.

Argumento para usar em campo: peça um exemplo específico e faça três perguntas: o que o texto dizia aos primeiros ouvintes, qual verdade permanente revela e como o Novo Testamento a relaciona com Cristo e a igreja.',
    practical_example = 'Paulo conversou em Atenas a partir de elementos conhecidos pelos ouvintes e até mencionou seus poetas, mas não adotou a idolatria deles. Usou uma ponte cultural para anunciar o Criador, chamar ao arrependimento e proclamar a ressurreição.',
    suggested_dialogue = '“Sim, o texto possui um contexto antigo, e precisamos conhecê-lo. Mas ser antigo não o torna falso. Qual passagem preocupa você? Vamos distinguir o que ela descreve do que aprova, identificar seu propósito e perguntar como toda a Bíblia, especialmente a obra de Cristo, orienta sua aplicação hoje.”',
    continuation_question = 'Qual ensino bíblico parece a você apenas um costume antigo?',
    pastoral_guidance = 'Não use “era cultural” como resposta automática para textos difíceis. Também não replique formas antigas sem considerar aliança e cumprimento em Cristo. Escute especialmente quando a objeção envolve violência, escravidão, mulheres ou abuso e não minimize feridas reais.',
    doctrinal_references = '["Confissão de Fé de Westminster 1.6 — todo o conselho de Deus e circunstâncias ordenadas pela prudência cristã","Confissão de Fé de Westminster 19 — lei de Deus e distinções da administração mosaica","João Calvino, Institutas da Religião Cristã, II.10–11 — unidade e diversidade das alianças","Herman Bavinck, Dogmática Reformada — revelação histórica e aplicação universal"]',
    status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP, updated_by = 'revisão editorial individual V30'
WHERE slug = 'autoridade-confiabilidade-biblia-06';

UPDATE apologetics_objections
SET question_variations = '["A igreja escolheu a Bíblia","Foi um concílio que inventou o cânon","Constantino decidiu os livros da Bíblia","Quem colocou os livros na Bíblia"]',
    keywords = '["biblia","canon","concilios","constantino","igreja antiga","reconhecimento historico"]',
    quick_answer = 'Nenhum imperador ou concílio inventou a Bíblia. Os livros do Antigo Testamento já eram recebidos antes de Cristo, e os escritos apostólicos circulavam e eram lidos nas igrejas desde o primeiro século. Concílios posteriores registraram um reconhecimento já amplamente existente e ajudaram a resolver dúvidas locais; eles reconheceram autoridade, não a criaram.',
    full_answer = 'A história do cânon foi um processo de recepção, não uma decisão política repentina.

1. Jesus recebeu as Escrituras de Israel e falou da Lei, dos Profetas e dos Salmos. A igreja não começou com uma coleção vazia esperando uma votação.

2. Cartas apostólicas e Evangelhos eram copiados, enviados entre igrejas e lidos no culto. O próprio Novo Testamento aproxima os escritos apostólicos das demais Escrituras. A autoridade estava ligada a Cristo e aos apóstolos, não a um imperador.

3. Houve perguntas sobre alguns livros menores e rejeição de escritos tardios ou heréticos. Listas e concílios dos séculos seguintes ajudaram a registrar o consenso e proteger as igrejas. Niceia não decidiu o cânon, e Constantino não escolheu quais livros seriam Palavra de Deus.

4. Na compreensão reformada, a igreja é testemunha e guardiã da Escritura, mas permanece debaixo dela. Se a autoridade dependesse de um concílio, a Palavra seria subordinada à instituição; Westminster afirma que sua autoridade depende de Deus, que é a própria verdade.

Argumento para usar em campo: diferencie a data em que um documento foi reconhecido formalmente da data em que começou a possuir e exercer autoridade nas comunidades cristãs.',
    practical_example = 'Uma certidão reconhece publicamente uma realidade; não cria a pessoa que identifica. De modo limitado, listas e concílios documentaram quais escritos proféticos e apostólicos as igrejas já recebiam. A comparação não prova o cânon, mas esclarece a diferença entre reconhecer e criar.',
    suggested_dialogue = '“Você ouviu que Constantino ou o Concílio de Niceia escolheu a Bíblia? Essa afirmação mistura eventos diferentes. Os Evangelhos e as cartas apostólicas já circulavam muito antes. Podemos olhar quando esses textos foram citados e lidos e depois entender o papel real dos concílios.”',
    continuation_question = 'Você ouviu que algum concílio ou governante específico escolheu os livros?',
    pastoral_guidance = 'Não diga que todos os cristãos sempre concordaram imediatamente sobre cada livro. Explique as dúvidas localizadas e o consenso crescente. Evite teorias conspiratórias inversas e trate documentos históricos com precisão.',
    doctrinal_references = '["Confissão de Fé de Westminster 1.2–5 — cânon e autoridade que depende de Deus","João Calvino, Institutas da Religião Cristã, I.7 — a igreja recebe a Escritura","Michael J. Kruger, The Question of Canon — origem e reconhecimento do cânon","Herman Ridderbos, Redemptive History and the New Testament Scriptures — autoridade apostólica"]',
    status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP, updated_by = 'revisão editorial individual V30'
WHERE slug = 'autoridade-confiabilidade-biblia-07';

UPDATE apologetics_objections
SET question_variations = '["Os Evangelhos foram escritos séculos depois","Não havia testemunhas quando os Evangelhos foram escritos","As histórias sobre Jesus viraram lenda","Os Evangelhos são fontes tardias"]',
    keywords = '["evangelhos","data","testemunhas oculares","jesus historico","ressurreicao","fontes"]',
    quick_answer = 'Não. Os Evangelhos foram escritos no primeiro século, dentro da geração ligada às testemunhas de Jesus, e utilizaram tradição apostólica anterior. Além deles, as cartas de Paulo, ainda mais antigas, já anunciam morte, sepultamento, ressurreição e aparições de Cristo. Isso não obriga alguém a crer, mas impede tratar os Evangelhos como lendas surgidas muitos séculos depois.',
    full_answer = 'A confiabilidade dos Evangelhos deve ser examinada como testemunho antigo.

1. Eles pertencem ao primeiro século, não à Idade Média. Foram escritos quando pessoas ligadas aos acontecimentos ainda estavam vivas e quando afirmações poderiam ser confirmadas, contestadas e preservadas pelas comunidades que conheciam as testemunhas.

2. Lucas declara que investigou cuidadosamente relatos transmitidos por testemunhas oculares. João apresenta testemunho pessoal, e Marcos está ligado à pregação apostólica de Pedro. Mateus e os demais Evangelhos mostram conhecimento detalhado do ambiente judaico e geográfico.

3. A mensagem central é anterior aos próprios Evangelhos. Em 1 Coríntios 15, Paulo transmite uma confissão que já havia recebido sobre morte, sepultamento, ressurreição e testemunhas de Cristo. Portanto, a fé na ressurreição não nasceu após séculos de desenvolvimento lendário.

4. A fé reformada não repousa apenas numa probabilidade histórica: o Espírito Santo produz convicção por meio da Palavra. Isso não elimina a evidência; significa que fatos e testemunho são necessários, enquanto a certeza salvadora é obra de Deus no coração.

Argumento para usar em campo: pergunte o que a pessoa considera “tarde demais” e compare a distância temporal dos Evangelhos com outras fontes antigas normalmente usadas para conhecer a história.',
    practical_example = 'Lucas não começa dizendo “era uma vez”. Ele menciona relatos anteriores, testemunhas oculares, investigação cuidadosa, ordem do material e a intenção de oferecer certeza ao leitor. Essas são marcas de uma obra que pede exame histórico.',
    suggested_dialogue = '“Os Evangelhos não apareceram séculos depois. Eles são documentos do primeiro século e preservam testemunho apostólico. Isso não resolve automaticamente toda pergunta, mas muda a conversa. Podemos começar pelo prólogo de Lucas e pela tradição que Paulo já registra em 1 Coríntios 15?”',
    continuation_question = 'Qual data você ouviu para os Evangelhos e por que ela impediria sua confiabilidade?',
    pastoral_guidance = 'Não prometa que datação histórica, sozinha, produzirá fé. Apresente evidências com honestidade, reconheça debates sobre datas exatas e conduza a pessoa ao conteúdo do testemunho: quem é Jesus, o que ele fez e o que sua ressurreição exige.',
    doctrinal_references = '["Confissão de Fé de Westminster 1.5 — evidências da excelência e autoridade das Escrituras","B. B. Warfield, A Inspiração e Autoridade da Bíblia — testemunho apostólico e inspiração","Herman Ridderbos, A Vinda do Reino — testemunho dos Evangelhos sobre Jesus","Richard Bauckham, Jesus and the Eyewitnesses — Evangelhos e memória de testemunhas"]',
    status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP, updated_by = 'revisão editorial individual V30'
WHERE slug = 'autoridade-confiabilidade-biblia-08';

UPDATE apologetics_objections
SET question_variations = '["Por que obedecer à Bíblia","Quem deu autoridade à Bíblia","A Bíblia pode mandar na minha vida","Por que não seguir apenas minha consciência"]',
    keywords = '["biblia","autoridade","obediencia","consciencia","palavra de deus","cristo"]',
    quick_answer = 'A Bíblia tem autoridade porque é a Palavra de Deus, não porque uma igreja ou líder a impõe. Como Deus é Criador, Senhor e verdadeiro, sua Palavra tem o direito de corrigir nossas crenças, desejos e escolhas. Essa autoridade não legitima controle religioso: ela coloca líderes e instituições debaixo da mesma Escritura e conduz o pecador a Cristo, graça, liberdade e obediência.',
    full_answer = 'A questão final é quem possui o direito de definir verdade e bem.

1. Se Deus é Criador, não somos autônomos. Nossa consciência é importante, mas pode ser malformada e contraditória. A Palavra revela quem Deus é, quem somos, o que deu errado e como somos reconciliados com ele por Cristo.

2. A autoridade bíblica é ministerialmente anunciada, não criada por pastores. Nenhum líder pode usar um versículo isolado para exigir lealdade pessoal. A Escritura julga igreja, tradição, cultura, governo e experiência. Na tradição reformada, somente Deus é Senhor da consciência.

3. A Bíblia não oferece salvação por desempenho. Ela expõe o pecado, anuncia a obra suficiente de Cristo e ensina a obediência como fruto da graça. Autoridade sem Evangelho vira legalismo; graça sem autoridade vira permissão para moldar Deus à nossa imagem.

4. Submeter-se à Escritura não significa desligar a razão. Significa ouvir o texto no contexto, usar os dons de interpretação da igreja e permitir que a Palavra confronte também as conclusões de que mais gostamos.

Argumento para usar em campo: pergunte qual fonte ocupa hoje o lugar final de autoridade. Preferências pessoais, maioria e cultura também fazem exigências; a questão é qual autoridade pode justificar verdade, dignidade e esperança.',
    practical_example = 'Quando um líder ordena algo contrário ao caráter e ao ensino de Cristo, a autoridade bíblica não protege o abuso: ela o denuncia. O líder também deve prestar contas à Palavra. A Bíblia não entrega a consciência do cristão ao controle de outra pessoa.',
    suggested_dialogue = '“Todos vivemos segundo alguma autoridade: nossa vontade, a opinião do grupo, uma tradição ou Deus. A pergunta é qual delas merece a palavra final. Posso mostrar por que os cristãos recebem a Bíblia como voz de Deus e como essa mesma Bíblia limita o poder de líderes e conduz à graça de Cristo?”',
    continuation_question = 'O que hoje funciona como autoridade final para suas decisões e como você avalia se essa fonte é confiável?',
    pastoral_guidance = 'Pergunte se a pessoa sofreu manipulação religiosa. Não use autoridade bíblica para exigir concordância imediata nem para defender líderes. Mostre que Cristo acolhe pecadores, que a salvação é pela graça e que a própria Escritura submete toda liderança ao juízo de Deus.',
    doctrinal_references = '["Confissão de Fé de Westminster 1.4 e 1.10 — autoridade de Deus e juiz supremo das controvérsias","Confissão de Fé de Westminster 20.2 — somente Deus é Senhor da consciência","João Calvino, Institutas da Religião Cristã, I.6–9 — necessidade e autoridade da Escritura","Herman Bavinck, Dogmática Reformada, volume 1 — revelação, autoridade e fé"]',
    status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP, updated_by = 'revisão editorial individual V30'
WHERE slug = 'autoridade-confiabilidade-biblia-09';

DELETE FROM apologetics_scriptures
WHERE objection_id IN (
  SELECT id FROM apologetics_objections
  WHERE slug IN (
    'autoridade-confiabilidade-biblia-01','autoridade-confiabilidade-biblia-02',
    'autoridade-confiabilidade-biblia-03','autoridade-confiabilidade-biblia-05',
    'autoridade-confiabilidade-biblia-06','autoridade-confiabilidade-biblia-07',
    'autoridade-confiabilidade-biblia-08','autoridade-confiabilidade-biblia-09'
  )
);

INSERT INTO apologetics_scriptures (
  objection_id, book, chapter, verses, translation, translation_license, text, explanation, display_order
)
SELECT objection.id, scripture.book, scripture.chapter, scripture.verses,
       'Bíblia Livre (BLIVRE)',
       'CC BY 4.0 — Diego Santos, Mario Sérgio e Marco Teles; fonte: eBible.org/porbr2018',
       scripture.scripture_text, scripture.explanation, 0
FROM apologetics_objections objection
JOIN (VALUES
  ('autoridade-confiabilidade-biblia-01','2 Pedro','1','20-21','Sabendo primeiramente isto: que nenhuma profecia da Escritura é de interpretação particular. Porque a profecia jamais foi produzida pela vontade humana, mas os santos homens de Deus falaram conduzidos pelo Espírito Santo.','Pedro mantém juntas a participação real dos autores humanos e a condução soberana do Espírito. A mensagem não nasceu de mera vontade humana.'),
  ('autoridade-confiabilidade-biblia-02','1 Pedro','1','24-25','Pois toda carne é como a erva, e toda glória humana como a flor da erva. A erva se seca, e sua flor cai; mas a palavra do Senhor permanece para sempre. E esta é a palavra que foi evangelizada entre vós.','A fragilidade humana é contrastada com a permanência da Palavra do Senhor. A preservação não torna cada copista inspirado, mas expressa a fidelidade de Deus em conservar sua mensagem.'),
  ('autoridade-confiabilidade-biblia-03','Lucas','24','44-45','E disse-lhes: “Estas são as palavras que eu vos disse, estando eu ainda convosco: que era necessário que se cumprissem todas as coisas escritas acerca de mim na Lei de Moisés, nos profetas e nos salmos”. Então ele lhes abriu o entendimento, para compreenderem as Escrituras.','Jesus recebe as Escrituras de Israel em suas divisões reconhecidas e mostra que sua unidade encontra cumprimento nele.'),
  ('autoridade-confiabilidade-biblia-05','Neemias','8','8','E leram no livro da lei de Deus o declarando, e explicando o sentido, para que pudessem entender o que era lido.','A Palavra foi lida e seu sentido explicado para que o povo entendesse. Tradução e exposição servem à compreensão; não substituem a autoridade do texto.'),
  ('autoridade-confiabilidade-biblia-06','Atos','17','22-23,30-31','E Paulo, estando no meio do areópago, disse: Homens atenienses, eu vejo em tudo como vós sois muito religiosos; porque enquanto eu passava pela cidade e via vossos santuários, achei também um altar, em que estava escrito: AO DEUS DESCONHECIDO. Este a quem vós prestais devoção sem conhecer, este é o que eu vos anuncio. Portanto Deus, tendo desconsiderado os tempos da vossa ignorância, agora anuncia a todas as pessoas, em todo lugar, para que se arrependam.','Paulo compreende o contexto dos atenienses e usa uma ponte cultural, mas não relativiza a verdade: anuncia o Criador, confronta a idolatria e chama ao arrependimento.'),
  ('autoridade-confiabilidade-biblia-07','2 Pedro','3','15-16','Assim como também nosso irmão Paulo vos escreveu, segundo a sabedoria que lhe foi dada; como também em todas as suas cartas, ele fala nelas destas coisas; entre as quais há algumas coisas difíceis de entender, as quais os ignorantes e os inconstantes distorcem, assim como também as outras Escrituras, para a própria perdição deles.','Pedro trata as cartas de Paulo junto das demais Escrituras. Isso mostra reconhecimento de autoridade apostólica dentro do próprio período do Novo Testamento.'),
  ('autoridade-confiabilidade-biblia-08','Lucas','1','1-4','Como muitos empreenderam pôr em ordem o relato das coisas que entre nós se cumpriram, conforme nos transmitiram os que as viram desde o princípio, e foram servidores da palavra, também pareceu-me bem que eu, havendo-me já informado com precisão de tudo desde o princípio, escrevesse-as em ordem a ti, ó excelentíssimo Teófilo, para que tu conheças a certeza das coisas de que foste ensinado.','Lucas descreve fontes anteriores, testemunhas oculares, investigação cuidadosa e propósito de oferecer certeza. O Evangelho se apresenta como testemunho examinável, não como lenda tardia.'),
  ('autoridade-confiabilidade-biblia-09','Hebreus','4','12-13','Porque a palavra de Deus é viva e eficaz, e mais afiada do que toda espada de dois gumes, e que penetra até a divisão da alma e do espírito, das juntas e das medulas, e é apta para julgar os pensamentos e intenções do coração. E não há criatura alguma encoberta diante dele.','A Palavra não é objeto passivo submetido ao nosso gosto; por meio dela, Deus examina o coração e nos chama a prestar contas, conduzindo em seguida ao Sumo Sacerdote cheio de graça.')
) AS scripture(slug, book, chapter, verses, scripture_text, explanation)
  ON scripture.slug = objection.slug;
