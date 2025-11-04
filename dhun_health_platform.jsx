import React, { useState } from "react";
import { motion } from "framer-motion";
import { HeartPulse, Activity, Mail, BarChart2, Stethoscope } from "lucide-react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function DhUnHybridOptimized() {
  const pages = ["home", "about", "tracker", "blog", "medicine", "contact"];
  const [page, setPage] = useState("home");

  const fallbackImg = "https://picsum.photos/600/400?health";
  const onImgError = (e) => {
    e.currentTarget.src = fallbackImg;
  };

  const sampleHealthData = [
    { date: 'Nov 1', bp: 118, hr: 72, mood: 7 },
    { date: 'Nov 2', bp: 122, hr: 75, mood: 6 },
    { date: 'Nov 3', bp: 130, hr: 80, mood: 5 },
    { date: 'Nov 4', bp: 125, hr: 78, mood: 7 },
    { date: 'Nov 5', bp: 115, hr: 70, mood: 8 },
  ];

  const blogs = [
    { title: "AI Revolution in Healthcare", desc: "How AI is transforming diagnostics and patient care.", img: fallbackImg },
    { title: "Building Healthy Habits with Data", desc: "Data-driven routines for consistent health gains.", img: fallbackImg },
    { title: "The Power of Preventive Medicine", desc: "Continuous tracking enables early detection.", img: fallbackImg },
    { title: "Personalized Nutrition Plans", desc: "Diet guidance tailored by AI insights.", img: fallbackImg },
    { title: "Mental Health Awareness", desc: "Daily mood check-ins reduce stress.", img: fallbackImg },
    { title: "Digital Doctor Consultations", desc: "Telemedicine simplifies access.", img: fallbackImg },
    { title: "Workplace Wellness Programs", desc: "Healthier teams, better outcomes.", img: fallbackImg },
    { title: "Smart Wearables in Health", desc: "Wearables + DhUn = proactive care.", img: fallbackImg },
    { title: "AI in Disease Prediction", desc: "ML models for chronic risk.", img: fallbackImg },
    { title: "Yoga for Desk Workers", desc: "Relieve stiffness in 10 minutes.", img: fallbackImg },
    { title: "Understanding Blood Reports", desc: "Basic markers to watch.", img: fallbackImg },
  ];

  const medicines = [
    { name: "Paracetamol 500mg", desc: "Used to reduce fever and relieve pain.", img: "https://images.unsplash.com/photo-1600172454284-9343d03d88e2?auto=format&fit=crop&w=700&q=50" },
    { name: "Vitamin C Tablets", desc: "Boosts immunity and skin health.", img: "https://images.unsplash.com/photo-1615486364363-3b62d27b7425?auto=format&fit=crop&w=700&q=50" },
    { name: "Antacid Suspension", desc: "Relieves acidity and heartburn.", img: "https://images.unsplash.com/photo-1615485290181-799a8a7310f0?auto=format&fit=crop&w=700&q=50" },
    { name: "Ayurvedic Digestive Powder", desc: "Improves digestion and reduces bloating.", img: "https://images.unsplash.com/photo-1582719478173-2f1a7b27df62?auto=format&fit=crop&w=700&q=50" },
    { name: "Multivitamin Capsules", desc: "Supports daily energy and wellness.", img: "https://images.unsplash.com/photo-1576618148400-f54bed99fc2a?auto=format&fit=crop&w=700&q=50" },
  ];

  return (
    <div className="min-h-screen font-sans text-gray-800">
      {/* HEADER */}
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-blue-700 flex items-center gap-2">
          <HeartPulse className="text-blue-600 animate-pulse" /> DhUn
        </h1>
        <nav className="space-x-4">
          {pages.map((p) => (
            <button key={p} onClick={() => setPage(p)} className={`font-semibold transition-all ${page === p ? "text-blue-600 scale-105" : "text-gray-600 hover:text-blue-500"}`}>{p[0].toUpperCase() + p.slice(1)}</button>
          ))}
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {/* HOME */}
        {page === "home" && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative text-center py-24 rounded-xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1609949946386-6c7d49a43e83?auto=format&fit=crop&w=1000&q=45" alt="health bg" className="absolute inset-0 w-full h-full object-cover opacity-30" onError={onImgError} />
            <div className="relative z-10">
              <h2 className="text-5xl font-extrabold text-blue-700 drop-shadow-lg">AI-Powered Wellness for a Healthier Tomorrow</h2>
              <p className="text-lg text-gray-800 max-w-2xl mx-auto mt-6">At DhUn, we combine artificial intelligence with human empathy to create a future where every individual can monitor, predict, and improve their well-being effortlessly.</p>
              <div className="flex justify-center mt-8 gap-4">
                <button onClick={() => setPage("tracker")} className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-transform hover:scale-105">Start Tracking</button>
                <button onClick={() => setPage("about")} className="px-6 py-3 bg-white text-blue-700 border border-blue-600 rounded-full hover:bg-blue-50 transition-transform hover:scale-105">Our Vision</button>
              </div>
            </div>
          </motion.section>
        )}

        {/* ABOUT */}
        {page === "about" && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">About DhUn</h2>
            <p>DhUn simplifies healthcare management through AI-driven analysis and early prediction. Our mission is to bridge data with human insight.</p>
            <div className="grid md:grid-cols-3 gap-4 bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl">
              {[{ name: "Krish Budhraja", role: "Founder", qual: "BBA in BFSI, AI Enthusiast", exp: "2+ years in business innovation" },
                { name: "Harsh Sharma", role: "Co-Founder", qual: "MBA - Healthcare Analytics", exp: "Worked on digital health ecosystems" },
                { name: "Amit Kumar", role: "Managing Director", qual: "PhD in AI Systems", exp: "10 years in research & leadership" },
                { name: "Mayank Sharma", role: "CFO", qual: "CA - Financial Structuring", exp: "Expert in healthcare financial planning" },
                { name: "Mayank Yadav", role: "CEO", qual: "MBA - Strategic Management", exp: "8 years in corporate leadership" }].map((m, i) => (
                  <div key={i} className="bg-white shadow-md rounded-xl p-4 text-center">
                    <img src={fallbackImg} alt={m.name} className="w-20 h-20 rounded-full mx-auto mb-3 object-cover" />
                    <h3 className="font-bold text-blue-700">{m.name}</h3>
                    <p className="text-sm text-gray-500">{m.role}</p>
                    <p className="text-sm">{m.qual}</p>
                    <p className="text-xs text-gray-500">{m.exp}</p>
                  </div>
                ))}
            </div>
          </motion.section>
        )}

        {/* TRACKER */}
        {page === "tracker" && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white shadow-lg p-6 rounded-xl">
            <h2 className="text-3xl font-bold text-blue-700 mb-4 flex items-center gap-2"><Activity /> Individual Health Dashboard</h2>
            <p className="text-gray-600 mb-6">Sample user: <b>Riya Mehta</b>, Age 28 — weekly overview.</p>
            <table className="w-full border mb-6 text-sm">
              <thead className="bg-blue-50"><tr><th className="border px-2 py-1">Date</th><th className="border px-2 py-1">Blood Pressure</th><th className="border px-2 py-1">Heart Rate</th><th className="border px-2 py-1">Mood</th></tr></thead>
              <tbody>{sampleHealthData.map((r, i) => (<tr key={i}><td className="border px-2 py-1">{r.date}</td><td className="border px-2 py-1">{r.bp}</td><td className="border px-2 py-1">{r.hr}</td><td className="border px-2 py-1">{r.mood}</td></tr>))}</tbody>
            </table>
            <ResponsiveContainer width="100%" height={250}><LineChart data={sampleHealthData}><Line type="monotone" dataKey="bp" stroke="#2563eb" /><Line type="monotone" dataKey="hr" stroke="#f97316" /><CartesianGrid stroke="#ccc" /><XAxis dataKey="date" /><YAxis /><Tooltip /></LineChart></ResponsiveContainer>
          </motion.section>
        )}

        {/* BLOG */}
        {page === "blog" && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Healthcare Knowledge Hub</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((b, i) => (
                <motion.div key={i} className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all" whileHover={{ scale: 1.02 }}>
                  <img src={b.img} alt={b.title} className="h-40 w-full object-cover" onError={onImgError} />
                  <div className="p-5">
                    <h3 className="font-bold text-blue-700 mb-2">{b.title}</h3>
                    <p className="text-sm text-gray-600">{b.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* MEDICINE */}
        {page === "medicine" && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Medicines & Tests</h2>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1611691543311-9b32e90a7b9d?auto=format&fit=crop&w=1000&q=45" alt="medicine bg" className="absolute inset-0 w-full h-full object-cover opacity-15 rounded-xl" onError={onImgError} />
              <div className="relative grid md:grid-cols-2 gap-6 p-6">
                {medicines.map((m, i) => (
                  <motion.div key={i} className="p-4 bg-white bg-opacity-95 rounded-xl shadow-md hover:shadow-xl transition" whileHover={{ scale: 1.03 }}>
                    <img src={m.img} alt={m.name} className="w-full h-40 object-cover rounded-md mb-3" onError={onImgError} />
                    <h3 className="font-bold text-blue-700">{m.name}</h3>
                    <p className="text-sm text-gray-600">{m.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* CONTACT */}
        {page === "contact" && (
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-3xl font-bold text-blue-700 mb-4 flex items-center gap-2"><Mail /> Contact Us</h2>
            <p className="text-gray-600 mb-4">We’d love to hear from you.</p>
            <div className="bg-white p-4 rounded-xl shadow-md space-y-3">
              <input placeholder="Full Name" className="border rounded p-2 w-full" />
              <input placeholder="Email" className="border rounded p-2 w-full" />
              <textarea rows={3} placeholder="Message" className="border rounded p-2 w-full"></textarea>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Send Message</button>
            </div>
          </motion.section>
        )}
      </main>

      <footer className="text-center py-6 bg-blue-50 text-gray-600 mt-10 border-t">© 2025 DhUn Health | Empowering Smarter Wellness Decisions</footer>
    </div>
  );
}
