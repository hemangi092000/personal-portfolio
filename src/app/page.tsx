
"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookMarked,
  Compass,
  Code2,
  Feather,
  Heart,
  MapPin,
  Menu,
  Sparkles,
  Trophy,
  X,
  Globe2,
  Plane,
  Camera,
  KeyRound,
  ScrollText,
  Plus,
  Send,
} from "lucide-react";

type WorldId = "creator" | "explorer" | "reader" | "everyday";

type TravelPin = {
  id: string;
  label: string;
  lat: number;
  lng: number;
  regionId: string;
};

type LibraryStory = {
  title: string;
  subtitle: string;
  category: string;
  content: string;
  note: string;
};

type LibraryShelf = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  colour: string;
  stories: LibraryStory[];
};

type BookSuggestion = {
  title: string;
  author: string;
  name: string;
  reason: string;
};

const Globe = dynamic(() => import("react-globe.gl"), {
  ssr: false,
  loading: () => (
    <div className="globe-loading">
      <Globe2 size={38} />
      <span>Getting the world ready...</span>
    </div>
  ),
});

const assetPath = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;

const portals: {
  id: WorldId;
  number: string;
  title: string;
  description: string;
  link: string;
  image: string;
  icon: typeof Compass;
}[] = [
  {
    id: "creator",
    number: "01",
    title: "The Creator",
    description: "Software, problem-solving and things I love building.",
    link: "Explore my work",
    image: assetPath("/images/creator.jpg"),
    icon: Code2,
  },
  {
    id: "explorer",
    number: "02",
    title: "The Explorer",
    description: "Mountains, road trips and collecting little adventures.",
    link: "A little wander",
    image: assetPath("/images/explorer.jpg"),
    icon: Compass,
  },
  {
    id: "reader",
    number: "03",
    title: "The Reader",
    description: "Stories, books and ideas that stay with me.",
    link: "Enter the library",
    image: assetPath("/images/reader.jpg"),
    icon: BookOpen,
  },
  {
    id: "everyday",
    number: "04",
    title: "Everyday Me",
    description: "Fitness, good food, music and everything in between.",
    link: "The little joys",
    image: assetPath("/images/everyday.jpg"),
    icon: Heart,
  },
];

const projects = [
  {
    number: "01",
    title: "Client De-marketing Platform",
    category: "Enterprise workflow automation",
    description:
      "Built backend capabilities for a platform that helps business teams coordinate complex client exit workflows across accounts, records and operational steps.",
    tags: ["Java 17", "Spring Boot", "Oracle", "React"],
  },
  {
    number: "02",
    title: "Event-driven Referral System",
    category: "Event-driven architecture",
    description:
      "Developed referral-processing services integrating Salesforce Platform Events with Kafka, with reliable processing, retry handling and batch workflows.",
    tags: ["Apache Kafka", "Spring Batch", "MySQL"],
  },
  {
    number: "03",
    title: "Data Synchronisation Platform",
    category: "Data engineering & reliability",
    description:
      "Built a data synchronisation utility with operational dashboards, large-file handling and retry mechanisms to make data movement more reliable.",
    tags: ["Java", "MongoDB", "AWS ECS"],
  },
  {
    number: "04",
    title: "AI-powered Knowledge Assistant",
    category: "Applied AI",
    description:
      "Explored agentic RAG and natural-language querying to make structured and unstructured information easier to retrieve and work with.",
    tags: ["Gemini", "LangChain", "RAG", "NLP-to-SQL"],
  },
];

const travelPins: TravelPin[] = [
  { id: "himachal", label: "Himachal Pradesh", lat: 31.8, lng: 77.2, regionId: "mountains" },
  { id: "uttarakhand", label: "Uttarakhand", lat: 30.5, lng: 79.2, regionId: "mountains" },
  { id: "sikkim", label: "Sikkim", lat: 27.5, lng: 88.5, regionId: "mountains" },
  { id: "darjeeling", label: "Darjeeling", lat: 27.0, lng: 88.3, regionId: "mountains" },
  { id: "maharashtra", label: "Maharashtra", lat: 19.5, lng: 75.5, regionId: "home" },
  { id: "goa", label: "Goa", lat: 15.3, lng: 74.0, regionId: "coast" },
  { id: "kerala", label: "Kerala", lat: 10.3, lng: 76.3, regionId: "coast" },
  { id: "karnataka", label: "Karnataka", lat: 13.3, lng: 75.0, regionId: "coast" },
  { id: "singapore", label: "Singapore", lat: 1.35, lng: 103.82, regionId: "singapore" },
  { id: "hanoi", label: "Hanoi", lat: 21.03, lng: 105.85, regionId: "vietnam" },
  { id: "da-nang", label: "Da Nang", lat: 16.05, lng: 108.2, regionId: "vietnam" },
  { id: "ho-chi-minh", label: "Ho Chi Minh City", lat: 10.82, lng: 106.63, regionId: "vietnam" },
];

const travelRegions = [
  {
    id: "mountains",
    eyebrow: "INDIA · THE HIMALAYAS",
    title: "The mountains have my heart.",
    subtitle: "A little higher, a little quieter.",
    description:
      "Backpacking through Himachal, trekking in Uttarakhand, and finding my way through Sikkim and Darjeeling. Mountain villages, winding roads, long walks and views that make you forget to check your phone.",
    funFact:
      "The Valley of Flowers in Uttarakhand is part of a UNESCO World Heritage Site, known for its seasonal alpine flowers and extraordinary Himalayan landscape.",
    note: "Somewhere between a mountain trail and a cup of chai, I feel most like myself.",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Himalayan mountains and a beautiful mountain valley",
    places: ["Himachal Pradesh", "Valley of Flowers", "Hemkund Sahib", "Mana Village", "Sikkim", "Darjeeling"],
    stamp: "THE MOUNTAIN CHASER",
  },
  {
    id: "coast",
    eyebrow: "INDIA · THE COAST",
    title: "Following the coastline.",
    subtitle: "Salt in the air, nowhere to rush.",
    description:
      "From Kerala's green landscapes and cliffside beaches to Karnataka's coast and Goa's familiar charm. A chapter of beach days, coastal roads, sunsets and slower mornings.",
    funFact:
      "Kerala's backwaters form an extensive network of interconnected canals, rivers, lakes and lagoons running alongside the Arabian Sea.",
    note: "A sunset, a sea breeze and absolutely no urgent plans. That's the mood.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Lush Kerala backwaters and tropical greenery",
    places: ["Munnar", "Kochi", "Varkala", "Alleppey", "Mulki", "Udupi", "Goa"],
    stamp: "THE COASTAL SOUL",
  },
  {
    id: "home",
    eyebrow: "INDIA · MAHARASHTRA",
    title: "My own little backyard.",
    subtitle: "Always another trail to discover.",
    description:
      "Maharashtra deserves a chapter of its own. Treks, forts, Sahyadri landscapes, road trips and spontaneous weekend escapes. There is always another corner waiting to be explored.",
    funFact:
      "The Sahyadri range is part of the Western Ghats, a UNESCO-listed biodiversity hotspot with remarkable plant and animal life.",
    note: "Proof that you don't always need a flight to find an adventure.",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Green mountain landscape and forest",
    places: ["Sahyadri trails", "Hill forts", "Weekend treks", "Road trips"],
    stamp: "THE WEEKEND WANDERER",
  },
  {
    id: "singapore",
    eyebrow: "SINGAPORE · INTERNATIONAL CHAPTER",
    title: "A little city adventure.",
    subtitle: "A different kind of wander.",
    description:
      "One international chapter, full of new streets, city lights, architecture and the fun of experiencing somewhere completely different.",
    funFact:
      "Singapore is often called a City in a Garden, with extensive green spaces woven into its urban landscape.",
    note: "A reminder that sometimes the best way to see the world is to step outside your usual one.",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Singapore skyline and Marina Bay",
    places: ["Singapore"],
    stamp: "CITY LIGHTS",
  },
  {
    id: "vietnam",
    eyebrow: "VIETNAM · INTERNATIONAL CHAPTER",
    title: "Three stops, one adventure.",
    subtitle: "A little Vietnamese daydream.",
    description:
      "Ho Chi Minh City, Da Nang and Hanoi. Three different moods, one country and a lovely reminder of how much there is to discover beyond familiar borders.",
    funFact:
      "Vietnam stretches over 1,600 kilometres from north to south, giving it a wonderfully varied mix of landscapes, climates and regional food traditions.",
    note: "New streets, new flavours, and stories that make their way into the travel journal.",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Vietnamese riverside town and colourful buildings",
    places: ["Ho Chi Minh City", "Da Nang", "Hanoi"],
    stamp: "THE VIETNAM CHAPTER",
  },
];

const bucketList = [
  {
    name: "Ladakh",
    country: "India",
    description: "High-altitude roads and surreal landscapes.",
    image:
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Kashmir",
    country: "India",
    description: "Alpine lakes, meadows and mountain mornings.",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Japan",
    country: "Japan",
    description: "A mix of culture, food and little discoveries.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Bali",
    country: "Indonesia",
    description: "Green landscapes and island life.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=85",
  },
];

const libraryShelves: LibraryShelf[] = [
  {
    id: "what-ifs",
    number: "01",
    title: "The What Ifs",
    subtitle: "Worlds that could have been",
    description:
      "For the curious minds who have wondered what might happen if just one little thing were different.",
    colour: "orange",
    stories: [
      {
        title: "The Other Version",
        subtitle: "A story about a different kind of life",
        category: "A LITTLE ALTERNATE REALITY",
        content:
          "Somewhere, there is a version of you who took the other road. Maybe she lives in a little house near the sea. Maybe she became an artist. Maybe she still orders the same coffee, but knows a completely different set of people. It is strange to think that one small decision can open an entire universe.",
        note: "Perhaps every choice is also a tiny goodbye to another possibility.",
      },
      {
        title: "The Door at Platform Nine",
        subtitle: "A train that only arrives once",
        category: "A FICTIONAL FRAGMENT",
        content:
          "The station had twelve platforms. Everyone knew that. But on rainy evenings, when the clock forgot to move and the announcements dissolved into static, a thirteenth platform appeared. Its train had no destination written on the board. Only a question: where would you go if you could begin again?",
        note: "Some journeys begin with a question, not a ticket.",
      },
    ],
  },
  {
    id: "almosts",
    number: "02",
    title: "The Almosts",
    subtitle: "Things that nearly happened",
    description:
      "A shelf for missed chances, unfinished conversations and the beautiful messiness of almost.",
    colour: "green",
    stories: [
      {
        title: "Almost, But Not Quite",
        subtitle: "A small thought on timing",
        category: "A THOUGHT TO KEEP",
        content:
          "There are people we almost meet, places we almost visit and versions of our lives that almost become real. We tend to call them missed opportunities. But perhaps some things are only meant to brush past us, leaving a little curiosity behind before the story carries on.",
        note: "Not every unfinished story is a sad one.",
      },
      {
        title: "The Unsent Letter",
        subtitle: "Words waiting somewhere",
        category: "A LETTER NEVER POSTED",
        content:
          "Dear you, I don't know if this would have changed anything. Maybe it would have made things clearer. Maybe it would have made them messier. I suppose that is why the letter stayed folded in the drawer. Some words need to be written, even if they never need to be delivered.",
        note: "A little reminder that closure can be something we give ourselves.",
      },
    ],
  },
  {
    id: "rabbit-holes",
    number: "03",
    title: "The Rabbit Holes",
    subtitle: "Curiosity lives here",
    description:
      "Odd little facts, fascinating ideas and the sort of discoveries that make one question turn into twenty.",
    colour: "yellow",
    stories: [
      {
        title: "The Library of Babel",
        subtitle: "Could every possible book exist?",
        category: "A CURIOUS IDEA",
        content:
          "Imagine a library containing every possible combination of letters. Every book ever written, every book yet to be written, every beautiful sentence and every meaningless jumble. This is the premise of Jorge Luis Borges' Library of Babel: an infinite-seeming universe of books where finding meaning becomes its own adventure.",
        note: "A reminder that information and understanding are not quite the same thing.",
      },
      {
        title: "The Map Is Not the Place",
        subtitle: "A thought about how we see the world",
        category: "A LITTLE PHILOSOPHY",
        content:
          "A map can tell you where a road bends, where a river flows and how far away a mountain stands. But it cannot tell you how the air smells after rain, how a place makes you feel or what you might discover when you take the wrong turn. Sometimes the most interesting parts of a journey are the ones no map can show.",
        note: "Useful maps. Even better detours.",
      },
    ],
  },
  {
    id: "unsaid",
    number: "04",
    title: "The Unsaid",
    subtitle: "Words between the lines",
    description:
      "For the feelings that are difficult to name and the sentences that somehow say more than they should.",
    colour: "rose",
    stories: [
      {
        title: "A Language of Little Things",
        subtitle: "Not everything needs a sentence",
        category: "A QUIET OBSERVATION",
        content:
          "Sometimes affection looks like remembering how someone takes their tea. Sometimes it is sending a photograph because it reminded you of them. Sometimes it is sitting in comfortable silence, with no pressure to fill the room. Perhaps the smallest gestures are a language of their own.",
        note: "Pay attention to the little things. They are rarely little.",
      },
      {
        title: "If Feelings Had Weather",
        subtitle: "A forecast for the heart",
        category: "A FICTIONAL WEATHER REPORT",
        content:
          "Today's forecast: a little sunshine with a chance of overthinking after sunset. Expect unexpected nostalgia around familiar songs. There may be brief showers of courage, followed by long stretches of calm. Tomorrow remains uncertain, but the skies are open.",
        note: "A forecast is not a promise. There is room for surprise.",
      },
    ],
  },
  {
    id: "forgotten",
    number: "05",
    title: "The Forgotten Shelf",
    subtitle: "Small things worth finding",
    description:
      "A collection of overlooked details, forgotten wonders and things that deserve a second look.",
    colour: "brown",
    stories: [
      {
        title: "The Things We Walk Past",
        subtitle: "A collection of ordinary wonders",
        category: "A SMALL INVENTORY",
        content:
          "The shape of a leaf caught in a puddle. A handwritten sign outside a tiny shop. The last warm patch of sunlight on the floor. A stranger laughing on the phone. The world is constantly leaving little gifts around us. Most of them do not ask to be noticed.",
        note: "Look twice. There is usually more there.",
      },
      {
        title: "A Pocket Full of Time",
        subtitle: "An imaginary object",
        category: "FROM THE CURIOSITY CABINET",
        content:
          "It is a small brass pocket watch, but it does not tell the time. Instead, it holds tiny moments: the first day somewhere new, the last page of a wonderful book, a long conversation that made the evening disappear. Open it whenever the present feels too ordinary.",
        note: "Some moments are worth carrying with you.",
      },
    ],
  },
];

const keptQuotes = [
  {
    quote:
      "For what do we live, but to make sport for our neighbours, and laugh at them in our turn?",
    author: "Jane Austen",
    book: "Pride and Prejudice",
  },
  {
    quote:
      "Some people could look at a mud puddle and see an ocean with ships.",
    author: "Zora Neale Hurston",
    book: "Their Eyes Were Watching God",
  },
  {
    quote:
      "Which of us is happy in this world? Which of us has his desire? or, having it, is satisfied?",
    author: "William Makepeace Thackeray",
    book: "Vanity Fair",
  },
  {
    quote:
      "The only way out of the labyrinth of suffering is to forgive.",
    author: "John Green",
    book: "Looking for Alaska",
  },
  {
    quote:
      "And so we beat on, boats against the current, borne back ceaselessly into the past.",
    author: "F. Scott Fitzgerald",
    book: "The Great Gatsby",
  },
  {
    quote:
      "He told us we should always pray to God—talk to Him and all—wherever we were.",
    author: "J.D. Salinger",
    book: "The Catcher in the Rye",
  },
  {
    quote:
      "The truth. It is a beautiful and terrible thing, and should therefore be treated with great caution.",
    author: "J.K. Rowling",
    book: "Harry Potter and the Sorcerer's Stone",
  },
];

const nightstandBooks = [
  {
    title: "Anxious People",
    author: "Fredrik Backman",
    image:
      "https://covers.openlibrary.org/b/isbn/9781501160837-L.jpg",
    note: "A little chaos, a little kindness, and a lot of humanity.",
  },
  {
    title: "Marigold",
    author: "",
    image: "",
    note: "Currently on the reading list.",
  },
  {
    title: "A Man Called Ove",
    author: "Fredrik Backman",
    image:
      "https://covers.openlibrary.org/b/isbn/9781476738024-L.jpg",
    note: "A grumpy neighbour with a story worth knowing.",
  },
];

function WorldPostcards({ onOpen }: { onOpen: (world: WorldId) => void }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const portal = portals[index];
  const Icon = portal.icon;

  const move = (step: number) => {
    setDirection(step);
    setIndex((current) => (current + step + portals.length) % portals.length);
  };

  const jump = (target: number) => {
    if (target === index) return;
    setDirection(target > index ? 1 : -1);
    setIndex(target);
  };

  return (
    <div
      className="world-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Explore the four worlds"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="journal-feature-layout">
        <div className="postcard-stage" aria-live="polite" aria-atomic="true">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.article
              className={`world-postcard postcard-${portal.id}`}
              key={portal.id}
              custom={direction}
              variants={{
                enter: (dir: number) => ({ opacity: 0, x: reduceMotion ? 0 : dir * 28 }),
                visible: { opacity: 1, x: 0 },
                exit: (dir: number) => ({ opacity: 0, x: reduceMotion ? 0 : dir * -28 }),
              }}
              initial="enter"
              animate="visible"
              exit="exit"
              transition={{ duration: reduceMotion ? 0.01 : 0.22, ease: "easeOut" }}
              drag={reduceMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.1}
              onDragEnd={(_, info) => {
                if (info.offset.x > 55) move(-1);
                else if (info.offset.x < -55) move(1);
              }}
            >
              <div className="journal-photo">
                <img src={portal.image} alt="" draggable={false} />
                <span className="journal-photo-number">JOURNAL · {portal.number} / 04</span>
              </div>
              <div className="postcard-message">
                <span className="journal-stamp" aria-hidden="true"><Icon size={24} /></span>
                <p className="eyebrow">A POSTCARD FROM MY WORLD</p>
                <h3>{portal.title}</h3>
                <p className="postcard-description">{portal.description}</p>
                <button type="button" className="postcard-open" onClick={() => onOpen(portal.id)}>
                  {portal.link} <ArrowUpRight size={17} />
                </button>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
        <div className="journal-feature-index" aria-label="Choose a world">
          <p className="eyebrow">IN THIS JOURNAL</p>
          {portals.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={`journal-index-item ${i === index ? "is-active" : ""}`}
              onClick={() => jump(i)}
              aria-current={i === index ? "true" : undefined}
            >
              <img src={item.image} alt="" />
              <span><small>{item.number} / 04</small>{item.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="postcard-controls">
        <button type="button" className="postcard-arrow" onClick={() => move(-1)} aria-label="Previous postcard"><ArrowLeft size={19} /></button>
        <div className="postcard-dots" aria-label="Choose a postcard">
          {portals.map((item, i) => (
            <button key={item.id} type="button" className={i === index ? "active" : ""} onClick={() => jump(i)} aria-label={`Show ${item.title}`} aria-current={i === index ? "true" : undefined} />
          ))}
        </div>
        <button type="button" className="postcard-arrow" onClick={() => move(1)} aria-label="Next postcard"><ArrowRight size={19} /></button>
      </div>
    </div>
  );
}

function PageNavigation({
  current,
  onNavigate,
}: {
  current: "home" | WorldId;
  onNavigate: (world: WorldId | null) => void;
}) {
  const pages: { id: "home" | WorldId; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "creator", label: "The Creator" },
    { id: "explorer", label: "The Explorer" },
    { id: "reader", label: "The Reader" },
    { id: "everyday", label: "Everyday Me" },
  ];
  const currentIndex = pages.findIndex((page) => page.id === current);
  const previous = pages[(currentIndex - 1 + pages.length) % pages.length];
  const next = pages[(currentIndex + 1) % pages.length];
  const navigate = (id: "home" | WorldId) => onNavigate(id === "home" ? null : id);

  return (
    <nav className="page-navigation" aria-label="Navigate between pages">
      <button type="button" onClick={() => navigate(previous.id)}>
        <ArrowLeft size={17} />
        <span><small>PREVIOUS PAGE</small>{previous.label}</span>
      </button>
      <span className="page-navigation-current">{pages[currentIndex].label}</span>
      <button type="button" className="page-navigation-next" onClick={() => navigate(next.id)}>
        <span><small>NEXT PAGE</small>{next.label}</span>
        <ArrowRight size={17} />
      </button>
    </nav>
  );
}

function CreatorPage({ onBack, onNavigate }: { onBack: () => void; onNavigate: (world: WorldId | null) => void }) {
  return (
    <motion.main
      className="creator-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
      transition={{ duration: 0.4 }}
    >
      <div className="detail-topline">
        <button className="back-link" onClick={onBack}>
          <ArrowLeft size={17} /> Back to my world
        </button>
        <span className="eyebrow">01 / THE CREATOR</span>
      </div>

      <section className="creator-intro">
        <div className="creator-intro-copy">
          <p className="eyebrow">HELLO, I'M HEMANGI</p>
          <h1>
            Turning complex business problems into{" "}
            <span>elegant engineering solutions.</span>
          </h1>
          <p className="intro-description">
            I'm a Senior Java Backend Developer with 4+ years of experience
            building enterprise applications, scalable backend systems and
            intelligent solutions. I enjoy making complicated things work
            simply, reliably and at scale.
          </p>
          <a className="text-link" href="mailto:desalehemangi@gmail.com">
            Let's talk tech <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="creator-photo-wrap">
          <img src={assetPath("/images/creator.jpg")} alt="A creative workspace" />
          <span className="photo-note">Building things, one idea at a time ✳</span>
        </div>
      </section>

      <section className="creator-section journey-section">
        <div className="section-heading">
          <span className="section-number">01</span>
          <div>
            <p className="eyebrow">THE PROFESSIONAL CHAPTER</p>
            <h2>A little career timeline</h2>
          </div>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div className="timeline-date">JUL 2022 — PRESENT</div>
            <div className="timeline-content">
              <h3>Software Engineer</h3>
              <p className="timeline-company">Citi · Pune, India</p>
              <p>
                Building enterprise backend applications, scalable microservices,
                event-driven systems and AI-powered solutions. Taking technical
                ownership and collaborating across business and engineering teams.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot" />
            <div className="timeline-date">JUN 2021 — AUG 2021</div>
            <div className="timeline-content">
              <h3>Software Engineer Intern</h3>
              <p className="timeline-company">Citi</p>
              <p>
                Contributed to monolith-to-microservices migration and worked on
                a Visual Studio service and add-ins, including performance
                improvements through caching.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot" />
            <div className="timeline-date">2018 — 2022</div>
            <div className="timeline-content">
              <h3>B.Tech · Computer Science</h3>
              <p className="timeline-company">
                Cummins College of Engineering, Pune
              </p>
              <p>
                Four years of learning, experimenting and building a foundation
                in computer science. CGPA: 9.10 / 10.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="creator-section toolkit-section">
        <div className="section-heading">
          <span className="section-number">02</span>
          <div>
            <p className="eyebrow">MY WAY OF THINKING</p>
            <h2>How I like to build</h2>
            <p className="section-subtitle">
              It's not just about making things work. It's about making them work well.
            </p>
          </div>
        </div>

        <div className="approach-grid">
          <article className="approach-card approach-orange">
            <span className="approach-symbol">01 /</span>
            <h3>Think in systems.</h3>
            <p>
              I enjoy breaking complex problems down and designing backend
              systems that are scalable, reliable and built to last.
            </p>
          </article>
          <article className="approach-card approach-green">
            <span className="approach-symbol">02 /</span>
            <h3>Make things efficient.</h3>
            <p>
              From database optimisation to workflow automation, I like finding
              smarter ways to solve everyday engineering challenges.
            </p>
          </article>
          <article className="approach-card approach-yellow">
            <span className="approach-symbol">03 /</span>
            <h3>Stay curious.</h3>
            <p>
              Exploring AI, experimenting with new ideas and continuously
              learning keep me excited about what technology can do.
            </p>
          </article>
        </div>
      </section>

      <section className="creator-section projects-section">
        <div className="section-heading">
          <span className="section-number">03</span>
          <div>
            <p className="eyebrow">A FEW THINGS I'VE WORKED ON</p>
            <h2>From ideas to applications</h2>
            <p className="section-subtitle">
              A snapshot of the problems I've enjoyed solving.
            </p>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <ArrowUpRight size={19} />
              </div>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="skill-tags">
                {project.tags.map((tag) => (
                  <span className="skill-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="privacy-note">
          Project descriptions are intentionally high-level and omit
          confidential business and implementation details.
        </p>
      </section>

      <section className="creator-section recognition-section">
        <div className="section-heading">
          <span className="section-number">04</span>
          <div>
            <p className="eyebrow">LITTLE WINS ALONG THE WAY</p>
            <h2>Things I'm proud of</h2>
          </div>
        </div>

        <div className="recognition-grid">
          <div className="recognition-card">
            <Trophy size={22} />
            <h3>Recognition at Citi</h3>
            <p>Six team and individual awards across Platinum, Gold, Silver and Bronze categories.</p>
          </div>
          <div className="recognition-card">
            <Sparkles size={22} />
            <h3>Certified Devin Coach</h3>
            <p>Recognised for AI-assisted development adoption, coaching and knowledge-sharing sessions.</p>
          </div>
          <div className="recognition-card">
            <BookOpen size={22} />
            <h3>Conference publication</h3>
            <p>Co-authored “Enhancing Cloud for Big Data and Predictive Analysis.”</p>
          </div>
        </div>
      </section>

      <section className="creator-contact">
        <p className="eyebrow">HAVE SOMETHING INTERESTING IN MIND?</p>
        <h2>I'd love to hear about it.</h2>
        <a href="mailto:desalehemangi@gmail.com" className="contact-button">
          Get in touch <ArrowUpRight size={17} />
        </a>
      </section>
      <PageNavigation current="creator" onNavigate={onNavigate} />
    </motion.main>
  );
}

function ExplorerPage({ onBack, onNavigate }: { onBack: () => void; onNavigate: (world: WorldId | null) => void }) {
  const [selectedRegion, setSelectedRegion] = useState("mountains");
  const [globeWidth, setGlobeWidth] = useState(700);
  const globeRef = useRef<any>(null);

  useEffect(() => {
    const updateWidth = () => {
      setGlobeWidth(Math.min(window.innerWidth - 50, 760));
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const activeRegion =
    travelRegions.find((region) => region.id === selectedRegion) ??
    travelRegions[0];

  const handlePinClick = (pin: TravelPin) => {
    setSelectedRegion(pin.regionId);
  };

  const handleGlobeReady = () => {
    const controls = globeRef.current?.controls();

    if (controls) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.55;
      controls.update();
    }
  };

  return (
    <motion.main
      className="explorer-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
      transition={{ duration: 0.4 }}
    >
      <div className="detail-topline">
        <button className="back-link" onClick={onBack}>
          <ArrowLeft size={17} /> Back to my world
        </button>
        <span className="eyebrow">02 / THE EXPLORER</span>
      </div>

      <section className="explorer-hero">
        <div className="explorer-hero-copy">
          <p className="eyebrow">A PASSPORT FULL OF LITTLE STORIES</p>
          <h1>
            The world is a little too interesting to{" "}
            <span>stay in one place.</span>
          </h1>
          <p>
            From mountain trails and coastal escapes to a few adventures
            beyond India. Here's a little map of places that have made
            their way into my story.
          </p>
          <div className="travel-stats">
            <div><strong>3</strong><span>Countries</span></div>
            <div><strong>12</strong><span>Map markers</span></div>
            <div><strong>∞</strong><span>Stories</span></div>
          </div>
        </div>
        <span className="explorer-handnote">always take the scenic route ↗</span>
      </section>

      <section className="globe-section">
        <div className="globe-heading">
          <div>
            <p className="eyebrow">A LITTLE BIT OF EVERYWHERE</p>
            <h2>My world, so far.</h2>
          </div>
          <span className="globe-instruction">
            <span className="live-dot" /> Drag to spin · Tap a pin to wander
          </span>
        </div>

        <div className="globe-stage">
          <div className="globe-decoration globe-decoration-one">✳</div>
          <div className="globe-decoration globe-decoration-two">✧</div>

          <Globe
            ref={globeRef}
            width={globeWidth}
            height={520}
            backgroundColor="rgba(0,0,0,0)"
            globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
            bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png"
            showAtmosphere
            atmosphereColor="#d8a47d"
            atmosphereAltitude={0.18}
            pointsData={travelPins}
            pointLat="lat"
            pointLng="lng"
            pointColor={() => "#e76b42"}
            pointAltitude={0.035}
            pointRadius={0.55}
            pointLabel="label"
            onPointClick={(point: object) =>
              handlePinClick(point as TravelPin)
            }
            pointsMerge={false}
            enablePointerInteraction
            animateIn
            onGlobeReady={handleGlobeReady}
          />

          <div className="globe-caption">
            <MapPin size={14} />
            <span>12 little reminders of places I've been</span>
          </div>
        </div>
      </section>

      <section className="travel-journal-section">
        <div className="section-heading">
          <span className="section-number">01</span>
          <div>
            <p className="eyebrow">PICK A PIN, OPEN A STORY</p>
            <h2>Chapters from the road.</h2>
            <p className="section-subtitle">
              A few regions, a lot of memories and plenty of reasons to go back.
            </p>
          </div>
        </div>

        <div className="travel-region-tabs">
          {travelRegions.map((region, index) => (
            <button
              key={region.id}
              className={`travel-region-tab ${
                selectedRegion === region.id ? "active" : ""
              }`}
              onClick={() => setSelectedRegion(region.id)}
            >
              <span>0{index + 1}</span>
              {region.id === "mountains"
                ? "Mountains"
                : region.id === "coast"
                  ? "The coast"
                  : region.id === "home"
                    ? "Maharashtra"
                    : region.id === "singapore"
                      ? "Singapore"
                      : "Vietnam"}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            className="travel-postcard"
            key={activeRegion.id}
            initial={{ opacity: 0, y: 15, rotate: -0.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="postcard-photo">
              <img src={activeRegion.image} alt={activeRegion.imageAlt} />
              <span className="postcard-stamp">
                <Plane size={15} /> {activeRegion.stamp}
              </span>
              <span className="postcard-photo-caption">wish you were here ♡</span>
            </div>

            <div className="postcard-copy">
              <p className="eyebrow">{activeRegion.eyebrow}</p>
              <h2>{activeRegion.title}</h2>
              <h3>{activeRegion.subtitle}</h3>
              <p className="postcard-description">{activeRegion.description}</p>

              <div className="postcard-places">
                {activeRegion.places.map((place) => (
                  <span key={place}>{place}</span>
                ))}
              </div>

              <div className="fun-fact">
                <div className="fun-fact-title">
                  <Sparkles size={16} /> A little something I learned
                </div>
                <p>{activeRegion.funFact}</p>
              </div>

              <p className="postcard-handnote">{activeRegion.note}</p>
            </div>
          </motion.article>
        </AnimatePresence>
      </section>

      <section className="bucket-list-section">
        <div className="section-heading">
          <span className="section-number">02</span>
          <div>
            <p className="eyebrow">THE LIST IS NEVER REALLY FINISHED</p>
            <h2>Places still calling my name.</h2>
            <p className="section-subtitle">
              A few dream destinations for future versions of me.
            </p>
          </div>
        </div>

        <div className="bucket-list-grid">
          {bucketList.map((place, index) => (
            <article className="bucket-card" key={place.name}>
              <div className="bucket-image">
                <img src={place.image} alt={place.name} />
                <span>0{index + 1}</span>
                <div className="bucket-heart">♡</div>
              </div>
              <div className="bucket-copy">
                <p>{place.country} · SOMEDAY</p>
                <h3>{place.name}</h3>
                <span>{place.description}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="bucket-note">
          <span>✳</span>
          <p>Not all who wander are lost. Some are just planning their next trip.</p>
        </div>
      </section>

      <section className="explorer-outro">
        <Camera size={22} />
        <p className="eyebrow">THE BEST SOUVENIRS ARE THE STORIES</p>
        <h2>Here's to the places I haven't been to yet.</h2>
        <p>And to all the unexpected turns along the way.</p>
        <span>Next stop, somewhere new... ↗</span>
      </section>
      <PageNavigation current="explorer" onNavigate={onNavigate} />
    </motion.main>
  );
}

function ReaderPage({ onBack, onNavigate }: { onBack: () => void; onNavigate: (world: WorldId | null) => void }) {
  const reduceMotion = useReducedMotion();
  const [activeShelf, setActiveShelf] = useState<LibraryShelf | null>(null);
  const [activeStory, setActiveStory] = useState<LibraryStory | null>(null);
  const [suggestions, setSuggestions] = useState<BookSuggestion[]>([]);
  const [bookTitle, setBookTitle] = useState("");
  const [bookAuthor, setBookAuthor] = useState("");
  const [suggestedBy, setSuggestedBy] = useState("");
  const [suggestionReason, setSuggestionReason] = useState("");
  const [suggestionMessage, setSuggestionMessage] = useState("");

  const closeStory = () => setActiveStory(null);

  const openShelf = (shelf: LibraryShelf) => {
    setActiveShelf(shelf);
    setActiveStory(null);
  };

  const closeShelf = () => {
    setActiveShelf(null);
    setActiveStory(null);
  };

  const submitSuggestion = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!bookTitle.trim()) {
      setSuggestionMessage("Tell me the title first!");
      return;
    }

    const newSuggestion: BookSuggestion = {
      title: bookTitle.trim(),
      author: bookAuthor.trim(),
      name: suggestedBy.trim(),
      reason: suggestionReason.trim(),
    };

    setSuggestions((current) => [newSuggestion, ...current]);
    setBookTitle("");
    setBookAuthor("");
    setSuggestedBy("");
    setSuggestionReason("");
    setSuggestionMessage("Your book has found a place on my list. Thank you! ♡");
  };

  return (
    <motion.main
      className="reader-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
      transition={{ duration: 0.4 }}
    >
      <div className="detail-topline">
        <button className="back-link" onClick={onBack}>
          <ArrowLeft size={17} /> Back to my world
        </button>
        <span className="eyebrow">03 / THE READER</span>
      </div>

      <section className="library-hero">
        <div className="library-hero-copy">
          <div className="library-kicker">
            <Sparkles size={14} />
            <span>A PLACE FOR THE CURIOUS</span>
          </div>
          <h1>
            Somewhere, <em>between</em>
            <br />
            the lines...
          </h1>
          <p>
            Not all doors lead somewhere. Some lead to somewhere else entirely.
            Step inside, wander a little, and see what you find.
          </p>
          <button
            className="library-enter-button"
            onClick={() =>
              document.getElementById("library-room")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Enter the library <ArrowDown size={16} />
          </button>
        </div>

        <div className="library-entrance-art" aria-label="An illustration of a secret library entrance">
          <div className="library-arch-outer">
            <div className="library-arch-inner">
              <div className="library-door">
                <div className="library-door-panel door-panel-top" />
                <div className="library-door-panel door-panel-bottom" />
                <div className="library-door-knob" />
                <div className="door-light" />
              </div>
              <div className="library-door-glow" />
            </div>
          </div>
          <span className="entrance-star entrance-star-one">✳</span>
          <span className="entrance-star entrance-star-two">✧</span>
          <span className="entrance-note">the door is never locked ↗</span>
          <div className="entrance-floor" />
        </div>
      </section>

      <section className="library-room" id="library-room">
        <div className="library-room-heading">
          <div>
            <p className="eyebrow">THE LIBRARY IS OPEN</p>
            <h2>Take a look around.</h2>
            <p>
              Every shelf holds a different little world. Pick one that catches
              your eye.
            </p>
          </div>
          <div className="library-room-note">
            <KeyRound size={17} />
            <span>Some things are better discovered than explained.</span>
          </div>
        </div>

        <div className="library-interior">
          <div className="library-wall-art">
            <span className="wall-art-sparkle">✳</span>
            <span className="wall-art-title">THE</span>
            <span className="wall-art-main">Curiosity</span>
            <span className="wall-art-bottom">LIBRARY · EST. WHO KNOWS?</span>
          </div>

          <div className="library-bookshelf">
            <div className="shelf-top-trim" />
            {libraryShelves.map((shelf, index) => (
              <motion.button
                key={shelf.id}
                className={`library-shelf-card shelf-${shelf.colour}`}
                onClick={() => openShelf(shelf)}
                whileHover={reduceMotion ? undefined : { y: -5, rotate: index % 2 === 0 ? -1 : 1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              >
                <span className="shelf-card-number">{shelf.number}</span>
                <span className="shelf-book-stack" aria-hidden="true">
                  <span className="shelf-book book-one" />
                  <span className="shelf-book book-two" />
                  <span className="shelf-book book-three" />
                  <span className="shelf-book book-four" />
                  <span className="shelf-book book-five" />
                </span>
                <span className="shelf-card-title">{shelf.title}</span>
                <span className="shelf-card-subtitle">{shelf.subtitle}</span>
                <span className="shelf-card-open">
                  Explore shelf <ArrowUpRight size={14} />
                </span>
              </motion.button>
            ))}
            <div className="bookshelf-wood shelf-board-one" />
            <div className="bookshelf-wood shelf-board-two" />
            <div className="bookshelf-wood shelf-board-three" />
            <div className="bookshelf-wood shelf-board-four" />
          </div>

          <div className="library-little-details">
            <div className="library-plant">
              <span className="plant-leaf leaf-one" />
              <span className="plant-leaf leaf-two" />
              <span className="plant-leaf leaf-three" />
              <span className="plant-stem" />
              <span className="plant-pot" />
            </div>
            <div className="library-open-book">
              <BookOpen size={34} strokeWidth={1.2} />
              <span>stay curious</span>
            </div>
            <div className="library-candle">
              <span className="candle-flame" />
              <span className="candle-wax" />
            </div>
          </div>
        </div>

        <p className="library-room-caption">
          <span>✳</span> A little dust, a little wonder, and a lot of stories.
        </p>
      </section>

      <section className="reader-kept-section">
        <div className="reader-feature-heading">
          <div>
            <p className="eyebrow">LITTLE LINES THAT STAY</p>
            <h2>A few words I've kept.</h2>
            <p>Some sentences feel like they were waiting to find you.</p>
          </div>
          <span className="reader-handwritten">read slowly, stay awhile ↗</span>
        </div>

        <div className="quote-marquee" aria-label="Favourite book quotes">
          <div className="quote-marquee-track">
            {[...keptQuotes, ...keptQuotes].map((item, index) => (
              <article className="kept-quote-card" key={`${item.book}-${index}`}>
                <span className="quote-mark">“</span>
                <p className="kept-quote-text">{item.quote}</p>
                <div className="kept-quote-footer">
                  <span className="quote-author">{item.author}</span>
                  <span className="quote-book">{item.book}</span>
                </div>
                <span className="quote-card-flower">✳</span>
              </article>
            ))}
          </div>
        </div>
        <p className="quote-marquee-hint">
          <ArrowLeft size={13} /> A little collection of sentences worth keeping <ArrowRight size={13} />
        </p>
      </section>

      <section className="nightstand-section">
        <div className="reader-feature-heading">
          <div>
            <p className="eyebrow">CURRENTLY IN MY READING CORNER</p>
            <h2>On my nightstand.</h2>
            <p>A few stories keeping me company lately.</p>
          </div>
          <BookOpen size={28} strokeWidth={1.3} />
        </div>

        <div className="nightstand-grid">
          {nightstandBooks.map((book, index) => (
            <article className={`nightstand-card nightstand-card-${index + 1}`} key={book.title}>
              <div className="nightstand-cover-wrap">
                {book.image ? (
                  <img src={book.image} alt={`${book.title} book cover`} />
                ) : (
                  <div className="nightstand-placeholder">
                    <BookOpen size={35} />
                    <span>a story awaits</span>
                  </div>
                )}
                <span className="nightstand-number">0{index + 1}</span>
              </div>
              <div className="nightstand-copy">
                <span className="nightstand-label">ON THE NIGHTSTAND</span>
                <h3>{book.title}</h3>
                {book.author && <p className="nightstand-author">{book.author}</p>}
                <p className="nightstand-note">{book.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
{/* 
<section className="tbr-section">
        <div className="tbr-intro">
          <span className="tbr-icon"><Feather size={24} /></span>
          <p className="eyebrow">A LITTLE HELP FROM FELLOW READERS</p>
          <h2>Add to my TBR.</h2>
          <p>
            Read something wonderful lately? I'd love to hear about it.
            Leave a recommendation for the next time I'm looking for a new world
            to get lost in.
          </p>
          <span className="tbr-handnote">good books are meant to be shared ♡</span>
        </div>

        <form className="tbr-form" onSubmit={submitSuggestion}>
          <label htmlFor="tbr-title">The book title *</label>
          <input
            id="tbr-title"
            value={bookTitle}
            onChange={(event) => setBookTitle(event.target.value)}
            placeholder="What should I read next?"
            required
          />

          <label htmlFor="tbr-author">Author</label>
          <input
            id="tbr-author"
            value={bookAuthor}
            onChange={(event) => setBookAuthor(event.target.value)}
            placeholder="Who wrote it?"
          />

          <label htmlFor="tbr-name">Your name</label>
          <input
            id="tbr-name"
            value={suggestedBy}
            onChange={(event) => setSuggestedBy(event.target.value)}
            placeholder="Who is recommending this?"
          />

          <label htmlFor="tbr-reason">Why should I read it?</label>
          <textarea
            id="tbr-reason"
            value={suggestionReason}
            onChange={(event) => setSuggestionReason(event.target.value)}
            placeholder="Tell me a little about what makes it special..."
            rows={3}
          />

          <button className="tbr-submit" type="submit">
            Add to the list <Send size={16} />
          </button>
          {suggestionMessage && (
            <p className="tbr-message" role="status">{suggestionMessage}</p>
          )}
        </form>

        {suggestions.length > 0 && (
          <div className="visitor-suggestions">
            <p className="eyebrow">FRESH FROM THE READING COMMUNITY</p>
            <h3>Books you've put on my radar.</h3>
            <div className="suggestion-list">
              {suggestions.map((suggestion, index) => (
                <article className="suggestion-card" key={`${suggestion.title}-${index}`}>
                  <span className="suggestion-book-icon"><BookMarked size={19} /></span>
                  <div>
                    <h4>{suggestion.title}</h4>
                    {suggestion.author && <p className="suggestion-author">{suggestion.author}</p>}
                    {suggestion.reason && <p>{suggestion.reason}</p>}
                    {suggestion.name && <span className="suggestion-by">Recommended by {suggestion.name}</span>}
                  </div>
                </article>
              ))}
            </div>
            <p className="suggestion-session-note">
              These suggestions are shown for this visit and aren't saved after the page is refreshed.
            </p>
          </div>
        )}
      </section>
 */}
      
      <section className="library-outro">
        <ScrollText size={23} />
        <p className="eyebrow">BEFORE YOU GO</p>
        <h2>Leave a little room for wonder.</h2>
        <p>
          You never know what you might find on the next page.
        </p>
        <span>Until the next story... ✧</span>
      </section>

      <AnimatePresence>
        {activeShelf && (
          <motion.div
            className="library-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeShelf}
          >
            <motion.div
              className="library-shelf-modal"
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="library-modal-close"
                onClick={closeShelf}
                aria-label="Close shelf"
              >
                <X size={19} />
              </button>

              <p className="eyebrow">SHELF {activeShelf.number} · THE SECRET LIBRARY</p>
              <h2>{activeShelf.title}</h2>
              <p className="library-modal-description">
                {activeShelf.description}
              </p>

              <div className="library-story-list">
                {activeShelf.stories.map((story, index) => (
                  <button
                    key={story.title}
                    className="library-story-card"
                    onClick={() => setActiveStory(story)}
                  >
                    <span className="story-card-index">0{index + 1}</span>
                    <span className="story-card-copy">
                      <span className="story-card-category">{story.category}</span>
                      <strong>{story.title}</strong>
                      <span>{story.subtitle}</span>
                    </span>
                    <ArrowUpRight size={19} />
                  </button>
                ))}
              </div>

              <span className="library-modal-footnote">
                Choose a title. There's a little something inside.
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeStory && (
          <motion.div
            className="library-overlay story-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeStory}
          >
            <motion.article
              className="library-book-modal"
              initial={{ opacity: 0, y: 20, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="library-modal-close"
                onClick={closeStory}
                aria-label="Close story"
              >
                <X size={19} />
              </button>
              <div className="book-modal-top">
                <BookMarked size={22} />
                <span>{activeStory.category}</span>
              </div>
              <h2>{activeStory.title}</h2>
              <h3>{activeStory.subtitle}</h3>
              <div className="book-modal-divider">
                <span>✳</span>
              </div>
              <p className="book-modal-content">{activeStory.content}</p>
              <div className="book-modal-note">
                <Feather size={17} />
                <span>{activeStory.note}</span>
              </div>
              <button
                className="book-modal-back"
                onClick={() => setActiveStory(null)}
              >
                <ArrowLeft size={15} /> Back to the shelf
              </button>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
      <PageNavigation current="reader" onNavigate={onNavigate} />
    </motion.main>
  );
}


function OtherWorldPage({
  world,
  onBack,
  onNavigate,
}: {
  world: WorldId;
  onBack: () => void;
  onNavigate: (world: WorldId | null) => void;
}) {
  const content = {
    explorer: {
      eyebrow: "02 / THE EXPLORER",
      title: "Collecting places, not things.",
      description:
        "A little space for mountains, road trips, new places and the stories that come home with me.",
      note: "More adventures coming soon.",
      image: assetPath("/images/explorer.jpg"),
    },
    reader: {
      eyebrow: "03 / THE READER",
      title: "Just one more chapter.",
      description:
        "Books, fictional worlds, interesting ideas and the occasional thought that refuses to leave my head.",
      note: "My reading corner is still taking shape.",
      image: assetPath("/images/reader.jpg"),
    },
    everyday: {
      eyebrow: "04 / EVERYDAY ME",
      title: "Life happens outside the screen.",
      description:
        "The little joys: movement, music, good food, new experiences and everything that makes an ordinary day feel special.",
      note: "A little snapshot of life lately.",
      image: assetPath("/images/everyday.jpg"),
    },
    creator: {
      eyebrow: "",
      title: "",
      description: "",
      note: "",
      image: "",
    },
  }[world];

  const lifeUpdates = [
    {
      number: "01",
      label: "CURRENT SIDE QUEST",
      text: "Becoming a morning person. Progress is questionable.",
    },
    {
      number: "02",
      label: "ON REPEAT",
      text: "One song. Approximately 847 plays.",
    },
    {
      number: "03",
      label: "OPEN TABS IN MY BRAIN",
      text: "17. All important. None remembered.",
    },
    {
      number: "04",
      label: "WEEKEND MOOD",
      text: "Somewhere between a spontaneous road trip and doing absolutely nothing.",
    },
    {
      number: "05",
      label: "LATEST ACHIEVEMENT",
      text: "Survived leg day. Barely.",
    },
    {
      number: "06",
      label: "LIFE STATUS",
      text: "Figuring things out, collecting little stories.",
    },
  ];

  return (
    <motion.main
      className={`other-world-page ${world === "everyday" ? "everyday-page" : ""}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
    >
      <div className="detail-topline">
        <button className="back-link" onClick={onBack}>
          <ArrowLeft size={17} /> Back to my world
        </button>
        <span className="eyebrow">{content.eyebrow}</span>
      </div>

      <div className="other-world-content">
        <div>
          <p className="eyebrow">A LITTLE CORNER OF MY WORLD</p>
          <h1>{content.title}</h1>
          <p>{content.description}</p>
          <span className="coming-note">{content.note}</span>
        </div>

        <img src={content.image} alt="Everyday Me" />
      </div>

      
{world === "everyday" && (
  <section className="life-lately">
    <div className="life-lately-header">
      <span className="section-kicker">✳ A NOTE FROM MY LITTLE WORLD</span>
      <h2>A little life lately.</h2>
      <p>Nothing major. Just things happening.</p>
    </div>

    <div className="life-lately-grid">
      {lifeUpdates.map((update, index) => {
        const icons = ["✳", "♫", "☁", "☀", "♡", "✿"];

        return (
          <motion.article
            className={`life-note life-note-${index + 1}`}
            key={update.number}
            initial={{ opacity: 0, y: 20, rotate: 0 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: index % 2 === 0 ? -1 : 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
          >
            <span className="life-note-icon">{icons[index]}</span>

            <span className="life-note-number">
              {update.number} /
            </span>

            <span className="life-note-label">
              {update.label}
            </span>

            <p>{update.text}</p>

            <span className="life-note-sparkle">✧</span>
          </motion.article>
        );
      })}
    </div>

    <p className="life-lately-footer">
      A collection of little things. Nothing more, nothing less. ♡
    </p>
  </section>
)}
      <PageNavigation current={world} onNavigate={onNavigate} />
    </motion.main>
  );
}

export default function Home() {
  const [selectedWorld, setSelectedWorld] = useState<WorldId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const openWorld = (world: WorldId) => {
    setSelectedWorld(world);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setSelectedWorld(null);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openWorldOrHome = (world: WorldId | null) => {
    if (world) openWorld(world);
    else goHome();
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <button className="brand" onClick={goHome} aria-label="Go to homepage">
          <span className="brand-mark">h.</span>
          <span className="brand-name">Hemangi's world</span>
        </button>

        <nav className="desktop-nav">
          <button onClick={goHome}>Home</button>
          {portals.map((portal) => (
            <button key={portal.id} onClick={() => openWorld(portal.id)}>
              {portal.title}
            </button>
          ))}
        </nav>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <button onClick={goHome}>Home</button>
            {portals.map((portal) => (
              <button key={portal.id} onClick={() => openWorld(portal.id)}>
                {portal.title} <ArrowUpRight size={16} />
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {selectedWorld === "creator" ? (
          <CreatorPage key="creator" onBack={goHome} onNavigate={openWorldOrHome} />
        ) : selectedWorld === "explorer" ? (
          <ExplorerPage key="explorer" onBack={goHome} onNavigate={openWorldOrHome} />
        ) : selectedWorld === "reader" ? (
          <ReaderPage key="reader" onBack={goHome} onNavigate={openWorldOrHome} />
        ) : selectedWorld ? (
          <OtherWorldPage
            key={selectedWorld}
            world={selectedWorld}
            onBack={goHome}
            onNavigate={openWorldOrHome}
          />
        ) : (
          <motion.main
            key="home"
            className="homepage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <section className="hero-section">
              <div className="hero-copy">
                <p className="eyebrow hero-eyebrow">
                  A LITTLE CORNER OF THE INTERNET
                </p>
                <h1>
                  A little bit of code,
                  <br />
                  a little bit of <span>chaos,</span>
                  <br />
                  and a lot of curiosity.
                </h1>
                <p className="hero-description">
                  Software engineer, reader, traveller and professional
                  collector of little adventures. Welcome to my world.
                </p>
                <button
                  className="discover-link"
                  onClick={() =>
                    document.getElementById("my-worlds")?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                >
                  Come on in <ArrowDown size={17} />
                </button>
              </div>

              <div className="hero-collage" aria-label="A collage of my interests">
                <svg className="collage-trail" viewBox="0 0 480 430" fill="none" aria-hidden="true">
                  <path d="M20 155 C-4 220 24 281 83 304 S146 376 105 404" />
                  <path d="M294 21 C340 1 400 13 431 56" />
                </svg>
                <div className="collage-tape" />
                <figure className="polaroid polaroid-one">
                  <img src={assetPath("/images/creator.jpg")} alt="A coding workspace" />
                  <figcaption>the work corner</figcaption>
                </figure>
                <figure className="polaroid polaroid-two">
                  <img src={assetPath("/images/explorer.jpg")} alt="A mountain landscape" />
                  <figcaption>somewhere out there</figcaption>
                </figure>
                <figure className="polaroid polaroid-three">
                  <img src={assetPath("/images/reader.jpg")} alt="Books on a shelf" />
                  <figcaption>one more chapter</figcaption>
                </figure>
                <span className="collage-doodle doodle-sparkle">✳</span>
                <span className="collage-doodle doodle-heart">♡</span>
                <span className="collage-note">currently figuring it out ↗</span>
              </div>
            </section>

            <section className="worlds-section" id="my-worlds">
              <div className="worlds-heading">
                <div>
                  <p className="eyebrow">FOUR LITTLE WINDOWS</p>
                  <h2>Pick a side of my world.</h2>
                </div>
                <p>Different interests, same curious mind.</p>
              </div>

              <WorldPostcards onOpen={openWorld} />
            </section>

            <section className="currently-section">
              <div className="currently-heading">
                <Sparkles size={19} />
                <p className="eyebrow">A FEW THINGS ABOUT ME, RIGHT NOW</p>
              </div>
              <div className="currently-items">
                <span>Building with Java & AI</span>
                <span>Always reading something</span>
                <span>Planning the next escape</span>
                <span>Trying to stay curious</span>
              </div>
            </section>

          </motion.main>
        )}
      </AnimatePresence>
      <footer className="site-footer journal-footer">
        <div className="footer-signature">
          <span className="footer-brand">h.</span>
          <div>
            <p className="footer-title">Hemangi's world</p>
            <p>Made with curiosity, coffee and a little bit of code.</p>
          </div>
        </div>
        <div className="footer-links">
          <a href="mailto:desalehemangi@gmail.com">Email <ArrowUpRight size={14} /></a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top <ArrowUpRight size={14} />
          </button>
          <span>© {currentYear ? `${currentYear} ` : ""}Hemangi</span>
        </div>
      </footer>
    </div>
  );
}
