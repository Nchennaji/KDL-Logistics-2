import { useSiteData } from "../components/DataProvider";
import { Link } from "react-router-dom";
import { Shield, Target, Users, ArrowRight } from "lucide-react";
import heroImg from "../assets/images/kin_express_rider_1780840431895.png";

export default function About() {
  const { data } = useSiteData();

  if (!data) return <div>Loading...</div>;

  return (
    <div className="pt-24 pb-20">
      
      {/* Hero Section Page */}
      <div className="bg-brand-blue text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h1 className="text-4xl md:text-5xl font-bold mb-4">About KIN Express Logistics</h1>
           <p className="text-xl text-gray-300 max-w-2xl">Understanding our mission to simplify deliveries and errands in Kinshasa.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Target className="text-brand-orange w-8 h-8 mr-3" /> 
              Our Mission
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {data.websiteText.aboutMission}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {data.websiteText.aboutDescription}
            </p>
            
            <div className="bg-orange-50 border-l-4 border-brand-orange p-6 rounded-r-lg">
              <p className="text-gray-800 font-medium italic">
                "We bridge the gap for busy locals, foreigners, expatriates, and growing businesses by ensuring trustworthy and timely delivery."
              </p>
            </div>
          </div>
          
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px]">
            <img src={heroImg} alt="KIN Express Logistics Professional" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-brand-blue/20 mix-blend-multiply"></div>
          </div>
        </div>

        {/* The Problem We Solve */}
        <div className="bg-gray-50 rounded-3xl p-10 lg:p-16 mb-20 text-center">
           <h2 className="text-3xl font-bold text-gray-900 mb-8">Solving Kinshasa's Logistics Challenges</h2>
           
           <div className="grid md:grid-cols-3 gap-8">
             <div className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="w-16 h-16 bg-blue-50 text-brand-blue rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-3">Trust Deficit</h3>
                <p className="text-gray-600">We verify all our riders and employ a strict code of conduct, bringing absolute trust to errands and deliveries.</p>
             </div>
             
             <div className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="w-16 h-16 bg-orange-50 text-brand-orange rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <ArrowRight className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-3">Traffic Navigation</h3>
                <p className="text-gray-600">Kinshasa traffic can be unpredictable. Our motorcycle fleet bypasses the gridlock to deliver on time, every time.</p>
             </div>

             <div className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="w-16 h-16 bg-blue-50 text-brand-blue rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-3">Support for Newcomers</h3>
                <p className="text-gray-600">Navigating local markets or understanding the city is hard for expats. We act as your trusted local guide mapped to a delivery service.</p>
             </div>
           </div>
        </div>
        
        {/* CTA */}
        <div className="text-center">
          <Link to="/contact" className="inline-block bg-brand-blue text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 shadow-lg">
            Get in Touch With Us
          </Link>
        </div>
      </div>
    </div>
  );
}
