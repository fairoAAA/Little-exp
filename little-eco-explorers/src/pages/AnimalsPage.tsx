import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const animals = [
  {
    id: 1,
    title: "Qushlar uyasini qanday quradi?",
    excerpt: "Bizning qanotli do‘stlarimiz o‘z qulay uylarini qanday yaratadi, bilib oling",
    emoji: "🐦",
    views: 987,
    rating: 4.9,
    href: "/articles/bird-nests",
  },
  {
    id: 2,
    title: "Aqiylar qishki uxlashi",
    excerpt: "Nega ayiqlar qishda uxlaydi va ularning tayyorgarligi qanday bo‘ladi",
    emoji: "🐻",
    views: 1456,
    rating: 4.8,
    href: "/articles/bear-hibernation",
  },
  {
    id: 3,
    title: "Delfinlar haqida ajoyib faktlar",
    excerpt: "Ushbu aqlli dengiz hayvonlari juda ko‘p sirlarni yashiradi",
    emoji: "🐬",
    views: 2341,
    rating: 5.0,
    href: "/articles/dolphins-facts",
  },
  {
    id: 4,
    title: "Chumolilar hayoti",
    excerpt: "Kichik mehnatkashlar ajoyib tashkilotga ega",
    emoji: "🐜",
    views: 876,
    rating: 4.7,
    href: "/articles/ant-life",
  },
  {
    id: 5,
    title: "Kapalaklar va ularning o‘zgarishi",
    excerpt: "Ushbu mitti hayvon qanday qilib go‘zal kapalakka aylanadi",
    emoji: "🦋",
    views: 1234,
    rating: 4.9,
    href: "/articles/butterfly-transformation",
  },
  {
    id: 6,
    title: "Bizning bog‘imizdagi kirpilar",
    excerpt: "Kirpilar nima bilan oziqlanadi va ularga qanday yordam berish mumkin",
    emoji: "🦔",
    views: 654,
    rating: 4.6,
    href: "/articles/hedgehogs",
  },
];

const AnimalsPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-orange/10 py-16 md:py-24">
          <div className="eco-container text-center">
            <span className="text-7xl md:text-8xl mb-4 inline-block animate-bounce-slow">🦁</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Hayvonlar
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Dunyo hayvonlari haqida ajoyib faktlarni bilib oling — kichik murmushqalardan tortib ulkan kitlargacha!
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="eco-section">
          <div className="eco-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {animals.map((animal) => (
                <Link key={animal.id} to={animal.href}>
                  <article className="eco-card overflow-hidden group h-full">
                    <div className="bg-orange/10 p-8 flex items-center justify-center">
                      <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                        {animal.emoji}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {animal.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {animal.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {animal.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          {animal.rating}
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

export default AnimalsPage;
