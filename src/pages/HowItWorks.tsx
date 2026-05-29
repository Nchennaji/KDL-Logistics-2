import { Link } from "react-router-dom";
import { MessageSquare, FileText, UserCheck, PackageCheck } from "lucide-react";

export default function HowItWorks() {
  return (
    <div className="pt-24 pb-20">
      <div className="bg-brand-blue text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h1>
           <p className="text-xl text-gray-300 max-w-2xl mx-auto">A seamless, simple, and secure process from your request to successful completion.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
         
         <div className="space-y-16 lg:space-y-24">
            
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
               <div className="md:w-1/2 flex justify-center md:justify-end">
                  <div className="w-40 h-40 bg-orange-50 rounded-full flex items-center justify-center relative">
                     <div className="absolute -top-4 -left-4 w-12 h-12 bg-brand-orange text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-lg">1</div>
                     <MessageSquare className="w-16 h-16 text-brand-orange" />
                  </div>
               </div>
               <div className="md:w-1/2 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Contact Us</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Initiate a request by contacting us through our WhatsApp number or by filling out the contact form on our website.
                  </p>
               </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-8">
               <div className="md:w-1/2 flex justify-center md:justify-start">
                  <div className="w-40 h-40 bg-blue-50 rounded-full flex items-center justify-center relative">
                     <div className="absolute -top-4 -right-4 w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-lg">2</div>
                     <FileText className="w-16 h-16 text-brand-blue" />
                  </div>
               </div>
               <div className="md:w-1/2 text-center md:text-right">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Tell Us Your Request</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Provide the details: what needs to be delivered, purchased, or picked up. We'll give you a clear price and estimated time instantly.
                  </p>
               </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
               <div className="md:w-1/2 flex justify-center md:justify-end">
                  <div className="w-40 h-40 bg-orange-50 rounded-full flex items-center justify-center relative">
                     <div className="absolute -top-4 -left-4 w-12 h-12 bg-brand-orange text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-lg">3</div>
                     <UserCheck className="w-16 h-16 text-brand-orange" />
                  </div>
               </div>
               <div className="md:w-1/2 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Rider Assigned</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    We assign a trusted, verified company rider for your instruction. You will receive updates as they navigate the city to fulfill your request.
                  </p>
               </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-8">
               <div className="md:w-1/2 flex justify-center md:justify-start">
                  <div className="w-40 h-40 bg-blue-50 rounded-full flex items-center justify-center relative">
                     <div className="absolute -top-4 -right-4 w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-lg">4</div>
                     <PackageCheck className="w-16 h-16 text-brand-blue" />
                  </div>
               </div>
               <div className="md:w-1/2 text-center md:text-right">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Delivery Completed</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Payment is confirmed (via cash or mobile money). Your delivery or errand is successfully completed with full satisfaction guaranteed.
                  </p>
               </div>
            </div>

         </div>
         
         <div className="mt-24 text-center bg-gray-50 p-10 rounded-3xl border border-gray-100">
            <h3 className="text-2xl font-bold mb-6">Ready to make a request?</h3>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="bg-brand-blue text-white px-8 py-4 rounded-full font-bold hover:bg-opacity-90">
                Book Now
              </Link>
            </div>
         </div>
      </div>
    </div>
  );
}
