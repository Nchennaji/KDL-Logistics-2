import { useSiteData } from "../components/DataProvider";
import { Link } from "react-router-dom";
import { Info } from "lucide-react";

export default function Pricing() {
  const { data } = useSiteData();

  if (!data) return <div>Loading...</div>;

  return (
    <div className="pt-24 pb-20">
      <div className="bg-brand-blue text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-4xl md:text-5xl font-bold mb-4">Transparent Pricing</h1>
           <p className="text-xl text-gray-300 max-w-2xl mx-auto">Affordable rates for premium, reliable service in Kinshasa.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid md:grid-cols-3 gap-8 mb-16">
            {data.pricing.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl p-10 text-center shadow-lg border-2 border-transparent hover:border-brand-orange transition-colors">
                 <h3 className="text-2xl font-bold text-gray-800 mb-6">{item.title}</h3>
                 <div className="text-4xl font-bold text-brand-orange mb-8">{item.price}</div>
                 <hr className="mb-8 opacity-50" />
                 <Link to="/contact" className="w-full inline-block bg-gray-50 border border-gray-200 text-gray-800 font-medium px-6 py-3 rounded-full hover:bg-gray-100 transition-colors">
                   Inquire Details
                 </Link>
              </div>
            ))}
         </div>

         <div className="bg-blue-50 border border-blue-100 rounded-2xl p-8 flex items-start">
            <Info className="w-8 h-8 text-brand-blue shrink-0 mr-4 mt-1" />
            <div>
               <h4 className="text-xl font-bold text-gray-900 mb-2">Custom Requests & Business Support</h4>
               <p className="text-gray-700 leading-relaxed mb-4">
                 For customized errands, shopping assistance, or continuous business logistics support, pricing is dynamically tailored based on distance, time required, and task complexity. 
               </p>
               <p className="text-gray-700 font-bold">
                 Contact us directly for a quick, precise quote tailored to your exact needs.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
}
