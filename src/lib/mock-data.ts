export type Prompt = {
  id: string;
  title: string;
  description: string;
  prompt_text: string;
  tool: string;
  category: string;
  tags: string[];
  views_count: number;
  copies_count: number;
  likes_count: number;
  author: {
    username: string;
    avatar_url: string;
  };
  created_at: string;
};

export const MOCK_PROMPTS: Prompt[] = [
  {
    id: "p1",
    title: "Cinematic Character Entrance",
    description: "Low-angle tracking shot establishing a protagonist entering a dimly lit neon room.",
    prompt_text: "low angle tracking shot, a mysterious protagonist entering a dimly lit room, neon signs flickering outside the window, rain streaks on glass, cinematic lighting, 8k resolution, highly detailed, photorealistic --ar 16:9",
    tool: "Runway",
    category: "Cinematic Scenes",
    tags: ["character", "entrance", "neon", "tracking-shot"],
    views_count: 12500,
    copies_count: 3200,
    likes_count: 890,
    author: {
      username: "director_ai",
      avatar_url: "https://i.pravatar.cc/150?u=director",
    },
    created_at: "2024-05-12T08:00:00Z",
  },
  {
    id: "p2",
    title: "Luxury Watch Commercial",
    description: "High-end macro shot of a gold watch mechanism in slow motion.",
    prompt_text: "macro photography, extreme close up, slow motion video, intricate gold watch mechanism ticking, dramatic studio lighting, dark background, reflections, high end commercial style, 4k, high detail",
    tool: "Veo",
    category: "Product Commercials",
    tags: ["product", "watch", "macro", "commercial"],
    views_count: 8300,
    copies_count: 1500,
    likes_count: 420,
    author: {
      username: "lensmaster",
      avatar_url: "https://i.pravatar.cc/150?u=lens",
    },
    created_at: "2024-05-14T12:30:00Z",
  },
  {
    id: "p3",
    title: "Post-Apocalyptic City Scene",
    description: "A sweeping drone shot over overgrown skyscrapers in a ruined city.",
    prompt_text: "sweeping drone shot, overgrown ruined skyscrapers, post-apocalyptic city, sunset, nature reclaiming the city, cinematic lighting, last of us style, highly detailed, photorealistic",
    tool: "Midjourney",
    category: "Cinematic Scenes",
    tags: ["post-apocalyptic", "city", "drone", "ruins"],
    views_count: 21000,
    copies_count: 4500,
    likes_count: 1200,
    author: {
      username: "world_builder",
      avatar_url: "https://i.pravatar.cc/150?u=world",
    },
    created_at: "2024-05-10T15:45:00Z",
  },
  {
    id: "p4",
    title: "Anime Opening Shot",
    description: "Dynamic low-angle shot of a hero looking at the sky, cherry blossoms falling.",
    prompt_text: "studio ghibli style animation, dynamic low angle shot of a hero looking up at a bright blue sky, cherry blossoms falling, wind blowing through hair, vibrant colors, detailed background, 4k",
    tool: "Kling",
    category: "Anime & Stylized",
    tags: ["anime", "hero", "blossoms", "dynamic"],
    views_count: 9500,
    copies_count: 1800,
    likes_count: 560,
    author: {
      username: "anime_fan",
      avatar_url: "https://i.pravatar.cc/150?u=anime2",
    },
    created_at: "2024-05-15T09:15:00Z",
  },
  {
    id: "p5",
    title: "Product Ad Macro Close-up",
    description: "A single water droplet hitting a leaf in ultra slow motion.",
    prompt_text: "extreme close up macro shot, 1000fps slow motion, single water drop hitting a vibrant green leaf, rippling water, cinematic lighting, bright and clean, 8k resolution",
    tool: "Pika",
    category: "Product Commercials",
    tags: ["macro", "water", "slow-motion", "nature"],
    views_count: 15400,
    copies_count: 2800,
    likes_count: 950,
    author: {
      username: "nature_lens",
      avatar_url: "https://i.pravatar.cc/150?u=nature",
    },
    created_at: "2024-05-16T11:20:00Z",
  },
  {
    id: "p6",
    title: "Emotional Dialogue Scene",
    description: "Over-the-shoulder framing and subtle facial expression controls for conversations.",
    prompt_text: "over the shoulder shot, two people having an intense emotional conversation in a dimly lit diner, shallow depth of field, cinematic color grading, 35mm film aesthetic, photorealistic",
    tool: "Seedance",
    category: "Dialogue Scenes",
    tags: ["dialogue", "cinematic", "diner", "emotions"],
    views_count: 6200,
    copies_count: 950,
    likes_count: 310,
    author: {
      username: "storyteller",
      avatar_url: "https://i.pravatar.cc/150?u=story",
    },
    created_at: "2024-05-17T14:10:00Z",
  }
];

export const MOCK_CATEGORIES = [
  { name: "Cinematic Scenes", count: 1240 },
  { name: "Product Commercials", count: 850 },
  { name: "Character Consistency", count: 620 },
  { name: "Camera Movements", count: 930 },
  { name: "Storyboards", count: 410 },
  { name: "Social Media Ads", count: 1500 },
  { name: "Fantasy Worlds", count: 1100 },
  { name: "Horror & Thriller", count: 540 },
];
