import React, { useEffect } from "react";
import { useSiteData } from "../components/DataProvider";
import { Link, useSearchParams } from "react-router-dom";
import { MessageCircle, ArrowRight, Package, Clipboard, ShoppingCart, CreditCard, Briefcase, Utensils, CheckCircle, ArrowLeft } from "lucide-react";
import { Service } from "../types";
import ServiceRequestForm from "../components/ServiceRequestForm";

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
    { bg: "bg-sky-50/40 hover:bg-sky-50", border: "border-sky-100 hover:border-sky-300", iconBg: "bg-sky-100 text-sky-600 group-hover:bg-sky-500 group-hover:text-white", textHover: "group-hover:text-sky-700", button: "bg-sky-500 hover:bg-sky-600 text-white" },
    { bg: "bg-orange-50/40 hover:bg-orange-50", border: "border-orange-100 hover:border-orange-300", iconBg: "bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white", textHover: "group-hover:text-orange-700", button: "bg-orange-500 hover:bg-orange-600 text-white" },
    { bg: "bg-indigo-50/40 hover:bg-indigo-50", border: "border-indigo-100 hover:border-indigo-300", iconBg: "bg-indigo-100 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white", textHover: "group-hover:text-indigo-700", button: "bg-indigo-500 hover:bg-indigo-600 text-white" },
    { bg: "bg-amber-50/40 hover:bg-amber-50", border: "border-amber-100 hover:border-amber-300", iconBg: "bg-amber-100 text-amber-600 group-hover:bg-amber-500 group-hover:text-white", textHover: "group-hover:text-amber-700", button: "bg-amber-500 hover:bg-amber-600 text-white" },
    { bg: "bg-teal-50/40 hover:bg-teal-50", border: "border-teal-100 hover:border-teal-300", iconBg: "bg-teal-100 text-teal-600 group-hover:bg-teal-500 group-hover:text-white", textHover: "group-hover:text-teal-700", button: "bg-teal-500 hover:bg-teal-600 text-white" },
    { bg: "bg-rose-50/40 hover:bg-rose-50", border: "border-rose-100 hover:border-rose-300", iconBg: "bg-rose-100 text-rose-600 group-hover:bg-rose-500 group-hover:text-white", textHover: "group-hover:text-rose-700", button: "bg-rose-500 hover:bg-rose-600 text-white" },
  ];
  return styles[index % styles.length];
};

export default function Services() {
  const { data } = useSiteData();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get('id');

  const selectedService = data?.services.find(s => s.id === selectedId) || null;

  const setSelectedService = (svc: Service | null) => {
    if (svc) {
      setSearchParams({ id: svc.id });
    } else {
      setSearchParams({});
    }
  };

  useEffect(() => {
    if (selectedId) {
      window.scrollTo(0, 0);
    }
  }, [selectedId]);

  if (!data) return <div>Loading...</div>;

  if (selectedService) {
    return (
       <div className="pt-24 pb-20 fade-in">
         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <button 
              onClick={() => setSelectedService(null)} 
              className="flex items-center text-brand-blue font-bold mb-6 hover:text-brand-orange transition-colors"
            >
               <ArrowLeft className="w-5 h-5 mr-2" /> Back to all services
            </button>
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                {/* Header */}
                <div className="bg-brand-blue text-white p-10 flex flex-col md:flex-row items-center gap-6">
                    <div className="w-20 h-20 bg-white/10 rounded-full flex justify-center items-center shrink-0">
                       {getIconComponent(selectedService.icon)}
                    </div>
                    <div className="text-center md:text-left">
                       <h1 className="text-3xl font-bold mb-2">{selectedService.title}</h1>
                       <p className="text-gray-300 text-lg">{selectedService.description}</p>
                    </div>
                </div>
                {/* Content */}
                <div className="p-8 md:p-10">
                   <h2 className="text-2xl font-bold mb-6">Included Services:</h2>
                   <div className="grid md:grid-cols-2 gap-4 mb-10">
                      {selectedService.subServices?.map((sub, i) => (
                         <div key={i} className="flex items-center bg-gray-50 border border-gray-100 p-4 rounded-xl shadow-sm hover:border-brand-orange transition-colors">
                            <CheckCircle className="text-brand-orange w-6 h-6 mr-3 shrink-0" />
                            <span className="font-medium text-gray-800">{sub}</span>
                         </div>
                      ))}
                      {(!selectedService.subServices || selectedService.subServices.length === 0) && (
                         <div className="text-gray-500 italic">Sub-services are fully customized for this category. Contact us for details.</div>
                      )}
                   </div>
                   
                   {/* Full Request Form for Selected Service */}
                   <ServiceRequestForm service={selectedService} whatsappNum={data.contact.whatsapp.replace(/[^0-9]/g, '')} />
                </div>
            </div>
         </div>
       </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <div className="bg-brand-blue text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
           <p className="text-xl text-gray-300 max-w-2xl mx-auto">Comprehensive delivery, errand, and logistics solutions tailored for the heart of Kinshasa.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-10">
        <h2 className="text-3xl font-bold mb-8">What We Offer</h2>
        <div className="w-24 h-1 bg-brand-orange mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 text-left">
          {data.services.map((service: Service, index: number) => {
            const style = getCardStyle(index);
            return (
            <div 
               key={service.id} 
               onClick={() => setSelectedService(service)}
               className={`border text-center shadow-sm rounded-3xl p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-pointer group ${style.bg} ${style.border}`}
            >
               <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors duration-300 ${style.iconBg}`}>
                 {getIconComponent(service.icon)}
               </div>
               <h3 className={`text-2xl font-bold text-gray-900 mb-4 transition-colors ${style.textHover}`}>{service.title}</h3>
               <p className="text-gray-700 font-medium mb-8 h-20">{service.description}</p>
               
               <div className="h-px w-full bg-gray-200/60 mb-6"></div>
               
               <button 
                  className={`w-full inline-flex justify-center items-center px-6 py-3 font-bold rounded-full transition-colors shadow-sm ${style.button}`}
               >
                 View Services <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          )})}
        </div>
      </div>
    </div>
  );
}
