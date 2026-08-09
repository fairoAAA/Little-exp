import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  {
    id: "animals",
    name: "Hayvonlar",
    emoji: "🦁",
    color: "bg-orange/20 hover:bg-orange/30",
    articles: [
      { title: "Qushlar oz uylarini qanday qurishadi?", href: "/articles/bird-nests" },
      { title: "Ayiqlarning qishki uyqusi", href: "/articles/bear-hibernation" },
      { title: "Delfinlar haqida faktlar", href: "/articles/dolphins-facts" },
    ],
  },
  {
    id: "plants",
    name: "O'simliklar",
    emoji: "🌿",
    color: "bg-primary/20 hover:bg-primary/30",
    articles: [
      { title: "Ormonlar yer uchun nega zarur?", href: "/articles/forest-importance" },
      { title: "Qanday qilib o'z daraxtingizni o'stira olasiz?", href: "/articles/grow-tree" },
      { title: "Rossiyaning shifobaxsh giyohlari", href: "/articles/medicinal-plants" },
    ],
  },
  {
    id: "experiments",
    name: "Eksprementlar",
    emoji: "🔬",
    color: "bg-sky/20 hover:bg-sky/30",
    articles: [
      { title: "O'zingning kichik issiqxonangni qil", href: "/articles/mini-greenhouse" },
      { title: "Tajriba: suvni tozalash", href: "/articles/water-purification" },
      { title: "Chumolilarni o'rganamiz", href: "/articles/ant-observation" },
    ],
  },
];

export const CategoriesSection = () => {
  return (
    <section className="eco-section">
      <div className="eco-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            📚 Kategoriya bo'yicha maqolalar
          </h2>
          <p className="text-muted-foreground text-lg">
            O'zing qiziqtirayotgan mavzuni tanla!
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div key={category.id} className="space-y-4">
              {/* Category Header */}
              <Link to={`/${category.id}`}>
                <div className={`${category.color} rounded-2xl p-6 flex items-center gap-4 transition-all duration-300 group`}>
                  <span className="text-5xl group-hover:scale-110 transition-transform">
                    {category.emoji}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {category.name}
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      Смотреть все →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Articles List */}
              <div className="space-y-2">
                {category.articles.map((article) => (
                  <Link key={article.href} to={article.href}>
                    <article className="eco-card p-4 flex items-center gap-3 group">
                      <div className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform" />
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors flex-1 line-clamp-1">
                        {article.title}
                      </h4>
                      <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
