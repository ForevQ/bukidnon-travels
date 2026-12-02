export type Category =
  | "Mountains"
  | "Waterfalls"
  | "Lakes & Rivers"
  | "Adventure"
  | "Culture & Heritage"
  | "Countryside";

export interface Destination {
  id: string;
  name: string;
  location: string;
  category: Category;
  image: string;
  /** Replaces the place name as the image's alt text when the image needs a description. */
  imageAlt?: string;
  /** CSS object-position for the cover image, where the default centre crop cuts the subject. */
  imagePosition?: string;
  /** Extra photos shown in the details view; the cover image is always shown first. */
  gallery?: { src: string; alt: string }[];
  tagline: string;
  description: string;
  highlights: string[];
  bestTime: string;
  idealFor: string;
  elevation?: string;
}

export const categories: ("All" | Category)[] = [
  "All",
  "Mountains",
  "Waterfalls",
  "Lakes & Rivers",
  "Adventure",
  "Culture & Heritage",
  "Countryside",
];

export const destinations: Destination[] = [
  {
    id: "dahilayan",
    name: "Dahilayan Adventure Park",
    location: "Manolo Fortich",
    category: "Adventure",
    image: "/images/dahilayan.jpg",
    tagline: "Ziplines, forest luges, and cool pine-scented air.",
    description:
      "Bukidnon's adventure capital sits in a fragrant pine forest in the highlands of Manolo Fortich. Soar through the canopy on one of Asia's longest dual ziplines, race down the winding Forest Luge, or take on the Mountain Coaster. Next door, Dahilayan Forest Park adds an alpine slide, ATV trails, mini golf, and restaurants with sweeping views of the mountains.",
    highlights: [
      "Dual zipline over the pine forest",
      "Forest Luge and Mountain Coaster",
      "Dahilayan Forest Park and ATV trails",
    ],
    bestTime: "November to May, on clear mornings",
    idealFor: "Families, thrill-seekers, and weekend groups",
  },
  {
    id: "kitanglad",
    name: "Mount Kitanglad Range Natural Park",
    location: "Malaybalay, Impasug-ong, Lantapan, Sumilao & Libona",
    category: "Mountains",
    image: "/images/kitanglad-range.jpg",
    tagline: "A rainforest sanctuary and the fourth-highest peak in the Philippines.",
    description:
      "Rising to 2,899 meters, Mount Kitanglad anchors one of the Philippines' most important mountain ecosystems. Its mossy forests shelter rare birds, orchids, and the giant Rafflesia, while the range forms part of the ancestral domain of the Higaonon, Talaandig, and Bukidnon peoples. Climbs are challenging, deeply rewarding, and always done with local guides.",
    highlights: [
      "Fourth-highest mountain in the Philippines",
      "Mossy rainforest and rare wildlife",
      "Ancestral domain of three indigenous peoples",
    ],
    bestTime: "December to May, when trails are drier",
    idealFor: "Experienced hikers and birdwatchers",
    elevation: "2,899 MASL",
  },
  {
    id: "dulang-dulang",
    name: "Mount Dulang-Dulang",
    location: "Lantapan",
    category: "Mountains",
    image: "/images/dulang-dulang.jpg",
    tagline: "The 2,941-meter roof of Bukidnon and second-highest peak in the country.",
    description:
      "Known to many as 'D2,' Mount Dulang-Dulang is the highest point of the Kitanglad Range and the second-highest mountain in the Philippines. The multi-day climb passes through montane forest, bamboo, and mossy ridges before opening onto a summit of sea of clouds and endless Mindanao horizons. It is a serious trek that demands preparation, permits, and a local guide.",
    highlights: [
      "Second-highest summit in the Philippines",
      "Sea of clouds and 360-degree highland views",
      "Multi-day wilderness camping experience",
    ],
    bestTime: "February to May for clearer summit skies",
    idealFor: "Seasoned mountaineers",
    elevation: "2,941 MASL",
  },
  {
    id: "panimahawa",
    name: "Panimahawa Ridge",
    location: "Impasug-ong",
    category: "Mountains",
    image: "/images/panimahawa.jpg",
    tagline: "Rolling ridges, sunrise clouds, and front-row views of Mount Kitanglad.",
    description:
      "Panimahawa Ridge is the gentle giant of Bukidnon hiking. At about 870 meters, its grassy slopes are friendly to beginners yet dramatic enough for seasoned photographers. Hikers come for the sunrise, when clouds gather in the valleys and the Kitanglad Range glows across the horizon. It is also a favorite for overnight camping under wide, starry skies.",
    highlights: [
      "Sunrise above a sea of clouds",
      "Beginner-friendly ridge hike",
      "Camping with Kitanglad Range views",
    ],
    bestTime: "Early morning, November to May",
    idealFor: "Day hikers, campers, and photographers",
    elevation: "870 MASL",
  },
  {
    id: "kalatungan",
    name: "Mount Kalatungan",
    location: "Pangantucan",
    category: "Mountains",
    image: "/images/kalatungan.jpg",
    tagline: "A sacred southern range famous for its fiery sunrises.",
    description:
      "The Kalatungan Range rises over southern Bukidnon in a wall of emerald ridges and mossy forest. Its summit is one of the highest in the Philippines, and the climb rewards trekkers with a spectacular sunrise above a rolling ocean of clouds. The mountain is also a cultural landscape, sacred to indigenous communities who have cared for these forests for generations.",
    highlights: [
      "Sunrise above a sea of clouds",
      "Old-growth and mossy forest trails",
      "Sacred indigenous cultural landscape",
    ],
    bestTime: "December to May, start before dawn for sunrise",
    idealFor: "Trekkers and culture-minded adventurers",
    elevation: "Over 2,800 MASL",
  },
  {
    id: "musuan",
    name: "Musuan Peak (Mount Calayo)",
    location: "Maramag",
    category: "Mountains",
    image: "/images/musuan.jpg",
    tagline: "An active volcano with a short, rewarding climb and a thrilling zipline.",
    description:
      "Musuan Peak, also called Mount Calayo, is an active volcano rising beside the Central Mindanao University campus in Maramag. A short but steep trail leads to a crater rim with wide views over Bukidnon's farms and valleys. At the foot of the mountain, visitors can ride a zipline, explore the botanical area, and learn about the volcano's geology.",
    highlights: [
      "Crater-rim views over central Mindanao",
      "Zipline at the mountain base",
      "Botanical and zoological garden nearby",
    ],
    bestTime: "Morning, especially in the dry season",
    idealFor: "Families and casual hikers",
    elevation: "646 MASL",
  },
  {
    id: "lake-apo",
    name: "Lake Apo",
    location: "Valencia City",
    category: "Lakes & Rivers",
    image: "/images/lake-apo.jpg",
    tagline: "A peaceful crater lake with green water and mountain reflections.",
    description:
      "Tucked into the hills of Barangay Guinoyoran, Lake Apo is a 24-hectare crater lake about 640 meters above sea level. Its calm green water and surrounding forest make it a favorite for kayaking, bamboo raft rides, fishing, and slow picnics. The lake was once recognized as the cleanest inland body of water in Northern Mindanao.",
    highlights: [
      "Kayaking and floating bamboo raft rides",
      "Lakeside cottages and picnic areas",
      "Cool highland setting at 640 meters",
    ],
    bestTime: "Year-round; mornings are calmest",
    idealFor: "Families, couples, and laid-back travelers",
    elevation: "640 MASL",
  },
  {
    id: "pulangi",
    name: "Pulangi River",
    location: "Valencia City & Quezon",
    category: "Lakes & Rivers",
    image: "/images/pulangi-river.jpg",
    tagline: "Bukidnon's great river, carving through canyons and wild rapids.",
    description:
      "The Pulangi is the lifeblood of Bukidnon, flowing from the central highlands toward the Mindanao River. Along its course are deep canyons, rocky rapids, and quiet stretches framed by forest and farmland. Depending on the season and your guide, the river offers tubing, kayaking, rafting, and rappelling adventures.",
    highlights: [
      "River tubing, kayaking, and rafting",
      "Dramatic canyon scenery",
      "Rappelling and riverside picnics",
    ],
    bestTime: "Dry season for calmer water activities",
    idealFor: "Adventure groups and nature lovers",
  },
  {
    id: "blue-water-cave",
    name: "Blue Water Cave",
    location: "San Jose, Quezon",
    category: "Adventure",
    image: "/images/pulangi-blue-cave.jpg",
    tagline: "A hidden cave pool glowing with impossibly blue water.",
    description:
      "Blue Water Cave is one of Bukidnon's most enchanting off-the-beaten-path escapes. A roughly 25-minute trek from the highway leads through hills and forest to a limestone cave with crystal-clear blue water that flows out to a nearby river. Visitors can swim in the cool pool, but a local guide is essential for the approach and changing water conditions.",
    highlights: [
      "Striking blue cave pool",
      "Scenic trek through hills and forest",
      "River connection and limestone scenery",
    ],
    bestTime: "Dry months, when the water is clearest",
    idealFor: "Trekkers and strong swimmers",
  },
  {
    id: "alalum-falls",
    name: "Alalum Falls",
    location: "Sumilao",
    category: "Waterfalls",
    image: "/images/alalum-falls.jpg",
    tagline: "A graceful curtain of water in a cool, forested gorge.",
    description:
      "Alalum Falls is one of Bukidnon's best-loved waterfall escapes. Reached by a walk through farmland and forest, the falls spill into a refreshing natural pool framed by green cliffs. It is an easy half-day adventure from the Sayre Highway and a favorite stop for travelers making their way through northern Bukidnon.",
    highlights: [
      "Natural swimming pool",
      "Short trek through countryside and forest",
      "Easy side trip from the Sayre Highway",
    ],
    bestTime: "Morning, after light rains for stronger flow",
    idealFor: "Families and waterfall chasers",
  },
  {
    id: "malingon-falls",
    name: "Malingon Falls",
    location: "Valencia City",
    category: "Waterfalls",
    image: "/images/malingon-falls.jpg",
    tagline: "A quiet forest cascade near the foot of Mount Nebo.",
    description:
      "Malingon Falls is a hidden gem within the Mountain View College area in Valencia City. Surrounded by trees and the cool foothills of Mount Nebo, the waterfall offers a quieter alternative to Bukidnon's better-known cascades. It pairs well with a visit to Valencia's farms, springs, and Lake Apo.",
    highlights: [
      "Quiet forest setting",
      "Cool foothill microclimate",
      "Easy add-on to a Valencia countryside tour",
    ],
    bestTime: "Morning, during the wet or early dry season",
    idealFor: "Nature lovers and slow travelers",
  },
  {
    id: "kalatungan-falls",
    name: "Kalatungan Falls",
    location: "Kalatungan Range, Southern Bukidnon",
    category: "Waterfalls",
    image: "/images/kalatungan-falls.jpg",
    tagline: "Wild cascades tumbling through the southern highlands.",
    description:
      "The forests of the Kalatungan Range hide several beautiful waterfalls, fed by mountain springs and frequent highland rains. These cascades are less developed than the province's famous attractions, which is exactly their charm: clear pools, dense greenery, and the feeling of having a piece of Bukidnon wilderness to yourself.",
    highlights: [
      "Off-the-beaten-path waterfall country",
      "Lush southern highland forest",
      "Combine with a Kalatungan trek",
    ],
    bestTime: "After light rains, with a local guide",
    idealFor: "Explorers and trekkers",
  },
  {
    id: "communal-ranch",
    name: "Communal Ranch",
    location: "Impasug-ong",
    category: "Countryside",
    image: "/images/communal-ranch.jpg",
    tagline: "Rolling 'Marlboro Country' pastures and horseback rides beneath Kitanglad.",
    description:
      "Spread over hundreds of hectares in Impasug-ong, Communal Ranch is often called the 'New Zealand of Bukidnon' for its open grasslands, cool air, and cinematic mountain backdrop. Visitors come for horseback riding, a heart-shaped pond, short hikes, fishing, and camping. Sunrise and late afternoon paint the hills in soft gold, making it one of the province's most romantic spots.",
    highlights: [
      "Horseback riding over rolling hills",
      "Heart-shaped pond and photo spots",
      "Camping with mountain views",
    ],
    bestTime: "Late afternoon to sunset, November to May",
    idealFor: "Couples, families, and photographers",
  },
  {
    id: "pineapple-plantation",
    name: "Del Monte Pineapple Plantation & Camp Philips",
    location: "Manolo Fortich",
    category: "Countryside",
    image: "/images/pineapple-fields.jpg",
    tagline: "Endless pineapple fields that earned Bukidnon its sweetest nickname.",
    description:
      "Bukidnon is the 'Food Basket of Mindanao,' and nowhere is that more visible than the vast Del Monte pineapple plantation in Manolo Fortich. Orderly rows of spiky green plants roll across the hills toward the Kitanglad Range. Stop at Camp Philips for a park, local products, and fresh pineapple treats before continuing to Dahilayan.",
    highlights: [
      "One of the world's largest pineapple plantations",
      "Camp Philips park and pasalubong stops",
      "Scenic highland farm roads",
    ],
    bestTime: "Year-round; clearest views in the dry season",
    idealFor: "Road trippers and food lovers",
  },
  {
    id: "monastery",
    name: "Monastery of the Transfiguration",
    location: "Malaybalay City",
    category: "Culture & Heritage",
    image: "/images/monastery.jpg",
    tagline: "A pyramid-shaped chapel, Benedictine silence, and Monk's Blend coffee.",
    description:
      "Designed by National Artist Leandro Locsin, the Monastery of the Transfiguration is a masterpiece of modern Filipino architecture set among rice fields and hills. Benedictine monks maintain the peaceful complex, where visitors come to reflect, attend prayers, and buy the monastery's well-loved Monk's Blend coffee and other local products.",
    highlights: [
      "Leandro Locsin pyramid-shaped chapel",
      "Peaceful Benedictine monastery grounds",
      "Monk's Blend coffee and local products",
    ],
    bestTime: "Weekday mornings for quiet reflection",
    idealFor: "Architecture fans and contemplative travelers",
  },
  {
    id: "kaamulan-park",
    name: "Kaamulan Park",
    location: "Malaybalay City",
    category: "Culture & Heritage",
    image: "/images/kaamulan-park.jpg",
    tagline: "The cultural heart of Bukidnon and home of the Kaamulan Festival.",
    description:
      "Kaamulan Park is a green open space in the provincial capitol complex and the stage for Bukidnon's most important cultural celebration. Every year from the second half of February to March 10, the park comes alive with street dancing, rituals, music, and the regalia of the seven indigenous tribes. Outside festival season, it is a relaxed place for a stroll and horseback rides.",
    highlights: [
      "Home of the Kaamulan Festival",
      "Traditional houses and cultural displays",
      "Horse riding and open green spaces",
    ],
    bestTime: "Mid-February to March 10 for the festival",
    idealFor: "Culture seekers and families",
  },
  {
    id: "kampo-juan",
    name: "Kampo Juan Eco-Adventure Farm",
    location: "Libona",
    category: "Adventure",
    image: "/images/kampo-juan.jpg",
    tagline: "A heritage farm with a hanging bridge and a famous bike zipline.",
    description:
      "Kampo Juan combines Bukidnon farm life with light adventure. Set in a cool pocket of Libona, the eco-farm is known for its hanging bridge, heritage house, and the unusual bike zipline that sends riders pedaling above the trees. It is an easy, family-friendly stop on the Cagayan de Oro–Bukidnon route.",
    highlights: [
      "Bike zipline above the trees",
      "Hanging bridge and heritage house",
      "Farm-to-table countryside setting",
    ],
    bestTime: "Weekends and dry-season afternoons",
    idealFor: "Families and first-time adventurers",
  },
  {
    id: "atugan-bridge",
    name: "Atugan Bridge",
    location: "Atugan Canyon, Bukidnon",
    category: "Adventure",
    image: "/images/atugan-bridge.jpg",
    tagline: "One of the highest bridges in the Philippines, spanning a deep canyon.",
    description:
      "Atugan Bridge soars about 64.5 meters above the Atugan River, making it the highest bridge in Bukidnon and one of the highest in the country. The crossing offers dramatic views of the canyon below and is a memorable landmark on the Cagayan de Oro–Davao route. Nearby river sections are popular for guided rappelling and canyoning.",
    highlights: [
      "About 64.5 meters above the river",
      "Dramatic canyon viewpoints",
      "Rappelling and canyoning nearby",
    ],
    bestTime: "Daylight hours for the best canyon views",
    idealFor: "Road trippers and adventure groups",
    elevation: "64.5 m bridge height",
  },
  {
    id: "mangima-canyon",
    name: "Mangima Canyon",
    location: "Manolo Fortich",
    category: "Adventure",
    image: "/images/mangima-canyon.jpg",
    tagline: "A deep green canyon and viewpoint along the Sayre Highway.",
    description:
      "Mangima Canyon cuts a dramatic green gash through the highlands of Manolo Fortich. The Sitio Angeles viewpoint reveals layered ridges, forest, and the winding river far below. It is a quick but memorable stop on the way to Dahilayan, especially when afternoon clouds drift through the gorge.",
    highlights: [
      "Roadside canyon viewpoint",
      "Lush ridgelines and river far below",
      "Easy stop en route to Dahilayan",
    ],
    bestTime: "Morning to early afternoon for clearer views",
    idealFor: "Photographers and road trippers",
  },
  {
    id: "miabo-cave",
    name: "Miabo Cave",
    location: "New Kidapawan, Kibawe",
    category: "Adventure",
    image: "/images/miabo-cave.jpg",
    imageAlt:
      "Aerial view of the Miabo Cave pools in Kibawe, Bukidnon, with water falling from the cave mouth into the upper pool",
    imagePosition: "50% 20%",
    gallery: [
      {
        src: "/images/miabo-cave-2.jpg",
        alt: "The two turquoise pools at Miabo Cave seen from above, ringed by rock ledges and forest",
      },
      {
        src: "/images/miabo-cave-3.jpg",
        alt: "Water cascading over the mossy stone wall of a pool at Miabo Cave, under a shade net",
      },
      {
        src: "/images/miabo-cave-4.jpg",
        alt: "Clear, still water in one of the pools at Miabo Cave, with a tree at the edge and shade netting above",
      },
      {
        src: "/images/miabo-cave-5.jpg",
        alt: "The main pool at Miabo Cave, with a small waterfall spilling into it from a rock ledge",
      },
      {
        src: "/images/miabo-cave-6.jpg",
        alt: "The pool at Miabo Cave seen through the trees from the path",
      },
    ],
    tagline: "A waterfall inside a five-layered cave, with cold pools at its mouth.",
    description:
      "Miabo Cave (also spelled Miyabo) sits in Sitio Kisulop, Barangay New Kidapawan, in the southern Bukidnon town of Kibawe. Water flows out of a small cave in the rock face and spills down a series of ledges — locals say the name comes from the Bisaya word 'miyabo,' meaning 'to pour into.' The site opened to the public in July 2020 as Kibawe's first eco-tourism spot and is now known as the Miabo Cave and Refreshment Pool. The cave interior is off-limits, but its cold, clear water fills a set of swimming pools at the cave mouth, with cottages, a small store, and a fishpond beside them. Entrance was PHP 15 for adults and PHP 10 for children, seniors, and PWDs as of March 2024.",
    highlights: [
      "Waterfall cascading through a five-layered cave",
      "Cold swimming pools at the cave mouth",
      "Cottages, fishing pond, and free parking",
    ],
    bestTime: "Year-round; mornings are quieter than midday",
    idealFor: "Families, swimmers, and casual explorers",
  },
];

export const moreGems: Destination[] = [
  {
    id: "limunsudan-falls",
    name: "Limunsudan (Mindamora) Falls",
    location: "Malitbog",
    category: "Waterfalls",
    image: "/images/gem-limunsudan-falls.jpg",
    imageAlt: "Limunsudan Falls, a tall two-tier waterfall cascading down a mossy cliff",
    tagline: "The Philippines' second-highest waterfall — an 870-foot double plunge.",
    description:
      "Tucked in the forested highlands of Malitbog, Limunsudan (Mindamora) Falls is one of the country's most spectacular cascades — a towering two-tier plunge of roughly 870 feet that thunders down a sheer, mossy cliff. The lower tier gathers in deep, cold pools where visitors can swim after the steep descent. The climb back out is steep, so go early, bring water, and check conditions with a local guide before heading down.",
    highlights: [
      "870-foot two-tier plunge, among the Philippines' highest",
      "Deep, cold pools at the base for swimming",
      "Mossy cliff and lush forest trail",
    ],
    bestTime: "December to May, on clear days after rain",
    idealFor: "Adventurous hikers and waterfall chasers",
  },
  {
    id: "greek-hills",
    name: "Greek Hills",
    location: "Kitaotao",
    category: "Countryside",
    image: "/images/gem-greek-hills.jpg",
    imageAlt: "Greek Hills highland resort, white-washed villas on a ridge in Kitaotao",
    tagline: "A hillside retreat with villas perched above the Kitanglad highlands.",
    description:
      "Greek Hills is a quiet highland resort in Sinuda, Kitaotao, where white-washed villas and blue-domed buildings stand on a ridge surrounded by pine forest, vegetable gardens, and cool mountain air. It's a restful base for travellers crossing southern Bukidnon — perfect for slow mornings, mountain views, and easy walks to nearby waterfalls and springs.",
    highlights: [
      "White-washed Greek-style villas on a highland ridge",
      "Cool pine air and sweeping mountain views",
      "Easy access to nearby waterfalls and springs",
    ],
    bestTime: "November to April, the cool, dry months",
    idealFor: "Couples and families seeking a quiet retreat",
  },
  {
    id: "tagolwanen-weavers",
    name: "Tagolwanen Women Weavers",
    location: "Lantapan",
    category: "Culture & Heritage",
    image: "/images/gem-tagolwanen-mats.jpg",
    imageAlt: "Hand-woven sedge mats laid out by the Tagolwanen Women Weavers",
    imagePosition: "top",
    tagline: "Hand-woven mats by a community of women artisans.",
    description:
      "The Tagolwanen Women Weavers is a community collective in Lantapan where local women weave traditional sedge (sodsod) mats by hand — an ancestral craft passed down through generations. Visitors can watch the weavers at work, learn the process from harvesting the reeds to the finishing patterns, and take home an authentic, naturally-dyed mat as a meaningful piece of Bukidnon craft.",
    highlights: [
      "Hand-woven sodsod sedge mats by local women",
      "Watch the full weaving process, from reed to finished mat",
      "Authentic, naturally-dyed souvenirs",
    ],
    bestTime: "Year-round; weekdays are best for a live weaving session",
    idealFor: "Culture lovers and craft enthusiasts",
  },
  {
    id: "hobbit-houses",
    name: "Hobbit Houses",
    location: "Malaybalay City",
    category: "Adventure",
    image: "/images/gem-hobbit-houses.jpg",
    imageAlt: "Hobbit-style houses tucked into a highland eco-farm in Malaybalay",
    tagline: "Seven hobbit-style houses tucked into a highland eco-farm.",
    description:
      "At the Mt. Kitanglad Agro-Eco Farm in Imbayao, Malaybalay City, seven charming hobbit houses — round, earth-sheltered dwellings with curved roofs — are tucked into a pine-cooled hillside. A modest entrance fee lets you wander the farm, take photos, and experience a whimsical stay in the highlands, with the Kitanglad range rising behind the property.",
    highlights: [
      "Seven earth-sheltered hobbit-style houses",
      "Photo-worthy, storybook setting in the highlands",
      "Part of a working agro-eco farm",
    ],
    bestTime: "October to March, when the highlands are coolest",
    idealFor: "Families, photographers, and anyone who loves quirky stays",
  },
  {
    id: "ultra-winds",
    name: "Ultra Winds Mountain Resort",
    location: "Baungon",
    category: "Adventure",
    image: "/images/gem-ultra-winds.jpg",
    imageAlt: "Ultra Winds Mountain Resort infinity pool above the Bukidnon highlands",
    tagline: "An adults-only infinity pool perched above the Bukidnon highlands.",
    description:
      "Ultra Winds Mountain Resort in Baungon is a grown-ups-only escape built around a spectacular infinity pool that spills toward the horizon above a sea of green. Beyond the pool, the resort offers ziplining, hiking trails, and quiet spots to watch the clouds roll over the mountains — a perfect overnight stop between Cagayan de Oro and the southern highlands.",
    highlights: [
      "Infinity pool with panoramic highland views",
      "Zipline and hiking trails on site",
      "Adults-only, quiet mountain atmosphere",
    ],
    bestTime: "November to April, on clear afternoons",
    idealFor: "Couples and relaxed nature getaways",
  },
  {
    id: "nasuli-spring",
    name: "Nasuli Spring",
    location: "Malaybalay City",
    category: "Lakes & Rivers",
    image: "/images/gem-nasuli-spring.jpg",
    imageAlt: "Nasuli Spring, a cold natural pool fed by a highland spring",
    tagline: "A cold natural spring for a refreshing highland swim.",
    description:
      "Nasuli Spring in Barangay Bangcud, Malaybalay City, is a naturally cool spring that feeds a shallow, tree-shaded pool — a beloved local swimming spot when the highland heat builds. The cold, clear water stays refreshing year-round, making it a simple, unpretentious stop along the Sayre Highway for a quick dip and a picnic under the trees.",
    highlights: [
      "Naturally cold, clear spring water",
      "Shaded pool for swimming and picnics",
      "Easy roadside stop near the Sayre Highway",
    ],
    bestTime: "Year-round; midday swims are most refreshing",
    idealFor: "Road-trippers and families on a hot day",
  },
  {
    id: "kibalabag-falls",
    name: "Kibalabag Falls",
    location: "Malaybalay City",
    category: "Waterfalls",
    image: "/images/gem-kibalabag-falls.jpg",
    imageAlt: "Kibalabag Falls, a waterfall in the forests above Malaybalay",
    tagline: "A three-falls trek through the forests above Malaybalay.",
    description:
      "Kibalabag Falls anchors a rewarding waterfall trek on the forested slopes above Malaybalay, where the trail links Kibalabag with its neighbours Dumagongdong and Katihan. Each fall cascades into a cold, clear pool, and the hike through banana groves and forest makes it a favourite for adventure-minded visitors — pack grippy shoes and a change of clothes.",
    highlights: [
      "Trek linking Kibalabag, Dumagongdong and Katihan falls",
      "Cold, clear pools at each waterfall",
      "Forest trail with banana groves and streams",
    ],
    bestTime: "December to May, on dry days",
    idealFor: "Hikers and waterfall trekkers",
  },
  {
    id: "sagumata-kimatahay",
    name: "Sagumata & Kimatahay Falls",
    location: "Valencia City",
    category: "Waterfalls",
    image: "/images/gem-sagumata-falls.jpg",
    imageAlt: "Sagumata Falls, a tiered waterfall in the forests above Valencia City",
    tagline: "A steep, rewarding trail to twin waterfalls in the Valencia highlands.",
    description:
      "Sagumata and Kimatahay Falls are a pair of cascades in the forested hills above Valencia City, reached by a steep but satisfying trail. Sagumata drops in tiers into deep pools, while the neighbouring Kimatahay offers its own quiet setting — a modest entrance fee and a descent that rewards the effort with cold, clear water and a peaceful forest atmosphere.",
    highlights: [
      "Two waterfalls — Sagumata and Kimatahay",
      "Steep, adventurous descent through the forest",
      "Deep, clear pools for swimming",
    ],
    bestTime: "December to May, on dry days",
    idealFor: "Adventurous hikers",
  },
  {
    id: "kiokong-wall",
    name: "Kiokong White Rock Wall",
    location: "Dangcagan",
    category: "Adventure",
    image: "/images/gem-kiokong-wall.jpg",
    imageAlt: "The Kiokong White Rock Wall, a towering limestone climbing wall",
    tagline: "A towering limestone wall with 200+ climbing routes.",
    description:
      "The Kiokong White Rock Wall in Dangcagan is a dramatic limestone face rising 100 to 500 feet above the forest — one of Bukidnon's standout climbing destinations. With more than 200 routes for beginners and experienced climbers alike, it draws climbers from across Mindanao, and the surrounding pine and farm country makes a beautiful setting even for spectators.",
    highlights: [
      "200+ climbing routes on a limestone wall",
      "Wall heights from 100 to 500 feet",
      "Climbs for beginners and experienced climbers",
    ],
    bestTime: "December to April, the driest months",
    idealFor: "Rock climbers and adventure seekers",
  },
  {
    id: "overview-park",
    name: "Overview Nature & Culture Park",
    location: "Quezon",
    category: "Countryside",
    image: "/images/gem-overview-park.jpg",
    imageAlt: "Overview Nature and Culture Park viewpoint over the Bukidnon highlands",
    tagline: "A free roadside viewpoint over the Bukidnon highlands.",
    description:
      "Overview Nature & Culture Park in Kipolot, Quezon, is a free, easy-to-reach viewpoint right off the highway — the classic photo stop on the drive through Bukidnon. From the terrace you get a sweeping panorama of the surrounding highlands, and the park's sculptures by noted Filipino artist Kublai Millan add a cultural touch, making it a quick, rewarding break between destinations.",
    highlights: [
      "Free panoramic highland viewpoint off the highway",
      "Sculptures by artist Kublai Millan",
      "Quick, easy photo stop on the Bukidnon route",
    ],
    bestTime: "Year-round; late afternoons for golden-hour views",
    idealFor: "Road-trippers and photographers",
  },
  {
    id: "kumaykay-river-farm",
    name: "Kumaykay River Farm",
    location: "Pangantucan",
    category: "Countryside",
    image: "/images/gem-kumaykay-river-farm.jpg",
    imageAlt: "Kumaykay River Farm, a riverside farm retreat in the Dahilayan highlands",
    tagline: "A riverside farm retreat with swimming, fishing and serenity.",
    description:
      "Kumaykay River Farm in the Dahilayan-Pangantucan highlands is a simple, tranquil riverside farm where visitors can swim in the cool river, fish, and unwind in huts along the water. A modest entrance fee grants access to the farm, making it an unpretentious escape from the crowds — a peaceful stop for families and anyone wanting to slow down in the highland countryside.",
    highlights: [
      "Swimming and fishing in a cool river",
      "Farm huts along the water for relaxing",
      "Quiet, uncrowded countryside setting",
    ],
    bestTime: "November to April, the cool dry months",
    idealFor: "Families and nature lovers",
  },
  {
    id: "mount-capistrano",
    name: "Mount Capistrano",
    location: "Bukidnon",
    category: "Mountains",
    image: "/images/gem-mount-capistrano.jpg",
    imageAlt: "Mount Capistrano, a limestone peak rising above Malaybalay",
    tagline: "A 793-metre limestone day hike above Malaybalay.",
    description:
      "Mount Capistrano is a 793-metre limestone peak rising above Malaybalay City — a popular, accessible day hike that climbs through forest to rocky ledges and sweeping views of the city and the surrounding highlands. The summit area is a favourite for sunrise treks, and the relatively short climb makes it a great introduction to Bukidnon's mountains.",
    highlights: [
      "793-metre limestone summit",
      "Sweeping views over Malaybalay and the highlands",
      "Short, accessible day hike",
    ],
    bestTime: "November to May, on clear mornings",
    idealFor: "Beginner to intermediate hikers",
    elevation: "793 MASL",
  },
];

export const tribes = [
  "Bukidnon",
  "Higaonon",
  "Talaandig",
  "Manobo",
  "Matigsalug",
  "Tigwahanon",
  "Umayamnon",
];

export const experiences = [
  {
    title: "Trek the Kitanglad Range",
    image: "/images/kitanglad-park.jpg",
    text: "Climb the Philippines' second- and fourth-highest peaks with local guides, and camp above a sea of clouds.",
    icon: "mountain",
  },
  {
    title: "Chase wild waterfalls",
    image: "/images/alalum-falls.jpg",
    text: "From Alalum to Malingon and Kalatungan, Bukidnon's cascades reward every muddy trail with a cold, clear pool.",
    icon: "waves",
  },
  {
    title: "Ride across the ranch",
    image: "/images/communal-ranch-2.jpg",
    text: "Saddle up at Communal Ranch and gallop over rolling pastures with the Kitanglad skyline for company.",
    icon: "compass",
  },
  {
    title: "Taste highland coffee",
    image: "/images/monastery-commons.jpg",
    text: "Slow down at the Monastery of the Transfiguration with a cup of Monk's Blend and warm Bukidnon hospitality.",
    icon: "coffee",
  },
];

export const itinerary = [
  {
    day: "Day 1",
    title: "Malaybalay heritage & highland calm",
    stops: [
      {
        time: "08:00",
        title: "Arrive from Cagayan de Oro",
        text: "Travel by bus or van through the Sayre Highway, watching the lowlands rise into cool pine and farm country.",
      },
      {
        time: "10:30",
        title: "Monastery of the Transfiguration",
        text: "Visit Locsin's pyramid chapel, walk the quiet grounds, and take home a pack of Monk's Blend coffee.",
      },
      {
        time: "13:00",
        title: "Highland lunch in Malaybalay",
        text: "Try local dishes made with Bukidnon pineapple, vegetables, and freshly brewed highland coffee.",
      },
      {
        time: "15:30",
        title: "Kaamulan Park & Provincial Capitol",
        text: "Stroll the cultural park, see traditional structures, and enjoy the cool afternoon in the city.",
      },
    ],
  },
  {
    day: "Day 2",
    title: "Impasug-ong ridges & Dahilayan thrills",
    stops: [
      {
        time: "05:30",
        title: "Sunrise at Panimahawa Ridge",
        text: "Hike in the dark with a guide and watch dawn spill over the Kitanglad Range and the sea of clouds.",
      },
      {
        time: "09:00",
        title: "Breakfast & horseback at Communal Ranch",
        text: "Ride across the rolling pastures, visit the heart-shaped pond, and take your time with the views.",
      },
      {
        time: "13:00",
        title: "Pineapple country & Camp Philips",
        text: "Drive through Del Monte's geometric fields and stop for local snacks and pasalubong.",
      },
      {
        time: "15:00",
        title: "Dahilayan Adventure Park",
        text: "End the day with the dual zipline, Forest Luge, or a relaxed coffee among the pines.",
      },
    ],
  },
  {
    day: "Day 3",
    title: "Valencia lakes & southern Bukidnon",
    stops: [
      {
        time: "08:30",
        title: "Lake Apo",
        text: "Paddle a kayak or float on a bamboo raft across the crater lake's calm green water.",
      },
      {
        time: "12:00",
        title: "Lakeside lunch",
        text: "Enjoy grilled food and fresh fruit at a cottage while the lake reflects the surrounding hills.",
      },
      {
        time: "14:00",
        title: "Musuan Peak",
        text: "Take the short, steep climb to the crater rim, or ride the zipline at the base if time is tight.",
      },
      {
        time: "16:30",
        title: "Pulangi River views",
        text: "Pause by Bukidnon's great river before heading back to Cagayan de Oro or onward to Davao.",
      },
    ],
  },
];