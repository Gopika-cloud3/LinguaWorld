import type { LanguageCode, LocalizedEntry, LocalizedText } from "@/lib/types";

export interface GrammarExample {
  sentence: Record<LanguageCode, LocalizedEntry>;
  meaning: LocalizedText;
}

export interface GrammarTopicEntry {
  id: string;
  title: LocalizedText;
  explanation: LocalizedText;
  examples: GrammarExample[];
}

export const GRAMMAR_TOPICS: GrammarTopicEntry[] = [
  {
    id: "polite-requests",
    title: {
      en: "Polite Requests & Ordering",
      fr: "Demandes polies et commandes",
      es: "Peticiones corteses y pedidos",
      ta: "மரியாதையான வேண்டுகோளும் ஆர்டரும்",
      hi: "विनम्र अनुरोध और ऑर्डर करना",
      ja: "丁寧な依頼と注文の表現",
    },
    explanation: {
      en: "Soften requests with polite modal phrases ('I would like...', 'Je voudrais...', 'Quisiera...') and courtesy markers ('please', 'தயவுசெய்து', 'कृपया', 'ください').",
      fr: "Adoucissez vos demandes avec « Je voudrais... » ou « Pourrais-je... » suivis de « s'il vous plaît ».",
      es: "Suavice sus peticiones con « Quisiera... » o « ¿Podría...? » acompañados de « por favor ».",
      ta: "'தயவுசெய்து' என்ற சொல்லையும் '-ங்கள்' என்ற மரியாதை விகுதியையும் சேர்த்துப் பேசுவது பணிவைக் காட்டும்.",
      hi: "'कृपया' और आदरसूचक क्रिया ('दीजिए', 'दिखाइए') के प्रयोग से अनुरोध विनम्र बनता है।",
      ja: "名詞＋「をください」や動詞＋「ていただけますか」を使うと、丁寧で自然な依頼になります。",
    },
    examples: [
      {
        sentence: {
          en: { text: "I would like a cup of coffee, please." },
          fr: { text: "Je voudrais une tasse de café, s'il vous plaît." },
          es: { text: "Quisiera una taza de café, por favor." },
          ta: { text: "தயவுசெய்து ஒரு கோப்பை காபி கொடுங்கள்.", transliteration: "Tayavuceytu oru kōppai kāpi koṭuṅkaḷ." },
          hi: { text: "कृपया मुझे एक कप कॉफ़ी दीजिए।", transliteration: "Kṛpayā mujhe ek kap kŏfī dījie." },
          ja: { text: "コーヒーを一杯ください。", transliteration: "Kōhī o ippai kudasai." },
        },
        meaning: {
          en: "Polite request for a drink",
          fr: "Demande polie d'une boisson",
          es: "Petición cortés de una bebida",
          ta: "பானம் கேட்கும் மரியாதை வாக்கியம்",
          hi: "पेय माँगने का विनम्र वाक्य",
          ja: "飲み物を丁寧に注文する表現",
        },
      },
    ],
  },
  {
    id: "greetings-register",
    title: {
      en: "Time-of-Day & Welcoming Greetings",
      fr: "Salutations selon le moment de la journée",
      es: "Saludos según la hora del día",
      ta: "நேரம் சார்ந்த வாழ்த்துக்களும் வரவேற்பும்",
      hi: "समय के अनुसार अभिवादन और स्वागत",
      ja: "時間帯に応じた挨拶とお迎え",
    },
    explanation: {
      en: "Greetings shift by time of day and social setting—morning in a classroom, evening in a restaurant, or warm hospitality at home.",
      fr: "Les salutations changent selon le moment (« Bonjour » le matin, « Bonsoir » le soir) et le contexte.",
      es: "Los saludos cambian según la hora (« Buenos días », « Buenas noches ») y el lugar.",
      ta: "காலை வணக்கம், மாலை வணக்கம், வரவேற்கிறோம் என நேரமும் இடமும் பொறுத்து வாழ்த்துக்கள் மாறுபடும்.",
      hi: "सुप्रभात, शुभ संध्या और स्वागत है जैसे अभिवादन समय और स्थान के अनुसार बदलते हैं।",
      ja: "「おはようございます」「こんばんは」「ようこそ」のように、時間帯と場面で挨拶が変わります。",
    },
    examples: [
      {
        sentence: {
          en: { text: "Good evening and welcome!" },
          fr: { text: "Bonsoir et bienvenue !" },
          es: { text: "¡Buenas noches y bienvenido!" },
          ta: { text: "மாலை வணக்கம், நல்வரவு!", transliteration: "Mālai vaṇakkam, nalvaravu!" },
          hi: { text: "शुभ संध्या, आपका स्वागत है!", transliteration: "Śubh sandhyā, āpkā svāgat hai!" },
          ja: { text: "こんばんは、いらっしゃいませ！", transliteration: "Konbanwa, irasshaimase!" },
        },
        meaning: {
          en: "Evening welcome greeting",
          fr: "Accueil du soir",
          es: "Saludo de bienvenida nocturno",
          ta: "மாலை நேர வரவேற்பு",
          hi: "शाम का स्वागत अभिवादन",
          ja: "夜の歓迎の挨拶",
        },
      },
    ],
  },
  {
    id: "descriptive-adjectives",
    title: {
      en: "Describing Objects with Adjectives",
      fr: "Décrire des objets avec des adjectifs",
      es: "Describir objetos con adjetivos",
      ta: "பொருட்களைப் பண்புச்சொற்களால் விவரித்தல்",
      hi: "विशेषणों से वस्तुओं का वर्णन",
      ja: "形容詞で物を描写する",
    },
    explanation: {
      en: "Adjectives add sensory detail (fresh, warm, quiet, comfortable). Notice word order: English, Tamil, Hindi, and Japanese usually place adjectives before nouns, while French and Spanish often place them after.",
      fr: "En français, beaucoup d'adjectifs descriptifs se placent après le nom (« un café frais », « un fauteuil confortable »).",
      es: "En español, los adjetivos descriptivos suelen ir después del sustantivo (« un sillón cómodo »).",
      ta: "தமிழில் 'சூடான', 'வசதியான' போன்ற பண்புச்சொற்கள் பெயர்ச்சொல்லுக்கு முன் வரும்.",
      hi: "हिंदी में 'ताज़ा', 'गरम', 'शांत' जैसे विशेषण सामान्यतः संज्ञा से पहले आते हैं।",
      ja: "日本語では「温かい」「新鮮な」「静かな」などの形容詞が名詞の前に置かれます。",
    },
    examples: [
      {
        sentence: {
          en: { text: "This croissant is fresh and warm." },
          fr: { text: "Ce croissant est frais et chaud." },
          es: { text: "Este cruasán está fresco y caliente." },
          ta: { text: "இந்த குரோசண்ட் சூடாகவும் புதிதாகவும் உள்ளது.", transliteration: "Inta kurōsaṇṭ cūṭākavum putitākavum uḷḷatu." },
          hi: { text: "यह क्रॉसाँ ताज़ा और गरम है।", transliteration: "Yah krōsā̃ tāzā aur garam hai." },
          ja: { text: "このクロワッサンは焼きたてで温かいです。", transliteration: "Kono kurowassan wa yakitate de atatakai desu." },
        },
        meaning: {
          en: "Describing food with sensory adjectives",
          fr: "Décrire un aliment avec des adjectifs sensoriels",
          es: "Describir un alimento con adjetivos sensoriales",
          ta: "உணவின் தன்மையை விவரித்தல்",
          hi: "भोजन की विशेषता बताना",
          ja: "食べ物の状態を形容詞で伝える",
        },
      },
    ],
  },
];
