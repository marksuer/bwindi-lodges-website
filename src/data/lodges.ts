export type Sector = 'Buhoma' | 'Rushaga' | 'Nkuringo' | 'Ruhija';
export type BudgetCategory = 'Budget' | 'Mid-range' | 'Luxury';

export interface Lodge {
  slug: string;
  name: string;
  seoTitle?: string;
  sector: Sector;
  budget: BudgetCategory;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  location: {
    lat: number;
    lng: number;
    altitude: string;
    distanceToGate: string;
    drivingTime: string;
  };
  roomTypes: { name: string; description: string; maxGuests: number }[];
  dining: string;
  amenities: string[];
  activities: string[];
  bestFor: string[];
  pros: string[];
  thingsToKnow: string[];
  featured: boolean;
  priceRange: string;
  faq: { question: string; answer: string }[];
}

export const lodges: Lodge[] = [
  // ──────────────────────────────────────────────
  // 1. Mahogany Springs Lodge (Buhoma, Luxury)
  // ──────────────────────────────────────────────
  {
    slug: 'mahogany-springs-lodge',
    name: 'Mahogany Springs Lodge',
    sector: 'Buhoma',
    budget: 'Luxury',
    shortDescription:
      'A refined luxury lodge on the banks of the Munyaga River in the Buhoma sector, with 14 elegantly appointed suites and a spa just minutes from the park entrance.',
    description:
      'Mahogany Springs Lodge occupies a lush riverside setting on the banks of the Munyaga River, overlooking Bwindi Impenetrable National Park in the Buhoma sector. For over a decade the lodge has offered guests a blend of privacy and comfort in one of the most spectacular settings near the park — just two minutes by car or a short walk from the Buhoma gorilla trekking trailhead.\n\nFourteen suites — twelve Superior Deluxe and two Premium Deluxe — are spread across the landscaped grounds, each with panoramic valley views, private verandas and lush surrounding gardens. The interiors combine handcrafted wooden furniture with locally woven textiles and floor-to-ceiling windows that frame the rainforest canopy. A dedicated spa offers post-trek treatments, and the main lodge houses a restaurant, well-stocked bar with open fireplace, and a lounge for unwinding after a day in the forest.\n\nThe lodge maintains strong ties with the local Buhoma community and the Ride4aWoman social enterprise, supporting conservation and women\'s empowerment programmes. Its riverbank position means the sounds of flowing water and forest birds provide a constant natural soundtrack.',
    image: '/images/lodges/mahogany-springs-lodge.jpg',
    gallery: [
      '/images/lodges/mahogany-springs-lodge-1.jpg',
      '/images/lodges/mahogany-springs-lodge-2.jpg',
      '/images/lodges/mahogany-springs-lodge-3.jpg',
      '/images/lodges/mahogany-springs-lodge-4.jpg',
    ],
    location: {
      lat: -1.0482,
      lng: 29.6115,
      altitude: '1,540 m',
      distanceToGate: '500 m to Buhoma gate',
      drivingTime: '30 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Superior Deluxe Suite',
        description:
          'Spacious stand-alone suite with king or twin beds, private veranda, en-suite bathroom with rain shower and panoramic views over the Munyaga River valley.',
        maxGuests: 2,
      },
      {
        name: 'Premium Deluxe Suite',
        description:
          'The lodge\'s finest accommodation with enhanced furnishings, king-size bed, generous living area, en-suite bathroom with bathtub and rain shower, and the best valley views.',
        maxGuests: 2,
      },
      {
        name: 'Family Suite',
        description:
          'Two interconnected rooms with a shared veranda, ideal for families. Includes one king-size bed and two single beds.',
        maxGuests: 4,
      },
    ],
    dining:
      'The restaurant serves a daily changing menu of three-course dinners, hearty breakfasts and packed lunches for trekking days. Cuisine blends international favourites with Ugandan specialities using locally sourced ingredients. Vegetarian, vegan and dietary requirements are catered for with advance notice. The bar stocks a selection of wines, spirits, Ugandan beers and fresh juices.',
    amenities: [
      'WiFi in main lodge',
      'Restaurant & Bar',
      'Spa & wellness treatments',
      'Hot water (24-hour)',
      'Laundry service',
      'Gift shop',
      'Fireplace lounge',
      'Private verandas',
      'Complimentary drinking water',
      'Room service',
      'Generator backup power',
    ],
    activities: [
      'Gorilla trekking',
      'Spa treatments',
      'Nature walks',
      'Bird watching',
      'Batwa cultural experience',
      'Community visits',
      'Waterfall hikes',
    ],
    bestFor: ['Couples', 'Honeymooners', 'Luxury seekers', 'First-time gorilla trekkers'],
    pros: [
      'Extremely close to Buhoma gorilla trekking trailhead',
      'Spacious, well-appointed suites with river views',
      'Excellent food with locally sourced ingredients',
      'Strong community and conservation partnerships',
      'Peaceful riverside setting with forest sounds',
      'Attentive and friendly staff',
    ],
    thingsToKnow: [
      'WiFi is available in the main lodge only and can be slow',
      'The access road can be challenging in heavy rain',
      'No swimming pool on site',
      'Mobile phone signal is limited',
    ],
    featured: true,
    priceRange: '$350-$600 per night',
    faq: [
      {
        question: 'How far is Mahogany Springs Lodge from the Buhoma trailhead?',
        answer:
          'The lodge is approximately 500 metres from the Buhoma gorilla trekking registration point, making it one of the closest luxury lodges to the trailhead.',
      },
      {
        question: 'Does the lodge provide gorilla trekking permits?',
        answer:
          'The lodge can assist in arranging gorilla trekking permits through the Uganda Wildlife Authority, but permits should be booked well in advance as availability is limited.',
      },
      {
        question: 'Is there electricity and hot water?',
        answer:
          'Yes, the lodge has 24-hour hot water and electricity powered by a combination of solar panels and a generator backup system.',
      },
      {
        question: 'Can the lodge accommodate dietary requirements?',
        answer:
          'Yes, the kitchen caters for vegetarian, vegan, gluten-free and other dietary needs with advance notice.',
      },
      {
        question: 'What is the best way to get to Mahogany Springs Lodge?',
        answer:
          'Most guests drive from Entebbe or Kampala (8-10 hours) or fly to the Kihihi airstrip (about 1.5 hours drive to the lodge). Charter flights are also available to the nearby Kayonza airstrip.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 2. Sanctuary Gorilla Forest Camp (Buhoma, Luxury)
  // ──────────────────────────────────────────────
  {
    slug: 'sanctuary-gorilla-forest-camp',
    name: 'Sanctuary Gorilla Forest Camp',
    sector: 'Buhoma',
    budget: 'Luxury',
    shortDescription:
      'An exclusive luxury tented camp set within Bwindi Impenetrable National Park itself, offering intimate gorilla encounters from your doorstep.',
    description:
      'Sanctuary Gorilla Forest Camp is the only luxury camp located inside Bwindi Impenetrable National Park, giving guests an unparalleled sense of immersion in the forest. The camp occupies a clearing within the ancient rainforest near the Buhoma sector, and habituated gorilla families have been known to wander through camp grounds.\n\nEight spacious canvas-and-wood tents are raised on wooden platforms and furnished with handmade furniture, en-suite bathrooms with hot showers and flush toilets, and private decks overlooking the forest. The main tent houses a dining area, lounge and bar, all warmed by an open fire on cool evenings. The camp operates on a full-board basis with all meals, house drinks and laundry included.\n\nOperated by Sanctuary Retreats, the camp sets a high standard for responsible luxury tourism. A portion of revenue supports local conservation and community programmes. The camp\'s location means that guests can walk to the Buhoma trekking assembly point in minutes, and the surrounding forest provides exceptional birding and nature walks.',
    image: '/images/lodges/sanctuary-gorilla-forest-camp.jpg',
    gallery: [
      '/images/lodges/sanctuary-gorilla-forest-camp-1.jpg',
      '/images/lodges/sanctuary-gorilla-forest-camp-2.jpg',
      '/images/lodges/sanctuary-gorilla-forest-camp-3.jpg',
      '/images/lodges/sanctuary-gorilla-forest-camp-4.jpg',
    ],
    location: {
      lat: -1.047,
      lng: 29.613,
      altitude: '1,530 m',
      distanceToGate: 'Inside the park, 5-min walk to Buhoma gate',
      drivingTime: '25 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Luxury Forest Tent',
        description:
          'Spacious canvas tent on a raised wooden platform with king or twin beds, en-suite bathroom with hot shower and flush toilet, and a private forest-facing deck.',
        maxGuests: 2,
      },
      {
        name: 'Family Tent',
        description:
          'Two adjoining tents connected by a covered walkway, providing separate sleeping areas for adults and children with full en-suite facilities.',
        maxGuests: 4,
      },
      {
        name: 'Honeymoon Tent',
        description:
          'The most secluded tent in camp with enhanced furnishings, a copper bathtub on the deck and complimentary sparkling wine on arrival.',
        maxGuests: 2,
      },
    ],
    dining:
      'All meals are included in the full-board rate. The camp serves gourmet cuisine using fresh local produce, with multi-course dinners served by candlelight in the main tent. Breakfast includes a hot buffet before trekking, and packed lunches are provided for gorilla trekking days. House wines, beers, spirits and soft drinks are included. Special dietary requirements are happily accommodated.',
    amenities: [
      'All-inclusive (meals & house drinks)',
      'Hot water (24-hour)',
      'In-tent charging points',
      'Laundry service included',
      'Fireplace lounge',
      'Private decks',
      'Complimentary binoculars',
      'Nightly turndown service',
      'Bush dining experiences',
      'Eco-friendly toiletries',
    ],
    activities: [
      'Gorilla trekking',
      'Forest nature walks',
      'Bird watching',
      'Batwa cultural trail',
      'Community village visits',
      'Night walks (seasonal)',
    ],
    bestFor: ['Couples', 'Honeymooners', 'Luxury seekers', 'Wildlife photographers'],
    pros: [
      'Only luxury camp located inside Bwindi National Park',
      'Gorillas occasionally visit the camp grounds',
      'All-inclusive pricing with meals and drinks',
      'Exceptional forest immersion experience',
      'Walking distance to Buhoma trekking point',
      'Highly trained and attentive staff',
    ],
    thingsToKnow: [
      'Located inside the park so access is via foot from the parking area',
      'No WiFi — the camp emphasises a digital detox experience',
      'Limited to 8 tents so booking well in advance is essential',
      'Not suitable for guests with significant mobility challenges due to forest terrain',
    ],
    featured: true,
    priceRange: '$800-$1,500 per person per night (all-inclusive)',
    faq: [
      {
        question: 'Is the camp really inside the national park?',
        answer:
          'Yes, Sanctuary Gorilla Forest Camp is the only luxury accommodation located within the boundaries of Bwindi Impenetrable National Park.',
      },
      {
        question: 'Do gorillas actually come through the camp?',
        answer:
          'It does happen. Habituated gorilla families occasionally pass through the camp grounds, providing extraordinary close encounters. However, this cannot be guaranteed.',
      },
      {
        question: 'What is included in the rate?',
        answer:
          'Rates are fully inclusive of accommodation, all meals, house drinks (wines, beers, spirits, soft drinks), laundry and guided nature walks. Gorilla trekking permits are charged separately.',
      },
      {
        question: 'How do I get to the camp?',
        answer:
          'Guests are driven to a parking area near Buhoma and then walk a short distance into the forest to reach the camp. Luggage is carried by porters.',
      },
      {
        question: 'Is there a minimum stay?',
        answer:
          'There is no minimum stay, but most guests book at least two nights to allow for a gorilla trekking day and a nature walk or cultural activity day.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 3. Buhoma Lodge (Buhoma, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'buhoma-lodge',
    name: 'Buhoma Lodge',
    sector: 'Buhoma',
    budget: 'Mid-range',
    shortDescription:
      'An intimate lodge within Bwindi National Park itself, featuring ten individually designed treehouse-style chalets with uninterrupted forest views.',
    description:
      'Buhoma Lodge is one of only two lodges situated within the boundaries of Bwindi Impenetrable National Park, giving guests an unmatched sense of immersion in the rainforest. Ten individually designed chalets — built from locally sourced materials in a treehouse style — sit amongst the canopy with spectacular and uninterrupted views across the ancient forest.\n\nThe open-air lounge and bar look directly into the trees, and the restaurant serves traditional Ugandan cuisine alongside international dishes, with the lodge\'s soups drawing particular praise from returning guests. Complimentary post-trek massages help soothe tired muscles, and the staff provide full trekking support including packs, gloves, trekking poles, gaiters and rain ponchos.\n\nAs a community-owned and operated lodge, tourism revenue directly benefits local families. The lodge\'s position within the park means guests can walk to the Buhoma gorilla tracking meeting point in minutes, with trekking success rates exceeding ninety per cent. Free WiFi is available in the main lodge — a rarity in the Bwindi area.',
    image: '/images/lodges/buhoma-lodge.jpg',
    gallery: [
      '/images/lodges/buhoma-lodge-1.jpg',
      '/images/lodges/buhoma-lodge-2.jpg',
      '/images/lodges/buhoma-lodge-3.jpg',
      '/images/lodges/buhoma-lodge-4.jpg',
    ],
    location: {
      lat: -1.0465,
      lng: 29.6098,
      altitude: '1,570 m',
      distanceToGate: '600 m to Buhoma gate',
      drivingTime: '25 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Treehouse Chalet',
        description:
          'Individually designed chalet built from local materials with a treehouse feel, en-suite bathroom with hot shower and private balcony with forest views.',
        maxGuests: 2,
      },
      {
        name: 'Superior Chalet',
        description:
          'Larger chalet with enhanced furnishings, king-size bed, en-suite bathroom with bathtub and shower, and a spacious balcony over the canopy.',
        maxGuests: 2,
      },
      {
        name: 'Family Chalet',
        description:
          'Two-room chalet with a double bed and two single beds, en-suite bathroom and shared veranda, suitable for families.',
        maxGuests: 4,
      },
    ],
    dining:
      'The restaurant serves buffet-style breakfasts and set-menu three-course dinners featuring a mix of Ugandan and international dishes — the soups are a particular highlight. Packed lunches are prepared for trekking days. Fresh vegetables come from local farms and the kitchen caters for vegetarian and other dietary needs with notice. The bar offers wines, beers, spirits and fresh fruit juices.',
    amenities: [
      'Free WiFi in main lodge',
      'Restaurant & Bar',
      'Hot water',
      'Complimentary post-trek massages',
      'Trekking equipment provided',
      'Laundry service',
      'Fireplace lounge',
      'Open-air terrace with views',
      'Boot cleaning service',
      'Airstrip transfers',
      'Charging points in rooms',
    ],
    activities: [
      'Gorilla trekking',
      'Nature walks',
      'Bird watching',
      'Batwa cultural experience',
      'Community visits',
      'Waterfall hikes',
    ],
    bestFor: ['Couples', 'Solo travellers', 'Small groups', 'Value-conscious travellers'],
    pros: [
      'One of only two lodges located inside Bwindi National Park',
      'Community-owned lodge supporting local livelihoods',
      'Complimentary post-trek massages and full trekking equipment provided',
      'Free WiFi — rare in the Bwindi area',
      'Individually designed treehouse-style chalets',
      'Walking distance to the trekking point with 90%+ success rate',
    ],
    thingsToKnow: [
      'Located inside the park — access involves a walk from the parking area',
      'WiFi is available in the main lodge but can be slow',
      'Electricity may be intermittent; generator hours apply',
      'Minimum 2-3 nights recommended; overnight stay required before early-morning treks',
    ],
    featured: true,
    priceRange: '$180-$320 per night',
    faq: [
      {
        question: 'Is Buhoma Lodge community-owned?',
        answer:
          'Yes, the lodge is owned and operated by the local Buhoma community, with tourism revenue directly supporting local development projects.',
      },
      {
        question: 'How far is the lodge from the gorilla trekking starting point?',
        answer:
          'The Buhoma registration and briefing point is approximately 600 metres downhill from the lodge, about a 10-minute walk.',
      },
      {
        question: 'Is the lodge suitable for families with children?',
        answer:
          'Yes, the lodge has family cottages and welcomes children. However, children under 15 are not permitted on gorilla treks per UWA regulations.',
      },
      {
        question: 'What views can I expect?',
        answer:
          'The lodge is positioned on a hilltop with panoramic views over the Bwindi Impenetrable Forest canopy and across to the Virunga volcanoes on clear days.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 4. Ichumbi Gorilla Lodge (Rushaga, Budget)
  // ──────────────────────────────────────────────
  {
    slug: 'ichumbi-gorilla-lodge',
    name: 'Ichumbi Gorilla Lodge',
    sector: 'Rushaga',
    budget: 'Budget',
    shortDescription:
      'A welcoming budget-friendly lodge in the Rushaga sector offering clean rooms and warm hospitality at an affordable price.',
    description:
      'Ichumbi Gorilla Lodge provides comfortable and affordable accommodation in the Rushaga sector of Bwindi Impenetrable National Park. The lodge is a popular choice for budget-conscious travellers who want a clean, well-run base for gorilla trekking without the high price tag of luxury camps. The warm hospitality of the staff makes every guest feel at home.\n\nRooms are arranged in simple but well-maintained cottages with en-suite bathrooms and hot water. The lodge sits on a hillside with views over the surrounding farmland and forest edge. A central dining room serves hearty home-cooked meals, and there is a small bar and lounge area where guests can relax and share stories after their treks.\n\nThe Rushaga sector is home to the largest number of habituated gorilla families in Bwindi, giving trekkers a high chance of a successful encounter. The lodge is a short drive from the Rushaga trekking registration point and the staff can help arrange permits, transport and local guides.',
    image: '/images/lodges/ichumbi-gorilla-lodge.jpg',
    gallery: [
      '/images/lodges/ichumbi-gorilla-lodge-1.jpg',
      '/images/lodges/ichumbi-gorilla-lodge-2.jpg',
      '/images/lodges/ichumbi-gorilla-lodge-3.jpg',
      '/images/lodges/ichumbi-gorilla-lodge-4.jpg',
    ],
    location: {
      lat: -1.197,
      lng: 29.635,
      altitude: '1,800 m',
      distanceToGate: '2 km to Rushaga gate',
      drivingTime: '10 min to Rushaga registration point',
    },
    roomTypes: [
      {
        name: 'Standard Double Room',
        description:
          'Simple room with double bed, en-suite bathroom with hot shower, mosquito net and basic furnishings.',
        maxGuests: 2,
      },
      {
        name: 'Twin Room',
        description:
          'Room with two single beds, en-suite bathroom with hot shower and mosquito nets.',
        maxGuests: 2,
      },
      {
        name: 'Triple Room',
        description:
          'Larger room with one double bed and one single bed, en-suite bathroom, suitable for small groups or families.',
        maxGuests: 3,
      },
      {
        name: 'Single Room',
        description:
          'Compact room for solo travellers with a single bed, en-suite bathroom and hot shower.',
        maxGuests: 1,
      },
    ],
    dining:
      'The lodge serves hearty home-cooked meals in a communal dining room. Breakfast includes eggs, toast, fresh fruit and coffee or tea. Packed lunches are provided for trekking days. Dinner is a set menu of Ugandan cuisine, often featuring matooke, rice, vegetables and grilled meat or fish. Vegetarian options are available on request.',
    amenities: [
      'Hot water',
      'Restaurant',
      'Bar & Lounge',
      'Mosquito nets',
      'Free parking',
      'Luggage storage',
      'Charging points',
      'Garden seating area',
    ],
    activities: [
      'Gorilla trekking',
      'Batwa cultural trail',
      'Nature walks',
      'Bird watching',
      'Community visits',
    ],
    bestFor: ['Budget travellers', 'Solo travellers', 'Backpackers', 'Small groups'],
    pros: [
      'Excellent value for money',
      'Warm and welcoming staff',
      'Close to Rushaga trekking point with many gorilla families',
      'Hot water available in all rooms',
      'Good home-cooked food',
      'Helpful with permit and transport arrangements',
    ],
    thingsToKnow: [
      'Rooms are basic but clean and functional',
      'WiFi is not available',
      'Electricity is limited to generator hours and solar',
      'The access road is unpaved and can be muddy in wet season',
    ],
    featured: true,
    priceRange: '$40-$80 per night',
    faq: [
      {
        question: 'Is Ichumbi Gorilla Lodge suitable for backpackers?',
        answer:
          'Yes, the lodge is one of the most affordable options near Bwindi and is popular with backpackers and budget travellers.',
      },
      {
        question: 'Does the lodge have hot water?',
        answer:
          'Yes, all rooms have en-suite bathrooms with hot water showers heated by solar or firewood systems.',
      },
      {
        question: 'Can the lodge help arrange gorilla trekking permits?',
        answer:
          'Yes, the staff can assist with permit bookings through UWA, though permits should be reserved as far in advance as possible.',
      },
      {
        question: 'Why choose the Rushaga sector?',
        answer:
          'Rushaga has the largest number of habituated gorilla families in Bwindi, which means more permit availability and a high chance of a successful trek.',
      },
      {
        question: 'Is there a restaurant on site?',
        answer:
          'Yes, the lodge has a dining room serving three meals a day plus packed lunches for trekking days.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 5. Ride 4 A Woman Guesthouse (Buhoma, Budget)
  // ──────────────────────────────────────────────
  {
    slug: 'ride-4-a-woman-guesthouse',
    name: 'Ride 4 A Woman Guesthouse',
    sector: 'Buhoma',
    budget: 'Budget',
    shortDescription:
      'A social enterprise guesthouse in Buhoma where your stay directly funds education, healthcare and economic opportunities for local women — clean rooms, warm hospitality, and real community impact.',
    description:
      'Ride 4 A Woman Guesthouse is a social enterprise accommodation in the Buhoma area, founded to support women\'s empowerment and community development around Bwindi Impenetrable National Park. The guesthouse provides clean, comfortable rooms at budget-friendly prices, and all profits are reinvested into programmes that provide education, healthcare and economic opportunities for local women.\n\nThe guesthouse is run by local women who take pride in offering warm hospitality and home-cooked Ugandan meals. Rooms are simple but well-kept, with en-suite or shared bathroom options. The property sits within walking distance of the Buhoma gorilla trekking starting point, making it a practical and affordable base for visitors to the park.\n\nStaying here is more than just a place to sleep — it is an opportunity to directly support a meaningful community initiative. Guests often comment on the genuine warmth of the hosts and the satisfaction of knowing their stay makes a tangible difference in the lives of local women and their families.',
    image: '/images/lodges/ride-4-a-woman-guesthouse.jpg',
    gallery: [
      '/images/lodges/ride-4-a-woman-guesthouse-1.jpg',
      '/images/lodges/ride-4-a-woman-guesthouse-2.jpg',
      '/images/lodges/ride-4-a-woman-guesthouse-3.jpg',
      '/images/lodges/ride-4-a-woman-guesthouse-4.jpg',
    ],
    location: {
      lat: -1.049,
      lng: 29.608,
      altitude: '1,550 m',
      distanceToGate: '1 km to Buhoma gate',
      drivingTime: '20 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Standard Double Room',
        description:
          'Clean room with double bed, mosquito net and en-suite bathroom with hot shower.',
        maxGuests: 2,
      },
      {
        name: 'Twin Room',
        description:
          'Room with two single beds, mosquito nets and en-suite bathroom.',
        maxGuests: 2,
      },
      {
        name: 'Budget Single Room',
        description:
          'Simple room with single bed, mosquito net and access to shared bathroom facilities.',
        maxGuests: 1,
      },
    ],
    dining:
      'Meals are prepared by local women using fresh ingredients from nearby farms. Breakfast includes eggs, chapati, fresh fruit and tea or coffee. Dinner features traditional Ugandan dishes such as matooke, beans, groundnut sauce and grilled chicken. Packed lunches are available for trekking days. The guesthouse can accommodate vegetarian diets with advance notice.',
    amenities: [
      'Hot water',
      'Restaurant',
      'Mosquito nets',
      'Garden seating',
      'Charging points',
      'Secure parking',
      'Community craft shop',
    ],
    activities: [
      'Gorilla trekking',
      'Traditional cooking classes',
      'Basket weaving workshops',
      'Bakiga dance performances',
      'Biking community tours',
      'Women\'s cooperative visits',
      'Nature walks',
      'Bird watching',
    ],
    bestFor: ['Budget travellers', 'Solo travellers', 'Socially conscious travellers', 'Backpackers'],
    pros: [
      'Directly supports women\'s empowerment programmes',
      'Warm and genuine local hospitality',
      'Walking distance to Buhoma trekking point',
      'Very affordable rates',
      'Authentic cultural experience',
      'Delicious home-cooked Ugandan food',
    ],
    thingsToKnow: [
      'Rooms are basic and simple — this is not a luxury stay',
      'WiFi is not available',
      'Some rooms have shared bathrooms',
      'Electricity is limited; bring a power bank',
    ],
    featured: true,
    priceRange: '$30-$60 per night',
    faq: [
      {
        question: 'What does Ride 4 A Woman do?',
        answer:
          'Ride 4 A Woman is a social enterprise that empowers local women through education, healthcare and income-generating activities. All guesthouse profits support these programmes.',
      },
      {
        question: 'Is it safe and clean?',
        answer:
          'Yes, the guesthouse is well-maintained and clean. Rooms are simple but comfortable, and the staff take pride in keeping the property in good condition.',
      },
      {
        question: 'How close is it to the gorilla trekking point?',
        answer:
          'The guesthouse is about 1 kilometre from the Buhoma gorilla trekking registration point, approximately a 15-minute walk.',
      },
      {
        question: 'Can I volunteer or get involved?',
        answer:
          'Yes, the organisation welcomes volunteers and donations. Speak to the staff during your stay to learn about opportunities to get involved.',
      },
      {
        question: 'Do they offer airport transfers?',
        answer:
          'The guesthouse can help arrange transport from Kihihi airstrip or Entebbe/Kampala at an additional cost.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 6. Rushaga Gorilla Camp (Rushaga, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'rushaga-gorilla-camp',
    name: 'Rushaga Gorilla Camp',
    seoTitle: 'Rushaga Gorilla Camp – Tented Safari in Bwindi',
    sector: 'Rushaga',
    budget: 'Mid-range',
    shortDescription:
      'Tented safari camp in the Rushaga sector, 1.5 km to the trekking gate. Multiple habituated gorilla families, campfire atmosphere, from $120/night.',
    description:
      'Rushaga Gorilla Camp provides a genuine tented safari experience in one of Bwindi\'s most productive gorilla trekking sectors. The camp is set on a hillside above the Rushaga area, surrounded by cultivated terraces and forest edge, with views stretching across the valley to the forested ridges of the national park.\n\nAccommodation consists of spacious safari tents mounted on raised wooden platforms, each with comfortable beds, en-suite bathroom with hot bucket shower, and a private veranda. The central mess tent serves as dining room, bar and lounge, with a campfire area outside where guests gather in the evenings to share their trekking stories.\n\nThe Rushaga sector is home to several habituated gorilla families, including some of the more recently habituated groups that offer a particularly authentic trekking experience. The camp staff are experienced in the area and can arrange all activities including gorilla trekking, the Batwa trail, birding walks and community visits.\n\nThe Rushaga sector holds the highest concentration of habituated gorilla families within Bwindi Impenetrable National Park — a UNESCO World Heritage Site and one of the world\'s most significant mountain gorilla destinations. The presence of multiple family groups in the same sector significantly increases the likelihood of a successful trek, and makes Rushaga the sector of choice for travellers focused on gorilla encounters above all else.',
    image: '/images/lodges/rushaga-gorilla-camp.jpg',
    gallery: [
      '/images/lodges/rushaga-gorilla-camp-1.jpg',
      '/images/lodges/rushaga-gorilla-camp-2.jpg',
      '/images/lodges/rushaga-gorilla-camp-3.jpg',
      '/images/lodges/rushaga-gorilla-camp-4.jpg',
    ],
    location: {
      lat: -1.201,
      lng: 29.63,
      altitude: '1,850 m',
      distanceToGate: '1.5 km to Rushaga gate',
      drivingTime: '10 min to Rushaga registration point',
    },
    roomTypes: [
      {
        name: 'Safari Tent',
        description:
          'Spacious canvas tent on a raised platform with double or twin beds, en-suite bathroom with hot bucket shower and a private veranda.',
        maxGuests: 2,
      },
      {
        name: 'Family Safari Tent',
        description:
          'Extra-large tent with partitioned sleeping areas for adults and children, en-suite bathroom and shared veranda.',
        maxGuests: 4,
      },
      {
        name: 'Single Safari Tent',
        description:
          'Comfortable tent for solo travellers with a single bed, en-suite bathroom and veranda.',
        maxGuests: 1,
      },
    ],
    dining:
      'Meals are served in the central mess tent and feature a combination of Ugandan and Western cuisine. Breakfast is a full hot spread, lunch can be taken at camp or packed for trekking, and dinner is a three-course set menu. A campfire area provides a communal gathering spot in the evenings. Vegetarian and dietary needs are accommodated with notice.',
    amenities: [
      'Hot water (bucket showers)',
      'Restaurant & Bar',
      'Campfire area',
      'Private verandas',
      'Mosquito nets',
      'Solar lighting',
      'Charging points in mess tent',
      'Complimentary tea & coffee',
    ],
    activities: [
      'Gorilla trekking',
      'Batwa cultural trail',
      'Nature walks',
      'Bird watching',
      'Community visits',
      'Waterfall hikes',
    ],
    bestFor: ['Couples', 'Adventure seekers', 'Safari enthusiasts', 'Small groups'],
    pros: [
      'Authentic tented safari experience',
      'Located in the gorilla-rich Rushaga sector',
      'Good value mid-range pricing',
      'Friendly and knowledgeable camp staff',
      'Evening campfire atmosphere',
      'Multiple habituated gorilla families nearby',
    ],
    thingsToKnow: [
      'Hot water is provided by bucket shower system — efficient but not instant',
      'No WiFi available at the camp',
      'The camp is in a rural area with limited mobile signal',
      'Access road is unpaved and requires a 4x4, especially in wet season',
    ],
    featured: true,
    priceRange: '$120-$250 per night',
    faq: [
      {
        question: 'What is a bucket shower?',
        answer:
          'Hot water is heated and delivered in a large bucket that feeds a gravity shower head. It provides a generous amount of hot water and is a classic element of the tented safari experience.',
      },
      {
        question: 'How many gorilla families are in the Rushaga sector?',
        answer:
          'Rushaga is home to the largest concentration of habituated gorilla families in Bwindi, with several groups available for standard trekking and Gorilla Habituation Experience (GHEX) permits. The exact number of trekking-available groups can change with UWA decisions — the camp team provides up-to-date information on arrival.',
      },
      {
        question: 'Is the camp open year-round?',
        answer:
          'Yes, the camp operates throughout the year. During the wet season (March–May and October–November) the trails are muddier but the forest is lush and green.',
      },
      {
        question: 'Do I need a 4x4 vehicle to reach the camp?',
        answer:
          'A 4x4 vehicle is strongly recommended, especially during the wet season. The camp can arrange transfers from nearby airstrips.',
      },
      {
        question: 'How much does a gorilla trekking permit cost in Bwindi?',
        answer:
          'A gorilla trekking permit costs $800 per person for foreign non-residents. Permits are booked separately through the Uganda Wildlife Authority (UWA) and are not included in the lodge rate. $10 from each permit goes directly to the local communities surrounding Bwindi Impenetrable National Park. Source: Uganda Wildlife Authority (ugandawildlife.org) — prices subject to change.',
      },
      {
        question: 'Where can I see mountain gorillas in Uganda?',
        answer:
          'Mountain gorillas can be observed in Bwindi Impenetrable National Park, a UNESCO World Heritage Site in southwestern Uganda, and in Mgahinga Gorilla National Park. The Rushaga sector in southern Bwindi has the highest concentration of habituated gorilla families and is considered one of the most productive areas for gorilla trekking.',
      },
      {
        question: 'What does "habituated" mean for a gorilla family?',
        answer:
          'Habituated gorilla families are groups that have been gradually accustomed to human presence over a period of several years. Only once a family is fully habituated does the Uganda Wildlife Authority issue trekking permits for that group. Some of the more recently habituated families in Rushaga offer a particularly unfiltered and authentic encounter.',
      },
      {
        question: 'What is the community contribution from gorilla permits?',
        answer:
          '$10 from every gorilla trekking permit sold is channelled directly to communities surrounding Bwindi Impenetrable National Park. These funds support local conservation projects and household livelihoods — a model that ties the economic wellbeing of local communities to the protection of the gorillas and their habitat.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 7. Silverback Lodge (Buhoma, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'silverback-lodge',
    name: 'Silverback Lodge',
    sector: 'Buhoma',
    budget: 'Mid-range',
    shortDescription:
      'A thoughtfully redesigned lodge in the Buhoma sector featuring twelve forest-view "Nests" with private sunken tubs and an on-site wellness spa.',
    description:
      'Silverback Lodge has been reimagined as a sanctuary of quiet luxury set within the Bwindi Impenetrable Forest at over 2,600 metres elevation. Clean lines, natural textures and soulfully crafted spaces honour local materials and Bakiga culture while providing contemporary comfort — the design philosophy prioritises authenticity over excess.\n\nTwelve guest rooms — called Nests — sit on a ridge top with panoramic views across the forest treetops. Each Nest features a private patio with a sunken tub offering hot or cold soaking options, floor-to-ceiling windows and thoughtful furnishings. The Wellnest Spa provides treatments immersed in the natural surroundings, and the forest-edge restaurant serves cuisine built on locally inspired flavours.\n\nThe lodge is managed by Marasa Africa and draws its staff from the surrounding community. Beyond gorilla trekking, Silverback arranges Batwa cultural encounters, guided birding walks covering over 350 species including nine Albertine Rift endemics, coffee experiences with local growers, and community trail visits. Access is via nearby Kihihi Airstrip, scenic overland routes through Uganda\'s highlands or direct helicopter arrival.',
    image: '/images/lodges/silverback-lodge.jpg',
    gallery: [
      '/images/lodges/silverback-lodge-1.jpg',
      '/images/lodges/silverback-lodge-2.jpg',
      '/images/lodges/silverback-lodge-3.jpg',
      '/images/lodges/silverback-lodge-4.jpg',
    ],
    location: {
      lat: -1.0475,
      lng: 29.609,
      altitude: '1,560 m',
      distanceToGate: '800 m to Buhoma gate',
      drivingTime: '25 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Nest Room',
        description:
          'Ridge-top room with king or twin beds, floor-to-ceiling forest views, en-suite bathroom and a private patio with sunken tub.',
        maxGuests: 2,
      },
      {
        name: 'Family Nest',
        description:
          'Spacious room with separate sleeping areas for adults and children, en-suite bathroom, private patio with sunken tub and forest views.',
        maxGuests: 4,
      },
    ],
    dining:
      'The forest-edge restaurant serves inspired cuisine using locally sourced ingredients, with a menu that blends Ugandan traditions and international techniques. Buffet breakfasts, packed lunches for trekking days and set-menu dinners are all available. The bar stocks premium wines, craft beers, spirits and fresh juices. Dietary requirements are catered for with prior notice.',
    amenities: [
      'Wellnest Spa',
      'Restaurant & Bar',
      'Private sunken tubs',
      'Hot water (24-hour)',
      'WiFi',
      'Laundry service',
      'Fireplaces & terraces',
      'Gift shop',
      'Charging points in rooms',
      'Free parking',
      'Helicopter landing',
    ],
    activities: [
      'Gorilla trekking',
      'Wellnest Spa treatments',
      'Bird watching (350+ species, 9 Albertine Rift endemics)',
      'Batwa cultural encounters',
      'Coffee experience with local growers',
      'Community trails & artisan visits',
      'Guided forest walks',
    ],
    bestFor: ['Couples', 'Honeymooners', 'Wellness seekers', 'Wildlife photographers'],
    pros: [
      'Thoughtfully redesigned with contemporary quiet-luxury aesthetic',
      'Private sunken tubs on every patio with forest views',
      'On-site Wellnest Spa for post-trek recovery',
      'Close walk to Buhoma trekking registration point',
      'Over 350 bird species including 9 Albertine Rift endemics',
      'Helicopter access available alongside road and airstrip transfers',
    ],
    thingsToKnow: [
      'At 2,600 m altitude, evenings can be cool — warm clothing recommended',
      'WiFi is available but connectivity can be variable in this remote location',
      'The lodge emphasises a digital detox and mindful experience',
      'Road access requires a 4x4, especially in the wet season',
    ],
    featured: true,
    priceRange: '$300-$550 per night',
    faq: [
      {
        question: 'How far is Silverback Lodge from the gorilla trekking point?',
        answer:
          'The Buhoma gorilla trekking registration point is about 800 metres from the lodge, approximately a 10-15 minute walk.',
      },
      {
        question: 'Does the lodge have WiFi?',
        answer:
          'WiFi is available in the main lodge area, though speeds can be slow due to the remote location. It is suitable for basic browsing and messaging.',
      },
      {
        question: 'Can the lodge arrange airport transfers?',
        answer:
          'Yes, the lodge can arrange transfers from Kihihi or Kayonza airstrip, as well as road transfers from Entebbe or Kampala.',
      },
      {
        question: 'Is the lodge suitable for solo travellers?',
        answer:
          'Yes, the lodge has single cottages and the communal dining and lounge areas are great for meeting fellow travellers.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 8. Gorilla Valley Lodge (Rushaga, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'gorilla-valley-lodge',
    name: 'Gorilla Valley Lodge',
    sector: 'Rushaga',
    budget: 'Mid-range',
    shortDescription:
      'A well-appointed mid-range lodge in the Rushaga sector offering comfortable bandas with valley views and easy access to gorilla trekking.',
    description:
      'Gorilla Valley Lodge sits directly on the border of Bwindi Impenetrable Forest in the Rushaga sector — so close that mountain gorillas have been known to wander into the garden from the neighbouring forest. Twelve en-suite rooms are built on the steep slope to maximise the dramatic forest views, each with a private terrace looking out over the canopy and the distant Virunga volcanoes.\n\nThe rooms feature grass-thatch roofing, solar-heated hot water and comfortable beds, with interiors simply but tastefully decorated using local textiles and wooden furniture. The central lodge houses a restaurant, fully stocked bar and lounge, providing a warm space for meals and evening relaxation. Flexible board options — bed and breakfast, half board or full board — let guests choose the arrangement that suits them.\n\nThe Rushaga sector is home to the largest concentration of habituated gorilla families in Bwindi, and the lodge offers access to both standard gorilla trekking and the extended gorilla habituation experience. The surrounding landscape of terraced farms and banana plantations provides a scenic backdrop, while Batwa community visits and forest walks round out the activity programme.',
    image: '/images/lodges/gorilla-valley-lodge.jpg',
    gallery: [
      '/images/lodges/gorilla-valley-lodge-1.jpg',
      '/images/lodges/gorilla-valley-lodge-2.jpg',
      '/images/lodges/gorilla-valley-lodge-3.jpg',
      '/images/lodges/gorilla-valley-lodge-4.jpg',
    ],
    location: {
      lat: -1.1985,
      lng: 29.632,
      altitude: '1,820 m',
      distanceToGate: '2 km to Rushaga gate',
      drivingTime: '10 min to Rushaga registration point',
    },
    roomTypes: [
      {
        name: 'Standard Banda',
        description:
          'Thatched-roof cottage with double or twin beds, en-suite bathroom with hot shower and a private veranda with valley views.',
        maxGuests: 2,
      },
      {
        name: 'Superior Banda',
        description:
          'Larger cottage with king bed, sitting area, en-suite bathroom and spacious veranda.',
        maxGuests: 2,
      },
      {
        name: 'Family Banda',
        description:
          'Two-room cottage with separate sleeping areas, en-suite bathroom and a shared veranda for families.',
        maxGuests: 4,
      },
      {
        name: 'Single Banda',
        description:
          'Comfortable solo cottage with single bed, en-suite bathroom and veranda.',
        maxGuests: 1,
      },
    ],
    dining:
      'The restaurant serves buffet breakfasts, packed lunches for trekking days, and set-menu dinners with a mix of Ugandan and Western dishes. Ingredients are sourced locally and the kitchen is happy to accommodate vegetarian and other dietary needs. The bar serves local and imported beers, wines and soft drinks by a cosy fireplace.',
    amenities: [
      'WiFi (main lodge)',
      'Restaurant & Bar',
      'Hot water',
      'Fireplace lounge',
      'Laundry service',
      'Private verandas',
      'Garden area',
      'Free parking',
      'Charging points',
    ],
    activities: [
      'Gorilla trekking',
      'Batwa cultural trail',
      'Nature walks',
      'Bird watching',
      'Community walks',
      'Coffee tours',
    ],
    bestFor: ['Couples', 'Families', 'Small groups', 'Nature lovers'],
    pros: [
      'Directly borders the forest — gorillas occasionally visit the garden',
      'Dramatic forest and volcano views from every room',
      'Flexible board options (B&B, half or full board)',
      'Good access to Rushaga trekking with multiple gorilla families',
      'Gorilla habituation experience available',
      'Peaceful setting with immersive forest sounds',
    ],
    thingsToKnow: [
      'WiFi is available in the main lodge only',
      'A 4x4 vehicle is recommended for access',
      'The lodge is in a rural area with limited mobile signal',
      'Electricity operates on a generator schedule supplemented by solar',
    ],
    featured: true,
    priceRange: '$130-$260 per night',
    faq: [
      {
        question: 'What are bandas?',
        answer:
          'Bandas are individual cottages with thatched roofs, typical of East African lodge architecture. They offer privacy and are more solid than tents.',
      },
      {
        question: 'How many gorilla families can be tracked from Rushaga?',
        answer:
          'The Rushaga sector has the most habituated gorilla families in Bwindi, providing good permit availability and varied trekking experiences.',
      },
      {
        question: 'Is the lodge eco-friendly?',
        answer:
          'The lodge uses solar power to supplement generator electricity, sources food locally, and employs staff from surrounding communities.',
      },
      {
        question: 'Can the lodge arrange transport from Kigali?',
        answer:
          'Yes, the lodge can arrange cross-border transfers from Kigali, Rwanda, which is approximately 4-5 hours drive via the Cyanika border crossing.',
      },
      {
        question: 'Is there a campfire area?',
        answer:
          'The main lodge has an indoor fireplace lounge. Outdoor campfires can be arranged on request for special occasions.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 9. Clouds Mountain Gorilla Lodge (Nkuringo, Luxury)
  // ──────────────────────────────────────────────
  {
    slug: 'clouds-mountain-gorilla-lodge',
    name: 'Clouds Mountain Gorilla Lodge',
    sector: 'Nkuringo',
    budget: 'Luxury',
    shortDescription:
      'An exclusive luxury lodge perched on a ridge above the Nkuringo sector with breathtaking views of the Virunga volcanoes and the Rift Valley.',
    description:
      'Clouds Mountain Gorilla Lodge occupies a dramatic position on Nteko Ridge above the Nkuringo sector, with panoramic views stretching across the Bwindi forest canopy to the chain of Virunga volcanoes and the vast Albertine Rift Valley. Built nearly two decades ago specifically for habitat protection and community conservation, the lodge remains one of the most visually spectacular properties in all of East Africa.\n\nSix one-bedroom stone cottages and two two-bedroom family cottages are individually designed with spacious living areas warmed by wood-burning fireplaces. Each is decorated with works by local artists and furnished with deep plush sofas, en-suite bathrooms with bathtub and rain shower, underfloor heating and panoramic windows. The main lodge chalet features five fireplaces, an elegant dining room, bar and a wraparound terrace. An organic kitchen garden allows guests to pick their own greens, and a massage spa set in a traditional wattle hut overlooks the forest.\n\nOperated by Wild Places Africa in partnership with the Nkuringo Community Conservation and Development Foundation, the lodge provides direct access to the Nkuringo gorilla family — whose trailhead sits just outside the property — as well as seven additional habituated families at nearby Rushaga via a short transfer.',
    image: '/images/lodges/clouds-mountain-gorilla-lodge.jpg',
    gallery: [
      '/images/lodges/clouds-mountain-gorilla-lodge-1.jpg',
      '/images/lodges/clouds-mountain-gorilla-lodge-2.jpg',
      '/images/lodges/clouds-mountain-gorilla-lodge-3.jpg',
      '/images/lodges/clouds-mountain-gorilla-lodge-4.jpg',
    ],
    location: {
      lat: -1.127,
      lng: 29.587,
      altitude: '1,920 m',
      distanceToGate: '3 km to Nkuringo gate (steep descent)',
      drivingTime: '20 min drive or 1-hour hike to Nkuringo registration point',
    },
    roomTypes: [
      {
        name: 'Standard Cottage',
        description:
          'Individually designed stone cottage with king or twin beds, private fireplace, en-suite bathroom with bathtub and rain shower, and panoramic windows.',
        maxGuests: 2,
      },
      {
        name: 'Premium Cottage',
        description:
          'Larger corner cottage with enhanced views, sitting area, private fireplace, en-suite bathroom with deep soaking tub and separate rain shower.',
        maxGuests: 2,
      },
      {
        name: 'Family Cottage',
        description:
          'Two-bedroom cottage with interconnecting rooms, two en-suite bathrooms, private fireplace and a shared lounge area.',
        maxGuests: 4,
      },
    ],
    dining:
      'The lodge offers a full-board dining experience with multi-course gourmet meals prepared using fresh local ingredients and paired with carefully selected wines. Breakfast is served on the terrace overlooking the volcanoes, packed lunches are provided for trekking days, and candlelit dinners in the main lodge are a highlight. The bar is well-stocked with premium spirits, wines and cocktails. All dietary requirements are catered for.',
    amenities: [
      'WiFi in main lodge',
      'Restaurant & Bar',
      'Massage spa (forest-view wattle hut)',
      'Organic kitchen garden',
      'Hot water (24-hour)',
      'Private fireplaces (5 in main lodge)',
      'Underfloor heating',
      'Bathtubs in every room',
      'Personal butler service',
      'Laundry service',
      'Gift shop',
      'Sundowner terrace',
      'Binoculars provided',
      'Complimentary house drinks',
      'Tea & coffee delivered to rooms',
    ],
    activities: [
      'Gorilla trekking (Nkuringo family trailhead at lodge)',
      'Access to 7+ gorilla families at Rushaga',
      'Nature walks & hiking trails',
      'Bird watching',
      'Batwa cultural trail',
      'Organic garden visits (pick-your-own)',
      'Massage spa treatments',
      'Volcano viewpoint hikes',
    ],
    bestFor: ['Couples', 'Honeymooners', 'Luxury seekers', 'Photographers'],
    pros: [
      'Arguably the most spectacular views of any lodge near Bwindi',
      'Beautifully designed cottages with fireplaces and underfloor heating',
      'Community-owned lodge supporting local livelihoods',
      'Gourmet dining with volcano views',
      'Nkuringo sector offers a more rugged and adventurous trekking experience',
      'Exceptional sundowner terrace',
    ],
    thingsToKnow: [
      'The trek from the lodge to the Nkuringo gorilla trekking point involves a steep descent and ascent',
      'At 1,920 m altitude, temperatures can drop significantly in the evening — warm clothing is essential',
      'The Nkuringo sector is less visited than Buhoma, meaning fewer crowds but more challenging terrain',
      'Access road is steep and requires a 4x4 vehicle',
    ],
    featured: false,
    priceRange: '$500-$900 per night (full board)',
    faq: [
      {
        question: 'What makes the views from Clouds Lodge special?',
        answer:
          'The lodge sits on a ridge at 1,920 metres with unobstructed panoramic views stretching across the Bwindi canopy to the chain of Virunga volcanoes and the Albertine Rift Valley — a truly dramatic setting.',
      },
      {
        question: 'Is the trek to Nkuringo trekking point difficult?',
        answer:
          'The descent from the lodge to the Nkuringo registration point is steep and takes about an hour on foot. A vehicle transfer is also available on a longer but less strenuous route.',
      },
      {
        question: 'Is the lodge heated?',
        answer:
          'Yes, all cottages have private fireplaces and underfloor heating, which are welcome at the lodge\'s altitude where evening temperatures can be cool.',
      },
      {
        question: 'Is the lodge community-owned?',
        answer:
          'Yes, Clouds Mountain Gorilla Lodge operates in partnership with the Nkuringo community, and a significant share of revenue supports local development and conservation.',
      },
      {
        question: 'What is included in the rate?',
        answer:
          'Rates include full-board accommodation (all meals), house drinks, laundry, guided nature walks and community visits. Gorilla trekking permits are booked separately.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 10. Nkuringo Bwindi Gorilla Lodge (Nkuringo, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'nkuringo-bwindi-gorilla-lodge',
    name: 'Nkuringo Bwindi Gorilla Lodge',
    sector: 'Nkuringo',
    budget: 'Mid-range',
    shortDescription:
      'An award-winning eco-lodge on Nteko Ridge in the Nkuringo sector, with sweeping volcano views, a wellness spa and a commitment to carbon neutrality.',
    description:
      'Nkuringo Bwindi Gorilla Lodge is an award-winning eco-retreat perched on Nteko Ridge at 2,161 metres above sea level, overlooking the Bwindi forest canopy, the Kashasha River Valley and the chain of Virunga volcanoes. Established in 2007, the lodge has evolved from a remote ridge-top campsite into a refined property that balances sustainability with comfort — operating as a carbon-neutral facility in a naturally mosquito-free highland environment.\n\nAccommodation ranges from Standard Garden Cottages and Deluxe Garden Cottages to spacious Luxury Forest Suites and two-bedroom Family Villas, all built from volcanic stone with African-inspired interiors. The Mist Spa offers wellness treatments after a day on the trails, and the restaurant serves African-inspired cuisine daily from early morning to late evening. Sundowner drinks on the ridge terrace with volcano views are a highlight.\n\nBeyond gorilla trekking, the lodge arranges golden monkey tracking, walking safaris, Batwa cultural forest experiences, volcano hiking, Lake Mutanda canoeing, coffee farm visits and cocktail masterclasses. The lodge has earned a TripAdvisor Travellers\' Choice Award and World Travel Awards recognition for its combination of eco-credentials, community impact and guest experience.',
    image: '/images/lodges/nkuringo-bwindi-gorilla-lodge.jpg',
    gallery: [
      '/images/lodges/nkuringo-bwindi-gorilla-lodge-1.jpg',
      '/images/lodges/nkuringo-bwindi-gorilla-lodge-2.jpg',
      '/images/lodges/nkuringo-bwindi-gorilla-lodge-3.jpg',
      '/images/lodges/nkuringo-bwindi-gorilla-lodge-4.jpg',
    ],
    location: {
      lat: -1.13,
      lng: 29.59,
      altitude: '1,880 m',
      distanceToGate: '2.5 km to Nkuringo gate',
      drivingTime: '15 min to Nkuringo registration point',
    },
    roomTypes: [
      {
        name: 'Standard Garden Cottage',
        description:
          'Volcanic stone cottage (38 m²) with double or twin beds, en-suite bathroom with hot shower and a garden-facing veranda.',
        maxGuests: 2,
      },
      {
        name: 'Deluxe Garden Cottage',
        description:
          'Larger cottage (45 m²) with king or twin beds, two en-suite bathrooms, sitting area and a veranda with valley views.',
        maxGuests: 2,
      },
      {
        name: 'Luxury Forest Suite',
        description:
          'Spacious suite (90 m²) with king bed, separate living area, two en-suite bathrooms and panoramic forest and volcano views.',
        maxGuests: 2,
      },
      {
        name: 'Two-Bedroom Family Villa',
        description:
          'Two separate bedrooms with two en-suite bathrooms, shared living area and a veranda — ideal for families or small groups.',
        maxGuests: 4,
      },
    ],
    dining:
      'The restaurant operates daily from 6 AM to 10 PM, serving African-inspired cuisine with locally sourced ingredients. Hearty breakfasts, packed lunches for trekking days and multi-course dinners are all available. The bar offers cocktails, wines, beers and warm beverages. Cocktail masterclass experiences can be arranged. Dietary needs are accommodated with advance notice.',
    amenities: [
      'WiFi',
      'Mist Spa & wellness',
      'Restaurant & Bar (6 AM – 10 PM)',
      'Hot water (24-hour)',
      'Fireplace lounge',
      'Laundry service',
      'Sundowner terrace',
      'Free parking',
      'Charging points',
      'Secure credit card payments',
      'Airport & accommodation transfers',
    ],
    activities: [
      'Gorilla trekking',
      'Golden monkey tracking',
      'Walking safaris & nature trails',
      'Batwa cultural forest experience',
      'Bird watching',
      'Volcano hiking (Virunga peaks)',
      'Lake Mutanda canoeing',
      'Coffee farm experience',
      'Cocktail masterclasses',
      'Sundowner viewpoint experiences',
    ],
    bestFor: ['Couples', 'Eco-conscious travellers', 'Adventure seekers', 'Honeymooners'],
    pros: [
      'Award-winning eco-lodge with carbon-neutral operations',
      'Stunning 360-degree views of volcanoes, forest and Rift Valley',
      'Mist Spa for post-trek wellness treatments',
      'Wide range of room types from garden cottages to luxury suites',
      'Mosquito-free altitude at 2,161 metres',
      'Extensive activity programme beyond gorilla trekking',
    ],
    thingsToKnow: [
      'The Nkuringo trekking route involves steep terrain — good fitness is recommended',
      'At 2,161 m altitude, evenings can be chilly — bring warm layers',
      'WiFi is available but speeds vary in this remote location',
      'The access road requires a 4x4 vehicle',
    ],
    featured: false,
    priceRange: '$180-$450 per night',
    faq: [
      {
        question: 'Is the Nkuringo sector more challenging than Buhoma?',
        answer:
          'Yes, the terrain in Nkuringo is generally steeper and more demanding than Buhoma. However, the trekking experience is often considered more adventurous and the sector is less crowded.',
      },
      {
        question: 'How does the community benefit from the lodge?',
        answer:
          'The lodge is community-owned, and a portion of all revenue goes directly to local schools, health centres and conservation initiatives in the Nkuringo area.',
      },
      {
        question: 'Can I reach the lodge from Kigali?',
        answer:
          'Yes, Kigali is approximately 4-5 hours by road via the Cyanika border. The lodge can arrange cross-border transfers.',
      },
      {
        question: 'What wildlife can I see besides gorillas?',
        answer:
          'The Nkuringo area is rich in birdlife with over 350 species. You may also spot black-and-white colobus monkeys, L\'Hoest\'s monkeys and various forest duikers on nature walks.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 11. Gorilla Safari Lodge (Rushaga, Luxury)
  // ──────────────────────────────────────────────
  {
    slug: 'gorilla-safari-lodge',
    name: 'Gorilla Safari Lodge',
    sector: 'Rushaga',
    budget: 'Luxury',
    shortDescription:
      'A refined luxury lodge in the Rushaga sector with 21 rooms named after individual gorillas, just a five-minute walk from the trekking briefing point.',
    description:
      'Gorilla Safari Lodge sits at the edge of Bwindi Impenetrable Forest in the Rushaga sector, offering luxury accommodation just a five-minute walk from the gorilla trekking briefing point. Managed by Crystal Lodges Uganda, the property features twenty-one rooms connected by cobbled pathways with wooden railings — each room named after an individual gorilla or gorilla family from the surrounding forest.\n\nThe main lodge houses a dining room, relaxation lounge, spa treatment room and bar, all designed to help guests unwind after hours on the forest trails. The interiors blend contemporary African design with locally sourced stone and timber, and private balconies frame the Rushaga valley and forested ridges beyond.\n\nThe Rushaga sector is home to the largest concentration of habituated gorilla families in Bwindi, and the lodge is one of the few properties offering access to both standard gorilla trekking and the extended gorilla habituation experience — a full-day programme allowing four hours with a gorilla family. Cultural tours to Batwa communities, mountain biking, guided forest treks to Bayenda Falls and community walks round out the activity programme.',
    image: '/images/lodges/gorilla-safari-lodge.jpg',
    gallery: [
      '/images/lodges/gorilla-safari-lodge-1.jpg',
      '/images/lodges/gorilla-safari-lodge-2.jpg',
      '/images/lodges/gorilla-safari-lodge-3.jpg',
      '/images/lodges/gorilla-safari-lodge-4.jpg',
    ],
    location: {
      lat: -1.195,
      lng: 29.634,
      altitude: '1,830 m',
      distanceToGate: '1 km to Rushaga gate',
      drivingTime: '5 min to Rushaga registration point',
    },
    roomTypes: [
      {
        name: 'Luxury Cottage',
        description:
          'Spacious stone-and-timber cottage with king or twin beds, en-suite bathroom with bathtub and rain shower, private fireplace and a balcony with valley views.',
        maxGuests: 2,
      },
      {
        name: 'Premium Suite',
        description:
          'The lodge\'s finest accommodation with separate bedroom and sitting room, en-suite bathroom with freestanding bathtub, fireplace and panoramic balcony.',
        maxGuests: 2,
      },
      {
        name: 'Family Cottage',
        description:
          'Two interconnected rooms with separate sleeping areas, en-suite bathroom and a shared balcony, ideal for families.',
        maxGuests: 4,
      },
      {
        name: 'Honeymoon Cottage',
        description:
          'Secluded cottage with four-poster king bed, outdoor bathtub, private fireplace and dedicated butler service.',
        maxGuests: 2,
      },
    ],
    dining:
      'The restaurant serves a refined full-board menu with multi-course dinners, extensive breakfasts and gourmet packed lunches. The kitchen uses locally sourced produce and offers dishes that blend East African flavours with international techniques. A well-curated wine list accompanies meals, and the bar serves premium spirits, cocktails and artisan coffee. Bush dinners under the stars can be arranged for special occasions.',
    amenities: [
      'WiFi in main lodge',
      'Restaurant & Bar',
      'Hot water (24-hour)',
      'Private fireplaces',
      'Bathtubs',
      'Laundry service',
      'Gift shop',
      'Sundowner terrace',
      'Room service',
      'Bush dining experiences',
      'Generator & solar power',
    ],
    activities: [
      'Gorilla trekking',
      'Gorilla habituation experience (4 hours)',
      'Batwa cultural tours',
      'Mountain biking',
      'Forest trek to Bayenda Falls',
      'Bird watching (23 endemic species)',
      'Community walks',
    ],
    bestFor: ['Couples', 'Honeymooners', 'Luxury seekers', 'Wildlife enthusiasts'],
    pros: [
      'Just a 5-minute walk to the trekking briefing point',
      '21 rooms each named after individual gorillas',
      'Access to both gorilla trekking and the extended habituation experience',
      'On-site spa treatment room for post-trek recovery',
      'Mountain biking and waterfall treks for active guests',
      'Attentive and professional staff',
    ],
    thingsToKnow: [
      'WiFi is available in the main lodge only and can be slow',
      'The access road requires a 4x4 vehicle',
      'Evening temperatures can be cool at altitude — fireplaces and warm bedding are provided',
      'Gorilla habituation experiences must be booked well in advance',
    ],
    featured: false,
    priceRange: '$400-$700 per night',
    faq: [
      {
        question: 'What is a gorilla habituation experience?',
        answer:
          'The gorilla habituation experience allows visitors to spend four hours (instead of the standard one hour) with a gorilla family that is in the process of being habituated to human presence. It is available only in the Rushaga sector and costs $1,500 per permit.',
      },
      {
        question: 'How close is the lodge to the trekking point?',
        answer:
          'The Rushaga gorilla trekking registration point is approximately 1 kilometre from the lodge, just a 5-minute drive or short walk.',
      },
      {
        question: 'Can the lodge arrange a bush dinner?',
        answer:
          'Yes, the lodge can arrange private bush dinners under the stars for special occasions such as honeymoons or anniversaries, subject to weather conditions.',
      },
      {
        question: 'Is there mobile phone signal?',
        answer:
          'Mobile signal in the Rushaga area is limited and inconsistent. The lodge provides WiFi in the main building for basic communication needs.',
      },
      {
        question: 'Can I combine Rushaga with other Bwindi sectors?',
        answer:
          'Yes, many visitors combine Rushaga with other sectors, though travel between sectors involves several hours of driving on rough roads. The lodge can help plan multi-sector itineraries.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 12. Ruhija Gorilla Lodge (Ruhija, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'ruhija-gorilla-lodge',
    name: 'Ruhija Gorilla Lodge',
    sector: 'Ruhija',
    budget: 'Mid-range',
    shortDescription:
      'A comfortable mid-range lodge in the high-altitude Ruhija sector, known for excellent birding and a more secluded gorilla trekking experience.',
    description:
      'Ruhija Gorilla Lodge is a mid-range retreat in the heart of Bwindi\'s highest and least-visited gorilla trekking sector. Eight en-suite cottages sit at approximately 2,300 metres above sea level, surrounded by montane forest and offering views of the Virunga Mountain ranges and lush forest canopy — important bird habitat harbouring several Albertine Rift endemic species.\n\nAccommodation spans Deluxe Rooms, Standard Cottages and Family Cottages, all with en-suite bathrooms featuring flush toilets, overhead showers with hot and cold water, comfortable bedding, extra blankets and hot water bottles for cold highland nights. Select rooms feature fireplaces. The main lodge houses a restaurant with scenic dining overlooking the forest, a well-stocked bar with premium wines and beverages, and a gift shop.\n\nRuhija is the sector of choice for serious birdwatchers and for travellers seeking solitude — gorilla trekking here involves higher-altitude forest walking and is generally quieter than the busier Buhoma or Rushaga sectors. Two habituated gorilla families are available for trekking, and the Mubwindi Swamp trail is a highlight for birders seeking the elusive Grauer\'s Rush Warbler.',
    image: '/images/lodges/ruhija-gorilla-lodge.jpg',
    gallery: [
      '/images/lodges/ruhija-gorilla-lodge-1.jpg',
      '/images/lodges/ruhija-gorilla-lodge-2.jpg',
      '/images/lodges/ruhija-gorilla-lodge-3.jpg',
      '/images/lodges/ruhija-gorilla-lodge-4.jpg',
    ],
    location: {
      lat: -1.062,
      lng: 29.748,
      altitude: '2,300 m',
      distanceToGate: '1 km to Ruhija gate',
      drivingTime: '5 min to Ruhija registration point',
    },
    roomTypes: [
      {
        name: 'Deluxe Room',
        description:
          'Spacious and elegantly furnished room with king or twin beds, en-suite bathroom with flush toilet and overhead shower, fireplace and forest views.',
        maxGuests: 2,
      },
      {
        name: 'Standard Cottage',
        description:
          'Cosy cottage with double or twin beds, en-suite bathroom with hot shower, extra blankets and hot water bottles for cool highland nights.',
        maxGuests: 2,
      },
      {
        name: 'Family Cottage',
        description:
          'Spacious cottage with multiple beds, shared living area, en-suite bathroom and extra blankets — ideal for families or small groups.',
        maxGuests: 4,
      },
    ],
    dining:
      'The dining room serves warming buffet breakfasts, packed lunches for trekking and birding days, and hearty set-menu dinners ideal after a day in the cool mountain forest. Soups, stews and hot drinks feature prominently on the menu. Fresh produce is sourced from the nearby highlands. Vegetarian and dietary needs are catered for with advance notice.',
    amenities: [
      'Hot water',
      'Restaurant & Bar',
      'Fireplace lounge',
      'Extra blankets & hot water bottles',
      'Laundry service',
      'Free parking',
      'Charging points',
      'Birding reference library',
      'Guided birding walks',
    ],
    activities: [
      'Gorilla trekking',
      'Bird watching (Albertine Rift endemics)',
      'Nature walks',
      'Mubwindi Swamp trail',
      'Community visits',
      'Photography walks',
    ],
    bestFor: ['Bird watchers', 'Adventurous travellers', 'Solo travellers', 'Nature enthusiasts'],
    pros: [
      'Best sector for birding with rare Albertine Rift endemics',
      'Quietest and least crowded trekking sector',
      'High-altitude forest with unique character',
      'Close to the Ruhija registration point',
      'Access to the Mubwindi Swamp trail',
      'Peaceful and remote atmosphere',
    ],
    thingsToKnow: [
      'Ruhija is the coldest sector — temperatures can drop below 10 degrees C at night, so warm clothing is essential',
      'The sector has fewer habituated gorilla families than Buhoma or Rushaga',
      'WiFi is not available',
      'The access road from the main highway is long and rough — allow extra travel time',
    ],
    featured: false,
    priceRange: '$100-$200 per night',
    faq: [
      {
        question: 'Why choose the Ruhija sector?',
        answer:
          'Ruhija is ideal for birdwatchers seeking Albertine Rift endemic species and for travellers who prefer a quieter, more remote trekking experience with fewer tourists.',
      },
      {
        question: 'How cold does it get at Ruhija?',
        answer:
          'Ruhija sits at 2,300 metres and temperatures can drop to 5-10 degrees Celsius at night. The lodge provides extra blankets and hot water bottles, but warm clothing is essential.',
      },
      {
        question: 'What is the Mubwindi Swamp trail?',
        answer:
          'The Mubwindi Swamp is a high-altitude wetland within Bwindi that is home to rare bird species including Grauer\'s Rush Warbler. A guided trail from Ruhija leads to the swamp and is a highlight for birders.',
      },
      {
        question: 'How many gorilla families are in Ruhija?',
        answer:
          'Ruhija has two habituated gorilla families available for trekking, meaning fewer permits but also fewer trekkers and a more intimate experience.',
      },
      {
        question: 'Is Ruhija accessible year-round?',
        answer:
          'Yes, but the access road can be very challenging during the wet season (March-May and October-November). A 4x4 vehicle is essential at all times.',
      },
    ],
  },
  // ──────────────────────────────────────────────
  // 13. Trackers Safari Lodge (Buhoma, Luxury)
  // ──────────────────────────────────────────────
  {
    slug: 'trackers-safari-lodge',
    name: 'Trackers Safari Lodge',
    sector: 'Buhoma',
    budget: 'Luxury',
    shortDescription:
      'An all-inclusive luxury lodge in the Buhoma sector featuring 11 thatched log chalets, a spa with jacuzzi and sauna, and an outdoor pool — just five minutes from the gorilla trekking briefing point.',
    description:
      'Trackers Safari Lodge is a luxury all-inclusive property in the Buhoma sector of Bwindi Impenetrable National Park, set at 1,500 metres altitude amidst the lush rainforest. Eleven individually designed thatched log chalets are spread across the landscaped grounds, each combining rustic charm with contemporary comfort — handcrafted timber interiors, en-suite bathrooms and private verandas overlooking the forest canopy.\n\nThe lodge stands out for its extensive facilities, unusual for a property in such a remote location. A full-service spa features a jacuzzi, sauna, steam bath and a range of massage treatments — a welcome indulgence after a demanding gorilla trek. The outdoor swimming pool is a rare luxury in the Bwindi area, and the on-site gym provides additional wellness options.\n\nAll meals throughout the day are included in the rate — from hearty breakfasts and mid-morning tea to multi-course dinners, along with afternoon tea and a selection of drinks. The lodge is approximately five minutes by car from the Buhoma park headquarters where gorilla trekking briefings take place each morning at 7:30 AM, making early starts convenient and relaxed.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.0478,
      lng: 29.6108,
      altitude: '1,500 m',
      distanceToGate: '500 m to Buhoma gate',
      drivingTime: '25 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Log Chalet',
        description:
          'Thatched log chalet with king or twin beds, en-suite bathroom with hot shower, private veranda with forest views and handcrafted timber furnishings.',
        maxGuests: 2,
      },
      {
        name: 'Premium Chalet',
        description:
          'Larger chalet with enhanced interiors, king-size bed, en-suite bathroom with bathtub and shower, sitting area and panoramic forest views.',
        maxGuests: 2,
      },
      {
        name: 'Family Chalet',
        description:
          'Interconnected chalets with separate sleeping areas for adults and children, two en-suite bathrooms and a shared veranda.',
        maxGuests: 4,
      },
    ],
    dining:
      'All-inclusive dining covers breakfast, mid-morning tea, lunch, afternoon tea and multi-course dinner. The kitchen serves a blend of Ugandan and international cuisine using locally sourced ingredients. A well-stocked bar offers wines, spirits, beers and fresh juices. Packed lunches are provided for trekking days. All dietary requirements are accommodated with advance notice.',
    amenities: [
      'All-inclusive (meals & drinks)',
      'Swimming pool',
      'Spa (jacuzzi, sauna, steam bath)',
      'Gym',
      'Restaurant & Bar',
      'Hot water (24-hour)',
      'WiFi',
      'Laundry service',
      'Private verandas',
      'Gift shop',
      'Charging points',
    ],
    activities: [
      'Gorilla trekking',
      'Spa & wellness treatments',
      'Nature walks',
      'Bird watching',
      'Batwa cultural experience',
      'Community visits',
      'Swimming',
    ],
    bestFor: ['Couples', 'Honeymooners', 'Luxury seekers', 'Wellness enthusiasts'],
    pros: [
      'All-inclusive pricing covers meals, drinks and facilities',
      'Only lodge in Bwindi with a swimming pool',
      'Full spa with jacuzzi, sauna and steam bath',
      'Five minutes from the Buhoma gorilla trekking briefing point',
      'Beautifully crafted thatched log chalets',
      'Comprehensive wellness and fitness facilities',
    ],
    thingsToKnow: [
      'Spa treatments may be charged separately from the all-inclusive rate',
      'WiFi is available but can be slow due to the remote location',
      'The access road requires a 4x4 vehicle, especially in wet season',
      'Gorilla trekking permits are booked separately',
    ],
    featured: false,
    priceRange: '$500-$900 per night (all-inclusive)',
    faq: [
      {
        question: 'Is Trackers Safari Lodge all-inclusive?',
        answer:
          'Yes, the rate includes all meals throughout the day (breakfast, mid-morning tea, lunch, afternoon tea, dinner), drinks, and use of facilities including the pool, gym, and spa relaxation areas. Spa treatments and gorilla permits are typically charged separately.',
      },
      {
        question: 'Does Trackers Safari Lodge have a spa?',
        answer:
          'Yes, the lodge has a spa centre with a jacuzzi, sauna, steam bath, and massage treatments — a popular recovery option after gorilla trekking.',
      },
      {
        question: 'How far is the lodge from the gorilla trekking start?',
        answer:
          'The lodge is a five-minute drive from the Buhoma park headquarters where gorilla trekking briefings take place at 7:30 AM each morning.',
      },
      {
        question: 'Is there really a swimming pool?',
        answer:
          'Yes, Trackers Safari Lodge is one of the very few properties in the Bwindi area with an outdoor swimming pool.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 14. Four Gorillas Lodge (Rushaga, Luxury)
  // ──────────────────────────────────────────────
  {
    slug: 'four-gorillas-lodge',
    name: 'Four Gorillas Lodge',
    sector: 'Rushaga',
    budget: 'Luxury',
    shortDescription:
      'A luxury lodge at the edge of Bwindi forest in the Rushaga sector, with eight thatched cottages built in African traditional style — ten minutes from the gorilla trekking point.',
    description:
      'Four Gorillas Lodge has eight cottages built in African traditional style with grass-thatched roofs, positioned at the edge of Bwindi Impenetrable Forest in the Rushaga sector. The lodge is approximately ten minutes by car from the Rushaga gorilla trekking centre, which serves as the briefing point for treks into one of Bwindi\'s most gorilla-rich sectors.\n\nThe cottages are spacious and individually designed, blending local building traditions with comfortable interiors. Each has en-suite facilities and views of the surrounding forest and hillside landscape. The main lodge building houses a restaurant, a lounge area, and a bar. The property has a strong community and conservation focus, supporting local initiatives in the surrounding area.\n\nRushaga has the largest concentration of habituated gorilla families in Bwindi, and the lodge can arrange both standard gorilla trekking and the gorilla habituation experience, which allows up to four hours with a gorilla family that is still being accustomed to human visitors. Other activities include visits to the Batwa trail, bird watching in the forest fringe, and guided nature walks.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.196,
      lng: 29.636,
      altitude: '1,840 m',
      distanceToGate: '1.5 km to Rushaga gate',
      drivingTime: '10 min to Rushaga registration point',
    },
    roomTypes: [
      {
        name: 'Traditional Cottage',
        description:
          'Spacious grass-thatched cottage in African traditional style with king or twin beds, en-suite bathroom with hot shower, and views of the forest and hillside.',
        maxGuests: 2,
      },
      {
        name: 'Premium Cottage',
        description:
          'Enhanced cottage with larger living space, king bed, en-suite bathroom with bathtub and shower, fireplace and private terrace.',
        maxGuests: 2,
      },
      {
        name: 'Family Cottage',
        description:
          'Two-room cottage with interconnected sleeping areas, two en-suite bathrooms and a shared veranda for families.',
        maxGuests: 4,
      },
    ],
    dining:
      'The restaurant serves full-board cuisine blending Ugandan flavours with international dishes. Breakfasts are hearty, packed lunches are provided for trekking days, and multi-course dinners feature locally sourced produce. The bar stocks wines, beers, spirits and fresh juices. Vegetarian and dietary requirements are accommodated with advance notice.',
    amenities: [
      'Restaurant & Bar',
      'Hot water (24-hour)',
      'Fireplace lounge',
      'Laundry service',
      'Private terraces',
      'Free parking',
      'Charging points',
      'Gift shop',
    ],
    activities: [
      'Gorilla trekking',
      'Gorilla habituation experience (4 hours)',
      'Batwa cultural trail',
      'Bird watching',
      'Nature walks',
      'Community visits',
    ],
    bestFor: ['Couples', 'Luxury seekers', 'Wildlife enthusiasts', 'Cultural travellers'],
    pros: [
      'Beautifully designed African traditional-style cottages',
      'Access to both gorilla trekking and the extended habituation experience',
      'Rushaga sector has the most habituated gorilla families in Bwindi',
      'Strong community and conservation focus',
      'Intimate lodge with just eight cottages',
      'Ten minutes from trekking briefing point',
    ],
    thingsToKnow: [
      'WiFi is limited or unavailable — embrace the digital detox',
      'Access road requires a 4x4 vehicle',
      'Evening temperatures can be cool at altitude — warm clothing advised',
      'Gorilla habituation permits must be booked well in advance',
    ],
    featured: false,
    priceRange: '$350-$650 per night',
    faq: [
      {
        question: 'What makes Four Gorillas Lodge unique?',
        answer:
          'The lodge features eight individually designed cottages built in authentic African traditional style with grass-thatched roofs, blending local building traditions with comfortable modern interiors.',
      },
      {
        question: 'Can I do the gorilla habituation experience from here?',
        answer:
          'Yes, the Rushaga sector is one of the few places offering the extended gorilla habituation experience — up to four hours with a gorilla family, at a cost of $1,500 per permit.',
      },
      {
        question: 'How do I get to Four Gorillas Lodge?',
        answer:
          'Most guests drive from Entebbe/Kampala (8-10 hours) or fly to Kisoro airstrip (about 1 hour drive to the lodge). Cross-border transfers from Kigali (4-5 hours) are also available.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 15. Chameleon Hill Lodge (Rushaga, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'chameleon-hill-lodge',
    name: 'Chameleon Hill Lodge',
    sector: 'Rushaga',
    budget: 'Mid-range',
    shortDescription:
      'A colourful, artistically designed lodge overlooking Lake Mutanda and the Virunga volcanoes, with each cottage painted a different colour inspired by the chameleon.',
    description:
      'Chameleon Hill Lodge overlooks Lake Mutanda with the Virunga Volcanoes as a backdrop, near the Rushaga sector of Bwindi Impenetrable National Park. The lodge has 15 rooms spread across five categories — Oldtimer, Classic Chalets, Deluxe Chalets, Rainbow Villa 2in1, and Sunshine Villa 2in1. Each chalet has its own distinct colour scheme, blending European and African design elements in a style that sets it apart from every other property in the area.\n\nThe location offers a different perspective from lodges set directly at the forest edge. Lake Mutanda is one of the more scenic lakes in southwest Uganda, and the combination of water, volcanic peaks, and rolling hills creates a visually spectacular setting. Activities include gorilla trekking in the nearby Rushaga sector, mountain biking, canoeing on the lake, cultural experiences, massage treatments and art workshops.\n\nThe lodge has a spacious dining area with a wooden deck overlooking the lake and has received multiple TripAdvisor Travellers\' Choice awards. Community engagement and conservation programmes are part of the lodge\'s operations, and the creative atmosphere makes it a favourite with guests seeking something different from the typical forest-edge lodge.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.22,
      lng: 29.62,
      altitude: '1,800 m',
      distanceToGate: '8 km to Rushaga gate',
      drivingTime: '20 min to Rushaga registration point',
    },
    roomTypes: [
      {
        name: 'Classic Chalet',
        description:
          'Individually coloured chalet with double or twin beds, en-suite bathroom with hot shower and a terrace overlooking Lake Mutanda.',
        maxGuests: 2,
      },
      {
        name: 'Deluxe Chalet',
        description:
          'Larger chalet with enhanced furnishings, king bed, en-suite bathroom, sitting area and panoramic lake and volcano views.',
        maxGuests: 2,
      },
      {
        name: 'Rainbow Villa 2in1',
        description:
          'Two interconnected rooms ideal for families, each with en-suite bathroom, sharing a terrace with lake views.',
        maxGuests: 4,
      },
      {
        name: 'Sunshine Villa 2in1',
        description:
          'Premium two-room villa with separate sleeping areas, two en-suite bathrooms and a large shared terrace.',
        maxGuests: 4,
      },
    ],
    dining:
      'The restaurant is set on a wooden deck overlooking Lake Mutanda, serving a mix of European and African-inspired cuisine with locally sourced ingredients. Hearty breakfasts, packed lunches for trekking days and multi-course dinners are all available. The bar offers wines, cocktails, beers and fresh fruit juices. Dietary needs are happily accommodated.',
    amenities: [
      'Restaurant & Bar (lake-view deck)',
      'Hot water',
      'Massage treatments',
      'Mountain bikes',
      'Canoes & lake activities',
      'Art workshops',
      'WiFi',
      'Laundry service',
      'Free parking',
      'Gift shop',
    ],
    activities: [
      'Gorilla trekking',
      'Lake Mutanda canoeing',
      'Mountain biking',
      'Cultural experiences',
      'Massage & wellness',
      'Art workshops',
      'Bird watching',
      'Nature walks',
      'Historical tours',
    ],
    bestFor: ['Couples', 'Creative travellers', 'Families', 'Photographers'],
    pros: [
      'Uniquely artistic design — no two chalets are the same colour',
      'Stunning Lake Mutanda and Virunga volcano views',
      'Wide range of activities beyond gorilla trekking',
      'Multiple TripAdvisor Travellers\' Choice award winner',
      'Lake-based activities like canoeing and mountain biking',
      'Creative atmosphere with art workshops',
    ],
    thingsToKnow: [
      'Further from the Rushaga trekking gate than forest-edge lodges (20 min drive)',
      'The trade-off for lake views is that you are not directly at the forest',
      'WiFi is available but speeds vary',
      'Access road requires a 4x4 vehicle',
    ],
    featured: false,
    priceRange: '$180-$400 per night',
    faq: [
      {
        question: 'Why is it called Chameleon Hill?',
        answer:
          'Each chalet is painted a different colour, inspired by the chameleon\'s ability to change colour. The result is a visually striking lodge unlike any other in the region.',
      },
      {
        question: 'Is the lodge close to gorilla trekking?',
        answer:
          'The Rushaga gorilla trekking registration point is about 20 minutes by car. While not the closest lodge to the gate, the lake views and unique atmosphere are worth the short transfer.',
      },
      {
        question: 'Can I go canoeing on Lake Mutanda?',
        answer:
          'Yes, the lodge offers canoeing on Lake Mutanda, which is a beautiful and peaceful way to spend an afternoon surrounded by volcanic peaks.',
      },
      {
        question: 'Is Chameleon Hill suitable for families?',
        answer:
          'Yes, the Rainbow Villa and Sunshine Villa 2in1 rooms are ideal for families, and the range of activities (biking, canoeing, art) keeps all ages engaged.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 16. Engagi Lodge (Buhoma, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'engagi-lodge',
    name: 'Engagi Lodge',
    sector: 'Buhoma',
    budget: 'Mid-range',
    shortDescription:
      'A friendly mid-range lodge near Buhoma with eight volcanic rock chalets set among the forest canopy — the name means "gorilla" in the local Rukiga language.',
    description:
      'Engagi Lodge — the name comes from the Rukiga word for gorilla — is a mid-range property near the Buhoma sector of Bwindi Impenetrable National Park. The lodge has eight en-suite chalets built from volcanic rock, eucalyptus wood, and banana fibres, giving them a distinctive local character. Each chalet has a private veranda, hot and cold showers, mosquito nets, and access to WiFi. The property runs entirely on solar power.\n\nThe main building houses a lounge and bar with views into the forest canopy, and a separate dining area where meals are served. The atmosphere is informal and the lodge is small enough that staff get to know guests during their stay. The setting among the trees means bird watching is possible from the common areas without leaving the lodge.\n\nEngagi Lodge sits five to seven minutes by car (or about twenty minutes on foot) from the Buhoma gorilla trekking headquarters. This proximity makes early morning departures straightforward. The combination of volcanic rock construction, forest-edge location, and reasonable rates makes it a solid mid-range option for travellers who want a comfortable, locally built base without luxury pricing.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.049,
      lng: 29.611,
      altitude: '1,540 m',
      distanceToGate: '700 m to Buhoma gate',
      drivingTime: '25 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Standard Chalet',
        description:
          'Volcanic rock chalet with double or twin beds, en-suite bathroom with hot shower, private veranda and mosquito nets.',
        maxGuests: 2,
      },
      {
        name: 'Superior Chalet',
        description:
          'Larger chalet with king bed, enhanced furnishings, en-suite bathroom and a spacious veranda with forest views.',
        maxGuests: 2,
      },
    ],
    dining:
      'The dining area serves home-cooked meals blending Ugandan and international flavours. Breakfasts include eggs, fresh fruit and Ugandan coffee. Packed lunches are provided for trekking days. Dinner features a set menu of local cuisine. The bar stocks local beers, wines and soft drinks. Vegetarian options are available on request.',
    amenities: [
      'WiFi',
      'Restaurant & Bar',
      'Hot water',
      'Solar powered',
      'Mosquito nets',
      'Private verandas',
      'Free parking',
      'Charging points',
      'Garden & terrace',
    ],
    activities: [
      'Gorilla trekking',
      'Bird watching (from the lodge)',
      'Nature walks',
      'Village walks',
      'Batwa cultural trail',
    ],
    bestFor: ['Couples', 'Solo travellers', 'Value-conscious travellers', 'Bird watchers'],
    pros: [
      'Distinctive volcanic rock chalets with genuine local character',
      'Solar-powered eco-friendly operation',
      'Close to Buhoma gorilla trekking headquarters',
      'Excellent bird watching from the lodge grounds',
      'Intimate lodge with just eight chalets',
      'Good value for the Buhoma sector',
    ],
    thingsToKnow: [
      'Rooms are comfortable but not luxury-level',
      'WiFi is available but can be slow',
      'Solar power means electricity may be limited at peak times',
      'The access road can be challenging in wet season',
    ],
    featured: false,
    priceRange: '$120-$250 per night',
    faq: [
      {
        question: 'What does Engagi mean?',
        answer:
          'Engagi is the Rukiga word for gorilla. The Bakiga people are the predominant ethnic group in the Bwindi area.',
      },
      {
        question: 'How far is the lodge from the trekking point?',
        answer:
          'The lodge is five to seven minutes by car or about twenty minutes on foot from the Buhoma gorilla trekking headquarters.',
      },
      {
        question: 'Is the lodge eco-friendly?',
        answer:
          'Yes, the lodge runs on solar power and is built from locally sourced volcanic rock, eucalyptus wood, and banana fibres.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 17. Gorilla Mist Camp (Ruhija, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'gorilla-mist-camp',
    name: 'Gorilla Mist Camp',
    sector: 'Ruhija',
    budget: 'Mid-range',
    shortDescription:
      'A locally owned camp in the Ruhija sector with 12 thatched bandas set among the highland forest — well positioned for trekking three habituated gorilla families.',
    description:
      'Gorilla Mist Camp is a locally owned property in the Ruhija sector of Bwindi Impenetrable National Park. The camp has 12 grass-thatched bandas, each with en-suite bathrooms, hot water, mosquito nets, and a wooden balcony looking out over the surrounding forest. The design is straightforward and practical, with natural materials that fit the highland forest setting.\n\nThe Ruhija sector is home to three habituated gorilla families — Oruzogo, Bitukura, and Kyaguliro — and the camp is positioned within reach of the sector\'s trekking starting point. Beyond gorilla trekking, Ruhija is one of the stronger birding areas in Bwindi, with 23 Albertine Rift endemic species recorded in the surrounding forest. Forest walks and dedicated birding walks are available for guests on non-trekking days.\n\nAs a locally owned operation, Gorilla Mist Camp provides employment and economic benefit to the surrounding community. The camp operates at a comfort level between basic budget accommodation and higher-end lodges, making it a practical choice for travellers who want a solid base in Ruhija without luxury pricing.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.063,
      lng: 29.749,
      altitude: '2,350 m',
      distanceToGate: '1.5 km to Ruhija gate',
      drivingTime: '10 min to Ruhija registration point',
    },
    roomTypes: [
      {
        name: 'Standard Banda',
        description:
          'Grass-thatched banda with double or twin beds, en-suite bathroom with hot shower, mosquito nets and a wooden balcony with forest views.',
        maxGuests: 2,
      },
      {
        name: 'Family Banda',
        description:
          'Larger banda with multiple beds, en-suite bathroom and a shared balcony, suitable for families or small groups.',
        maxGuests: 4,
      },
    ],
    dining:
      'Meals are served in the communal dining area and feature a mix of Ugandan and Western cuisine. Breakfasts are hot and filling for the cool mountain mornings. Packed lunches are provided for trekking and birding days. Dinner is a warming set menu. The bar offers local beers, soft drinks and hot beverages. Vegetarian options available on request.',
    amenities: [
      'Restaurant & Bar',
      'Hot water',
      'Mosquito nets',
      'Private balconies',
      'Free parking',
      'Charging points',
      'Campfire area',
      'Birding guides available',
    ],
    activities: [
      'Gorilla trekking (3 families: Oruzogo, Bitukura, Kyaguliro)',
      'Bird watching (23 Albertine Rift endemics)',
      'Forest walks',
      'Mubwindi Swamp trail',
      'Community visits',
    ],
    bestFor: ['Bird watchers', 'Budget-conscious travellers', 'Adventurous travellers', 'Nature enthusiasts'],
    pros: [
      'Access to three habituated gorilla families in Ruhija',
      'Excellent birding with 23 Albertine Rift endemic species',
      'Locally owned and community-supporting',
      'Practical highland forest setting',
      '12 bandas with genuine thatched-roof character',
      'Good value for the Ruhija sector',
    ],
    thingsToKnow: [
      'Ruhija is the coldest sector — temperatures drop below 10°C at night',
      'The access road is long and rough — allow extra travel time',
      'WiFi is not available',
      'Warm clothing is essential at this altitude',
    ],
    featured: false,
    priceRange: '$100-$200 per night',
    faq: [
      {
        question: 'Which gorilla families can I trek from Ruhija?',
        answer:
          'The Ruhija sector is home to three habituated gorilla families: Oruzogo, Bitukura, and Kyaguliro.',
      },
      {
        question: 'Is Ruhija good for bird watching?',
        answer:
          'Ruhija is considered one of the best birding sectors in Bwindi, with 23 Albertine Rift endemic species recorded, including the rare Grauer\'s Rush Warbler at Mubwindi Swamp.',
      },
      {
        question: 'How cold does it get?',
        answer:
          'Ruhija sits at about 2,350 metres and temperatures can drop to 5-10°C at night. The camp provides extra blankets but warm clothing is essential.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 18. Bakiga Lodge (Ruhija, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'bakiga-lodge',
    name: 'Bakiga Lodge',
    sector: 'Ruhija',
    budget: 'Mid-range',
    shortDescription:
      'A non-profit lodge in Ruhija where 100% of profits fund clean water access for 186,000+ people in surrounding communities — full-board cabins, solar power, and zero generator use.',
    description:
      'Bakiga Lodge is a non-profit property in the Ruhija sector of Bwindi Impenetrable National Park, run by the Bakiga Community Project. The lodge has 12 cabins in several categories — Single, Double, Twin, Double/Twin Deluxe, Triple, and Triple Deluxe — all with en-suite bathrooms, private balconies, and free WiFi. Rates are full board, covering accommodation and all meals. The Ruhija gorilla tracking point is a ten-minute drive away.\n\nWhat distinguishes Bakiga Lodge from other properties in the area is its non-profit structure: all profits are directed toward community water projects. To date, this funding has helped provide clean water access to more than 186,000 people in the surrounding region. The lodge also operates ten water harvesting tanks on its own grounds, runs entirely on solar power with no generator, recycles plastic waste, and uses terraced grounds to prevent erosion.\n\nFor travellers who want their accommodation costs to directly fund community development, Bakiga Lodge is one of the clearest examples of this model in the Bwindi area. The facilities are comfortable without being luxury-level, and the Ruhija sector offers access to gorilla families and strong birding opportunities, including 23 Albertine Rift endemic species found in the surrounding forest.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.061,
      lng: 29.747,
      altitude: '2,280 m',
      distanceToGate: '2 km to Ruhija gate',
      drivingTime: '10 min to Ruhija registration point',
    },
    roomTypes: [
      {
        name: 'Standard Cabin',
        description:
          'Comfortable cabin with double or twin beds, en-suite bathroom with hot shower, private balcony with forest valley views and free WiFi.',
        maxGuests: 2,
      },
      {
        name: 'Deluxe Cabin',
        description:
          'Enhanced cabin with upgraded furnishings, king or twin beds, en-suite bathroom and a spacious balcony overlooking the forest.',
        maxGuests: 2,
      },
      {
        name: 'Triple Cabin',
        description:
          'Larger cabin with three beds, en-suite bathroom and balcony — suitable for small groups or families.',
        maxGuests: 3,
      },
    ],
    dining:
      'Full-board rates include all meals. The kitchen serves hearty breakfasts, packed lunches for trekking days and warming dinners using fresh local produce. The dining area overlooks the forest valley. Vegetarian and dietary requirements are catered for with advance notice.',
    amenities: [
      'Free WiFi',
      'Restaurant (full board)',
      'Hot water',
      'Solar powered (no generator)',
      'Private balconies',
      'Water harvesting (10 tanks)',
      'Plastic recycling programme',
      'Laundry service',
      'Free parking',
      'Charging points',
    ],
    activities: [
      'Gorilla trekking',
      'Bird watching (23 Albertine Rift endemics)',
      'Forest walks',
      'Community water project visits',
      'Nature photography',
    ],
    bestFor: ['Socially conscious travellers', 'Bird watchers', 'Solo travellers', 'Eco-conscious travellers'],
    pros: [
      'All profits fund clean water projects reaching 186,000+ people',
      '100% solar powered with no generator',
      'Free WiFi — rare in the Ruhija sector',
      'Strong environmental practices (water harvesting, recycling, erosion control)',
      'Full-board rates with comfortable cabins',
      'Meaningful community impact with every stay',
    ],
    thingsToKnow: [
      'Ruhija is at high altitude (2,280 m) — warm clothing essential',
      'The access road is long and rough — allow extra travel time',
      'Facilities are comfortable but not luxury-level',
      'Fewer gorilla families in Ruhija than Buhoma or Rushaga',
    ],
    featured: false,
    priceRange: '$100-$180 per night (full board)',
    faq: [
      {
        question: 'How does my stay help the community?',
        answer:
          'Bakiga Lodge is a non-profit — all profits fund the Bakiga Community Project\'s clean water initiatives. To date, these projects have provided clean water access to over 186,000 people.',
      },
      {
        question: 'Is the lodge really solar powered?',
        answer:
          'Yes, Bakiga Lodge runs entirely on solar power with no generator. The lodge also operates 10 water harvesting tanks and recycles plastic waste.',
      },
      {
        question: 'Does the lodge have WiFi?',
        answer:
          'Yes, free WiFi is available — an unusual feature in the remote Ruhija sector.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 19. Gorilla Leisure Lodge (Rushaga, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'gorilla-leisure-lodge',
    name: 'Gorilla Leisure Lodge',
    sector: 'Rushaga',
    budget: 'Mid-range',
    shortDescription:
      'A comfortable lodge built from local volcanic materials in Bakiga tribal style, five minutes on foot from the Rushaga gorilla trekking point, with spa facilities and views over the volcanic Kisoro hills.',
    description:
      'Gorilla Leisure Lodge occupies a hillside in the Rushaga sector of Bwindi Impenetrable National Park, approximately five minutes on foot from the gorilla trekking starting point. The lodge was constructed using local volcanic ash, rocks, and eucalyptus timber, with basket reed ceilings that reflect the building traditions of the Bakiga people — the predominant tribe in this part of southwestern Uganda. The result is a property that blends into its environment while offering a comfortable standard of accommodation.\n\nRoom options include Luxury Family Cottages, Luxury Double and Single Cottages, and Standard Rooms, all with en-suite facilities. The lodge has a spa and wellness centre offering massage therapy — a practical recovery option after the physical demands of gorilla tracking. The restaurant operates daily from 6 AM to 10 PM, with meals using locally sourced ingredients and vegetarian options available.\n\nFrom the lodge grounds, views extend across the volcanic hills around Kisoro. The property positions itself within the eco-tourism space, with involvement in reforestation and nature conservation initiatives in the surrounding area. Rushaga sector has multiple habituated gorilla families, and the short walk to the trekking gate makes morning departures straightforward.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.199,
      lng: 29.633,
      altitude: '1,850 m',
      distanceToGate: '500 m to Rushaga gate',
      drivingTime: '5 min walk to Rushaga registration point',
    },
    roomTypes: [
      {
        name: 'Standard Room',
        description:
          'Room with double or twin beds, en-suite bathroom with hot shower and views of the volcanic hills.',
        maxGuests: 2,
      },
      {
        name: 'Luxury Cottage',
        description:
          'Spacious cottage built from volcanic rock with king bed, en-suite bathroom, sitting area and private terrace with forest views.',
        maxGuests: 2,
      },
      {
        name: 'Luxury Family Cottage',
        description:
          'Large cottage with separate sleeping areas for adults and children, two en-suite bathrooms and a shared terrace.',
        maxGuests: 4,
      },
    ],
    dining:
      'The restaurant operates daily from 6 AM to 10 PM, serving locally sourced cuisine with meals starting from around $15. Breakfast is hearty, packed lunches are provided for trekking days, and dinner features a set menu of Ugandan and international dishes. Vegetarian options available. The bar stocks local and imported drinks.',
    amenities: [
      'Spa & wellness centre',
      'Restaurant & Bar (6 AM – 10 PM)',
      'Hot water',
      'Massage therapy',
      'Free parking',
      'Laundry service',
      'Charging points',
      'Garden areas',
    ],
    activities: [
      'Gorilla trekking',
      'Spa & massage treatments',
      'Bird watching',
      'Nature walks',
      'Community visits',
      'Reforestation tours',
    ],
    bestFor: ['Couples', 'Wellness seekers', 'Value-conscious travellers', 'Cultural travellers'],
    pros: [
      'Just five minutes on foot from the Rushaga gorilla trekking point',
      'Beautifully constructed from local volcanic materials in Bakiga style',
      'On-site spa for post-trek massage and recovery',
      'Views over the volcanic Kisoro hills',
      'Involved in reforestation and conservation',
      'Good value mid-range pricing',
    ],
    thingsToKnow: [
      'WiFi may not be available',
      'Access road requires a 4x4 vehicle',
      'Evening temperatures can be cool at altitude',
      'Electricity runs on a generator schedule',
    ],
    featured: false,
    priceRange: '$120-$280 per night',
    faq: [
      {
        question: 'Why is the lodge built from volcanic materials?',
        answer:
          'The lodge uses local volcanic ash, rocks, and eucalyptus timber with basket reed ceilings, reflecting the building traditions of the Bakiga people who are the predominant ethnic group in southwestern Uganda.',
      },
      {
        question: 'Does the lodge have a spa?',
        answer:
          'Yes, the lodge has a spa and wellness centre offering massage therapy — particularly popular with guests after gorilla trekking.',
      },
      {
        question: 'How close is the trekking point?',
        answer:
          'The Rushaga gorilla trekking starting point is about five minutes on foot from the lodge.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 20. Lake Mulehe Safari Lodge (Rushaga, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'lake-mulehe-safari-lodge',
    name: 'Lake Mulehe Safari Lodge',
    sector: 'Rushaga',
    budget: 'Mid-range',
    shortDescription:
      'A lakeside lodge on the shores of Lake Mulehe, 25 km from the Rushaga gorilla trekking gate — offering a scenic alternative to forest-edge properties with lake views and water activities.',
    description:
      'Lake Mulehe Safari Lodge sits on the shores of Lake Mulehe in southwestern Uganda, approximately 25 km from the Rushaga gorilla trekking gate in the southern sector of Bwindi Impenetrable National Park. The lodge is also 10 km from Kisoro town and 13 km from Kisoro Airstrip, making it accessible by both road and light aircraft. All rooms — available as Singles, Doubles, Twins, Triples, and Family cottages — are en-suite and come with a private couch and views over the lake.\n\nThe lakeside setting provides a refreshing contrast to the forest-edge lodges closer to the park gate. Lake Mulehe is a calm, scenic body of water surrounded by green hills, and the lodge uses the waterfront position for both relaxation and activities. The property received a TripAdvisor Travellers\' Choice award in 2025, reflecting consistent positive guest feedback.\n\nFor gorilla trekking, the 25 km drive to the Rushaga gate takes roughly 45 minutes to an hour depending on road conditions. This is further than lodges directly at the gate, but the trade-off is the lakeside environment and proximity to Kisoro town for supplies, dining alternatives, and the airstrip. The lodge can arrange gorilla tracking permits, golden monkey trekking, and community tours.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.27,
      lng: 29.61,
      altitude: '1,780 m',
      distanceToGate: '25 km to Rushaga gate',
      drivingTime: '45-60 min to Rushaga registration point',
    },
    roomTypes: [
      {
        name: 'Standard Room',
        description:
          'En-suite room with double or twin beds, lake views and a private seating area.',
        maxGuests: 2,
      },
      {
        name: 'Triple Room',
        description:
          'Larger room with three beds, en-suite bathroom and lake views.',
        maxGuests: 3,
      },
      {
        name: 'Family Cottage',
        description:
          'Spacious cottage with separate sleeping areas, en-suite bathroom and a terrace overlooking the lake.',
        maxGuests: 4,
      },
    ],
    dining:
      'The lakeside restaurant serves fresh meals using local ingredients. Breakfast includes eggs, fresh fruit and Ugandan coffee. Packed lunches for trekking days, and dinner features a mix of Ugandan and international cuisine. The bar stocks local and imported drinks. Vegetarian options available on request.',
    amenities: [
      'Lakeside restaurant & bar',
      'Hot water',
      'Lake views from all rooms',
      'Free parking',
      'Laundry service',
      'Permit assistance',
      'Airport transfers (Kisoro)',
      'Charging points',
    ],
    activities: [
      'Gorilla trekking',
      'Golden monkey trekking',
      'Lake activities',
      'Bird watching',
      'Community tours',
      'Fishing',
      'Nature walks',
    ],
    bestFor: ['Couples', 'Families', 'Nature lovers', 'Relaxation seekers'],
    pros: [
      'Beautiful lakeside setting unlike any other Bwindi lodge',
      'TripAdvisor Travellers\' Choice 2025 winner',
      'Close to Kisoro town and airstrip for easy logistics',
      'Golden monkey trekking available nearby',
      'Peaceful, scenic alternative to forest-edge lodges',
      'Good range of room types for different group sizes',
    ],
    thingsToKnow: [
      'Further from the Rushaga trekking gate than forest-edge lodges (45-60 min drive)',
      'Early starts required on gorilla trekking mornings due to distance',
      'WiFi may not be available',
      'Road conditions can be challenging in wet season',
    ],
    featured: false,
    priceRange: '$100-$220 per night',
    faq: [
      {
        question: 'How far is the lodge from gorilla trekking?',
        answer:
          'The Rushaga gorilla trekking gate is approximately 25 km away, about 45-60 minutes by car. The lodge arranges early transfers for trekking mornings.',
      },
      {
        question: 'Is the lakeside location worth the extra distance?',
        answer:
          'Many guests enjoy the lakeside setting as a relaxing contrast to the forest. Lake Mulehe is scenic and peaceful, surrounded by green hills and volcanic peaks.',
      },
      {
        question: 'Can I do golden monkey trekking from here?',
        answer:
          'Yes, the lodge is well positioned for golden monkey trekking in the nearby Mgahinga Gorilla National Park, as well as gorilla trekking in the Rushaga sector.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 21. Buhoma Community Rest Camp (Buhoma, Budget)
  // ──────────────────────────────────────────────
  {
    slug: 'buhoma-community-rest-camp',
    name: 'Buhoma Community Rest Camp',
    sector: 'Buhoma',
    budget: 'Budget',
    shortDescription:
      'Bwindi\'s first community-owned accommodation, open since 1993 — all revenue supports local development. Budget safari tents, cottages, bandas and camping steps from the Buhoma trekking gate.',
    description:
      'Buhoma Community Rest Camp is the oldest community-run accommodation in the Buhoma sector of Bwindi Impenetrable National Park, operating since 1993. It is managed by the Buhoma-Mukono Community Development Association (BMCDA), the same community organisation that later opened the Haven Lodge as a mid-range alternative. The Rest Camp sits close to the park gate, making it a practical base for gorilla trekking.\n\nAccommodation spans several categories to suit different budgets: six safari tents, three cottages, two bandas, a dormitory, and camping spaces. The safari tents and cottages provide basic but functional shelter, while the dormitory and camping options are among the most affordable places to stay in the Buhoma area. Facilities are simple — this is not a luxury property, but it is clean and well-maintained for its price point.\n\nThe Rest Camp has historical significance as the first community accommodation established in Buhoma, at a time when tourism infrastructure in the area was minimal. Revenue from the camp supports community development in the surrounding villages. For budget travellers and backpackers who want to do gorilla trekking without the high accommodation costs of nearby lodges, the Rest Camp remains one of the most accessible options in the sector.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.048,
      lng: 29.609,
      altitude: '1,540 m',
      distanceToGate: '300 m to Buhoma gate',
      drivingTime: '20 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Safari Tent',
        description:
          'Canvas safari tent with beds, basic furnishings and shared or en-suite bathroom facilities.',
        maxGuests: 2,
      },
      {
        name: 'Cottage',
        description:
          'Simple cottage with double bed, en-suite bathroom and basic furnishings.',
        maxGuests: 2,
      },
      {
        name: 'Banda',
        description:
          'Traditional banda with basic beds and shared bathroom facilities.',
        maxGuests: 2,
      },
      {
        name: 'Dormitory Bed',
        description:
          'Bed in a shared dormitory room — the most affordable option. Shared bathroom facilities.',
        maxGuests: 1,
      },
    ],
    dining:
      'Meals are prepared by community members using local ingredients. Breakfast is simple but filling. Packed lunches are available for trekking days. Dinner features traditional Ugandan dishes prepared by local cooks. The communal dining area is a place for guests to share stories. Vegetarian options available on request.',
    amenities: [
      'Restaurant',
      'Hot water (limited)',
      'Camping ground',
      'Shared bathrooms',
      'Free parking',
      'Community-owned',
      'Close to park gate',
    ],
    activities: [
      'Gorilla trekking',
      'Community walks',
      'Cultural performances',
      'Local craft market',
      'Nature walks',
      'Bird watching',
    ],
    bestFor: ['Budget travellers', 'Backpackers', 'Solo travellers', 'Socially conscious travellers'],
    pros: [
      'Most affordable accommodation in the Buhoma sector',
      'Historic first community-owned lodge in Buhoma (since 1993)',
      'Revenue directly supports community development',
      'Closest accommodation to the Buhoma park gate',
      'Multiple accommodation types to suit different budgets',
      'Authentic local experience with community-prepared meals',
    ],
    thingsToKnow: [
      'Facilities are basic — this is a budget camp, not a lodge',
      'Hot water may be limited',
      'WiFi is not available',
      'Dormitory and camping are the most basic options',
      'Electricity is limited',
    ],
    featured: false,
    priceRange: '$20-$60 per night',
    faq: [
      {
        question: 'Is the Rest Camp safe and clean?',
        answer:
          'Yes, the camp is well-maintained and clean for its price point. It has been operating since 1993 and is managed by the local community development association.',
      },
      {
        question: 'Can I camp at the Rest Camp?',
        answer:
          'Yes, camping spaces are available and represent the most affordable accommodation option in the Buhoma area.',
      },
      {
        question: 'How does my stay help the community?',
        answer:
          'The Rest Camp is owned and managed by the Buhoma-Mukono Community Development Association (BMCDA). Revenue supports community development projects in surrounding villages.',
      },
      {
        question: 'How close is it to the gorilla trekking start?',
        answer:
          'The Rest Camp is approximately 300 metres from the Buhoma park gate — the closest accommodation to the trekking starting point.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 22. Buhoma Community Haven Lodge (Buhoma, Mid-range)
  // ──────────────────────────────────────────────
  {
    slug: 'buhoma-community-haven-lodge',
    name: 'Buhoma Community Haven Lodge',
    sector: 'Buhoma',
    budget: 'Mid-range',
    shortDescription:
      'A community-owned mid-range lodge (opened 2014) above Buhoma village — nine en-suite cottages with forest views and all profits reinvested into local community development by the BMCDA.',
    description:
      'Buhoma Community Haven Lodge is a community-run property managed by the Buhoma-Mukono Community Development Association (BMCDA). The lodge opened in 2014 as an upgrade from the original Buhoma Community Rest Camp model, providing a step up in comfort while maintaining community ownership. It sits above Buhoma village with views toward the Bwindi Impenetrable Forest.\n\nThe lodge has nine self-contained cottages: eight twin or double cottages and one family cottage, all with en-suite bathrooms. Each cottage has a private terrace with forest views. The main building houses a dining area and a lounge where guests can relax between activities. The setting is quiet, with the forest canopy visible from the terraces.\n\nProfits from the lodge go back to the BMCDA, supporting local development projects in the Buhoma community. For travellers who want their accommodation costs to benefit the surrounding area directly, Haven Lodge offers a mid-range option with reasonable comfort and a genuine community ownership structure. The lodge is within reach of the Buhoma gorilla trekking briefing point and serves as a practical base for exploring the sector.',
    image: '/images/placeholder.svg',
    gallery: [
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
      '/images/placeholder.svg',
    ],
    location: {
      lat: -1.0485,
      lng: 29.6095,
      altitude: '1,550 m',
      distanceToGate: '600 m to Buhoma gate',
      drivingTime: '22 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Standard Cottage',
        description:
          'Self-contained cottage with double or twin beds, en-suite bathroom with hot shower and a private terrace with forest views.',
        maxGuests: 2,
      },
      {
        name: 'Family Cottage',
        description:
          'Larger cottage with multiple beds, en-suite bathroom and a terrace — suitable for families.',
        maxGuests: 4,
      },
    ],
    dining:
      'The dining area serves home-cooked meals prepared using local ingredients. Breakfast, packed lunches for trekking days, and dinner are all available. The menu features a mix of Ugandan and international dishes. Vegetarian options available on request.',
    amenities: [
      'Restaurant & Lounge',
      'Hot water',
      'Private terraces',
      'En-suite bathrooms',
      'Free parking',
      'Community-owned',
      'Charging points',
    ],
    activities: [
      'Gorilla trekking',
      'Community walks',
      'Nature walks',
      'Bird watching',
      'Cultural experiences',
    ],
    bestFor: ['Socially conscious travellers', 'Couples', 'Families', 'Value-conscious travellers'],
    pros: [
      'Community-owned with profits supporting local development',
      'Comfortable mid-range step up from budget accommodation',
      'Nine self-contained cottages with forest views',
      'Quiet setting above Buhoma village',
      'Close to the Buhoma gorilla trekking point',
      'Genuine community ownership structure',
    ],
    thingsToKnow: [
      'WiFi may not be available',
      'Facilities are comfortable but not luxury-level',
      'Electricity may be limited to generator hours',
      'The access road can be challenging in wet season',
    ],
    featured: false,
    priceRange: '$80-$160 per night',
    faq: [
      {
        question: 'Is the lodge community-owned?',
        answer:
          'Yes, Haven Lodge is managed by the Buhoma-Mukono Community Development Association (BMCDA), the same organisation that runs the Buhoma Community Rest Camp. Profits support local development.',
      },
      {
        question: 'How does Haven Lodge compare to the Rest Camp?',
        answer:
          'Haven Lodge was opened in 2014 as a mid-range upgrade from the Rest Camp. It offers self-contained cottages with en-suite bathrooms and more comfort, while still being community-owned.',
      },
      {
        question: 'How far is the gorilla trekking point?',
        answer:
          'The Buhoma gorilla trekking registration point is about 600 metres from the lodge, roughly a 10-minute walk.',
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 23. Gorilla Bluff Lodge (Buhoma, Budget)
  // ──────────────────────────────────────────────
  {
    slug: 'gorilla-bluff-lodge',
    name: 'Gorilla Bluff Lodge',
    sector: 'Buhoma',
    budget: 'Budget',
    shortDescription:
      'A welcoming budget lodge on an elevated site in the Buhoma sector, offering forest views and warm Ugandan hospitality at an affordable price.',
    description:
      'Gorilla Bluff Lodge sits on a raised hillside in the Buhoma sector of Bwindi Impenetrable National Park, commanding open views across the dense forest canopy from its bar, dining terrace and guest rooms. Founded by local tourism pioneer Gordon Kwikiriza, the lodge was purpose-built to give budget-conscious travellers a clean, comfortable base within easy reach of the Buhoma gorilla trekking trailhead.\n\nRooms are spacious and simply furnished, each oriented to make the most of the forest panorama. The on-site restaurant blends international favourites with traditional Ugandan dishes prepared from locally sourced ingredients, and meals can be enjoyed indoors or on the terrace overlooking the treetops. A small library and lounge area provide a quiet retreat after a day in the forest.\n\nBeyond gorilla trekking, the lodge arranges community walks through nearby Bakiga and Batwa villages, guided nature walks through the surrounding forest — home to over 350 bird species — and regional safari excursions. Three comfortable safari vehicles are available for hire, and the team assists with gorilla trekking permits, airport transfers and onward travel planning.',
    image: '/images/lodges/gorilla-bluff-lodge.jpg',
    gallery: [
      '/images/lodges/gorilla-bluff-lodge-1.jpg',
      '/images/lodges/gorilla-bluff-lodge-2.jpg',
      '/images/lodges/gorilla-bluff-lodge-3.jpg',
      '/images/lodges/gorilla-bluff-lodge-4.jpg',
    ],
    location: {
      lat: -1.0488,
      lng: 29.6105,
      altitude: '1,550 m',
      distanceToGate: '800 m to Buhoma gate',
      drivingTime: '25 min from Buhoma trading centre',
    },
    roomTypes: [
      {
        name: 'Standard Double Room',
        description:
          'Spacious room with double bed, en-suite bathroom with hot shower, mosquito net and a private area with forest views.',
        maxGuests: 2,
      },
      {
        name: 'Twin Room',
        description:
          'Comfortable room with two single beds, en-suite bathroom with hot shower and mosquito nets.',
        maxGuests: 2,
      },
      {
        name: 'Family Room',
        description:
          'Larger room with a double bed and a single bed, en-suite bathroom, suitable for families or small groups.',
        maxGuests: 3,
      },
    ],
    dining:
      'The restaurant serves fresh, locally sourced meals blending international favourites with traditional Ugandan dishes. Breakfast includes eggs, fresh fruit, toast and Ugandan coffee or tea. Packed lunches are prepared for gorilla trekking days. Dinner features a set menu with dishes such as matooke, grilled meats, fresh vegetables and groundnut sauce. The bar stocks local beers, soft drinks and fresh juices. Vegetarian options are available on request.',
    amenities: [
      'Restaurant & Bar',
      'Hot water',
      'Room service',
      'Mosquito nets',
      'Library & lounge',
      'Free parking',
      'Safari vehicles for hire',
      'Charging points',
      'Airport transfers',
      'Permit assistance',
    ],
    activities: [
      'Gorilla trekking',
      'Community walks (Bakiga & Batwa)',
      'Nature & forest walks',
      'Bird watching (350+ species)',
      'Regional safari excursions',
    ],
    bestFor: ['Budget travellers', 'Solo travellers', 'Backpackers', 'First-time gorilla trekkers'],
    pros: [
      'Elevated position with panoramic forest views from rooms and terrace',
      'Very affordable rates in the popular Buhoma sector',
      'Helpful staff who assist with permits and transport',
      'Good home-cooked food with local ingredients',
      'Safari vehicles available for hire',
      'Close proximity to Buhoma gorilla trekking trailhead',
    ],
    thingsToKnow: [
      'Rooms are clean and functional but basic — this is a budget lodge',
      'WiFi is not available',
      'Electricity relies on generator and solar power',
      'The access road can be muddy during the wet season',
    ],
    featured: false,
    priceRange: '$40-$80 per night',
    faq: [
      {
        question: 'How far is Gorilla Bluff Lodge from the Buhoma trekking point?',
        answer:
          'The lodge is approximately 800 metres from the Buhoma gorilla trekking registration point, about a 10-minute walk.',
      },
      {
        question: 'Can the lodge help arrange gorilla trekking permits?',
        answer:
          'Yes, the lodge team can assist with sourcing gorilla trekking permits through the Uganda Wildlife Authority. Permits should be booked well in advance as they sell out quickly.',
      },
      {
        question: 'Does the lodge offer airport transfers?',
        answer:
          'Yes, the lodge can arrange transfers from Kihihi or Kayonza airstrip, as well as road transfers from Entebbe or Kampala. Three safari vehicles are available.',
      },
      {
        question: 'Is there hot water?',
        answer:
          'Yes, all rooms have en-suite bathrooms with hot water showers.',
      },
      {
        question: 'Is Gorilla Bluff Lodge suitable for families?',
        answer:
          'Yes, the lodge has family rooms that can accommodate up to three guests. Note that children under 15 are not permitted on gorilla treks per Uganda Wildlife Authority regulations.',
      },
    ],
  },
];

export function getLodgeBySlug(slug: string): Lodge | undefined {
  return lodges.find((l) => l.slug === slug);
}

export function getLodgesBySector(sector: Sector): Lodge[] {
  return lodges.filter((l) => l.sector === sector);
}

export function getRelatedLodges(lodge: Lodge, count = 3): Lodge[] {
  const sameSector = lodges.filter((l) => l.sector === lodge.sector && l.slug !== lodge.slug);
  const others = lodges.filter((l) => l.sector !== lodge.sector);
  return [...sameSector, ...others].slice(0, count);
}
