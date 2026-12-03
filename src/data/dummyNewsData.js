
const sampleVideos = {
  flower:
    "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  bunny: "https://www.w3schools.com/html/mov_bbb.mp4",
};

const categoryStories = [
  {
    category: "world",
    india: {
      title: "India Strengthens Its Role in Global Cooperation",
      description:
        "India continues to engage with international partners on trade, climate cooperation, technology and regional development. The discussions highlight the country's growing role in global affairs.",
      image:
        "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200",
      hashtags: ["WorldNews", "India", "GlobalAffairs"],
      video: false,
    },
    international: {
      title: "World Leaders Discuss New Global Priorities",
      description:
        "Leaders from different regions are focusing on economic cooperation, climate action and international security as countries respond to changing global challenges.",
      image:
        "https://images.unsplash.com/photo-1520869562399-e772f042f422?w=1200",
      hashtags: ["WorldNews", "GlobalLeaders", "WorldAffairs"],
      video: true,
    },
  },
  {
    category: "india",
    india: {
      title: "Cities Across India Focus on Infrastructure Development",
      description:
        "Urban development projects, transport improvements and public infrastructure remain important priorities for cities across the country.",
      image:
        "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=1200",
      hashtags: ["IndiaNews", "Infrastructure", "Development"],
      video: true,
    },
    international: {
      title: "Indian Communities Abroad Celebrate Their Heritage",
      description:
        "Indian communities around the world continue to celebrate their traditions, languages and cultural connections while contributing to their local societies.",
      image:
        "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=1200",
      hashtags: ["India", "IndianDiaspora", "Community"],
      video: false,
    },
  },
  {
    category: "politics",
    india: {
      title: "Policy Discussions Shape India's Public Agenda",
      description:
        "Public policy, governance and development priorities remain central to discussions among political representatives and citizens.",
      image:
        "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200",
      hashtags: ["IndianPolitics", "Governance", "PublicPolicy"],
      video: false,
    },
    international: {
      title: "Global Governments Face Changing Policy Challenges",
      description:
        "Governments around the world are reviewing policies on economic resilience, public services and international cooperation.",
      image:
        "https://images.unsplash.com/photo-1520869562399-e772f042f422?w=1200",
      hashtags: ["Politics", "WorldPolitics", "Policy"],
      video: true,
    },
  },
  {
    category: "business",
    india: {
      title: "Indian Businesses Explore New Growth Opportunities",
      description:
        "Companies across manufacturing, services and technology are exploring new markets, digital operations and investment opportunities.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200",
      hashtags: ["BusinessIndia", "Economy", "Industry"],
      video: true,
    },
    international: {
      title: "Global Markets Watch Economic Developments",
      description:
        "Investors and businesses are following inflation, trade activity and policy decisions as global markets respond to economic developments.",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200",
      hashtags: ["GlobalMarkets", "Business", "Economy"],
      video: false,
    },
  },
  {
    category: "technology",
    india: {
      title: "India's Technology Sector Expands Digital Innovation",
      description:
        "Startups, research teams and established technology companies are developing digital services and solutions for businesses and consumers.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200",
      hashtags: ["IndiaTech", "Innovation", "DigitalIndia"],
      video: false,
    },
    international: {
      title: "Artificial Intelligence Continues to Transform Industries",
      description:
        "Organisations worldwide are exploring artificial intelligence for research, productivity, customer services and new digital products.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200",
      hashtags: ["AI", "Technology", "Innovation"],
      video: true,
    },
  },
  {
    category: "sports",
    india: {
      title: "Indian Athletes Prepare for Major Sporting Competitions",
      description:
        "Athletes and teams across India continue their preparations through training, domestic competitions and international sporting events.",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200",
      hashtags: ["IndianSports", "Athletes", "SportsNews"],
      video: true,
    },
    international: {
      title: "International Sporting Events Bring Fans Together",
      description:
        "Major sporting competitions continue to attract global audiences, with athletes competing across a wide range of disciplines.",
      image:
        "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200",
      hashtags: ["WorldSports", "Competition", "Sports"],
      video: false,
    },
  },
  {
    category: "entertainment",
    india: {
      title: "Indian Cinema Explores New Stories and Filmmaking Styles",
      description:
        "Filmmakers and performers are experimenting with fresh storytelling, regional cinema and new ways to connect with audiences.",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200",
      hashtags: ["IndianCinema", "Movies", "Entertainment"],
      video: false,
    },
    international: {
      title: "Global Entertainment Industry Embraces New Formats",
      description:
        "Film, television and streaming creators are experimenting with formats and stories for audiences across different countries.",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200",
      hashtags: ["WorldEntertainment", "Film", "Streaming"],
      video: true,
    },
  },
  {
    category: "science",
    india: {
      title: "Indian Researchers Work on New Scientific Discoveries",
      description:
        "Research institutions and universities continue to contribute to scientific studies in space, energy, health and environmental science.",
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200",
      hashtags: ["IndianScience", "Research", "Discovery"],
      video: false,
    },
    international: {
      title: "Scientists Explore New Frontiers in Space Research",
      description:
        "International research teams continue studying distant objects, planetary systems and the possibilities of future space exploration.",
      image:
        "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200",
      hashtags: ["SpaceScience", "Research", "Discovery"],
      video: true,
    },
  },
  {
    category: "health",
    india: {
      title: "Public Health Awareness Remains a Key Community Priority",
      description:
        "Health organisations continue to highlight preventive care, regular check-ups, healthy habits and access to essential health services.",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200",
      hashtags: ["IndiaHealth", "Wellness", "PublicHealth"],
      video: false,
    },
    international: {
      title: "Healthcare Innovation Draws Global Research Attention",
      description:
        "Researchers and healthcare professionals are exploring new approaches to diagnostics, patient care and medical technology.",
      image:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200",
      hashtags: ["GlobalHealth", "Healthcare", "MedicalResearch"],
      video: true,
    },
  },
  {
    category: "education",
    india: {
      title: "Indian Schools and Colleges Explore New Learning Methods",
      description:
        "Educational institutions are combining classroom learning, digital resources and practical activities to support students.",
      image:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200",
      hashtags: ["EducationIndia", "Students", "Learning"],
      video: false,
    },
    international: {
      title: "Universities Expand International Learning Opportunities",
      description:
        "Universities are developing academic partnerships, exchange programmes and digital learning opportunities for students worldwide.",
      image:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200",
      hashtags: ["WorldEducation", "Universities", "Students"],
      video: false,
    },
  },
  {
    category: "culture",
    india: {
      title: "India's Cultural Traditions Continue to Inspire New Generations",
      description:
        "Art, music, festivals, regional traditions and heritage programmes continue to connect communities and preserve cultural knowledge.",
      image:
        "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1200",
      hashtags: ["IndianCulture", "Heritage", "Traditions"],
      video: true,
    },
    international: {
      title: "Cultural Festivals Celebrate Diversity Around the World",
      description:
        "Communities across countries are celebrating their cultural identities through art, music, food and traditional events.",
      image:
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200",
      hashtags: ["WorldCulture", "Arts", "Festivals"],
      video: false,
    },
  },
  {
    category: "lifestyle",
    india: {
      title: "Everyday Wellness Trends Gain Attention Across India",
      description:
        "People are showing growing interest in balanced routines, outdoor activities, mindful habits and practical approaches to everyday wellness.",
      image:
        "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1200",
      hashtags: ["IndiaLifestyle", "Wellness", "HealthyLiving"],
      video: false,
    },
    international: {
      title: "Travel and Lifestyle Trends Reflect Changing Preferences",
      description:
        "Travellers and lifestyle enthusiasts are exploring local experiences, sustainable choices and new ways to enjoy their free time.",
      image:
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200",
      hashtags: ["GlobalLifestyle", "Travel", "Living"],
      video: true,
    },
  },
  {
    category: "opinion",
    india: {
      title: "Opinion: Building Better Cities Requires Citizen Participation",
      description:
        "Thoughtful urban planning works best when residents, local organisations and public authorities participate in decisions that shape their communities.",
      image:
        "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200",
      hashtags: ["Opinion", "IndiaCities", "Editorial"],
      video: false,
    },
    international: {
      title: "Opinion: Global Challenges Need More Collaborative Thinking",
      description:
        "International challenges often require cooperation, open discussion and long-term thinking that considers the needs of different communities.",
      image:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200",
      hashtags: ["WorldOpinion", "Perspective", "Editorial"],
      video: false,
    },
  },
  {
    category: "in-pictures",
    india: {
      title: "In Pictures: Everyday Scenes from Across India",
      description:
        "A photo-led collection capturing city life, local markets, landscapes and the people who give India's communities their character.",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200",
      hashtags: ["IndiaInPictures", "Photography", "India"],
      video: true,
    },
    international: {
      title: "In Pictures: Places and People Around the World",
      description:
        "Explore a visual collection of landscapes, architecture, daily life and memorable scenes from different parts of the world.",
      image:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
      hashtags: ["WorldInPictures", "Photography", "Travel"],
      video: false,
    },
  },
  {
    category: "longform",
    india: {
      title: "Longform: Understanding the Changing Story of India's Cities",
      description:
        "A deeper look at urban growth, public spaces, transport, housing and the decisions that influence how Indian cities develop.",
      image:
        "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200",
      hashtags: ["Longform", "IndiaCities", "InDepth"],
      video: false,
    },
    international: {
      title: "Longform: How Communities Are Responding to a Changing World",
      description:
        "An in-depth look at the social, economic and environmental changes affecting communities and the ways people are adapting.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
      hashtags: ["Longform", "GlobalStories", "InDepth"],
      video: true,
    },
  },
];

const createDemoArticle = (category, region, story, index) => ({
  id: `demo-${region}-${category}`,
  title: story.title,
  description: story.description,
  category,
  region,
  status: "published",
  image: story.image,
  videoUrl: story.video
    ? index % 2 === 0
      ? sampleVideos.flower
      : sampleVideos.bunny
    : "",
  hashtags: story.hashtags,
  publishedAt: new Date(
    Date.now() - index * 60 * 60 * 1000
  ).toISOString(),
  author: "DIGITALY Demo Desk",
  isDemo: true,
});

const dummyNewsData = categoryStories.flatMap((item, index) => [
  createDemoArticle(item.category, "india", item.india, index),
  createDemoArticle(
    item.category,
    "international",
    item.international,
    index
  ),
]);

export default dummyNewsData;
