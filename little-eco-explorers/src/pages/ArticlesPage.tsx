import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Eye, Star, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const categories = ["Barchasi", "Hayvonlar", "O'simliklar", "Tajribalar", "Maslahatlar"];

const articles = [
  {
    id: 1,
    title: "Nima uchun o'rmonlar sayyora uchun muhim?",
    excerpt: "Daraxtlar havoni qanday tozalashi va hayvonlarga uy berishi haqida bilib oling",
    category: "O'simliklar",
    emoji: "🌲",
    views: 1234,
    rating: 4.8,
    href: "/articles/forest-importance",
  },
  {
    id: 2,
    title: "Qushlar qanday qilib in qurishadi?",
    excerpt: "Parrandalar uychalari haqida hayratlanarli faktlar",
    category: "Hayvonlar",
    emoji: "🐦",
    views: 987,
    rating: 4.9,
    href: "/articles/bird-nests",
  },
  {
    id: 3,
    title: "Chiqindilarni to'g'ri saralaymiz",
    excerpt: "Butun oila uchun chiqindilarni alohida yig'ishning oddiy qoidalari",
    category: "Maslahatlar",
    emoji: "♻️",
    views: 2341,
    rating: 5.0,
    href: "/articles/recycling-tips",
  },
  {
    id: 4,
    title: "O'z mini-issiqxonangni yarat",
    excerpt: "Yosh botaniklar uchun oddiy va qiziqarli tajriba",
    category: "Tajribalar",
    emoji: "🔬",
    views: 654,
    rating: 4.7,
    href: "/articles/mini-greenhouse",
  },
  {
    id: 5,
    title: "Ayiqlarning qishki uyqusi",
    excerpt: "Nima uchun ayiqlar qishda uxlashadi va bunga qanday tayyorgarlik ko'rishadi?",
    category: "Hayvonlar",
    emoji: "🐻",
    views: 1456,
    rating: 4.8,
    href: "/articles/bear-hibernation",
  },
  {
    id: 6,
    title: "Uyda suvni tejaymiz",
    excerpt: "Har kuni suvni asrashning 10 ta oddiy usuli",
    category: "Maslahatlar",
    emoji: "💧",
    views: 876,
    rating: 4.6,
    href: "/articles/save-water",
  },
  {
    id: 7,
    title: "O'z daraxtingni qanday o'stirish mumkin?",
    excerpt: "Yosh bog'bonlar uchun bosqichma-bosqich ko'rsatma",
    category: "O'simliklar",
    emoji: "🌳",
    views: 765,
    rating: 4.9,
    href: "/articles/grow-tree",
  },
  {
    id: 8,
    title: "Tajriba: Suvni tozalash",
    excerpt: "Oddiy ashyolardan foydalanib suv filtri yasab ko'ring",
    category: "Tajribalar",
    emoji: "🧪",
    views: 543,
    rating: 4.5,
    href: "/articles/water-purification",
  },
  {
    id: 9,
    title: "Delfinlar haqida ajoyib faktlar",
    excerpt: "Ushbu aqlli dengiz hayvonlari kutilmagan sirlarga boy",
    category: "Hayvonlar",
    emoji: "🐬",
    views: 2341,
    rating: 5.0,
    href: "/articles/dolphins-facts",
  },
];

const ArticlesPage = () => {
  const [activeCategory, setActiveCategory] = useState("Barchasi");

  const filteredArticles = activeCategory === "Barchasi" 
    ? articles 
    : articles.filter(a => a.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-accent/10 py-16 md:py-24">
          <div className="eco-container text-center">
            <span className="text-7xl md:text-8xl mb-4 inline-block animate-bounce-slow">📚</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Maqolalar
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Tabiat, hayvonlar va ekologiya haqidagi qiziqarli hikoyalar dunyosiga xush kelibsiz!
            </p>
          </div>
        </section>

        {/* Filter */}
        <section className="py-8 border-b border-border">
          <div className="eco-container">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              <Filter className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat)}
                  className="flex-shrink-0"
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="eco-section">
          <div className="eco-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <Link key={article.id} to={article.href}>
                  <article className="eco-card overflow-hidden group h-full">
                    <div className="bg-muted p-8 flex items-center justify-center">
                      <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                        {article.emoji}
                      </span>
                    </div>
                    <div className="p-6">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mb-3">
                        {article.category}
                      </span>
                      <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {article.views.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          {article.rating}
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ArticlesPage;