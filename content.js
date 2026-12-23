// All words in the game live here, so a kumu can review and change them in one place.
const SOURCES={
  ks:'Kamehameha Schools, Hawaiian Studies Institute (uka, kula and kai as the three areas of an ahupuaʻa)',
  kslife:'Life in Early Hawaiʻi: The Ahupuaʻa. Kamehameha Schools Press, 3rd ed., 1994',
  moku:'K. Winter, K. Beamer, M. Vaughan and others, “The Moku System,” Sustainability 10(10), 2018',
  desilva:'Kīhei de Silva, essays for Hālau Mōhala ʻIlima, including “Ka Lae ʻo Alāla” (2019)',
  parks:'Hawaiʻi State Parks, Ulupō Heiau State Historic Site',
  nrhp:'National Register of Historic Places, National Park Service',
  aina:'Kauluakalana, Hoʻokuaʻāina and Hikaʻalani, on returning Kailua lands to ʻāina momona (public statements and testimony)',
  schools:'State of Hawaiʻi GIS school locations (public schools 2024, private schools and preschools 2021)',
  konohiki:'Kamehameha Schools, “Ola i ka wai” (2022), on konohiki and kahuwai',
  water:'D. Esibill, ʻIke One o Kaʻelepulu, UH Mānoa capstone, on how Kailua’s water used to flow',
  origin:'Hawaiʻi DLNR and National Park Service plant lists (native plants and canoe plants)',
  clear:'DLNR and Hui o Koʻolaupoko (Aug 2026), State Water Commission filings (2025), City Environmental Services (2025 and 2026), Honolulu Star-Advertiser (Sept 2026)',
  ahu:'Kamehameha Schools, “Ahupuaʻa Systems” and Kumukahi; National Park Service, “The Ahupuaʻa”; Library of Congress, “From Mauka to Makai” (2024)',
  kelly:'Ramsar wetland listing for Kawainui, which draws on Handy and others (1972), Kelly and Clark (1980), Kelly and Nakamura (1981), and Drigot and Seto (1982)',
  gon:'S. Gon, S. Tom and U. Woodside, “ʻĀina Momona, Honua Au Loli,” Sustainability 10(10), 2018',
  kur:'N. Kurashima (Kamehameha Schools), L. Fortini and T. Ticktin, Nature Sustainability 2, 2019',
  kumu:'Kamehameha Schools, Kumukahi, “Loko iʻa”',
  bishop:'Bishop Museum, Hawaiian Ethnobotany Database and Hawaiʻi Alive',
  nps:'National Park Service, plant, tool and hale guides from Puʻuhonua o Hōnaunau and Haleakalā',
  seag:'UH Sea Grant, “The Three ʻIo Brothers and the Dream of Fish,” on loko iʻa',
  dofaw:'Hawaiʻi DLNR Division of Forestry and Wildlife',
  birds:'Hawaiʻi DLNR and U.S. Fish and Wildlife Service, on Hawaiian water birds',
  poepoe:'K. Poepoe, P. Bartram and A. Friedlander, on traditional Hawaiian knowledge and fishing (2001)',
  reef:'The Nature Conservancy, “The Living Reef,” and Hawaiʻi DLNR Holomua',
  honus:'National Park Service, Hawaiʻi Volcanoes, on honu',
  hui:'Hui o Koʻolaupoko, Hawaiʻi Residential Rain Garden Manual, and City and County of Honolulu',
  uhero:'UH, on the Puʻulani food forest in Heʻeia',
  idea:'An idea for this game about life today',
  isle:'State of Hawaiʻi GIS, moku and ahupuaʻa boundaries',
  rainlink:'Honolulu Board of Water Supply, “The Water Cycle”',
  oopulink:'Hawaiʻi DLNR Division of Aquatic Resources, on the life cycle of ʻoʻopu',
  aeolink:'USGS, “Hawaiian waterbird movement across a developed landscape” (2023), and DLNR on aeʻo',
  common:'Common usage, to be checked by a kumu'
};
// Short English meanings. These words can be tapped wherever they appear in a card.
const GLOSS={
  'ahupuaʻa':'a section of land, often from the mountains to the sea, and the people who care for it','ʻāina momona':'land full of life','māʻona':'well fed','kuleana':'responsibility','mālama':'to care for',
  'uka':'the uplands','kula':'plains and fields','kai':'the sea','kahawai':'stream','muliwai':'where stream meets sea','kahakai':'the beach','mākāhā':'fishpond gate','ʻōʻō':'digging stick',
  'ʻauwai':'a ditch that carries water to the loʻi','konohiki':'the person who helps everyone share','kapu':'off limits, so it can rest','mauka':'toward the mountains','makai':'toward the sea','wai':'fresh water','ua':'rain',
  'heiau':'a sacred place','moʻo':'a water guardian','loʻi':'wet taro patch','kalo':'taro','loko iʻa':'fishpond','lehua':'the ʻōhiʻa flower',
  'ʻōhiʻa':'forest tree','koa':'big forest tree','hāpuʻu':'tree fern','kukui':'candlenut tree','maiʻa':'banana','ʻuala':'sweet potato','kō':'sugarcane','ʻulu':'breadfruit','niu':'coconut palm','limu':'seaweed','makaloa':'marsh plant','koʻa':'coral',
  'hale':'house','waʻa':'canoe','ʻohana':'family','mahiʻai':'farmer','lawaiʻa':'fisher','kiaʻi loko':'fishpond caretaker',
  'ʻapapane':'red forest bird','ʻoʻopu':'stream fish','aeʻo':'Hawaiian stilt','ʻalae ʻula':'red-faced water bird','ʻamaʻama':'mullet fish','honu':'green sea turtle','heʻe':'octopus'
};
// The parts of the ahupuaʻa. at = UTM zone 4 east, north (metres).
const PARTS=[
  {n:'Uka',e:'the uplands',at:[627150,2361750],big:1,s:'ks',t:'Uka is the high land near the mountains. Rain falls here and starts the streams.'},
  {n:'Kula',e:'plains and fields',at:[629950,2367050],big:1,s:'ks',t:'Kula is the open, flatter land. People grow food and live here.'},
  {n:'Kai',e:'the sea',at:[632500,2368100],big:1,s:'ks',t:'Kai is the sea and the land close to it. The ahupuaʻa does not stop at the sand!'},
  {n:'Wao akua',e:'sacred forest',at:[626150,2360650],s:'moku',t:'This is the misty forest near the top. It was left alone so native plants and birds could thrive.'},
  {n:'Wao kanaka',e:'where people live and farm',at:[628050,2363850],s:'moku',t:'People could build homes, plant food and care for trees here.'},
  {n:'Kahawai',e:'stream',at:[628330,2362700],big:1,s:'common',t:'The kahawai carries fresh water from uka down to kai. Everyone shares it.'},
  {n:'Muliwai',e:'where stream meets sea',at:[631950,2366560],s:'common',t:'Fresh water and salt water mix here. Young fish like to grow in the muliwai.'},
  {n:'Kahakai',e:'the beach',at:[630720,2367520],s:'kslife',t:'The kahakai is the shore. People fish, launch canoes and gather here.'},
  {n:'Ka poʻina nalu',e:'where the waves break',at:[633350,2368150],s:'moku',t:'Waves break on the reef here. This can mark the sea edge of an ahupuaʻa.'}
];
const PLACES=[
  {n:'Ulupō Heiau',e:'a sacred place',at:[629295,2365333],reg:'Listed in 1972',s:'parks',t:'A very old, very big stone heiau, a sacred place. Many hands stacked its rocks. We look with respect and never climb on it.',x:'Farmers grew kalo close by. Hauwahine, the moʻo guardian, watches over Kawainui.'},
  {n:'Pahukini Heiau',e:'a sacred place',at:[627530,2366334],reg:'Listed in 1972',s:'nrhp',t:'A stone heiau on the hill, a sacred place. From here you can look out over Kawainui. We visit with respect.'},
  {n:'Our town',e:'where we live today',now:1,big:1,at:[631450,2366650],s:'common',t:'Many of us live, learn and play here today. Rain runs fast off roofs and roads, but gardens and trees help it soak in.'},
  {n:'Kawainui',e:'the fishpond and marsh',big:1,at:[628750,2366500],s:'kelly',t:'This was once a freshwater fishpond of about 450 acres, with loʻi kalo around it. Today it is a marsh where native water birds live.',x:'Its water once flowed to Kaʻelepulu and out at Kailua Beach. A canal dug around 1950 sends it to the north end of the bay instead.'},
  {n:'Kaʻelepulu',at:[630950,2364950],s:'parks',t:'This pond was a fishpond too. Many people now call this place Enchanted Lake.'},
  {n:'Maunawili',at:[627750,2362650],s:'desilva',t:'A green valley with many streams. Its water flows down to Kawainui.'},
  {n:'Olomana',at:[629477,2362660],s:'desilva',t:'Three peaks stand together: Olomana, Pakuʻi and Ahiki. In stories, Olomana was a giant!'},
  {n:'Konahuanui',at:[625657,2362260],s:'common',t:'The tallest peak of the Koʻolau mountains. Clouds love to gather here.'},
  {n:'Kaʻiwa',at:[632757,2364900],s:'desilva',t:'This ridge stands between Kaʻōhao and Kaʻelepulu. It is named for a chiefess.'},
  {n:'Kaʻōhao',at:[633330,2365560],s:'desilva',t:'This is the older name for the place many people call Lanikai.'},
  {n:'Alāla',at:[632617,2366180],s:'desilva',t:'A high point by Kailua Beach. The name can mean “awakening.”'},
  {n:'Popoiʻa',at:[632597,2366920],s:'desilva',t:'A low, flat island near the beach. Seabirds nest here, so we give them space.'},
  {n:'Nā Mokulua',at:[634917,2366080],s:'desilva',t:'Two islands, Moku Nui and Moku Iki. They are a safe home for seabirds.'}
];
const KRC={n:'Kailua Racquet Club',e:'where people play tennis',at:[629532,2367317],s:'common',t:'Families play tennis here on flat kula land, not far from Kawainui. When rain falls on the courts, where could it soak in?'};
// Schools show as symbols on the map; the name appears only when tapped. pre:1 = preschool only.
const SCHOOLS=[
  {n:'Kailua Elementary',at:[630439,2366457]},
  {n:'Kainalu Elementary',at:[629768,2368477]},
  {n:'Kaʻōhao Public Charter School',at:[632253,2366202]},
  {n:'Kaʻelepulu Elementary',at:[630520,2364902]},
  {n:'Enchanted Lake Elementary',at:[631501,2365182]},
  {n:'Keolu Elementary',at:[631111,2363722]},
  {n:'Maunawili Elementary',at:[629269,2364399]},
  {n:'St. Anthony School',at:[630772,2366969]},
  {n:'St. John Vianney School',at:[631741,2364686]},
  {n:'Hawaiian Mission Academy Windward',at:[630482,2367198]},
  {n:'Trinity Christian School',at:[628110,2364155]},
  {n:'Le Jardin Academy',at:[627738,2364626]},
  {n:'A Caring Place',pre:1,at:[630321,2367278]},
  {n:'KCAA Atherton Preschool',pre:1,at:[629807,2366956]},
  {n:'Sunshine School',pre:1,at:[629709,2366422]},
  {n:'Kailua Baptist Preschool',pre:1,at:[629535,2365513]},
  {n:'Kailua Methodist Preschool',pre:1,at:[629461,2365424]},
  {n:'Seagull School of Kailua',pre:1,at:[629058,2364944]},
  {n:'The Cole Academy Kailua',pre:1,at:[631543,2365151]},
  {n:'Kamaʻāina Kids Enchanted Lake',pre:1,at:[631158,2363759]}
];
// z = where it belongs: uka, kula, kahakai (beach), kai (sea), wai (fresh water). h = gentle hint anywhere else.
// Animals come back when their home is healthy. kind: the area that must be healed first.
const LOCKED={apapane:'uka',oopu:'kahawai',aeo:'nui',alae:'nui',amaama:'nui',honu:'kai',hee:'kai'};
// The five places to heal, from mauka to makai. Each needs the right resources and someone with the kuleana to care for them.
// k: kinds that count, c: how many, who: a person, near: must be close to one of these.
const AREAS=[
  {id:'uka',n:'Uka',e:'the forest',look:[627000,2361400,75],
   sick:'The hills are bare in places. Rain runs off fast and carries mud down.',
   well:'The forest is back! Leaves catch the rain, and the ground soaks it up.',back:'The ʻapapane came home.',
   needs:[{k:['ohia'],c:2,t:'ʻŌhiʻa lehua',e:'forest tree'},{k:['koa','hapuu'],c:2,t:'Koa or hāpuʻu',e:'big tree or tree fern'},{k:['crew'],c:1,who:1,t:'Mālama crew to care for the forest',e:'a caring crew'}]},
  {id:'kahawai',n:'Kahawai',e:'the streams',look:[628300,2363600,62],
   sick:'The streams are brown. Nothing holds the banks in place.',
   well:'The streams run clear! Loʻi slow the water down, catch mud and send it back to the stream.',back:'The ʻoʻopu came home.',
   needs:[{clear:'auwai',c:4,pic:'rubble',t:'Unblock the ʻauwai',e:'clear the water ditch'},{clear:'gate',c:1,pic:'gate',t:'Share the water',e:'set the gate'},{k:['kalo'],c:2,t:'Loʻi kalo beside a stream',e:'wet taro patch'},{k:['maia','ulu','ko','kukui'],c:2,t:'Plants on the stream banks'},{k:['mahiai'],c:1,who:1,near:['kalo'],t:'Mahiʻai to care for the loʻi',e:'a farmer for the taro patch'}]},
  {id:'nui',n:'Kawainui',e:'the fishpond and marsh',look:[628750,2366300,55],
   sick:'Weeds and rubbish choke the water. Fish and birds have no room.',
   well:'Kawainui is open water again! It holds the mud back and grows food.',back:'The aeʻo, ʻalae ʻula and ʻamaʻama came home.',
   needs:[{clear:'dump',c:5,pic:'trash',t:'Clear the dump',e:'pick up the rubbish'},{clear:'mangrove',c:5,pic:'mangrove',t:'Pull the mangrove',e:'weeds that block the stream'},{k:['loko'],c:1,t:'Loko iʻa at Kawainui',e:'fishpond'},{k:['makaloa'],c:2,t:'Makaloa',e:'marsh plant'},{k:['crew'],c:1,who:1,t:'Mālama crew to pull weeds',e:'a caring crew'},{k:['kiai'],c:1,who:1,near:['loko'],t:'Kiaʻi loko to care for the fishpond',e:'a fishpond caretaker'}]},
  {id:'town',n:'Our town',e:'where we live today',look:[630300,2366900,58],
   sick:'Rain cannot soak into roofs and roads. It rushes straight to the sea.',
   well:'Our town is made for people and for water! We have homes, schools and food, and our gardens and trees soak up the rain.',back:'Kids are playing in the shade.',
   needs:[{clear:'pipes',c:3,pic:'leak',t:'Seal the leaking pipes',e:'keep sewage out of the bay'},{k:['home','school','store'],c:1,t:'A home, school or market',e:'a place for people today'},{k:['garden','barrel'],c:2,t:'Rain gardens and rain barrels',grow:1},{k:['ulu','niu','kukui'],c:2,t:'Shade trees'},{k:['ohana'],c:1,who:1,near:['garden','barrel'],t:'ʻOhana to care for the rain garden',e:'a family'}]},
  {id:'kai',n:'Kai',e:'the bay',look:[632200,2367700,62],
   sick:'The bay is muddy. Mud covers the coral, so the fish swim away.',
   well:'The bay is clear! The coral can breathe and there is food for everyone.',back:'The honu and heʻe came home.',
   needs:[{clean:1,c:4,t:'Clean water from the four places above'},{k:['koral','limu'],c:2,t:'Koʻa and limu',e:'coral and seaweed'},{k:['lawaia'],c:1,max:3,who:1,t:'Lawaiʻa who let the fish rest',e:'a fisher'}]}
];
const TABS=[['uka','Uka','forest'],['kula','Kula','farms and homes'],['wai','Wai and kai','water'],['now','Today','our town']];
const KINDS={
  ohia:{tab:'uka',n:'ʻŌhiʻa lehua',e:'forest tree',z:['uka'],t:'ʻŌhiʻa leaves catch mist, and it drips down to the soil. That water feeds the streams.',h:'ʻŌhiʻa forests grow in the wet uplands. Try uka!'},
  koa:{tab:'uka',n:'Koa',e:'big forest tree',z:['uka'],t:'Big koa logs were carved into canoes.',h:'Koa forests grow up high. Try uka!'},
  kukui:{tab:'kula',n:'Kukui',e:'candlenut tree',z:['kula','uka'],t:'Kukui nuts are full of oil. People burned them for light.',h:'Kukui trees like the land, not the sea.'},
  hapuu:{tab:'uka',n:'Hāpuʻu',e:'tree fern',z:['uka'],t:'Tree ferns grow where rain and clouds keep the forest wet.',h:'Hāpuʻu like cool, wet forest. Try uka!'},
  apapane:{tab:'uka',n:'ʻApapane',e:'forest bird',z:['uka'],t:'This red bird sips sweet nectar from lehua flowers.',h:'ʻApapane need forest flowers. Try uka!'},
  kalo:{tab:'kula',n:'Loʻi kalo',e:'wet taro patch',z:['wai'],t:'Kalo grows in a loʻi. Cool stream water must keep moving through it.',h:'A loʻi needs fresh, flowing water. Can you find a stream?'},
  uala:{tab:'kula',n:'ʻUala',e:'sweet potato',z:['kula','uka'],t:'ʻUala grows in drier ground. It does not need a pond.',h:'ʻUala needs soil to grow in. Try kula!'},
  maia:{tab:'kula',n:'Maiʻa',e:'banana',z:['kula','uka'],t:'Bananas still grow on farms in Koʻolaupoko today.',h:'Maiʻa needs soil to grow in. Try kula!'},
  ko:{tab:'kula',n:'Kō',e:'sugarcane',z:['kula'],t:'People grew kō in dry fields, along with ʻuala.',h:'Kō was planted by the farm fields. Try kula!'},
  ulu:{tab:'kula',n:'ʻUlu',e:'breadfruit tree',z:['kula'],t:'ʻUlu trees grow big fruit that people eat.',h:'ʻUlu likes warm, low land. Try kula!'},
  hale:{tab:'kula',n:'Hale',e:'house',z:['kula','kahakai'],t:'Hale had wood frames tied with cord and covered with pili grass or leaves.',h:'Where would a family want to live? Try kula or the beach.'},
  mahiai:{tab:'kula',n:'Mahiʻai',e:'farmer',z:['kula','wai'],t:'Mahiʻai care for the land. The digging stick is called an ʻōʻō.',h:'The farmer is looking for a field. Try kula!'},
  puaa:{tab:'kula',n:'Puaʻa',e:'pig',z:['kula'],t:'Ahupuaʻa has two words in it: ahu, a stone altar, and puaʻa, a pig.',h:'Families raised puaʻa near home. Try kula!'},
  loko:{tab:'wai',n:'Loko iʻa',e:'fishpond',z:['wai','kahakai'],t:'Small fish swim in through the gate, called a mākāhā. They grow too big to swim out!',h:'A fishpond needs water. Try near a stream, a pond or the shore.'},
  amaama:{tab:'wai',n:'ʻAmaʻama',e:'mullet fish',z:['kai','wai'],t:'People raised ʻamaʻama in fishponds.',h:'Uh-oh, fish need water!'},
  aeo:{tab:'wai',n:'Aeʻo',e:'Hawaiian stilt',z:['wai'],t:'Aeʻo have long pink legs for wading in the marsh.',h:'Aeʻo look for food in shallow water. Try Kawainui!'},
  alae:{tab:'wai',n:'ʻAlae ʻula',e:'water bird',z:['wai'],t:'Look for the bright red patch above its beak. It lives in the marsh.',h:'This bird lives in the marsh. Try Kawainui!'},
  niu:{tab:'wai',n:'Niu',e:'coconut palm',z:['kahakai','kula'],t:'People used niu for food, drink, bowls and drums.',h:'Niu grows well near the shore. Try kahakai!'},
  waa:{tab:'wai',n:'Waʻa',e:'canoe',z:['kai','kahakai'],t:'A waʻa takes people out to fish and to travel. Its log came from uka!',h:'A waʻa wants to float. Try kai!'},
  lawaia:{tab:'wai',n:'Lawaiʻa',e:'fisher',z:['kahakai','kai','wai'],t:'Lawaiʻa watch the moon to know when fish have babies. Then they let the fish rest.',h:'The fisher is looking for water. Try the shore!'},
  honu:{tab:'wai',n:'Honu',e:'green sea turtle',z:['kai','kahakai'],t:'Honu eat limu and rest on the sand. We give them lots of space.',h:'Honu live in the sea. Try kai!'},
  hee:{tab:'wai',n:'Heʻe',e:'octopus',z:['kai'],t:'Heʻe live on the reef. People catch them for food.',h:'Heʻe need salt water. Try kai!'},
  koral:{tab:'wai',n:'Koʻa',e:'coral',z:['kai'],t:'Koʻa is alive! The reef gives fish a home and slows down big waves.',h:'Coral grows under the sea. Try kai!'},
  limu:{tab:'wai',n:'Limu',e:'seaweed',z:['kai'],t:'Limu is food for fish, honu and people.',h:'This limu grows in the sea. Try kai!'},
  makaloa:{tab:'wai',n:'Makaloa',e:'marsh plant',z:['wai'],t:'Makaloa is a native marsh plant. People wove it into fine, soft mats.',h:'Makaloa likes wet feet. Try Kawainui!'},
  kiai:{tab:'wai',n:'Kiaʻi loko',e:'fishpond caretaker',z:['wai','kahakai'],t:'Kiaʻi loko take care of the fishpond. They know when and where to catch the fish.',h:'This caretaker is looking for a fishpond.'},
  oopu:{tab:'wai',n:'ʻOʻopu',e:'stream fish',z:['wai'],t:'ʻOʻopu hold on to rocks with their bellies and can climb waterfalls!',h:'ʻOʻopu live in clean streams.'},
  garden:{tab:'now',n:'Rain garden',e:'a low garden that drinks rain',z:['kula'],t:'Rain runs off roofs and roads. A rain garden catches it and lets it soak in.',h:'Put rain gardens near homes and roads. Try kula!'},
  barrel:{tab:'now',n:'Rain barrel',e:'saves rain from the roof',z:['kula'],t:'A barrel saves roof water for the garden, so less runs down the street.',h:'A rain barrel goes beside a building. Try kula!'},
  ohana:{tab:'now',n:'ʻOhana',s:'family',e:'a family who helps',z:['kula','kahakai'],t:'Every family can care for the rain where they live.',h:'This ʻohana would like to be near homes. Try kula!'},
  home:{tab:'now',n:'House',e:'where a family lives',z:['kula','kahakai'],t:'Where is your home in Kailua? Is it closer to the mountains or the sea?',h:'Who would be your neighbor here?'},
  school:{tab:'now',n:'School',e:'where we learn',z:['kula'],t:'Can you find where your school is? Add a label with its name.',h:'Could everyone walk or ride to school here?'},
  park:{tab:'now',n:'Playground',e:'where we play',z:['kula'],t:'Parks give everyone room to run. Which trees would give good shade here?',h:'Hmm, would this be a safe place to play?'},
  court:{tab:'now',n:'Tennis court',e:'where we play sports',z:['kula'],t:'A court needs flat ground. Where is Kailua flat?',h:'A court needs flat, dry ground. Try kula!'},
  bus:{tab:'now',n:'Bus',e:'helps us get around',z:['kula'],t:'A bus carries many people at once. How do you get around Kailua?',h:'Can a bus drive here?'},
  store:{tab:'now',n:'Market',e:'where we get food',z:['kula'],t:'Before ships came from far away, these islands fed everyone who lived here. Where does your food come from?',h:'Could shoppers get here?'},
  crew:{tab:'now',n:'Mālama crew',s:'caring crew',e:'people who care for the land',z:['wai','uka','kahakai','kula'],t:'Mālama means to care for. Crews pull weeds and plant native plants.',h:'What could this crew take care of here?'},
  kayak:{tab:'now',n:'Kayak',e:'small boat',z:['kai','wai'],t:'Paddlers can see the islands from here, and stay back so the birds can rest.',h:'A kayak needs water. Try kai!'}
};

// Where each living thing came from.
const NATIVE='Native: it was here before people.',CANOE='Canoe plant: the first Hawaiians brought it by canoe.';
for(const k of ['ohia','koa','hapuu','apapane','oopu','amaama','aeo','alae','honu','hee','koral','limu','makaloa'])KINDS[k].o=NATIVE;
for(const k of ['kalo','uala','maia','ko','ulu','niu','kukui'])KINDS[k].o=CANOE;
// Where each fact comes from.
const FROM={dofaw:['ohia','koa','hapuu','apapane','waa'],nps:['kukui','ulu','hale','mahiai'],kur:['kalo','uala','ko'],uhero:['maia'],ahu:['puaa'],seag:['loko','kiai'],kumu:['amaama'],birds:['aeo','alae'],bishop:['niu','makaloa'],poepoe:['lawaia'],honus:['honu'],reef:['hee','koral','limu'],oopulink:['oopu'],hui:['garden','barrel'],gon:['store'],aina:['crew'],idea:['ohana','home','school','park','court','bus','kayak']};
for(const s in FROM)for(const k of FROM[s])KINDS[k].src=s;
KINDS.puaa.o='The first Hawaiians brought puaʻa by canoe.';

// The real path of a raindrop from the ridge to the bay (UTM zone 4). Long ago it left at Kailua Beach; today a canal takes it north.
const ROUTES={"now":[[625700,2361500],[626001,2361361],[626255,2361358],[626488,2361402],[626714,2361465],[626954,2361491],[627161,2361581],[627331,2361745],[627508,2361909],[627654,2362094],[627738,2362321],[627820,2362548],[627947,2362719],[628047,2362842],[628024,2362995],[628071,2363179],[628186,2363350],[628348,2363466],[628443,2363655],[628468,2363892],[628472,2364122],[628465,2364349],[628502,2364590],[628534,2364822],[628470,2364995],[628419,2365148],[628508,2365347],[628634,2365559],[628771,2365767],[628875,2365953],[628829,2366111],[628847,2366196],[629053,2366200],[629257,2366279],[629374,2366458],[629331,2366648],[629208,2366851],[629108,2367063],[629022,2367289],[628978,2367528],[629022,2367755],[629149,2367962],[629296,2368165],[629443,2368368],[629584,2368574],[629700,2368793],[629804,2369018],[630176,2369108],[631332,2368698],[632100,2368350]],"ago":[]};
// What we see on the ride. u: how far along, area: which place we are in.
const RIDE=[
  {u:0,area:'uka',well:'We land high on the Koʻolau. Leaves catch us, and we drip down softly.',sick:'We land high on the Koʻolau. The ground is bare, so we slide fast and pick up mud!'},
  {u:.2,area:'kahawai',well:'Into the kahawai! The loʻi slow us down and let the mud settle.',sick:'Into the kahawai! Nothing slows us down. More mud!'},
  {u:.47,area:'nui',well:'Kawainui is wide and calm. Fish swim past us.',sick:'Kawainui is full of weeds. We squeeze through.'},
  {u:.68,area:'town',well:'Past our town. Rain gardens and trees are drinking too.',sick:'Past our town. Rain rushes off the roofs and roads and joins us.'},
  {u:.88,area:'kai',well:'Kai! We reach the bay clean and clear.',sick:'Kai! We bring the mud with us into the bay.'}
];
// Real clearing work in Kailua. Tap each piece to clear it. at: where the pieces sit (approximate). m: the piece, after: what is left when it is cleared.
const SITES={
  auwai:{area:'kahawai',n:'Blocked ʻauwai',e:'a water ditch',m:'rubble',after:'s3',at:[[628330,2363640],[628440,2363700],[628520,2363800],[628560,2363930]],do:'Tap each blockage to clear it.',
    done:'The ʻauwai is open!',t:'An ʻauwai carries stream water to the loʻi, then gives it back to the stream.',real:'In 2025, Hoʻokuaʻāina asked the State to reopen an old ʻauwai in Maunawili. Kalo could grow there again.',ask:'Why does the water have to go back to the stream?'},
  gate:{area:'kahawai',n:'Water diversion',e:'a gate that sends water away',m:'gate',after:'gate2',at:[[628800,2361950]],do:'Tap the gate to share the water.',
    done:'The water is shared!',t:'Now some water stays in the stream and some still goes to the farms.',real:'A ditch has carried Maunawili water to Waimānalo since 1878. Farmers there need water too.',ask:'What is a fair way to share water?'},
  dump:{area:'nui',n:'Illegal dump',e:'rubbish by the marsh',m:'trash',after:'s3',at:[[627880,2366120],[627910,2366300],[627960,2366480],[628010,2366660],[628070,2366840]],do:'Tap each pile to clear it.',
    done:'The dump is gone!',t:'Rain washes oil and rubbish from dumps into the marsh. Now the rain runs clean.',real:'People have dumped rubbish along Kapaʻa Quarry Road for years, right beside Kawainui.',ask:'Where should our rubbish go? If you see a dump, do not touch it. Tell a grown-up.'},
  mangrove:{area:'nui',n:'Mangrove',e:'weeds that block the stream',m:'mangrove',after:'makaloa',at:[[629640,2366275],[629780,2366262],[629917,2366257],[630040,2366155],[630145,2366059]],do:'Tap each mangrove to pull it out.',
    done:'The stream can flow!',t:'Mangrove is not from Hawaiʻi. Its roots clog the stream and crowd out the birds. Native plants can grow here now.',real:'In 2026, the State and Hui o Koʻolaupoko began pulling mangrove along Kawainui Stream.',ask:'What could we plant so the mangrove does not come back?'},
  pipes:{area:'town',n:'Leaking pipes',e:'sewer pipes',m:'leak',after:'patch',at:[[630010,2367820],[630150,2367640],[630300,2367440]],do:'Tap each leak to seal it.',
    done:'No more leaks!',t:'Everyone needs a safe place for dirty water. When rain gets into sewer pipes, there is too much to clean and some spills out.',real:'Heavy rain led to spills at the Kailua treatment plant in 2025 and 2026. The City is making repairs.',ask:'How could rain gardens help the pipes?'}
};

// The island around Kailua. You can look, but the game is played only inside Kailua.
const NEIGHBORS=[
  {n:'Kāneʻohe',e:'our neighbor',at:[624300,2367600],s:'isle',t:'Kāneʻohe is the ahupuaʻa next door. The same mountains catch rain for both of us, and the same sea touches both our shores.'},
  {n:'Waimānalo',e:'our neighbor',at:[633300,2360300],s:'clear',t:'Waimānalo is the ahupuaʻa next door. Some water from Maunawili goes there and helps farmers grow food.'},
  {n:'Honolulu',e:'over the mountain',at:[621300,2359300],s:'isle',t:'Honolulu is on the other side of the Koʻolau. We share the ridge. Rain that lands up there can run down either side.'},
  {n:'Waikīkī',e:'over the mountain',at:[627000,2356200],s:'isle',t:'The ahupuaʻa of Waikīkī is on the other side of the Koʻolau. It reaches all the way up to the ridge we share.'}
];
const MOKU=[
  {n:'Koʻolaupoko',at:[618300,2371800],t:'Kailua is in this moku. So are Kāneʻohe, Waimānalo and other ahupuaʻa along this coast.'},
  {n:'Koʻolauloa',at:[608600,2390500],t:'The next moku up the windward coast.'},{n:'Waialua',at:[594500,2383500],t:'The moku of the north shore.'},
  {n:'Waiʻanae',at:[584000,2371500],t:'The moku on the leeward side, below Kaʻala, the tallest mountain on Oʻahu.'},{n:'ʻEwa',at:[602500,2366500],t:'The moku around Puʻuloa, which many people call Pearl Harbor.'},{n:'Kona',at:[622800,2353600],t:'The moku on the other side of the Koʻolau from Kailua. Honolulu and Waikīkī are here.'}
];
// How Kailua is tied to the rest of Oʻahu. path: east, north, height in metres. Drawn to show the idea, not exact routes.
const LINKS=[
  {id:'rain',n:'Wind and rain',c:'#ffffff',s:'rainlink',t:'Trade winds blow in from the sea. The Koʻolau push the wet air up, and it turns to rain. One ridge brings rain to many ahupuaʻa.',ask:'If the forest is healthy on both sides of the ridge, who gets more clean water?',
    path:[[[637500,2371500,900],[631500,2366000,1700],[627200,2360800,1500]],[[632000,2378500,900],[626000,2372500,1700],[621200,2365300,1500]],[[643500,2365500,900],[638000,2361500,1500],[633500,2357800,1100]],[[626500,2386500,900],[620500,2380000,1700],[615000,2373800,1500]]]},
  {id:'oopu',n:'ʻOʻopu',c:'#ffd23c',s:'oopulink',t:'Baby ʻoʻopu wash down the stream and out to sea. Months later they come in from the sea and climb a stream to grow up.',ask:'What happens to ʻoʻopu if a stream is blocked or muddy?',
    path:[[[630300,2368900,150],[634500,2371500,700],[638500,2366500,700],[636300,2361200,150]],[[630300,2368900,150],[633800,2374200,900],[627800,2376200,900],[622600,2371600,150]]]},
  {id:'aeo',n:'Aeʻo',c:'#ff9d7a',s:'aeolink',t:'Aeʻo fly from one wetland to another to find food and nest. Kawainui is one of the places they need.',ask:'Why do birds need more than one healthy wetland?',
    path:[[[628900,2366500,200],[628500,2368800,1500],[629500,2370900,200]],[[628900,2366500,200],[626000,2369800,2000],[622800,2369900,200]]]},
  {id:'wai',n:'Shared water',c:'#5fd0ff',s:'clear',t:'Since 1878, a ditch has carried water from Maunawili to farms in Waimānalo. What we do with water here changes life next door.',ask:'What is a fair way to share water?',
    path:[[[628800,2361950,300],[631200,2361600,1100],[633800,2360400,200]]]}
];
