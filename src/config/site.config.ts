import { SITE_URL, GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION } from 'astro:env/server';

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  author: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  socialLinks: string[];
  twitter?: {
    site: string;
    creator: string;
  };
  verification?: {
    google?: string;
    bing?: string;
  };
  branding: {
    logo: {
      alt: string;
    };
    favicon: {
      svg: string;
    };
    colors: {
      themeColor: string;
      backgroundColor: string;
    };
  };
  location: string;
  phoneHref: string;
  whatsapp: string;
  mark: string;
}

const siteConfig: SiteConfig = {
  // 1. Tu nombre completo o artístico
  name: 'airel muñoz sánchez',
  
  // 2. Breve descripción para buscadores (Google)
  description:
    'Airel´s portfolio, passionate 3D animator and storyteller.',
    
  // 3. Tu URL provisional de Vercel (cuando compres tu dominio, la cambias aquí)
  url: SITE_URL || 'https://portfolio-3-d-astro-orbit-g9toiheuq-portfolio-ams.vercel.app',
  ogImage: '/og-default.png',
  author: 'Airel',
  
  // 4. Tu correo electrónico de contacto
  email: 'airelanimation@gmail.com',
  phoneHref: '',
  
  // 5. Opcional: pon 'https://wa.me/34600000000' (con prefijo de país sin el +) si quieres botón de WhatsApp, o déjalo vacío ''
  whatsapp: '',
  
  // 6. Tu ciudad y país
  location: 'Madrid, Spain',
  
  // 7. Tus dos iniciales seguidas de una barra (es el logo animado arriba a la izquierda)
  mark: 'ams/',
  
  // 8. Tus redes sociales o plataformas de portfolio (añade o quita enlaces entre comillas)
  socialLinks: [
    'https://vimeo.com/1157507422',
    'https://www.artstation.com/',
    'https://www.instagram.com/airnimation/',
    'https://www.linkedin.com/in/airel-mu%C3%B1oz-s%C3%A1nchez-b9a775137/',
  ],
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
    bing: BING_SITE_VERIFICATION,
  },
  branding: {
    logo: {
      alt: 'Airel',
    },
    favicon: {
      svg: '/favicon.svg',
    },
    colors: {
      themeColor: '#eef2f4',
      backgroundColor: '#eef2f4',
    },
  },
};

export default siteConfig;
