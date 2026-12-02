import type { MultilingualKnowledgeTopic } from "@/lib/types";

export const KNOWLEDGE_TOPICS: Record<string, MultilingualKnowledgeTopic> = {
  "coffee-culture": {
    id: "coffee-culture",
    category: "Culture",
    title: {
      en: "Café Culture & Hospitality",
      fr: "La culture du café et l'hospitalité",
      es: "La cultura del café y la hospitalidad",
      ta: "கஃபே கலாச்சாரம் மற்றும் விருந்தோம்பல்",
      hi: "कैफ़े संस्कृति और आतिथ्य",
      ja: "カフェ文化とおもてなし",
    },
    description: {
      en: "Cafés around the world serve as social gathering places where conversation, etiquette, and regional drinks come together.",
      fr: "Les cafés du monde entier sont des lieux de rencontre où se mêlent conversation, politesse et boissons régionales.",
      es: "Las cafeterías de todo el mundo son lugares de encuentro social donde se unen la conversación, la cortesía y las bebidas regionales.",
      ta: "உலகெங்கிலும் உள்ள கஃபேக்கள் உரையாடல், மரியாதை மற்றும் வட்டார பானங்கள் இணையும் சமூக சந்திப்பு இடங்களாக விளங்குகின்றன.",
      hi: "दुनिया भर के कैफ़े ऐसे सामाजिक मिलन स्थल हैं जहाँ बातचीत, शिष्टाचार और क्षेत्रीय पेय एक साथ आते हैं।",
      ja: "世界中のカフェは、会話やマナー、地域の飲み物がひとつに集まる交流の場となっています。",
    },
    relatedTopicIds: ["polite-requests", "food-traditions"],
  },
  "polite-requests": {
    id: "polite-requests",
    category: "Grammar",
    title: {
      en: "Making Polite Requests",
      fr: "Formuler des demandes polies",
      es: "Hacer peticiones corteses",
      ta: "மரியாதையான வேண்டுகோள்கள்",
      hi: "विनम्र अनुरोध करना",
      ja: "丁寧なお願いの表現",
    },
    description: {
      en: "In daily life, polite phrasing ('I would like...', 'Je voudrais...', 'Quisiera...', 'தயவுசெய்து') softens requests and shows respect.",
      fr: "Au quotidien, les formules de politesse (« Je voudrais... », « s'il vous plaît ») adoucissent la demande et montrent du respect.",
      es: "En la vida diaria, las expresiones de cortesía (« Quisiera... », « por favor ») suavizan la petición y muestran respeto.",
      ta: "அன்றாட வாழ்வில் 'தயவுசெய்து', 'கொடுங்கள்' போன்ற மரியாதையான சொற்றொடர்கள் வேண்டுகோள்களை இனிமையாக்கி மரியாதையைக் காட்டுகின்றன.",
      hi: "दैनिक जीवन में 'कृपया' और 'दीजिए' जैसे विनम्र शब्द अनुरोध को सौम्य बनाते हैं और सम्मान दर्शाते हैं।",
      ja: "日常会話では「〜をください」や「〜していただけますか」のような丁寧な表現が相手への敬意を示します。",
    },
    relatedTopicIds: ["coffee-culture"],
  },
  "food-traditions": {
    id: "food-traditions",
    category: "History & Culture",
    title: {
      en: "Pastries & Trade Routes",
      fr: "Pâtisseries et routes commerciales",
      es: "Pastelería y rutas comerciales",
      ta: "பேக்கரி உணவுகளும் வணிகப் பாதைகளும்",
      hi: "बेकरी व्यंजन और व्यापार मार्ग",
      ja: "焼き菓子と交易路の歴史",
    },
    description: {
      en: "Everyday bakery and market items carry centuries of culinary exchange across continents.",
      fr: "Les produits quotidiens de boulangerie et de marché témoignent de siècles d'échanges culinaires.",
      es: "Los productos cotidianos de panadería y mercado reflejan siglos de intercambio culinario.",
      ta: "அன்றாட பேக்கரி மற்றும் சந்தைப் பொருட்கள் கண்டங்கள் கடந்த பல நூற்றாண்டு உணவுப் பரிமாற்றத்தைக் கொண்டுள்ளன.",
      hi: "दैनिक बेकरी और बाज़ार की वस्तुओं में महाद्वीपों के बीच सदियों के पाक-कला आदान-प्रदान का इतिहास झलकता है।",
      ja: "身近なパンや市場の食材には、大陸を越えた何世紀もの食文化の交流が息づいています。",
    },
    relatedTopicIds: ["coffee-culture", "spices-geography"],
  },
  "home-hospitality": {
    id: "home-hospitality",
    category: "Daily Life",
    title: {
      en: "Welcoming Guests at Home",
      fr: "Accueillir des invités à la maison",
      es: "Recibir invitados en casa",
      ta: "வீட்டில் விருந்தினர்களை வரவேற்பது",
      hi: "घर पर मेहमानों का स्वागत",
      ja: "家庭での温かいおもてなし",
    },
    description: {
      en: "Offering tea and a comfortable seat is one of the most universal gestures of warmth across cultures.",
      fr: "Offrir du thé et un siège confortable est l'un des gestes d'accueil les plus universels.",
      es: "Ofrecer té y un asiento cómodo es uno de los gestos de bienvenida más universales.",
      ta: "தேநீரும் வசதியான இருக்கையும் வழங்குவது அனைத்துப் பண்பாடுகளிலும் உள்ள அன்பான வரவேற்பு முறையாகும்.",
      hi: "चाय और आरामदायक बैठने की जगह देना सभी संस्कृतियों में आतिथ्य का सबसे स्वाभाविक तरीका है।",
      ja: "お茶を淹れて座りやすい席を勧めることは、文化を越えた普遍的な歓迎のしるしです。",
    },
    relatedTopicIds: ["coffee-culture"],
  },
  "world-geography": {
    id: "world-geography",
    category: "Geography",
    title: {
      en: "Languages & Writing Systems of the World",
      fr: "Langues et systèmes d'écriture du monde",
      es: "Idiomas y sistemas de escritura del mundo",
      ta: "உலக மொழிகளும் எழுத்து முறைகளும்",
      hi: "विश्व की भाषाएँ और लिपियाँ",
      ja: "世界の言語と文字体系",
    },
    description: {
      en: "Human languages use diverse scripts—alphabets, abugidas, abjads, syllabaries, featural scripts, and logograms—shaped by history.",
      fr: "Les langues humaines utilisent divers systèmes d'écriture façonnés par l'histoire.",
      es: "Las lenguas humanas utilizan diversos sistemas de escritura moldeados por la historia.",
      ta: "மனித மொழிகள் வரலாற்றால் வடிவமைக்கப்பட்ட அகரவரிசை, அபுகிடா, அப்ஜாத், படவெழுத்து போன்ற பல்வேறு எழுத்து முறைகளைப் பயன்படுத்துகின்றன.",
      hi: "मानव भाषाएँ इतिहास से बनी विविध लिपियों—वर्णमाला, आबुगीदा, अबजद और चित्राक्षर—का उपयोग करती हैं।",
      ja: "世界の言語は、歴史の中で育まれた表音文字・アブギダ・アブジャド・表語文字など多様な文字体系を持っています。",
    },
    relatedTopicIds: ["history-of-books"],
  },
  "spices-geography": {
    id: "spices-geography",
    category: "Geography & Trade",
    title: {
      en: "Markets & the Spice Trade",
      fr: "Les marchés et le commerce des épices",
      es: "Los mercados y el comercio de especias",
      ta: "சந்தைகளும் நறுமணப் பொருள் வணிகமும்",
      hi: "बाज़ार और मसाला व्यापार",
      ja: "市場と香辛料貿易の歴史",
    },
    description: {
      en: "Cardamom, cinnamon, and pepper connected distant coastlines and enriched local vocabularies worldwide.",
      fr: "La cardamome, la cannelle et le poivre ont relié des rivages lointains et enrichi les vocabulaires.",
      es: "El cardamomo, la canela y la pimienta conectaron costas lejanas y enriquecieron los vocabularios.",
      ta: "ஏலக்காய், இலவங்கப்பட்டை, மிளகு ஆகியவை தொலைதூரக் கடற்கரைகளை இணைத்து உலக மொழிகளின் சொற்களஞ்சியத்தை வளப்படுத்தின.",
      hi: "इलायची, दालचीनी और काली मिर्च ने दूर-दराज़ के तटों को जोड़ा और दुनिया भर की शब्दावली को समृद्ध किया।",
      ja: "カルダモンやシナモン、胡椒は遠い海辺を結びつけ、各地の言語の語彙も豊かにしました。",
    },
    relatedTopicIds: ["food-traditions"],
  },
  "history-of-books": {
    id: "history-of-books",
    category: "Literature & History",
    title: {
      en: "Libraries & Preserving Knowledge",
      fr: "Les bibliothèques et la préservation du savoir",
      es: "Las bibliotecas y la preservación del saber",
      ta: "நூலகங்களும் அறிவைப் பாதுகாத்தலும்",
      hi: "पुस्तकालय और ज्ञान का संरक्षण",
      ja: "図書館と知識の継承",
    },
    description: {
      en: "From clay tablets and palm-leaf manuscripts to modern libraries, written words preserve human discovery across generations.",
      fr: "Des tablettes d'argile aux bibliothèques modernes, l'écrit préserve les découvertes humaines.",
      es: "Desde tablillas de arcilla hasta bibliotecas modernas, la palabra escrita preserva el saber humano.",
      ta: "களிமண் பலகைகள், ஓலைச்சுவடிகள் முதல் நவீன நூலகங்கள் வரை எழுத்துக்கள் தலைமுறைகளாக மனித அறிவைப் பாதுகாக்கின்றன.",
      hi: "मिट्टी की पट्टिकाओं और ताड़पत्रों से लेकर आधुनिक पुस्तकालयों तक, लिखित शब्द पीढ़ियों तक ज्ञान को संजोते हैं।",
      ja: "粘土板や貝葉写本から現代の図書館まで、書き記された言葉は世代を超えて人類の発見を伝えます。",
    },
    relatedTopicIds: ["world-geography"],
  },
};

export function getKnowledgeTopicById(
  id: string
): MultilingualKnowledgeTopic | undefined {
  return KNOWLEDGE_TOPICS[id];
}
