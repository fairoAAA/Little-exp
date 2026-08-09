import { Link } from "react-router-dom";
import { ArrowRight, Star, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const popularItems = [
  {
    id: 1,
    title: "O'rmon yer uchun nega zarur?",
    excerpt: "Draxtlar havoni tozalab hayvonlarga uy berishini bilib ol!",
    category: "O'simliklar",
    views: 1234,
    rating: 4.8,
    emoji: "🌲",
    href: "/articles/forest-importance",
    color: "bg-primary/10",
  },
  {
    id: 2,
    title: "Qushlar o'z inlarini qanday quradi?",
    excerpt: "Qanotlari dostlarimiz inlari haqida qiziq faktlar",
    category: "Hayvonlar",
    views: 987,
    rating: 4.9,
    emoji: "🐦",
    href: "/articles/bird-nests",
    color: "bg-sky/20",
  },
  {
    id: 3,
    title: "Axlatni tog'ri ajratamiz!",
    excerpt: "Axlani ajratish bo'yicha oila uchun foydali maslahatlar",
    category: "Maslahatlar",
    views: 2341,
    rating: 5.0,
    emoji: "♻️",
    href: "/articles/recycling-tips",
    color: "bg-accent/20",
  },
];

export const PopularSection = () => {
  return (
    <section className="eco-section">
      <div className="eco-container">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              🔥 Hozirda mashxur
            </h2>
            <p className="text-muted-foreground">Bu haftaning eng mashxur maqolalari</p>
          </div>
          <Link to="/articles" className="hidden md:block">
            <Button variant="ghost">
              Barchs maqolalar
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularItems.map((item) => (
            <Link key={item.id} to={item.href}>
              <article className="eco-card overflow-hidden group h-full">
                {/* Image Area */}
                <div className={`${item.color} p-8 flex items-center justify-center`}>
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                    {item.emoji}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-muted text-muted-foreground mb-3">
                    {item.category}
                  </span>
                  
                  <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {item.excerpt}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {item.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      {item.rating}
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center md:hidden">
          <Link to="/articles">
            <Button variant="outline">
              Barcha maqolalar
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
