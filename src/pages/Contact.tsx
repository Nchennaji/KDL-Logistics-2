import React, { useState } from "react";
import { useSiteData } from "../components/DataProvider";
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from "lucide-react";
import { supabase } from "../lib/supabase";

export default function Contact() {
  const { data } = useSiteData();
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [status, setStatus] = useState("");

  if (!data) return <div>Loading...</div>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    const messageText = `*New Contact Form Message*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Details:* ${formData.message}`;

    try {
      await supabase.from('service_requests').insert([{
        name: formData.name || "Unknown",
        phone: formData.phone || "Unknown",
        message: formData.message || "No details provided",
        source: "Contact Page",
      }]);
    } catch (err) {
      console.error(err);
    }
    
    setStatus("success");
    setFormData({ name: "", phone: "", message: "" });
    
    // Open WhatsApp
    const whatsappNum = data.contact.whatsapp.replace(/[^0-9]/g, '') || "243897314493";
    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="pt-24 pb-20">
      <div className="bg-brand-blue text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
           <p className="text-xl text-gray-300 max-w-2xl mx-auto">We are here to assist you with fast and reliable service.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
           
           {/* Contact Information */}
           <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Get In Touch</h2>
              
              <div className="space-y-8 mb-12">
                 <div className="flex items-start">
                    <div className="w-12 h-12 bg-orange-50 text-brand-orange rounded-full flex items-center justify-center shrink-0 mr-4">
                       <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-gray-900 mb-1">Our Location</h4>
                       <p className="text-gray-600 font-medium">{data.contact.address}</p>
                    </div>
                 </div>

                 <div className="flex items-start">
                    <div className="w-12 h-12 bg-orange-50 text-brand-orange rounded-full flex items-center justify-center shrink-0 mr-4">
                       <Phone className="w-5 h-5" />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-gray-900 mb-1">Phone Number</h4>
                       <p className="text-gray-600 font-medium">{data.contact.phone}</p>
                    </div>
                 </div>

                 <div className="flex items-start">
                    <div className="w-12 h-12 bg-orange-50 text-brand-orange rounded-full flex items-center justify-center shrink-0 mr-4">
                       <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-gray-900 mb-1">WhatsApp Chat</h4>
                       <p className="text-gray-600 font-medium">{data.contact.whatsapp}</p>
                    </div>
                 </div>

                 <div className="flex items-start">
                    <div className="w-12 h-12 bg-orange-50 text-brand-orange rounded-full flex items-center justify-center shrink-0 mr-4">
                       <Mail className="w-5 h-5" />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-gray-900 mb-1">Email Address</h4>
                       <p className="text-gray-600 font-medium">{data.contact.email}</p>
                    </div>
                 </div>

                 <div className="flex items-start">
                    <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center shrink-0 mr-4">
                       <Clock className="w-5 h-5" />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-gray-900 mb-1">Business Hours</h4>
                       <p className="text-gray-600 font-medium">{data.contact.hours}</p>
                    </div>
                 </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden flex items-center justify-center">
                 <div className="text-center p-4">
                   <MapPin className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                   <p className="text-gray-500 font-medium">Kinshasa Map Location</p>
                 </div>
              </div>
           </div>

           {/* Contact Form */}
           <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Send a Request</h3>
              <p className="text-gray-500 mb-8">Fill the form below and we will get back to you shortly.</p>
              
              {status === "success" && (
                <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 font-medium">
                  Message sent successfully! We will contact you soon.
                </div>
              )}
              {status === "error" && (
                <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 font-medium">
                  Failed to send message. Please try again or use WhatsApp.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input 
                      type="text" required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue focus:bg-white transition-colors"
                      placeholder="Enter your name"
                      value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                 </div>
                 
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone / WhatsApp Number</label>
                    <input 
                      type="tel" required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue focus:bg-white transition-colors"
                      placeholder="Enter your phone number"
                      value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                 </div>

                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Service Request Details</label>
                    <textarea 
                      required rows={5}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue focus:bg-white transition-colors resize-none"
                      placeholder="Tell us what you need delivered or picked up..."
                      value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                 </div>

                 <button 
                  type="submit" disabled={status === "submitting"}
                  className="w-full bg-brand-blue text-white font-bold py-4 rounded-xl hover:bg-opacity-90 transition-colors flex items-center justify-center disabled:opacity-70"
                 >
                    {status === "submitting" ? "Sending..." : "Submit Request"}
                    <Send className="w-5 h-5 ml-2" />
                 </button>
              </form>
           </div>
        </div>
      </div>
    </div>
  );
}
