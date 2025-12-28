import { count } from "console";

export const featuredPosts = [
  {
    id: 1,
    title: "Understanding React Hooks",
    excerpt: "A deep dive into the world of React Hooks and how they can simplify your code.",
    category: "Tech",
    date: "Dec 12, 2023",
    image: "https://images.pexels.com/photos/276452/pexels-photo-276452.jpeg"
  },
  {
    id: 2,
    title: "CSS Grid vs. Flexbox",
    excerpt: "When to use CSS Grid and when to use Flexbox for layout design.",
    category: "Design",
    date: "Jan 5, 2024",
    image: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg"
  },
  {
    id: 3,
    title: "A Guide to Next.js 13",
    excerpt: "Explore the new features in Next.js 13 and how to leverage them in your projects.",
    category: "Tech",
    date: "Feb 20, 2024",
    image: "https://images.pexels.com/photos/163073/raspberry-pi-computer-linux-163073.jpeg"
  },
  {
    id: 4,
    title: "TypeScript for JavaScript Developers",
    excerpt: "An introduction to TypeScript and how it can enhance your JavaScript development experience.",
    category: "Tech",
    date: "Mar 15, 2024",
    image: "https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg"
  }
];

export const categories = [
  {
    name: "Tech",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code-icon lucide-code"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></svg>`,
    count: 12
  },
  {
    name: "Design",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-palette"><circle cx="12" cy="12" r="10"/><circle cx="7.5" cy="10.5" r="1.5"/><circle cx="16.5" cy="10.5" r="1.5"/><circle cx="12" cy="7.5" r="1.5"/><circle cx="12" cy="16.5" r="1.5"/></svg>`,
    count: 8
  },
  {
    name: "Creativity",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lightbulb"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-7 7c0 3.866 3.134 7 7 7s7-3.134 7-7a7 7 0 0 0-7-7z"/></svg>`,
    count: 5
  },
  {
    name: "Business",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-briefcase"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 7V5a2 2 0 0 0-2-2H10a2 2 0 0 0-2 2v2"/></svg>`,
    count: 10
  },
  {
    name: "Lifestyle",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    count: 7
  },
  {
    name: "Travel",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin"><path d="M21 10c0 6-9 13-9 13S3 16 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    count: 4
  }
];

export const quotes = [
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay"
  },
  {
    text: "Design is not just what it looks like and feels like. Design is how it works.",
    author: "Steve Jobs"
  },
  {
    text: "Creativity is intelligence having fun.",
    author: "Albert Einstein"
  },
  {
    text: "Success usually comes to those who are too busy to be looking for it.",
    author: "Henry David Thoreau"
  },
  {
    text: "Traveling – it leaves you speechless, then turns you into a storyteller.",
    author: "Ibn Battuta"
  }
]