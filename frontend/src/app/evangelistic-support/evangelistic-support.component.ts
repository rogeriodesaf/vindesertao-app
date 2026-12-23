import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { AuthService } from '../core/auth.service';
import { NotificationService } from '../core/notification.service';
import { ApologeticsCategory, ApologeticsContentStatus, ApologeticsObjection, ApologeticsObjectionRequest, ApologeticsObjectionSummary, ScripturePassage } from '../core/models';

type ModuleMode = 'evangelism' | 'study' | 'training' | 'admin';
type TrainingLevel = 'Iniciante' | 'Intermediário' | 'Avançado';
interface TrainingScenario {
  profile: string;
  opening: string;
  options: Array<{ text: string; feedback: string; good: boolean }>;
  scripture: { reference: string; text: string };
  conversation: { listen: string; gospel: string; deepen: string };
  practicalSteps: string[];
  reformedBasis: string;
  reformedReference: string;
}
interface SocialShareCard { kind: 'answer' | 'scripture'; label: string; title: string; text: string; context?: string; }

const TRAINING: TrainingScenario[] = [
  { profile: 'Pessoa ateia', opening: '“Eu não vejo nenhuma razão para acreditar em Deus.”', options: [
    { text: 'Perguntar quais razões ela já considerou e escutar sua história.', feedback: 'Boa abertura: esclarece a objeção e demonstra respeito antes de apresentar evidências.', good: true },
    { text: 'Dizer que ela sabe que Deus existe e está mentindo.', feedback: 'Acusar a pessoa fecha o diálogo e não demonstra mansidão.', good: false },
    { text: 'Mudar de assunto para evitar uma pergunta difícil.', feedback: 'Reconhecer limites é legítimo; ignorar a pergunta enfraquece a conversa.', good: false }
  ], scripture: { reference: 'Romanos 1:19-20', text: 'Pois o que se pode conhecer a respeito de Deus é manifesto entre eles, porque Deus lhes manifestou. Porque os atributos invisíveis de Deus, isto é, o seu eterno poder e a sua divindade, claramente se reconhecem, desde a criação do mundo, sendo percebidos por meio das coisas que Deus fez. Por isso, os seres humanos são indesculpáveis.' },
    conversation: {
      listen: '“Entendo. Quando você diz que não vê razão, você está pensando na falta de evidências, no sofrimento do mundo ou em alguma experiência ruim com a religião?”',
      gospel: '“A fé cristã não começa pedindo um salto no escuro. A ordem da criação aponta para o Criador, e Deus se revelou de modo decisivo em Jesus, em sua vida, morte e ressurreição. Posso ouvir o que você já examinou e depois explicar por que Cristo é central?”',
      deepen: '“Romanos ensina que o ser humano não é um observador totalmente neutro: precisamos de evidências, mas também da graça de Deus para reconhecer e amar a verdade. Por isso não quero vencê-lo numa discussão; quero convidá-lo a examinar Cristo e pedir que Deus ilumine nós dois.”'
    }, practicalSteps: ['Descubra primeiro o que “nenhuma razão” significa para aquela pessoa.', 'Apresente uma razão por vez, sem despejar uma lista de argumentos.', 'Conduza da revelação na criação para a revelação salvadora em Cristo.'],
    reformedBasis: 'A teologia reformada distingue revelação geral e especial: a criação torna Deus conhecido, mas somente a Palavra aplicada pelo Espírito conduz ao conhecimento salvador de Cristo.', reformedReference: 'Confissão de Fé de Westminster 1.1 e João Calvino, Institutas I.3–5.' },
  { profile: 'Pessoa religiosa', opening: '“Sempre fiz o bem. Acho que Deus vai considerar isso.”', options: [
    { text: 'Honrar sua preocupação com o bem e perguntar como boas obras removeriam a culpa.', feedback: 'A resposta acolhe e conduz à graça sem desprezar a pessoa.', good: true },
    { text: 'Usar a Lei de Deus com mansidão para mostrar que até um único pecado nos torna transgressores e sem mérito próprio, conduzindo então à justiça de Cristo.', feedback: 'Abordagem válida: Tiago 2:10 não ensina que todos os pecados têm a mesma gravidade, mas que a Lei é uma unidade e que quebrá-la em um ponto já nos torna transgressores diante do único Legislador. Aplique isso a todos, inclusive a si mesmo, sem humilhar a pessoa, e apresente Cristo como a única esperança.', good: true },
    { text: 'Concordar que pessoas boas não precisam de Cristo.', feedback: 'Isso perde a universalidade do pecado e a centralidade de Cristo.', good: false }
  ], scripture: { reference: 'Efésios 2:8-10', text: 'Porque pela graça vocês são salvos, mediante a fé; e isto não vem de vocês, é dom de Deus; não de obras, para que ninguém se glorie. Pois somos feitura dele, criados em Cristo Jesus para boas obras, as quais Deus de antemão preparou para que andássemos nelas.' },
    conversation: {
      listen: '“É bom que você se preocupe em fazer o bem. Posso perguntar: como nossas boas ações apagariam aquilo que já fizemos de errado diante de um Deus perfeitamente justo?”',
      gospel: '“A Bíblia não diz que somos aceitos porque acumulamos méritos. Deus salva pela graça, mediante a fé em Cristo. As boas obras são importantes, mas vêm como fruto da salvação, não como pagamento por ela.”',
      deepen: '“Não precisamos calcular quantos pecados alguém cometeu para reconhecer sua culpa. Mesmo aquilo que chamamos de ‘uma pequena mentira’ viola a Lei do Deus santo e mostra que não possuímos mérito para exigir o Reino. Tiago 2:10 não diz que todos os pecados têm a mesma gravidade, mas que quem quebra um ponto da Lei já se torna transgressor. Por isso nossa esperança é Cristo: ele cumpriu a justiça que não cumprimos e levou a culpa de pecadores.”'
    }, practicalSteps: ['Reconheça o valor social das boas ações sem chamá-las de mérito salvador.', 'Use a lei de Deus para revelar a necessidade de graça, incluindo a si mesmo.', 'Explique a ordem: graça, fé e salvação; depois, boas obras como fruto.'],
    reformedBasis: 'A Lei revela o pecado e elimina toda pretensão de mérito. A justificação é somente pela fé, com base na justiça de Cristo; as obras evidenciam uma fé viva, mas nunca compram aceitação diante de Deus.', reformedReference: 'Confissão de Fé de Westminster 11, 16 e 19.6; João Calvino, Institutas II.7 e III.11.' },
  { profile: 'Pessoa ferida pela igreja', opening: '“Fui muito machucado por líderes. Não quero saber de igreja.”', options: [
    { text: 'Reconhecer a gravidade da ferida, escutar e não defender quem causou o dano.', feedback: 'Acolhimento e verdade vêm antes de qualquer convite institucional.', good: true },
    { text: 'Dizer que ela deve esquecer e perdoar imediatamente.', feedback: 'Isso minimiza o dano e pode repetir uma dinâmica de abuso espiritual.', good: false },
    { text: 'Explicar que toda igreja erra e encerrar o assunto.', feedback: 'A frase é insuficiente e insensível diante de uma ferida real.', good: false }
  ], scripture: { reference: 'Salmos 34:18', text: 'Perto está o SENHOR dos que têm o coração quebrantado; ele salva os de espírito oprimido.' },
    conversation: {
      listen: '“Sinto muito pelo que fizeram com você. Não quero defender o líder nem apressar sua dor. Se você se sentir seguro, quer me contar o que aconteceu e do que precisa agora?”',
      gospel: '“O abuso cometido em nome de Deus não representa o caráter de Jesus. Cristo se aproxima dos feridos e também julga pastores que usam o rebanho para si. Posso mostrar como a própria Bíblia denuncia esse tipo de liderança?”',
      deepen: '“Uma igreja fiel não exige silêncio para proteger sua reputação: líderes estão debaixo da Palavra e devem prestar contas. Perdão cristão não chama o mal de bem, não elimina justiça nem exige reconciliação sem verdade e segurança.”'
    }, practicalSteps: ['Escute sem investigar como interrogador e sem prometer sigilo absoluto em caso de risco.', 'Não pressione a pessoa a voltar imediatamente ao ambiente que a feriu.', 'Se houver crime, perigo ou abuso atual, priorize proteção e ajuda responsável.'],
    reformedBasis: 'Cristo é o único cabeça da Igreja; pastores exercem autoridade ministerial e limitada pela Palavra. Disciplina e prestação de contas protegem o rebanho, não a imagem do líder.', reformedReference: 'Confissão de Fé de Westminster 25.6 e 30; João Calvino, Institutas IV.8–12.' },
  { profile: 'Pessoa em sofrimento', opening: '“Se Deus me ama, por que deixou isso acontecer?”', options: [
    { text: 'Ouvir a dor, reconhecer que não há resposta simples e mostrar a compaixão de Cristo.', feedback: 'Boa condução pastoral: presença, honestidade e esperança em Cristo.', good: true },
    { text: 'Afirmar que todo sofrimento é consequência de um pecado específico.', feedback: 'Essa conclusão não é bíblica para cada caso e pode ferir profundamente.', good: false },
    { text: 'Dar uma explicação filosófica longa sem perguntar o que aconteceu.', feedback: 'Argumentos podem ajudar depois; primeiro é preciso compreender a pessoa.', good: false }
  ], scripture: { reference: 'Hebreus 4:15-16', text: 'Porque não temos sumo sacerdote que não possa se compadecer das nossas fraquezas; pelo contrário, ele foi tentado em todas as coisas, à nossa semelhança, mas sem pecado. Portanto, aproximemo-nos do trono da graça com confiança, a fim de recebermos misericórdia e encontrarmos graça para ajuda em momento oportuno.' },
    conversation: {
      listen: '“Eu não quero reduzir sua dor a uma explicação rápida. O que aconteceu? Como isso tem afetado você?”',
      gospel: '“Não sei por que Deus permitiu este sofrimento específico, mas sei que ele não permaneceu distante: Jesus entrou em nosso sofrimento, foi injustiçado e morreu. Ele compreende sua fraqueza e convida você a buscar misericórdia e ajuda.”',
      deepen: '“A Bíblia afirma que Deus governa sem ser o autor moral do pecado e que até o mal não frustrará seu propósito. A cruz é a maior prova: homens fizeram o mal, Deus permaneceu santo e transformou aquele ato na salvação de seu povo.”'
    }, practicalSteps: ['Pergunte e escute antes de formular uma defesa.', 'Não atribua um pecado específico como causa sem fundamento bíblico.', 'Ofereça presença, oração e ajuda concreta, não apenas conceitos.'],
    reformedBasis: 'A providência de Deus alcança todas as coisas sem tornar Deus autor do pecado; na cruz, sua soberania, justiça e amor aparecem juntos.', reformedReference: 'Confissão de Fé de Westminster 3.1 e 5.4; João Calvino, Institutas I.16–18.' },
  { profile: 'Pessoa que teme não ser perdoada', opening: '“O que eu fiz é grave demais. Deus não vai me querer.”', options: [
    { text: 'Não minimizar o pecado e apresentar a suficiência da graça de Cristo.', feedback: 'Equilibra responsabilidade e esperança na obra suficiente de Jesus.', good: true },
    { text: 'Dizer que o pecado provavelmente não foi tão grave.', feedback: 'Minimizar impede confissão honesta e faz a esperança depender de opinião humana.', good: false },
    { text: 'Prometer que não haverá consequências se ela se converter.', feedback: 'Perdão não apaga necessariamente consequências temporais.', good: false }
  ], scripture: { reference: '1 João 1:9', text: 'Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça.' },
    conversation: {
      listen: '“Não vou dizer que seu pecado é pequeno. Mas também não vou dizer que ele é maior do que a obra de Cristo. Você quer contar o que está pesando em sua consciência?”',
      gospel: '“O perdão não depende de você conseguir compensar o passado. Quem confessa o pecado e descansa em Cristo encontra um Salvador suficiente, que perdoa e purifica.”',
      deepen: '“Deus não ignora a justiça para perdoar: Cristo satisfez a justiça em favor de seu povo. Arrependimento inclui abandonar o pecado, reparar o que for possível e aceitar consequências, mas a justificação repousa em Cristo, não nessa reparação.”'
    }, practicalSteps: ['Não peça detalhes desnecessários nem transforme confissão em curiosidade.', 'Diferencie culpa diante de Deus, consequências e possível reparação à vítima.', 'Se houver vítima ou crime, não use o perdão para impedir proteção e justiça.'],
    reformedBasis: 'Na justificação, Deus perdoa e recebe o pecador somente por causa da justiça de Cristo; arrependimento verdadeiro acompanha a fé e produz frutos.', reformedReference: 'Confissão de Fé de Westminster 11 e 15; Catecismo de Heidelberg, perguntas 60–61.' },
  { profile: 'Pessoa agnóstica', opening: '“Talvez Deus exista, mas acho que ninguém pode saber.”', options: [
    { text: 'Perguntar que tipo de evidência ela consideraria e apresentar como Deus se revela em Cristo.', feedback: 'A resposta respeita a cautela e convida a examinar uma afirmação concreta.', good: true },
    { text: 'Tratar toda dúvida como rebeldia consciente.', feedback: 'Isso ignora dúvidas sinceras e encerra uma conversa que poderia avançar.', good: false },
    { text: 'Concordar que nenhuma verdade religiosa pode ser conhecida.', feedback: 'Essa própria afirmação precisaria ser conhecida; examine-a com gentileza.', good: false }
  ], scripture: { reference: 'João 1:18', text: 'Ninguém jamais viu Deus; o Deus unigênito, que está junto do Pai, é quem o revelou.' },
    conversation: {
      listen: '“O que faria você considerar que algum conhecimento sobre Deus é possível? Sua dúvida é sobre nossas limitações ou sobre Deus não ter se revelado?”',
      gospel: '“Concordo que não poderíamos descobrir Deus por esforço próprio. A afirmação cristã é justamente que Deus tomou a iniciativa e se revelou na criação, na Escritura e plenamente em Jesus.”',
      deepen: '“Não estou dizendo que compreendemos Deus por completo. Conhecer verdadeiramente não é conhecer exaustivamente. Se Jesus é quem afirmou ser e ressuscitou, então o agnosticismo precisa lidar com uma revelação pública, não apenas com sentimentos religiosos privados.”'
    }, practicalSteps: ['Diferencie conhecer verdadeiramente de conhecer tudo.', 'Pergunte quais evidências a pessoa aceitaria antes de apresentá-las.', 'Conduza a conversa à identidade, às palavras e à ressurreição de Jesus.'],
    reformedBasis: 'Deus é incompreensível em sua plenitude, mas pode ser conhecido verdadeiramente porque decidiu se revelar; o Espírito confirma essa Palavra no coração.', reformedReference: 'Confissão de Fé de Westminster 1.1 e 2.1; Herman Bavinck, Dogmática Reformada, vol. 2.' },
  { profile: 'Pessoa indiferente', opening: '“Religião não é uma questão importante para mim.”', options: [
    { text: 'Perguntar onde ela encontra sentido, esperança e resposta para a morte.', feedback: 'Perguntas pessoais e respeitosas ajudam a revelar por que o Evangelho importa.', good: true },
    { text: 'Tentar assustá-la imediatamente.', feedback: 'A urgência é real, mas manipulação pelo medo não é uma condução fiel.', good: false },
    { text: 'Encerrar dizendo que um dia ela mudará de ideia.', feedback: 'A resposta perde a oportunidade de escutar e apresentar Cristo.', good: false }
  ], scripture: { reference: 'Hebreus 9:27-28', text: 'E, assim como aos homens está ordenado morrerem uma só vez, vindo, depois disso, o juízo, assim também Cristo, tendo-se oferecido uma vez por todas para tirar os pecados de muitos, aparecerá segunda vez, não para tirar pecados, mas para salvar aqueles que esperam por ele.' },
    conversation: {
      listen: '“Entendo. O que hoje dá sentido à sua vida e sustenta sua esperança quando você pensa em perda, culpa e morte?”',
      gospel: '“Jesus não veio oferecer apenas uma atividade religiosa. Ele veio reconciliar pecadores com Deus e vencer a morte. Por isso a pergunta sobre quem ele é alcança toda a vida, mesmo quando religião não parece urgente.”',
      deepen: '“Ignorar uma realidade não a torna menos verdadeira. A Bíblia fala honestamente de morte e juízo, mas no mesmo texto anuncia Cristo, que se ofereceu para tirar pecados. A urgência cristã nasce dessa esperança, não de manipulação.”'
    }, practicalSteps: ['Conecte o Evangelho às perguntas reais da pessoa, sem criar medo artificial.', 'Fale de morte e juízo junto com a suficiência de Cristo.', 'Deixe uma pergunta para reflexão e respeite o tempo da conversa.'],
    reformedBasis: 'A vida pertence ao Criador e caminha para o juízo; a única esperança não é uma prática religiosa, mas a mediação suficiente de Cristo.', reformedReference: 'Confissão de Fé de Westminster 8, 32 e 33; Catecismo de Heidelberg, pergunta 1.' },
  { profile: 'Pessoa que crê em todas as religiões', opening: '“No fundo, todas as religiões levam ao mesmo Deus.”', options: [
    { text: 'Perguntar como afirmações contraditórias podem ser igualmente verdadeiras e apresentar Jesus.', feedback: 'A resposta examina a ideia sem ridicularizar outras crenças.', good: true },
    { text: 'Falar de outras religiões de forma ofensiva.', feedback: 'Desrespeito contradiz a mansidão cristã e desloca a conversa de Cristo.', good: false },
    { text: 'Dizer apenas que a sua religião é melhor.', feedback: 'O Evangelho deve ser explicado, não tratado como preferência pessoal.', good: false }
  ], scripture: { reference: 'João 14:6', text: 'Jesus respondeu: — Eu sou o caminho, a verdade e a vida; ninguém vem ao Pai senão por mim.' },
    conversation: {
      listen: '“Posso perguntar o que você quer dizer com ‘o mesmo Deus’? As religiões fazem afirmações diferentes sobre Deus, o problema humano e a salvação.”',
      gospel: '“O cristianismo não diz apenas que um caminho é melhor. Jesus afirma ser o caminho porque somente ele reconcilia pecadores com o Pai por sua morte e ressurreição.”',
      deepen: '“Dizer que todas são iguais pode parecer respeitoso, mas apaga as convicções reais de cada fé. Podemos respeitar pessoas sem declarar compatíveis afirmações contraditórias. A questão decisiva é se a afirmação de Jesus é verdadeira.”'
    }, practicalSteps: ['Peça à pessoa que defina o que entende por Deus e salvação.', 'Compare afirmações centrais sem caricaturar outras religiões.', 'Mantenha o foco na pessoa e na obra de Cristo, não em superioridade cultural.'],
    reformedBasis: 'Solus Christus: somente Cristo é o mediador entre Deus e os seres humanos, e a salvação está inteiramente em sua obra.', reformedReference: 'Confissão de Fé de Westminster 8.1 e 10.4; Catecismo Maior de Westminster, pergunta 60.' },
  { profile: 'Pessoa que deseja conhecer Jesus', opening: '“Quero seguir Jesus, mas não sei como começar.”', options: [
    { text: 'Explicar arrependimento e fé, ouvir sua compreensão e orar com ela se permitir.', feedback: 'A resposta apresenta o Evangelho com clareza e acompanha a pessoa.', good: true },
    { text: 'Entregar uma lista extensa de regras antes de falar da graça.', feedback: 'Obediência é fruto; primeiro apresente a pessoa e a obra de Cristo.', good: false },
    { text: 'Garantir salvação apenas porque ela demonstrou interesse.', feedback: 'Interesse é precioso, mas conduza-a à fé pessoal em Cristo.', good: false }
  ], scripture: { reference: 'Marcos 1:15', text: 'Ele dizia: — O tempo está cumprido, e o Reino de Deus está próximo; arrependam-se e creiam no evangelho.' },
    conversation: {
      listen: '“Fico feliz com sua pergunta. Antes de tudo, quem você entende que Jesus é e o que acredita que ele veio fazer?”',
      gospel: '“Começar a seguir Jesus é arrepender-se — abandonar o governo do pecado — e confiar nele e em sua obra, não em seu próprio merecimento. Podemos ler juntos o Evangelho e conversar com Deus em oração.”',
      deepen: '“Nem uma oração decorada nem uma decisão emocional salvam por si mesmas. A salvação é obra da graça: o Espírito dá nova vida, e a pessoa responde com arrependimento e fé. Depois, ela cresce pela Palavra, oração, batismo e comunhão numa igreja fiel.”'
    }, practicalSteps: ['Confira se a pessoa compreendeu pecado, graça, Cristo, arrependimento e fé.', 'Convide-a a orar, mas não transforme palavras específicas numa fórmula salvadora.', 'Combine acompanhamento e aproximação de uma igreja bíblica responsável.'],
    reformedBasis: 'Conversão envolve fé salvadora e arrependimento para a vida, ambos frutos da graça de Deus; a nova obediência nasce da união com Cristo.', reformedReference: 'Confissão de Fé de Westminster 13–15; Cânones de Dort III/IV.11–14.' },
  { profile: 'Pessoa com dúvidas sobre a Bíblia', opening: '“A Bíblia foi alterada e não dá para confiar nela.”', options: [
    { text: 'Perguntar qual alteração ela tem em mente e examinar evidências e textos no contexto.', feedback: 'Esclarecer a alegação evita respostas genéricas e demonstra honestidade.', good: true },
    { text: 'Dizer que questionar a Bíblia é proibido.', feedback: 'A fé cristã não precisa temer investigação séria.', good: false },
    { text: 'Responder que basta acreditar sem fazer perguntas.', feedback: 'Isso não atende a objeção nem o chamado para responder com razões.', good: false }
  ], scripture: { reference: '1 Pedro 1:24-25', text: 'Porque “toda a humanidade é como a erva do campo, e toda a sua glória é como a flor da erva. A erva seca, e a flor cai; mas a palavra do Senhor permanece para sempre.” Esta palavra é o evangelho que foi anunciado a vocês.' },
    conversation: {
      listen: '“Qual alteração específica você ouviu mencionar? Foi uma diferença entre traduções, uma variante de manuscrito ou uma mudança deliberada?”',
      gospel: '“Existem variantes conhecidas entre cópias antigas, e estudiosos as comparam publicamente. Isso é diferente de a mensagem ter sido secretamente reescrita. Nenhuma doutrina central cristã depende de uma variante incerta.”',
      deepen: '“A fé reformada não ensina que cada copista ou tradução foi inspirado. Deus inspirou os textos originais e, em sua providência, preservou sua Palavra por muitos manuscritos que podem ser comparados. Podemos examinar o exemplo concreto em vez de fazer uma afirmação genérica.”'
    }, practicalSteps: ['Peça sempre o exemplo concreto antes de responder.', 'Diferencie inspiração, transmissão manuscrita e tradução.', 'Admita variantes reais e mostre como a comparação dos manuscritos funciona.'],
    reformedBasis: 'A inspiração pertence aos textos originais; a providência de Deus preservou sua Palavra, e as traduções fiéis comunicam essa Palavra ao povo.', reformedReference: 'Confissão de Fé de Westminster 1.8; B. B. Warfield, A Inspiração e Autoridade da Bíblia.' }
];

@Component({
  selector: 'app-evangelistic-support', standalone: true, imports: [CommonModule, FormsModule],
  styleUrl: './evangelistic-support.component.css',
  template: `
    <section class="page apologetics-page">
      <header class="apologetics-hero"><div><span class="eyebrow">Evangelismo e Apologética</span><h1>Respondendo com a Palavra</h1><p>Respostas bíblicas para conversas reais, com clareza, mansidão e respeito.</p></div>@if (selected()) { <button type="button" class="secondary" (click)="restart()">↻ Reiniciar diálogo</button> }</header>
      <nav class="apologetics-tabs" aria-label="Modos do módulo"><button [class.active]="mode() === 'evangelism'" (click)="setMode('evangelism')">⚡ Evangelismo</button><button [class.active]="mode() === 'study'" (click)="setMode('study')">▤ Estudo</button><button [class.active]="mode() === 'training'" (click)="setMode('training')">◎ Treinamento</button>@if (isAdmin()) { <button [class.active]="mode() === 'admin'" (click)="setMode('admin')">⚙ Conteúdo</button> }</nav>

      @if (mode() === 'training') {
        <section class="apologetics-training detail-card"><div class="section-heading"><div><span class="eyebrow">Simulador</span><h2>Pratique uma conversa</h2><p class="muted">Escolha uma abordagem e aprenda como transformá-la numa resposta bíblica.</p></div><label>Nível<select [ngModel]="trainingLevel()" (ngModelChange)="setTrainingLevel($event)"><option>Iniciante</option><option>Intermediário</option><option>Avançado</option></select></label></div>
          <div class="training-person"><span>◉</span><div><small>{{ trainingScenario().profile }}</small><blockquote>{{ trainingScenario().opening }}</blockquote></div></div><h3>Como você responderia?</h3>
          <div class="training-options">@for (option of trainingScenario().options; track option.text; let index = $index) { <button [class.chosen]="trainingChoice() === index" (click)="trainingChoice.set(index)">{{ option.text }}</button> }</div>
          @if (chosenTrainingOption(); as choice) {
            <aside class="training-feedback" [class.good]="choice.good"><strong>{{ choice.good ? 'Boa condução' : 'Ponto de atenção' }}</strong><p>{{ choice.feedback }}</p></aside>
            <div class="training-coaching">
              <section class="training-model-answer"><span class="eyebrow">O que o projetista pode falar · {{ trainingLevel() }}</span><blockquote>{{ trainingModelAnswer() }}</blockquote></section>
              <section class="training-scripture"><div><span class="eyebrow">Fundamentação bíblica</span><h3>{{ trainingScenario().scripture.reference }}</h3></div><span class="training-translation">NAA</span><blockquote>{{ trainingScenario().scripture.text }}</blockquote><small>Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil. Todos os direitos reservados.</small></section>
              <div class="training-guidance-grid">
                <section><span class="eyebrow">Aplicação prática</span><h3>Como conduzir</h3><ol>@for (step of trainingScenario().practicalSteps; track step) { <li>{{ step }}</li> }</ol></section>
                <section><span class="eyebrow">Teologia reformada</span><h3>Por que essa resposta é fiel</h3><p>{{ trainingScenario().reformedBasis }}</p><small>{{ trainingScenario().reformedReference }}</small></section>
              </div>
              <div class="training-checklist"><strong>Confira antes de avançar</strong><ul><li>Clareza</li><li>Fundamentação bíblica</li><li>Centralidade de Cristo</li><li>Amor e mansidão</li></ul></div>
              <button class="training-next" (click)="nextTraining()">Próximo cenário →</button>
            </div>
          }
        </section>
      } @else if (mode() === 'admin') {
        <section class="admin-toolbar detail-card"><div><h2>Administração de conteúdo</h2><p class="muted">Somente conteúdo aprovado e publicado aparece aos usuários.</p></div><div class="actions"><button class="secondary" (click)="newCategory()">Nova categoria</button><button class="secondary" (click)="exportJson()">Exportar JSON</button><label class="button secondary">Importar JSON<input type="file" accept="application/json" (change)="importJson($event)" hidden></label><button (click)="newObjection()">Nova objeção</button></div></section>
        <div class="admin-status-grid">@for (status of statuses; track status.label) { <button [class.active]="statusFilter() === status.value" (click)="statusFilter.set(status.value); loadList()"><strong>{{ statusCount(status.value) }}</strong><span>{{ status.label }}</span></button> }</div><ng-container *ngTemplateOutlet="library" />
      } @else if (selected()) {
        @if (selected(); as item) {
        <article class="objection-detail"><div class="dialog-breadcrumb"><button class="secondary" [disabled]="history().length < 2" (click)="goBack()">← Voltar</button><span>{{ item.categoryName }}</span><button class="icon-button" [attr.aria-label]="item.favorite ? 'Remover favorito' : 'Favoritar'" (click)="toggleFavorite(item)">{{ item.favorite ? '★' : '☆' }}</button></div>
          @if (isAdmin() && item.status !== 'PUBLISHED') { <div class="review-banner"><strong>Conteúdo não publicado</strong><span>{{ statusLabel(item.status) }}. Confira a teologia e cada citação antes de aprovar.</span><button class="secondary" (click)="edit(item)">Editar</button></div> }
          <section class="answer-lead detail-card"><span class="eyebrow">Objeção</span><h2>“{{ item.question }}”</h2><div class="quick-answer"><span>Resposta rápida</span><p>{{ item.quickAnswer }}</p></div><div class="answer-actions"><button (click)="copyAnswer(item)">⧉ Copiar</button><button class="secondary" (click)="share(item)">↗ Criar card</button></div></section>
          <section class="detail-card prose-card"><span class="eyebrow">Preparo para a conversa</span><h3>Argumentos que o projetista pode usar</h3><p>{{ item.fullAnswer }}</p></section>
          <section class="detail-card scripture-section"><span class="eyebrow">Fundamentação bíblica</span><h3>A Palavra no contexto</h3>@for (passage of item.scriptures; track passage.id || $index) { <article class="scripture-card"><header><strong>{{ passage.book }} {{ passage.chapter }}:{{ passage.verses }}</strong><span>{{ passage.translation }}</span></header><blockquote>{{ passage.text }}</blockquote><div class="content-share-row"><span>Compartilhe a Palavra</span><button type="button" class="secondary" (click)="openScriptureShare(passage)">↗ Criar card</button></div><details [open]="mode() === 'study'"><summary>Entendendo o versículo</summary><p>{{ passage.explanation }}</p><small>Licença: {{ passage.translationLicense }}</small></details></article> } @empty { <div class="content-missing"><strong>Passagens ainda não conferidas.</strong><span>O conteúdo não pode ser aprovado ou publicado até conter textos integrais licenciados.</span></div> }</section>
          <div class="answer-grid">@if (item.practicalExample) { <section class="detail-card"><h3>◈ Exemplo prático</h3><p>{{ item.practicalExample }}</p><small>Ilustração auxiliar; a autoridade final está nas Escrituras.</small></section> } @if (item.suggestedDialogue) { <section class="detail-card"><h3>◌ Como responder</h3><blockquote>{{ item.suggestedDialogue }}</blockquote></section> }</div>
          <section class="detail-card study-notes"><span class="eyebrow">Teologia reformada</span><h3>Autores e documentos para aprofundar</h3><p class="doctrine-help">Os links abrem as fontes externas em uma nova aba.</p><div class="doctrine-chips">@for (reference of item.doctrinalReferences; track reference) { <a [href]="doctrinalReferenceUrl(reference)" target="_blank" rel="noopener noreferrer" [attr.aria-label]="'Abrir fonte externa: ' + reference"><span>{{ reference }}</span><b aria-hidden="true">Fonte ↗</b></a> }</div>@if (mode() === 'study') { <details><summary>Glossário essencial</summary><dl><dt>Justificação</dt><dd>Deus declara justo quem confia em Cristo, com base na justiça de Cristo.</dd><dt>Regeneração</dt><dd>O Espírito Santo concede nova vida espiritual.</dd><dt>Santificação</dt><dd>Deus transforma progressivamente o cristão à semelhança de Cristo.</dd></dl></details> }</section>
          @if (item.continuationQuestion) { <section class="reflection-callout"><span>Como continuar a conversa</span><strong>“{{ item.continuationQuestion }}”</strong></section> }
          <section class="detail-card related-section"><span class="eyebrow">Possíveis novas objeções</span><h3>Para onde a conversa pode seguir?</h3><div class="related-list">@for (related of item.relatedObjections; track related.id) { <button (click)="open(related.slug)"><span>{{ related.categoryName }}</span><strong>{{ related.question }}</strong><b>→</b></button> } @empty { <p class="muted">Nenhuma continuação publicada.</p> }</div></section>
          @if (item.pastoralGuidance) { <aside class="pastoral-care"><strong>♡ Cuidados na abordagem</strong><p>{{ item.pastoralGuidance }}</p></aside> }
        </article>
        }
      } @else { <ng-container *ngTemplateOutlet="library" /> }

      <ng-template #library><section class="apologetics-library"><div class="search-box"><span>⌕</span><input [(ngModel)]="query" (ngModelChange)="scheduleSearch()" placeholder="Digite uma dúvida, frase ou palavra-chave…" aria-label="Pesquisar objeções"><button class="secondary" (click)="query=''; loadList()">Limpar</button></div>
        @if (mode() === 'study') { <div class="study-filters"><button class="secondary" [class.active]="favoritesOnly()" (click)="toggleFavoritesFilter()">★ Favoritos</button><button class="secondary" (click)="showHistory()">◷ Histórico</button></div> }
        @if (loading()) { <div class="loading-state">Carregando conteúdo…</div> } @else if (items().length) {
          <div class="topic-accordion">
            @for (group of groupedTopics(); track group.category.id) {
              <section class="topic-group" [class.expanded]="isTopicExpanded(group.category.id)">
                <button type="button" class="topic-header" [attr.aria-expanded]="isTopicExpanded(group.category.id)" [attr.aria-controls]="'topic-questions-' + group.category.id" (click)="toggleTopic(group.category.id)">
                  <span class="topic-icon">{{ group.category.displayOrder + 1 }}</span><div><small>Tópico</small><strong>{{ group.category.name }}</strong>@if (group.category.description) { <p>{{ group.category.description }}</p> }</div><span class="topic-count">{{ group.items.length }} {{ group.items.length === 1 ? 'pergunta' : 'perguntas' }}</span><b aria-hidden="true">⌄</b>
                </button>
                @if (isTopicExpanded(group.category.id)) {
                  <div class="objection-list" [id]="'topic-questions-' + group.category.id">@for (item of group.items; track item.id) { <button (click)="open(item.slug)"><div>@if (isAdmin()) { <span>{{ statusLabel(item.status) }}</span> }<strong>{{ item.question }}</strong><p>{{ item.quickAnswer }}</p></div><b>→</b></button> }</div>
                }
              </section>
            }
          </div>
        } @else { <div class="empty-library"><span>⌕</span><h2>{{ isAdmin() ? 'Nenhum conteúdo neste filtro' : 'Conteúdo em revisão teológica' }}</h2><p>{{ isAdmin() ? 'Ajuste a busca ou cadastre uma objeção.' : 'As respostas aparecerão aqui somente após aprovação e publicação.' }}</p></div> }
      </section></ng-template>

      @if (editorOpen()) { <div class="editor-backdrop" (click)="closeEditor()"><section class="apologetics-editor" (click)="$event.stopPropagation()"><header><div><span class="eyebrow">Administração</span><h2>{{ editingId ? 'Editar objeção' : 'Nova objeção' }}</h2></div><button class="secondary" (click)="closeEditor()">×</button></header>
        <form (ngSubmit)="saveEditor()"><div class="form-grid"><label>Categoria<select name="category" [(ngModel)]="form.categoryId" required>@for (category of categories(); track category.id) { <option [ngValue]="category.id">{{ category.name }}</option> }</select></label><label>Status<select name="status" [(ngModel)]="form.status"><option value="DRAFT">Rascunho</option><option value="THEOLOGICAL_REVIEW">Em revisão teológica</option><option value="APPROVED">Aprovado</option><option value="PUBLISHED">Publicado</option></select></label></div>
          <label>Objeção<input name="question" [(ngModel)]="form.question" required maxlength="500"></label><label>Variações <small>Uma por linha</small><textarea name="variations" [(ngModel)]="editorVariations"></textarea></label><label>Palavras-chave <small>Separadas por vírgula</small><input name="keywords" [(ngModel)]="editorKeywords"></label><label>Resposta rápida<textarea name="quick" [(ngModel)]="form.quickAnswer" required></textarea></label><label>Resposta completa<textarea name="full" [(ngModel)]="form.fullAnswer" required rows="6"></textarea></label><label>Exemplo prático<textarea name="example" [(ngModel)]="form.practicalExample"></textarea></label><label>Como responder<textarea name="dialogue" [(ngModel)]="form.suggestedDialogue"></textarea></label><label>Pergunta de continuidade<input name="continuation" [(ngModel)]="form.continuationQuestion"></label><label>Cuidados pastorais<textarea name="pastoral" [(ngModel)]="form.pastoralGuidance"></textarea></label><label>Referências doutrinárias <small>Uma por linha</small><textarea name="doctrine" [(ngModel)]="editorDoctrine"></textarea></label>
          <fieldset><legend>Textos bíblicos integrais</legend>@for (passage of form.scriptures; track $index; let index = $index) { <div class="scripture-editor"><div class="form-grid"><input [name]="'book'+index" [(ngModel)]="passage.book" placeholder="Livro" required><input [name]="'chapter'+index" [(ngModel)]="passage.chapter" placeholder="Capítulo" required><input [name]="'verses'+index" [(ngModel)]="passage.verses" placeholder="Versículos" required><input [name]="'translation'+index" [(ngModel)]="passage.translation" placeholder="Tradução" required></div><input [name]="'license'+index" [(ngModel)]="passage.translationLicense" placeholder="Licença/autorização" required><textarea [name]="'text'+index" [(ngModel)]="passage.text" placeholder="Texto literal completo" required></textarea><textarea [name]="'explanation'+index" [(ngModel)]="passage.explanation" placeholder="Explicação contextual" required></textarea><button type="button" class="danger secondary" (click)="removeScripture(index)">Remover passagem</button></div> }<button type="button" class="secondary" (click)="addScripture()">+ Adicionar passagem</button></fieldset>
          <label>Objeções relacionadas <small>IDs separados por vírgula</small><input name="related" [(ngModel)]="editorRelated"></label><footer><button type="button" class="secondary" (click)="closeEditor()">Cancelar</button><button type="submit" [disabled]="saving()">{{ saving() ? 'Salvando…' : 'Salvar conteúdo' }}</button></footer>
        </form></section></div> }
      @if (shareCard(); as card) {
        <div class="share-card-backdrop" (click)="closeShareCard()">
          <section class="share-card-sheet" role="dialog" aria-modal="true" aria-labelledby="share-card-title" (click)="$event.stopPropagation()">
            <header><div><span class="eyebrow">Pronto para compartilhar</span><h2 id="share-card-title">Card do Vinde Sertão</h2></div><button type="button" class="share-close" aria-label="Fechar" (click)="closeShareCard()">×</button></header>
            <div class="social-card-preview" [attr.data-kind]="card.kind">
              <img src="assets/logo-vinde-oficial-ajustada.png" alt="Vinde Sertão">
              <div><small>{{ card.label }}</small><h3>{{ card.title }}</h3><blockquote>{{ card.text }}</blockquote>@if (card.context) { <p>{{ card.context }}</p> }</div>
              <footer><span>Evangelismo com verdade e mansidão</span><b>vinde sertão</b></footer>
            </div>
            <p class="share-card-help">Formato vertical 1080 × 1920, otimizado para WhatsApp e Stories.</p>
            <div class="share-destinations">
              <button type="button" class="share-whatsapp" [disabled]="shareBusy()" (click)="shareToWhatsApp()"><span>◉</span><div><strong>WhatsApp</strong><small>Enviar o card como imagem</small></div></button>
              <button type="button" class="share-stories" [disabled]="shareBusy()" (click)="shareToStories()"><span>◎</span><div><strong>Stories</strong><small>Abrir no Instagram ou salvar</small></div></button>
              <button type="button" class="secondary share-download" [disabled]="shareBusy()" (click)="downloadShareCard()">↓ Baixar imagem</button>
            </div>
            @if (shareBusy()) { <div class="share-generating" role="status"><span></span>Gerando card com a logomarca…</div> }
          </section>
        </div>
      }
    </section>`
})
export class EvangelisticSupportComponent implements OnInit {
  mode = signal<ModuleMode>('evangelism'); categories = signal<ApologeticsCategory[]>([]); items = signal<ApologeticsObjectionSummary[]>([]); allAdminItems = signal<ApologeticsObjectionSummary[]>([]); selected = signal<ApologeticsObjection | null>(null); history = signal<string[]>([]); categoryId = signal<number | undefined>(undefined); expandedTopicIds = signal<ReadonlySet<number>>(new Set()); favoritesOnly = signal(false); statusFilter = signal<ApologeticsContentStatus | undefined>(undefined); loading = signal(false); editorOpen = signal(false); saving = signal(false); trainingIndex = signal(0); trainingChoice = signal<number | null>(null); shareCard = signal<SocialShareCard | null>(null); shareBusy = signal(false);
  trainingLevel = signal<TrainingLevel>('Iniciante'); query = ''; editingId?: number; editorVariations = ''; editorKeywords = ''; editorDoctrine = ''; editorRelated = ''; private searchTimer?: ReturnType<typeof setTimeout>;
  readonly statuses: Array<{ value?: ApologeticsContentStatus; label: string }> = [{ label: 'Todos' }, { value: 'DRAFT', label: 'Rascunhos' }, { value: 'THEOLOGICAL_REVIEW', label: 'Em revisão' }, { value: 'APPROVED', label: 'Aprovados' }, { value: 'PUBLISHED', label: 'Publicados' }];
  form = this.emptyForm(); isAdmin = computed(() => this.auth.user()?.roles.includes('admin') || false); trainingScenario = computed(() => TRAINING[this.trainingIndex() % TRAINING.length]); chosenTrainingOption = computed(() => this.trainingChoice() === null ? null : this.trainingScenario().options[this.trainingChoice()!]);
  trainingModelAnswer = computed(() => {
    const conversation = this.trainingScenario().conversation;
    if (this.trainingLevel() === 'Iniciante') return conversation.gospel;
    if (this.trainingLevel() === 'Intermediário') return `${conversation.listen} ${conversation.gospel}`;
    return `${conversation.listen} ${conversation.gospel} ${conversation.deepen}`;
  });
  groupedTopics = computed(() => this.categories()
    .map(category => ({ category, items: this.items().filter(item => item.categoryId === category.id) }))
    .filter(group => group.items.length > 0));
  constructor(private api: ApiService, private auth: AuthService, private notifications: NotificationService) {}
  ngOnInit(): void { this.loadCategories(); this.loadList(); }
  setMode(mode: ModuleMode): void { this.mode.set(mode); this.selected.set(null); this.history.set([]); this.favoritesOnly.set(false); this.statusFilter.set(undefined); this.loadList(); }
  loadCategories(): void { this.api.apologeticsCategories().subscribe({ next: v => this.categories.set(v), error: () => this.notifications.error('Não foi possível carregar as categorias.') }); }
  loadList(): void { this.loading.set(true); this.api.apologeticsObjections({ q: this.query || undefined, categoryId: this.categoryId(), status: this.mode() === 'admin' ? this.statusFilter() : undefined, favorites: this.favoritesOnly() || undefined }).subscribe({ next: v => { this.items.set(v); if (this.mode() === 'admin' && !this.statusFilter() && !this.query) this.allAdminItems.set(v); this.loading.set(false); }, error: () => { this.loading.set(false); this.notifications.error('Não foi possível carregar o acervo.'); } }); }
  scheduleSearch(): void { clearTimeout(this.searchTimer); this.searchTimer = setTimeout(() => this.loadList(), 250); }
  open(slug: string, addHistory = true): void { this.loading.set(true); this.api.apologeticsObjection(slug).subscribe({ next: v => { this.selected.set(v); if (addHistory) this.history.update(items => [...items, slug]); this.loading.set(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }, error: (error: HttpErrorResponse) => { this.loading.set(false); const detail = typeof error.error?.detail === 'string' ? error.error.detail : ''; this.notifications.error(detail || (error.status === 404 ? 'Esta resposta ainda não foi publicada.' : 'Não foi possível abrir a resposta. Tente novamente.')); } }); }
  goBack(): void { const paths = this.history(); if (paths.length < 2) return; this.history.set(paths.slice(0, -1)); this.open(paths[paths.length - 2], false); }
  restart(): void { this.selected.set(null); this.history.set([]); this.categoryId.set(undefined); this.query = ''; this.loadList(); }
  toggleFavorite(item: ApologeticsObjection): void { this.api.toggleApologeticsFavorite(item.id).subscribe({ next: r => this.selected.update(v => v ? { ...v, favorite: r.favorite } : v) }); }
  async copyAnswer(item: ApologeticsObjection): Promise<void> { const texts = item.scriptures.map(p => `${p.book} ${p.chapter}:${p.verses} — ${p.translation}\n“${p.text}”\n${p.translationLicense}`).join('\n\n'); await navigator.clipboard.writeText(`${item.question}\n\n${item.quickAnswer}\n\n${texts}`); this.notifications.success('Resposta copiada.'); }
  share(item: ApologeticsObjection): void {
    this.shareCard.set({ kind: 'answer', label: 'Resposta para uma conversa real', title: item.question, text: item.quickAnswer, context: item.categoryName });
  }
  openScriptureShare(passage: ScripturePassage): void {
    this.shareCard.set({ kind: 'scripture', label: `A Palavra · ${passage.translation}`, title: `${passage.book} ${passage.chapter}:${passage.verses}`, text: passage.text, context: passage.translationLicense });
  }
  doctrinalReferenceUrl(reference: string): string {
    const normalized = reference.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    if (normalized.includes('westminster') || /^\s*\d+(?:\.\d+)?\s*$/.test(reference)) {
      return 'https://pt.ligonier.org/recursos/credos-e-confisso%CC%83es/a-confissao-de-fe-de-westminster/';
    }
    if (normalized.includes('joao calvino') || normalized.includes('institutas')) {
      return 'https://www.calvino21.com.br/p/institutas-21.html';
    }
    if (normalized.includes('catecismo de heidelberg')) {
      return 'https://www.prca.org/resources/creeds/heidelberg-catechism-portuguese';
    }
    if (normalized.includes('romanos 1')) {
      return 'https://www.bible.com/pt/bible/1840/ROM.1.NAA';
    }
    if (normalized.includes('herman bavinck')) {
      return 'https://books.google.com.br/books?q=' + encodeURIComponent(reference);
    }
    if (normalized.includes('biblia de genebra') || normalized.includes('comissao de traducao')) {
      return 'https://books.google.com.br/books?q=' + encodeURIComponent(reference);
    }
    return 'https://www.google.com/search?q=' + encodeURIComponent(`fonte teológica ${reference}`);
  }
  closeShareCard(): void { if (!this.shareBusy()) this.shareCard.set(null); }
  async shareToWhatsApp(): Promise<void> {
    await this.performCardShare('whatsapp');
  }
  async shareToStories(): Promise<void> {
    await this.performCardShare('stories');
  }
  async downloadShareCard(): Promise<void> {
    const card = this.shareCard();
    if (!card || this.shareBusy()) return;
    this.shareBusy.set(true);
    try {
      const file = await this.createShareFile(card);
      this.downloadFile(file);
      this.notifications.success('Card salvo em formato de Story.');
    } catch {
      this.notifications.error('Não foi possível gerar o card. Tente novamente.');
    } finally {
      this.shareBusy.set(false);
    }
  }
  showHistory(): void { this.loading.set(true); this.api.apologeticsHistory().subscribe({ next: v => { this.items.set(v); this.loading.set(false); }, error: () => this.loading.set(false) }); }
  toggleFavoritesFilter(): void { this.favoritesOnly.update(value => !value); this.loadList(); }
  isTopicExpanded(categoryId: number): boolean { return !!this.query.trim() || this.expandedTopicIds().has(categoryId); }
  toggleTopic(categoryId: number): void {
    if (this.query.trim()) return;
    const next = new Set(this.expandedTopicIds());
    if (next.has(categoryId)) next.delete(categoryId); else next.add(categoryId);
    this.expandedTopicIds.set(next);
  }
  setTrainingLevel(level: TrainingLevel): void { this.trainingLevel.set(level); }
  nextTraining(): void { this.trainingIndex.update(v => (v + 1) % TRAINING.length); this.trainingChoice.set(null); }
  statusLabel(s: ApologeticsContentStatus): string { return ({ DRAFT: 'Rascunho', THEOLOGICAL_REVIEW: 'Em revisão teológica', APPROVED: 'Aprovado', PUBLISHED: 'Publicado' })[s]; }
  statusCount(s?: ApologeticsContentStatus): number { return s ? this.allAdminItems().filter(i => i.status === s).length : this.allAdminItems().length; }
  newObjection(): void { this.editingId = undefined; this.form = this.emptyForm(); this.syncStrings(); this.editorOpen.set(true); }
  newCategory(): void { const name = window.prompt('Nome da nova categoria:')?.trim(); if (!name) return; const description = window.prompt('Descrição da categoria (opcional):')?.trim(); this.api.createApologeticsCategory({ name, description }).subscribe({ next: () => { this.notifications.success('Categoria criada.'); this.loadCategories(); }, error: e => this.notifications.error(e?.error?.detail || 'Não foi possível criar a categoria.') }); }
  edit(item: ApologeticsObjection): void { this.editingId = item.id; this.form = { categoryId: item.categoryId, question: item.question, questionVariations: item.questionVariations, keywords: item.keywords, quickAnswer: item.quickAnswer, fullAnswer: item.fullAnswer, scriptures: item.scriptures.map(p => ({ ...p })), practicalExample: item.practicalExample, suggestedDialogue: item.suggestedDialogue, continuationQuestion: item.continuationQuestion, relatedObjectionIds: item.relatedObjections.map(r => r.id), pastoralGuidance: item.pastoralGuidance, doctrinalReferences: item.doctrinalReferences, status: item.status }; this.syncStrings(); this.editorOpen.set(true); }
  closeEditor(): void { this.editorOpen.set(false); }
  addScripture(): void { this.form.scriptures.push({ book: '', chapter: '', verses: '', translation: '', translationLicense: '', text: '', explanation: '', displayOrder: this.form.scriptures.length }); }
  removeScripture(i: number): void { this.form.scriptures.splice(i, 1); }
  saveEditor(): void { this.form.questionVariations = this.lines(this.editorVariations); this.form.keywords = this.editorKeywords.split(',').map(v => v.trim()).filter(Boolean); this.form.doctrinalReferences = this.lines(this.editorDoctrine); this.form.relatedObjectionIds = this.editorRelated.split(',').map(Number).filter(v => Number.isInteger(v) && v > 0); this.saving.set(true); const req = this.editingId ? this.api.updateApologeticsObjection(this.editingId, this.form) : this.api.createApologeticsObjection(this.form); req.subscribe({ next: v => { this.saving.set(false); this.editorOpen.set(false); this.notifications.success('Conteúdo salvo.'); this.loadCategories(); this.loadList(); this.selected.set(v); }, error: e => { this.saving.set(false); this.notifications.error(e?.error?.detail || 'Não foi possível salvar.'); } }); }
  exportJson(): void { this.api.exportApologeticsContent().subscribe(blob => { const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'apologetica-conteudo.json'; a.click(); URL.revokeObjectURL(url); }); }
  importJson(event: Event): void { const file = (event.target as HTMLInputElement).files?.[0]; if (!file) return; file.text().then(text => { const parsed = JSON.parse(text); this.api.importApologeticsContent(Array.isArray(parsed) ? parsed : parsed.objections).subscribe({ next: r => { this.notifications.success(`${r.created} criado(s), ${r.updated} atualizado(s).`); this.loadCategories(); this.loadList(); }, error: () => this.notifications.error('JSON inválido ou incompatível.') }); }).catch(() => this.notifications.error('Não foi possível ler o arquivo.')); }
  private syncStrings(): void { this.editorVariations = this.form.questionVariations.join('\n'); this.editorKeywords = this.form.keywords.join(', '); this.editorDoctrine = this.form.doctrinalReferences.join('\n'); this.editorRelated = this.form.relatedObjectionIds.join(', '); }
  private lines(v: string): string[] { return v.split(/\r?\n/).map(x => x.trim()).filter(Boolean); }
  private async performCardShare(destination: 'whatsapp' | 'stories'): Promise<void> {
    const card = this.shareCard();
    if (!card || this.shareBusy()) return;
    this.shareBusy.set(true);
    try {
      const file = await this.createShareFile(card);
      const shareData: ShareData = destination === 'whatsapp'
        ? { files: [file] }
        : { title: card.title, text: this.cardShareText(card), files: [file] };
      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        await navigator.share(shareData);
        this.notifications.success(destination === 'stories' ? 'Card enviado ao compartilhamento. Selecione o Instagram Stories.' : 'Card enviado ao compartilhamento. Selecione o WhatsApp.');
        return;
      }
      this.downloadFile(file);
      if (destination === 'whatsapp') {
        window.open('https://wa.me/', '_blank', 'noopener,noreferrer');
        this.notifications.info('A imagem foi baixada sem legenda. Anexe somente o card na conversa do WhatsApp.');
      } else {
        this.notifications.info('A imagem foi baixada. Abra o Instagram e selecione o card no seu Story.');
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) this.notifications.error('Não foi possível compartilhar o card. Tente novamente.');
    } finally {
      this.shareBusy.set(false);
    }
  }
  private cardShareText(card: SocialShareCard): string {
    return `${card.title}\n\n${card.text}\n\n${card.context ? `${card.context}\n\n` : ''}Vinde Sertão`;
  }
  private async createShareFile(card: SocialShareCard): Promise<File> {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas indisponível');

    const gradient = context.createLinearGradient(0, 0, 1080, 1920);
    gradient.addColorStop(0, '#0b4930');
    gradient.addColorStop(.62, '#123c2d');
    gradient.addColorStop(1, '#6f3b22');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 1080, 1920);
    context.fillStyle = 'rgba(255,255,255,.045)';
    context.beginPath(); context.arc(930, 190, 330, 0, Math.PI * 2); context.fill();
    context.beginPath(); context.arc(110, 1740, 260, 0, Math.PI * 2); context.fill();

    const logo = await this.loadShareLogo();
    const logoWidth = 330;
    const logoHeight = logo.height * (logoWidth / logo.width);
    context.save();
    context.shadowColor = 'rgba(0,0,0,.18)';
    context.shadowBlur = 28;
    context.fillStyle = 'rgba(255,253,247,.96)';
    context.beginPath();
    context.roundRect(330, 70, 420, 250, 38);
    context.fill();
    context.restore();
    context.drawImage(logo, 375, 110, logoWidth, logoHeight);

    context.textAlign = 'center';
    context.fillStyle = '#f4c56c';
    context.font = '700 30px Arial, sans-serif';
    context.fillText(card.label.toUpperCase(), 540, 480);
    context.fillStyle = '#ffffff';
    context.font = '700 62px Georgia, serif';
    let y = this.drawWrappedText(context, card.title, 540, 575, 830, 76, 4);
    y += 50;
    context.strokeStyle = '#d98729'; context.lineWidth = 5;
    context.beginPath(); context.moveTo(430, y); context.lineTo(650, y); context.stroke();
    y += 95;

    const textLength = card.text.length;
    const bodySize = textLength > 520 ? 37 : textLength > 300 ? 43 : textLength > 160 ? 49 : 58;
    context.fillStyle = '#fffdf7';
    context.font = `${card.kind === 'scripture' ? 'italic ' : ''}500 ${bodySize}px Georgia, serif`;
    y = this.drawWrappedText(context, `“${card.text}”`, 540, y, 840, Math.round(bodySize * 1.45), textLength > 500 ? 14 : 12);
    if (card.context) {
      context.fillStyle = 'rgba(255,255,255,.72)';
      context.font = '500 28px Arial, sans-serif';
      this.drawWrappedText(context, card.context, 540, Math.min(y + 80, 1570), 760, 40, 3);
    }

    context.strokeStyle = 'rgba(255,255,255,.2)'; context.lineWidth = 2;
    context.beginPath(); context.moveTo(120, 1700); context.lineTo(960, 1700); context.stroke();
    context.fillStyle = '#ffffff'; context.font = '700 30px Arial, sans-serif';
    context.fillText('EVANGELISMO COM VERDADE E MANSIDÃO', 540, 1780);
    context.fillStyle = '#f4c56c'; context.font = '500 24px Arial, sans-serif';
    context.fillText('VINDE SERTÃO', 540, 1835);

    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(value => value ? resolve(value) : reject(new Error('Falha ao gerar imagem')), 'image/png'));
    return new File([blob], `vinde-sertao-${card.kind}.png`, { type: 'image/png' });
  }
  private loadShareLogo(): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Logo indisponível'));
      image.src = 'assets/logo-vinde-oficial-ajustada.png';
    });
  }
  private drawWrappedText(context: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number, maxLines: number): number {
    const words = text.replace(/\s+/g, ' ').trim().split(' ');
    const lines: string[] = [];
    let line = '';
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (context.measureText(candidate).width <= maxWidth || !line) line = candidate;
      else { lines.push(line); line = word; }
    }
    if (line) lines.push(line);
    const visible = lines.slice(0, maxLines);
    if (lines.length > maxLines) {
      let last = visible[maxLines - 1];
      while (last.length && context.measureText(`${last}…`).width > maxWidth) last = last.slice(0, -1);
      visible[maxLines - 1] = `${last.trim()}…`;
    }
    visible.forEach((value, index) => context.fillText(value, x, y + index * lineHeight));
    return y + visible.length * lineHeight;
  }
  private downloadFile(file: File): void {
    const url = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = file.name;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  private emptyForm(): ApologeticsObjectionRequest { return { categoryId: this.categories()[0]?.id || 1, question: '', questionVariations: [], keywords: [], quickAnswer: '', fullAnswer: '', scriptures: [], practicalExample: '', suggestedDialogue: '', continuationQuestion: '', relatedObjectionIds: [], pastoralGuidance: '', doctrinalReferences: [], status: 'DRAFT' }; }
}
