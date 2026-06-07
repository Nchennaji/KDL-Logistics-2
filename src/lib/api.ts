import { supabase } from "./supabase";

export const defaultData = {
  websiteText: {
    heroTitle: "Fast & Trusted Delivery Services in Kinshasa",
    heroSubtitle: "Helping busy locals, expatriates, and newcomers with reliable delivery, errands, shopping assistance, and business support services.",
    aboutMission: "To provide fast, reliable, and convenient logistics and errand services across Kinshasa.",
    aboutDescription: "KIN Express Logistics solves the challenging traffic and navigation hurdles of Kinshasa by providing a reliable motorcycle delivery system designed for speed and trust.",
  },
  services: [
    { id: "1", icon: "box", title: "Delivery Services", description: "Fast and secure package and document delivery across Kinshasa.", subServices: ["Package Delivery", "Document Delivery", "Same-Day Delivery", "Express Delivery", "Business Deliveries", "Parcel Pickup & Drop-off"] },
    { id: "2", icon: "clipboard", title: "Personal Errands", description: "Helping busy individuals complete daily errands stress-free.", subServices: ["Grocery Shopping", "Market Runs", "Pharmacy Pickup", "Laundry Pickup & Delivery", "Queue Assistance", "Home Supply Purchases"] },
    { id: "3", icon: "shopping-cart", title: "Shopping Assistance", description: "Market and supermarket shopping support for locals and foreigners.", subServices: ["Supermarket Shopping", "Local Market Shopping", "Personal Shopping Assistance", "Foreigners Shopping Guide", "Item Sourcing Assistance", "Bulk Purchase Assistance"] },
    { id: "4", icon: "credit-card", title: "Bill Payment & Pickup", description: "Reliable bill payment and pickup services.", subServices: ["Utility Bill Payments", "Electricity Bill Payment", "Water Bill Payment", "Internet Subscription Payment", "Package Pickup Services", "Store Pickup Assistance"] },
    { id: "5", icon: "briefcase", title: "Business Support Services", description: "Logistics and errand assistance for businesses.", subServices: ["Office Deliveries", "Document Dispatch", "Business Errands", "Client Pickup Assistance", "Office Supply Purchases", "Corporate Logistics Support"] },
    { id: "6", icon: "utensils", title: "Food Delivery", description: "Quick and reliable restaurant and meal delivery services.", subServices: ["Restaurant Food Delivery", "Fast Food Delivery", "Home Meal Delivery", "Drinks Delivery", "Group Order Delivery", "Office Lunch Delivery"] }
  ],
  pricing: [
    { id: "1", title: "Normal Delivery", price: "Starting from $7" },
    { id: "2", title: "Express Delivery", price: "$12–15" },
    { id: "3", title: "Waiting Charges", price: "Based on duration" }
  ],
  testimonials: [
    { id: "1", text: "Incredibly fast and professional! Highly recommend KIN Express.", author: "Marie K." },
    { id: "2", text: "They helped me settle in Kinshasa with ease.", author: "John D." },
    { id: "3", text: "Trustworthy riders and excellent communication.", author: "Sophie L." }
  ],
  faqs: [
    { id: "1", question: "How do I request a delivery?", answer: "Simply contact us via WhatsApp or our contact form." },
    { id: "2", question: "Which areas do you cover?", answer: "We cover all major municipalities in Kinshasa." },
    { id: "3", question: "How do payments work?", answer: "We accept mobile money and cash on delivery." },
    { id: "4", question: "Do you assist foreigners?", answer: "Yes, we specialize in helping expats and newcomers." },
    { id: "5", question: "How fast is delivery?", answer: "Normal delivery is within 2-4 hours. Express is under 1 hour." }
  ],
  contact: {
    whatsapp: "+243897314493",
    email: "info@kinexpresslogistics.com",
    phone: "+243 897 314 493",
    address: "Kinshasa, DRC",
    hours: "Mon - Sat: 8:00 AM - 6:00 PM"
  },
  messages: []
};

export async function getSiteData(includeMessages = false) {
  const url = import.meta.env.VITE_SUPABASE_URL || "https://placeholder.supabase.co";
  
  if (url === "https://placeholder.supabase.co") {
    return defaultData;
  }

  try {
    const [
      { data: websiteText },
      { data: services, error: servicesError },
      { data: pricing },
      { data: testimonials },
      { data: faqs },
      { data: contact_info },
      { data: service_requests }
    ] = await Promise.all([
      supabase.from('website_text').select('*').limit(1).maybeSingle(),
      supabase.from('services').select('*').order('sort_order', { ascending: true }),
      supabase.from('pricing').select('*').order('sort_order', { ascending: true }),
      supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
      supabase.from('faqs').select('*').order('sort_order', { ascending: true }),
      supabase.from('contact_info').select('*').limit(1).maybeSingle(),
      includeMessages ? supabase.from('service_requests').select('*').order('created_at', { ascending: true }) : Promise.resolve({ data: [] })
    ]);
    
    if (servicesError || !services || services.length === 0) {
       return defaultData;
    }

    return {
      websiteText: {
        heroTitle: websiteText?.hero_title || "",
        heroSubtitle: websiteText?.hero_subtitle || "",
        aboutMission: websiteText?.about_mission || "",
        aboutDescription: websiteText?.about_description || "",
      },
      services: (services || []).map(s => ({
        id: s.id,
        icon: s.icon,
        title: s.title,
        description: s.description,
        subServices: s.sub_services || [],
      })),
      pricing: (pricing || []).map(p => ({
        id: p.id,
        title: p.title,
        price: p.price
      })),
      testimonials: (testimonials || []).map(t => ({
        id: t.id,
        text: t.text,
        author: t.author
      })),
      faqs: (faqs || []).map(f => ({
        id: f.id,
        question: f.question,
        answer: f.answer
      })),
      contact: {
        whatsapp: contact_info?.whatsapp || "",
        email: contact_info?.email || "",
        phone: contact_info?.phone || "",
        address: contact_info?.address || "",
        hours: contact_info?.hours || ""
      },
      messages: (service_requests || []).map((r: any) => ({
        id: r.id,
        name: r.name,
        phone: r.phone,
        whatsapp: r.whatsapp || "",
        email: r.email || "",
        message: r.message,
        source: r.source || "",
        requestedService: r.requested_service || "",
        date: r.created_at
      }))
    };
  } catch (err) {
    console.error("Failed to load CMS data:", err);
    return defaultData;
  }
}
