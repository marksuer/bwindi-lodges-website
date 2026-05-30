export interface Experience {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  duration: string;
  difficulty: string;
  highlights: string[];
  bestTime: string;
  price: string;
}

export const experiences: Experience[] = [
  {
    slug: 'gorilla-trekking',
    name: 'Gorilla Trekking',
    shortDescription:
      'Track endangered mountain gorillas through the misty rainforest of Bwindi Impenetrable National Park.',
    description:
      'Gorilla trekking in Bwindi Impenetrable National Park is one of the most extraordinary wildlife encounters on Earth. With roughly half the world\'s remaining mountain gorillas living in Bwindi, the park offers exceptional chances to observe these gentle giants in their natural habitat. Treks depart early in the morning from one of four trailheads — Buhoma, Rushaga, Nkuringo or Ruhija — and are led by experienced UWA rangers and trackers.\n\nThe hike can last anywhere from one to six hours depending on the location of the gorilla family that day. Once found, visitors spend a precious one-hour session observing the group as they feed, play and interact. The experience is strictly limited to eight visitors per gorilla family per day, ensuring minimal disturbance to the animals.\n\nAll trekkers must be at least 15 years old and reasonably fit. Permits are issued by the Uganda Wildlife Authority and should be booked well in advance, especially during the peak seasons of June to September and December to February.',
    image: '/images/experiences/gorilla-trekking.jpg',
    duration: '4-8 hours',
    difficulty: 'Moderate to Strenuous',
    highlights: [
      'One-hour face-to-face encounter with a habituated gorilla family',
      'Trek through pristine Afromontane rainforest',
      'Expert UWA ranger guides and trackers',
      'Small group size limited to 8 visitors per family',
      'Certificate of participation awarded after the trek',
    ],
    bestTime: 'June to September and December to February (dry seasons)',
    price: '$800 per permit (foreign non-residents)',
  },
  {
    slug: 'bird-watching',
    name: 'Bird Watching',
    shortDescription:
      'Explore one of Africa\'s top birding destinations with over 350 recorded species, including 23 Albertine Rift endemics.',
    description:
      'Bwindi Impenetrable National Park is a paradise for birdwatchers, sheltering more than 350 bird species within its dense montane forests. The park is recognised as one of the most important birding sites on the African continent and holds 23 of the 24 Albertine Rift endemic species, making it a magnet for serious listers and casual nature lovers alike.\n\nGuided birding walks can be arranged from any sector of the park. The Buhoma-Nkuringo trail is particularly rewarding, passing through multiple altitude zones that support different avian communities. Target species include the African Green Broadbill, Short-tailed Warbler, Shelley\'s Crimsonwing, Grauer\'s Rush Warbler and the handsome Ruwenzori Turaco.\n\nExperienced local bird guides know exactly where to find the most sought-after species. Morning walks typically yield the highest activity, though forest birding can be productive throughout the day. Binoculars and a field guide to East African birds are strongly recommended.',
    image: '/images/experiences/bird-watching.jpg',
    duration: '3-6 hours',
    difficulty: 'Easy to Moderate',
    highlights: [
      'Over 350 bird species recorded in the park',
      '23 Albertine Rift endemic species',
      'African Green Broadbill and Shelley\'s Crimsonwing sightings',
      'Knowledgeable local birding guides',
      'Multiple habitat zones from valley floor to ridgetop',
    ],
    bestTime: 'Year-round; migratory species present November to April',
    price: '$30-$50 per person (guide fees)',
  },
  {
    slug: 'nature-walks',
    name: 'Nature Walks',
    shortDescription:
      'Discover the rich biodiversity of Bwindi on guided forest trails that showcase primates, butterflies and medicinal plants.',
    description:
      'Guided nature walks offer an immersive way to experience the incredible biodiversity of Bwindi Impenetrable National Park without the intensity of a full gorilla trek. Trails wind through ancient rainforest draped in mosses and ferns, crossing streams and passing towering mahogany and ironwood trees. Along the way, guides point out medicinal plants used by local communities, colourful butterflies and other forest inhabitants.\n\nSeveral well-maintained trails are available across the park. The Munyaga River Trail in Buhoma follows the river through lush vegetation, while the Rushura Hill Trail offers panoramic views across the canopy. The Ivi River Walk near Nkuringo leads to a beautiful waterfall. Each trail has its own character and rewards.\n\nNature walks are suitable for all fitness levels and can be adjusted in length and pace. They provide excellent opportunities to spot other primate species such as black-and-white colobus monkeys, L\'Hoest\'s monkeys and red-tailed monkeys, as well as chameleons and forest duikers.',
    image: '/images/experiences/nature-walks.jpg',
    duration: '2-4 hours',
    difficulty: 'Easy to Moderate',
    highlights: [
      'Explore ancient Afromontane rainforest on well-maintained trails',
      'Spot primates including colobus and L\'Hoest\'s monkeys',
      'Learn about traditional medicinal plants',
      'Over 200 butterfly species in the park',
      'Suitable for all fitness levels',
    ],
    bestTime: 'Year-round; driest months June to September',
    price: '$20-$40 per person',
  },
  {
    slug: 'batwa-cultural-experience',
    name: 'Batwa Cultural Experience',
    shortDescription:
      'Meet the indigenous Batwa people and learn about their ancient forest heritage through song, dance and storytelling.',
    description:
      'The Batwa Trail offers a unique cultural encounter with the indigenous Batwa pygmies, the original inhabitants of Bwindi forest. For thousands of years the Batwa lived as hunter-gatherers within the forest, developing an intimate knowledge of its plants, animals and rhythms. When the forest was gazetted as a national park in 1991, the Batwa were resettled, and today they share their heritage with visitors through guided cultural experiences.\n\nDuring the experience, Batwa elders lead visitors into the forest edge, demonstrating traditional hunting and gathering techniques, fire-making skills and the use of medicinal plants. The trail culminates at a sacred cave where the community performs traditional songs and dances. It is a moving and educational encounter that provides direct economic benefit to the Batwa community.\n\nThe Batwa Cultural Experience is available in the Buhoma, Rushaga and Nkuringo sectors. It is an excellent complement to gorilla trekking and can be arranged through your lodge or directly with UWA.',
    image: '/images/experiences/batwa-cultural-experience.jpg',
    duration: '2-3 hours',
    difficulty: 'Easy',
    highlights: [
      'Learn ancient forest survival skills from Batwa elders',
      'Traditional music, dance and storytelling performances',
      'Visit a sacred Batwa cave',
      'Directly supports Batwa community livelihoods',
      'Available in Buhoma, Rushaga and Nkuringo sectors',
    ],
    bestTime: 'Year-round',
    price: '$80 per person',
  },
  {
    slug: 'community-visits',
    name: 'Community Visits',
    shortDescription:
      'Engage with local Bakiga communities surrounding Bwindi and experience rural Ugandan life firsthand.',
    description:
      'Community visits around Bwindi offer travellers a genuine window into rural Ugandan life. The Bakiga farming communities that border the national park have developed cultural tourism programmes that allow visitors to participate in daily activities, learn traditional crafts and understand the challenges and rewards of living alongside one of Africa\'s most important conservation areas.\n\nActivities can include visiting a local school, joining women\'s handicraft cooperatives, learning to cook traditional Ugandan dishes such as matooke and groundnut sauce, or touring banana beer brewing processes. Many community projects operate as social enterprises, channelling tourism revenue into education, healthcare and conservation initiatives.\n\nThese visits can be arranged through your lodge and are a meaningful way to connect with the people who are the backbone of gorilla conservation. The warmth and hospitality of the communities around Bwindi leave a lasting impression on every visitor.',
    image: '/images/experiences/community-visits.jpg',
    duration: '2-4 hours',
    difficulty: 'Easy',
    highlights: [
      'Visit local schools and women\'s cooperatives',
      'Learn traditional cooking and craft-making',
      'Support community-based conservation programmes',
      'Authentic insight into rural Bakiga life',
      'Flexible itineraries tailored to your interests',
    ],
    bestTime: 'Year-round',
    price: '$20-$40 per person',
  },
  {
    slug: 'coffee-tours',
    name: 'Coffee Tours',
    shortDescription:
      'Follow the journey of Bwindi coffee from bush to cup on a hands-on tour of community-run coffee farms.',
    description:
      'The volcanic soils and high altitude around Bwindi create ideal conditions for growing exceptional Arabica coffee. Community-run coffee tours invite visitors to experience every stage of coffee production, from picking ripe cherries to roasting and brewing a fresh cup. These tours operate primarily in the Buhoma and Nkuringo areas, where local farmers have turned to coffee cultivation as a sustainable alternative to forest encroachment.\n\nDuring the tour, farmers guide you through their smallholdings, explaining the cultivation cycle, organic farming methods and the cooperative structures that bring their beans to market. You will have the chance to pick cherries, sort and wash beans, and try your hand at roasting over a charcoal fire. The tour concludes with a tasting of freshly brewed Bwindi coffee, widely praised for its rich flavour and smooth finish.\n\nCoffee tours provide significant income to farming families and reinforce the link between conservation and community benefit. Bags of locally roasted coffee are available for purchase and make an excellent souvenir.',
    image: '/images/experiences/coffee-tours.jpg',
    duration: '2-3 hours',
    difficulty: 'Easy',
    highlights: [
      'Hands-on experience from cherry picking to cup',
      'Visit smallholder organic coffee farms',
      'Learn about cooperative farming and fair trade',
      'Taste freshly roasted Bwindi Arabica coffee',
      'Purchase locally roasted beans as souvenirs',
    ],
    bestTime: 'Year-round; harvest season April to June',
    price: '$15-$30 per person',
  },
  {
    slug: 'waterfall-hikes',
    name: 'Waterfall Hikes',
    shortDescription:
      'Hike through lush forest to stunning waterfalls hidden in the valleys of Bwindi Impenetrable National Park.',
    description:
      'The steep, stream-carved valleys of Bwindi harbour several beautiful waterfalls that make rewarding hiking destinations. The most popular waterfall hikes are found in the Buhoma and Nkuringo sectors, where trails descend through thick forest, cross clear streams and open onto dramatic cascades framed by moss-covered rocks and giant tree ferns.\n\nThe Munyaga Waterfall near Buhoma is accessible via a moderate 3-hour round trip that also passes through excellent primate habitat. Near Nkuringo, the Kashasha River Trail leads to a hidden waterfall in a particularly scenic gorge. These trails are less frequented than gorilla trekking routes, offering a sense of solitude and discovery.\n\nWaterfall hikes are a wonderful way to spend a non-trekking day in Bwindi. The trails provide good exercise, beautiful scenery and plenty of opportunities to spot birds, butterflies and monkeys. Sturdy footwear and rain gear are recommended as conditions can be slippery.',
    image: '/images/experiences/waterfall-hikes.jpg',
    duration: '3-5 hours',
    difficulty: 'Moderate',
    highlights: [
      'Discover hidden waterfalls in Bwindi\'s gorges',
      'Trek through pristine rainforest and fern-filled valleys',
      'Excellent birding and primate spotting en route',
      'Quieter trails away from main trekking routes',
      'Refreshing natural pools at some waterfall sites',
    ],
    bestTime: 'June to September (driest trails); waterfalls most impressive March to May',
    price: '$20-$40 per person',
  },
  {
    slug: 'photography-tours',
    name: 'Photography Tours',
    shortDescription:
      'Capture the magic of Bwindi with specialist photography guides who know the best angles, light and subjects.',
    description:
      'Photography tours in Bwindi cater to both amateur and professional photographers seeking to capture the park\'s extraordinary wildlife and landscapes. Specialist photo guides understand the unique challenges of shooting in dense equatorial forest — low light, dappled canopy shadows and fast-moving subjects — and help participants get the most from their equipment and settings.\n\nTours can focus on gorilla photography during a trekking permit session, dedicated birding and macro photography walks, or landscape and cultural photography in the surrounding communities. Guides advise on optimal camera settings for the conditions and know the best vantage points and times of day for dramatic light. Some lodges offer dedicated photography hides near feeding stations.\n\nWhether you are shooting with a smartphone or a professional DSLR rig, a photography tour adds value to your Bwindi visit by ensuring you come away with images that do justice to this remarkable place. Extended gorilla habituation permits, which allow four hours with a gorilla family, are particularly prized by serious wildlife photographers.',
    image: '/images/experiences/photography-tours.jpg',
    duration: '3-8 hours',
    difficulty: 'Easy to Moderate',
    highlights: [
      'Expert guidance on forest photography techniques',
      'Gorilla, bird and macro photography sessions',
      'Advice on camera settings for low-light forest conditions',
      'Cultural and landscape photography opportunities',
      'Option for extended habituation experience permits',
    ],
    bestTime: 'Year-round; best light during dry seasons June to September',
    price: '$50-$150 per person (guide fees; permits extra)',
  },
];
