import { useState, type FormEvent } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Copy, 
  Check, 
  Send
} from 'lucide-react';
import { CV_DATA } from '../data/projectsData';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Job Opportunity / Portfolio Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CV_DATA.personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate swift submission and prepare mailto link
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');

      // Create fallback mailto link to ensure message reaches recipient
      const subject = encodeURIComponent(`[Portfolio Game Programmer] ${formData.subject}`);
      const body = encodeURIComponent(
        `From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:${CV_DATA.personalInfo.email}?subject=${subject}&body=${body}`;
    }, 600);
  };

  return (
    <section id="contact" className="py-20 bg-neutral-900/60 relative border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-800/60 text-indigo-400 text-xs font-mono">
            <Mail className="w-3.5 h-3.5" />
            <span>CONTACT & OPPORTUNITIES</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
            Looking for a Gameplay Programmer with a strong engineering foundation in C#, C++, Unity, and Unreal Engine 5? Reach out for interviews, prototype collaborations, or career opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Status Card */}
            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4 shadow-xl">
              <div className="flex items-center gap-2.5 text-emerald-400 font-mono text-xs font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>CURRENT AVAILABILITY</span>
              </div>
              <h3 className="font-display font-bold text-xl text-white">
                Available for Game Programmer Roles
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Open to internships, Junior Gameplay / Systems Programmer positions, and game development projects (on-site in Turin or remote).
              </p>

              <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300">
                  📍 Turin & Remote
                </span>
                <span className="px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300">
                  ⚡ Full-time / Internship
                </span>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="space-y-3">
              
              {/* Email Card with Copy Button */}
              <div className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 truncate">
                  <div className="w-10 h-10 rounded-lg bg-indigo-950 border border-indigo-800/80 flex items-center justify-center text-indigo-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[11px] font-mono text-neutral-500 block">Direct Email</span>
                    <a
                      href={`mailto:${CV_DATA.personalInfo.email}`}
                      className="text-xs sm:text-sm font-mono text-white hover:text-indigo-400 transition-colors truncate block"
                    >
                      {CV_DATA.personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className={`p-2.5 rounded-lg border transition-all flex items-center gap-1 text-xs font-mono shrink-0 ${
                    copiedEmail
                      ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                      : 'bg-neutral-900 hover:bg-neutral-800 border-neutral-700 text-neutral-300'
                  }`}
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span className="hidden sm:inline">{copiedEmail ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              {/* LinkedIn Card */}
              <a
                href={CV_DATA.personalInfo.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 hover:border-neutral-700 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 truncate">
                  <div className="w-10 h-10 rounded-lg bg-blue-950 border border-blue-800/80 flex items-center justify-center text-blue-400 shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[11px] font-mono text-neutral-500 block">Professional Profile</span>
                    <span className="text-xs sm:text-sm font-mono text-white group-hover:text-blue-400 transition-colors truncate block">
                      linkedin.com/in/giulia-ceretto-giannone
                    </span>
                  </div>
                </div>
                <span className="text-neutral-500 group-hover:text-white transition-colors text-xs font-mono">
                  Visit →
                </span>
              </a>

              {/* Phone Card */}
              <div className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-violet-950 border border-violet-800/80 flex items-center justify-center text-violet-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-neutral-500 block">Phone</span>
                  <a href={`tel:${CV_DATA.personalInfo.phone}`} className="text-xs sm:text-sm font-mono text-white hover:text-violet-400 transition-colors">
                    {CV_DATA.personalInfo.phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-neutral-500 block">Location</span>
                  <span className="text-xs sm:text-sm font-mono text-white">
                    {CV_DATA.personalInfo.location}
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-neutral-950 border border-neutral-800 shadow-2xl space-y-6">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl text-white">
                  Send a Message
                </h3>
                <p className="text-xs text-neutral-400 font-mono">
                  Fill in the form to get in touch or request technical insights on my prototypes.
                </p>
              </div>

              {submitStatus === 'success' ? (
                <div className="p-6 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-center space-y-3 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-900 flex items-center justify-center mx-auto text-emerald-300">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-white">Message Sent!</h4>
                  <p className="text-xs text-neutral-300 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Your default email client was opened to confirm direct delivery to <span className="font-mono text-emerald-400">cg.giulia@gmail.com</span>. I will get back to you promptly!
                  </p>
                  <button
                    onClick={() => {
                      setSubmitStatus('idle');
                      setFormData({ name: '', email: '', subject: 'Job Opportunity', message: '' });
                    }}
                    className="mt-2 px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-mono transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-neutral-300 block">
                        Full Name / Studio *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Miller (Game Studio)"
                        className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-xs text-white placeholder-neutral-600 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-neutral-300 block">
                        Contact Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex.miller@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-xs text-white placeholder-neutral-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-neutral-300 block">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-xs text-white transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-neutral-300 block">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe the opportunity, open role, or questions regarding Shell We Go! / Kima / The Greenhouse / Claudio..."
                      className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-xs text-white placeholder-neutral-600 transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-800 text-white font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message to Giulia</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
