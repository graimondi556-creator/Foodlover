import { Recipe, AppState } from './types';

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 1,
    imageUrl: 'https://drive.google.com/thumbnail?id=1COc8EF4Af-pV92pLSQuBaqnYc01fIupA&sz=w1000',
    titolo: 'Plumcake arancia e cioccolato',
    descrizioneBreve: 'Un dolce soffice e profumato, perfetto per la colazione o la merenda, arricchito da golose gocce di cioccolato.',
    descrizioneCompleta: '𝗜𝗻𝗴𝗿𝗲𝗱𝗶𝗲𝗻𝘁𝗶 (per uno stampo da 23 cm):\n✅ 1 vasetto di Yogurt bianco naturale (a temperatura ambiente)\n✅ 3 Uova (a temperatura ambiente)\n✅ 200 g di Zucchero\n✅ 100 ml di Olio di semi (arachide o girasole)\n✅ 300 g di Farina 00\n✅ Succo di un\'arancia\n✅ Scorza d\'arancia grattugiata\n✅ 50 g di Gocce di cioccolato fondente\n✅ 1 bustina di Lievito per dolci\n\n𝗣𝗿𝗼𝗰𝗲𝗱𝗶𝗺𝗲𝗻𝘁𝗼\n1. Preriscalda il forno a 180°C in modalità statica. Metti le gocce di cioccolato in freezer e imburra e infarina lo stampo da plumcake.\n2. In una ciotola capiente, unisci lo yogurt, lo zucchero, le uova e l\'olio. Lavora il tutto finché non diventa un composto senza grumi.\n3. Aggiungi il succo e la scorza d\'arancia.\n4. Aggiungi la farina setacciata poco per volta, lavorando a bassa velocità.\n5. Quando il composto è omogeneo, aggiungi le gocce di cioccolato. Infine, unisci il lievito per dolci.\n6. Versa l\'impasto nello stampo e cuoci in forno statico a 180°C per circa 35/40 minuti. Fai la prova stecchino per essere certo della cottura.'
  },
  {
    id: 2,
    imageUrl: 'https://drive.google.com/thumbnail?id=1dNvkuKJtDx1IO6SiuLs9mA_qA9aF_68y&sz=w1000',
    titolo: 'Porridge banana e cioccolato',
    descrizioneBreve: 'Una colazione sana, energetica e golosa, pronta in pochi minuti per iniziare la giornata con la giusta carica.',
    descrizioneCompleta: '🛒 𝗜𝗻𝗴𝗿𝗲𝗱𝗶𝗲𝗻𝘁𝗶\n ✨ 50gr Avena (25gr tritati + 25gr interi)\n✨ 150ml Latte/Bevanda vegetale\n✨ 10gr Cioccolato fondente\n✨ 1 Banana\n✨ Gocce di cioccolato Q.B.\n\n🍳 𝗣𝗿𝗼𝗰𝗲𝗱𝗶𝗺𝗲𝗻𝘁𝗼\n✅ Cuoci l’avena con il latte a fuoco lento finché non giunge ad ebollizione\n✅ Unisci il cioccolato fuso e la mezza banana schiacciata e mescola per qualche minuto. \n✅ Decora con fette e gocce di cioccolato.'
  },
  {
    id: 3,
    imageUrl: 'https://drive.google.com/thumbnail?id=1dcBoemUT3jIojKVAu8Ld8yQQeCipTKhW&sz=w1000',
    titolo: 'Seppioline con patate in umido',
    descrizioneBreve: 'Un secondo piatto di pesce tenero e saporito, arricchito dalla cremosità delle patate e dal pomodoro.',
    descrizioneCompleta: '🛒 𝗜𝗻𝗴𝗿𝗲𝗱𝗶𝗲𝗻𝘁𝗶 \n * 400g di seppioline pulite\n * 300g di patate\n * 200g di pomodori pelati\n * 2 cucchiaini di olio EVO (10g)\n * Aglio, cipolla e prezzemolo q.b.\n\n👨🍳 𝗣𝗿𝗼𝗰𝗲𝗱𝗶𝗺𝗲𝗻𝘁𝗼 \n✅ In una padella capiente, fai soffriggere un trito di aglio, cipolla e prezzemolo con i due cucchiaini d’olio.\n✅ Aggiungi le seppioline pulite e falle saltare a fuoco vivace per qualche minuto.\n✅ Abbassa la fiamma e copri con un coperchio. Quando le seppioline avranno rilasciato la loro acqua, unisci le patate tagliate a cubetti piccoli.\n✅ Aggiungi i pomodori pelati, copri di nuovo e lascia cuocere dolcemente per circa 40 minuti.\n✅ Ogni tanto controlla che non si stia asciugando e nel caso aggiungi un po’ d’acqua.'
  },
  {
    id: 4,
    imageUrl: 'https://drive.google.com/thumbnail?id=11cNdeK0qwEWC2ZlPk1sN0nxdvUn-acfx&sz=w1000',
    titolo: 'Pasta alle cime di rapa',
    descrizioneBreve: 'Un classico della cucina pugliese, saporito e croccante grazie al tocco del pangrattato tostato.',
    descrizioneCompleta: '🛒 𝗜𝗻𝗴𝗿𝗲𝗱𝗶𝗲𝗻𝘁𝗶 (per 4 persone)\n• 1 kg di Cime di rapa (da pulire)\n• 400 g della tua Pasta preferita (corta è l’ideale) \n• 50 g di Pangrattato\n• 4 Filetti di acciughe sott’olio\n• 1 Spicchio d’aglio\n• Olio EVO q.b.\n• Sale fino q.b.\n\n👩🍳 𝗣𝗿𝗼𝗰𝗲𝗱𝗶𝗺𝗲𝗻𝘁𝗼\n1️⃣ Pulisci le cime di rapa selezionando le foglie interne più tenere e le infiorescenze. Lavale bene e metti a bollire abbondante acqua salata. Cuoci per 5 minuti.\n2️⃣ In una padella con un filo d’olio, tosta il pangrattato finché non sarà ben dorato. Mettilo da parte.\n3️⃣ Nella stessa padella scalda l’olio con l’aglio e i filetti di acciughe. Mescola bene finché le acciughe non si saranno sciolte nell’olio, poi elimina l’aglio.\n4️⃣ Nella stessa acqua in cui hai cotto le come di rape, butta la pasta.\n5️⃣ Scola tutto direttamente nella padella con il soffritto di acciughe. Salta a fuoco vivo per un minuto e completa ogni piatto con il pangrattato croccante.'
  },
  {
    id: 5,
    imageUrl: 'https://drive.google.com/thumbnail?id=1zOpAX9cy3xTYX4p6HtL0l1Ogau1IhhbG&sz=w1000',
    titolo: 'Crostata morbida al cioccolato',
    descrizioneBreve: 'Una base soffice e una ganache cremosa al cioccolato, perfetta per ogni occasione speciale.',
    descrizioneCompleta: '🛒 𝗜𝗻𝗴𝗿𝗲𝗱𝗶𝗲𝗻𝘁𝗶:\nPer la base:\n* 100g Cioccolato fondente\n* 100g Burro (morbido)\n* 130g Uova (circa 2 grandi)\n* 80g Zucchero\n* 85g Farina 00\n* 2,5g Lievito per dolci\nPer la ganache:\n* 215g Cioccolato al latte\n* 120g Panna fresca\n\n👨🍳 𝗣𝗿𝗼𝗰𝗲𝗱𝗶𝗺𝗲𝗻𝘁𝗼:\n✅ BASE: Sciogli il cioccolato a bagnomaria e unisci il burro. Monta le uova con lo zucchero (10 min), unisci il cioccolato fuso e infine setaccia farina e lievito.\n✅ COTTURA: Versa in uno stampo a nido d’uccello da 24cm (imburrato e infarinato) e inforna a 180°C per 30 min. Sforna e capovolgi.\n✅ GANACHE: Trita il cioccolato al latte. Scalda la panna fino a sfiorare il bollore e versala sul cioccolato. Mescola finché non diventa liscia e lascia riposare 15 min in frigo.\n✅ FINITURA: Versa la crema nell’incavo della torta e decora con frutti di bosco.\n\n✅ CONSERVAZIONE: In frigo per 2 giorni.'
  },
  {
    id: 6,
    imageUrl: 'https://drive.google.com/thumbnail?id=1RAQqEWBT9bRE2mTD9FVfhubtNShj0vrJ&sz=w1000',
    titolo: 'Torta della nonna',
    descrizioneBreve: 'Un classico intramontabile: una frolla friabile che racchiude una crema pasticcera vellutata al profumo di limone.',
    descrizioneCompleta: '🛒 𝗜𝗻𝗴𝗿𝗲𝗱𝗶𝗲𝗻𝘁𝗶 (per uno stampo da 24 cm)\nPer la Frolla:\n * 500g Farina 00\n * 250g Burro morbido\n * 150g Zucchero a velo\n * 2 Uova medie (circa 110g)\n * ½ scorza di Limone\n * 4g Lievito per dolci & un pizzico di sale\nPer la Crema Pasticcera:\n * 500g Latte intero\n * 100g Zucchero\n * 85g Tuorli (circa 5)\n * 45g Amido di mais\n * ½ scorza di Limone\nPer decorare:\n * 40g Pinoli & Zucchero a velo\n\n🍳 𝗣𝗿𝗼𝗰𝗲𝗱𝗶𝗺𝗲𝗻𝘁𝗼\n ✅ Preparazione della frolla: Lavora burro, zucchero, scorza di limone e sale. Unisci le uova, poi versa farina e lievito tutta in una volta. Impasta velocemente, crea un panetto e lascialo riposare in frigo per 2 ore.\n ✅ Preparazione della crema: Scalda il latte con la scorza di limone. A parte, mescola tuorli, zucchero e gli amidi. Quando il latte sfiora il bollore, togli la scorza e versalo sui tuorli mescolando con la frusta. Riporta sul fuoco e fai addensare a fiamma bassa. Lascia intiepidire.\n ✅ Assemblaggio: Stendi 2/3 della frolla (spessore 7-8 mm) nello stampo imburrato e bucherella il fondo. Versa la crema e livellala. Copri con la restante frolla stesa più sottile (5 mm) e sigilla bene i bordi.\n ✅ Finitura e cottura: Bucherella la superficie, spennella con poca acqua e aggiungi i pinoli. In forno statico a 180°C per circa 40 minuti nella parte bassa.'
  }
];

export const DEFAULT_STATE: AppState = {
  headerTitle: 'Food Lover',
  headerImagePosition: '50% 25%',
  headerImageScale: 0.9,
  introTitle: 'Ciao, sono Giulia!',
  introText: `Food lover è nato dalla mia passione per la cucina. Qui troverai ricette semplici, belle da vedere e buonissime da gustare.\n\nHo creato questo spazio per condividere il mio modo di vivere la cucina: con entusiasmo, cura dei dettagli e tanta voglia di sperimentare senza complicazioni. Amo i piatti che si preparano con facilità ma che sanno sorprendere, quelli che fanno venire voglia di apparecchiare anche in un giorno qualunque.\n\nIn questa web app puoi trovare idee organizzate, chiare e pensate per adattarsi alla vita di tutti i giorni. Ricette spiegate passo dopo passo, ispirazioni per ogni momento e piatti che uniscono gusto ed estetica.\n\nPer me cucinare significa trasformare ingredienti semplici in qualcosa che racconta attenzione, creatività e piacere di stare a tavola. Se anche tu ami mangiare bene e divertirti in cucina, sei nel giusto.`,
  recipes: INITIAL_RECIPES,
  antiWasteIngredients: '',
  antiWasteResult: null,
};

export const COLORS = {
  cream: '#FFFDF9',
  terracotta: '#E67E22',
  sage: '#8F9779',
  deepBrown: '#5D4037',
};