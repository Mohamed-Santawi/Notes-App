const formatDate = (date) => {
  const options = { year: "numeric", month: "short", day: "numeric" };
  return new Date(date).toLocaleDateString("en-US", options);
};

// Get today's date in the desired format
const todayDate = formatDate(new Date());

const initialData = [
  {
    id: 1,
    title: "The Beauty of Sunrise Hikes: Embracing the Tranquility of Nature",
    author: "Aurora",
    description:
      "Starting the day with a sunrise hike is an unparalleled experience. As the first rays of sunlight stretch across the sky, painting it with hues of orange and pink, the world seems to come alive. The crisp morning air invigorates your senses, and the gentle chirping of birds serves as a natural soundtrack to your journey. Each step on the trail brings you closer to nature, allowing you to disconnect from the hustle of daily life and reconnect with the simplicity of the outdoors. Whether climbing a mountain or strolling along a wooded path, the quiet serenity of the early morning hours fosters a sense of peace and mindfulness. These moments, where the horizon glows with the promise of a new day, remind us of the beauty and vastness of the natural world, leaving us inspired and rejuvenated.",
    date: todayDate,
    type: "note",
  },
  {
    id: 2,
    title: "Adventures in the City",
    author: "Jess",
    description:
      "Exploring the hidden gems of the city that never sleeps is a thrilling endeavor. From tucked-away cafés to vibrant street art, every corner has a story waiting to be discovered. The energy of the city is infectious, pushing you to uncover its many layers of culture and charm.",
    date: todayDate,
    type: "note",
  },
  {
    id: 3,
    title: "The Art of Minimalism",
    author: "Lee",
    description:
      "Discovering the beauty of living with less and embracing simplicity. This philosophy not only declutters physical spaces but also brings clarity and focus to our minds, helping us prioritize what truly matters.",
    date: todayDate,
    type: "pinned note",
  },
  {
    id: 4,
    title: "A Journey Through History",
    author: "Sam",
    description:
      "Walking through historic towns feels like stepping into a time capsule. Each cobblestone street and weathered building tells a story, whispering tales of centuries past and the lives that shaped the present.",
    date: todayDate,
    type: "note",
  },
  {
    id: 5,
    title: "The Wonders of Stargazing",
    author: "Luna",
    description:
      "Under the vast canopy of the night sky, stargazing invites us to ponder our place in the universe. The twinkling constellations and the mesmerizing Milky Way spark curiosity and awe.",
    date: todayDate,
    type: "pinned note",
  },
  {
    id: 6,
    title: "Culinary Adventures Abroad",
    author: "Emma",
    description:
      "Exploring local cuisines while traveling is a sensory delight. Every dish is a story, offering a taste of a culture’s history and traditions through its flavors, aromas, and textures.",
    date: todayDate,
    type: "note",
  },
  {
    id: 7,
    title: "Meditation for the Modern Mind",
    author: "Eve",
    description:
      "In a world of constant connectivity, meditation offers a respite. Practicing mindfulness helps us find balance, grounding us in the present and reducing the noise of daily stressors.",
    date: todayDate,
    type: "note",
  },
  {
    id: 8,
    title: "The Allure of Coastal Towns",
    author: "Marina",
    description:
      "Coastal towns embody a unique charm, with their salty breezes, sun-soaked beaches, and quaint harbor views. These serene getaways provide a perfect escape from the chaos of city life.",
    date: todayDate,
    type: "note",
  },
  {
    id: 9,
    title: "Chasing Waterfalls",
    author: "River",
    description:
      "Venturing to discover waterfalls offers a mix of adventure and tranquility. The sound of cascading water and the lush greenery surrounding it create a scene of natural wonder.",
    date: todayDate,
    type: "note",
  },
  {
    id: 10,
    title: "Life Lessons from Gardening",
    author: "Flora",
    description:
      "Gardening teaches patience, care, and an appreciation for growth. Tending to plants and watching them thrive reminds us of life’s simple joys and the rewards of consistent effort.",
    date: todayDate,
    type: "note",
  },
  {
    id: 11,
    title: "Capturing Memories Through Photography",
    author: "Harper",
    description:
      "Photography allows us to freeze moments in time, preserving memories and emotions. Each photograph tells a story, enabling us to relive cherished experiences and share them with others.",
    date: todayDate,
    type: "note",
  },
];

export default initialData;
