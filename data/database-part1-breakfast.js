// Rio Nido Lodge Travel Planner - Complete Business Database
// Version: Final Deployment - November 15, 2025
// Total Businesses: ~150

// ===== APP CONFIGURATION =====
export const APP_CONFIG = {
  title: "Rio Nido Lodge Travel Planner",
  subtitle: "Our gift to you; a curated local experience",
  signatureExperienceHeader: "Or plan your day around a signature experience",
  googleSheetsEventsURL: "YOUR_GOOGLE_SHEETS_URL_HERE", // Replace with your actual URL
  grazeHours: {
    brunch: { days: ['friday', 'saturday', 'sunday'], open: '8:00 AM', close: '2:00 PM' },
    dinner: { days: ['wednesday', 'thursday', 'friday', 'saturday', 'sunday'], open: '5:00 PM', close: '10:00 PM' }
  }
};

// ===== RESTAURANTS DATABASE =====
export const restaurants = [
  // ========== BREAKFAST/BRUNCH (16) ==========
  
  // CENTRAL/GUERNEVILLE ZONE (5)
  {
    id: 'coffee-bazaar',
    name: 'Coffee Bazaar',
    category: 'Breakfast',
    mealTypes: ['breakfast'],
    zone: 'central',
    location: 'Guerneville',
    address: '14045 Armstrong Woods Rd, Guerneville, CA 95446',
    phone: '(707) 869-9706',
    hours: 'Daily 6:30am-6pm',
    hoursDetail: { open: 6.5, close: 18, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$',
    priceRange: 'budget',
    cuisine: 'Coffee & Pastries',
    insiderStory: "Coffee Bazaar is the heart of Guerneville's morning ritual. Locals gather here before heading to Armstrong Woods or the river, grabbing their favorite brew and a fresh pastry. The owners source beans from small roasters and bake pastries in-house daily. It's unpretentious, friendly, and exactly what a river town coffee shop should be.",
    insiderTips: [
      "Get there early for warm pastries",
      "The cold brew is smooth and strong",
      "Outdoor seating perfect for people watching",
      "They know most customers by name",
      "Great spot to grab provisions before hiking"
    ],
    localSecret: "Ask about their seasonal specials—they often have unique flavors you won't find elsewhere",
    bestFor: "Early risers and coffee enthusiasts heading to outdoor adventures",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'piknik',
    name: 'PIKNIK',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'lunch'],
    zone: 'central',
    location: 'Guerneville',
    address: '16228 Main St, Guerneville, CA 95446',
    phone: '(707) 869-0550',
    hours: 'Daily 7am-4pm',
    hoursDetail: { open: 7, close: 16, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    cuisine: 'Market & Breakfast',
    insiderStory: "Formerly Big Bottom Market, PIKNIK continues the legacy of those legendary biscuits that put Guerneville on the culinary map. Beyond the famous biscuits, they've curated an excellent selection of local wines, artisan products, and gourmet provisions. The West Coast European-inspired fare makes this much more than a typical market.",
    insiderTips: [
      "Get there early for warm biscuits",
      "The bacon, egg & cheese biscuit sandwich is heaven",
      "Grab provisions for a picnic—they have everything",
      "Wine selection is curated and excellent",
      "Try the buttermilk biscuit with jam"
    ],
    localSecret: "Buy their biscuit mix to take home—it actually works and tastes just as good",
    bestFor: "Breakfast enthusiasts and picnic planners",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'pats-international',
    name: "Pat's International",
    category: 'Breakfast',
    mealTypes: ['breakfast', 'lunch'],
    zone: 'central',
    location: 'Guerneville',
    address: '16236 Main St, Guerneville, CA 95446',
    phone: '(707) 869-9904',
    hours: 'Daily 7am-2pm',
    hoursDetail: { open: 7, close: 14, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$',
    priceRange: 'budget',
    cuisine: 'American Breakfast',
    insiderStory: "Pat's is the kind of diner every small town needs—unpretentious, reliable, and serving honest food at fair prices. Locals have been coming here for years for their morning coffee and eggs. The atmosphere is classic Americana, with friendly servers who remember the regulars. It's not fancy, but that's exactly the point.",
    insiderTips: [
      "Classic American breakfast done right",
      "Large portions at fair prices",
      "Servers are friendly and fast",
      "Popular with locals—good sign",
      "Perfect for a no-frills hearty breakfast"
    ],
    localSecret: "The hash browns are crispy perfection—ask for them well done",
    bestFor: "Those seeking authentic diner breakfast without pretension",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'dawn-ranch-breakfast',
    name: 'The Lodge at Dawn Ranch',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'dinner'],
    zone: 'central',
    location: 'Guerneville',
    address: '16467 Highway 116, Guerneville, CA 95446',
    phone: '(707) 869-0656',
    hours: 'Mon-Fri 8am-11am, Sat-Sun 8am-1:30pm',
    hoursDetail: { open: 8, close: 11, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'], weekendClose: 13.5 },
    price: '$$$',
    priceRange: 'luxury',
    cuisine: 'Farm-to-Table',
    insiderStory: "The Lodge at Dawn Ranch redefines breakfast in the redwoods. Chefs Juliana Thorpe and Ignacio Zuzulich bring Brazilian, Argentinian, and European flavors to local ingredients, creating dishes that are bold yet refined. The setting—nestled among ancient redwoods along the Russian River—makes every meal feel special.",
    insiderTips: [
      "Weekend brunch extends until 1:30pm",
      "Eggs Benedict with house hollandaise is exceptional",
      "Outdoor deck seating overlooking redwoods",
      "Fresh-squeezed juices are worth the splurge",
      "Reservations recommended for weekends"
    ],
    localSecret: "The medialuna (Argentine croissant) is baked fresh every morning—arrive early before they sell out",
    bestFor: "Special occasion breakfasts and those seeking elevated morning dining",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'graze-brunch',
    name: 'Graze at Rio Nido Lodge',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'dinner'],
    zone: 'central',
    location: 'Rio Nido',
    address: 'Rio Nido Lodge, Rio Nido, CA',
    phone: 'Contact Rio Nido Lodge',
    hours: 'Fri-Sun 8am-2pm (brunch)',
    hoursDetail: { open: 8, close: 14, days: ['friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    cuisine: 'California Brunch',
    insiderStory: "Graze is your on-site dining destination at Rio Nido Lodge. The weekend brunch features locally-sourced ingredients prepared with care, served in a relaxed atmosphere that feels like home. Being on property means you can enjoy a leisurely morning meal before your adventures begin, or wind down with dinner and live music.",
    insiderTips: [
      "ON-SITE at Rio Nido Lodge—walk from your room",
      "Live music during dinner service Wed-Sun",
      "Farm-fresh ingredients from local purveyors",
      "No reservations needed for lodge guests",
      "Brunch menu changes seasonally"
    ],
    localSecret: "Ask your server about off-menu specials—the chef often experiments with seasonal ingredients",
    bestFor: "Lodge guests seeking convenient, quality dining without leaving the property",
    hasPartnership: true,
    photos: [],
    isPriority: true,
    priorityNote: "ALWAYS show first for dinner Wed-Sun, always in brunch rotation Fri-Sun"
  },

  // NORTH/FORESTVILLE ZONE (3)
  {
    id: 'backyard-breakfast',
    name: 'Backyard',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'lunch'],
    zone: 'north',
    location: 'Forestville',
    address: '6566 Front St, Forestville, CA 95436',
    phone: '(707) 820-8445',
    hours: 'Daily 8am-3pm',
    hoursDetail: { open: 8, close: 15, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    cuisine: 'Creative Brunch',
    insiderStory: "Backyard brings farm-to-table creativity to downtown Forestville. The menu changes with the seasons, always featuring produce from nearby farms. The atmosphere is casual and welcoming, with a lovely garden patio that lives up to the restaurant's name. It's the kind of place where you want to linger over a second cup of coffee.",
    insiderTips: [
      "Garden patio seating is lovely",
      "Menu changes with seasons",
      "Locally sourced ingredients throughout",
      "Coffee is excellent",
      "Great for leisurely weekend brunch"
    ],
    localSecret: "Their housemade granola is sold by the bag—grab some for your stay",
    bestFor: "Brunch lovers seeking creative, seasonal dishes",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'farmhouse-inn-breakfast',
    name: 'Farmhouse Inn Restaurant',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'dinner'],
    zone: 'north',
    location: 'Forestville',
    address: '7871 River Rd, Forestville, CA 95436',
    phone: '(707) 887-3300',
    hours: 'Sat-Sun 8am-11am (breakfast)',
    hoursDetail: { open: 8, close: 11, days: ['saturday', 'sunday'] },
    price: '$$$$',
    priceRange: 'luxury',
    cuisine: 'Michelin-Starred',
    insiderStory: "The Farmhouse Inn holds a Michelin star for good reason. Weekend breakfast here is an event, not just a meal. Every element is considered, from the locally-milled flour in the pastries to the eggs from nearby farms. The elegant farmhouse setting adds to the experience, making this a splurge-worthy destination.",
    insiderTips: [
      "Michelin-starred quality at breakfast",
      "Weekend only—plan ahead",
      "Reservations essential",
      "Worth the splurge for special occasions",
      "Impeccable service throughout"
    ],
    localSecret: "Order the rabbit sausage if it's available—it's a house specialty",
    bestFor: "Special celebrations and those seeking exceptional fine dining breakfast",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'la-rosa-market',
    name: 'La Rosa Market & Taqueria',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'lunch', 'dinner'],
    zone: 'north',
    location: 'Forestville',
    address: '6555 Front St, Forestville, CA 95436',
    phone: '(707) 887-8741',
    hours: 'Mon-Sat 9am-8pm',
    hoursDetail: { open: 9, close: 20, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] },
    price: '$',
    priceRange: 'budget',
    cuisine: 'Mexican',
    insiderStory: "La Rosa has been a faithful fixture in Forestville for 17 years, run by Pedro and Rosa who pour their hearts into authentic Mexican cuisine. The chile verde is legendary, the burritos are enormous, and the prices are honest. This is real Mexican food made with love by people who've become family to the community.",
    insiderTips: [
      "Burritos are HUGE—easily shareable",
      "Chile verde is the crown jewel",
      "Chile relleno burrito is exceptional",
      "Family-run with heart",
      "Best budget option in the area"
    ],
    localSecret: "The salsa is Pedro's recipe with fire-roasted heat—ask for extra",
    bestFor: "Budget-conscious travelers seeking authentic Mexican comfort food",
    hasPartnership: false,
    photos: []
  },

  // SOUTH/SEBASTOPOL ZONE (3)
  {
    id: 'hazel',
    name: 'Hazel',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'lunch'],
    zone: 'south',
    location: 'Sebastopol',
    address: '804 Gravenstein Hwy N, Sebastopol, CA 95472',
    phone: '(707) 823-7688',
    hours: 'Daily 8am-3pm',
    hoursDetail: { open: 8, close: 15, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    cuisine: 'Farm-Fresh Brunch',
    insiderStory: "Hazel embodies Sebastopol's farm-to-table ethos with seasonal dishes that celebrate local produce. The space is bright and welcoming, the menu thoughtfully crafted. Every dish reflects the chef's commitment to quality ingredients and simple preparations that let the flavors shine.",
    insiderTips: [
      "Seasonal menu showcases local farms",
      "Bright, welcoming atmosphere",
      "Great stop returning from coast",
      "Fresh-squeezed juices daily",
      "Vegetarian options abound"
    ],
    localSecret: "Whatever's made with Gravenstein apples in season is a must-try",
    bestFor: "Farm-to-table enthusiasts and health-conscious diners",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'handline',
    name: 'Handline',
    category: 'Breakfast',
    mealTypes: ['lunch', 'dinner'],
    zone: 'south',
    location: 'Sebastopol',
    address: '935 Gravenstein Hwy S, Sebastopol, CA 95472',
    phone: '(707) 827-3744',
    hours: 'Daily 11am-9pm',
    hoursDetail: { open: 11, close: 21, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    cuisine: 'Sustainable Coastal',
    insiderStory: "Handline champions sustainable seafood in a converted Foster's Freeze. The poke bowls are legendary, the fish tacos perfectly balanced. They source responsibly and prepare thoughtfully, creating dishes that are as good for the ocean as they are for your palate. The casual vibe makes it approachable for everyone.",
    insiderTips: [
      "Poke bowls are outstanding",
      "Sustainable seafood focus",
      "Converted Foster's Freeze—cool space",
      "Fish tacos with housemade tortillas",
      "Great for quick, quality lunch"
    ],
    localSecret: "The daily catch specials are always worth asking about",
    bestFor: "Seafood lovers seeking sustainable, flavorful options",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'willow-wood',
    name: 'Willow Wood Market Cafe',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'lunch'],
    zone: 'south',
    location: 'Graton',
    address: '9020 Graton Rd, Graton, CA 95444',
    phone: '(707) 823-0233',
    hours: 'Thu-Mon 8am-3pm',
    hoursDetail: { open: 8, close: 15, days: ['thursday', 'friday', 'saturday', 'sunday', 'monday'] },
    price: '$$',
    priceRange: 'moderate',
    cuisine: 'California Comfort',
    insiderStory: "Willow Wood is a Graton institution, famous for their polenta and market provisions. The cafe occupies a charming old building with a lovely garden patio. It's the kind of place where neighbors run into each other and linger over excellent coffee. The market side offers gourmet provisions perfect for picnics.",
    insiderTips: [
      "Polenta dishes are legendary",
      "Beautiful garden patio",
      "Market has great picnic provisions",
      "Closed Tue-Wed—plan accordingly",
      "Local institution for decades"
    ],
    localSecret: "Order the polenta with whatever seasonal topping they're featuring",
    bestFor: "Those seeking charming, rustic California comfort food",
    hasPartnership: false,
    photos: []
  },

  // OCCIDENTAL ZONE (2)
  {
    id: 'howard-station',
    name: 'Howard Station Cafe',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'lunch'],
    zone: 'occidental',
    location: 'Occidental',
    address: '3611 Bohemian Hwy, Occidental, CA 95465',
    phone: '(707) 874-2838',
    hours: 'Wed-Mon 8am-2pm',
    hoursDetail: { open: 8, close: 14, days: ['wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'monday'] },
    price: '$$',
    priceRange: 'moderate',
    cuisine: 'American Breakfast',
    insiderStory: "Howard Station is a beloved Occidental breakfast spot known for hearty portions and friendly service. The banana walnut pancakes are legendary among locals and cyclists who fuel up here before rides. It's a classic American breakfast joint with Occidental's bohemian charm woven in.",
    insiderTips: [
      "Banana walnut pancakes are famous",
      "Wild salmon Benedict is excellent",
      "Popular with cyclists",
      "Fresh-squeezed juices (try Red Ferrari)",
      "Closed Tuesdays"
    ],
    localSecret: "Get there early on weekends—the locals know how good this place is",
    bestFor: "Hearty breakfast seekers and cyclists needing fuel",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'wild-flour',
    name: 'Wild Flour Bread',
    category: 'Breakfast',
    mealTypes: ['breakfast'],
    zone: 'occidental',
    location: 'Freestone',
    address: '140 Bohemian Hwy, Freestone, CA 95472',
    phone: '(707) 874-2938',
    hours: 'Fri-Mon 8am-5pm',
    hoursDetail: { open: 8, close: 17, days: ['friday', 'saturday', 'sunday', 'monday'] },
    price: '$',
    priceRange: 'budget',
    cuisine: 'Wood-Fired Bakery',
    insiderStory: "Wild Flour is a destination bakery in tiny Freestone, baking organic sourdough and pastries in a wood-fired brick oven. People drive from all over Wine Country for their sticky buns and scones. The building is charming, the bakers are passionate, and the smell of fresh bread is intoxicating.",
    insiderTips: [
      "Wood-fired brick oven baking",
      "Sticky buns sell out fast",
      "Scones are exceptional",
      "Cash preferred",
      "Open Fri-Mon only—plan your visit"
    ],
    localSecret: "The fougasse (French flatbread) is incredible if they have it",
    bestFor: "Bread lovers and those seeking artisan bakery excellence",
    hasPartnership: false,
    photos: []
  },

  // HEALDSBURG ZONE (1)
  {
    id: 'flying-goat',
    name: 'Flying Goat Coffee',
    category: 'Breakfast',
    mealTypes: ['breakfast'],
    zone: 'healdsburg',
    location: 'Healdsburg',
    address: '324 Center St, Healdsburg, CA 95448',
    phone: '(707) 433-3599',
    hours: 'Daily 6:30am-5pm',
    hoursDetail: { open: 6.5, close: 17, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$',
    priceRange: 'budget',
    cuisine: 'Coffee Roastery',
    insiderStory: "Flying Goat roasts their beans in small batches right here in Healdsburg. The quality shows in every cup. It's a favorite of wine industry professionals who need their morning fuel before a day in the vineyards. The space is simple and focused—they care about coffee, period.",
    insiderTips: [
      "Small-batch roasted on-site",
      "Wine industry professionals' favorite",
      "Single-origin pour-overs are exceptional",
      "Pastries from local bakeries",
      "Perfect first stop in Healdsburg"
    ],
    localSecret: "Ask about their current favorite single-origin—the staff knows coffee deeply",
    bestFor: "Coffee connoisseurs seeking quality roasts",
    hasPartnership: false,
    photos: []
  },

  // COAST ZONE (2)
  {
    id: 'cafe-aquatica',
    name: 'Cafe Aquatica',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'lunch'],
    zone: 'coast',
    location: 'Jenner',
    address: '10439 Highway 1, Jenner, CA 95450',
    phone: '(707) 865-2251',
    hours: 'Daily 7am-4pm',
    hoursDetail: { open: 7, close: 16, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$$',
    priceRange: 'moderate',
    cuisine: 'Coastal Cafe',
    insiderStory: "Cafe Aquatica sits right where the Russian River meets the Pacific Ocean, offering breakfast with some of the most spectacular estuary views in Sonoma County. The aquatic-themed cafe serves solid coffee and breakfast fare, but the real star is the location. Watching seals, pelicans, and the river's journey to the sea makes any meal memorable.",
    insiderTips: [
      "Views of Russian River estuary",
      "Watch seals and pelicans while eating",
      "Outdoor seating by water",
      "Coffee and pastries for coastal drive",
      "Perfect pit stop to/from coast"
    ],
    localSecret: "Grab a coffee and walk down to the viewing area—seals often sun themselves on the sandbars",
    bestFor: "Nature lovers seeking breakfast with extraordinary views",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'gold-coast-coffee',
    name: 'Gold Coast Coffee & Bakery',
    category: 'Breakfast',
    mealTypes: ['breakfast'],
    zone: 'coast',
    location: 'Duncans Mills',
    address: '25377 Steelhead Blvd, Duncans Mills, CA 95430',
    phone: '(707) 865-1441',
    hours: 'Daily 7am-4pm',
    hoursDetail: { open: 7, close: 16, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$',
    priceRange: 'budget',
    cuisine: 'Coffee & Pastries',
    insiderStory: "Gold Coast is a beloved stop in historic Duncans Mills, serving excellent Cafe Cubano and housemade cinnamon buns. The deck seating is surrounded by greenery, creating a peaceful spot to fuel up. It's a favorite coast stop for locals who know good coffee and appreciate the slower pace of river life.",
    insiderTips: [
      "Cafe Cubano is outstanding",
      "Cinnamon buns are housemade",
      "Deck seating surrounded by greenery",
      "Historic Duncans Mills village",
      "Perfect coast trip fuel stop"
    ],
    localSecret: "Pair their Cubano with a fresh cinnamon bun—perfect combination",
    bestFor: "Coffee lovers exploring the coast route",
    hasPartnership: false,
    photos: []
  },
  {
    id: 'main-street-station',
    name: 'Main Street Station',
    category: 'Breakfast',
    mealTypes: ['breakfast', 'lunch'],
    zone: 'central',
    location: 'Guerneville',
    address: '16280 Main St, Guerneville, CA 95446',
    phone: '(707) 869-0501',
    hours: 'Daily 7am-3pm',
    hoursDetail: { open: 7, close: 15, days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
    price: '$',
    priceRange: 'budget',
    cuisine: 'Classic Diner',
    insiderStory: "Main Street Station is the quintessential local diner that's been serving Guerneville for years. The breakfast burritos are legendary, the coffee is always hot, and the prices are honest. This is where locals grab a quick breakfast before work, where weekend visitors fuel up before hiking, and where everyone knows someone at the counter. No pretense, just good diner food done right.",
    insiderTips: [
      "Breakfast burritos are famous locally",
      "Cash-friendly prices",
      "Opens early for early risers",
      "Quick service, no-frills",
      "Classic diner coffee always flowing"
    ],
    localSecret: "The breakfast burrito with green sauce is the move—locals know to ask for extra",
    bestFor: "Budget-conscious travelers wanting authentic local diner experience",
    hasPartnership: false,
    photos: []
  }
];

// Export for use in main component
export default restaurants;
