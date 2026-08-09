import { Link } from "react-router-dom";
import { Leaf, Heart, Mail, Phone } from "lucide-react";

const footerLinks = {
  sections: [
    { label: "Hayvonlar", href: "/animals" },
    { label: "O'simliklar", href: "/plants" },
    { label: "O'yinlar", href: "/games" },
    { label: "Viktorinalar", href: "/quizzes" },
  ],
  about: [
    { label: "Loyiha haqida", href: "/about" },
    { label: "Biz bilan bog'lanish", href: "/contact" },
    { label: "Maxfiylik siyosati", href: "/privacy" },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="eco-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <Leaf className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-display text-2xl font-bold">EcoKids</span>
            </Link>
            <p className="text-primary-foreground/80 leading-relaxed max-w-md">
              Tabiatni birgalikda himoya qilishni o'rganamiz! Qiziqarli maqolalar, o'yinlar va viktorinalar 
              sayyoramizning yosh himoyachilari uchun.
            </p>
          </div>

          {/* Sections */}
          <div>
            <h3 className="font-display text-lg font-bold mb-4">Bo'limlar</h3>
            <ul className="space-y-2">
              {footerLinks.sections.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-display text-lg font-bold mb-4">Ma'lumot</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © 2025 EcoKids. Demo keyin ozgartiraman.
          </p>
          <p className="flex items-center gap-1 text-sm text-primary-foreground/60">
            Sayyoramiz uchun <Heart className="w-4 h-4 text-accent fill-accent" /> bilan yaratilgan
          </p>
        </div>
      </div>
    </footer>
  );
};
