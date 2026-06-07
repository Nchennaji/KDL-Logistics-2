import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Home, Settings, LogOut, Save, MessageSquare, LayoutDashboard, Truck, Edit3 } from "lucide-react";
import { supabase } from "../../lib/supabase";
import { getSiteData } from "../../lib/api";

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    if (!token) {
      navigate("/admin");
      return;
    }
    fetchData();
  }, [token, navigate]);

  const fetchData = async () => {
    try {
      const d = await getSiteData(true);
      setData(d);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (data.websiteText) {
        await supabase.from('website_text').update({
          hero_title: data.websiteText.heroTitle,
          hero_subtitle: data.websiteText.heroSubtitle,
          about_mission: data.websiteText.aboutMission,
          about_description: data.websiteText.aboutDescription
        }).eq('id', 1);
      }
      if (data.contact) {
        await supabase.from('contact_info').update({
          whatsapp: data.contact.whatsapp,
          email: data.contact.email,
          phone: data.contact.phone,
          address: data.contact.address,
          hours: data.contact.hours
        }).eq('id', 1);
      }
      if (data.services && Array.isArray(data.services)) {
        for (const svc of data.services) {
          await supabase.from('services').update({
            title: svc.title,
            description: svc.description
          }).eq('id', svc.id);
        }
      }
      alert("Data saved successfully!");
    } catch (e) {
      console.error(e);
      alert("Error saving data");
    } finally {
      setSaving(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin");
  };

  if (loading) return <div className="h-screen flex items-center justify-center bg-gray-50"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-blue"></div></div>;

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <div className="w-64 bg-brand-blue text-white flex flex-col hidden md:flex">
         <div className="p-6">
            <h2 className="text-2xl font-bold">KIN Express Admin</h2>
         </div>
         <nav className="flex-1 px-4 space-y-2 mt-4">
            <button onClick={() => setActiveTab("overview")} className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors ${activeTab === "overview" ? "bg-white/10" : "hover:bg-white/5"}`}>
               <LayoutDashboard className="w-5 h-5 mr-3 text-brand-orange" /> Overview
            </button>
            <button onClick={() => setActiveTab("content")} className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors ${activeTab === "content" ? "bg-white/10" : "hover:bg-white/5"}`}>
               <Edit3 className="w-5 h-5 mr-3 text-brand-orange" /> Edit Text
            </button>
            <button onClick={() => setActiveTab("services")} className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors ${activeTab === "services" ? "bg-white/10" : "hover:bg-white/5"}`}>
               <Truck className="w-5 h-5 mr-3 text-brand-orange" /> Services
            </button>
            <button onClick={() => setActiveTab("contact")} className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors ${activeTab === "contact" ? "bg-white/10" : "hover:bg-white/5"}`}>
               <Settings className="w-5 h-5 mr-3 text-brand-orange" /> Settings
            </button>
            <button onClick={() => setActiveTab("messages")} className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors ${activeTab === "messages" ? "bg-white/10" : "hover:bg-white/5"}`}>
               <MessageSquare className="w-5 h-5 mr-3 text-brand-orange" /> Requests
            </button>
         </nav>
         <div className="p-4 border-t border-white/10 space-y-2">
            <Link to="/" className="flex items-center px-4 py-2 text-gray-300 hover:text-white transition-colors">
               <Home className="w-5 h-5 mr-3" /> View Site
            </Link>
            <button onClick={logout} className="w-full flex items-center px-4 py-2 text-red-400 hover:text-red-300 transition-colors">
               <LogOut className="w-5 h-5 mr-3" /> Logout
            </button>
         </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
         <header className="bg-white border-b border-gray-200 px-8 py-5 flex justify-between items-center sticky top-0 z-10">
            <h1 className="text-2xl font-bold text-gray-900 capitalize">{activeTab}</h1>
            <button 
              onClick={handleSave} disabled={saving}
              className="bg-brand-orange text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-500 transition-colors flex items-center disabled:opacity-70"
            >
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : "Save Changes"}
            </button>
         </header>
         
         <main className="p-8">
            {activeTab === "overview" && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                   <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                     <div className="text-gray-500 mb-2">Total Service Types</div>
                     <div className="text-4xl font-bold text-brand-blue">{data?.services.length}</div>
                   </div>
                   <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                     <div className="text-gray-500 mb-2">Total Requests</div>
                     <div className="text-4xl font-bold text-brand-blue">{data?.messages?.length || 0}</div>
                   </div>
                   <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                     <div className="text-gray-500 mb-2">Active Testimonials</div>
                     <div className="text-4xl font-bold text-brand-blue">{data?.testimonials.length}</div>
                   </div>
                </div>
              </div>
            )}

            {activeTab === "content" && data && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-4xl">
                 <h3 className="text-lg font-bold mb-6">Website Copy</h3>
                 <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Hero Title</label>
                      <input 
                        className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-brand-blue" 
                        value={data.websiteText.heroTitle}
                        onChange={(e) => setData({...data, websiteText: {...data.websiteText, heroTitle: e.target.value}})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Hero Subtitle</label>
                      <textarea 
                        className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-brand-blue" rows={3}
                        value={data.websiteText.heroSubtitle}
                        onChange={(e) => setData({...data, websiteText: {...data.websiteText, heroSubtitle: e.target.value}})}
                      ></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">About Mission</label>
                      <textarea 
                        className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-brand-blue" rows={3}
                        value={data.websiteText.aboutMission}
                        onChange={(e) => setData({...data, websiteText: {...data.websiteText, aboutMission: e.target.value}})}
                      ></textarea>
                    </div>
                 </div>
              </div>
            )}

            {activeTab === "services" && data && (
               <div className="grid grid-cols-1 gap-6 max-w-4xl">
                  {data.services.map((svc: any, index: number) => (
                    <div key={svc.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex gap-4">
                       <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-lg flex items-center justify-center shrink-0">
                         {svc.icon}
                       </div>
                       <div className="flex-1">
                          <input 
                            className="w-full font-bold text-lg border-b border-gray-200 focus:border-brand-blue outline-none mb-2 pb-1"
                            value={svc.title}
                            onChange={(e) => {
                              const newSvc = [...data.services];
                              newSvc[index].title = e.target.value;
                              setData({...data, services: newSvc});
                            }}
                          />
                          <textarea 
                            className="w-full text-gray-600 bg-gray-50 p-2 rounded outline-none" rows={2}
                            value={svc.description}
                            onChange={(e) => {
                              const newSvc = [...data.services];
                              newSvc[index].description = e.target.value;
                              setData({...data, services: newSvc});
                            }}
                          ></textarea>
                       </div>
                    </div>
                  ))}
               </div>
            )}

            {activeTab === "contact" && data && (
               <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-4xl">
                 <h3 className="text-lg font-bold mb-6">Contact Information</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">WhatsApp Number</label>
                      <input 
                        className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-brand-blue" 
                        value={data.contact.whatsapp}
                        onChange={(e) => setData({...data, contact: {...data.contact, whatsapp: e.target.value}})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email</label>
                      <input 
                        className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-brand-blue" 
                        value={data.contact.email}
                        onChange={(e) => setData({...data, contact: {...data.contact, email: e.target.value}})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Phone</label>
                      <input 
                        className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-brand-blue" 
                        value={data.contact.phone}
                        onChange={(e) => setData({...data, contact: {...data.contact, phone: e.target.value}})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Address</label>
                      <input 
                        className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-brand-blue" 
                        value={data.contact.address}
                        onChange={(e) => setData({...data, contact: {...data.contact, address: e.target.value}})}
                      />
                    </div>
                 </div>
               </div>
            )}

            {activeTab === "messages" && data && (
               <div className="space-y-4 max-w-5xl">
                 {data.messages && data.messages.length > 0 ? (
                   data.messages.slice().reverse().map((msg: any) => (
                     <div key={msg.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-start mb-4">
                           <div>
                             <h4 className="font-bold text-lg">{msg.name}</h4>
                             <p className="text-gray-500 text-sm">{msg.phone}</p>
                           </div>
                           <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded">{new Date(msg.date).toLocaleString()}</span>
                        </div>
                        <p className="text-gray-700 bg-blue-50/50 p-4 rounded-lg">{msg.message}</p>
                     </div>
                   ))
                 ) : (
                   <div className="text-center bg-white p-12 rounded-2xl border border-gray-100 text-gray-500">
                     No requests or messages yet.
                   </div>
                 )}
               </div>
            )}
         </main>
      </div>
    </div>
  );
}
