import type { Project } from "../types";

/**
 * Your hand-curated projects (the original 21, unchanged except for the new "categories" field).
 *
 * You do NOT need to edit this file for new work:
 *   - public GitHub repos show up automatically (see src/config.ts), and
 *   - the /#admin form lets you add projects without touching code.
 *
 * Edit this file only if you want a custom screenshot / title for a specific project.
 */
const raw: Omit<Project, "source">[] = [
  {
    id: "curated-0",
    title: "AI-CSV importer",
    image: "/assets/projects/AI-CSV importer.png",
    tags: [
      "OpenRouter",
      "Node.js",
      "Express.js",
      "Typescript",
      "TailwindCSS",
      "React"
    ],
    demoLink: "https://ai-powered-csv-importer-beta.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/AI-powered-CSV-Importer",
    categories: [
      "AI/ML",
      "Full Stack"
    ]
  },
  {
    id: "curated-1",
    title: "Spiceroots-Resturant",
    image: "/assets/projects/Spiceroots.png",
    tags: [
      "Node.js",
      "Express.js",
      "Typescript",
      "TailwindCSS",
      "React",
      "MongoDB"
    ],
    demoLink: "https://spiceroots-resturant.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/Spiceroots-Resturant",
    categories: [
      "Full Stack"
    ]
  },
  {
    id: "curated-2",
    title: "EMI Calculator",
    image: "/assets/projects/emi.png",
    tags: [
      "Next.js",
      "Typescript",
      "TailwindCSS",
      "React"
    ],
    demoLink: "https://emi-calculator-pro-tawny.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/emi-calculator-pro",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-3",
    title: "Doodle_Delight- India-s Best Stationery Store",
    image: "/assets/projects/DoodleDelight-Stationary.png",
    tags: [
      "React",
      "Typescript",
      "TailwindCSS",
      "Firebase",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    demoLink: "https://doodle-delight-india-s-best-statine.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/Doodle_Delight-India-sBestStatineryStore",
    categories: [
      "Full Stack"
    ]
  },
  {
    id: "curated-4",
    title: "Online Training Platform",
    image: "/assets/projects/onlinetraining.png",
    tags: [
      "React",
      "Typescript",
      "TailwindCSS",
      "Node.js",
      "Express.js",
      "better-Sqlite3"
    ],
    demoLink: "https://online-training-learn-hub.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/OnlineTraining-LearnHub",
    categories: [
      "Full Stack"
    ]
  },
  {
    id: "curated-5",
    title: "Astha's Cakes",
    image: "/assets/projects/asthas-cake.png",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "MySQL"
    ],
    demoLink: "https://astha-s-cakkes.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/Astha-s-Cakkes",
    categories: [
      "Full Stack"
    ]
  },
  {
    id: "curated-6",
    title: "AI Article Processing System",
    image: "/assets/projects/AI-Enhanced-Article.png",
    tags: [
      "React",
      "Node.js",
      "Laravel"
    ],
    demoLink: "#",
    codeLink: "https://github.com/AsthaPitambarwale/AI-Enhanced-Article-Processing-System",
    categories: [
      "AI/ML",
      "Full Stack"
    ]
  },
  {
    id: "curated-7",
    title: "Real Estate AI Chatbot",
    image: "/assets/projects/realestate-chatbot.png",
    tags: [
      "Django",
      "OpenAI API",
      "React",
      "Tailwind CSS",
      "Chart.js"
    ],
    demoLink: "https://realestate-chatbot-sigma.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/Realestate_chatbot",
    categories: [
      "AI/ML",
      "Full Stack"
    ]
  },
  {
    id: "curated-8",
    title: "CampusFunda - Redesign",
    image: "/assets/projects/campusfunda.png",
    tags: [
      "HTML",
      "CSS",
      "Bootstrap"
    ],
    demoLink: "https://asthapitambarwale.github.io/campusfunda-2.0/",
    codeLink: "https://github.com/AsthaPitambarwale/campusfunda-2.0",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-9",
    title: "Ticket Booking Backend",
    image: "/assets/projects/ticket-booking.png",
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    demoLink: "https://ticket-booking-backend-ow9x.onrender.com",
    codeLink: "https://github.com/AsthaPitambarwale/Ticket_booking_backend",
    categories: [
      "Backend"
    ]
  },
  {
    id: "curated-10",
    title: "Cancer Donation Dashboard",
    image: "/assets/projects/Cancer-donation Dashboard.png",
    tags: [
      "React",
      "Tailwind CSS",
      "Chart.js"
    ],
    demoLink: "https://cancer-donation-dashboard.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/Cancer-Donation-Dashboard",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-11",
    title: "Funngro-B2B-Teen-Pages",
    image: "/assets/projects/Funngro-B2B-Teen-Pages.png",
    tags: [
      "Typescript",
      "TailwindCSS"
    ],
    demoLink: "https://funngro-b2-b-teen-pages.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/Funngro-B2B-Teen-Pages",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-12",
    title: "Therapy Practice Website",
    image: "/assets/projects/Therapy.png",
    tags: [
      "Next.js",
      "React",
      "CSS"
    ],
    demoLink: "https://elegant-capybara-7c06f7.netlify.app/",
    codeLink: "https://github.com/AsthaPitambarwale/grow-my-therapy",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-13",
    title: "Kilangi Jewellery – Homepage",
    image: "/assets/projects/Kalingi-Jwellery.png",
    tags: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    demoLink: "http://kilangi-jewellery.vercel.app",
    codeLink: "https://github.com/AsthaPitambarwale/Kilangi-Jewellery",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-14",
    title: "BudgetBuddy",
    image: "/assets/projects/budgetbuddy-landing.png",
    tags: [
      "React",
      "Tailwind CSS",
      "Local Storage"
    ],
    demoLink: "https://budget-tracker-landing-orcin.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/budget-tracker-landing",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-15",
    title: "Grocery Store Website",
    image: "/assets/projects/grocery-store.png",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL"
    ],
    demoLink: "https://asthapitambarwale.github.io/FMGS-grocery-store/",
    codeLink: "https://github.com/AsthaPitambarwale/FMGS-grocery-store",
    categories: [
      "Full Stack"
    ]
  },
  {
    id: "curated-16",
    title: "NGO Charity Website",
    image: "/assets/projects/leelashankar-ngo.png",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Vercel"
    ],
    demoLink: "https://leelashankarfoundationorg.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/LeelaShankarFoundation",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-17",
    title: "Lost and Found Portal",
    image: "/assets/projects/l&f.png",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Flask",
      "Python"
    ],
    demoLink: "",
    codeLink: "https://github.com/AsthaPitambarwale/Lost-FoundApplication",
    categories: [
      "Full Stack"
    ]
  },
  {
    id: "curated-18",
    title: "Vishal Bharti School Website",
    image: "/assets/projects/vishal-bharti.png",
    tags: [
      "HTML",
      "CSS"
    ],
    demoLink: "https://vishal-bharti-ac-in.vercel.app/",
    codeLink: "https://github.com/AsthaPitambarwale/VishalBharti.ac.in",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-19",
    title: "Fitness Gym Website",
    image: "/assets/projects/gym.png",
    tags: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    demoLink: "https://asthapitambarwale.github.io/AshFitness/",
    codeLink: "https://github.com/AsthaPitambarwale/AshFitness",
    categories: [
      "Frontend"
    ]
  },
  {
    id: "curated-20",
    title: "Pizza Restaurant Website",
    image: "/assets/projects/pizza.png",
    tags: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    demoLink: "https://asthapitambarwale.github.io/FoodyHILLS/",
    codeLink: "https://github.com/AsthaPitambarwale/FoodyHILLS",
    categories: [
      "Frontend"
    ]
  }
];

export const curatedProjects: Project[] = raw.map((p) => ({ ...p, source: "curated" }));
