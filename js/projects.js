/*
  Every project on the site lives here. index.html and project.html both read this list.

  To add a project, copy one block and change it:
    slug      short id used in the link: project.html?p=<slug>
    title     big name on the project page
    subtitle  one line under the title (what it is)
    category  "Web", "Design", "3D" or "Video" (used for the work list)
    tools     list of tools you used
    made      short line shown on the left under the images
    text      description paragraphs
    cover     image for the home page strip: { img, pos (which part shows), shape: "tall" or "wide" (optional) }
    media     what scrolls sideways on the project page:
                { img: "path", w: width, h: height, alt: "description" }
                { video: "YouTube id", title: "video name" }
    link      optional { href, label } button to open a live site
*/
const PROJECTS = [
  {
    slug: "hija-del-fuego",
    title: "Hija del Fuego",
    subtitle: "Comic magazine cover and character sheet",
    category: "Design",
    tools: ["Photoshop", "Illustrator"],
    made: "Original comic, designed for print",
    text: [
      "A comic-style magazine cover that introduces Hija del Fuego, an original story about a princess who breaks with tradition and discovers powers inherited from a dragon.",
      "The cover, color palette and character sheet were built to show her strength and how she changes through the story."
    ],
    cover: { img: "images/work/hija-cover.jpg", pos: "center", shape: "tall" },
    media: [
      { img: "images/Proyecto.webp", w: 6000, h: 1161, alt: "Hija del Fuego cover, palette, back cover and character sheet" }
    ]
  },
  {
    slug: "shark-character",
    title: "Shark Hybrid",
    subtitle: "3D character for La Feria del Libro, Bogotá",
    category: "3D",
    tools: ["Blender"],
    made: "Shown at La Feria del Libro, Bogotá, Colombia",
    text: [
      "A half-human, half-shark character created in Blender for an exhibition at La Feria del Libro in Bogotá.",
      "Rejected by his family for being different, he escapes to the surface and builds his own style and confidence. The message: as long as you cause no harm, you can shine as yourself."
    ],
    cover: { img: "images/munepng.webp", pos: "center" },
    media: [
      { img: "images/munepng.webp", w: 1920, h: 1080, alt: "Shark hybrid character, front view" },
      { img: "images/munepng2.webp", w: 1920, h: 1080, alt: "Shark hybrid character, view 2" },
      { img: "images/munepng3.webp", w: 1920, h: 1080, alt: "Shark hybrid character, view 3" },
      { img: "images/munepng4.webp", w: 1920, h: 1080, alt: "Shark hybrid character, view 4" },
      { img: "images/munepng5.webp", w: 1920, h: 1080, alt: "Shark hybrid character, view 5" },
      { img: "images/munepng6.webp", w: 2400, h: 1369, alt: "The character being built in Blender" }
    ]
  },
  {
    slug: "gorillaz",
    title: "Gorillaz Cover",
    subtitle: "Album cover illustration",
    category: "Design",
    tools: ["Photoshop"],
    made: "Inspired by the Gorillaz soundtrack",
    text: [
      "A vibrant album-style illustration inspired by the music of Gorillaz.",
      "The focus was on texture, color and detail to capture the band's experimental energy in a single image that could sit on a record sleeve."
    ],
    cover: { img: "images/Gorillaz.jpg", pos: "center" },
    media: [
      { img: "images/Gorillaz.jpg", w: 1600, h: 900, alt: "Gorillaz-inspired album cover illustration" }
    ]
  },
  {
    slug: "vishnu",
    title: "Vishnu",
    subtitle: "Stained-glass illustration",
    category: "Design",
    tools: ["Illustrator", "Photoshop"],
    made: "A respectful homage",
    text: [
      "A detailed illustration of Vishnu with a stained-glass effect, made to honor the figure and the culture behind it.",
      "Colors, shapes and textures were chosen carefully to recreate the look of real stained glass."
    ],
    cover: { img: "images/vishnu.webp", pos: "center 30%" },
    media: [
      { img: "images/vishnu.webp", w: 1703, h: 2400, alt: "Stained-glass style illustration of Vishnu" }
    ]
  },
  {
    slug: "viking-cards",
    title: "Viking Cards",
    subtitle: "Printed poker deck",
    category: "Design",
    tools: ["Illustrator", "Photoshop"],
    made: "Printed and donated to a school",
    text: [
      "A full poker deck in a Viking-era style, designed for collectors.",
      "Most of the work went into the final stage, making sure the printed cards matched the screen design. The finished deck was donated to an educational institution."
    ],
    cover: { img: "images/cartasterminadas.webp", pos: "center" },
    media: [
      { img: "images/cartasterminadas.webp", w: 2400, h: 1549, alt: "Viking-style poker card designs" }
    ]
  },
  {
    slug: "cats-being-cats",
    title: "Cats Being Cats",
    subtitle: "2D animated short",
    category: "Video",
    tools: ["Illustrator", "Photoshop", "Moho", "Premiere Pro"],
    made: "Background drawn in Adobe, animated in Moho",
    text: [
      "A short film about the quirky, sometimes difficult life with more than one cat, who will claim even a simple box as their own.",
      "Every object in the room was drawn by hand, then animated in Moho and finished in Premiere."
    ],
    cover: { img: "images/Fondo_01_V8.webp", pos: "20% center" },
    media: [
      { video: "U95F02rPZkY", title: "Cats being cats" },
      { img: "images/Fondo_01_V8.webp", w: 5249, h: 1200, alt: "Hand-drawn room background for Cats Being Cats" }
    ]
  },
  {
    slug: "sound-design",
    title: "Sound Design",
    subtitle: "Foley and new soundtracks for classic films",
    category: "Video",
    tools: ["Premiere Pro", "Foley recording"],
    made: "Voices and effects recorded by us",
    text: [
      "We removed the original audio from classic films and cartoons and rebuilt every sound with our own voices and Foley effects.",
      "The rainforest piece recreates a full jungle soundscape using only recycled materials and recorded voices."
    ],
    cover: { img: "https://i.ytimg.com/vi/bcEpTpuOT8M/hqdefault.jpg", pos: "center" },
    media: [
      { video: "bcEpTpuOT8M", title: "Sound design: Pink Panther" },
      { video: "kr-polKvCJo", title: "Sound design: Drawn Together" },
      { video: "8L2c2dBre8w", title: "Sound design: Frankenstein" },
      { video: "2Pv05sYcjgQ", title: "Sound design: Metropolis" },
      { video: "FFeaZKNrVys", title: "Sound design: The Great Train Robbery" },
      { video: "nfovFw7tJe4", title: "Sound design: Rainforest" }
    ]
  },
  {
    slug: "horror-nights",
    title: "Horror Nights",
    subtitle: "Short documentary",
    category: "Video",
    tools: ["Cinematography", "Premiere Pro"],
    made: "Filmed at a historic Colombian university",
    text: [
      "Students share the paranormal stories that surround one of Colombia's oldest universities.",
      "Varied camera angles build a raw, lonely atmosphere. In one segment, Santiago, who studies and works in education, tells his own encounters."
    ],
    cover: { img: "https://i.ytimg.com/vi/PT10uvxm290/hqdefault.jpg", pos: "center" },
    media: [
      { video: "PT10uvxm290", title: "Horror Nights documentary" }
    ]
  },
  {
    slug: "blade-runner",
    title: "Blade Runner",
    subtitle: "Unofficial trailer",
    category: "Video",
    tools: ["Premiere Pro", "After Effects"],
    made: "Re-edited from the original film",
    text: [
      "An unofficial trailer that reimagines scenes from Blade Runner to show editing, pacing and storytelling."
    ],
    cover: { img: "https://i.ytimg.com/vi/ByjteVKtbhQ/hqdefault.jpg", pos: "center" },
    media: [
      { video: "ByjteVKtbhQ", title: "Blade Runner trailer" }
    ]
  },
  {
    slug: "motion",
    title: "Motion Graphics",
    subtitle: "After Effects, mixed media and stop motion",
    category: "Video",
    tools: ["After Effects", "Premiere Pro", "Stop motion"],
    made: "Three short experiments",
    text: [
      "Object tracking, text on a path and planets moving with real depth, all built in After Effects and Premiere.",
      "Also here: animation layered over live video, and a minimalist stop motion short made entirely from recycled objects."
    ],
    cover: { img: "https://i.ytimg.com/vi/Ka1JRksBSBs/hqdefault.jpg", pos: "center" },
    media: [
      { video: "Ka1JRksBSBs", title: "After Effects uses" },
      { video: "XMnYYohQKcM", title: "Adding animations to real videos" },
      { video: "1-fYugMvEdM", title: "Stop motion project" }
    ]
  },
  {
    slug: "design-studies",
    title: "Design Studies",
    subtitle: "Logo, moodboard, typography and compositing",
    category: "Design",
    tools: ["Illustrator", "Photoshop", "Procreate"],
    made: "Smaller pieces from my design courses",
    text: [
      "My personal logo, a black and white cat that mixes my love of cats and fashion. A moodboard about solitude, protest and darkness.",
      "Typography blended into an illustration, an original character composited into a Dragon Ball Z style forest, and a study of depth in lettering."
    ],
    cover: { img: "images/milogo.JPG", pos: "center" },
    media: [
      { img: "images/milogo.JPG", w: 1282, h: 1284, alt: "Personal logo: black and white cat" },
      { img: "images/moodboard.webp", w: 736, h: 1073, alt: "Moodboard of solitude, protest and darkness" },
      { img: "images/Hojaarbolsesion9.jpg", w: 1000, h: 666, alt: "Typography blended into a leaf illustration" },
      { img: "images/bosquegokudestello.webp", w: 1400, h: 922, alt: "Original character composited into a forest scene" },
      { img: "images/Daviddeep.webp", w: 2371, h: 2400, alt: "Lettering with a 3D depth effect" }
    ]
  },
  {
    slug: "temple-inn",
    title: "Temple Inn & Suites",
    subtitle: "Hotel website",
    category: "Web",
    tools: ["HTML", "CSS", "JavaScript", "Forms"],
    made: "Multi-page site with reservations",
    text: [
      "A website for a hotel chain near temples of The Church of Jesus Christ of Latter-day Saints.",
      "Visitors can browse temples and services, send their details to make a reservation, and vote for the temple they like most."
    ],
    cover: { img: "images/work/hotel-1.jpg", pos: "top" },
    media: [
      { img: "images/work/hotel-1.jpg", w: 1200, h: 750, alt: "Temple Inn home page" },
      { img: "images/work/hotel-2.jpg", w: 1200, h: 750, alt: "Temple Inn temples page" },
      { img: "images/work/hotel-4.jpg", w: 1200, h: 750, alt: "Temple Inn reservation form" }
    ],
    link: { href: "Hotel-project/index.html", label: "Open the website" }
  },
  {
    slug: "colombia-chamber",
    title: "Colombia Chamber",
    subtitle: "Tourism website",
    category: "Web",
    tools: ["HTML", "CSS", "JavaScript", "Weather API"],
    made: "Live weather from OpenWeatherMap",
    text: [
      "A site that invites international visitors to Colombia: where to stay, what to see and how to travel on any budget.",
      "It pulls live weather from an API and shows a business directory as a grid or a list."
    ],
    cover: { img: "images/work/chamber-1.jpg", pos: "top" },
    media: [
      { img: "images/work/chamber-1.jpg", w: 1200, h: 750, alt: "Colombia Chamber home page" },
      { img: "images/work/chamber-2.jpg", w: 1200, h: 750, alt: "Colombia Chamber discover page" },
      { img: "images/work/chamber-3.jpg", w: 1200, h: 750, alt: "Colombia Chamber directory" },
      { img: "images/work/chamber-4.jpg", w: 1200, h: 750, alt: "Colombia Chamber join form" }
    ],
    link: { href: "Chamber/index.html", label: "Open the website" }
  }
];

/* Class exercises, listed small at the bottom of the home page */
const COURSEWORK = [
  { title: "Design rules", href: "lesson2/design_principles.html", tools: "HTML, CSS" },
  { title: "Interactive list", href: "DOM-manipulation/bom.html", tools: "JavaScript" },
  { title: "Progressive image loading", href: "lesson 7/lazyload.html", tools: "JavaScript" },
  { title: "Data tables", href: "lesson 8/tablebuild.html", tools: "HTML, CSS" },
  { title: "Weather API", href: "APIweather/weather-api.html", tools: "JavaScript" },
  { title: "Colombia Chamber planning", href: "lesson3/index.html", tools: "Design research" }
];
