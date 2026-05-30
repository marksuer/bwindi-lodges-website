export type Sector = 'Buhoma' | 'Rushaga' | 'Nkuringo' | 'Ruhija';
export type BudgetCategory = 'Budget' | 'Mid-range' | 'Luxury';

export interface Lodge {
  slug: string;
  name: string;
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
      'An elegant luxury lodge on the edge of Bwindi forest in the Buhoma sector, offering spacious suites with private verandas and forest views.',
    description:
      'Mahogany Springs Lodge sits on a gentle hillside overlooking the Munyaga River, just a short walk from the Buhoma gorilla trekking trailhead. The lodge blends contemporary comfort with an authentic African bush atmosphere, featuring handcrafted wooden furniture, locally woven textiles and floor-to-ceiling windows that frame the surrounding rainforest.\n\nAccommodation is spread across spacious stand-alone suites, each with a private veranda, en-suite bathroom with hot rain shower, and views over the river valley toward the forested slopes of Bwindi. The main lodge houses a restaurant serving international and Ugandan cuisine, a well-stocked bar with an open fireplace, and a lounge area ideal for relaxing after a day of trekking.\n\nThe lodge is committed to sustainable tourism and works closely with the local Buhoma community on conservation and education projects. Its proximity to the park entrance makes it one of the most conveniently located luxury options for gorilla trekking in the Buhoma sector.',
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
        name: 'Deluxe Suite',
        description:
          'Spacious stand-alone suite with king-size bed, private veranda, en-suite bathroom with rain shower and views over the Munyaga River valley.',
        maxGuests: 2,
      },
      {
        name: 'Family Suite',
        description:
          'Two interconnected rooms with a shared veranda, ideal for families. Includes one king-size bed and two single beds.',
        maxGuests: 4,
      },
      {
        name: 'Honeymoon Suite',
        description:
          'Premium suite positioned for maximum privacy with a four-poster king bed, outdoor bathtub and panoramic forest views.',
        maxGuests: 2,
      },
    ],
    dining:
      'The restaurant serves a daily changing menu of three-course dinners, hearty breakfasts and packed lunches for trekking days. Cuisine blends international favourites with Ugandan specialities using locally sourced ingredients. Vegetarian, vegan and dietary requirements are catered for with advance notice. The bar stocks a selection of wines, spirits, Ugandan beers and fresh juices.',
    amenities: [
      'WiFi in main lodge',
      'Restaurant & Bar',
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
      'A comfortable mid-range lodge perched on a hillside with panoramic views of the Bwindi forest canopy, moments from the Buhoma trailhead.',
    description:
      'Buhoma Lodge occupies a prime hilltop position overlooking Bwindi Impenetrable National Park in the popular Buhoma sector. The lodge offers a perfect balance of comfort and value, with well-appointed cottages that feature en-suite bathrooms, comfortable beds and private balconies with sweeping views across the forest canopy to the distant mountains.\n\nThe main building houses a restaurant serving Ugandan and international cuisine, a cosy bar and a lounge with a wood-burning fireplace. The outdoor terrace is a favourite spot for sundowners, offering some of the best views in the Buhoma area. The lodge is community-owned and operated, ensuring that tourism revenue directly benefits local families.\n\nWith the Buhoma gorilla trekking registration point just a short walk downhill, the lodge is ideally situated for early morning treks. The surrounding gardens attract numerous bird species and the staff can arrange a variety of local excursions including nature walks, cultural visits and waterfall hikes.',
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
        name: 'Standard Cottage',
        description:
          'Cosy cottage with double or twin beds, en-suite bathroom with hot shower and a private balcony with forest views.',
        maxGuests: 2,
      },
      {
        name: 'Superior Cottage',
        description:
          'Larger cottage with king-size bed, sitting area, en-suite bathroom with bathtub and shower, and a spacious balcony.',
        maxGuests: 2,
      },
      {
        name: 'Family Cottage',
        description:
          'Two-room cottage with a double bed and two single beds, en-suite bathroom and shared veranda, suitable for families.',
        maxGuests: 4,
      },
      {
        name: 'Single Cottage',
        description:
          'Compact cottage designed for solo travellers with a single bed, en-suite bathroom and private balcony.',
        maxGuests: 1,
      },
    ],
    dining:
      'The lodge restaurant serves buffet-style breakfasts and set-menu three-course dinners featuring a mix of Ugandan and international dishes. Packed lunches are prepared for trekking days. Fresh vegetables come from local farms and the kitchen caters for vegetarian and other dietary needs with notice. The bar offers a selection of wines, beers, spirits and fresh fruit juices.',
    amenities: [
      'WiFi in main lodge',
      'Restaurant & Bar',
      'Hot water',
      'Laundry service',
      'Fireplace lounge',
      'Outdoor terrace with views',
      'Gift shop',
      'Complimentary tea & coffee',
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
      'Outstanding panoramic views over the Bwindi canopy',
      'Community-owned lodge supporting local livelihoods',
      'Close proximity to Buhoma trekking point',
      'Good balance of comfort and value',
      'Friendly and knowledgeable staff',
      'Beautiful garden setting attracting forest birds',
    ],
    thingsToKnow: [
      'The walk from the lodge to the trekking point is downhill (and uphill on return)',
      'WiFi is limited to the main lodge area',
      'Electricity may be intermittent; generator hours apply',
      'Road access can be rough in the wet season',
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
      'A community-run guesthouse in Buhoma supporting women\'s empowerment, offering clean rooms and genuine local hospitality.',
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
      'Community visits',
      'Women\'s cooperative tours',
      'Nature walks',
      'Bird watching',
      'Coffee tours',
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
    sector: 'Rushaga',
    budget: 'Mid-range',
    shortDescription:
      'A comfortable tented camp in the Rushaga sector offering an authentic safari experience close to multiple habituated gorilla families.',
    description:
      'Rushaga Gorilla Camp provides a genuine tented safari experience in one of Bwindi\'s most productive gorilla trekking sectors. The camp is set on a hillside above the Rushaga area, surrounded by cultivated terraces and forest edge, with views stretching across the valley to the forested ridges of the national park.\n\nAccommodation consists of spacious safari tents mounted on raised wooden platforms, each with comfortable beds, en-suite bathroom with hot bucket shower, and a private veranda. The central mess tent serves as dining room, bar and lounge, with a campfire area outside where guests gather in the evenings to share their trekking stories.\n\nThe Rushaga sector is home to several habituated gorilla families, including some of the more recently habituated groups that offer a particularly authentic trekking experience. The camp staff are experienced in the area and can arrange all activities including gorilla trekking, the Batwa trail, birding walks and community visits.',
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
          'Rushaga is home to the largest concentration of habituated gorilla families in Bwindi, with several groups available for trekking and habituation experiences.',
      },
      {
        question: 'Is the camp open year-round?',
        answer:
          'Yes, the camp operates throughout the year. During the wet season (March-May and October-November) the trails are muddier but the forest is lush and green.',
      },
      {
        question: 'Do I need a 4x4 vehicle to reach the camp?',
        answer:
          'A 4x4 vehicle is strongly recommended, especially during the wet season. The camp can arrange transfers from nearby airstrips.',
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
      'A well-established mid-range lodge in the Buhoma sector offering comfortable cottages and reliable service near the park entrance.',
    description:
      'Silverback Lodge is a well-run mid-range property in the heart of the Buhoma sector, just a short walk from the gorilla trekking registration point. The lodge has been welcoming visitors for many years and has built a solid reputation for comfortable accommodation, good food and helpful staff who go the extra mile to ensure a memorable stay.\n\nAccommodation is in solid stone-and-timber cottages scattered through landscaped gardens on a hillside. Each cottage has an en-suite bathroom with hot water, comfortable bedding and a small veranda. The main lodge building features a restaurant with views over the valley, a bar and a reading lounge stocked with wildlife and birding reference books.\n\nSilverback Lodge is named after the magnificent dominant male gorillas that lead each family group, and the lodge\'s proximity to the forest means that birdsong and the sounds of the rainforest provide a constant natural soundtrack. It is a popular choice for visitors seeking reliable comfort at a fair price in the most accessible sector of Bwindi.',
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
        name: 'Standard Cottage',
        description:
          'Stone-and-timber cottage with double or twin beds, en-suite bathroom with hot shower, and a small veranda.',
        maxGuests: 2,
      },
      {
        name: 'Superior Cottage',
        description:
          'Larger cottage with king bed, seating area, en-suite bathroom with bathtub and shower, and a veranda with garden views.',
        maxGuests: 2,
      },
      {
        name: 'Family Cottage',
        description:
          'Spacious cottage with separate sleeping areas for adults and children, en-suite bathroom and a private veranda.',
        maxGuests: 4,
      },
      {
        name: 'Single Cottage',
        description:
          'Compact cottage for solo travellers with a single bed, en-suite bathroom and veranda.',
        maxGuests: 1,
      },
    ],
    dining:
      'The restaurant serves a buffet breakfast with hot and cold options, packed lunches for trekking days and set-menu dinners featuring a blend of Ugandan and international cuisine. Fresh produce is sourced from local farms. The bar offers Ugandan beers, wines, spirits and soft drinks. Special dietary needs can be catered for with prior notice.',
    amenities: [
      'WiFi (limited)',
      'Restaurant & Bar',
      'Hot water',
      'Laundry service',
      'Reading lounge with wildlife books',
      'Garden seating',
      'Gift shop',
      'Charging points in rooms',
      'Free parking',
    ],
    activities: [
      'Gorilla trekking',
      'Nature walks',
      'Bird watching',
      'Batwa cultural experience',
      'Community visits',
      'Waterfall hikes',
    ],
    bestFor: ['Couples', 'Families', 'Solo travellers', 'Small groups'],
    pros: [
      'Well-established with years of reliable service',
      'Close walk to Buhoma trekking registration point',
      'Solid stone cottages are comfortable and weatherproof',
      'Good restaurant with varied menu',
      'Knowledgeable staff who assist with activity planning',
      'Pleasant hillside gardens',
    ],
    thingsToKnow: [
      'WiFi is available but connectivity can be unreliable',
      'Some cottages are uphill — request a lower cottage if mobility is a concern',
      'Generator power operates on a schedule',
      'Road access can be challenging in the wet season',
    ],
    featured: true,
    priceRange: '$150-$280 per night',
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
      'Gorilla Valley Lodge is a charming mid-range property in the Rushaga sector, positioned on a slope with views across the cultivated valley toward the forested ridges of Bwindi Impenetrable National Park. The lodge offers a comfortable stay with a personal touch, run by a team that genuinely cares about guest experience and the local community.\n\nAccommodation is in well-built bandas (cottages) with thatched roofs, en-suite bathrooms and private verandas overlooking the valley. The interiors are simply but tastefully decorated with local textiles and wooden furniture. The central lodge building houses a restaurant, bar and lounge with a fireplace, providing a warm and welcoming space for meals and evening relaxation.\n\nThe lodge\'s location in the Rushaga sector provides access to several habituated gorilla families and the Batwa cultural trail. The surrounding landscape of terraced farms and banana plantations offers a scenic backdrop and opportunities for gentle walks through the community. The lodge supports local employment and sources food from nearby farms.',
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
      'Beautiful valley views from every banda',
      'Personal service from attentive staff',
      'Good access to Rushaga trekking with multiple gorilla families',
      'Comfortable and well-maintained rooms',
      'Locally sourced food and community support',
      'Peaceful hillside setting',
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
      'Clouds Mountain Gorilla Lodge is one of the most spectacular lodges in the Bwindi region, occupying a dramatic ridgeline position above the Nkuringo sector at an altitude of over 1,900 metres. The views from the lodge are extraordinary, sweeping across the Bwindi forest canopy to the chain of Virunga volcanoes and the vast expanse of the Albertine Rift Valley.\n\nThe lodge features individually designed stone-and-thatch cottages, each with a private fireplace, en-suite bathroom with bathtub and rain shower, underfloor heating and panoramic floor-to-ceiling windows. The interiors blend contemporary African design with local Bakiga craftsmanship. The main lodge houses an elegant dining room, bar and a wraparound terrace that may offer the finest sundowner views in all of Uganda.\n\nClouds is operated by the Uganda Safari Company and is community-owned through a partnership with the Nkuringo community. Revenue from the lodge supports local conservation, education and healthcare initiatives. The Nkuringo gorilla trekking point is accessed via a scenic hike down through farmland and forest, or by vehicle on a winding road.',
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
      'Hot water (24-hour)',
      'Private fireplaces',
      'Underfloor heating',
      'Bathtubs in every room',
      'Laundry service',
      'Gift shop',
      'Sundowner terrace',
      'Binoculars provided',
      'Complimentary house drinks',
    ],
    activities: [
      'Gorilla trekking',
      'Nature walks',
      'Bird watching',
      'Batwa cultural trail',
      'Community visits',
      'Coffee tours',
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
      'A well-positioned mid-range lodge in the Nkuringo sector with stunning views, community roots and a welcoming atmosphere.',
    description:
      'Nkuringo Bwindi Gorilla Lodge is a comfortable mid-range lodge in the Nkuringo sector of Bwindi, offering sweeping views over the Albertine Rift Valley and the distant Virunga volcanoes. The lodge has strong community connections and provides a warm, personal experience that larger luxury properties sometimes lack.\n\nAccommodation ranges from cottages to safari-style bandas, all with en-suite bathrooms, comfortable beds and private verandas. The main lodge houses a dining room serving wholesome meals, a bar and a lounge with a fireplace — a welcome gathering point on cool highland evenings. The garden grounds attract numerous bird species and offer peaceful spots for reading or enjoying the view.\n\nThe Nkuringo sector offers a more off-the-beaten-track trekking experience compared to the busier Buhoma sector. The terrain is more challenging, but the sense of adventure and the dramatic landscapes reward those willing to make the effort. The lodge is community-run and revenue supports local schools, health centres and conservation initiatives.',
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
        name: 'Standard Cottage',
        description:
          'Stone cottage with double or twin beds, en-suite bathroom with hot shower and a veranda with valley views.',
        maxGuests: 2,
      },
      {
        name: 'Safari Banda',
        description:
          'Thatched-roof banda with comfortable beds, en-suite bathroom and a rustic veranda.',
        maxGuests: 2,
      },
      {
        name: 'Family Cottage',
        description:
          'Two-room cottage with double bed and twin beds, en-suite bathroom and a shared veranda for families.',
        maxGuests: 4,
      },
      {
        name: 'Budget Room',
        description:
          'Simple room with basic furnishings, en-suite bathroom and hot shower, ideal for budget-conscious travellers.',
        maxGuests: 2,
      },
    ],
    dining:
      'The lodge restaurant serves hearty buffet breakfasts, packed lunches for trekking days and set-menu dinners featuring Ugandan and international dishes. Fresh produce comes from local farms and the community garden. The bar offers beers, wines, soft drinks and warm beverages. Dietary needs are accommodated with advance notice.',
    amenities: [
      'WiFi (limited)',
      'Restaurant & Bar',
      'Hot water',
      'Fireplace lounge',
      'Laundry service',
      'Garden & viewpoint',
      'Free parking',
      'Charging points',
      'Community gift shop',
    ],
    activities: [
      'Gorilla trekking',
      'Nature walks',
      'Bird watching',
      'Batwa cultural trail',
      'Community visits',
      'Coffee tours',
      'Volcano viewpoint hikes',
    ],
    bestFor: ['Couples', 'Adventurous travellers', 'Solo travellers', 'Community-focused visitors'],
    pros: [
      'Stunning Rift Valley and volcano views',
      'Community-owned with revenue supporting local projects',
      'Less crowded Nkuringo sector for a more intimate trekking experience',
      'Warm and personal hospitality',
      'Range of room types to suit different budgets',
      'Beautiful garden setting with excellent birding',
    ],
    thingsToKnow: [
      'The Nkuringo trekking route involves steep terrain — good fitness is recommended',
      'At altitude, evenings can be chilly — bring warm layers',
      'WiFi is available but unreliable',
      'The access road requires a 4x4 vehicle',
    ],
    featured: false,
    priceRange: '$120-$250 per night',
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
      'A refined luxury lodge in the Rushaga sector offering elegant cottages, fine dining and seamless gorilla trekking access.',
    description:
      'Gorilla Safari Lodge brings luxury and sophistication to the Rushaga sector of Bwindi Impenetrable National Park. The lodge is set on a gentle hillside with expansive views across the Rushaga valley toward the forested ridges of the park, combining contemporary comforts with the wild beauty of southwestern Uganda.\n\nAccommodation is in beautifully appointed cottages built from local stone and timber, each featuring an en-suite bathroom with bathtub and rain shower, a private balcony, fireplace and elegant furnishings inspired by African design. The main lodge is a striking open-plan structure housing the restaurant, bar and lounge, with floor-to-ceiling windows framing the landscape.\n\nThe Rushaga sector\'s abundance of habituated gorilla families makes it an excellent base for trekking, and the lodge provides a seamless experience from briefing through to post-trek celebrations. The staff are experienced, warm and attentive, and the kitchen produces some of the finest cuisine in the Bwindi area. The lodge also arranges gorilla habituation experiences for guests seeking a deeper encounter.',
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
      'Gorilla habituation experience',
      'Batwa cultural trail',
      'Nature walks',
      'Bird watching',
      'Community visits',
      'Waterfall hikes',
    ],
    bestFor: ['Couples', 'Honeymooners', 'Luxury seekers', 'Wildlife enthusiasts'],
    pros: [
      'Luxury accommodation in the gorilla-rich Rushaga sector',
      'Very close to Rushaga trekking registration point',
      'Excellent cuisine with bush dining option',
      'Access to gorilla habituation experiences',
      'Elegant design blending local and contemporary styles',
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
      'Ruhija Gorilla Lodge is the main accommodation option in the Ruhija sector of Bwindi, the park\'s highest and least-visited gorilla trekking area. The lodge sits at approximately 2,300 metres above sea level, surrounded by montane forest that is home to some of Bwindi\'s most sought-after bird species and two habituated gorilla families.\n\nThe lodge comprises a collection of wooden cabins with corrugated iron roofs, each equipped with en-suite bathrooms, hot water and comfortable beds. The style is functional rather than luxurious, but the rooms are warm and well-maintained — important at this altitude where temperatures can drop to single digits at night. The main lodge has a dining room, bar and lounge with a fireplace.\n\nRuhija is the sector of choice for serious birdwatchers, as the high-altitude forest harbours several Albertine Rift endemic species that are harder to find elsewhere. Gorilla trekking in Ruhija tends to involve higher-altitude forest walking and is generally quieter than Buhoma or Rushaga. The lodge provides a peaceful and remote base for exploring this less-touristed corner of Bwindi.',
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
        name: 'Standard Cabin',
        description:
          'Wooden cabin with double or twin beds, en-suite bathroom with hot shower and extra blankets for cool nights.',
        maxGuests: 2,
      },
      {
        name: 'Superior Cabin',
        description:
          'Larger cabin with king bed, sitting area, en-suite bathroom and a small heater for chilly evenings.',
        maxGuests: 2,
      },
      {
        name: 'Family Cabin',
        description:
          'Two-room cabin with double bed and twin beds, en-suite bathroom, ideal for families.',
        maxGuests: 4,
      },
      {
        name: 'Single Cabin',
        description:
          'Compact cabin for solo travellers with a single bed, en-suite bathroom and hot water.',
        maxGuests: 1,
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
