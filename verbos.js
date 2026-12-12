/* Os verbos da página Everyday_Verbs e o motor que os conjuga.
   v(português, raiz, árabe "ele fez", franco, opções, [particípio m, franco m, franco f, sentido], explicação, exemplos)
   opções: pres [árabe, franco] = radical do presente; v = vogal do prefixo (e, o, a ou nada);
           p1 = radical do passado com -t/-na; s2 = radical do presente antes de -i/-u;
           tres = cai o "e" final (safer, safri); imp = ordem irregular; semImp = não se usa como ordem */
(function (raiz) {
  var G = "", L = [];
  function v(pt, r, ar, fr, o, part, nota, ex) { L.push({ g: G, pt: pt, r: r, ar: ar, fr: fr, o: o, part: part, nota: nota, ex: ex }); }

  G = "Ir e vir";
  v("ir", "ر و ح", "راح", "ra7", { p1: ["رح", "ro7"], pres: ["روح", "ru7"], v: "" }, ["رايح", "raye7", "ray7a", "indo, a caminho"], "O destino vem direto, sem preposição: *aru7 elbet* (ir para casa).",
    [["Ontem fui ao mercado com a minha esposa.", "امبارح رحت السوق مع مراتي.", "embare7 ro7t essu2 ma3a merati."], ["Minha filha vai para a escola de ônibus.", "بنتي بتروح المدرسة بالأوتوبيس.", "benti betru7 elmadrasa bel otobis."]]);
  v("vir", "ج ي ء", "جه", "geh", { irr: 1, p1: ["جي", "gei"], pres: ["يجي", "gi"], v: "i" }, ["جاي", "gayy", "gayya", "vindo, a caminho"], "Irregular: passado e presente não se parecem. «Vem!» é outra palavra: *ta3ala*.",
    [["Minha irmã veio do Brasil ontem.", "أختي جت من البرازيل امبارح.", "o5ti gat men elbarazil embare7."], ["Eles não vêm hoje.", "مش هييجوا النهارده.", "mesh hayigu ennaharda."]]);
  v("voltar", "ر ج ع", "رجع", "rege3", { pres: ["رجع", "rga3"] }, ["راجع", "rage3", "rag3a", "voltando"], "A origem pede *men* (de): *arga3 men eshsho8l* (voltar do trabalho).",
    [["Meu filho volta da escola às três.", "ابني بيرجع من المدرسة الساعة تلاتة.", "ebni beyerga3 men elmadrasa essa3a talata."], ["Quando tu voltas? (a uma mulher)", "هترجعي إمتى؟", "haterga3i emta?"]]);
  v("andar, ir embora", "م ش ي", "مشي", "meshi", { pres: ["مشي", "mshi"] }, ["ماشي", "mashi", "mashya", "andando, indo embora"], "Serve para caminhar e para ir embora. O particípio *mashi* também quer dizer «está bem, ok».",
    [["Ando meia hora todo dia.", "بمشي نص ساعة كل يوم.", "bamshi noss sa3a kol yom."], ["Ele foi embora há pouco.", "هو مشي من شوية.", "howwa meshi men shwayya."]]);
  v("entrar", "د خ ل", "دخل", "da5al", { pres: ["دخل", "d5ol"], v: "o" }, ["داخل", "da5el", "da5la", "entrando"], "O lugar vem direto: *ad5ol elbet* (entrar em casa).",
    [["Entra, por favor. (a um homem)", "ادخل من فضلك.", "od5ol men fadlak."], ["Entramos no museu às dez.", "دخلنا المتحف الساعة عشرة.", "da5alna elmat7af essa3a 3ashara."]]);
  v("sair", "خ ر ج", "خرج", "5arag", { pres: ["خرج", "5rog"], v: "o" }, ["خارج", "5areg", "5arga", "saindo"], "Sair de casa ou sair para passear. A origem pede *men*.",
    [["Quando vamos sair?", "هنخرج إمتى؟", "hano5rog emta?"], ["Minha avó não sai à noite.", "جدتي ما بتخرجش بالليل.", "geddeti mabto5rogsh belleil."]]);
  v("subir", "ط ل ع", "طلع", "tele3", { pres: ["طلع", "tla3"] }, ["طالع", "tale3", "tal3a", "subindo"], "Subir a escada, o andar, o ônibus. Também «acabar sendo, revelar-se».",
    [["Sobe ao terceiro andar. (a uma mulher)", "اطلعي الدور التالت.", "etla3i eddor ettalet."], ["Estou subindo agora. (homem)", "أنا طالع دلوقتي.", "ana tale3 delwa2ti."]]);
  v("descer", "ن ز ل", "نزل", "nezel", { pres: ["نزل", "nzel"] }, ["نازل", "nazel", "nazla", "descendo"], "Descer do prédio, do táxi, do trem. Também «sair de casa para a rua».",
    [["Vou descer na próxima estação.", "هنزل المحطة الجاية.", "hanzel elma7atta elgayya."], ["Minha mãe desceu para comprar pão.", "أمي نزلت تشتري عيش.", "ommi nezlet teshteri 3eish."]]);
  v("chegar", "و ص ل", "وصل", "wesel", { pres: ["وصل", "wsal"] }, ["واصل", "wasel", "wasla", "que chegou (pouco usado)"], "O lugar vem direto: *weselt elmatar* (cheguei ao aeroporto).",
    [["Cheguei ontem à noite.", "وصلت امبارح بالليل.", "weselt embare7 belleil."], ["O trem ainda não chegou.", "القطر لسه ما وصلش.", "el2atr lessa mawselsh."]]);
  v("viajar", "س ف ر", "سافر", "safer", { tres: 1, pres: ["سافر", "safer"], v: "" }, ["مسافر", "mesafer", "mesafra", "viajando, de viagem"], "O destino vem direto: *asafer eskendereyya* (viajar para Alexandria).",
    [["Amanhã vou viajar para Alexandria.", "بكرة هسافر إسكندرية.", "bokra hasafer eskendereyya."], ["Meu marido está viajando.", "جوزي مسافر.", "gozi mesafer."]]);
  v("passar, atravessar", "ع د و", "عدى", "3adda", { pres: ["عدي", "3addi"], v: "" }, ["معدي", "me3addi", "me3addeyya", "passando"], "Atravessar a rua vai direto. Passar por alguém, ou na casa de alguém, pede *3ala*.",
    [["Atravessa a rua aqui. (a um homem)", "عدي الشارع هنا.", "3addi eshshare3 hena."], ["Vou passar na tua casa amanhã. (a uma mulher)", "هعدي عليكي بكرة.", "ha3addi 3aleiki bokra."]]);
  v("parar, ficar em pé", "و ق ف", "وقف", "we2ef", { pres: ["قف", "2af"], v: "o" }, ["واقف", "wa2ef", "wa2fa", "parado, em pé"], "Parar de andar ou estar de pé. O *w* da raiz some no presente.",
    [["Para aqui, por favor. (a um homem)", "اقف هنا من فضلك.", "o2af hena men fadlak."], ["O táxi está parado em frente do hotel.", "التاكسي واقف قدام الفندق.", "ettaksi wa2ef 2oddam elfondo2."]]);
  v("sentar, ficar", "ق ع د", "قعد", "2a3ad", { pres: ["قعد", "23od"], v: "o" }, ["قاعد", "2a3ed", "2a3da", "sentado, parado num lugar"], "Sentar-se e também permanecer: *ha23od osbo3* (vou ficar uma semana).",
    [["Senta-te. (a uma mulher)", "اقعدي.", "o23odi."], ["Ficamos três dias no Cairo.", "قعدنا تلات أيام في القاهرة.", "2a3adna talat ayyam fel 2ahera."]]);
  v("virar, dar a volta", "ل ف ف", "لف", "laff", { pres: ["لف", "leff"], v: "" }, ["لافف", "lafef", "laffa", "dando voltas (pouco usado)"], "Para indicar o caminho: *leff yemin* (vira à direita).",
    [["Vira à esquerda depois da ponte. (a um homem)", "لف شمال بعد الكوبري.", "leff shmal ba3d elkobri."], ["Demos uma volta pela cidade.", "لفينا في المدينة.", "laffeina fel madina."]]);
  v("correr", "ج ر ي", "جري", "geri", { pres: ["جري", "gri"] }, ["جاري", "gari", "garya", "correndo (pouco usado)"], "Para «estou correndo agora», usa o presente: *bagri*.",
    [["Corro todo dia de manhã.", "بجري كل يوم الصبح.", "bagri kol yom essob7."], ["O cachorro está correndo atrás do gato.", "الكلب بيجري ورا القطة.", "elkalb beyegri wara el2otta."]]);
  v("pegar (transporte), montar", "ر ك ب", "ركب", "rekeb", { pres: ["ركب", "rkab"] }, ["راكب", "rakeb", "rakba", "a bordo, montado"], "Para táxi, metrô, ônibus, trem, avião, bicicleta e cavalo.",
    [["Pego o metrô todo dia.", "بركب المترو كل يوم.", "barkab elmetro kol yom."], ["Ela nunca andou de avião.", "ما ركبتش طيارة قبل كده.", "marekbetsh tayyara 2abl keda."]]);
  v("dirigir", "س و ق", "ساق", "sa2", { p1: ["سق", "so2"], pres: ["سوق", "su2"], v: "" }, ["سايق", "saye2", "say2a", "dirigindo"], "Da mesma raiz: *sawwa2* (motorista).",
    [["Minha irmã sabe dirigir.", "أختي بتعرف تسوق.", "o5ti bete3raf tesu2."], ["Não dirijo no Cairo.", "ما بسوقش في القاهرة.", "mabasu2sh fel 2ahera."]]);
  v("mexer-se, partir (transporte)", "ح ر ك", "اتحرك", "et7arrak", { pres: ["تحرك", "t7arrak"] }, ["متحرك", "met7arrak", "met7arraka", "em movimento"], "Mexer o corpo, ou sair: o trem, o ônibus, o grupo.",
    [["O trem parte às oito.", "القطر بيتحرك الساعة تمانية.", "el2atr beyet7arrak essa3a tamanya."], ["Não te mexas! (a um homem)", "ما تتحركش!", "matet7arraksh!"]]);
  v("apressar-se", "ع ج ل", "استعجل", "esta3gel", { pres: ["ستعجل", "sta3gel"] }, ["مستعجل", "mesta3gel", "mesta3gela", "com pressa"], "O mais comum é o particípio: *ana mesta3gel* (estou com pressa).",
    [["Desculpa, estou com pressa. (mulher)", "آسفة، أنا مستعجلة.", "asfa, ana mesta3gela."], ["Não te apresses. (a uma mulher)", "ما تستعجليش.", "matesta3gelish."]]);
  v("atrasar-se", "ء خ ر", "اتأخر", "et2a5ar", { pres: ["تأخر", "t2a5ar"] }, ["متأخر", "met2a5ar", "met2a5ara", "atrasado"], "O motivo da demora vem com *3ashan* (porque).",
    [["Eu me atrasei por causa do trânsito.", "اتأخرت عشان الزحمة.", "et2a5art 3ashan ezza7ma."], ["Minha irmã sempre se atrasa.", "أختي بتتأخر على طول.", "o5ti betet2a5ar 3ala tul."]]);
  v("cair", "و ق ع", "وقع", "we2e3", { pres: ["وقع", "w2a3"] }, ["واقع", "wa2e3", "wa23a", "caído"], "Cair no chão é *we2e3 3al ard*. Algo que te cai da mão: *we2e3 menni*.",
    [["O livro caiu.", "الكتاب وقع.", "elketab we2e3."], ["Meu filho caiu na escola ontem.", "ابني وقع في المدرسة امبارح.", "ebni we2e3 fel madrasa embare7."]]);
  v("mudar-se, transferir", "ن ق ل", "نقل", "na2al", { pres: ["نقل", "n2el"] }, ["ناقل", "na2el", "na2la", "que se mudou"], "Mudar de casa ou de trabalho, e também mudar uma coisa de lugar ou copiar.",
    [["Nos mudamos para uma casa nova.", "نقلنا لبيت جديد.", "na2alna le bet gedid."], ["Vou me mudar para o Cairo.", "هنقل القاهرة.", "han2el el2ahera."]]);
  v("perder-se (no caminho)", "ت و ه", "تاه", "tah", { p1: ["ته", "toh"], pres: ["توه", "tuh"], v: "", semImp: 1 }, ["تايه", "tayeh", "tayha", "perdido"], "Para pedir ajuda: *ana tayeh* (homem), *ana tayha* (mulher). Perder um objeto é *dayya3*.",
    [["Estou perdida. Onde fica o hotel?", "أنا تايهة. فين الفندق؟", "ana tayha. fein elfondo2?"], ["Sempre me perco nesta cidade.", "بتوه في المدينة دي على طول.", "batuh fel madina di 3ala tul."]]);
  v("fugir", "ه ر ب", "هرب", "hereb", { pres: ["هرب", "hrab"] }, ["هربان", "harban", "harbana", "fugindo, foragido"], "De que se foge pede *men*.",
    [["O gato fugiu.", "القط هرب.", "el2ott hereb."], ["Ele foge do trabalho.", "هو بيهرب من الشغل.", "howwa beyehrab men eshsho8l."]]);
  v("levar (alguém), entregar", "و ص ل", "وصل", "wassal", { pres: ["وصل", "wassal"], v: "" }, ["موصل", "mewassal", "mewassala", "que levou"], "Levar uma pessoa até um lugar ou entregar uma encomenda. Escreve-se como *wesel* (chegar), que tem a mesma raiz.",
    [["Levo minha filha à escola todo dia.", "بوصل بنتي المدرسة كل يوم.", "bawassal benti elmadrasa kol yom."], ["Podes me levar à estação? (a um homem)", "ممكن توصلني المحطة؟", "momken tewassalni elma7atta?"]]);

  G = "Dia a dia";
  v("morar", "س ك ن", "سكن", "seken", { pres: ["سكن", "skon"], v: "o" }, ["ساكن", "saken", "sakna", "morando, que mora"], "No presente quase só se usa o particípio: *ana saken fel 2ahera*.",
    [["Moro no centro. (mulher)", "أنا ساكنة في وسط البلد.", "ana sakna fi west elbalad."], ["Eles vão morar numa casa nova.", "هيسكنوا في بيت جديد.", "hayoskonu fi bet gedid."]]);
  v("viver", "ع ي ش", "عاش", "3ash", { p1: ["عش", "3esh"], pres: ["عيش", "3ish"], v: "" }, ["عايش", "3ayesh", "3aysha", "vivendo, vivo"], "Para dizer onde tu vives hoje, usa o particípio: *ana 3ayesh fel 2ahera*.",
    [["Vivo no Cairo. (homem)", "أنا عايش في القاهرة.", "ana 3ayesh fel 2ahera."], ["Meu avô viveu noventa anos.", "جدي عاش تسعين سنة.", "geddi 3ash tes3in sana."]]);
  v("acordar", "ص ح و", "صحي", "se7i", { pres: ["صحى", "s7a"] }, ["صاحي", "sa7i", "sa7ya", "acordado"], "Acordar sozinho. Acordar outra pessoa é *sa77a*.",
    [["Acordo às seis.", "بصحى الساعة ستة.", "bas7a essa3a setta."], ["Meu filho não acordou cedo.", "ابني ما صحيش بدري.", "ebni mas7ish badri."]]);
  v("dormir", "ن و م", "نام", "nam", { p1: ["نم", "nem"], pres: ["نام", "nam"], v: "" }, ["نايم", "nayem", "nayma", "dormindo"], "Vale para dormir e para ir deitar. Dormindo agora: *nayem*.",
    [["Ela vai dormir cedo.", "هي هتنام بدري.", "heyya hatnam badri."], ["Não dormi bem ontem.", "ما نمتش كويس امبارح.", "manemtesh kwayyes embare7."]]);
  v("comer", "ء ك ل", "أكل", "akal", { pres: ["اكل", "kol"], s2: "kl", v: "a", imp: ["كل", "kol"] }, ["واكل", "wakel", "wakla", "que já comeu"], "Da mesma raiz: *akl* (comida). «Come!» é só *kol*.",
    [["Comi peixe com arroz.", "أكلت سمك مع رز.", "akalt samak ma3a roz."], ["Minha esposa não come carne.", "مراتي ما بتاكلش لحمة.", "merati mabtakolsh la7ma."]]);
  v("beber", "ش ر ب", "شرب", "shereb", { pres: ["شرب", "shrab"] }, ["شارب", "shareb", "sharba", "que já bebeu"], "Também se usa para fumar: *yeshrab sagayer*.",
    [["Queres beber chá? (a um homem)", "تحب تشرب شاي؟", "te7ebb teshrab shay?"], ["Nunca bebo café à noite.", "ما بشربش قهوة بالليل أبداً.", "mabashrabsh 2ahwa belleil abadan."]]);
  v("cozinhar", "ط ب خ", "طبخ", "taba5", { pres: ["طبخ", "tbo5"], v: "o" }, ["طابخ", "tabe5", "tab5a", "que cozinhou"], "Da mesma raiz: *matba5* (cozinha) e *tabba5* (cozinheiro).",
    [["Meu pai cozinha muito bem.", "أبويا بيطبخ كويس أوي.", "abuya beyotbo5 kwayyes awi."], ["O que tu cozinhaste hoje? (a uma mulher)", "طبختي إيه النهارده؟", "taba5ti eih ennaharda?"]]);
  v("lavar", "غ س ل", "غسل", "8asal", { pres: ["غسل", "8sel"] }, ["غاسل", "8asel", "8asla", "que lavou"], "Da mesma raiz: *8assala* (máquina de lavar).",
    [["Lava as mãos. (a um homem)", "اغسل إيدك.", "e8sel idak."], ["Lavei a camisa branca.", "غسلت القميص الأبيض.", "8asalt el2amis elabyad."]]);
  v("tomar banho", "ح م م", "استحمى", "esta7amma", { pres: ["ستحمى", "sta7amma"] }, ["مستحمي", "mesta7ammi", "mesta7ammeyya", "de banho tomado"], "Da mesma raiz: *7ammam* (banheiro).",
    [["Tomo banho de manhã.", "بستحمى الصبح.", "basta7amma essob7."], ["As crianças ainda não tomaram banho.", "الأولاد لسه ما استحموش.", "elawlad lessa masta7ammush."]]);
  v("vestir", "ل ب س", "لبس", "lebes", { pres: ["لبس", "lbes"] }, ["لابس", "labes", "labsa", "vestindo, usando"], "Serve para roupa, sapato, óculos e relógio. Usando agora: *labes*.",
    [["Ela está usando um vestido vermelho.", "هي لابسة فستان أحمر.", "heyya labsa fustan a7mar."], ["Vou vestir a camisa azul.", "هلبس القميص الأزرق.", "halbes el2amis elazra2."]]);
  v("tomar café da manhã", "ف ط ر", "فطر", "feter", { pres: ["فطر", "ftar"] }, ["فاطر", "fater", "fatra", "que já tomou café"], "Da mesma raiz: *fetar* (café da manhã).",
    [["Tu já tomaste café da manhã? (a um homem)", "فطرت؟", "fetert?"], ["Tomamos café da manhã às sete.", "بنفطر الساعة سبعة.", "beneftar essa3a sab3a."]]);
  v("almoçar", "غ د و", "اتغدى", "et8adda", { pres: ["تغدى", "t8adda"] }, ["متغدي", "met8addi", "met8addeyya", "que já almoçou"], "Da mesma raiz: *8ada* (almoço).",
    [["Vamos almoçar juntos amanhã.", "هنتغدى مع بعض بكرة.", "hanet8adda ma3a ba3d bokra."], ["Ainda não almocei.", "لسه ما اتغديتش.", "lessa mat8addeitsh."]]);
  v("jantar", "ع ش و", "اتعشى", "et3ashsha", { pres: ["تعشى", "t3ashsha"] }, ["متعشي", "met3ashshi", "met3ashsheyya", "que já jantou"], "Da mesma raiz: *3asha* (jantar).",
    [["Jantamos num restaurante bom.", "اتعشينا في مطعم كويس.", "et3ashsheina fi mat3am kwayyes."], ["A que horas vocês jantam?", "بتتعشوا الساعة كام؟", "betet3ashshu essa3a kam?"]]);
  v("limpar", "ن ض ف", "نضف", "naddaf", { pres: ["نضف", "naddaf"], v: "" }, ["منضف", "menaddaf", "menaddafa", "que limpou"], "Da mesma raiz: *nedif* (limpo).",
    [["Limpo a casa na sexta-feira.", "بنضف البيت يوم الجمعة.", "banaddaf elbet yom eggom3a."], ["Ele não limpou a cozinha.", "هو ما نضفش المطبخ.", "howwa manaddafsh elmatba5."]]);
  v("descansar", "ر و ح", "ارتاح", "erta7", { p1: ["ارتح", "erta7"], pres: ["رتاح", "rta7"] }, ["مرتاح", "merta7", "merta7a", "descansado, à vontade"], "O particípio *merta7* também é «confortável, tranquilo».",
    [["Quero descansar um pouco. (mulher)", "عايزة أرتاح شوية.", "3ayza arta7 shwayya."], ["Descansa hoje. (a um homem)", "ارتاح النهارده.", "erta7 ennaharda."]]);
  v("abrir", "ف ت ح", "فتح", "fata7", { pres: ["فتح", "fta7"] }, ["فاتح", "fate7", "fat7a", "aberto, que abriu"], "Da mesma raiz: *mofta7* (chave) e *maftu7* (aberto).",
    [["Abre a porta, por favor. (a uma mulher)", "افتحي الباب من فضلك.", "efta7i elbab men fadlek."], ["A farmácia abre às nove.", "الصيدلية بتفتح الساعة تسعة.", "essaydaleyya betefta7 essa3a tes3a."]]);
  v("fechar", "ق ف ل", "قفل", "2afal", { pres: ["قفل", "2fel"] }, ["قافل", "2afel", "2afla", "fechado, que fechou"], "Porta, loja, celular. «Fechado» também é *ma2ful*.",
    [["Fecha a janela. (a um homem)", "اقفل الشباك.", "e2fel eshshebbak."], ["A loja fechou cedo.", "المحل قفل بدري.", "elma7all 2afal badri."]]);
  v("ligar (aparelho)", "ش غ ل", "شغّل", "sha88al", { pres: ["شغّل", "sha88al"], v: "" }, ["مشغّل", "mesha88al", "mesha88ala", "que ligou, com algo ligado"], "Fazer funcionar: luz, música, computador. Mesma raiz de *sho8l* (trabalho).",
    [["Liga o computador. (a um homem)", "شغّل الكمبيوتر.", "sha88al elkombyuter."], ["Não liguei o ar-condicionado.", "ما شغّلتش التكييف.", "masha88altesh ettakyif."]]);
  v("usar", "خ د م", "استخدم", "esta5dem", { pres: ["ستخدم", "sta5dem"] }, ["مستخدم", "mesta5dem", "mesta5dema", "que usa (pouco usado)"], "Usar um objeto, um programa, uma palavra. Para roupa, usa *lebes*.",
    [["Uso o celular o dia todo.", "بستخدم الموبايل طول اليوم.", "basta5dem elmobayl tul elyom."], ["Posso usar o teu computador? (a um homem)", "ممكن أستخدم الكمبيوتر بتاعك؟", "momken asta5dem elkombyuter beta3ak?"]]);
  v("acordar (alguém)", "ص ح و", "صحى", "sa77a", { pres: ["صحي", "sa77i"], v: "" }, ["مصحي", "mesa77i", "mesa77eyya", "que acordou alguém"], "Acordar outra pessoa. Acordar sozinho é *se7i*.",
    [["Acordo as crianças às seis e meia.", "بصحي الأولاد الساعة ستة ونص.", "basa77i elawlad essa3a setta w noss."], ["Me acorda às sete. (a uma mulher)", "صحيني الساعة سبعة.", "sa77ini essa3a sab3a."]]);
  v("preparar", "ح ض ر", "حضر", "7addar", { pres: ["حضر", "7addar"], v: "" }, ["محضر", "me7addar", "me7addara", "que preparou"], "Comida, mala, aula.",
    [["Minha esposa preparou a mala.", "مراتي حضرت الشنطة.", "merati 7addaret esshanta."], ["Estou preparando o café da manhã.", "بحضر الفطار.", "ba7addar elfetar."]]);
  v("provar (comida)", "ذ و ق", "داق", "da2", { p1: ["دق", "do2"], pres: ["دوق", "du2"], v: "" }, ["دايق", "daye2", "day2a", "que provou (pouco usado)"], "Só para sabores. Experimentar em geral é *garrab*.",
    [["Prova o peixe! (a um homem)", "دوق السمك!", "du2 essamak!"], ["Nunca provei falafel.", "عمري ما دقت طعمية.", "3omri ma do2t ta3meyya."]]);
  v("arrumar", "ر ت ب", "رتب", "rattab", { pres: ["رتب", "rattab"], v: "" }, ["مرتب", "merattab", "merattaba", "que arrumou, arrumado"], "Pôr em ordem: o quarto, os papéis, a agenda.",
    [["Arruma o teu quarto. (a uma mulher)", "رتبي أوضتك.", "rattabi odtek."], ["Arrumei os livros.", "رتبت الكتب.", "rattabt elkotob."]]);
  v("tirar (roupa)", "ق ل ع", "قلع", "2ala3", { pres: ["قلع", "2la3"] }, ["قالع", "2ale3", "2al3a", "sem (roupa, sapato)"], "O contrário de *lebes* (vestir).",
    [["Tira o sapato aqui. (a um homem)", "اقلع الجزمة هنا.", "e2la3 eggazma hena."], ["Tirei o casaco porque está quente.", "قلعت الجاكيت عشان الجو حر.", "2ala3t eggaket 3ashan eggaw 7arr."]]);
  v("apagar, desligar", "ط ف ي", "طفى", "taffa", { pres: ["طفي", "taffi"], v: "" }, ["مطفي", "metaffi", "metaffeyya", "que apagou"], "Luz, fogo, televisão. O contrário de *sha88al* (ligar).",
    [["Apaga a luz, por favor. (a uma mulher)", "طفي النور من فضلك.", "taffi ennur men fadlek."], ["Não desliguei o computador.", "ما طفيتش الكمبيوتر.", "mataffeitsh elkombyuter."]]);
  v("cortar", "ق ط ع", "قطع", "2ata3", { pres: ["قطع", "2ta3"] }, ["قاطع", "2ate3", "2at3a", "que cortou"], "Papel, corda, dedo; também cortar a luz ou a ligação. Cortar o cabelo é outro verbo: *7ala2* ou *2ass*.",
    [["Cortei o papel.", "قطعت الورقة.", "2ata3t elwara2a."], ["Corta o pão. (a um homem)", "اقطع العيش.", "e2ta3 el3eish."]]);
  v("barbear-se, cortar o cabelo", "ح ل ق", "حلق", "7ala2", { pres: ["حلق", "7la2"] }, ["حالق", "7ale2", "7al2a", "de barba feita"], "Quase sempre dito de homens. Da mesma raiz: *7alla2* (barbeiro).",
    [["Meu pai faz a barba todo dia.", "أبويا بيحلق كل يوم.", "abuya beye7la2 kol yom."], ["Vou cortar o cabelo amanhã.", "هحلق شعري بكرة.", "ha7la2 sha3ri bokra."]]);
  v("quebrar", "ك س ر", "كسر", "kasar", { pres: ["كسر", "ksar"] }, ["كاسر", "kaser", "kasra", "que quebrou"], "Alguém quebra algo. Para «quebrou-se», usa *etkasar*.",
    [["Quem quebrou a janela?", "مين كسر الشباك؟", "min kasar eshshebbak?"], ["Meu filho quebrou o celular.", "ابني كسر الموبايل.", "ebni kasar elmobayl."]]);
  v("consertar", "ص ل ح", "صلح", "salla7", { pres: ["صلح", "salla7"], v: "" }, ["مصلح", "mesalla7", "mesalla7a", "que consertou"], "Carro, computador, encanamento.",
    [["Ele conserta carros.", "هو بيصلح عربيات.", "howwa beysalla7 3arabeyyat."], ["Vou consertar o computador amanhã.", "هصلح الكمبيوتر بكرة.", "hasalla7 elkombyuter bokra."]]);
  v("fumar", "د خ ن", "دخن", "da55an", { pres: ["دخن", "da55an"], v: "" }, ["مدخن", "meda55an", "meda55ana", "que fumou"], "Na conversa também se diz *beyeshrab sagayer* (ao pé da letra, «bebe cigarros»).",
    [["Não fumo.", "أنا ما بدخنش.", "ana mabada55ansh."], ["Meu avô fumava muito.", "جدي كان بيدخن كتير.", "geddi kan beyda55an ketir."]]);
  v("sonhar", "ح ل م", "حلم", "7elem", { pres: ["حلم", "7lam"] }, ["حالم", "7alem", "7alma", "sonhador (pouco usado)"], "Com que se sonha pede *be*. Da mesma raiz: *7elm* (sonho).",
    [["Sonhei com a minha avó.", "حلمت بجدتي.", "7elemt be geddeti."], ["Sonho em viajar para o Egito.", "بحلم أسافر مصر.", "ba7lam asafer masr."]]);

  G = "Falar e entender";
  v("falar", "ك ل م", "اتكلم", "etkallem", { pres: ["تكلم", "tkallem"] }, ["متكلم", "metkallem", "metkallema", "que fala (pouco usado)"], "A língua vem direto: *batkallem 3arabi*. Falar com alguém pede *ma3a*.",
    [["Falo um pouco de árabe.", "بتكلم عربي شوية.", "batkallem 3arabi shwayya."], ["Fala devagar, por favor. (a uma mulher)", "اتكلمي بالراحة من فضلك.", "etkallemi berra7a men fadlek."]]);
  v("dizer", "ق و ل", "قال", "2al", { p1: ["قل", "2ol"], pres: ["قول", "2ul"], v: "" }, ["قايل", "2ayel", "2ayla", "que disse"], "Dizer a alguém pede *le*: *2al li* (ele me disse). «Que» é *enn*.",
    [["O que tu disseste? (a um homem)", "قلت إيه؟", "2olt eih?"], ["Ele não disse nada.", "هو ما قالش حاجة.", "howwa ma2alsh 7aga."]]);
  v("contar (uma história)", "ح ك ي", "حكى", "7aka", { pres: ["حكي", "7ki"] }, ["حاكي", "7aki", "7akya", "que contou (pouco usado)"], "Da mesma raiz: *7ekaya* (história).",
    [["Minha avó conta histórias bonitas.", "جدتي بتحكي حكايات حلوة.", "geddeti bete7ki 7ekayat 7elwa."], ["Conta o que aconteceu. (a um homem)", "احكي إيه اللي حصل.", "e7ki eih elli 7asal."]]);
  v("perguntar", "س ء ل", "سأل", "sa2al", { pres: ["سأل", "s2al"] }, ["سائل", "sa2el", "sa2la", "que perguntou (pouco usado)"], "Perguntar por alguém ou sobre algo pede *3an*.",
    [["Posso fazer uma pergunta?", "ممكن أسأل سؤال؟", "momken as2al so2al?"], ["Vou perguntar pelo gerente.", "هسأل عن المدير.", "has2al 3an elmodir."]]);
  v("responder, atender", "ر د د", "رد", "radd", { pres: ["رد", "rodd"], v: "" }, ["رادد", "raded", "radda", "que respondeu (pouco usado)"], "Responder a alguém, ou atender o telefone, pede *3ala*.",
    [["Ele não atende o telefone.", "هو ما بيردش على التليفون.", "howwa mabeyroddesh 3at telefon."], ["Respondi à mensagem ontem.", "رديت على الرسالة امبارح.", "raddeit 3ar resala embare7."]]);
  v("falar com, telefonar para", "ك ل م", "كلم", "kallem", { pres: ["كلم", "kallem"], v: "" }, ["مكلم", "mekallem", "mekallema", "que falou com"], "A pessoa vem direto, sem «com»: *kallemt ommi* (falei com minha mãe).",
    [["Ligo para a minha mãe toda semana.", "بكلم أمي كل أسبوع.", "bakallem ommi kol osbo3."], ["O médico falou com a minha esposa.", "الدكتور كلم مراتي.", "eddoktor kallem merati."]]);
  v("ouvir", "س م ع", "سمع", "seme3", { pres: ["سمع", "sma3"] }, ["سامع", "same3", "sam3a", "ouvindo"], "Vale para ouvir e escutar. «Estás me ouvindo?» (a um homem): *same3ni?*",
    [["Ouço música no carro.", "بسمع موسيقى في العربية.", "basma3 mosiqa fel 3arabeyya."], ["Não ouvi bem.", "ما سمعتش كويس.", "masme3tesh kwayyes."]]);
  v("entender", "ف ه م", "فهم", "fehem", { pres: ["فهم", "fham"] }, ["فاهم", "fahem", "fahma", "entendendo, que entendeu"], "Na conversa, usa o particípio: *fahem?* (entendeste?), *mesh fahem* (não entendi).",
    [["Não estou entendendo. (mulher)", "أنا مش فاهمة.", "ana mesh fahma."], ["Minha filha entende tudo.", "بنتي بتفهم كل حاجة.", "benti betefham kol 7aga."]]);
  v("explicar", "ش ر ح", "شرح", "shara7", { pres: ["شرح", "shra7"] }, ["شارح", "share7", "shar7a", "que explicou (pouco usado)"], "Explicar a alguém pede *le*.",
    [["O professor explica bem a aula.", "المدرس بيشرح الدرس كويس.", "elmodarres beyeshra7 eddars kwayyes."], ["Podes explicar esta palavra? (a uma mulher)", "ممكن تشرحي الكلمة دي؟", "momken teshra7i elkelma di?"]]);
  v("repetir", "ك ر ر", "كرر", "karrar", { pres: ["كرر", "karrar"], v: "" }, ["مكرر", "mekarrar", "mekarrara", "repetido"], "Na aula também basta dizer *tani* (de novo) ou *marra tanya* (outra vez).",
    [["Repete a frase, por favor. (a um homem)", "كرر الجملة من فضلك.", "karrar eggomla men fadlak."], ["Repeti a palavra três vezes.", "كررت الكلمة تلات مرات.", "karrart elkelma talat marrat."]]);
  v("ler", "ق ر ء", "قرا", "2ara", { pres: ["قرا", "2ra"] }, ["قاري", "2ari", "2arya", "que leu"], "O *q* da raiz virou *2*, como em quase todo o egípcio, e a hamza do fim caiu.",
    [["Leio um livro todo mês.", "بقرا كتاب كل شهر.", "ba2ra ketab kol shahr."], ["Tu leste a mensagem? (a uma mulher)", "قريتي الرسالة؟", "2areiti erresala?"]]);
  v("escrever", "ك ت ب", "كتب", "katab", { pres: ["كتب", "kteb"] }, ["كاتب", "kateb", "katba", "que escreveu"], "A raiz mais famosa: *ketab* (livro), *maktab* (escritório), *maktaba* (biblioteca).",
    [["O que tu estás escrevendo? (a uma mulher)", "بتكتبي إيه؟", "betektebi eih?"], ["Estou escrevendo uma mensagem para a minha amiga.", "بكتب رسالة لصاحبتي.", "bakteb resala le sa7beti."]]);
  v("pedir", "ط ل ب", "طلب", "talab", { pres: ["طلب", "tlob"], v: "o" }, ["طالب", "taleb", "talba", "pedindo, que pediu"], "Pedir algo a alguém usa *men*: *talab menni felus* (me pediu dinheiro). No restaurante, é «fazer o pedido».",
    [["Pedimos peixe e arroz.", "طلبنا سمك ورز.", "talabna samak w roz."], ["Vou pedir um táxi.", "هطلب تاكسي.", "hatlob taksi."]]);
  v("agradecer", "ش ك ر", "شكر", "shakar", { pres: ["شكر", "shkor"], v: "o" }, ["شاكر", "shaker", "shakra", "agradecido (pouco usado)"], "A pessoa vem direto. Da mesma raiz: *shokran* (obrigado).",
    [["Agradeci à professora.", "شكرت المدرسة.", "shakart elmodarresa."], ["Agradece ao teu tio. (a um homem)", "اشكر عمك.", "oshkor 3ammak."]]);
  v("cumprimentar", "س ل م", "سلم", "sallem", { pres: ["سلم", "sallem"], v: "" }, ["مسلم", "mesallem", "mesallema", "que cumprimentou"], "Pede *3ala*. *Sallemli 3ala…* é «manda um abraço a…».",
    [["Cumprimentei os colegas.", "سلمت على زمايلي.", "sallemt 3ala zamayli."], ["Manda um abraço à tua mãe. (a um homem)", "سلملي على مامتك.", "sallemli 3ala mamtak."]]);
  v("convidar", "ع ز م", "عزم", "3azam", { pres: ["عزم", "3zem"] }, ["عازم", "3azem", "3azma", "convidando"], "Pede *3ala* para a comida ou a festa. Quem convida costuma pagar.",
    [["Meu amigo me convidou para o almoço.", "صاحبي عزمني على الغدا.", "sa7bi 3azamni 3al 8ada."], ["Vamos convidar a família toda.", "هنعزم العيلة كلها.", "hane3zem el3eila kollaha."]]);
  v("avisar, informar", "ب ل غ", "بلغ", "balla8", { pres: ["بلغ", "balla8"], v: "" }, ["مبلغ", "meballa8", "meballa8a", "que avisou"], "Levar um recado ou dar uma notícia oficial.",
    [["Avisei o chefe.", "بلغت المدير.", "balla8t elmodir."], ["Vou avisar que a reunião é amanhã.", "هبلغهم إن الاجتماع بكرة.", "haballa8hom enn elegtema3 bokra."]]);
  v("prometer", "و ع د", "وعد", "wa3ad", { pres: ["وعد", "w3ed"] }, ["واعد", "wa3ed", "wa3da", "que prometeu"], "*Aw3edak* (te prometo, a um homem), *aw3edek* (a uma mulher).",
    [["Prometi um livro à minha filha.", "وعدت بنتي بكتاب.", "wa3adt benti be ketab."], ["Ele não prometeu nada.", "هو ما وعدش بحاجة.", "howwa mawa3adsh be 7aga."]]);
  v("traduzir", "ت ر ج م", "ترجم", "targem", { pres: ["ترجم", "targem"], v: "" }, ["مترجم", "metargem", "metargema", "que traduziu"], "Uma das raízes de quatro letras. Da mesma raiz: *targama* (tradução).",
    [["Podes traduzir esta frase? (a uma mulher)", "ممكن تترجمي الجملة دي؟", "momken tetargemi eggomla di?"], ["Traduzo do árabe para o português.", "بترجم من عربي لبرتغالي.", "batargem men 3arabi le borto8ali."]]);
  v("mentir", "ك ذ ب", "كدب", "kedeb", { pres: ["كدب", "kdeb"] }, null, "Mentir a alguém pede *3ala*. Mentiroso é *kaddab*.",
    [["Ele mentiu para mim.", "هو كدب عليا.", "howwa kedeb 3alayya."], ["Não minto.", "أنا ما بكدبش.", "ana mabakdebsh."]]);
  v("gritar", "ز ع ق", "زعق", "za3a2", { pres: ["زعق", "z3a2"] }, null, "Gritar com alguém pede *le* ou *fi*: *za3a2li* (gritou comigo).",
    [["Não grites! (a um homem)", "ما تزعقش!", "matez3a2sh!"], ["Os vizinhos gritam à noite.", "الجيران بيزعقوا بالليل.", "eggiran beyez3a2u belleil."]]);

  G = "Aprender e pensar";
  v("saber, conhecer", "ع ر ف", "عرف", "3eref", { pres: ["عرف", "3raf"] }, ["عارف", "3aref", "3arfa", "sabendo, que sabe"], "Para pessoas, lugares e informações. Com outro verbo é «saber fazer». «Não sei»: *ma3rafsh*.",
    [["Tu conheces este lugar? (a um homem)", "عارف المكان ده؟", "3aref elmakan da?"], ["Fiquei sabendo da notícia ontem.", "عرفت الخبر امبارح.", "3ereft el5abar embare7."]]);
  v("estudar (uma matéria)", "د ر س", "درس", "daras", { pres: ["درس", "dres"] }, ["دارس", "dares", "darsa", "que estudou"], "Para curso e faculdade. Da mesma raiz: *dars* (aula), *madrasa* (escola).",
    [["Minha filha estuda medicina.", "بنتي بتدرس طب.", "benti betedres tebb."], ["Estudei três anos no Cairo.", "درست تلات سنين في القاهرة.", "darast talat senin fel 2ahera."]]);
  v("estudar, revisar", "ذ ك ر", "ذاكر", "zaker", { tres: 1, pres: ["ذاكر", "zaker"], v: "" }, ["مذاكر", "mezaker", "mezakra", "que estudou"], "Sentar para estudar ou fazer o dever de casa.",
    [["Estudo árabe todos os dias.", "بذاكر عربي كل يوم.", "bazaker 3arabi kol yom."], ["Nosso filho não estudou para a prova.", "ابننا ما ذاكرش للامتحان.", "ebnena mazakersh lel emte7an."]]);
  v("aprender", "ع ل م", "اتعلم", "et3allem", { pres: ["تعلم", "t3allem"] }, ["متعلم", "met3allem", "met3allema", "instruído, que aprendeu"], "Uma língua ou uma habilidade. Com outro verbo: *at3allem a3zef* (aprender a tocar).",
    [["Estou aprendendo árabe egípcio.", "بتعلم عربي مصري.", "bat3allem 3arabi masri."], ["Onde tu aprendeste português? (a um homem)", "اتعلمت برتغالي فين؟", "et3allemt borto8ali fein?"]]);
  v("ensinar, dar aula", "د ر س", "درّس", "darres", { pres: ["درّس", "darres"], v: "" }, ["مدرّس", "medarres", "medarresa", "que deu aula"], "É *daras* com a letra do meio dobrada. *Modarres* é «professor».",
    [["Meu irmão ensina inglês.", "أخويا بيدرّس إنجليزي.", "a5uya beydarres engelizi."], ["Ela não dá aula na sexta.", "هي ما بتدرّسش يوم الجمعة.", "heyya mabetdarressh yom eggom3a."]]);
  v("pensar", "ف ك ر", "فكر", "fakkar", { pres: ["فكر", "fakkar"], v: "" }, ["مفكر", "mefakkar", "mefakkara", "que pensou (pouco usado)"], "Pensar em algo pede *fi*. Da mesma raiz: *fekra* (ideia).",
    [["Em que tu estás pensando? (a uma mulher)", "بتفكري في إيه؟", "betfakkari fi eih?"], ["Vou pensar.", "هفكر.", "hafakkar."]]);
  v("lembrar-se", "ف ك ر", "افتكر", "eftakar", { pres: ["فتكر", "fteker"], s2: "ftekr" }, ["فاكر", "faker", "fakra", "lembrando, que se lembra"], "Também é «achar, supor». Para «eu me lembro», usa o particípio: *ana faker*.",
    [["Não me lembro do nome dele. (mulher)", "مش فاكرة اسمه.", "mesh fakra esmo."], ["Lembrei agora!", "افتكرت دلوقتي!", "eftakart delwa2ti!"]]);
  v("esquecer", "ن س ي", "نسي", "nesi", { pres: ["نسى", "nsa"] }, ["ناسي", "nasi", "nasya", "que esqueceu"], "A coisa esquecida vem direto, sem «de».",
    [["Esqueci as chaves em casa.", "نسيت المفاتيح في البيت.", "nesit elmafati7 fel bet."], ["Não esqueças! (a um homem)", "ما تنساش!", "matensash!"]]);
  v("experimentar, tentar", "ج ر ب", "جرب", "garrab", { pres: ["جرب", "garrab"], v: "" }, ["مجرب", "megarrab", "megarraba", "que já experimentou"], "Comida, roupa, ideia.",
    [["Experimenta o koshari! (a uma mulher)", "جربي الكشري!", "garrabi elkoshari!"], ["Posso experimentar esta camisa?", "ممكن أجرب القميص ده؟", "momken agarrab el2amis da?"]]);
  v("escolher", "خ ي ر", "اختار", "e5tar", { p1: ["اختر", "e5tar"], pres: ["ختار", "5tar"] }, ["مختار", "me5tar", "me5tara", "que escolheu; escolhido"], "Da mesma raiz: *e5teyar* (escolha).",
    [["Escolhe uma cor. (a um homem)", "اختار لون.", "e5tar lon."], ["Ela escolheu a bolsa verde.", "هي اختارت الشنطة الخضرا.", "heyya e5taret esshanta el5adra."]]);
  v("decidir", "ق ر ر", "قرر", "2arrar", { pres: ["قرر", "2arrar"], v: "" }, ["مقرر", "me2arrar", "me2arrara", "decidido, que decidiu"], "O segundo verbo vem sem *b-*: *2arrart asafer* (decidi viajar).",
    [["Decidi aprender árabe.", "قررت أتعلم عربي.", "2arrart at3allem 3arabi."], ["Ainda não decidimos.", "لسه ما قررناش.", "lessa ma2arrarnash."]]);
  v("poder, conseguir", "ق د ر", "قدر", "2eder", { pres: ["قدر", "2dar"], semImp: 1 }, ["قادر", "2ader", "2adra", "capaz, que consegue"], "Ser capaz. O verbo seguinte vem sem *b-*: *a2dar agi* (consigo vir). Muito usado também sem *b-*: *a2dar*, *te2dar*. Para pedir licença, usa *momken*.",
    [["Não consegui dormir.", "ما قدرتش أنام.", "ma2dertesh anam."], ["Consegues vir amanhã? (a uma mulher)", "تقدري تيجي بكرة؟", "te2dari tigi bokra?"]]);
  v("tentar", "ح و ل", "حاول", "7awel", { tres: 1, pres: ["حاول", "7awel"], v: "" }, ["محاول", "me7awel", "me7awla", "que tentou (pouco usado)"], "O verbo seguinte vem sem *b-*.",
    [["Tento falar árabe todo dia.", "بحاول أتكلم عربي كل يوم.", "ba7awel atkallem 3arabi kol yom."], ["Tenta outra vez. (a uma mulher)", "حاولي تاني.", "7awli tani."]]);
  v("memorizar", "ح ف ظ", "حفظ", "7efez", { pres: ["حفظ", "7faz"] }, ["حافظ", "7afez", "7afza", "que sabe de cor"], "*Ana 7afez* = sei de cor.",
    [["Memorizei dez palavras novas.", "حفظت عشر كلمات جديدة.", "7efezt 3ashar kelmat gedida."], ["Sei essa música de cor. (mulher)", "أنا حافظة الأغنية دي.", "ana 7afza elo8neyya di."]]);
  v("praticar, treinar", "م ر ن", "اتمرن", "etmarran", { pres: ["تمرن", "tmarran"] }, ["متمرن", "metmarran", "metmarrana", "treinado"], "Esporte, música, língua. O que se pratica pede *3ala*.",
    [["Treino três vezes por semana.", "بتمرن تلات مرات في الأسبوع.", "batmarran talat marrat fel osbo3."], ["Tenho que praticar violão.", "لازم أتمرن على الجيتار.", "lazem atmarran 3al gitar."]]);
  v("corrigir", "ص ح ح", "صحح", "sa77a7", { pres: ["صحح", "sa77a7"], v: "" }, ["مصحح", "mesa77a7", "mesa77a7a", "que corrigiu"], "Da mesma raiz: *sa77* (certo).",
    [["O professor corrigiu a prova.", "المدرس صحح الامتحان.", "elmodarres sa77a7 elemte7an."], ["Me corrige, por favor. (a uma mulher)", "صححيلي من فضلك.", "sa77a7ili men fadlek."]]);
  v("passar (em prova), ter sucesso", "ن ج ح", "نجح", "nege7", { pres: ["نجح", "nga7"] }, ["ناجح", "nage7", "nag7a", "aprovado, bem-sucedido"], "Em que se passou pede *fi*.",
    [["Passei na prova!", "نجحت في الامتحان!", "nege7t fel emte7an!"], ["Minha filha vai ter sucesso.", "بنتي هتنجح.", "benti hatenga7."]]);
  v("acreditar", "ص د ق", "صدق", "sadda2", { pres: ["صدق", "sadda2"], v: "" }, ["مصدق", "mesadda2", "mesadda2a", "que acredita"], "«Não acredito!»: *mesh mesadda2!* (homem), *mesh mesadda2a!* (mulher).",
    [["Não acreditei na notícia.", "ما صدقتش الخبر.", "masadda2tesh el5abar."], ["Tu me acreditas? (a um homem)", "إنتَ مصدقني؟", "enta mesadda2ni?"]]);
  v("concordar", "و ف ق", "وافق", "wafe2", { tres: 1, pres: ["وافق", "wafe2"], v: "" }, ["موافق", "mewafe2", "mewaf2a", "de acordo"], "Com que se concorda pede *3ala*. «De acordo!» é só *mewafe2!*",
    [["O chefe concordou com as férias.", "المدير وافق على الأجازة.", "elmodir wafe2 3al agaza."], ["Estou de acordo. (mulher)", "أنا موافقة.", "ana mewaf2a."]]);
  v("notar, perceber", "ل ح ظ", "لاحظ", "la7ez", { tres: 1, pres: ["لاحظ", "la7ez"], v: "" }, ["ملاحظ", "mela7ez", "mela7za", "percebendo"], "«Perceber que…» é *la7ez enn…*",
    [["Percebi que ela está cansada.", "لاحظت إنها تعبانة.", "la7ezt ennaha ta3bana."], ["Ele não notou nada.", "هو ما لاحظش حاجة.", "howwa mala7ezsh 7aga."]]);

  G = "Querer e sentir";
  v("querer", "ع و ز", "عاز", "3az", { p1: ["عز", "3oz"], pres: ["عوز", "3uz"], v: "", semImp: 1 }, ["عايز", "3ayez", "3ayza", "querendo, que quer"], "No presente usa o particípio: *ana 3ayez* (homem), *ana 3ayza* (mulher). «Eu queria»: *kont 3ayez*.",
    [["Quero um café sem açúcar. (homem)", "عايز قهوة من غير سكر.", "3ayez 2ahwa men 8eir sokkar."], ["O que tu queres? (a uma mulher)", "عايزة إيه؟", "3ayza eih?"]]);
  v("gostar, amar", "ح ب ب", "حب", "7abb", { pres: ["حب", "7ebb"], v: "" }, ["حابب", "7abeb", "7abba", "com vontade de"], "Para coisas, pessoas e ações. *A7ebb*, sem o *b-*, é o educado «eu gostaria de».",
    [["Gosto muito de música egípcia.", "بحب الموسيقى المصرية أوي.", "ba7ebb elmosiqa elmasreyya awi."], ["Ele não gosta de chá.", "هو ما بيحبش الشاي.", "howwa mabey7ebbesh eshshay."]]);
  v("detestar", "ك ر ه", "كره", "kereh", { pres: ["كره", "krah"], semImp: 1 }, ["كاره", "kareh", "karha", "detestando (pouco usado)"], "Mais forte do que *maba7ebbesh* (não gosto).",
    [["Detesto acordar cedo.", "بكره أصحى بدري.", "bakrah as7a badri."], ["Minha irmã detesta peixe.", "أختي بتكره السمك.", "o5ti betekrah essamak."]]);
  v("precisar", "ح و ج", "احتاج", "e7tag", { p1: ["احتج", "e7tag"], pres: ["حتاج", "7tag"], semImp: 1 }, ["محتاج", "me7tag", "me7taga", "precisando, que precisa"], "Pede uma coisa ou outro verbo. Na conversa, o particípio é o mais comum.",
    [["Tu precisas de alguma coisa? (a uma mulher)", "محتاجة حاجة؟", "me7taga 7aga?"], ["Preciso ir ao escritório. (mulher)", "محتاجة أروح المكتب.", "me7taga aru7 elmaktab."], ["Vou precisar de ajuda.", "هحتاج مساعدة.", "ha7tag mosa3da."]]);
  v("rir", "ض ح ك", "ضحك", "de7ek", { pres: ["ضحك", "d7ak"] }, ["ضاحك", "da7ek", "da7ka", "risonho (pouco usado)"], "Rir de alguém pede *3ala*.",
    [["Por que tu estás rindo? (a um homem)", "بتضحك ليه؟", "beted7ak leih?"], ["Rimos muito ontem.", "ضحكنا كتير امبارح.", "de7ekna ketir embare7."]]);
  v("chorar", "ع ي ط", "عيط", "3ayyat", { pres: ["عيط", "3ayyat"], v: "" }, ["معيط", "me3ayyat", "me3ayyata", "que chorou (pouco usado)"], "Palavra bem egípcia. No Líbano e na Síria, o mesmo verbo é «gritar, chamar».",
    [["O bebê está chorando.", "البيبي بيعيط.", "elbebi bey3ayyat."], ["Não chores. (a uma mulher)", "ما تعيطيش.", "mat3ayyatish."]]);
  v("ter medo", "خ و ف", "خاف", "5af", { p1: ["خف", "5of"], pres: ["خاف", "5af"], v: "" }, ["خايف", "5ayef", "5ayfa", "com medo"], "Ter medo de algo pede *men*.",
    [["Meu filho tem medo do cachorro.", "ابني بيخاف من الكلب.", "ebni bey5af men elkalb."], ["Não tenhas medo. (a um homem)", "ما تخافش.", "mat5afsh."]]);
  v("ficar chateado", "ز ع ل", "زعل", "ze3el", { pres: ["زعل", "z3al"] }, ["زعلان", "za3lan", "za3lana", "chateado, triste"], "Ficar chateado com alguém pede *men*.",
    [["Não fiques chateada. (a uma mulher)", "ما تزعليش.", "matez3alish."], ["Minha esposa está chateada comigo.", "مراتي زعلانة مني.", "merati za3lana menni."]]);
  v("ficar feliz", "ف ر ح", "فرح", "fere7", { pres: ["فرح", "fra7"] }, ["فرحان", "far7an", "far7ana", "feliz, contente"], "Da mesma raiz: *fara7* (festa de casamento).",
    [["Fiquei muito feliz com a notícia.", "فرحت أوي بالخبر.", "fere7t awi bel 5abar."], ["As crianças estão felizes.", "الأولاد فرحانين.", "elawlad far7anin."]]);
  v("cansar-se", "ت ع ب", "تعب", "te3eb", { pres: ["تعب", "t3ab"], semImp: 1 }, ["تعبان", "ta3ban", "ta3bana", "cansado; doente"], "*Ta3ban* é «cansado», mas também «passando mal».",
    [["Estou cansado hoje. (homem)", "أنا تعبان النهارده.", "ana ta3ban ennaharda."], ["Meu pai se cansa rápido.", "أبويا بيتعب بسرعة.", "abuya beyet3ab besor3a."]]);
  v("sentir", "ح س س", "حس", "7ass", { pres: ["حس", "7ess"], v: "", semImp: 1 }, ["حاسس", "7ases", "7assa", "sentindo"], "Sentir algo pede *be*. Sentindo agora: *7ases*.",
    [["Estou sentindo frio. (homem)", "حاسس ببرد.", "7ases be bard."], ["Senti que tu estavas chateado. (a um homem)", "حسيت إنك زعلان.", "7asseit ennak za3lan."]]);
  v("preferir", "ف ض ل", "فضل", "faddal", { pres: ["فضل", "faddal"], v: "" }, ["مفضل", "mefaddal", "mefaddala", "que prefere (pouco usado)"], "«Prefiro A a B»: *bafaddal A 3an B*.",
    [["Prefiro o chá ao café.", "بفضل الشاي عن القهوة.", "bafaddal eshshay 3an el2ahwa."], ["Que cor tu preferes? (a uma mulher)", "بتفضلي لون إيه؟", "betfaddali lon eih?"]]);
  v("agradar", "ع ج ب", "عجب", "3agab", { pres: ["عجب", "3geb"], semImp: 1 }, ["عاجب", "3ageb", "3agba", "que está agradando"], "O sujeito é a coisa: *elfilm 3agabni* (gostei do filme, «o filme me agradou»). É o jeito mais natural de dizer «gostei».",
    [["Gostei muito do restaurante.", "المطعم عجبني أوي.", "elmat3am 3agabni awi."], ["Gostaste da bolsa? (a uma mulher)", "الشنطة عجبتك؟", "esshanta 3agabetek?"]]);
  v("desejar, esperar que", "م ن ي", "اتمنى", "etmanna", { pres: ["تمنى", "tmanna"] }, ["متمني", "metmanni", "metmanneyya", "que deseja (pouco usado)"], "Muito usado sem *b-*: *atmanna*… (espero que…).",
    [["Espero te ver em breve. (a um homem)", "أتمنى أشوفك قريب.", "atmanna ashufak 2orayyeb."], ["Desejo uma casa no mar.", "بتمنى بيت على البحر.", "batmanna bet 3al ba7r."]]);
  v("interessar-se, cuidar", "ه م م", "اهتم", "ehtamm", { pres: ["هتم", "htamm"] }, ["مهتم", "mohtamm", "mohtamma", "interessado"], "O assunto ou a pessoa pede *be*.",
    [["Tenho interesse por história. (homem)", "أنا مهتم بالتاريخ.", "ana mohtamm bettari5."], ["Ela cuida muito da família.", "هي بتهتم بالعيلة أوي.", "heyya betehtamm bel 3eila awi."]]);
  v("ter fome", "ج و ع", "جاع", "ga3", { p1: ["جع", "go3"], pres: ["جوع", "gu3"], v: "", semImp: 1 }, ["جعان", "ga3an", "ga3ana", "com fome"], "Agora mesmo: *ana ga3an* (homem), *ana ga3ana* (mulher).",
    [["Estou com muita fome. (mulher)", "أنا جعانة أوي.", "ana ga3ana awi."], ["Fico com fome às dez da manhã.", "بجوع الساعة عشرة الصبح.", "bagu3 essa3a 3ashara essob7."]]);
  v("doer", "و ج ع", "وجع", "waga3", { pres: ["وجع", "wga3"], semImp: 1 }, ["واجع", "wage3", "wag3a", "doendo"], "O sujeito é a parte do corpo, e a pessoa vem colada: *rasi betewga3ni* (minha cabeça dói).",
    [["Minha cabeça está doendo.", "راسي بتوجعني.", "rasi betewga3ni."], ["O que te dói? (a um homem)", "إيه اللي بيوجعك؟", "eih elli beyewga3ak?"]]);

  G = "Trabalho e compras";
  v("trabalhar", "ش غ ل", "اشتغل", "eshta8al", { pres: ["شتغل", "shta8al"] }, ["شغال", "sha88al", "sha88ala", "trabalhando; funcionando"], "A profissão vem direto: *bashta8al doktor*. Para máquinas, é «funcionar».",
    [["Trabalho num hospital grande.", "بشتغل في مستشفى كبيرة.", "bashta8al fi mostashfa kebira."], ["O celular não funciona.", "الموبايل ما بيشتغلش.", "elmobayl mabyeshta8alsh."]]);
  v("fazer", "ع م ل", "عمل", "3amal", { pres: ["عمل", "3mel"] }, ["عامل", "3amel", "3amla", "fazendo, que fez"], "*3amel eih?* é «como vai?» (a um homem), ao pé da letra «fazendo o quê?».",
    [["O que tu vais fazer amanhã? (a um homem)", "هتعمل إيه بكرة؟", "hate3mel eih bokra?"], ["Não fiz nada.", "ما عملتش حاجة.", "ma3amaltesh 7aga."]]);
  v("comprar", "ش ر ي", "اشترى", "eshtara", { pres: ["شتري", "shteri"] }, ["مشتري", "meshteri", "meshterya", "que comprou"], "Comprar de alguém pede *men*.",
    [["Meu irmão comprou um carro azul.", "أخويا اشترى عربية زرقا.", "a5uya eshtara 3arabeyya zar2a."], ["Quero comprar dois livros. (homem)", "عايز أشتري كتابين.", "3ayez ashteri ketabein."]]);
  v("vender", "ب ي ع", "باع", "ba3", { p1: ["بع", "be3"], pres: ["بيع", "bi3"], v: "" }, ["بايع", "baye3", "bay3a", "que vendeu"], "Da mesma raiz: *bayya3* (vendedor).",
    [["Vendi o carro velho.", "بعت العربية القديمة.", "be3t el3arabeyya el2adima."], ["Vocês vendem água?", "بتبيعوا مية؟", "betbi3u mayya?"]]);
  v("pagar", "د ف ع", "دفع", "dafa3", { pres: ["دفع", "dfa3"] }, ["دافع", "dafe3", "daf3a", "que pagou"], "O valor vem direto: *dafa3t 3eshrin geneih* (paguei vinte libras).",
    [["Quanto tu pagaste? (a um homem)", "دفعت كام؟", "dafa3t kam?"], ["Vou pagar agora.", "هدفع دلوقتي.", "hadfa3 delwa2ti."]]);
  v("pegar, tomar, levar", "ء خ د", "أخد", "a5ad", { pres: ["اخد", "5od"], s2: "5d", v: "a", imp: ["خد", "5od"] }, ["واخد", "wa5ed", "wa5da", "que pegou, levando"], "Táxi, remédio, tempo. «Pega!» é só *5od*, também para direções.",
    [["Vou pegar um táxi.", "هاخد تاكسي.", "ha5od taksi."], ["Quanto tempo demora?", "بياخد قد إيه؟", "beya5od 2add eih?"]]);
  v("dar", "ء د ي", "ادى", "edda", { pres: ["دي", "ddi"] }, ["مدي", "meddi", "meddeyya", "que deu"], "A pessoa pode vir colada no verbo: *eddini* (me dá).",
    [["Dá o livro à Mona. (a um homem)", "ادي الكتاب لمنى.", "eddi elketab le mona."], ["Dei um presente à minha esposa.", "اديت مراتي هدية.", "eddeit merati hedeyya."]]);
  v("trazer", "ج ي ب", "جاب", "gab", { p1: ["جب", "geb"], pres: ["جيب", "gib"], v: "" }, ["جايب", "gayeb", "gayba", "trazendo, que trouxe"], "Também «buscar, arranjar, comprar». Nasceu de *geh be* (veio com).",
    [["Traz água, por favor. (a uma mulher)", "جيبي مية من فضلك.", "gibi mayya men fadlek."], ["Meu filho trouxe pão.", "ابني جاب عيش.", "ebni gab 3eish."]]);
  v("procurar", "د و ر", "دور", "dawwar", { pres: ["دور", "dawwar"], v: "" }, ["مدور", "medawwar", "medawwara", "que procurou (pouco usado)"], "Sempre com *3ala*: *badawwar 3ala bet* (procuro uma casa).",
    [["Estou procurando uma farmácia.", "بدور على صيدلية.", "badawwar 3ala saydaleyya."], ["O que tu estás procurando? (a uma mulher)", "بتدوري على إيه؟", "betdawwari 3ala eih?"]]);
  v("achar, encontrar", "ل ق ي", "لقى", "la2a", { pres: ["لاقي", "la2i"], v: "" }, ["ملاقي", "mela2i", "mela2ya", "encontrando (quase sempre na negativa)"], "Achar o que se procurava. Encontrar uma pessoa é *2abel*.",
    [["Achei as chaves!", "لقيت المفاتيح!", "la2eit elmafati7!"], ["Não estou achando o meu celular. (homem)", "مش ملاقي الموبايل بتاعي.", "mesh mela2i elmobayl beta3i."]]);
  v("perder", "ض ي ع", "ضيع", "dayya3", { pres: ["ضيع", "dayya3"], v: "" }, ["مضيع", "medayya3", "medayya3a", "que perdeu"], "Perder um objeto ou desperdiçar tempo e dinheiro.",
    [["Perdi as chaves ontem.", "ضيعت المفاتيح امبارح.", "dayya3t elmafati7 embare7."], ["Não percas tempo! (a um homem)", "ما تضيعش وقت!", "matdayya3sh wa2t!"]]);
  v("pôr", "ح ط ط", "حط", "7att", { pres: ["حط", "7ott"], v: "" }, ["حاطط", "7atet", "7atta", "que pôs"], "Pôr em cima pede *3ala*; dentro, *fi*.",
    [["Põe o livro na mesa. (a um homem)", "حط الكتاب على الترابيزة.", "7ott elketab 3at tarabeza."], ["Onde tu puseste a bolsa? (a uma mulher)", "حطيتي الشنطة فين؟", "7atteiti esshanta fein?"]]);
  v("deixar, largar", "س ي ب", "ساب", "sab", { p1: ["سب", "seb"], pres: ["سيب", "sib"], v: "" }, ["سايب", "sayeb", "sayba", "que deixou"], "Deixar um objeto, um lugar, uma pessoa, o emprego.",
    [["Deixei o carro em casa.", "سبت العربية في البيت.", "sebt el3arabeyya fel bet."], ["Ele vai largar o trabalho.", "هو هيسيب الشغل.", "howwa haysib eshsho8l."]]);
  v("passar (tempo)", "ق ض ي", "قضى", "2adda", { pres: ["قضي", "2addi"], v: "" }, ["مقضي", "me2addi", "me2addeyya", "passando (um período)"], "Passar dias, férias, o fim de semana.",
    [["Vou passar três dias lá.", "هقضي تلات أيام هناك.", "ha2addi talat ayyam henak."], ["Passamos uma semana em Alexandria.", "قضينا أسبوع في إسكندرية.", "2addeina osbo3 fi eskendereyya."]]);
  v("começar", "ب د ء", "بدأ", "bada2", { pres: ["بدأ", "bda2"] }, ["بادئ", "bade2", "bad2a", "começando (pouco usado)"], "Com outro verbo, sem *b-*: *bada2t at3allem* (comecei a aprender).",
    [["A aula começa às cinco.", "الدرس بيبدأ الساعة خمسة.", "eddars beyebda2 essa3a 5amsa."], ["Comecei a aprender árabe no ano passado.", "بدأت أتعلم عربي السنة اللي فاتت.", "bada2t at3allem 3arabi essana elli fatet."]]);
  v("terminar", "خ ل ص", "خلص", "5allas", { pres: ["خلص", "5allas"], v: "" }, ["مخلص", "me5allas", "me5allasa", "que terminou"], "Alguém termina algo. Da mesma raiz: *5alas* (pronto, acabou).",
    [["Terminei o trabalho.", "خلصت الشغل.", "5allast eshsho8l."], ["Quando tu terminas? (a uma mulher)", "هتخلصي إمتى؟", "hat5allasi emta?"]]);
  v("acontecer", "ح ص ل", "حصل", "7asal", { pres: ["حصل", "7sal"], semImp: 1 }, ["حاصل", "7asel", "7asla", "acontecendo"], "Na prática só se usa nas formas «ele» e «ela».",
    [["O que aconteceu?", "إيه اللي حصل؟", "eih elli 7asal?"], ["Não aconteceu nada.", "ما حصلش حاجة.", "ma7asalsh 7aga."]]);
  v("mandar, enviar", "ب ع ت", "بعت", "ba3at", { pres: ["بعت", "b3at"] }, ["باعت", "ba3et", "ba3ta", "que mandou"], "Mandar a alguém pede *le*: *eb3atli* (me manda).",
    [["Me manda a foto. (a uma mulher)", "ابعتيلي الصورة.", "eb3atili essura."], ["Ele mandou uma mensagem para mim.", "هو بعتلي رسالة.", "howwa ba3atli resala."]]);
  v("receber", "س ل م", "استلم", "estalam", { pres: ["ستلم", "stelem"], s2: "stelm" }, ["مستلم", "mestelem", "mestelma", "que recebeu"], "Encomenda, salário, documento.",
    [["Recebi o salário hoje.", "استلمت المرتب النهارده.", "estalamt elmorattab ennaharda."], ["Quando vais receber a bolsa? (a um homem)", "هتستلم الشنطة إمتى؟", "hatestelem esshanta emta?"]]);
  v("mudar, trocar", "غ ي ر", "غير", "8ayyar", { pres: ["غير", "8ayyar"], v: "" }, ["مغير", "me8ayyar", "me8ayyara", "que trocou"], "Mudar alguma coisa: roupa, dinheiro, ideia, horário.",
    [["Posso trocar esta camisa?", "ممكن أغير القميص ده؟", "momken a8ayyar el2amis da?"], ["Mudei de ideia.", "غيرت رأيي.", "8ayyart ra2yi."]]);
  v("carregar, levantar", "ش ي ل", "شال", "shal", { p1: ["شل", "shel"], pres: ["شيل", "shil"], v: "" }, ["شايل", "shayel", "shayla", "carregando"], "Carregar peso ou criança; também tirar algo do lugar.",
    [["Carrega esta bolsa, por favor. (a um homem)", "شيل الشنطة دي من فضلك.", "shil esshanta di men fadlak."], ["Ela está carregando o bebê.", "هي شايلة البيبي.", "heyya shayla elbebi."]]);
  v("ganhar", "ك س ب", "كسب", "keseb", { pres: ["كسب", "ksab"] }, ["كسبان", "kasban", "kasbana", "ganhando, vencedor"], "Ganhar dinheiro ou um jogo.",
    [["Ganhamos o jogo!", "كسبنا الماتش!", "kesebna elmatch!"], ["Ele ganha bem.", "هو بيكسب كويس.", "howwa beyeksab kwayyes."]]);
  v("perder (jogo, dinheiro)", "خ س ر", "خسر", "5eser", { pres: ["خسر", "5sar"] }, ["خسران", "5asran", "5asrana", "perdendo"], "O contrário de *keseb*. Perder um objeto é *dayya3*.",
    [["Perdemos ontem.", "خسرنا امبارح.", "5eserna embare7."], ["A empresa perdeu muito dinheiro.", "الشركة خسرت فلوس كتير.", "eshsherka 5esret felus ketir."]]);
  v("gastar", "ص ر ف", "صرف", "saraf", { pres: ["صرف", "sref"] }, ["صارف", "saref", "sarfa", "que gastou"], "Gastar dinheiro. Em que se gasta pede *3ala*.",
    [["Gastei cem libras hoje.", "صرفت ميت جنيه النهارده.", "saraft meet geneih ennaharda."], ["Meu filho gasta muito com livros.", "ابني بيصرف كتير على الكتب.", "ebni beyesref ketir 3al kotob."]]);
  v("economizar", "و ف ر", "وفر", "waffar", { pres: ["وفر", "waffar"], v: "" }, ["موفر", "mewaffar", "mewaffara", "que economizou"], "Tempo ou dinheiro. Também se usa *7awwesh* (juntar dinheiro).",
    [["Estou economizando para viajar.", "بوفر عشان أسافر.", "bawaffar 3ashan asafer."], ["O metrô economiza tempo.", "المترو بيوفر وقت.", "elmetro beywaffar wa2t."]]);
  v("emprestar", "س ل ف", "سلف", "sallef", { pres: ["سلف", "sallef"], v: "" }, ["مسلف", "mesallef", "mesallefa", "que emprestou"], "A pessoa vem colada: *sallefni* (me empresta).",
    [["Me empresta cinquenta libras? (a um homem)", "ممكن تسلفني خمسين جنيه؟", "momken tesallefni 5amsin geneih?"], ["Emprestei o carro ao meu irmão.", "سلفت أخويا العربية.", "salleft a5uya el3arabeyya."]]);
  v("alugar", "ء ج ر", "أجر", "2aggar", { pres: ["أجر", "2aggar"], v: "" }, ["مأجر", "me2aggar", "me2aggara", "que alugou"], "Da mesma raiz: *egar* (aluguel).",
    [["Alugamos um apartamento pequeno.", "أجرنا شقة صغيرة.", "2aggarna sha22a so8ayyara."], ["Quero alugar um carro. (homem)", "عايز أأجر عربية.", "3ayez a2aggar 3arabeyya."]]);
  v("construir", "ب ن ي", "بنى", "bana", { pres: ["بني", "bni"] }, ["باني", "bani", "banya", "que construiu"], "Da mesma raiz: *mabna* (prédio).",
    [["Meu avô construiu esta casa.", "جدي بنى البيت ده.", "geddi bana elbet da."], ["Vão construir um hospital novo.", "هيبنوا مستشفى جديد.", "hayebnu mostashfa gedid."]]);
  v("continuar, completar", "ك م ل", "كمل", "kammel", { pres: ["كمل", "kammel"], v: "" }, ["مكمل", "mekammel", "mekammela", "continuando"], "Seguir com o que já começou.",
    [["Continua, por favor. (a uma mulher)", "كملي من فضلك.", "kammeli men fadlek."], ["Vou continuar amanhã.", "هكمل بكرة.", "hakammel bokra."]]);
  v("parar de, largar (hábito)", "ب ط ل", "بطل", "battal", { pres: ["بطل", "battal"], v: "" }, ["مبطل", "mebattal", "mebattala", "que largou"], "Vem direto com o hábito ou com um verbo sem *b-*. Parar no lugar é *we2ef*.",
    [["Parei de fumar.", "بطلت تدخين.", "battalt tad5in."], ["Para de chorar! (a um homem)", "بطل عياط!", "battal 3eyat!"]]);

  G = "Pessoas e lazer";
  v("ver", "ش و ف", "شاف", "shaf", { p1: ["شف", "shof"], pres: ["شوف", "shuf"], v: "" }, ["شايف", "shayef", "shayfa", "vendo"], "Vendo agora: *shayef*. Serve também para filmes e para encontrar alguém.",
    [["Tu vais ver alguém lá? (a uma mulher)", "هتشوفي حد هناك؟", "hatshufi 7add henak?"], ["Vi um filme bom ontem.", "شفت فيلم كويس امبارح.", "shoft film kwayyes embare7."]]);
  v("assistir", "ف ر ج", "اتفرج", "etfarrag", { pres: ["تفرج", "tfarrag"] }, ["متفرج", "metfarrag", "metfarraga", "espectador"], "Sempre com *3ala* antes do que se assiste.",
    [["Tu vais assistir ao jogo? (a um homem)", "هتتفرج على الماتش؟", "hatetfarrag 3al match?"], ["Não assisto televisão.", "ما بتفرجش على التليفزيون.", "mabatfarragsh 3at telefizyon."]]);
  v("encontrar (alguém)", "ق ب ل", "قابل", "2abel", { tres: 1, pres: ["قابل", "2abel"], v: "" }, ["مقابل", "me2abel", "me2abla", "que encontrou"], "A pessoa vem direto. «A gente se encontra» é *net2abel*.",
    [["Vou encontrar meus amigos.", "هقابل أصحابي.", "ha2abel as7abi."], ["Encontrei o médico ontem.", "قابلت الدكتور امبارح.", "2abelt eddoktor embare7."]]);
  v("ajudar", "س ع د", "ساعد", "sa3ed", { tres: 1, pres: ["ساعد", "sa3ed"], v: "" }, ["مساعد", "mesa3ed", "mesa3da", "que ajudou"], "A pessoa vem direto. «Podes me ajudar?» (a um homem): *momken tesa3edni?*",
    [["Minha filha ajuda a mãe dela.", "بنتي بتساعد أمها.", "benti betsa3ed ommaha."], ["Ele não ajudou o irmão dele.", "هو ما ساعدش أخوه.", "howwa masa3edsh a5uh."]]);
  v("esperar", "ء ن ي", "استنى", "estanna", { pres: ["ستنى", "stanna"] }, ["مستني", "mestanni", "mestanneyya", "esperando"], "A pessoa ou a coisa vem direto. Esperando agora: *mestanni*.",
    [["Espera um pouco. (a um homem)", "استنى شوية.", "estanna shwayya."], ["Estou esperando o ônibus. (mulher)", "أنا مستنية الأوتوبيس.", "ana mestanneyya elotobis."]]);
  v("jogar, brincar", "ل ع ب", "لعب", "le3eb", { pres: ["لعب", "l3ab"] }, ["لاعب", "la3eb", "la3ba", "que jogou; jogador"], "O jogo vem direto: *al3ab kora* (jogar bola). Para instrumentos, *3azaf*.",
    [["Meus filhos jogam bola no sábado.", "أولادي بيلعبوا كورة يوم السبت.", "awladi beyel3abu kora yom essabt."], ["As crianças brincaram em casa.", "الأولاد لعبوا في البيت.", "elawlad le3bu fel bet."]]);
  v("tocar (instrumento)", "ع ز ف", "عزف", "3azaf", { pres: ["عزف", "3zef"] }, ["عازف", "3azef", "3azfa", "músico, que toca"], "O instrumento pode vir direto: *a3zef biano*.",
    [["Minha filha toca piano.", "بنتي بتعزف بيانو.", "benti bete3zef biano."], ["Não toco violão.", "ما بعزفش جيتار.", "maba3zefsh gitar."]]);
  v("cantar", "غ ن ي", "غنى", "8anna", { pres: ["غني", "8anni"], v: "" }, ["مغني", "me8anni", "me8anneyya", "que cantou"], "Da mesma raiz: *o8neya* (canção).",
    [["Ela canta bem.", "هي بتغني كويس.", "heyya bet8anni kwayyes."], ["Cantamos muito ontem.", "غنينا كتير امبارح.", "8anneina ketir embare7."]]);
  v("dançar", "ر ق ص", "رقص", "ra2as", { pres: ["رقص", "r2os"], v: "o" }, ["راقص", "ra2es", "ra2sa", "que dança (pouco usado)"], "Da mesma raiz: *ra2s* (dança).",
    [["Dançamos na festa de casamento.", "رقصنا في الفرح.", "ra2asna fel fara7."], ["Não sei dançar.", "ما بعرفش أرقص.", "maba3rafsh ar2os."]]);
  v("nadar", "ع و م", "عام", "3am", { p1: ["عم", "3om"], pres: ["عوم", "3um"], v: "" }, ["عايم", "3ayem", "3ayma", "nadando, boiando"], "Da mesma raiz: *3om* (natação).",
    [["Nado no mar todo dia.", "بعوم في البحر كل يوم.", "ba3um fel ba7r kol yom."], ["Nosso filho sabe nadar.", "ابننا بيعرف يعوم.", "ebnena beye3raf ye3um."]]);
  v("casar-se", "ج و ز", "اتجوز", "etgawwez", { pres: ["تجوز", "tgawwez"] }, ["متجوز", "metgawwez", "metgawweza", "casado"], "A pessoa vem direto: *etgawwez o5ti* (casou-se com minha irmã).",
    [["Casamos há dez anos.", "اتجوزنا من عشر سنين.", "etgawwezna men 3ashar senin."], ["Minha irmã não é casada.", "أختي مش متجوزة.", "o5ti mesh metgawweza."]]);
  v("rezar", "ص ل و", "صلى", "salla", { pres: ["صلي", "salli"], v: "" }, ["مصلي", "mesalli", "mesalleyya", "que já rezou"], "Da mesma raiz: *sala* (oração).",
    [["Meu avô reza na mesquita.", "جدي بيصلي في الجامع.", "geddi beysalli fel game3."], ["Vamos rezar ao meio-dia.", "هنصلي الضهر.", "hansalli eddohr."]]);
  v("ser, estar (passado e futuro)", "ك و ن", "كان", "kan", { p1: ["كن", "kon"], pres: ["كون", "kun"], v: "", semImp: 1 }, null, "Hoje não se diz o verbo: *ana ta3ban* (estou cansado). *Beykun* é só para costume. Com *3and-*, o passado faz «tinha»: *kan 3andi*.",
    [["Eu estava em casa ontem.", "كنت في البيت امبارح.", "kont fel bet embare7."], ["Ela vai estar aqui amanhã.", "هي هتكون هنا بكرة.", "heyya hatkun hena bokra."], ["O filme não foi bom.", "الفيلم ما كانش كويس.", "elfilm makansh kwayyes."]]);
  v("visitar", "ز و ر", "زار", "zar", { p1: ["زر", "zor"], pres: ["زور", "zur"], v: "" }, ["زاير", "zayer", "zayra", "que visitou (pouco usado)"], "Pessoa ou lugar, direto. Da mesma raiz: *zeyara* (visita).",
    [["Visito meus avós na sexta-feira.", "بزور جدي وجدتي يوم الجمعة.", "bazur geddi w geddeti yom eggom3a."], ["Visitamos as pirâmides.", "زرنا الهرم.", "zorna elharam."]]);
  v("conhecer (pela primeira vez)", "ع ر ف", "اتعرف", "et3arraf", { pres: ["تعرف", "t3arraf"] }, ["متعرف", "met3arraf", "met3arrafa", "que conheceu (pouco usado)"], "Ser apresentado a alguém. Pede *3ala*. Já conhecer é *3aref*.",
    [["Conheci a minha esposa no trabalho.", "اتعرفت على مراتي في الشغل.", "et3arraft 3ala merati fesh sho8l."], ["Quero conhecer gente nova. (mulher)", "عايزة أتعرف على ناس جديدة.", "3ayza at3arraf 3ala nas gedida."]]);
  v("encontrar-se", "ق ب ل", "اتقابل", "et2abel", { tres: 1, pres: ["تقابل", "t2abel"] }, null, "Uns com os outros, por isso quase sempre no plural. Encontrar alguém é *2abel*.",
    [["Onde nos encontramos?", "هنتقابل فين؟", "hanet2abel fein?"], ["Eles se encontraram no café.", "هم اتقابلوا في القهوة.", "homma et2ablu fel 2ahwa."]]);
  v("passear", "ف س ح", "اتفسح", "etfassa7", { pres: ["تفسح", "tfassa7"] }, ["متفسح", "metfassa7", "metfassa7a", "que passeou (pouco usado)"], "Sair por prazer. Da mesma raiz: *fos7a* (passeio).",
    [["Passeamos no centro ontem.", "اتفسحنا في وسط البلد امبارح.", "etfassa7na fi west elbalad embare7."], ["As crianças querem passear.", "الأولاد عايزين يتفسحوا.", "elawlad 3ayzin yetfassa7u."]]);
  v("fotografar", "ص و ر", "صور", "sawwar", { pres: ["صور", "sawwar"], v: "" }, ["مصور", "mesawwar", "mesawwara", "que fotografou"], "Da mesma raiz: *sura* (foto).",
    [["Podes tirar uma foto nossa? (a um homem)", "ممكن تصورنا؟", "momken tesawwarna?"], ["Fotografei o mercado.", "صورت السوق.", "sawwart essu2."]]);
  v("festejar", "ح ف ل", "احتفل", "e7tafal", { pres: ["حتفل", "7tefel"], s2: "7tefl" }, ["محتفل", "me7tefel", "me7tefla", "festejando (pouco usado)"], "O motivo da festa pede *be*. Da mesma raiz: *7afla* (festa).",
    [["Vamos festejar o aniversário da minha filha.", "هنحتفل بعيد ميلاد بنتي.", "hane7tefel be 3id milad benti."], ["Eles festejaram até as duas.", "احتفلوا لحد الساعة اتنين.", "e7tafalu le7add essa3a etnein."]]);
  v("abraçar", "ح ض ن", "حضن", "7adan", { pres: ["حضن", "7don"], v: "o" }, ["حاضن", "7aden", "7adna", "abraçando"], "A pessoa vem direto. Da mesma raiz: *7odn* (abraço).",
    [["Ela abraçou o filho.", "هي حضنت ابنها.", "heyya 7adanet ebnaha."], ["Abraça a tua avó. (a um homem)", "احضن جدتك.", "o7don geddetak."]]);
  v("beijar", "ب و س", "باس", "bas", { p1: ["بس", "bos"], pres: ["بوس", "bus"], v: "" }, ["بايس", "bayes", "baysa", "que beijou (pouco usado)"], "A pessoa vem direto. Da mesma raiz: *bosa* (beijo).",
    [["O menino beijou a mãe.", "الولد باس مامته.", "elwalad bas mamto."], ["Beijo os meus filhos antes de dormir.", "ببوس ولادي قبل النوم.", "babus weladi 2abl ennom."]]);
  v("brigar", "خ ن ق", "اتخانق", "et5ane2", { tres: 1, pres: ["تخانق", "t5ane2"] }, ["متخانق", "met5ane2", "met5an2a", "brigado"], "Com quem se briga pede *ma3a*.",
    [["Briguei com o meu irmão.", "اتخانقت مع أخويا.", "et5ane2t ma3a a5uya."], ["Eles brigam todo dia.", "بيتخانقوا كل يوم.", "beyet5an2u kol yom."]]);
  v("nascer", "و ل د", "اتولد", "etwalad", { pres: ["تولد", "tweled"], s2: "tweld", semImp: 1 }, ["مولود", "mawlud", "mawluda", "nascido"], "Para dizer onde ou quando nasceste, usa o passado ou *mawlud*.",
    [["Nasci no Brasil.", "اتولدت في البرازيل.", "etwaladt fel barazil."], ["Minha filha nasceu em março.", "بنتي اتولدت في مارس.", "benti etwaladet fi mares."]]);
  v("crescer, envelhecer", "ك ب ر", "كبر", "keber", { pres: ["كبر", "kbar"], semImp: 1 }, null, "Da mesma raiz: *kebir* (grande, velho).",
    [["Meu filho cresceu muito.", "ابني كبر أوي.", "ebni keber awi."], ["As crianças crescem rápido.", "الأولاد بيكبروا بسرعة.", "elawlad beyekbaru besor3a."]]);
  v("tornar-se, ficar", "ب ق ي", "بقى", "ba2a", { pres: ["بقى", "b2a"], semImp: 1 }, null, "Mudança de estado. No futuro, *hayeb2a* faz o papel de «vai ser». *Ba2a* solto na frase é só ênfase: *yalla ba2a!*",
    [["Minha irmã virou médica.", "أختي بقت دكتورة.", "o5ti ba2et doktora."], ["O tempo vai ficar frio.", "الجو هيبقى برد.", "eggaw hayeb2a bard."]]);
  v("morrer", "م و ت", "مات", "mat", { p1: ["مت", "mot"], pres: ["موت", "mut"], v: "", semImp: 1 }, ["ميت", "mayyet", "mayyeta", "morto"], "Em sentido figurado: *hamut men eddo7k* (vou morrer de rir).",
    [["O avô dele morreu no ano passado.", "جده مات السنة اللي فاتت.", "geddo mat essana elli fatet."], ["Adoro chocolate! (ao pé da letra, «morro por»)", "بموت في الشوكولاتة!", "bamut fesh shokolata!"]]);

  /* ---------- conjugação ---------- */
  var PESSOAS = [["eu", "أنا", "ana"], ["tu (homem)", "إنتَ", "enta"], ["tu (mulher)", "إنتي", "enti"], ["ele", "هو", "howwa"], ["ela", "هي", "heyya"], ["nós", "إحنا", "e7na"], ["vocês", "إنتو", "ento"], ["eles, elas", "هم", "homma"]];
  var TEMPOS = [["presente", "Presente"], ["passado", "Passado"], ["futuro", "Futuro"], ["lazem", "Ter que (lazem)"], ["momken", "Poder (momken)"], ["imperativo", "Imperativo"]];
  var QUEDA = /e((?:sh|[^aeiou]))$/;

  function semFim(s) { return s.replace(/[aiu]$/, ""); }
  function semFimAr(s) { return s.replace(/[ىيا]$/, ""); }
  function sh(s) { return /[^aeiou][^aeiou]$/.test(s.replace(/sh/g, "S")) ? "esh" : "sh"; }   // fehemt + esh, katab + sh
  function arSh(s) { return s.replace(/ى$/, "ا").replace(/وا$/, "و") + "ش"; }

  function partes(x) {
    var o = x.o, p = { v: o.v === undefined ? "e" : o.v, f3: x.fr, a3: x.ar, pa: o.pres[0], pf: o.pres[1] };
    if (o.p1) { p.a1 = o.p1[0]; p.f1 = o.p1[1]; }
    else if (/a$/.test(x.fr)) { p.a1 = semFimAr(x.ar) + "ي"; p.f1 = semFim(x.fr) + "ei"; }
    else if (/([^aeiou])\1$/.test(x.fr)) { p.a1 = x.ar + "ي"; p.f1 = x.fr + "ei"; }
    else { p.a1 = x.ar; p.f1 = x.fr; }
    p.af = x.ar; p.ff = x.fr;
    if (/a$/.test(x.fr)) { p.af = semFimAr(x.ar); p.ff = semFim(x.fr); }
    else if (/i$/.test(x.fr)) p.ff = semFim(x.fr) + "y";
    else if (o.tres || /^(?:sh|[^aeiou])e(?:sh|[^aeiou])e(?:sh|[^aeiou])$/.test(x.fr)) p.ff = x.fr.replace(QUEDA, "$1");
    var fraco = /[aiu]$/.test(p.pf);
    p.pf2 = o.s2 || (o.tres ? p.pf.replace(QUEDA, "$1") : fraco ? semFim(p.pf) : p.pf);
    p.pa2 = fraco ? semFimAr(p.pa) : p.pa;
    return p;
  }

  /* devolve { ar: texto, fr: [começo, radical, fim] } */
  function conjugar(x, tempo, i, neg) {
    var p = partes(x), o = x.o;
    if (tempo === "passado") {
      var fim = ["t", "t", "ti", "", "et", "na", "tu", "u"][i], fimAr = ["ت", "ت", "تي", "", "ت", "نا", "توا", "وا"][i];
      var k = i === 3 ? "3" : (i === 4 || i === 7) ? "f" : "1", f = p["f" + k], a = p["a" + k];
      if (o.irr && i === 3) { f = neg ? "ga" : "geh"; a = neg ? "جا" : "جه"; }
      if (o.irr && i === 4) { f = "ga"; fim = "t"; a = "ج"; }
      if (o.irr && i === 7) { f = neg ? "gu" : "gom"; a = neg ? "جو" : "جم"; fim = fimAr = ""; }
      if (!neg) return { ar: a + fimAr, fr: ["", f, fim] };
      // ma + fehem = mafhem; ma + etkallem = matkallem
      var b = f.replace(/^(sh|[^aeiou])e((?:sh|[^aeiou])[aeiou])/, "$1$2").replace(/^[ea]/, "");
      return { ar: "ما " + arSh(a + fimAr), fr: ["ma", b, fim + sh(f + fim)] };
    }
    var suf = i === 2 ? "i" : i >= 6 ? "u" : "", sufAr = i === 2 ? "ي" : i >= 6 ? "وا" : "";
    var rad = suf ? p.pf2 : p.pf, radAr = suf ? p.pa2 : p.pa;
    if (o.irr) { radAr = i === 0 ? "اجي" : suf ? "يج" : "يجي"; rad = suf ? "g" : "gi"; }
    var pess = ["", "t", "t", "y", "t", "n", "t", "y"][i], pessAr = ["", "ت", "ت", "ي", "ت", "ن", "ت", "ي"][i];
    var corpo = rad + suf, corpoAr = radAr + sufAr, vog = i === 0 ? "" : p.v;
    if (tempo === "imperativo") {
      if (neg) return { ar: "ما " + arSh("ت" + corpoAr), fr: ["mat" + p.v, rad, suf + sh(corpo)] };
      if (o.irr) return { ar: i === 1 ? "تعالى" : i === 2 ? "تعالي" : "تعالوا", fr: ["", "ta3al", suf || "a"] };
      if (o.imp) return { ar: o.imp[0] + sufAr, fr: ["", o.imp[1], suf] };
      return { ar: (p.v ? "ا" : "") + corpoAr, fr: [p.v, rad, suf] };
    }
    if (tempo === "lazem" || tempo === "momken") {
      var nu = i > 0 ? pessAr + corpoAr : /^ا/.test(corpoAr) ? "آ" + corpoAr.slice(1) : "أ" + corpoAr;
      return { ar: (neg ? "مش " : "") + (tempo === "lazem" ? "لازم " : "ممكن ") + nu, fr: [(neg ? "mesh " : "") + tempo + " " + (i === 0 ? "a" : pess + (p.v || "e")), rad, suf] };
    }
    if (tempo === "futuro") return { ar: (neg ? "مش " : "") + "ه" + pessAr + corpoAr, fr: [(neg ? "mesh " : "") + "ha" + pess + vog, rad, suf] };
    if (!neg) return { ar: "ب" + pessAr + corpoAr, fr: [i === 0 ? "ba" : "be" + pess + vog, rad, suf] };
    return { ar: "ما " + arSh("ب" + pessAr + corpoAr), fr: ["ma" + (i === 0 ? "ba" : (vog ? "b" : "be") + pess + vog), rad, suf + sh(corpo)] };
  }

  function participio(x, neg) {
    if (!x.part) return null;
    var a = x.part[0], m = x.part[1], f = x.part[2], n = neg ? "مش " : "", nf = neg ? "mesh " : "";
    return [["homem", n + a, nf + m], ["mulher", n + a + "ة", nf + f], ["plural", n + a + "ين", nf + f.slice(0, -1) + "in"]];
  }

  var api = { verbos: L, pessoas: PESSOAS, tempos: TEMPOS, conjugar: conjugar, participio: participio };
  if (typeof module !== "undefined") module.exports = api; else raiz.Verbos = api;
})(this);
