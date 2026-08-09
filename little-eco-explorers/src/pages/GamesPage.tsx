import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Star, Clock, Gamepad2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const games = [
  {
    id: "recycle",
    title: "Chiqindini saralash",
    description: "Chiqindilarni kerakli qutilarga torting va atrof-muhitni tozalang!",
    emoji: "♻️",
    difficulty: "Oson",
    time: "5 daqiqa",
    color: "bg-primary/20",
    href: "/games/recycle",
    playable: true,
  },
  {
    id: "tree",
    title: "Daraxt ek",
    description: "Daraxt ekish uchun bosing! Har bir bosish bilan sayyora yashil bo'lishini kuzating!",
    emoji: "🌱",
    difficulty: "Oson",
    time: "∞",
    color: "bg-accent/20",
    href: "/games/tree",
    playable: true,
  },
  {
    id: "quiz",
    title: "Eko-viktorina",
    description: "Ekologiya bo'yicha bilimlaringni sinab ko'r! Tabiat va qayta ishlash haqida 10 ta savol.",
    emoji: "🧠",
    difficulty: "O'rtacha",
    time: "5-7 daqiqa",
    color: "bg-sky/20",
    href: "/games/quiz",
    playable: true,
  },
  {
    id: "bird-rescue",
    title: "Qushchani qutqar",
    description: "Polaponning o'rmon orqali o'z uyiga boradigan yo'lini topishga yordam ber",
    emoji: "🐦",
    difficulty: "O'rtacha",
    time: "10 daqiqa",
    color: "bg-orange/20",
    href: "/games/bird-rescue",
    playable: false,
  },
  {
    id: "eco-puzzle",
    title: "Eko-pazl: O'rmon",
    description: "Bo'laklardan o'rmonning go'zal manzarasini yig'ing",
    emoji: "🧩",
    difficulty: "Oson",
    time: "5 daqiqa",
    color: "bg-primary/20",
    href: "/games/eco-puzzle",
    playable: false,
  },
  {
    id: "eco-maze",
    title: "Eko-labirint",
    description: "Barglarni yig'ib, labirintdan chiqish yo'lini toping",
    emoji: "🌀",
    difficulty: "Qiyin",
    time: "15 daqiqa",
    color: "bg-sky/20",
    href: "/games/eco-maze",
    playable: false,
  },
];

const GamesPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-sky/10 py-16 md:py-24">
          <div className="eco-container text-center">
            <span className="text-7xl md:text-8xl mb-4 inline-block animate-bounce-slow">🎮</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Eko-o'yinlar
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              O'yna va tabiatga g'amxo'rlik qilishni o'rgan! Yosh ekologlar uchun qiziqarli topshiriqlar.
            </p>
          </div>
        </section>

        {/* Playable Games */}
        <section className="eco-section">
          <div className="eco-container">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Play className="w-6 h-6 text-primary" />
              Hozir o'yna
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {games.filter(g => g.playable).map((game) => (
                <Link key={game.id} to={game.href}>
                  <article className="eco-card p-6 text-center group h-full flex flex-col hover:shadow-glow">
                    <div className={`${game.color} w-24 h-24 rounded-2xl mx-auto mb-4 flex items-center justify-center`}>
                      <span className="text-5xl group-hover:scale-125 transition-transform duration-300">
                        {game.emoji}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {game.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 flex-1">
                      {game.description}
                    </p>
                    <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        {game.difficulty}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {game.time}
                      </span>
                    </div>
                    <Button variant="accent" className="w-full group-hover:shadow-glow">
                      <Gamepad2 className="w-4 h-4" />
                      O'ynash
                    </Button>
                  </article>
                </Link>
              ))}
            </div>

            {/* Coming Soon */}
            <h2 className="font-display text-2xl font-bold text-muted-foreground mb-6">
              Tez kunda
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 opacity-60">
              {games.filter(g => !g.playable).map((game) => (
                <article key={game.id} className="eco-card p-6 text-center h-full flex flex-col">
                  <div className={`${game.color} w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center`}>
                    <span className="text-4xl">
                      {game.emoji}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">
                    {game.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">
                    {game.description}
                  </p>
                  <Button variant="outline" disabled className="w-full">
                    Tez kunda
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GamesPage;