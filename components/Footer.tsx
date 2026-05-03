import Link from "next/link";

const socialLinks = [
  { 
    label: "GitHub", 
    href: "https://github.com/Shambhukumar", 
    icon: "code_blocks" 
  },
  { 
    label: "LinkedIn", 
    href: "https://www.linkedin.com/in/shambhukumar-shau/", 
    icon: "person" 
  },
];

export default function Footer() {
  return (
    /* Changed bg-slate-950 to bg-surface-container-low, border-slate-900 to border-outline-variant */
    <footer className="w-full bg-surface-container-low border-t border-outline-variant pt-16 pb-8 px-6 mt-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand & AI Capability */}
          <div className="space-y-4">
            {/* Changed text-slate-50 to text-on-surface */}
            <h2 className="text-2xl font-serif italic text-on-surface tracking-tight transition-colors duration-300">
              The Archer
            </h2>
            {/* Changed text-slate-400 to text-on-surface-variant */}
            <p className="text-sm text-on-surface-variant leading-relaxed transition-colors duration-300">
              A Next-generation news platform leveraging <span className="text-primary font-medium">Google Gemini AI</span> to provide personalized, context-aware Q&A and news feeds.
            </p>
            {/* Changed bg-blue-500/10 to bg-primary/10, border-blue-500/20 to border-primary/20 */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 transition-colors duration-300">
              {/* Changed bg-blue-400 to bg-primary */}
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              {/* Changed text-blue-400 to text-primary */}
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Powered by Gemini</span>
            </div>
          </div>

          {/* Social Presence */}
          <div className="flex flex-col gap-4">
            {/* Changed text-slate-200 to text-on-surface */}
            <h3 className="text-xs font-bold text-on-surface uppercase tracking-[0.2em] transition-colors duration-300">
              Connect with Developer
            </h3>
            <div className="flex flex-col gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-on-surface-variant hover:text-primary transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">
                    {social.icon}
                  </span>
                  <span className="text-sm font-medium">{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Stats/Project Info */}
          <div className="flex flex-col gap-4">
            {/* Changed text-slate-200 to text-on-surface */}
            <h3 className="text-xs font-bold text-on-surface uppercase tracking-[0.2em] transition-colors duration-300">
              Project Scope
            </h3>
            {/* Changed text-slate-500 to text-on-surface-variant */}
            <ul className="text-sm text-on-surface-variant space-y-2 italic transition-colors duration-300">
              <li>• Automated Web Scraping</li>
              <li>• LLM Contextual Analysis</li>
              <li>• Real-time Data Synthesis</li>
            </ul>
          </div>
        </div>

        {/* Legal & Non-Profit Disclaimer */}
        {/* Changed border-slate-900 to border-outline-variant */}
        <div className="border-t border-outline-variant pt-8 transition-colors duration-300">
          {/* Changed bg-slate-900/30 to bg-surface-variant/30, border-slate-800/50 to border-outline-variant/50 */}
          <div className="bg-surface-variant/30 rounded-2xl p-6 md:p-8 border border-outline-variant/50 backdrop-blur-sm transition-colors duration-300">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-amber-500/80 mt-1">warning</span>
              <div className="space-y-3">
                {/* Changed text-slate-400 to text-on-surface */}
                <h4 className="text-xs font-bold text-on-surface uppercase tracking-widest transition-colors duration-300">
                  Personal Portfolio Disclaimer
                </h4>
                {/* Changed text-slate-500 to text-on-surface-variant */}
                <p className="text-xs text-on-surface-variant leading-relaxed transition-colors duration-300">
                  This application is a <strong>personal technical demonstration</strong> designed to showcase 
                  front-end architecture, API integration, and AI-driven data processing. It is 
                  <strong> strictly non-commercial and does not generate profit</strong>. 
                </p>
                <p className="text-xs text-on-surface-variant leading-relaxed transition-colors duration-300">
                  The information provided is aggregated and synthesized via AI from third-party news outlets. 
                  As the developer, I am <strong>not responsible for the accuracy of the scraped content, 
                  nor the interpretations generated by the AI models</strong>. All original content rights 
                  belong to their respective publishers.
                </p>
              </div>
            </div>
          </div>
          
          {/* Changed border-slate-900 to border-outline-variant */}
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-outline-variant pt-8 transition-colors duration-300">
            {/* Changed text-slate-600 to text-on-surface-variant */}
            <p className="text-[10px] text-on-surface-variant uppercase tracking-[0.3em] transition-colors duration-300">
              &copy; {new Date().getFullYear()} Shambhu Kumar Shau | The Archer News Lab
            </p>
            <div className="flex gap-6">
               {/* Changed text-slate-700 to text-outline */}
               <span className="text-[10px] text-outline uppercase tracking-widest transition-colors duration-300">Built with Next.js 14</span>
               <span className="text-[10px] text-outline uppercase tracking-widest transition-colors duration-300">Tailwind CSS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}