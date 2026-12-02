import type { ScriptedDialogueNode } from "@/lib/types";

export const DIALOGUE_NODES: Record<string, ScriptedDialogueNode> = {
  // === CAFÉ (Maya, Barista) ===
  "cafe-start": {
    id: "cafe-start",
    characterId: "maya",
    animation: "wave",
    lines: {
      en: { text: "Welcome to the LinguaWorld Café! What would you like today?" },
      fr: { text: "Bienvenue au Café LinguaWorld ! Que souhaitez-vous aujourd'hui ?" },
      es: { text: "¡Bienvenido al Café LinguaWorld! ¿Qué le gustaría hoy?" },
      de: { text: "Willkommen im LinguaWorld Café! Was möchten Sie heute?" },
      it: { text: "Benvenuto al LinguaWorld Café! Cosa desidera oggi?" },
      pt: { text: "Bem-vindo ao Café LinguaWorld! O que gostaria hoje?" },
      ta: {
        text: "லிங்குவாவேர்ல்ட் கஃபேவுக்கு வரவேற்கிறோம்! இன்று உங்களுக்கு என்ன வேண்டும்?",
        transliteration: "Liṅkuvāvērlṭ kaphēvukku varavēṟkiṟōm! Iṉṟu uṅkaḷukku eṉṉa vēṇṭum?",
      },
      hi: {
        text: "लिंगुआवर्ल्ड कैफ़े में आपका स्वागत है! आज आप क्या लेना चाहेंगे?",
        transliteration: "Liṅguāvarlḍ kaife mẽ āpkā svāgat hai! Āj āp kyā lenā cāheṅge?",
      },
      ja: {
        text: "リングアワールド・カフェへようこそ！今日は何になさいますか？",
        transliteration: "Ringuawārudo kafe e yōkoso! Kyō wa nani ni nasaimasu ka?",
      },
      zh: {
        text: "欢迎来到LinguaWorld咖啡馆！今天想点些什么？",
        transliteration: "Huānyíng láidào LinguaWorld kāfēiguǎn! Jīntiān xiǎng diǎn xiē shénme?",
      },
    },
    grammarNote: {
      en: "Notice how polite greetings combine a welcome phrase with an open offer.",
      fr: "Remarquez comment l'accueil poli associe une bienvenue à une question ouverte.",
      es: "Observe cómo el saludo cortés combina una bienvenida con una pregunta abierta.",
      ta: "மரியாதையான வரவேற்பில் 'வரவேற்கிறோம்' என்பதோடு 'என்ன வேண்டும்?' என்ற கேள்வியும் இணைகிறது.",
      hi: "ध्यान दें कि विनम्र अभिवादन में स्वागत के साथ एक खुला प्रश्न जोड़ा जाता है।",
      ja: "丁寧な挨拶では「ようこそ」の言葉と相手への親切な問いかけを組み合わせます。",
    },
    options: [
      {
        id: "opt-coffee",
        nextNodeId: "cafe-coffee",
        text: {
          en: "I would like a cup of coffee, please.",
          fr: "Je voudrais une tasse de café, s'il vous plaît.",
          es: "Quisiera una taza de café, por favor.",
          de: "Ich hätte gern eine Tasse Kaffee, bitte.",
          it: "Vorrei una tazza di caffè, per favore.",
          pt: "Eu gostaria de uma xícara de café, por favor.",
          ta: "தயவுசெய்து ஒரு கோப்பை காபி கொடுங்கள்.",
          hi: "कृपया मुझे एक कप कॉफ़ी दीजिए।",
          ja: "コーヒーを一杯ください。",
          zh: "请给我一杯咖啡。",
        },
      },
      {
        id: "opt-pastry",
        nextNodeId: "cafe-pastry",
        text: {
          en: "Could I also have a croissant?",
          fr: "Pourrais-je aussi avoir un croissant ?",
          es: "¿Podría tomar también un cruasán?",
          de: "Könnte ich auch ein Croissant haben?",
          it: "Potrei avere anche un cornetto?",
          pt: "Poderia me dar também um croissant?",
          ta: "ஒரு குரோசண்ட் கிடைக்குமா?",
          hi: "क्या मुझे एक क्रॉसाँ भी मिल सकता है?",
          ja: "クロワッサンもいただけますか？",
          zh: "可以再来一个牛角面包吗？",
        },
      },
      {
        id: "opt-menu",
        nextNodeId: "cafe-menu",
        text: {
          en: "May I see the menu first?",
          fr: "Puis-je d'abord voir la carte ?",
          es: "¿Puedo ver el menú primero?",
          de: "Darf ich zuerst die Speisekarte sehen?",
          it: "Posso vedere prima il menu?",
          pt: "Posso ver o cardápio primeiro?",
          ta: "முதலில் பட்டியலைப் பார்க்கலாமா?",
          hi: "क्या मैं पहले मेनू देख सकता हूँ?",
          ja: "まずメニューを見せていただけますか？",
          zh: "我可以先看一下菜单吗？",
        },
      },
    ],
  },
  "cafe-coffee": {
    id: "cafe-coffee",
    characterId: "maya",
    animation: "talk",
    lines: {
      en: { text: "Certainly! One fresh coffee coming right up. Try clicking the cup on the counter to explore its vocabulary." },
      fr: { text: "Bien sûr ! Un café frais tout de suite. Cliquez sur la tasse sur le comptoir pour explorer son vocabulaire." },
      es: { text: "¡Por supuesto! Un café recién hecho enseguida. Haga clic en la taza para explorar su vocabulario." },
      ta: {
        text: "நிச்சயமாக! சூடான காபி இதோ வருகிறது. மேசையில் உள்ள கோப்பையைத் தொட்டுப் பாருங்கள்.",
        transliteration: "Niccayamāka! Cūṭāṉa kāpi itō varukiṟatu. Mēcaiyil uḷḷa kōppaiyai toṭṭup pāruṅkaḷ.",
      },
      hi: {
        text: "ज़रूर! एक ताज़ा कॉफ़ी अभी लाती हूँ। शब्दावली देखने के लिए काउंटर पर रखे कप पर क्लिक करें।",
        transliteration: "Zarūr! Ek tāzā kŏfī abhī lātī hū̃. Śabdāvalī dekhne ke lie kāuṇṭar par rakhe kap par klik karẽ.",
      },
      ja: {
        text: "かしこまりました！淹れたてのコーヒーをどうぞ。カウンターのカップをクリックして単語を見てみましょう。",
        transliteration: "Kashikomarimashita! Iretate no kōhī o dōzo.",
      },
    },
    options: [
      {
        id: "opt-thanks",
        nextNodeId: "cafe-end",
        text: {
          en: "Thank you very much!",
          fr: "Merci beaucoup !",
          es: "¡Muchas gracias!",
          ta: "மிக்க நன்றி!",
          hi: "बहुत-बहुत धन्यवाद!",
          ja: "ありがとうございます！",
        },
      },
      {
        id: "opt-more",
        nextNodeId: "cafe-start",
        text: {
          en: "Ask about something else",
          fr: "Demander autre chose",
          es: "Preguntar por otra cosa",
          ta: "வேறொன்று கேட்க",
          hi: "कुछ और पूछें",
          ja: "ほかのことを聞く",
        },
      },
    ],
  },
  "cafe-pastry": {
    id: "cafe-pastry",
    characterId: "maya",
    animation: "nod",
    lines: {
      en: { text: "Of course! Our croissants were baked this morning. You can inspect the croissant on the table too." },
      fr: { text: "Bien sûr ! Nos croissants ont été cuits ce matin. Vous pouvez aussi observer le croissant sur la table." },
      es: { text: "¡Claro! Nuestros cruasanes se hornearon esta mañana. También puede explorar el cruasán en la mesa." },
      ta: {
        text: "கண்டிப்பாக! இன்று காலை சுட்ட குரோசண்ட் இது. மேசையில் உள்ள குரோசண்டையும் தொட்டுப் பார்க்கலாம்.",
        transliteration: "Kaṇṭippāka! Iṉṟu kālai cuṭṭa kurōsaṇṭ itu.",
      },
      hi: {
        text: "बिल्कुल! हमारे क्रॉसाँ आज सुबह ही बेक किए गए हैं। आप मेज़ पर रखे क्रॉसाँ पर भी क्लिक कर सकते हैं।",
        transliteration: "Bilkul! Hamāre krōsā̃ āj subah hī bek kie gae haĩ.",
      },
      ja: {
        text: "もちろんです！今朝焼き上げたばかりのクロワッサンですよ。テーブルのクロワッサンもクリックしてみてください。",
        transliteration: "Mochiron desu! Kesa yakiageta bakari no kurowassan desu yo.",
      },
    },
    options: [
      {
        id: "opt-back-cafe",
        nextNodeId: "cafe-start",
        text: {
          en: "Back to order options",
          fr: "Retour aux choix",
          es: "Volver a las opciones",
          ta: "மீண்டும் ஆர்டர் பட்டியலுக்கு",
          hi: "वापस ऑर्डर विकल्पों पर",
          ja: "注文の選択肢に戻る",
        },
      },
    ],
  },
  "cafe-menu": {
    id: "cafe-menu",
    characterId: "maya",
    animation: "talk",
    lines: {
      en: { text: "Here is our menu board! Click any object in the café to learn its name, pronunciation, and cultural story." },
      fr: { text: "Voici notre carte ! Cliquez sur n'importe quel objet du café pour apprendre son nom et son histoire." },
      es: { text: "¡Aquí tiene el menú! Haga clic en cualquier objeto del café para aprender su nombre y su historia." },
      ta: {
        text: "இதோ எங்கள் உணவுப் பட்டியல்! கஃபேயில் உள்ள எந்தப் பொருளையும் தொட்டு அதன் பெயரையும் பண்பாட்டையும் அறியுங்கள்.",
        transliteration: "Itō eṅkaḷ uṇavup paṭṭiyal!",
      },
      hi: {
        text: "यह रहा हमारा मेनू बोर्ड! कैफ़े की किसी भी वस्तु पर क्लिक करके उसका नाम, उच्चारण और कहानी जानें।",
        transliteration: "Yah rahā hamārā menū borḍ!",
      },
      ja: {
        text: "こちらがメニュー表です！カフェの中の物をクリックして、名前や発音、文化を学んでみましょう。",
        transliteration: "Kochira ga menyū-hyō desu!",
      },
    },
    options: [
      {
        id: "opt-order-now",
        nextNodeId: "cafe-coffee",
        text: {
          en: "I'm ready to order coffee.",
          fr: "Je suis prêt à commander un café.",
          es: "Estoy listo para pedir un café.",
          ta: "நான் காபி ஆர்டர் செய்யத் தயார்.",
          hi: "मैं कॉफ़ी ऑर्डर करने के लिए तैयार हूँ।",
          ja: "コーヒーを注文します。",
        },
      },
    ],
  },
  "cafe-end": {
    id: "cafe-end",
    characterId: "maya",
    animation: "wave",
    lines: {
      en: { text: "Enjoy your stay! Feel free to explore the café or return to the world map anytime." },
      fr: { text: "Bon séjour ! N'hésitez pas à explorer le café ou à revenir sur la carte du monde." },
      es: { text: "¡Disfrute su estancia! Explore el café o regrese al mapa cuando quiera." },
      ta: {
        text: "நல்ல நேரம் செலவிடுங்கள்! கஃபேயைச் சுற்றிப் பார்க்கலாம் அல்லது உலக வரைபடத்திற்குத் திரும்பலாம்.",
        transliteration: "Nalla nēram celaviṭuṅkaḷ!",
      },
      hi: {
        text: "अपना समय आनंद से बिताएँ! आप कभी भी कैफ़े देख सकते हैं या विश्व मानचित्र पर लौट सकते हैं।",
        transliteration: "Apnā samay ānand se bitāẽ!",
      },
      ja: {
        text: "ごゆっくりどうぞ！いつでもカフェを探検したり、世界地図に戻ったりできます。",
        transliteration: "Goyukkuri dōzo!",
      },
    },
    options: [
      {
        id: "opt-restart-cafe",
        nextNodeId: "cafe-start",
        text: {
          en: "Start conversation again",
          fr: "Recommencer la conversation",
          es: "Reiniciar la conversación",
          ta: "உரையாடலை மீண்டும் தொடங்கு",
          hi: "बातचीत फिर से शुरू करें",
          ja: "会話を最初からやり直す",
        },
      },
    ],
  },

  // === HOME (Arjun) ===
  "home-start": {
    id: "home-start",
    characterId: "arjun",
    animation: "wave",
    lines: {
      en: { text: "Welcome home! Please make yourself comfortable. Would you like some tea?" },
      fr: { text: "Bienvenue à la maison ! Installez-vous confortablement. Voulez-vous du thé ?" },
      es: { text: "¡Bienvenido a casa! Ponte cómodo. ¿Quieres un poco de té?" },
      ta: {
        text: "வீட்டிற்கு வரவேற்கிறோம்! வசதியாக அமருங்கள். தேநீர் வேண்டுமா?",
        transliteration: "Vīṭṭiṟku varavēṟkiṟōm! Vacatiyāka amaruṅkaḷ. Tēnīr vēṇṭumā?",
      },
      hi: {
        text: "घर में आपका स्वागत है! आराम से बैठिए। क्या आप चाय लेंगे?",
        transliteration: "Ghar mẽ āpkā svāgat hai! Ārām se baiṭhie. Kyā āp cāy leṅge?",
      },
      ja: {
        text: "ようこそ！どうぞくつろいでください。お茶はいかがですか？",
        transliteration: "Yōkoso! Dōzo kutsuroide kudasai. Ocha wa ikaga desu ka?",
      },
    },
    grammarNote: {
      en: "Hospitality phrases often use gentle imperatives ('make yourself comfortable') and polite offers.",
      fr: "Les phrases d'accueil utilisent souvent des invitations douces et des offres polies.",
      es: "Las frases de hospitalidad suelen usar invitaciones amables y ofrecimientos corteses.",
      ta: "விருந்தோம்பலில் 'அமருங்கள்' போன்ற மரியாதை ஏவல் வினைகள் பயன்படுகின்றன.",
      hi: "आतिथ्य वाक्यों में 'बैठिए' जैसे आदरसूचक रूप और विनम्र प्रस्ताव आते हैं।",
      ja: "おもてなしの表現では「どうぞ〜してください」や「〜はいかがですか」がよく使われます。",
    },
    options: [
      {
        id: "opt-home-tea",
        nextNodeId: "home-tea",
        text: {
          en: "Yes, thank you! That sounds lovely.",
          fr: "Oui, merci ! Volontiers.",
          es: "¡Sí, gracias! Qué amable.",
          ta: "ஆம், நன்றி! மிகவும் மகிழ்ச்சி.",
          hi: "हाँ, धन्यवाद! यह बहुत अच्छा रहेगा।",
          ja: "はい、ありがとうございます！ぜひお願いします。",
        },
      },
    ],
  },
  "home-tea": {
    id: "home-tea",
    characterId: "arjun",
    animation: "nod",
    lines: {
      en: { text: "Click the teapot or the armchair to learn everyday home vocabulary." },
      fr: { text: "Cliquez sur la théière ou le fauteuil pour apprendre le vocabulaire de la maison." },
      es: { text: "Haga clic en la tetera o el sillón para aprender vocabulario del hogar." },
      ta: {
        text: "அன்றாட வீட்டுச் சொற்களைக் கற்க தேநீர் குவளை அல்லது சாய்வு நாற்காலியைத் தொடுங்கள்.",
        transliteration: "Aṉṟāṭa vīṭṭuc coṟkaḷaik kaṟka tēnīr kuvaḷaiyai toṭuṅkaḷ.",
      },
      hi: {
        text: "घर से जुड़े रोज़मर्रा के शब्द सीखने के लिए चायदानी या आरामकुर्सी पर क्लिक करें।",
        transliteration: "Ghar se juṛe rozmarrā ke śabd sīkhne ke lie cāydānī par klik karẽ.",
      },
      ja: {
        text: "急須や肘掛け椅子をクリックして、日常の家の単語を学んでみましょう。",
        transliteration: "Kyūsu ya hijikake-isu o kurikku shite tango o manabimashō.",
      },
    },
    options: [
      {
        id: "opt-home-restart",
        nextNodeId: "home-start",
        text: {
          en: "Start again",
          fr: "Recommencer",
          es: "Reiniciar",
          ta: "மீண்டும் தொடங்கு",
          hi: "फिर से शुरू करें",
          ja: "最初からやり直す",
        },
      },
    ],
  },

  // === SCHOOL (Prof. Elena) ===
  "school-start": {
    id: "school-start",
    characterId: "prof-elena",
    animation: "wave",
    lines: {
      en: { text: "Good morning! Today we are exploring languages and geography. What catches your eye?" },
      fr: { text: "Bonjour ! Aujourd'hui, nous explorons les langues et la géographie." },
      es: { text: "¡Buenos días! Hoy exploramos los idiomas y la geografía." },
      ta: {
        text: "காலை வணக்கம்! இன்று நாம் மொழிகளையும் புவியியலையும் ஆராய்கிறோம்.",
        transliteration: "Kālai vaṇakkam! Iṉṟu nām moḻikaḷaiyum puviyiyalaiyum ārāykiṟōm.",
      },
      hi: {
        text: "सुप्रभात! आज हम भाषाओं और भूगोल की खोज कर रहे हैं। आपको क्या देखना है?",
        transliteration: "Suprabhāt! Āj ham bhāṣāō̃ aur bhūgol kī khoj kar rahe haĩ.",
      },
      ja: {
        text: "おはようございます！今日は世界の言語と地理を探検します。気になるものはありますか？",
        transliteration: "Ohayō gozaimasu! Kyō wa sekai no gengo to chiri o tanken shimasu.",
      },
    },
    grammarNote: {
      en: "Classroom greetings set a welcoming tone for shared curiosity and questions.",
      fr: "Les salutations en classe créent un climat propice à la curiosité.",
      es: "Los saludos en el aula crean un ambiente acogedor para la curiosidad.",
      ta: "வகுப்பறை வாழ்த்துக்கள் கற்றலுக்கான ஆர்வத்தைத் தூண்டுகின்றன.",
      hi: "कक्षा में अभिवादन सीखने और प्रश्न पूछने का सकारात्मक माहौल बनाता है।",
      ja: "教室での挨拶は、学びへの好奇心や質問しやすい雰囲気を作ります。",
    },
    options: [
      {
        id: "opt-school-globe",
        nextNodeId: "school-globe",
        text: {
          en: "Tell me about the globe and world scripts.",
          fr: "Parlez-moi du globe et des écritures du monde.",
          es: "Cuénteme sobre el globo y las escrituras del mundo.",
          ta: "உலக உருண்டை மற்றும் உலக எழுத்துக்களைப் பற்றிச் சொல்லுங்கள்.",
          hi: "मुझे ग्लोब और विश्व की लिपियों के बारे में बताइए।",
          ja: "地球儀と世界の文字について教えてください。",
        },
      },
    ],
  },
  "school-globe": {
    id: "school-globe",
    characterId: "prof-elena",
    animation: "talk",
    lines: {
      en: { text: "Click the globe or the chalkboard in the classroom to inspect vocabulary and world writing systems." },
      fr: { text: "Cliquez sur le globe ou le tableau noir pour explorer le vocabulaire." },
      es: { text: "Haga clic en el globo o la pizarra para explorar el vocabulario." },
      ta: {
        text: "சொற்களையும் உலக எழுத்து முறைகளையும் பார்க்க உலக உருண்டை அல்லது கரும்பலகையைத் தொடுங்கள்.",
        transliteration: "Ulaka uruṇṭai allatu karumpalakaiyai toṭuṅkaḷ.",
      },
      hi: {
        text: "शब्दावली और विश्व की लेखन प्रणालियाँ देखने के लिए ग्लोब या श्यामपट्ट पर क्लिक करें।",
        transliteration: "Glob yā śyāmpaṭṭ par klik karẽ.",
      },
      ja: {
        text: "教室の地球儀や黒板をクリックして、単語や世界の文字体系を見てみましょう。",
        transliteration: "Chikyūgi ya kokuban o kurikku shite mimashō.",
      },
    },
    options: [
      {
        id: "opt-school-restart",
        nextNodeId: "school-start",
        text: {
          en: "Ask another question",
          fr: "Poser une autre question",
          es: "Hacer otra pregunta",
          ta: "மற்றொரு கேள்வி கேட்க",
          hi: "एक और प्रश्न पूछें",
          ja: "別の質問をする",
        },
      },
    ],
  },

  // === MARKET (Mateo) ===
  "market-start": {
    id: "market-start",
    characterId: "mateo",
    animation: "wave",
    lines: {
      en: { text: "Fresh fruit and aromatic spices! Come take a look at the market stalls." },
      fr: { text: "Fruits frais et épices parfumées ! Venez voir les étals du marché." },
      es: { text: "¡Fruta fresca y especias aromáticas! Ven a ver los puestos del mercado." },
      ta: {
        text: "புதிய பழங்களும் நறுமண மசாலாக்களும்! சந்தைக் கடைகளைப் பார்க்க வாருங்கள்.",
        transliteration: "Putiya paḻaṅkaḷum naṟumaṇa macālākkalum! Cantaik kaṭaikaḷaip pārkka vāruṅkaḷ.",
      },
      hi: {
        text: "ताज़े फल और सुगंधित मसाले! आइए, बाज़ार की दुकानें देखिए।",
        transliteration: "Tāze phal aur sugandhit masāle! Āie, bāzār kī dukānẽ dekhie.",
      },
      ja: {
        text: "新鮮な果物と香り豊かなスパイスですよ！市場の屋台を見ていってください。",
        transliteration: "Shinsen na kudamono to kaori yutaka na supaisu desu yo!",
      },
    },
    grammarNote: {
      en: "Market expressions highlight sensory adjectives like 'fresh' and 'aromatic'.",
      fr: "Les expressions du marché mettent en valeur les adjectifs sensoriels.",
      es: "Las expresiones del mercado destacan adjetivos sensoriales como « fresco ».",
      ta: "சந்தை உரையாடலில் 'புதிய', 'நறுமண' போன்ற பண்புச்சொற்கள் அதிகம் வரும்.",
      hi: "बाज़ार की बातचीत में 'ताज़ा' और 'सुगंधित' जैसे विशेषण प्रमुख होते हैं।",
      ja: "市場の会話では「新鮮な」「香り豊かな」など五感を表す形容詞がよく使われます。",
    },
    options: [
      {
        id: "opt-market-spices",
        nextNodeId: "market-spices",
        text: {
          en: "What spices do you have today?",
          fr: "Quelles épices avez-vous aujourd'hui ?",
          es: "¿Qué especias tienes hoy?",
          ta: "இன்று என்னென்ன மசாலாக்கள் உள்ளன?",
          hi: "आज आपके पास कौन-से मसाले हैं?",
          ja: "今日はどんなスパイスがありますか？",
        },
      },
    ],
  },
  "market-spices": {
    id: "market-spices",
    characterId: "mateo",
    animation: "talk",
    lines: {
      en: { text: "Click the spice basket or fruit stall to learn market words and trade history." },
      fr: { text: "Cliquez sur le panier d'épices ou l'étal de fruits pour apprendre les mots du marché." },
      es: { text: "Haga clic en la cesta de especias o el puesto de frutas para aprender palabras del mercado." },
      ta: {
        text: "சந்தைச் சொற்களையும் வணிக வரலாற்றையும் அறிய மசாலா கூடை அல்லது பழக்கடையைத் தொடுங்கள்.",
        transliteration: "Macālā kūṭai allatu paḻakkaṭaiyai toṭuṅkaḷ.",
      },
      hi: {
        text: "बाज़ार के शब्द और व्यापार का इतिहास जानने के लिए मसालों की टोकरी या फल की दुकान पर क्लिक करें।",
        transliteration: "Masālō̃ kī ṭokrī yā phal kī dukān par klik karẽ.",
      },
      ja: {
        text: "スパイスのかごや果物屋台をクリックして、市場の単語と交易の歴史を学びましょう。",
        transliteration: "Supaisu no kago ya kudamono yatai o kurikku shite mimashō.",
      },
    },
    options: [
      {
        id: "opt-market-restart",
        nextNodeId: "market-start",
        text: {
          en: "Back to start",
          fr: "Retour au début",
          es: "Volver al inicio",
          ta: "தொடக்கத்திற்குத் திரும்பு",
          hi: "शुरुआत पर लौटें",
          ja: "最初に戻る",
        },
      },
    ],
  },

  // === LIBRARY (Hana) ===
  "library-start": {
    id: "library-start",
    characterId: "hana",
    animation: "nod",
    lines: {
      en: { text: "Welcome to the library. It is peaceful here—feel free to explore the books and reading desk." },
      fr: { text: "Bienvenue à la bibliothèque. C'est calme ici : explorez les livres et le bureau." },
      es: { text: "Bienvenido a la biblioteca. Aquí hay paz; explora los libros y el escritorio." },
      ta: {
        text: "நூலகத்திற்கு வரவேற்கிறோம். இங்கே அமைதியாக உள்ளது—புத்தகங்களையும் மேசையையும் பாருங்கள்.",
        transliteration: "Nūlakattiṟku varavēṟkiṟōm. Iṅkē amaitiyāka uḷḷatu.",
      },
      hi: {
        text: "पुस्तकालय में आपका स्वागत है। यहाँ शांति है—किताबें और पढ़ने की मेज़ आराम से देखें।",
        transliteration: "Pustakālay mẽ āpkā svāgat hai! Yahā̃ śānti hai.",
      },
      ja: {
        text: "図書館へようこそ。ここは静かですので、本や読書机をゆっくりご覧ください。",
        transliteration: "Toshokan e yōkoso. Koko wa shizuka desu no de, yukkuri goran kudasai.",
      },
    },
    grammarNote: {
      en: "Libraries use calm, inviting expressions that encourage quiet exploration.",
      fr: "À la bibliothèque, on emploie des formules calmes et accueillantes.",
      es: "En la biblioteca se usan expresiones tranquilas que invitan a explorar.",
      ta: "நூலகத்தில் அமைதியான, வரவேற்கும் சொற்றொடர்கள் பயன்படுத்தப்படுகின்றன.",
      hi: "पुस्तकालय में शांत और स्वागत करने वाले वाक्यों का प्रयोग होता है।",
      ja: "図書館では落ち着いた丁寧な表現で来館者を案内します。",
    },
    options: [
      {
        id: "opt-library-books",
        nextNodeId: "library-books",
        text: {
          en: "What can I discover here?",
          fr: "Que puis-je découvrir ici ?",
          es: "¿Qué puedo descubrir aquí?",
          ta: "இங்கே நான் என்ன தெரிந்துகொள்ளலாம்?",
          hi: "मैं यहाँ क्या जान सकता हूँ?",
          ja: "ここでは何を見つけることができますか？",
        },
      },
    ],
  },
  "library-books": {
    id: "library-books",
    characterId: "hana",
    animation: "talk",
    lines: {
      en: { text: "Click the book or reading lamp to read about literature, vocabulary, and the history of writing." },
      fr: { text: "Cliquez sur le livre ou la lampe pour découvrir la littérature et l'histoire de l'écriture." },
      es: { text: "Haga clic en el libro o la lámpara para descubrir la literatura y la historia de la escritura." },
      ta: {
        text: "இலக்கியம், சொற்கள் மற்றும் எழுத்து வரலாற்றைப் படிக்க புத்தகம் அல்லது விளக்கைத் தொடுங்கள்.",
        transliteration: "Puttakam allatu viḷakkait toṭuṅkaḷ.",
      },
      hi: {
        text: "साहित्य, शब्दावली और लेखन के इतिहास के बारे में पढ़ने के लिए किताब या लैंप पर क्लिक करें।",
        transliteration: "Kitāb yā laimp par klik karẽ.",
      },
      ja: {
        text: "本や読書灯をクリックして、文学や語彙、文字の歴史について読んでみましょう。",
        transliteration: "Hon ya dokushotō o kurikku shite yonde mimashō.",
      },
    },
    options: [
      {
        id: "opt-library-restart",
        nextNodeId: "library-start",
        text: {
          en: "Start again",
          fr: "Recommencer",
          es: "Reiniciar",
          ta: "மீண்டும் தொடங்கு",
          hi: "फिर से शुरू करें",
          ja: "最初からやり直す",
        },
      },
    ],
  },

  // === RESTAURANT (Camille, Server) ===
  "restaurant-start": {
    id: "restaurant-start",
    characterId: "camille",
    animation: "wave",
    lines: {
      en: { text: "Good evening and welcome! Have you had a chance to look at today's menu?" },
      fr: { text: "Bonsoir et bienvenue ! Avez-vous eu le temps de regarder la carte du jour ?" },
      es: { text: "¡Buenas noches y bienvenido! ¿Ha tenido oportunidad de ver el menú de hoy?" },
      ta: {
        text: "மாலை வணக்கம், நல்வரவு! இன்றைய உணவுப் பட்டியலைப் பார்த்தீர்களா?",
        transliteration: "Mālai vaṇakkam, nalvaravu! Iṉṟaiya uṇavup paṭṭiyalaip pārttīrkaḷā?",
      },
      hi: {
        text: "शुभ संध्या, आपका स्वागत है! क्या आपने आज का मेनू देखा?",
        transliteration: "Śubh sandhyā, āpkā svāgat hai! Kyā āpne āj kā menū dekhā?",
      },
      ja: {
        text: "こんばんは、いらっしゃいませ！本日のメニューはご覧になりましたか？",
        transliteration: "Konbanwa, irasshaimase! Honjitsu no menyū wa goran ni narimashita ka?",
      },
    },
    grammarNote: {
      en: "Evening dining greetings often pair a time-of-day greeting with a polite question.",
      fr: "Au restaurant le soir, on associe « Bonsoir » à une question courtoise.",
      es: "En el restaurante por la noche se combina « Buenas noches » con una pregunta cortés.",
      ta: "மாலை நேர உணவக வரவேற்பில் 'மாலை வணக்கம்' என்பதோடு மரியாதைக் கேள்வி சேர்க்கப்படுகிறது.",
      hi: "शाम के भोजन पर 'शुभ संध्या' के साथ विनम्र प्रश्न पूछने की परंपरा है।",
      ja: "夜のレストランでは「こんばんは」「いらっしゃいませ」に続けて丁寧に尋ねます。",
    },
    options: [
      {
        id: "opt-rest-recommend",
        nextNodeId: "restaurant-order",
        text: {
          en: "What dish do you recommend today?",
          fr: "Quel plat recommandez-vous aujourd'hui ?",
          es: "¿Qué plato recomienda hoy?",
          ta: "இன்று எந்த உணவைப் பரிந்துரைக்கிறீர்கள்?",
          hi: "आज आप कौन-सा व्यंजन सुझाते हैं?",
          ja: "今日のおすすめの料理は何ですか？",
        },
      },
      {
        id: "opt-rest-bill",
        nextNodeId: "restaurant-bill",
        text: {
          en: "May we have the bill, please?",
          fr: "L'addition, s'il vous plaît.",
          es: "La cuenta, por favor.",
          ta: "தயவுசெய்து கட்டணச் சீட்டு கொடுங்கள்.",
          hi: "कृपया बिल दे दीजिए।",
          ja: "お会計をお願いします。",
        },
      },
    ],
  },
  "restaurant-order": {
    id: "restaurant-order",
    characterId: "camille",
    animation: "talk",
    lines: {
      en: { text: "Our chef's seasonal vegetable soup is wonderful tonight! Click the dinner plate or candle to explore dining words." },
      fr: { text: "La soupe de légumes de saison du chef est délicieuse ce soir ! Cliquez sur l'assiette ou la bougie pour explorer le vocabulaire." },
      es: { text: "¡La sopa de verduras de temporada del chef está deliciosa esta noche! Haga clic en el plato o la vela para explorar palabras." },
      ta: {
        text: "இன்றிரவு எங்கள் சமையல்காரரின் பருவகால காய்கறி சூப் மிகவும் சுவையாக உள்ளது! தட்டு அல்லது மெழுகுவர்த்தியைத் தொட்டுப் பாருங்கள்.",
        transliteration: "Iṉṟiravu kāykaṟi cūp mikavum cuvaiyāka uḷḷatu!",
      },
      hi: {
        text: "आज रात हमारे शेफ़ का मौसमी सब्ज़ी सूप बहुत स्वादिष्ट है! शब्द सीखने के लिए थाली या मोमबत्ती पर क्लिक करें।",
        transliteration: "Āj rāt hamāre śef kā mausamī sabzī sūp bahut svādiṣṭ hai!",
      },
      ja: {
        text: "今夜はシェフ特製の季節の野菜スープがおすすめです！お皿やキャンドルをクリックして単語を見てみましょう。",
        transliteration: "Kon'ya wa shefu tokusei no kisetsu no yasai sūpu ga osusume desu!",
      },
    },
    options: [
      {
        id: "opt-rest-thanks",
        nextNodeId: "restaurant-bill",
        text: {
          en: "That sounds delicious—we'll order that!",
          fr: "Ça a l'air délicieux, nous allons prendre ça !",
          es: "¡Suena delicioso, pediremos eso!",
          ta: "மிகவும் நன்றாக உள்ளது—அதையே ஆர்டர் செய்கிறோம்!",
          hi: "यह स्वादिष्ट लगता है—हम यही ऑर्डर करेंगे!",
          ja: "おいしそうですね！それにします。",
        },
      },
    ],
  },
  "restaurant-bill": {
    id: "restaurant-bill",
    characterId: "camille",
    animation: "nod",
    lines: {
      en: { text: "Right away! Thank you for dining with us tonight." },
      fr: { text: "Tout de suite ! Merci d'avoir dîné avec nous ce soir." },
      es: { text: "¡Enseguida! Gracias por cenar con nosotros esta noche." },
      ta: {
        text: "இதோ உடனே! இன்று எங்களுடன் உணவருந்தியதற்கு மிக்க நன்றி.",
        transliteration: "Itō uṭaṉē! Uṇavaruntiyataṟku mikka naṉṟi.",
      },
      hi: {
        text: "अभी लाती हूँ! आज हमारे साथ भोजन करने के लिए धन्यवाद।",
        transliteration: "Abhī lātī hū̃! Bhojan karne ke lie dhanyavād.",
      },
      ja: {
        text: "かしこまりました！今夜はご来店いただきありがとうございました。",
        transliteration: "Kashikomarimashita! Goraiten itadaki arigatō gozaimashita.",
      },
    },
    options: [
      {
        id: "opt-rest-restart",
        nextNodeId: "restaurant-start",
        text: {
          en: "Start conversation again",
          fr: "Recommencer la conversation",
          es: "Reiniciar la conversación",
          de: "Gespräch neu starten",
          it: "Ricomincia la conversazione",
          pt: "Recomeçar a conversa",
          ta: "உரையாடலை மீண்டும் தொடங்கு",
          hi: "बातचीत फिर से शुरू करें",
          ja: "会話を最初からやり直す",
          zh: "重新开始对话",
        },
      },
    ],
  },

  // === AIRPORT (Nadia, Gate Agent) ===
  "airport-start": {
    id: "airport-start",
    characterId: "nadia",
    animation: "wave",
    lines: {
      en: { text: "Welcome to the international terminal! How can I help you with your flight today?" },
      fr: { text: "Bienvenue au terminal international ! Comment puis-je vous aider pour votre vol ?" },
      es: { text: "¡Bienvenido a la terminal internacional! ¿Cómo puedo ayudarle con su vuelo hoy?" },
      de: { text: "Willkommen am internationalen Terminal! Wie kann ich Ihnen heute bei Ihrem Flug helfen?" },
      it: { text: "Benvenuto al terminal internazionale! Come posso aiutarla con il suo volo oggi?" },
      pt: { text: "Bem-vindo ao terminal internacional! Como posso ajudar com o seu voo hoje?" },
      ta: {
        text: "பன்னாட்டு விமான முனையத்திற்கு வரவேற்கிறோம்! உங்கள் பயணத்திற்கு நான் எவ்வாறு உதவலாம்?",
        transliteration: "Paṉṉāṭṭu vimāṉa muṉaiyattiṟku varavēṟkiṟōm!",
      },
      hi: {
        text: "अंतर्राष्ट्रीय टर्मिनल में आपका स्वागत है! आज मैं आपकी उड़ान में कैसे मदद कर सकती हूँ?",
        transliteration: "Antarrāṣṭrīy ṭarminal mẽ āpkā svāgat hai!",
      },
      ja: {
        text: "国際線ターミナルへようこそ！本日のご搭乗について何かお手伝いしましょうか？",
        transliteration: "Kokusaisen tāminaru e yōkoso! Nanika otetsudai shimashō ka?",
      },
      zh: {
        text: "欢迎来到国际航站楼！今天您的航班有什么需要帮助的吗？",
        transliteration: "Huānyíng láidào guójì hángzhànlóu!",
      },
    },
    grammarNote: {
      en: "Polite service questions ('How can I help you?') open clear, reassuring travel conversations.",
      fr: "Les formules d'accueil (« Comment puis-je vous aider ? ») rassurent les voyageurs.",
      es: "Las preguntas de cortesía (« ¿Cómo puedo ayudarle? ») abren conversaciones claras.",
      de: "Höfliche Servicefragen („Wie kann ich Ihnen helfen?“) sorgen für klare Reisekommunikation.",
      it: "Le domande cortesi («Come posso aiutarla?») facilitano la comunicazione in viaggio.",
      pt: "Perguntas gentis («Como posso ajudar?») tornam o atendimento ao viajante claro.",
      ta: "பயண உதவியில் 'நான் எவ்வாறு உதவலாம்?' என்ற மரியாதைக் கேள்வி நம்பிக்கையைத் தரும்.",
      hi: "यात्रा सहायता में 'मैं आपकी कैसे मदद कर सकती हूँ?' एक विनम्र और स्पष्ट शुरुआत है।",
      ja: "空港の案内では「何かお手伝いしましょうか」のような丁寧な申し出がよく使われます。",
      zh: "机场服务常用“有什么可以帮您的吗？”开启清晰友好的交流。",
    },
    options: [
      {
        id: "opt-airport-gate",
        nextNodeId: "airport-gate",
        text: {
          en: "Where is my boarding gate?",
          fr: "Où se trouve ma porte d'embarquement ?",
          es: "¿Dónde está mi puerta de embarque?",
          de: "Wo ist mein Flugsteig?",
          it: "Dov'è il mio gate d'imbarco?",
          pt: "Onde fica o meu portão de embarque?",
          ta: "எனது விமான வாயில் எங்கே உள்ளது?",
          hi: "मेरा बोर्डिंग गेट कहाँ है?",
          ja: "搭乗口はどこですか？",
          zh: "请问我的登机口在哪里？",
        },
      },
      {
        id: "opt-airport-luggage",
        nextNodeId: "airport-luggage",
        text: {
          en: "Where can I check my suitcase?",
          fr: "Où puis-je enregistrer ma valise ?",
          es: "¿Dónde puedo facturar mi maleta?",
          de: "Wo kann ich meinen Koffer aufgeben?",
          it: "Dove posso imbarcare la mia valigia?",
          pt: "Onde posso despachar minha mala?",
          ta: "எனது பயணப் பெட்டியை எங்கே ஒப்படைக்கலாம்?",
          hi: "मैं अपना सूटकेस कहाँ जमा कर सकता हूँ?",
          ja: "スーツケースはどこで預けられますか？",
          zh: "请问在哪里托运行李箱？",
        },
      },
    ],
  },
  "airport-gate": {
    id: "airport-gate",
    characterId: "nadia",
    animation: "talk",
    lines: {
      en: { text: "Please check your boarding pass and the departure board above—Gate B12 is straight ahead." },
      fr: { text: "Vérifiez votre carte d'embarquement et le tableau des départs : la porte B12 est tout droit." },
      es: { text: "Revise su tarjeta de embarque y el panel de salidas: la puerta B12 está todo recto." },
      de: { text: "Bitte schauen Sie auf Ihre Bordkarte und die Abflugtafel: Gate B12 liegt geradeaus." },
      it: { text: "Controlli la carta d'imbarco e il tabellone: il gate B12 è dritto davanti a lei." },
      pt: { text: "Confira seu cartão de embarque e o painel: o portão B12 fica logo em frente." },
      ta: {
        text: "உங்கள் அனுமதிச் சீட்டையும் புறப்பாடு பலகையையும் பாருங்கள்—வாயில் B12 நேரே உள்ளது.",
        transliteration: "Vāyil B12 nērē uḷḷatu.",
      },
      hi: {
        text: "कृपया अपना बोर्डिंग पास और प्रस्थान बोर्ड देखें—गेट B12 सीधे आगे है।",
        transliteration: "Geṭ B12 sīdhe āge hai.",
      },
      ja: {
        text: "搭乗券と上の出発案内板をご確認ください。B12番搭乗口はまっすぐ進んだところです。",
        transliteration: "B12-ban tōjōguchi wa massugu susunda tokoro desu.",
      },
      zh: {
        text: "请查看您的登机牌和上方的出发信息牌——B12登机口就在前方直走。",
        transliteration: "Qǐng chákàn nín de dēngjīpái hé chūfā xìnxīpái.",
      },
    },
    options: [
      {
        id: "opt-airport-restart",
        nextNodeId: "airport-start",
        text: {
          en: "Ask another question",
          fr: "Poser une autre question",
          es: "Hacer otra pregunta",
          de: "Noch eine Frage stellen",
          it: "Fai un'altra domanda",
          pt: "Fazer outra pergunta",
          ta: "மற்றொரு கேள்வி கேட்க",
          hi: "एक और प्रश्न पूछें",
          ja: "別の質問をする",
          zh: "再问一个问题",
        },
      },
    ],
  },
  "airport-luggage": {
    id: "airport-luggage",
    characterId: "nadia",
    animation: "nod",
    lines: {
      en: { text: "You can drop off your suitcase at Counter 4 right beside the departure board. Have a safe flight!" },
      fr: { text: "Vous pouvez déposer votre valise au comptoir 4, juste à côté du tableau des départs. Bon vol !" },
      es: { text: "Puede dejar su maleta en el mostrador 4, junto al panel de salidas. ¡Buen vuelo!" },
      de: { text: "Sie können Ihren Koffer an Schalter 4 neben der Abflugtafel abgeben. Guten Flug!" },
      it: { text: "Può consegnare la valigia al banco 4 accanto al tabellone. Buon volo!" },
      pt: { text: "Você pode despachar sua mala no balcão 4 ao lado do painel. Boa viagem!" },
      ta: {
        text: "புறப்பாடு பலகையின் அருகே உள்ள கவுண்டர் 4-இல் உங்கள் பெட்டியைக் கொடுக்கலாம். இனிய பயணம்!",
        transliteration: "Iṉiya payaṇam!",
      },
      hi: {
        text: "आप प्रस्थान बोर्ड के पास काउंटर 4 पर अपना सूटकेस जमा कर सकते हैं। शुभ यात्रा!",
        transliteration: "Āp kāuṇṭar 4 par apnā sūṭkes jamā kar sakte haĩ. Śubh yātrā!",
      },
      ja: {
        text: "出発案内板のすぐ横にある4番カウンターでスーツケースをお預けいただけます。良い空の旅を！",
        transliteration: "4-ban kauntā de sūtsukēsu o oazuke itadakemasu.",
      },
      zh: {
        text: "您可以在出发信息牌旁边的4号柜台托运行李箱。祝您旅途愉快！",
        transliteration: "Nín kěyǐ zài 4 hào guìtái tuōyùn xínglǐxiāng. Zhù nín lǚtú yúkuài!",
      },
    },
    options: [
      {
        id: "opt-airport-restart-2",
        nextNodeId: "airport-start",
        text: {
          en: "Back to start",
          fr: "Retour au début",
          es: "Volver al inicio",
          de: "Zurück zum Anfang",
          it: "Torna all'inizio",
          pt: "Voltar ao início",
          ta: "தொடக்கத்திற்குத் திரும்பு",
          hi: "शुरुआत पर लौटें",
          ja: "最初に戻る",
          zh: "返回开始",
        },
      },
    ],
  },
};

export function getDialogueNode(id: string): ScriptedDialogueNode | undefined {
  return DIALOGUE_NODES[id];
}
