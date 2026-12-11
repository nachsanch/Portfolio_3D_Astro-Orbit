/**
 * Astro Orbit: los textos del propietario del sitio en un solo archivo.
 */

export const language = 'en';

// 'default' es el violeta del tema. Puedes poner cualquier código hex (ej. '#2563eb' o '#f97316')
export const brandColor: string = 'default';

// false permite cambiar entre modo oscuro y claro; true lo deja solo en oscuro
export const darkOnly: boolean = false;

// false oculta la página /components de la demo en tu web publicada
export const showcase: boolean = false;

/** Homepage. */
export const home = {
  title: 'Airel Muñoz Sánchez — 3D Animator & Storyteller',
  hero: {
    line1: 'A 3D animator',
    line2: { before: 'bringing', accent: 'expressive', after: 'characters to life.' },
    intro:
      "I'm Airel Muñoz Sánchez, a 3D animator and storyteller based in Madrid. I craft character performance, dynamic motion and visual narratives.",
  },
  reel: {
    title: 'Storytelling through movement.',
    blurb: 'From blocking and body mechanics to polished acting and facial animation.',
  },
  statement: {
    label: 'What drives me',
    phrases: [
      { text: 'Creating animation that feels' },
      { text: 'alive and believable', accent: true },
      { text: 'with' },
      { text: 'strong storytelling', accent: true },
      { text: '— that’s the craft I love most.' },
    ],
    button: 'More about me',
  },
  projects: {
    title: 'Selected work',
    blurb: 'A selection of character animation shots, reels and personal 3D projects.',
  },
  blog: {
    title: 'From the blog',
    blurb: 'Breakdowns, animation notes and behind-the-scenes workflows.',
  },
};

/** The About page. */
export const about = {
  description: 'About Airel Muñoz Sánchez, 3D animator and storyteller in Madrid, Spain.',
  hero: {
    title: 'Airel Muñoz Sánchez',
    intro:
      "I'm Airel Muñoz Sánchez, a 3D animator based in Madrid. I focus on character acting, body mechanics and visual storytelling for film, games and digital media.",
    facts: [
      { label: 'Based in', value: 'Madrid, Spain' },
      { label: 'Focus', value: 'Character & 3D Animation' },
      { label: 'Main tools', value: 'Maya & Blender' },
      { label: 'Available for', value: 'Studio & Freelance' },
    ],
    photoAlt: 'Airel Muñoz Sánchez',
  },
  timeline: {
    label: 'My path',
    title: 'Passion for movement and story',
    items: [
      {
        year: 'Studies',
        text: 'Trained in 3D animation, body mechanics, acting principles and visual storytelling.',
      },
      {
        year: 'Reel',
        text: 'Developed personal shots and short sequences focused on timing, weight and emotion.',
      },
      {
        year: 'Now',
        text: 'Bringing characters to life in Madrid and collaborating on creative 3D projects worldwide.',
      },
    ],
  },
  craft: {
    title: 'Emotion and timing,',
    accent: 'frame by frame',
    lead: 'Every shot starts with a clear intention.',
    text: 'From thumbnailing and video reference to spline polish, I focus on clear silhouettes, believable weight and subtle facial expressions that serve the story.',
  },
  work: {
    label: 'Recent work',
    title: 'Featured shots',
  },
  tools: {
    label: 'Tools',
    title: 'What I work with',
    text: 'I animate primarily in Autodesk Maya and Blender, using SyncSketch, Premiere Pro and After Effects for reviews and compositing.',
  },
};

/** The page intros. */
export const pages = {
  projects: {
    description: '3D animation projects and demo reel by Airel Muñoz Sánchez.',
    blurb: 'A selection of character animation shots, studies and personal projects.',
    noClient: 'Personal Project',
  },
  blog: {
    description: 'Animation breakdowns and notes by Airel Muñoz Sánchez.',
    blurb: 'Shot breakdowns, animation tips and workflow notes.',
  },
  contact: {
    description: 'Get in touch with Airel Muñoz Sánchez, 3D animator in Madrid.',
    title: 'Let’s animate together',
    accent: 'animate',
    blurb: 'Looking for a 3D animator for your studio, production or freelance project? Send me a message.',
  },
};

/** The sign-off above the footer on most pages. */
export const signOff = {
  title: ['Let’s create', 'something great.'],
  text: 'Available for studio roles, freelance shots or creative collaborations.',
  contactLabel: 'Start a conversation',
  whatsappLabel: 'WhatsApp me',
};

/** The signup under every post. `show: false` removes it. */
export const newsletter = {
  show: false,
  title: 'New posts by email',
  text: 'Get an email when I publish a new animation breakdown.',
};

/** The line beside the copyright in the footer. */
export const footer = {
  tagline: '3D Character Animation & Storytelling',
};
