import React, { useState } from "react";
import { Mail, User, Building, MessageSquare } from "lucide-react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Replace with real API
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", company: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0a1729] relative overflow-hidden">

      {/* Glow background */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/20 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-semibold tracking-tighter font-space-grotesk text-white">
            Let’s Build Smart Agriculture Together
          </h2>
          <p className="mt-4 text-zinc-400">
            Reach out for demos, partnerships or product inquiries
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* LEFT INFO PANEL */}
          <div className="space-y-6">

            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-white mb-2">
                📍 Head Office
              </h3>
              <p className="text-zinc-400 text-sm">
                Bhubaneswar, Odisha, India
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-white mb-2">
                🚀 What We Offer
              </h3>
              <p className="text-zinc-400 text-sm">
                Smart farming systems, IoT sensors, AI-powered agriculture solutions
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-white mb-2">
                📧 Email Support
              </h3>
              <p className="text-zinc-400 text-sm">
                sensorspine@gmail.com
              </p>
            </div>

          </div>

          {/* RIGHT FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-10 space-y-6"
          >

            {/* NAME */}
            <div className="relative">
              <User className="absolute left-4 top-5 text-zinc-400 w-5 h-5" />
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full bg-zinc-950 border border-white/10 focus:border-cyan-400 rounded-2xl pl-12 pr-4 py-4 outline-none transition"
              />
            </div>

            {/* COMPANY */}
            <div className="relative">
              <Building className="absolute left-4 top-5 text-zinc-400 w-5 h-5" />
              <input
                type="text"
                name="company"
                required
                value={formData.company}
                onChange={handleChange}
                placeholder="Company / Organization"
                className="w-full bg-zinc-950 border border-white/10 focus:border-cyan-400 rounded-2xl pl-12 pr-4 py-4 outline-none transition"
              />
            </div>

            {/* EMAIL */}
            <div className="relative">
              <Mail className="absolute left-4 top-5 text-zinc-400 w-5 h-5" />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full bg-zinc-950 border border-white/10 focus:border-cyan-400 rounded-2xl pl-12 pr-4 py-4 outline-none transition"
              />
            </div>

            {/* MESSAGE */}
            <div className="relative">
              <MessageSquare className="absolute left-4 top-5 text-zinc-400 w-5 h-5" />
              <textarea
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirement..."
                className="w-full bg-zinc-950 border border-white/10 focus:border-cyan-400 rounded-2xl pl-12 pr-4 py-4 outline-none transition resize-none"
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-cyan-400 to-emerald-400 hover:scale-[1.02] transition text-black py-4 text-lg font-semibold rounded-2xl flex items-center justify-center gap-3 shadow-lg"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : isSubmitted ? (
                <>✅ Message Sent</>
              ) : (
                <>Send Message →</>
              )}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;