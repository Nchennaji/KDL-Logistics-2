import { Link } from "react-router-dom";
import { useSiteData } from "../components/DataProvider";
import { CheckCircle, ShieldCheck, MapPin, Zap, ArrowRight, Package, ShoppingCart, Briefcase, Clipboard, Utensils, CreditCard } from "lucide-react";
import heroImg from "../assets/images/kin_express_rider_1780840431895.png";
import { Service } from "../types";

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'box': return <Package className="w-8 h-8" />;
    case 'clipboard': return <Clipboard className="w-8 h-8" />;
    case 'shopping-cart': return <ShoppingCart className="w-8 h-8" />;
    case 'credit-card': return <CreditCard className="w-8 h-8" />;
    case 'briefcase': return <Briefcase className="w-8 h-8" />;
    case 'utensils': return <Utensils className="w-8 h-8" />;
    default: return <Package className="w-8 h-8" />;
  }
};

const getCardStyle = (index: number) => {
  const styles = [
    { bg: "bg-sky-50/30 hover:bg-sky-50", border: "border-sky-100 hover:border-sky-300", iconBg: "bg-sky-100 text-sky-600 group-hover:bg-sky-500 group-hover:text-white", textHover: "group-hover:text-sky-700", button: "text-sky-600" },
    { bg: "bg-orange-50/30 hover:bg-orange-50", border: "border-orange-100 hover:border-orange-300", iconBg: "bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white", textHover: "group-hover:text-orange-700", button: "text-orange-600" },
    { bg: "bg-indigo-50/30 hover:bg-indigo-50", border: "border-indigo-100 hover:border-indigo-300", iconBg: "bg-indigo-100 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white", textHover: "group-hover:text-indigo-700", button: "text-indigo-600" },
    { bg: "bg-amber-50/30 hover:bg-amber-50", border: "border-amber-100 hover:border-amber-300", iconBg: "bg-amber-100 text-amber-600 group-hover:bg-amber-500 group-hover:text-white", textHover: "group-hover:text-amber-700", button: "text-amber-600" },
    { bg: "bg-teal-50/30 hover:bg-teal-50", border: "border-teal-100 hover:border-teal-300", iconBg: "bg-teal-100 text-teal-600 group-hover:bg-teal-500 group-hover:text-white", textHover: "group-hover:text-teal-700", button: "text-teal-600" },
    { bg: "bg-rose-50/30 hover:bg-rose-50", border: "border-rose-100 hover:border-rose-300", iconBg: "bg-rose-100 text-rose-600 group-hover:bg-rose-500 group-hover:text-white", textHover: "group-hover:text-rose-700", button: "text-rose-600" },
  ];
  return styles[index % styles.length];
};

export default function Home() {
  const { data } = useSiteData();

  if (!data) return <div className="h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-blue"></div></div>;

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative h-screen min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImg} alt="KIN Express Logistics Delivery Rider" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-blue/75 md:bg-brand-blue/60 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {data.websiteText.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              {data.websiteText.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="bg-brand-orange text-white text-center px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-500 transition-colors shadow-lg flex items-center justify-center group">
                Book a Delivery
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href={`https://wa.me/${data.contact.whatsapp.replace(/[^0-9]/g, '')}`} 
                target="_blank" rel="noopener noreferrer"
                className="bg-white text-brand-blue text-center px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition-colors shadow-lg"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST HIGHLIGHTS */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center p-4">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-brand-blue mb-4">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-900">Fast Delivery</h3>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-brand-orange mb-4">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-900">Trusted Riders</h3>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-brand-blue mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-900">Secure Transactions</h3>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-brand-orange mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-900">English & French Support</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-brand-orange mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.services.map((service: Service, index: number) => {
              const style = getCardStyle(index);
              return (
              <Link to={`/services?id=${service.id}`} key={service.id} className={`rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border group text-left block ${style.bg} ${style.border}`}>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 ${style.iconBg}`}>
                  {getIconComponent(service.icon)}
                </div>
                <h3 className={`text-xl font-bold text-gray-900 mb-3 transition-colors ${style.textHover}`}>{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className={`flex items-center font-bold ${style.button}`}>
                  View Services <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            )})}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                 <img src={heroImg} alt="Logistics Professional" className="w-full h-auto object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 to-transparent"></div>
                 <div className="absolute bottom-6 left-6 text-white font-semibold text-xl">
                   Professional & Verify
                 </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Choose KIN Express Logistics?</h2>
              <div className="w-20 h-1 bg-brand-orange mb-8"></div>
              
              <ul className="space-y-6">
                {[
                  "Trusted & Verified Riders",
                  "Fast Motorcycle Delivery",
                  "Customer-Focused Support",
                  "Reliable Communication",
                  "Affordable Pricing",
                  "Support for Foreigners & Expats"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-brand-orange mr-4 shrink-0" />
                    <span className="text-lg text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-10">
                <Link to="/about" className="text-brand-blue font-semibold hover:text-brand-orange flex items-center">
                  Learn more about our mission
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* 5. HOW IT WORKS */}
       <section className="py-20 bg-brand-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
             <div className="w-24 h-1 bg-brand-orange mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line (hidden on mobile) */}
            <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-white/20 z-0"></div>
            
            {[
              { id: 1, title: "Contact Us", desc: "Reach out via WhatsApp or our Contact Form." },
              { id: 2, title: "Tell Us Your Request", desc: "Share details of your delivery or errand." },
              { id: 3, title: "Rider Assigned", desc: "We dispatch a trusted rider to handle your task." },
              { id: 4, title: "Completion", desc: "Your task is securely completely and confirmed." }
            ].map((step) => (
               <div key={step.id} className="relative z-10 flex flex-col items-center text-center">
                 <div className="w-24 h-24 bg-brand-orange rounded-full flex items-center justify-center text-3xl font-bold shadow-lg mb-6 border-4 border-brand-blue">
                   {step.id}
                 </div>
                 <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                 <p className="text-gray-300">{step.desc}</p>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRICING PREVIEW */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
             <div className="w-24 h-1 bg-brand-orange mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
             {data.pricing.map((item) => (
               <div key={item.id} className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 hover:border-brand-orange transition-colors">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{item.title}</h3>
                  <div className="text-3xl font-bold text-brand-orange mb-6">{item.price}</div>
                  <hr className="mb-6 opacity-50" />
                  <Link to="/contact" className="text-brand-blue font-medium hover:underline">Request exactly</Link>
               </div>
             ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">Contact us for detailed pricing and customized requests.</p>
            <Link to="/pricing" className="inline-block bg-brand-blue text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90">View More Detail</Link>
          </div>
        </div>
      </section>
      
      {/* 7. TESTIMONIALS */}
       <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
             <div className="w-24 h-1 bg-brand-orange mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.testimonials.map((test) => (
              <div key={test.id} className="bg-gray-50 p-8 rounded-2xl relative">
                <div className="text-brand-orange text-6xl font-serif absolute top-4 left-6 opacity-20">"</div>
                <p className="text-gray-700 italic mb-6 relative z-10 pt-4">"{test.text}"</p>
                <div className="font-bold text-gray-900 flex justify-between items-center">
                  <span>- {test.author}</span>
                  <div className="flex text-yellow-400">
                    <CheckCircle className="w-5 h-5 fill-current" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
       </section>

      {/* 8. FAQ SECTION */}
       <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
             <div className="w-24 h-1 bg-brand-orange mx-auto"></div>
          </div>
          <div className="space-y-6">
            {data.faqs.map((faq: any) => (
               <div key={faq.id} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                 <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start">
                   <span className="text-brand-orange mr-3">Q.</span>
                   {faq.question}
                 </h3>
                 <p className="text-gray-600 pl-8 leading-relaxed">
                   <span className="text-brand-blue font-bold mr-2">A.</span>
                   {faq.answer}
                 </p>
               </div>
            ))}
          </div>
        </div>
       </section>

    </div>
  );
}
