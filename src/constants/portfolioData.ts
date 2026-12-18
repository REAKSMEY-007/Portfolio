import type {
  Education,
  Experience,
  Hobby,
  Language,
  NavLink,
  Profile,
  Project,
  ProjectFilter,
  SectionCopy,
  SkillCategory,
} from "../types/portfolio";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${encodeURI(path)}`;

export const DEVELOPER_PROFILE: Profile = {
  name: "Duong Reaksmey",
  role: "Graphic Designer | Third-year MIS Student",
  roles: [
    "Graphic Designer",
    "Social Media Designer",
    "Motion & Print Designer",
    "3D Modeling",
  ],
  tagline:
    "Third-year MIS student and graphic designer crafting clean brand, social, and motion visuals.",
  bio: "Third-year MIS student at SETEC Institute looking for a Graphic Designer role. I design with Photoshop, Illustrator, and InDesign, and I manage the Facebook page every day. I want to join a design team, learn fast, and grow into a professional designer.",
  location:
    "House 159, Lum Street, Svay Roleung Village, Sangkat O Bek Knam, Khan Sen Sok, Phnom Penh, Cambodia",
  email: "duongreaksmey05@gmail.com",
  phone: "(+855) 016-526-595",
  avatar: publicAsset("profile.png"),
  resumeUrl: publicAsset(
    "projects/Duong_Reaksmey_CV_Graphic_Designer.pdf",
  ),
  availability: "Looking for a Graphic Designer role",
  githubUrl: "https://github.com/REAKSMEY-007",
  stats: [
    { value: "20+", label: "Design projects" },
    { value: "38", label: "Showcase works" },
    { value: "2", label: "Work experiences" },
  ],
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SECTION_COPY: SectionCopy = {
  projects: {
    eyebrow: "Portfolio",
    title: "Selected work",
    description:
      "A look at my recent graphic design work.",
  },
  skills: {
    eyebrow: "Creative toolbox",
    title: "Skills & tools",
    description:
      "The design tools and creative skills I use to bring ideas to life across print, digital, and motion.",
  },
  experience: {
    eyebrow: "My journey",
    title: "Experience & education",
    description:
      "The roles, training, and lessons that shaped how I design, think, and collaborate.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's create something together",
    description:
      "I'm open to graphic design roles and freelance projects. Have a brand, campaign, or idea in mind? Let's talk.",
  },
};

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  "All",
  "Photoshop",
  "Illustrator",
  "InDesign",
  "After Effects",
  "SketchUp",
  "Animate",
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "car-design",
    title: "Car Design",
    summary: "A car visual design created and edited in Photoshop.",
    description:
      "A car design project created in Adobe Photoshop, showcasing visual composition, lighting, and presentation.",
    image: publicAsset("projects/car-design.png"),
    category: "Branding",
    tags: ["Photoshop", "Car Design", "Photo Editing"],
    year: 2025,
    featured: true,
    highlights: [
      "Designed and composited in Adobe Photoshop.",
      "Presented as a clean visual design piece.",
    ],
  },
  {
    id: "vivo-s1-poster",
    title: "Vivo S1 Promotional Poster",
    summary: "Smartphone promotional print poster design for Vivo S1.",
    description:
      "A commercial smartphone poster (24cm × 30cm) created in Adobe Photoshop for the Vivo S1, featuring product compositing, paper-texture depth, and Khmer feature typography.",
    image: publicAsset("projects/VIVO-booth.png"),
    category: "Print Design",
    tags: ["Photoshop", "Poster Design", "Product Promo"],
    year: 2025,
    featured: true,
    highlights: [
      "Composited front and back Vivo S1 smartphone views with subtle reflections in Photoshop.",
      "Highlighted key features (in-display fingerprint and 32MP AI Selfie) in a clean 24×30cm print layout.",
    ],
  },
  {
    id: "booth-design-01",
    title: "Booth Design 01",
    summary: "Exhibition booth concept modeled in SketchUp.",
    description:
      "An exhibition booth design modeled in SketchUp, showcasing structure, branding, and visual layout in a 3D presentation.",
    image: publicAsset("projects/Booth-01.jpg"),
    category: "SketchUp",
    tags: ["SketchUp", "Booth Design", "Exhibition"],
    year: 2025,
    highlights: [
      "Modeled a clean booth concept with strong brand presence.",
      "Planned layout for visibility and visitor flow.",
    ],
  },
  {
    id: "booth-design-02",
    title: "Booth Design 02",
    summary: "Exhibition booth concept modeled in SketchUp.",
    description:
      "An exhibition booth design modeled in SketchUp with a focus on visual impact and practical display layout.",
    image: publicAsset("projects/Booth-02.jpg"),
    category: "SketchUp",
    tags: ["SketchUp", "Booth Design", "Layout"],
    year: 2025,
    highlights: [
      "Modeled a visually engaging exhibition booth concept.",
      "Focused on clear branding and display structure.",
    ],
  },
  {
    id: "ensure-gold-poster",
    title: "Ensure Gold Promotional Poster",
    summary: "Product promotional poster design for Abbott Ensure Gold.",
    description:
      "A commercial product poster created for Abbott Ensure Gold, combining bold Khmer typography, product compositing, nutrition benefit icons, and high-contrast visual hierarchy.",
    image: publicAsset("projects/milk.jpg"),
    category: "Print Design",
    tags: ["Photoshop", "Poster Design", "Product Promo"],
    year: 2024,
    highlights: [
      "Built a high-contrast blue and gold layout to highlight the Ensure Gold product line.",
      "Organized key nutritional benefits (Protein +HMB, 28 Vitamins & Minerals, Omega-3) with clean iconography.",
    ],
  },
  {
    id: "fossil-watch-poster",
    title: "Fossil Watch Promo Poster",
    summary: "Buy 1 Get 1 promotional poster design for Fossil watches.",
    description:
      "A promotional advertising poster for Fossil watches featuring a staged podium presentation, spotlight lighting effects, and bold bilingual Buy 1 Get 1 campaign typography.",
    image: publicAsset("projects/watch3.jpg"),
    category: "Print Design",
    tags: ["Photoshop", "Poster Design", "Advertising"],
    year: 2024,
    highlights: [
      "Composited three Fossil watch models onto a stepped podium with spotlight and red-carpet depth.",
      "Paired bold Khmer promotional lettering with a clear Buy 1 Get 1 callout.",
    ],
  },
  {
    id: "fanta-campaign-poster",
    title: "Fanta Beverage Campaign Poster",
    summary: "28cm × 28cm product campaign poster design for Fanta.",
    description:
      "A vibrant beverage advertising poster (28cm × 28cm) created in Adobe Photoshop for Fanta, showcasing four flavor cans against a warm sunburst background with bold Khmer headline typography.",
    image: publicAsset("projects/FANTA W28 X H28.png"),
    category: "Print Design",
    tags: ["Photoshop", "Poster Design", "Beverage Promo"],
    year: 2025,
    highlights: [
      "Composited four Fanta flavor cans with realistic floor shadows on a radial sunburst backdrop.",
      "Paired playful Khmer campaign lettering with clean print dimensions (28cm × 28cm).",
    ],
  },
  {
    id: "burger-promo-grid",
    title: "Burger Promo Campaign Grid",
    summary: "Four-panel promotional food & combo grid designed in Photoshop.",
    description:
      "A four-panel social and print promotional campaign created in Adobe Photoshop for burger offers, combining split-frame hero product photography, discount badges, combo platters, and floating fresh ingredients.",
    image: publicAsset("projects/humberger.png"),
    category: "Social Media",
    tags: ["Photoshop", "Social Media", "Food Promo"],
    year: 2025,
    highlights: [
      "Built a cohesive 4-tile red campaign system with split-panel burger framing and combo offers.",
      "Added depth using floating tomato slices, onion rings, and distressed display typography.",
    ],
  },
  {
    id: "olatte-drink-poster",
    title: "Olatte Milky & Fruity Poster",
    summary: "60cm × 80cm beverage promotional poster for Olatte.",
    description:
      "A high-impact 60cm × 80cm promotional poster crafted in Adobe Photoshop for Olatte Milky & Fruity drinks, featuring three flavor cans, dynamic milk-splash compositing, floating fruit accents, and glossy reflections.",
    image: publicAsset("projects/Olatte.png"),
    category: "Print Design",
    tags: ["Photoshop", "Poster Design", "Product Composite"],
    year: 2025,
    highlights: [
      "Blended Apple, Original, and Peach Olatte cans with dynamic milk splashes and floor reflections.",
      "Balanced bright sky-blue gradients with floating fruit elements and bilingual branding.",
    ],
  },
  {
    id: "nike-air-zoom-poster",
    title: "Nike Air Zoom Shoes Poster",
    summary: "22cm × 22cm sneaker advertising poster designed in Photoshop.",
    description:
      "A bold sneaker promo poster (22cm × 22cm) created in Adobe Photoshop for Nike Air Zoom, combining floating product retouching, stacked outline-and-solid typography, and warm crumpled-paper texture.",
    image: publicAsset("projects/shoes.png"),
    category: "Branding",
    tags: ["Photoshop", "Poster Design", "Sneaker Ad"],
    year: 2025,
    highlights: [
      "Layered the Nike Air Zoom shoe through repeating outline and solid red AIR ZOOM typography.",
      "Finished with subtle paper-fold texture and soft ground shadow for editorial depth.",
    ],
  },
  {
    id: "kbach-lotus-crest",
    title: "Kbach Lotus Crest (AI-01)",
    summary: "Vector Kbach flame-lotus ornament with outline and color studies.",
    description:
      "Traditional Cambodian Kbach Phni Tes ornament illustrated in Adobe Illustrator, showing the finished gold-orange gradient artwork alongside its Pen Tool wireframe and blue-gold color study.",
    image: publicAsset("projects/AI-01.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Vector Art", "Kbach Ornament"],
    year: 2026,
    highlights: [
      "Built symmetrical layered Bezier curves with the Illustrator Pen Tool.",
      "Included wireframe path study and contrasting cyan-gold color variation.",
    ],
  },
  {
    id: "kbach-spiral-scroll",
    title: "Kbach Spiral Scroll (AI-02)",
    summary: "Curved Kbach scroll vector study with outline and tone variant.",
    description:
      "An organic Khmer spiral scroll motif crafted in Adobe Illustrator, highlighting smooth anchor-point transitions, stroke-only line art, and warm gold-to-bronze shading.",
    image: publicAsset("projects/AI-02.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Vector Art", "Kbach Ornament"],
    year: 2026,
    highlights: [
      "Refined flowing Bezier scroll curves for clean, scalable vector edges.",
      "Paired gradient-shaded render with wireframe and muted bronze colorways.",
    ],
  },
  {
    id: "kbach-flame-motif",
    title: "Kbach Flame Motif (AI-03)",
    summary: "Layered Kbach flame ornament with wireframe and silhouette.",
    description:
      "Traditional tiered flame Kbach ornament illustrated in Adobe Illustrator, presenting the gradient-filled layered petals, clean vector path outlines, and solid base silhouette.",
    image: publicAsset("projects/AI-03.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Vector Art", "Kbach Ornament"],
    year: 2026,
    highlights: [
      "Constructed overlapping flame petals with consistent stroke weight and radial gradients.",
      "Presented finished artwork with line-art wireframe and outer silhouette form.",
    ],
  },
  {
    id: "kbach-corner-flourish",
    title: "Kbach Corner Flourish (AI-04)",
    summary: "Sweeping Kbach corner flourish vector with gradient and outline.",
    description:
      "A sweeping Khmer corner flourish motif drawn in Adobe Illustrator, featuring curved flame tips, detailed line-art construction, and a borderless gradient variant.",
    image: publicAsset("projects/AI-04.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Vector Art", "Kbach Ornament"],
    year: 2026,
    highlights: [
      "Balanced sweeping arc proportions using precise Illustrator anchor handles.",
      "Showcased stroked, outline-only, and borderless gradient finishes.",
    ],
  },
  {
    id: "kbach-rosette-pka-chan",
    title: "Kbach Pka Chan Rosette (AI-05)",
    summary: "Symmetrical four-petal Kbach floral medallion in Illustrator.",
    description:
      "Classic Khmer Pka Chan four-petal rosette ornament built in Adobe Illustrator, combining crisp radial symmetry, wireframe line study, and gold-emerald color variation.",
    image: publicAsset("projects/AI-05.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Vector Art", "Kbach Ornament"],
    year: 2026,
    highlights: [
      "Aligned four-way floral symmetry around a central medallion ring.",
      "Tested warm orange-gold and emerald-accented vector color palettes.",
    ],
  },
  {
    id: "kbach-flame-sprig",
    title: "Kbach Leaf & Flame Sprig (AI-06)",
    summary: "Ascending Kbach botanical-flame sprig vector illustration.",
    description:
      "An ascending Khmer botanical and flame sprig illustrated in Adobe Illustrator, demonstrating tapered leaf strokes, clean vector outlines, and soft gradient shading.",
    image: publicAsset("projects/AI-06.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Vector Art", "Kbach Ornament"],
    year: 2026,
    highlights: [
      "Illustrated dynamic upward flame-leaf movement with tapered vector paths.",
      "Included wireframe construction alongside outlined and flat-fill finishes.",
    ],
  },
  {
    id: "kbach-crown-medallion",
    title: "Kbach Crown Medallion (AI-07)",
    summary: "Intricate symmetrical Kbach peak ornament vector artwork.",
    description:
      "A detailed symmetrical Khmer crown medallion created in Adobe Illustrator, featuring multi-tiered curls, central crest geometry, full wireframe, and warm gradient finish.",
    image: publicAsset("projects/AI-07.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Vector Art", "Kbach Ornament"],
    year: 2026,
    highlights: [
      "Detailed multi-layer mirrored curls and crest elements in Adobe Illustrator.",
      "Presented full vector linework alongside stroked and gradient-only versions.",
    ],
  },
  {
    id: "kbach-winged-scroll",
    title: "Kbach Winged Scroll (AI-08)",
    summary: "Sweeping Kbach winged scroll ornament drawn in Illustrator.",
    description:
      "A diagonal winged Kbach scroll motif crafted in Adobe Illustrator, pairing rhythmic spiral curls with flame-tipped feathers, line-art wireframe, and borderless gradient art.",
    image: publicAsset("projects/AI-08.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Vector Art", "Kbach Ornament"],
    year: 2026,
    highlights: [
      "Combined interlocking spirals and upward flame tips in clean vector paths.",
      "Showcased outlined, wireframe, and borderless gradient executions.",
    ],
  },
  {
    id: "banner-300x120",
    title: "Promotional Banner 300 × 120",
    summary: "Compact promotional banner layout designed in Illustrator.",
    description:
      "A small-format banner created in Adobe Illustrator with a focused promotional message, balanced spacing, and scalable vector elements for clean reproduction across placements.",
    image: publicAsset("projects/Banner w300 x h120-01.png"),
    category: "Illustrator",
    tags: ["Illustrator", "Banner Design", "Print Design"],
    year: 2025,
    highlights: [
      "Designed a compact 300 × 120 layout with clear visual hierarchy.",
      "Built with scalable vector shapes for consistent print output.",
    ],
  },
  {
    id: "banner-600x300",
    title: "Promotional Banner 600 × 300",
    summary: "Wide promotional banner layout designed in Illustrator.",
    description:
      "A larger promotional banner produced in Adobe Illustrator, using structured grid spacing, bold display typography, and vector artwork suited to both digital and print use.",
    image: publicAsset("projects/Banner w600 x h 300-01.png"),
    category: "Illustrator",
    tags: ["Illustrator", "Banner Design", "Print Design"],
    year: 2025,
    highlights: [
      "Composed a 600 × 300 banner with strong focal hierarchy.",
      "Used clean vector geometry to keep artwork sharp at large sizes.",
    ],
  },
  {
    id: "billboard-1200x500",
    title: "Billboard 1200 × 500",
    summary: "Large-format billboard artwork designed in Illustrator.",
    description:
      "A wide billboard concept developed in Adobe Illustrator, combining high-impact typography, product imagery, and vector composition for strong visibility at a distance.",
    image: publicAsset("projects/Billboard 1200cm x 500cm-01.png"),
    category: "Illustrator",
    tags: ["Illustrator", "Billboard", "Advertising"],
    year: 2025,
    highlights: [
      "Designed for large-format viewing with bold, readable hierarchy.",
      "Prepared scalable vector elements for oversized print production.",
    ],
  },
  {
    id: "i-stand-display",
    title: "I-Stand Display",
    summary: "Vertical I-stand promotional display designed in Illustrator.",
    description:
      "A tall I-stand display graphic created in Adobe Illustrator, arranging campaign visuals and concise messaging into a clear, vertical layout for events and retail spaces.",
    image: publicAsset("projects/I-stand-01.png"),
    category: "Illustrator",
    tags: ["Illustrator", "Display Design", "Advertising"],
    year: 2025,
    highlights: [
      "Structured the artwork for a tall, narrow standee format.",
      "Balanced product focus with easily scannable campaign details.",
    ],
  },
  {
    id: "poster-a2",
    title: "A2 Poster Design",
    summary: "A2-size promotional poster designed in Illustrator.",
    description:
      "An A2-format poster created in Adobe Illustrator with a clear layout system, vector artwork, and print-ready organization for posters, campaigns, and displays.",
    image: publicAsset("projects/Poster A2-01.png"),
    category: "Illustrator",
    tags: ["Illustrator", "Poster Design", "Print Design"],
    year: 2025,
    highlights: [
      "Planned the composition around A2 print proportions.",
      "Used Illustrator vector tools for crisp, resize-friendly artwork.",
    ],
  },
  {
    id: "shampoo-poster",
    title: "Shampoo Product Poster",
    summary: "Shampoo promotional poster designed in Illustrator.",
    description:
      "A shampoo product advertising poster created in Adobe Illustrator, combining product visuals, promotional messaging, and a clean vector layout for print or campaign use.",
    image: publicAsset("projects/SAMPOO.png"),
    category: "Illustrator",
    tags: ["Illustrator", "Poster Design", "Product Promo"],
    year: 2025,
    highlights: [
      "Highlighted the shampoo product with a clear promotional hierarchy.",
      "Built the layout with editable Illustrator vector elements.",
    ],
  },
  {
    id: "menu-design-01",
    title: "Menu Design 01",
    summary: "Restaurant menu layout designed in Illustrator.",
    description:
      "A restaurant menu layout created in Adobe Illustrator, organizing food items, prices, and brand details into a readable and visually consistent print design.",
    image: publicAsset("projects/menu-01.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Menu Design", "Print Design"],
    year: 2025,
    highlights: [
      "Organized menu content with clear sections and reading flow.",
      "Maintained consistent typography and spacing across the layout.",
    ],
  },
  {
    id: "menu-design-02",
    title: "Menu Design 02",
    summary: "Restaurant menu layout variation designed in Illustrator.",
    description:
      "A second menu design variation produced in Adobe Illustrator, adapting the layout and visual system for a complementary restaurant print piece.",
    image: publicAsset("projects/menu-02.jpg"),
    category: "Illustrator",
    tags: ["Illustrator", "Menu Design", "Print Design"],
    year: 2025,
    highlights: [
      "Created a complementary variation of the menu design system.",
      "Kept item information readable within a structured print layout.",
    ],
  },
  {
    id: "calendar-a2-indesign",
    title: "A2 Calendar",
    summary: "A2-size calendar layout designed in InDesign.",
    description:
      "An A2 calendar designed in Adobe InDesign with a structured monthly grid, clear typography hierarchy, and print-ready page setup.",
    image: publicAsset("projects/calendar-a2-preview.jpg"),
    downloadUrl: publicAsset("projects/Culendar A2.pdf"),
    category: "InDesign",
    tags: ["InDesign", "Calendar Design", "Print Design"],
    year: 2025,
    highlights: [
      "Organized monthly dates in a clean, readable A2 grid.",
      "Prepared the layout as a print-ready InDesign document.",
    ],
  },
  {
    id: "magazine-indesign",
    title: "Magazine Layout",
    summary: "Editorial magazine layout designed in InDesign.",
    description:
      "A magazine layout created in Adobe InDesign, combining editorial typography, image placement, and consistent multi-page visual rhythm.",
    image: publicAsset("projects/magazine-preview.jpg"),
    downloadUrl: publicAsset("projects/MargazineNew.pdf"),
    category: "InDesign",
    tags: ["InDesign", "Magazine Design", "Editorial"],
    year: 2025,
    highlights: [
      "Built a consistent editorial grid across magazine pages.",
      "Balanced imagery, headings, and body copy for readable flow.",
    ],
  },
  {
    id: "menu-indesign",
    title: "Restaurant Menu",
    summary: "Restaurant menu booklet designed in InDesign.",
    description:
      "A restaurant menu designed in Adobe InDesign with organized sections, clear pricing, and a polished print-ready layout.",
    image: publicAsset("projects/menu-preview.jpg"),
    downloadUrl: publicAsset("projects/Menu.pdf"),
    category: "InDesign",
    tags: ["InDesign", "Menu Design", "Print Design"],
    year: 2025,
    highlights: [
      "Structured menu categories and prices for quick scanning.",
      "Applied consistent typography and spacing throughout the menu.",
    ],
  },
  {
    id: "car-motion-promo",
    title: "Car Motion Promo",
    summary: "Animated car promo with synchronized sound.",
    description:
      "A motion graphics promo built in Adobe After Effects, animating car visuals with timed transitions and synchronized audio.",
    image: publicAsset("projects/car-motion-preview.jpg"),
    videoUrl: publicAsset("projects/car_with sound.mp4"),
    category: "After Effects",
    tags: ["After Effects", "Motion Graphics", "Car Promo"],
    year: 2026,
    highlights: [
      "Animated the car visuals with timed motion and transitions.",
      "Synced the final edit with the audio track in After Effects.",
    ],
  },
  {
    id: "drink-ads-motion",
    title: "Drink Ads Motion",
    summary: "Short beverage advertising motion piece.",
    description:
      "A beverage advertising animation created in Adobe After Effects, combining product movement, kinetic typography, and upbeat pacing.",
    image: publicAsset("projects/drink-ads-preview.jpg"),
    videoUrl: publicAsset("projects/Drink ads.mp4"),
    category: "After Effects",
    tags: ["After Effects", "Motion Graphics", "Beverage Ad"],
    year: 2025,
    highlights: [
      "Animated drink product visuals for a compact ad sequence.",
      "Combined motion, typography, and pacing into a short promotional clip.",
    ],
  },
  {
    id: "animated-poster-motion",
    title: "Animated Poster",
    summary: "Motion poster animation designed in After Effects.",
    description:
      "An animated poster sequence produced in Adobe After Effects, bringing static poster elements to life through layered timing and movement.",
    image: publicAsset("projects/poster-motion-preview.jpg"),
    videoUrl: publicAsset("projects/poster.mp4"),
    category: "After Effects",
    tags: ["After Effects", "Motion Graphics", "Poster Motion"],
    year: 2026,
    highlights: [
      "Animated layered poster artwork with controlled timing.",
      "Turned a static design into a short motion graphic sequence.",
    ],
  },
  {
    id: "kinetic-text-motion",
    title: "Kinetic Text Motion",
    summary: "Text animation with synchronized sound.",
    description:
      "A kinetic typography piece created in Adobe After Effects, animating text with rhythm, timing, and synchronized audio.",
    image: publicAsset("projects/text-motion-preview.jpg"),
    videoUrl: publicAsset("projects/Text with sound.mp4"),
    category: "After Effects",
    tags: ["After Effects", "Motion Graphics", "Kinetic Text"],
    year: 2026,
    highlights: [
      "Animated typography with clear rhythm and readable motion.",
      "Synced text timing with the soundtrack for a polished result.",
    ],
  },
  {
    id: "born-animate",
    title: "Born Animation",
    summary: "Short animation created in Adobe Animate.",
    description:
      "A short animated sequence produced in Adobe Animate, focusing on timing, frame-by-frame movement, and visual storytelling.",
    image: publicAsset("projects/born-preview.jpg"),
    videoUrl: publicAsset("projects/born.mp4"),
    category: "Animate",
    tags: ["Animate", "Animation", "Motion Graphics"],
    year: 2026,
    highlights: [
      "Built the animation sequence in Adobe Animate.",
      "Focused on smooth timing and clear visual progression.",
    ],
  },
  {
    id: "girl-walk-animate",
    title: "Girl Walk Animation",
    summary: "Walk-cycle animation created in Adobe Animate.",
    description:
      "A character walk-cycle animation created in Adobe Animate, showing staggered movement, pose timing, and fluid motion.",
    image: publicAsset("projects/girl-walk-preview.jpg"),
    videoUrl: publicAsset("projects/Girl Walk_2.mp4"),
    category: "Animate",
    tags: ["Animate", "Character Animation", "Walk Cycle"],
    year: 2026,
    highlights: [
      "Animated a character walk cycle with staged poses.",
      "Refined timing for smooth, continuous movement.",
    ],
  },
  {
    id: "mask-animate",
    title: "Mask Animation",
    summary: "Masking animation exercise created in Adobe Animate.",
    description:
      "An animation study created in Adobe Animate using layered masks to reveal and transition visual elements.",
    image: publicAsset("projects/mask-preview.jpg"),
    videoUrl: publicAsset("projects/Mask.mp4"),
    category: "Animate",
    tags: ["Animate", "Animation", "Masking"],
    year: 2026,
    highlights: [
      "Used layered masking to control what appears on screen.",
      "Practiced clean transitions and reveal timing.",
    ],
  },
  {
    id: "midterm-animate",
    title: "Midterm Animation",
    summary: "Long-form animation project created in Adobe Animate.",
    description:
      "A midterm animation project developed in Adobe Animate, combining scene transitions, timed movement, and narrative pacing.",
    image: publicAsset("projects/midterm-preview.jpg"),
    videoUrl: publicAsset("projects/Midterm.mp4"),
    category: "Animate",
    tags: ["Animate", "Animation", "Storytelling"],
    year: 2026,
    highlights: [
      "Developed a longer animation sequence with multiple scenes.",
      "Coordinated movement and pacing across the full timeline.",
    ],
  },
  {
    id: "roadcar-animate",
    title: "Road Car Animation",
    summary: "Car motion animation created in Adobe Animate.",
    description:
      "A road and car animation created in Adobe Animate, combining moving elements, perspective, and smooth repeatable motion.",
    image: publicAsset("projects/roadcar-preview.jpg"),
    videoUrl: publicAsset("projects/RoadCar.mp4"),
    category: "Animate",
    tags: ["Animate", "Car Animation", "Motion Graphics"],
    year: 2026,
    highlights: [
      "Animated road and vehicle movement in Adobe Animate.",
      "Built the sequence with smooth, repeatable motion timing.",
    ],
  },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: "adobe-suite",
    title: "Adobe Creative Suite",
    icon: "design",
    description: "Design, layout, photo editing, and motion graphics.",
    skills: [
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Premiere Pro",
      "After Effects",
      "Animate",
    ],
  },
  {
    id: "3d-tools",
    title: "3D Tools",
    icon: "systems",
    description: "3D modeling and spatial visualization for exhibition concepts.",
    skills: ["Blender (3D)", "SketchUp"],
  },
  {
    id: "creative-tools",
    title: "Creative Extras",
    icon: "design",
    description: "Photography and visual capture skills.",
    skills: ["Photography"],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    icon: "soft",
    description:
      "Habits, people skills, and user-focused thinking that support great design work.",
    skills: [
      "Communication",
      "Time Management",
      "Adaptability & Flexibility",
      "Collaboration & Teamwork",
      "Problem Solving",
      "UX Design",
    ],
  },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "digital-community",
    role: "Digital Community",
    organization: "MSA Marketing Solution Asia Ltd",
    period: "Mar 2025 — Present",
    location: "Phnom Penh, Cambodia",
    description:
      "Supported digital marketing and community engagement across multiple social media platforms.",
    highlights: [
      "Worked with the digital marketing team on social media management across Facebook, Instagram, TikTok, and YouTube.",
      "Handled community engagement by responding to direct messages and comments, ensuring timely and professional interactions.",
      "Produced monthly performance reports covering engagement metrics, audience insights, and content performance analysis.",
      "Created competitor analysis reports to understand market trends, identify opportunities, and develop strategies for improving digital presence.",
    ],
    tags: [
      "Digital Marketing",
      "Community Engagement",
      "Social Media",
      "Performance Reporting",
      "Competitor Analysis",
    ],
  },
  {
    id: "restaurant-service",
    role: "Waiter, Customer Service",
    organization: "Restaurant Service",
    period: "Feb 2024 — Feb 2025",
    location: "Phnom Penh, Cambodia",
    description:
      "Delivered direct customer service in a fast-paced environment, building strong communication and teamwork skills.",
    highlights: [
      "Delivered direct customer service in a fast-paced environment.",
      "Built strong communication and teamwork skills.",
    ],
    tags: ["Customer Service", "Communication", "Teamwork"],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    id: "setec-institute",
    degree: "B.S. in Management Information Systems, 3rd Year",
    institution: "SETEC Institute",
    period: "2024 — Current",
    description:
      "Third-year Management Information Systems student at SETEC Institute, building a foundation in business systems while developing graphic design skills.",
    tags: ["MIS", "Graphic Design"],
  },
  {
    id: "sorkeng-kan-tue-high-school",
    degree: "High School Diploma",
    institution: "Sorkeng Kan Tue II High School",
    period: "2011 — 2023",
    description:
      "Completed secondary education in Cambodia before continuing into Management Information Systems at SETEC Institute.",
    tags: ["Secondary Education"],
  },
];

export const LANGUAGES_DATA: Language[] = [
  { name: "Khmer", level: "Native" },
  { name: "English", level: "Intermediate" },
];

export const HOBBIES_DATA: Hobby[] = [
  { name: "Photography", icon: "camera" },
  { name: "Graphic Design", icon: "sparkles" },
  { name: "3D Modeling", icon: "cpu" },
  { name: "Video Editing", icon: "video" },
];
