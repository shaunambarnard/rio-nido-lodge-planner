// Rio Nido Lodge Travel Planner - Database Part 2
// Markets, Delis, Bakeries, Cheese Shops, Specialty Shops
// Total: 15 businesses

export const marketsAndShops = [
  
  // ========== CENTRAL/GUERNEVILLE ZONE (2) ==========
  
  {
    id: 'food-for-humans',
    name: 'Food For Humans',
    category: 'Market',
    type: 'Natural Foods Market',
    zone: 'central',
    location: 'Guerneville',
    address: '16385 First St, Guerneville, CA 95446',
    phone: '(707) 869-3612',
    hours: 'Daily 9am-7pm',
    hoursDetail: { open: 9, close: 19, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    insiderStory: "Food For Humans has been Guerneville's natural foods lifeline since the 1970s. This community-focused market stocks organic produce, bulk goods, local products, and hard-to-find health foods. The staff are knowledgeable and passionate about nutrition. It's where locals shop for quality ingredients and where visitors discover the river community's commitment to healthy living.",
    insiderTips: [
      "Best selection of organic produce in town",
      "Bulk section saves money on staples",
      "Local honey and preserves",
      "Knowledgeable staff for dietary needs",
      "Great for stocking your cabin kitchen"
    ],
    localSecret: "Ask about their local vendor spotlights—they rotate featured local producers",
    bestFor: "Health-conscious travelers and those with dietary restrictions",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'nimble-finns',
    name: "Nimble & Finn's Ice Cream",
    category: 'Sweet Shop',
    type: 'Artisan Ice Cream',
    zone: 'central',
    location: 'Guerneville',
    address: '16251 Main St, Guerneville, CA 95446',
    phone: '(707) 604-7384',
    hours: 'Daily 12pm-9pm',
    hoursDetail: { open: 12, close: 21, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$',
    priceRange: 'budget',
    insiderStory: "Nimble & Finn's churns small-batch artisan ice cream using local dairy and seasonal fruits from nearby farms. Every flavor is crafted with intention—the lavender honey features local beekeeper honey, the strawberry uses berries from Sebastopol farms. It's the perfect afternoon treat after a morning on the river or an evening stroll through downtown.",
    insiderTips: [
      "Small-batch, made fresh daily",
      "Lavender honey is signature flavor",
      "Seasonal flavors rotate frequently",
      "Waffle cones made in-house",
      "Perfect post-river treat"
    ],
    localSecret: "The lavender honey flavor uses honey from a beekeeper just up the road",
    bestFor: "Dessert lovers seeking artisan quality",
    hasPartnership: false,
    photos: []
  },

  // ========== NORTH/FORESTVILLE ZONE (1) ==========
  
  {
    id: 'kozlowski-farms',
    name: 'Kozlowski Farms',
    category: 'Farm Store',
    type: 'Jams, Pies & Farm Products',
    zone: 'north',
    location: 'Forestville',
    address: '5566 Gravenstein Hwy N, Forestville, CA 95436',
    phone: '(707) 887-1587',
    hours: 'Daily 9am-5pm',
    hoursDetail: { open: 9, close: 17, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    insiderStory: "Kozlowski Farms has been a Sonoma County institution since 1949, when the family started making apple products from their orchard. Today they produce over 100 varieties of jams, preserves, and vinegars, plus their famous pies. The farm store is a treasure trove of locally-made goods. Their no-sugar-added jams are legendary, and the apple butter is autumn in a jar.",
    insiderTips: [
      "Over 100 jam and preserve varieties",
      "No-sugar-added options are exceptional",
      "Apple pies are legendary",
      "Taste samples before buying",
      "Perfect gifts to bring home"
    ],
    localSecret: "Their raspberry jam won a Good Food Award—stock up",
    bestFor: "Food gift shoppers and jam enthusiasts",
    hasPartnership: false,
    photos: []
  },

  // ========== SOUTH/SEBASTOPOL ZONE (4) ==========
  
  {
    id: 'screamin-mimis',
    name: "Screamin' Mimi's Ice Cream",
    category: 'Sweet Shop',
    type: 'Homemade Ice Cream',
    zone: 'south',
    location: 'Sebastopol',
    address: '6902 Sebastopol Ave, Sebastopol, CA 95472',
    phone: '(707) 823-5902',
    hours: 'Daily 12pm-9pm',
    hoursDetail: { open: 12, close: 21, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$',
    priceRange: 'budget',
    insiderStory: "Screamin' Mimi's has been making homemade ice cream in Sebastopol since 1995. They use real ingredients—actual strawberries, real vanilla beans, local cream. The shop is colorful and fun, a neighborhood gathering spot for families. Their commitment to quality over quantity means each batch is made with care.",
    insiderTips: [
      "Homemade since 1995",
      "Real ingredients, not artificial flavors",
      "Try seasonal Gravenstein apple flavor",
      "Fun, colorful shop atmosphere",
      "Local families' favorite"
    ],
    localSecret: "When Gravenstein apples are in season, their apple pie ice cream is unmissable",
    bestFor: "Families and ice cream purists",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'andys-market',
    name: "Andy's Local Market",
    category: 'Market',
    type: 'Local Grocery & Deli',
    zone: 'south',
    location: 'Sebastopol',
    address: '6820 McKinley St, Sebastopol, CA 95472',
    phone: '(707) 827-3615',
    hours: 'Daily 7am-9pm',
    hoursDetail: { open: 7, close: 21, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    insiderStory: "Andy's is Sebastopol's community market, stocking local produce, quality meats, and deli items. The staff knows their products intimately—they can tell you which farm grew those tomatoes and which ranch raised that beef. The deli counter makes excellent sandwiches for picnics, and their selection of local wines is thoughtfully curated.",
    insiderTips: [
      "Local produce prominently featured",
      "Deli makes great picnic sandwiches",
      "Butcher counter with quality meats",
      "Local wine selection",
      "Community gathering spot"
    ],
    localSecret: "Their tri-tip sandwich on weekends is a local favorite",
    bestFor: "Picnic provisions and local food shopping",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'sebastopol-cheese',
    name: 'Sebastopol Cheese Shop',
    category: 'Cheese Shop',
    type: 'Artisan Cheese',
    zone: 'south',
    location: 'Sebastopol',
    address: '130 S Main St, Sebastopol, CA 95472',
    phone: '(707) 829-6977',
    hours: 'Tue-Sat 10am-6pm, Sun 11am-5pm',
    hoursDetail: { open: 10, close: 18, days: ['tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], sundayClose: 17 },
    price: '$$$',
    priceRange: 'luxury',
    insiderStory: "This intimate cheese shop is a haven for fromage lovers. The owners have cultivated relationships with local creameries and import exceptional European cheeses. They'll guide you through tastings, suggest perfect pairings with local wines, and help you build a picnic board that would impress any sommelier. The shop smells incredible and the knowledge is invaluable.",
    insiderTips: [
      "Curated selection of local and imported",
      "Free tastings—they want you to try",
      "Staff are cheese experts",
      "Perfect for wine pairing boards",
      "Closed Mondays"
    ],
    localSecret: "Ask for their recommendation of local Sonoma County cheeses—they'll build you a perfect tasting flight",
    bestFor: "Cheese enthusiasts and wine pairing perfectionists",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'zazu-chicken',
    name: 'Zazu Kitchen + Farm',
    category: 'Specialty Shop',
    type: 'Charcuterie & Farm Products',
    zone: 'south',
    location: 'Sebastopol (The Barlow)',
    address: '6770 McKinley St #150, Sebastopol, CA 95472',
    phone: '(707) 523-4814',
    hours: 'Wed-Sun 11am-8pm',
    hoursDetail: { open: 11, close: 20, days: ['wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$$',
    priceRange: 'luxury',
    insiderStory: "Zazu at The Barlow is the project of renowned chef Duskie Estes and salumist John Stewart. They raise their own heritage pigs and cure their own salami, bacon, and charcuterie on-site. The restaurant serves farm-driven dishes, but the retail counter sells their famous bacon, salumi, and Black Pig Meat Co. products. It's a destination for serious food lovers.",
    insiderTips: [
      "House-cured bacon is legendary",
      "Heritage pork raised on property",
      "Salumi aged on-site",
      "Chef-driven farm-to-table",
      "Located in The Barlow complex"
    ],
    localSecret: "Buy their Black Pig Bacon to take home—it's won national awards and ships well",
    bestFor: "Charcuterie lovers and farm-to-table enthusiasts",
    hasPartnership: false,
    photos: []
  },

  // ========== HEALDSBURG ZONE (5) ==========
  
  {
    id: 'noble-folk',
    name: 'Noble Folk Ice Cream & Pie Bar',
    category: 'Sweet Shop',
    type: 'Ice Cream & Pie',
    zone: 'healdsburg',
    location: 'Healdsburg',
    address: '116 Matheson St, Healdsburg, CA 95448',
    phone: '(707) 395-4426',
    hours: 'Daily 11am-9pm',
    hoursDetail: { open: 11, close: 21, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    insiderStory: "Noble Folk elevates dessert to an art form. Their pies are extraordinary—flaky crusts, perfectly balanced fillings, made fresh daily. The ice cream is crafted in-house with creative flavors. But the real move? Order pie à la mode. The combination of warm pie with their cold, creamy ice cream is transcendent. The shop is stylish and welcoming, a perfect Healdsburg stop.",
    insiderTips: [
      "Pie à la mode is the move",
      "All pies baked fresh daily",
      "Ice cream made in-house",
      "Seasonal flavors rotate",
      "Perfect post-wine tasting treat"
    ],
    localSecret: "The Salted Caramel Apple Pie is worth planning your trip around",
    bestFor: "Dessert connoisseurs and pie lovers",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'big-johns-market',
    name: "Big John's Market",
    category: 'Market',
    type: 'Gourmet Market & Deli',
    zone: 'healdsburg',
    location: 'Healdsburg',
    address: '1345 Healdsburg Ave, Healdsburg, CA 95448',
    phone: '(707) 433-7151',
    hours: 'Daily 7am-8pm',
    hoursDetail: { open: 7, close: 20, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    insiderStory: "Big John's is legendary in Healdsburg—a family-owned market since 1978 with an exceptional deli, butcher counter, and wine selection. Locals shop here for quality meats, the deli makes incredible sandwiches, and their wine buyer has relationships with small local producers. It's where winemakers and chefs shop, which tells you everything.",
    insiderTips: [
      "Legendary deli sandwiches",
      "Butcher counter is exceptional",
      "Wine selection curated by experts",
      "Where local chefs and winemakers shop",
      "Family-owned since 1978"
    ],
    localSecret: "Ask the butcher for their current recommendation—they get special cuts you won't find elsewhere",
    bestFor: "Serious home cooks and picnic planners",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'dry-creek-general',
    name: 'Dry Creek General Store',
    category: 'Market',
    type: 'Historic General Store',
    zone: 'healdsburg',
    location: 'Healdsburg',
    address: '3495 Dry Creek Rd, Healdsburg, CA 95448',
    phone: '(707) 433-4171',
    hours: 'Daily 6am-6pm',
    hoursDetail: { open: 6, close: 18, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    insiderStory: "The Dry Creek General Store has been serving the valley since 1881. This historic landmark makes excellent sandwiches from the deli counter and stocks local wines, craft beers, and picnic provisions. The front porch with rocking chairs is the perfect spot to enjoy your sandwich while watching vineyard workers go by. It's a living piece of wine country history.",
    insiderTips: [
      "Historic building from 1881",
      "Deli sandwiches are outstanding",
      "Porch seating with rocking chairs",
      "Perfect wine country picnic stop",
      "Local wines and craft beers"
    ],
    localSecret: "Grab a sandwich and eat on the porch—it's the quintessential wine country experience",
    bestFor: "History buffs and wine country road trippers",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'journeyman-meat',
    name: 'Journeyman Meat Co.',
    category: 'Specialty Shop',
    type: 'Artisan Butcher & Deli',
    zone: 'healdsburg',
    location: 'Healdsburg',
    address: '404 Center St, Healdsburg, CA 95448',
    phone: '(707) 395-6328',
    hours: 'Daily 10am-6pm',
    hoursDetail: { open: 10, close: 18, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$$',
    priceRange: 'luxury',
    insiderStory: "Journeyman is Healdsburg's temple to properly raised, expertly butchered meat. They source from local ranches that practice sustainable agriculture, and their butchers break down whole animals with skill and respect. The charcuterie is house-made, the sandwiches are serious, and the knowledge they share is invaluable. It's meat as it should be.",
    insiderTips: [
      "Locally sourced from sustainable ranches",
      "House-made charcuterie",
      "Butchers are true craftsmen",
      "Sandwiches are substantial",
      "They'll explain every cut"
    ],
    localSecret: "Their pastrami is cured in-house for weeks—the sandwich is worth every penny",
    bestFor: "Carnivores and sustainable meat advocates",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'costeaux-bakery',
    name: 'Costeaux French Bakery',
    category: 'Bakery',
    type: 'French Bakery & Cafe',
    zone: 'healdsburg',
    location: 'Healdsburg',
    address: '417 Healdsburg Ave, Healdsburg, CA 95448',
    phone: '(707) 433-1913',
    hours: 'Daily 7am-5pm',
    hoursDetail: { open: 7, close: 17, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    insiderStory: "Costeaux has been Healdsburg's French bakery for decades, baking traditional breads and pastries with Old World techniques. Their baguettes are crusty and perfect, the croissants are buttery and flaky, and their morning pastries draw a loyal crowd. The cafe serves breakfast and lunch, but the real draw is the bakery case full of authentic French baked goods.",
    insiderTips: [
      "Traditional French techniques",
      "Croissants are buttery perfection",
      "Baguettes are authentic",
      "Morning pastries sell fast",
      "Established Healdsburg institution"
    ],
    localSecret: "Get there early for the almond croissants—they sell out by mid-morning",
    bestFor: "French pastry lovers and bread enthusiasts",
    hasPartnership: false,
    photos: []
  },

  // ========== OCCIDENTAL ZONE (2) ==========
  
  {
    id: 'bohemian-market',
    name: 'Bohemian Market',
    category: 'Market',
    type: 'Gourmet Deli & Provisions',
    zone: 'occidental',
    location: 'Occidental',
    address: '3688 Bohemian Hwy, Occidental, CA 95465',
    phone: '(707) 874-3333',
    hours: 'Daily 9am-6pm',
    hoursDetail: { open: 9, close: 18, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    insiderStory: "Bohemian Market is Occidental's gourmet provisions stop, perfect for building a picnic before heading to the coast. They make excellent sandwiches, stock local wines, and carry specialty items you won't find elsewhere. The market captures Occidental's artistic, bohemian spirit while providing practical, high-quality provisions.",
    insiderTips: [
      "Gourmet sandwiches for coast picnics",
      "Local wines and specialty items",
      "Perfect pre-coast stop",
      "Knowledgeable staff",
      "Eclectic local products"
    ],
    localSecret: "Ask them to build you a picnic spread—they know exactly what pairs well",
    bestFor: "Coastal picnic planners and gourmet snack seekers",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'panizzera-meat',
    name: 'Panizzera Meat Co.',
    category: 'Specialty Shop',
    type: 'Historic Butcher Shop',
    zone: 'occidental',
    location: 'Occidental',
    address: '3905 Main St, Occidental, CA 95465',
    phone: '(707) 874-2318',
    hours: 'Wed-Sun 9am-5pm',
    hoursDetail: { open: 9, close: 17, days: ['wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$$',
    priceRange: 'luxury',
    insiderStory: "Panizzera has been Occidental's butcher for over 100 years—a true family legacy. They dry-age their steaks, make their own sausages, and source from local ranches. The shop feels like stepping back in time, but the quality is timeless. When Occidental's Italian restaurants need the best cuts, they come here.",
    insiderTips: [
      "Family business for 100+ years",
      "Dry-aged steaks are exceptional",
      "House-made sausages",
      "Local ranch sourcing",
      "Closed Mon-Tue"
    ],
    localSecret: "Their Italian sausage recipe has been unchanged for a century—buy extra to take home",
    bestFor: "Meat connoisseurs and culinary history buffs",
    hasPartnership: false,
    photos: []
  },

  // ========== COAST ZONE (2) ==========
  
  {
    id: 'diekmanns-store',
    name: "Diekmann's Bay Store",
    category: 'Market',
    type: 'Fish Market & Deli',
    zone: 'coast',
    location: 'Bodega Bay',
    address: '1275 Highway 1, Bodega Bay, CA 94923',
    phone: '(707) 875-3517',
    hours: 'Daily 8am-6pm',
    hoursDetail: { open: 8, close: 18, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    insiderStory: "Diekmann's has been serving Bodega Bay for over 70 years, a family-owned institution. They sell fresh-caught fish right off the boats, make excellent sandwiches, and stock everything you need for a coastal visit. The deli counter serves locals and visitors alike, and their fish selection is the freshest you'll find. It's authentic coastal California.",
    insiderTips: [
      "70+ years family-owned",
      "Fish comes straight from boats",
      "Deli sandwiches are great",
      "Local institution",
      "Provisions for beach picnics"
    ],
    localSecret: "Ask what came in that morning—they'll tell you exactly what's freshest",
    bestFor: "Seafood lovers and coastal provision shopping",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'valley-ford-cheese',
    name: 'Valley Ford Cheese & Creamery',
    category: 'Cheese Shop',
    type: 'Artisan Creamery',
    zone: 'coast',
    location: 'Valley Ford',
    address: '14390 Valley Ford Rd, Valley Ford, CA 94972',
    phone: '(707) 876-3200',
    hours: 'Daily 10am-5pm',
    hoursDetail: { open: 10, close: 17, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$$',
    priceRange: 'luxury',
    insiderStory: "Valley Ford Cheese is a working creamery producing award-winning artisan cheeses from their own herd of Jersey cows. The tasting room lets you sample their creations—from fresh chevre to aged Estero Gold. Watching the cheesemaking process and understanding the craft elevates the tasting experience. Their cheeses have won national awards, yet the farm remains beautifully small-scale.",
    insiderTips: [
      "Award-winning artisan cheeses",
      "Made on-site from their own herd",
      "Tasting room open daily",
      "Watch cheesemaking process",
      "Perfect coast route detour"
    ],
    localSecret: "Estero Gold is their signature—aged perfectly and worth every penny",
    bestFor: "Artisan cheese enthusiasts and farm-to-table advocates",
    hasPartnership: false,
    photos: []
  }
];

// Export for use in main component
export default marketsAndShops;
