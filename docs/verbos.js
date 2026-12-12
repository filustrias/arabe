/* Os 100 verbos da página Everyday_Verbs e o motor que os conjuga.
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
    [["Quero descansar um pouco. (mulher)", "عايزة أرتاح شوية.", "3ayza arta7 shwayya."], ["Descanse hoje. (a um homem)", "ارتاح النهارده.", "erta7 ennaharda."]]);
  v("abrir", "ف ت ح", "فتح", "fata7", { pres: ["فتح", "fta7"] }, ["فاتح", "fate7", "fat7a", "aberto, que abriu"], "Da mesma raiz: *mofta7* (chave) e *maftu7* (aberto).",
    [["Abre a porta, por favor. (a uma mulher)", "افتحي الباب من فضلك.", "efta7i elbab men fadlek."], ["A farmácia abre às nove.", "الصيدلية بتفتح الساعة تسعة.", "essaydaleyya betefta7 essa3a tes3a."]]);
  v("fechar", "ق ف ل", "قفل", "2afal", { pres: ["قفل", "2fel"] }, ["قافل", "2afel", "2afla", "fechado, que fechou"], "Porta, loja, celular. «Fechado» também é *ma2ful*.",
    [["Fecha a janela. (a um homem)", "اقفل الشباك.", "e2fel eshshebbak."], ["A loja fechou cedo.", "المحل قفل بدري.", "elma7all 2afal badri."]]);
  v("ligar (aparelho)", "ش غ ل", "شغّل", "sha88al", { pres: ["شغّل", "sha88al"], v: "" }, ["مشغّل", "mesha88al", "mesha88ala", "que ligou, com algo ligado"], "Fazer funcionar: luz, música, computador. Mesma raiz de *sho8l* (trabalho).",
    [["Liga o computador. (a um homem)", "شغّل الكمبيوتر.", "sha88al elkombyuter."], ["Não liguei o ar-condicionado.", "ما شغّلتش التكييف.", "masha88altesh ettakyif."]]);
  v("usar", "خ د م", "استخدم", "esta5dem", { pres: ["ستخدم", "sta5dem"] }, ["مستخدم", "mesta5dem", "mesta5dema", "que usa (pouco usado)"], "Usar um objeto, um programa, uma palavra. Para roupa, usa *lebes*.",
    [["Uso o celular o dia todo.", "بستخدم الموبايل طول اليوم.", "basta5dem elmobayl tul elyom."], ["Posso usar o teu computador? (a um homem)", "ممكن أستخدم الكمبيوتر بتاعك؟", "momken asta5dem elkombyuter beta3ak?"]]);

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
