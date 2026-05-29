export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  subServices?: string[];
}

declare module "*.png" {
  const value: string;
  export default value;
}

export interface Pricing {
  id: string;
  title: string;
  price: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface SiteData {
  websiteText: {
    heroTitle: string;
    heroSubtitle: string;
    aboutMission: string;
    aboutDescription: string;
  };
  services: Service[];
  pricing: Pricing[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  contact: {
    whatsapp: string;
    email: string;
    phone: string;
    address: string;
    hours: string;
  };
}
