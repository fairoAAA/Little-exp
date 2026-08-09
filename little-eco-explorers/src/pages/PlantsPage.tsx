import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Eye, Star } from "lucide-react";

const plants = [
  {
    id: 1,
    title: "Nima uchun o'rmon sayyora uchun muhim?",
    excerpt: "Daraxtlar havoni qanday tozalashi va hayvonlarga uy berishi haqida bilib oling",
    emoji: "🌲",
    views: 1234,
    rating: 4.8,
    href: "/articles/forest-importance",
  },
  {
    id: 2,
    title: "O'z daraxtingni qanday o'stirish mumkin?",
    excerpt: "Yosh bog'bonlar uchun bosqichma-bosqich ko'rsatma",
    emoji: "🌳",
    views: 876,
    rating: 4.9,
    href: "/articles/grow-tree",
  },
  {
    id: 3,
    title: "O'zbekistonning shifobaxsh o'simliklari",
    excerpt: "Qaysi giyohlar shamollashni davolashda yordam beradi?",
    emoji: "🌿",
    views: 654,
    rating: 4.7,
    href: "/articles/medicinal-plants",
  },
  {
    id: 4,
    title: "Adir gullari",
    excerpt: "Yurtimizning go'zal dala gullari bilan tanishing",
    emoji: "🌻",
    views: 543,
    rating: 4.6,
    href: "/articles/meadow-flowers",
  },
  {
    id: 5,
    title: "Qo'ziqorinlar saltanati",
    excerpt: "Qaysi qo'ziqorinlarni yig'ish mumkin, qaysilari esa xavfli?",
    emoji: "🍄",
    views: 987,
    rating: 4.8,
    href: "/articles/mushroom-kingdom",
  },
  {
    id: 6,
    title: "Xona o'simliklari",
    excerpt: "Uydagi yashil do'stlarimizni qanday parvarish qilish kerak?",
    emoji: "🪴",
    views: 432,
    rating: 4.5,
    href: "/articles/houseplants",
  },
];

const PlantsPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary/10 py-16 md:py-24">
          <div className="eco-container text-center">
            <span className="text-7xl md:text-8xl mb-4 inline-block animate-bounce-slow">🌿</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              O'simliklar
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Kichik maysalardan tortib ulkan daraxtlargacha — o'simliklar olamini o'rganing!
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="eco-section">
          <div className="eco-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plants.map((plant) => (
                <Link key={plant.id} to={plant.href}>
                  <article className="eco-card overflow-hidden group h-full">
                    <div className="bg-primary/10 p-8 flex items-center justify-center">
                      <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                        {plant.emoji}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {plant.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {plant.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {plant.views.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          {plant.rating}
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

export default PlantsPage;