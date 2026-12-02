import type { LanguageCode, LocalizedEntry, LocalizedText } from "@/lib/types";

export interface ReadingPassage {
  locationId: string;
  title: LocalizedText;
  paragraphs: Record<LanguageCode, LocalizedEntry>;
  reflectionPrompt: LocalizedText;
}

export const READING_PASSAGES: Record<string, ReadingPassage> = {
  cafe: {
    locationId: "cafe",
    title: {
      en: "Morning at the Corner Café",
      fr: "Un matin au café du coin",
      es: "Una mañana en el café de la esquina",
      ta: "மூலைக் கஃபேயில் ஒரு காலைப் பொழுது",
      hi: "नुक्कड़ के कैफ़े में एक सुबह",
      ja: "街角のカフェの朝",
    },
    paragraphs: {
      en: { text: "Every morning, neighbors gather at the corner café. Maya greets each guest with a warm smile, prepares a fresh cup of coffee, and places warm croissants beside the menu board." },
      fr: { text: "Chaque matin, les voisins se retrouvent au café du coin. Maya accueille chaque client avec un sourire chaleureux, prépare une tasse de café frais et dispose des croissants chauds près de la carte." },
      es: { text: "Cada mañana, los vecinos se reúnen en el café de la esquina. Maya saluda a cada cliente con una sonrisa cálida, prepara una taza de café fresco y coloca cruasanes calientes junto al menú." },
      ta: {
        text: "ஒவ்வொரு காலையும் அண்டை வீட்டார் மூலைக் கஃபேயில் கூடுகிறார்கள். மாயா அனைவரையும் புன்னகையுடன் வரவேற்று, சூடான காபி தயாரித்து, பட்டியலின் அருகே குரோசண்ட்களை வைக்கிறார்.",
        transliteration: "Ovvoru kālaiyum aṇṭai vīṭṭār mūlaik kaphēyil kūṭukiṟārkaḷ.",
      },
      hi: {
        text: "हर सुबह पड़ोसी नुक्कड़ के कैफ़े में मिलते हैं। माया हर मेहमान का मुस्कान के साथ स्वागत करती हैं, ताज़ा कॉफ़ी बनाती हैं और मेनू बोर्ड के पास गरम क्रॉसाँ रखती हैं।",
        transliteration: "Har subah paṛosī nukkaṛ ke kaife mẽ milte haĩ.",
      },
      ja: {
        text: "毎朝、近所の人たちが街角のカフェに集まります。マヤは温かい笑顔で客を迎え、淹れたてのコーヒーを用意し、メニュー表のそばに焼きたてのクロワッサンを並べます。",
        transliteration: "Maiasa, kinjo no hitotachi ga machikado no kafe ni atsumarimasu.",
      },
    },
    reflectionPrompt: {
      en: "Notice how people greet each other and order politely in daily café life.",
      fr: "Observez comment les gens se saluent et commandent poliment au café.",
      es: "Observe cómo las personas se saludan y piden con cortesía en el café.",
      ta: "கஃபேயில் மக்கள் எவ்வாறு மரியாதையாக வாழ்த்தி ஆர்டர் செய்கிறார்கள் என்பதைக் கவனியுங்கள்.",
      hi: "ध्यान दें कि कैफ़े में लोग किस तरह विनम्रता से अभिवादन और ऑर्डर करते हैं।",
      ja: "カフェでの丁寧な挨拶や注文の仕方に注目してみましょう。",
    },
  },
  home: {
    locationId: "home",
    title: {
      en: "A Quiet Afternoon at Home",
      fr: "Un après-midi paisible à la maison",
      es: "Una tarde tranquila en casa",
      ta: "வீட்டில் ஒரு அமைதியான மாலைப் பொழுது",
      hi: "घर पर एक शांत दोपहर",
      ja: "家での穏やかな午後",
    },
    paragraphs: {
      en: { text: "When guests arrive at Arjun's home, a warm teapot is always ready on the table. Sitting in the soft armchair, friends share stories and enjoy a peaceful afternoon." },
      fr: { text: "Lorsque des invités arrivent chez Arjun, une théière chaude est toujours prête sur la table. Installés dans le fauteuil confortable, les amis partagent des histoires." },
      es: { text: "Cuando llegan invitados a casa de Arjun, siempre hay una tetera caliente sobre la mesa. Sentados en el sillón cómodo, los amigos comparten historias." },
      ta: {
        text: "அர்ஜுனின் வீட்டிற்கு விருந்தினர்கள் வரும்போது, மேசையில் சூடான தேநீர் குவளை எப்போதும் தயாராக இருக்கும்.",
        transliteration: "Arjuṉiṉ vīṭṭiṟku viruntiṉarkaḷ varumpōtu, mēcaiyil cūṭāṉa tēnīr kuvaḷai tayārāka irukkum.",
      },
      hi: {
        text: "जब अर्जुन के घर मेहमान आते हैं, तो मेज़ पर गरम चायदानी हमेशा तैयार रहती है। आरामकुर्सी पर बैठकर मित्र कहानियाँ साझा करते हैं।",
        transliteration: "Jab arjun ke ghar mehmān āte haĩ, to mez par garam cāydānī taiyār rahtī hai.",
      },
      ja: {
        text: "アルジュンの家に客が来ると、テーブルにはいつも温かい急須が用意されています。心地よい肘掛け椅子に座って語り合います。",
        transliteration: "Arujun no ie ni kyaku ga kuru to, tēburu ni wa itsumo atatakai kyūsu ga arimasu.",
      },
    },
    reflectionPrompt: {
      en: "Look for words that describe comfort and welcoming guests.",
      fr: "Repérez les mots qui décrivent le confort et l'accueil.",
      es: "Busque palabras que describan comodidad y bienvenida.",
      ta: "வசதியையும் விருந்தோம்பலையும் குறிக்கும் சொற்களைக் கவனியுங்கள்.",
      hi: "आराम और आतिथ्य से जुड़े शब्दों पर ध्यान दें।",
      ja: "くつろぎやおもてなしを表す言葉を探してみましょう。",
    },
  },
  school: {
    locationId: "school",
    title: {
      en: "Discovering World Scripts",
      fr: "Découvrir les écritures du monde",
      es: "Descubrir las escrituras del mundo",
      ta: "உலக எழுத்துக்களைக் கண்டறிதல்",
      hi: "विश्व की लिपियों की खोज",
      ja: "世界の文字を学ぶ教室",
    },
    paragraphs: {
      en: { text: "In Prof. Elena's classroom, the chalkboard shows greetings in six scripts while the globe turns beside her desk. Students trace how geography shapes language." },
      fr: { text: "Dans la classe du professeur Elena, le tableau noir affiche des salutations en six écritures tandis que le globe tourne sur son bureau." },
      es: { text: "En el aula de la profesora Elena, la pizarra muestra saludos en seis escrituras mientras el globo gira junto a su escritorio." },
      ta: {
        text: "பேராசிரியை எலினாவின் வகுப்பறையில் கரும்பலகையில் ஆறு மொழி வாழ்த்துக்கள் எழுதப்பட்டுள்ளன; அருகில் உலக உருண்டை உள்ளது.",
        transliteration: "Karumpalakaiyil āṟu moḻi vāḻttukkaḷ eḻutappaṭṭuḷḷaṉa.",
      },
      hi: {
        text: "प्रो. एलेना की कक्षा में श्यामपट्ट पर छह लिपियों में अभिवादन लिखे हैं और पास ही ग्लोब रखा है।",
        transliteration: "Śyāmpaṭṭ par chah lipiyõ mẽ abhivādan likhe haĩ.",
      },
      ja: {
        text: "エレナ先生の教室では、黒板に六つの文字の挨拶が書かれ、机の横には地球儀が置かれています。",
        transliteration: "Erena-sensei no kyōshitsu de wa, kokuban ni muttsu no moji no aisatsu ga kakarete imasu.",
      },
    },
    reflectionPrompt: {
      en: "Compare how different writing systems represent sounds and ideas.",
      fr: "Comparez comment différents systèmes d'écriture représentent les sons.",
      es: "Compare cómo diferentes escrituras representan sonidos e ideas.",
      ta: "பல்வேறு எழுத்து முறைகள் ஒலிகளையும் கருத்துகளையும் எவ்வாறு காட்டுகின்றன என்பதை ஒப்பிடுங்கள்.",
      hi: "तुलना करें कि अलग-अलग लिपियाँ ध्वनियों और विचारों को कैसे दर्शाती हैं।",
      ja: "さまざまな文字体系がどのように音や意味を表すか比べてみましょう。",
    },
  },
  market: {
    locationId: "market",
    title: {
      en: "Colors and Scents of the Market",
      fr: "Couleurs et parfums du marché",
      es: "Colores y aromas del mercado",
      ta: "சந்தையின் வண்ணங்களும் மணங்களும்",
      hi: "बाज़ार के रंग और सुगंध",
      ja: "市場の彩りと香り",
    },
    paragraphs: {
      en: { text: "Mateo's market stall overflows with bright fruit, while the spice basket carries the scent of cardamom and cinnamon from distant lands." },
      fr: { text: "L'étal de Mateo déborde de fruits colorés, tandis que le panier d'épices embaume la cardamome et la cannelle." },
      es: { text: "El puesto de Mateo rebosa de frutas frescas, mientras la cesta de especias huele a cardamomo y canela." },
      ta: {
        text: "மதேயோவின் பழக்கடை வண்ணமயமான பழங்களால் நிரம்பியுள்ளது; மசாலா கூடையில் ஏலக்காய் மணம் வீசுகிறது.",
        transliteration: "Matēyōviṉ paḻakkaṭai vaṇṇamayamāṉa paḻaṅkaḷāl nirampiyuḷḷatu.",
      },
      hi: {
        text: "मातेओ की फल की दुकान रंग-बिरंगे फलों से सजी है और मसालों की टोकरी से इलायची व दालचीनी की खुशबू आती है।",
        transliteration: "Māteo kī phal kī dukān raṅg-biraṅge phalõ se sajī hai.",
      },
      ja: {
        text: "マテオの果物屋台には色鮮やかな果物が並び、スパイスのかごからはカルダモンやシナモンの香りが漂います。",
        transliteration: "Mateo no kudamono yatai ni wa iroazayaka na kudamono ga narabimasu.",
      },
    },
    reflectionPrompt: {
      en: "Identify nouns for fruits, spices, and market places.",
      fr: "Repérez les noms de fruits, d'épices et de lieux du marché.",
      es: "Identifique sustantivos de frutas, especias y puestos.",
      ta: "பழங்கள் மற்றும் நறுமணப் பொருட்களுக்கான பெயர்ச்சொற்களைக் கண்டறியுங்கள்.",
      hi: "फलों और मसालों के नाम वाली संज्ञाओं को पहचानें।",
      ja: "果物やスパイスを表す名詞を見つけてみましょう。",
    },
  },
  library: {
    locationId: "library",
    title: {
      en: "Under the Reading Lamp",
      fr: "Sous la lampe de lecture",
      es: "Bajo la lámpara de lectura",
      ta: "படிக்கும் விளக்கின் கீழ்",
      hi: "पढ़ने के लैंप की रोशनी में",
      ja: "読書灯の下で",
    },
    paragraphs: {
      en: { text: "In the quiet library, Hana arranges books beside the warm reading lamp. Every volume preserves stories, science, and history across generations." },
      fr: { text: "Dans la bibliothèque silencieuse, Hana range des livres près de la lampe de lecture. Chaque ouvrage préserve récits, sciences et histoire." },
      es: { text: "En la biblioteca silenciosa, Hana ordena libros junto a la lámpara de lectura. Cada volumen preserva historias, ciencia e historia." },
      ta: {
        text: "அமைதியான நூலகத்தில் ஹானா படிக்கும் விளக்கின் அருகே புத்தகங்களை அடுக்குகிறார். ஒவ்வொரு நூலும் அறிவைப் பாதுகாக்கிறது.",
        transliteration: "Amaitiyāṉa nūlakattil hāṉā puttakaṅkaḷai aṭukkukiṟār.",
      },
      hi: {
        text: "शांत पुस्तकालय में हाना पढ़ने के लैंप के पास किताबें सजाती हैं। हर किताब कहानियों, विज्ञान और इतिहास को सहेजती है।",
        transliteration: "Śānt pustakālay mẽ hānā kitābẽ sajātī haĩ.",
      },
      ja: {
        text: "静かな図書館で、ハナは温かい読書灯のそばに本を並べます。一冊一冊が物語や科学、歴史を世代を超えて伝えます。",
        transliteration: "Shizuka na toshokan de, Hana wa dokushotō no soba ni hon o narabemasu.",
      },
    },
    reflectionPrompt: {
      en: "Reflect on how written words connect people across time.",
      fr: "Réfléchissez à la manière dont l'écrit relie les générations.",
      es: "Reflexione sobre cómo la palabra escrita conecta generaciones.",
      ta: "எழுத்துக்கள் தலைமுறைகளை எவ்வாறு இணைக்கின்றன என்பதைச் சிந்தியுங்கள்.",
      hi: "सोचें कि लिखित शब्द समय के पार लोगों को कैसे जोड़ते हैं।",
      ja: "書かれた言葉が時代を超えて人々をどう結ぶか考えてみましょう。",
    },
  },
  restaurant: {
    locationId: "restaurant",
    title: {
      en: "Dinner by Candlelight",
      fr: "Dîner aux chandelles",
      es: "Cena a la luz de las velas",
      ta: "மெழுகுவர்த்தி ஒளியில் இரவு உணவு",
      hi: "मोमबत्ती की रोशनी में रात्रिभोज",
      ja: "キャンドルの灯る夕食",
    },
    paragraphs: {
      en: { text: "As evening falls, Camille lights a small candle on each table and sets out clean dinner plates. Guests ask about today's soup and share a unhurried meal." },
      fr: { text: "À la tombée du soir, Camille allume une petite bougie sur chaque table et dispose des assiettes propres pour un dîner paisible." },
      es: { text: "Al caer la tarde, Camille enciende una pequeña vela en cada mesa y coloca platos limpios para una cena tranquila." },
      ta: {
        text: "மாலை நேரத்தில் கமீல் ஒவ்வொரு மேசையிலும் மெழுகுவர்த்தி ஏற்றி சுத்தமான உணவுத் தட்டுகளை வைக்கிறார்.",
        transliteration: "Mālai nērattil kamīl meḻukuvartti ēṟṟi uṇavut taṭṭukaḷai vaikkiṟār.",
      },
      hi: {
        text: "शाम ढलते ही कामील हर मेज़ पर एक मोमबत्ती जलाती हैं और भोजन की थालियाँ लगाती हैं।",
        transliteration: "Śām ḍhalte hī kāmīl har mez par mombattī jalātī haĩ.",
      },
      ja: {
        text: "夕暮れになると、カミーユは各テーブルに小さなキャンドルを灯し、きれいなお皿を並べて温かい夕食を迎えます。",
        transliteration: "Yūgure ni naru to, Kamīyu wa kaku tēburu ni kyandoru o tomoshimasu.",
      },
    },
    reflectionPrompt: {
      en: "Practice polite requests for ordering and asking for the bill.",
      fr: "Exercez-vous aux formules polies pour commander et demander l'addition.",
      es: "Practique expresiones corteses para pedir comida y la cuenta.",
      ta: "உணவு ஆர்டர் செய்யவும் கட்டணச் சீட்டு கேட்கவும் மரியாதைச் சொற்களைப் பழகுங்கள்.",
      hi: "भोजन ऑर्डर करने और बिल माँगने के विनम्र वाक्यों का अभ्यास करें।",
      ja: "注文やお会計をお願いする丁寧な表現を練習してみましょう。",
    },
  },
};

export function getReadingPassage(locationId: string): ReadingPassage | undefined {
  return READING_PASSAGES[locationId];
}
