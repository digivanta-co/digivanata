import type { Metadata } from "next";

export const OG_IMAGE = {
  url: "/digivanta.png",
  width: 1764,
  height: 909,
  alt: "Digivanta — digital growth through SEO, ads, social media, websites and apps",
} as const;

export const SEO_PAGES = {
  home: {
    title: "Digital Marketing Agency in Delhi | Digivanta",
    description:
      "Digivanta is a digital marketing agency in Delhi helping businesses grow with SEO, Google Ads, social media marketing, web development and more.",
    path: "/",
    keywords: ["digital marketing company in Delhi", "digital marketing agency Delhi", "digital marketing services Delhi"],
  },
  about: {
    title: "About Digivanta | Digital Marketing Agency in Delhi",
    description:
      "Learn about Digivanta, a digital marketing agency in Delhi founded in 2023. Meet our team and learn how we help businesses grow through SEO, branding and web development.",
    path: "/about",
    keywords: ["Digital Marketing Agency in Delhi", "Digital Marketing Company in Delhi", "Digivanta", "About Digivanta", "Digital Marketing Services in Delhi", "SEO Company in Delhi", "Website Development Company in Delhi", "Branding Agency in Delhi"],
  },
  contact: {
    title: "Contact Digivanta | Digital Marketing Agency in Delhi",
    description:
      "Have a project in mind? Contact Digivanta to discuss SEO, Google Ads, social media marketing, web development or branding. Get in touch for a free consultation.",
    path: "/contact",
    keywords: ["Contact Digivanta", "Digital Marketing Agency in Delhi", "Contact Digital Marketing Company in Delhi", "SEO Company in Delhi", "Digital Marketing Services in Delhi", "Website Development Company in Delhi", "Google Ads Services in Delhi", "Social Media Marketing Agency in Delhi"],
  },
  team: {
    title: "Meet Digivanta's Digital Marketing Team in Delhi",
    description:
      "Meet the people behind Digivanta. Get to know our digital marketers, designers and developers working together to build better digital experiences.",
    path: "/digivanta-team",
    keywords: ["Digivanta Team", "Digital Marketing Team in Delhi", "Digivanta Digital Marketing Team", "Digital Marketing Experts in Delhi", "SEO Specialists in Delhi", "Web Developers at Digivanta", "Graphic Designers at Digivanta", "Digital Marketing Professionals", "Digivanta Founder and CEO"],
  },
  faq: {
    title: "Digital Marketing FAQs | SEO, Google Ads & More - Digivanta",
    description:
      "Have questions about digital marketing? Get clear answers about SEO, Google Ads, social media marketing, website rankings and growing your business with Digivanta.",
    path: "/faq",
  },
  sitemap: {
    title: "HTML Sitemap | Digivanta",
    description:
      "Browse the complete list of pages, digital marketing services, case studies and resources on Digivanta.",
    path: "/sitemap.html",
  },
  seo: {
    title: "SEO Company in Delhi | Expert SEO Services | Digivanta",
    description:
      "Get expert SEO services in Delhi with Digivanta. Improve search rankings, grow organic traffic and attract potential customers through effective SEO strategies.",
    path: "/seo-services-in-delhi",
    keywords: ["SEO company in Delhi", "SEO services in Delhi", "local SEO Delhi", "technical SEO services", "SEO agency Delhi NCR"],
  },
  ppc: {
    title: "Google Ads Agency in Delhi | PPC Services | Digivanta",
    description:
      "Get Google Ads and PPC management services in Delhi from Digivanta. Reach potential customers, generate qualified leads and improve campaign performance.",
    path: "/ppc-company-in-delhi",
    keywords: ["Google Ads company in Delhi", "PPC company in Delhi", "Google Ads agency Delhi", "PPC management Delhi", "lead generation Delhi"],
  },
  social: {
    title: "Social Media Marketing Company in Delhi | Digivanta",
    description:
      "Grow your brand with social media marketing services in Delhi. Digivanta helps businesses improve reach, engagement and leads on Instagram, Facebook and LinkedIn.",
    path: "/social-media-marketing-in-delhi",
    keywords: ["social media marketing company in Delhi", "social media agency Delhi", "Instagram marketing Delhi", "Facebook marketing Delhi", "LinkedIn marketing Delhi"],
  },
  content: {
    title: "Content Marketing Services in Delhi | Digivanta",
    description:
      "Want your brand found on Google and AI search? Digivanta creates SEO, AEO and GEO-focused content that builds visibility, attracts customers and generates leads.",
    path: "/content-marketing-in-delhi",
    keywords: ["content marketing services in Delhi", "content writing Delhi", "SEO content writing Delhi", "blog writing services Delhi"],
  },
  design: {
    title: "Graphic Design Company in Delhi | Creative Designs",
    description:"Want your brand to stand out? Get eye-catching logos, unique brand identity and creative designs that make your business memorable. Talk to Digivanta!",
    path: "/graphic-designing-company-in-delhi",
    keywords: ["graphic design company in Delhi", "graphic design agency Delhi", "logo design Delhi", "brand identity design Delhi"],
  },
  orm: {
    title: "Online Reputation Management Company in Delhi | Digivanta",
    description:
      "Are negative reviews affecting customer trust? Digivanta helps businesses manage online reviews, monitor brand mentions and build a stronger reputation.",
    path: "/online-reputation-management-company-in-delhi",
    keywords: ["ORM company in Delhi", "online reputation management Delhi", "reputation management services Delhi", "review management Delhi"],
  },
  web: {
    title: "Website Development Company in Delhi | Get Custom Websites",
    description:
      "Need a website that brings customers? Digivanta builds custom, mobile-friendly and SEO-ready websites in Delhi to help your business stand out and grow online.",
    path: "/web-development-company-in-delhi",
    keywords: ["web development company in Delhi", "website development Delhi", "web design company Delhi", "ecommerce development Delhi"],
  },
  app: {
    title: "Mobile App Development Company in Delhi | Digivanta",
    description:
      "Have an app idea? Digivanta builds custom Android, iOS and cross-platform apps in Delhi, designed for smooth user experiences and business growth.",
    path: "/mobile-app-development-in-delhi",
    keywords: ["mobile app development company in Delhi", "app developers Delhi", "Android app development Delhi", "iOS app development Delhi", "Flutter development Delhi"],
  },
} as const;

export type SeoPageKey = keyof typeof SEO_PAGES;

export function getPageMetadata(key: SeoPageKey): Metadata {
  const page = SEO_PAGES[key];
  const socialTitle = `${page.title} | Digivanta`;
  const keywords = "keywords" in page ? [...page.keywords] : undefined;

  return {
    title: page.title,
    description: page.description,
    keywords,
    alternates: { canonical: page.path },
    openGraph: {
      title: socialTitle,
      description: page.description,
      url: page.path,
      type: "website",
      locale: "en_IN",
      siteName: "Digivanta",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: page.description,
      images: [OG_IMAGE.url],
    },
  };
}
