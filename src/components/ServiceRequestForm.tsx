import React, { useState, useRef } from "react";
import { Service } from "../types";
import { Send, UploadCloud, MessageCircle, AlertCircle } from "lucide-react";
import { supabase } from "../lib/supabase";

interface ServiceRequestFormProps {
  service: Service;
  whatsappNum: string;
}

export default function ServiceRequestForm({ service, whatsappNum }: ServiceRequestFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    // Add service info
    data.requestedService = service.title;
    data.source = "Service Form";

    const messageText = `*New Service Request*\n\n` +
      `*Service:* ${service.title}\n` +
      `*Name:* ${data.fullName}\n` +
      `*Phone:* ${data.phone}\n` +
      `*Pickup:* ${data.pickup}\n` +
      `*Delivery:* ${data.delivery}\n` +
      `*Date:* ${data.date}\n` +
      `*Urgency:* ${data.urgency}\n` +
      (data.packageValue ? `*Package Value:* $${data.packageValue}\n` : '') +
      `*Details:* ${data.description}`;

    try {
      await supabase.from('service_requests').insert([{
        name: data.fullName || "Unknown",
        phone: data.phone || "Unknown",
        whatsapp: data.whatsapp || null,
        email: data.email || null,
        message: `Service: ${service.title}\nUrgency: ${data.urgency}\nPickup: ${data.pickup}\nDelivery: ${data.delivery}\nDetails: ${data.description}\n` + 
                 `Options: ${JSON.stringify(data)}`,
        source: data.source || "Service Form",
        requested_service: data.requestedService || null
      }]);
    } catch (err) {
      console.error(err);
    }
    
    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, '_blank');

    setStatus("success");
    if (formRef.current) formRef.current.reset();
  };

  const getCustomFields = () => {
    switch (service.title) {
      case "Delivery Services":
        return (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Package Type</label>
                <input name="packageType" type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="e.g. Documents, Electronics" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Package Size/Weight</label>
                <input name="packageSize" type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="e.g. 5kg, Small Box" />
              </div>
            </div>
            <div className="flex gap-6 mt-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input name="isFragile" type="checkbox" className="w-5 h-5 text-brand-orange rounded focus:ring-brand-orange" />
                <span className="text-gray-700 font-medium">Fragile Item</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input name="sameDay" type="checkbox" className="w-5 h-5 text-brand-orange rounded focus:ring-brand-orange" />
                <span className="text-gray-700 font-medium">Same-Day Delivery</span>
              </label>
            </div>
          </>
        );
      case "Personal Errands":
        return (
          <>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Errand Description / Shopping List</label>
              <textarea name="errandList" rows={3} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="List items or describe errand..."></textarea>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Estimated Waiting Time (if applicable)</label>
              <select name="waitingTime" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none">
                <option value="None">None</option>
                <option value="15-30 mins">15-30 mins</option>
                <option value="1-2 hours">1-2 hours</option>
                <option value="More than 2 hours">More than 2 hours</option>
              </select>
            </div>
          </>
        );
      case "Shopping Assistance":
        return (
          <>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Detailed Shopping List</label>
              <textarea name="shoppingList" rows={3} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Items to buy..."></textarea>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Store/Market</label>
                <input name="preferredStore" type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="e.g. Shoprite, Marché Central" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Estimate ($)</label>
                <input name="budget" type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Total estimated budget" />
              </div>
            </div>
          </>
        );
      case "Food Delivery":
        return (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Restaurant Name</label>
                <input name="restaurantName" type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Name of the restaurant" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Delivery Time</label>
                <input name="foodDeliveryTime" type="time" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Food Order Details</label>
              <textarea name="foodDetails" rows={3} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="List your exact meal order..."></textarea>
            </div>
          </>
        );
      case "Bill Payment & Pickup":
        return (
          <>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Bill Type</label>
                <input name="billType" type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Water, SNEL, Internet..." />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Amount</label>
                <input name="billAmount" type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Amount to pay" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Reference Number</label>
                <input name="referenceNumber" type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Account or Ref #" />
              </div>
            </div>
          </>
        );
      case "Business Support Services":
        return (
          <>
            <div className="grid md:grid-cols-2 gap-6">
               <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Business Name</label>
                <input name="businessName" type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Your company name" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Type of Assistance Needed</label>
                <input name="assistanceType" type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Logistics, Bulk Delivery..." />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Estimated Number of Deliveries</label>
              <input name="deliveryVolume" type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none" placeholder="e.g. 10 per week" />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  if (status === "success") {
    return (
      <div className="bg-green-50 rounded-3xl p-10 text-center border border-green-100">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex justify-center items-center mx-auto mb-6">
          <Send className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Request Sent Successfully!</h3>
        <p className="text-gray-600 text-lg mb-8">
          Thank you for choosing KIN Express Logistics. We have received your request and will process it immediately. Our team will contact you shortly.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button 
            onClick={() => setStatus("idle")} 
            className="bg-white border border-gray-300 text-gray-700 px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-colors"
          >
            Send Another Request
          </button>
          <a
            href={`https://wa.me/${whatsappNum}?text=I just submitted a request for ${service.title} on your website.`}
            target="_blank" rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold hover:opacity-90 transition-opacity flex items-center justify-center"
          >
            <MessageCircle className="w-5 h-5 mr-2" /> Follow up on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 mt-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 shadow-sm rounded">Request {service.title}</h2>
          <p className="text-gray-500">Fill out the details below for a fast response.</p>
        </div>
      </div>

      {status === "error" && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-8 flex items-start font-medium">
          <AlertCircle className="w-5 h-5 mr-3 shrink-0 mt-0.5" />
          There was an error submitting your request. Please try again or contact us via WhatsApp.
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
        
        {/* Core Personal Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
            <input name="fullName" type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg" placeholder="Enter your full name" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number <span className="text-red-500">*</span></label>
            <input name="phone" type="tel" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg" placeholder="Active phone number" />
          </div>
          <div>
             <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp Number (if different)</label>
             <input name="whatsapp" type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg" placeholder="WhatsApp number" />
          </div>
          <div>
             <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address (Optional)</label>
             <input name="email" type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg" placeholder="Email address" />
          </div>
        </div>

        <div className="h-px bg-gray-100 my-4"></div>

        {/* Location & Time */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Pickup Location / Start Point <span className="text-red-500">*</span></label>
            <input name="pickup" type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg" placeholder="Where should we start?" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Delivery Location / Destination <span className="text-red-500">*</span></label>
            <input name="delivery" type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg" placeholder="Where are we going?" />
          </div>
          <div>
             <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date <span className="text-red-500">*</span></label>
             <input name="date" type="date" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg" />
          </div>
          <div>
             <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Time</label>
             <input name="time" type="time" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg" />
          </div>
        </div>

        <div className="h-px bg-gray-100 my-4"></div>

        {/* Dynamic Fields for the Service */}
        <div className="space-y-6">
           <h3 className="text-xl font-bold mb-4">{service.title} Details</h3>
           {getCustomFields()}
        </div>

        <div className="h-px bg-gray-100 my-4"></div>

        {/* General Details & Upload */}
        <div className="space-y-6">
           <div>
             <label className="block text-sm font-semibold text-gray-700 mb-2">Detailed Description <span className="text-red-500">*</span></label>
             <textarea name="description" rows={4} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg resize-none" placeholder="Provide any extra context, instructions, or details here..."></textarea>
           </div>
           
           <div className="grid md:grid-cols-3 gap-6">
              <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-2">Urgency Level <span className="text-red-500">*</span></label>
                 <select name="urgency" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg font-medium">
                    <option value="Normal">Normal Delivery (2-4 hours)</option>
                    <option value="Express">Express Delivery (Under 1 hour)</option>
                    <option value="Emergency">Emergency / Immediate Dispatch</option>
                 </select>
              </div>
              <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-2">Value of Package ($)</label>
                 <input name="packageValue" type="number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none text-lg font-medium" placeholder="Value in $" />
              </div>
              <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Image / Document (Optional)</label>
                 <div className="relative cursor-pointer bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl py-3 px-4 hover:border-brand-blue transition-colors text-center hidden md:block w-full">
                    <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*,.pdf" />
                    <div className="flex items-center justify-center text-gray-500">
                       <UploadCloud className="w-5 h-5 mr-2" />
                       <span className="font-medium">Attach File / Photo</span>
                    </div>
                 </div>
                 {/* Mobile fallback input */}
                 <input type="file" className="md:hidden w-full px-2 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm" accept="image/*,.pdf" />
              </div>
           </div>
        </div>

        {/* Submit */}
        <div className="pt-6 flex flex-col md:flex-row items-center gap-6">
           <button 
             type="submit" 
             disabled={status === "submitting"}
             className="w-full md:flex-1 bg-brand-blue text-white py-4 px-8 rounded-xl font-bold text-lg hover:bg-opacity-90 shadow-lg disabled:opacity-75 flex items-center justify-center transition-all"
           >
              {status === "submitting" ? "Sending Request..." : "Submit Request Now"}
              <Send className="w-6 h-6 ml-3" />
           </button>
           <div className="text-gray-400 font-medium">OR</div>
           <a 
              href={`https://wa.me/${whatsappNum}?text=I am interested in making a request for ${service.title}.`}
              target="_blank" rel="noopener noreferrer"
              className="w-full md:w-auto bg-green-50 text-green-700 py-4 px-8 rounded-xl font-bold text-lg hover:bg-green-100 border border-green-200 flex items-center justify-center transition-all"
           >
              <MessageCircle className="w-6 h-6 mr-3" />
              WhatsApp Support
           </a>
        </div>
      </form>
    </div>
  );
}
