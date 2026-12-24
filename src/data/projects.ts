export type Project = {
  name: string;
  kind: string;
  color: string;
  image: string;
  w: number;
  h: number;
  about: string;
  short: string;
  role?: string;
  tools?: string;
  links: [string, string][];
  gallery?: [string, string, number, number][];
};

const figma = "https://www.figma.com/proto/";

export const projects: Project[] = [
  {
    name: "Threadbound", kind: "Web app", color: "#0a62c9", image: "threadbound", w: 800, h: 600,
    short: "Turns public X threads and TikTok slideshows into clean PDF ebooks.",
    about: "A web app that lays out publicly accessible X/Twitter threads, especially long story threads and AUs, as readable PDF ebooks. It also takes TikTok slideshow posts. Fetched files are temporary and deleted after download.",
    role: "I built it on my own.",
    tools: "HTML, CSS, JavaScript, Node.js, Express, Playwright",
    links: [["Open Threadbound", "https://threadbound.onrender.com/"]],
  },
  {
    name: "PULSO", kind: "Health screening app prototype", color: "#9d0d18", image: "pulso", w: 900, h: 675,
    short: "A Figma prototype for offline, bilingual heart and lung risk screening.",
    about: "An offline, bilingual mobile app offering free, AI-lite cardiopulmonary risk screening to underserved communities in Oriental Mindoro. In a customer survey of 60 respondents, 80% said they were interested in using it.",
    role: "Co-proponent, UI/UX designer and Chief Executive Officer. I designed the identity and screens, and made the pitch deck and documentation we presented at Philippine Startup Challenge X.",
    tools: "Figma",
    links: [["Try the prototype", `${figma}EM2RCnZCSQ6sTJjgJz5hzS/PULSO?node-id=161-1294`]],
  },
  {
    name: "SIT Website", kind: "Front-end website", color: "#c4005c", image: "sitwebsite", w: 900, h: 563,
    short: "My own build of a site for the School of IT. Not the official one.",
    about: "A website for the School of Information and Technology with responsive design and interactive elements. A personal version made for learning, not the official site.",
    role: "Front-end development only, with no back-end.",
    tools: "HTML, CSS, JavaScript",
    links: [["Visit the site", "https://httpyavi.github.io/sitweb-via/"]],
  },
  {
    name: "GotCHEW", kind: "Front-end store website", color: "#1d3fbf", image: "gotchew", w: 426, h: 240,
    short: "A pet supplies store front-end, built as a learning project.",
    about: "A pet supplies store front-end with a responsive interface and product data read from a JSON file. A project for learning, not a real store.",
    role: "Front-end development only, with no back-end.",
    tools: "HTML, CSS, JavaScript, JSON",
    links: [["Visit the store", "https://httpyavi.github.io/gotchew-via/"]],
  },
  {
    name: "Visual designs", kind: "Publication materials and logos", color: "#0b7a42", image: "congress", w: 639, h: 488,
    short: "Congress branding, social graphics and webinar logos.",
    about: "As Overall Creatives of the 6th MIMAROPA Regional IT Congress I led branding for about 1,500 students and educators. Also social graphics for the SIT page and logos for JPCS-DWCC webinars.",
    role: "As Overall Creatives of the 6th MIMAROPA Regional IT Congress I led branding for about 1,500 students and educators. I also made social graphics for the SIT page and logos for JPCS-DWCC webinars.",
    tools: "Figma, Canva",
    links: [],
    gallery: [["congress", "Publication materials for the IT Congress", 639, 488], ["pubmats", "Social media graphics for the SIT page", 615, 393], ["logos", "Logos for JPCS-DWCC webinars", 1400, 935]],
  },
  {
    name: "ASCEND", kind: "Team UI design, campus study app", color: "#14603a", image: "ascend", w: 800, h: 600,
    short: "Interface design for a study and campus exploration app for DWCC.",
    about: "A Figma prototype of a study and campus exploration app for DWCC.",
    role: "Team project. I led the UI design.",
    tools: "Figma",
    links: [["ASCEND prototype", `${figma}JqGkPP5OjMCn99vVw68YKt/ASCEND_Celis-DelMundo?node-id=0-1`]],
  },
  {
    name: "VISION", kind: "Team UI design, AR campus navigator", color: "#2f6b2f", image: "vision", w: 800, h: 600,
    short: "Interface design for an augmented reality campus navigator for DWCC.",
    about: "A Figma prototype of an augmented reality campus navigator for DWCC.",
    role: "Team project. I led the UI design.",
    tools: "Figma",
    links: [["VISION prototype", `${figma}bLn3nxVQaAV7poicIOCZ9k/VISION_Celis--DelMundo--Magallanes`]],
  },
  {
    name: "HOPPER", kind: "Travel app prototype", color: "#2457c5", image: "hopper", w: 800, h: 600,
    short: "A Figma prototype for browsing and booking flights, hotels and destinations.",
    about: "A travel app prototype for browsing and booking flights, hotels and destinations.",
    role: "Mostly UI design and prototyping in Figma.",
    tools: "Figma",
    links: [["HOPPER prototype", `${figma}dagojmTwkpLAKbBuABGo0e/midtermCelis?node-id=0-1`]],
  },
  {
    name: "ZENZONE", kind: "Website prototype", color: "#14578c", image: "zenzone", w: 332, h: 556,
    short: "A Figma prototype for calming mental health self-care resources.",
    about: "A mental health website prototype with calming visuals and accessible self-care resources.",
    role: "Mostly UI design and prototyping in Figma.",
    tools: "Figma",
    links: [["ZENZONE prototype", `${figma}iSA9YQKTnBMXXlf8j8zV8A/prefinalcelis?node-id=0-1`]],
  },
  {
    name: "Divine Eats", kind: "Ordering app prototype", color: "#33333d", image: "divineeats", w: 800, h: 600,
    short: "A Figma prototype for food ordering at the DWCC canteen.",
    about: "A food ordering and delivery app prototype for the DWCC canteen.",
    role: "Mostly UI design and prototyping in Figma.",
    tools: "Figma",
    links: [["Divine Eats prototype", `${figma}XC4smL5hXSSUmWtVC5Gout/celis_midterm?node-id=0-1`]],
  },
];
