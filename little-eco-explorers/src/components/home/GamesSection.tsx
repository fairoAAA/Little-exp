import { Link } from "react-router-dom";
import { ArrowRight, Gamepad2, Puzzle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const games = [
  {
    id: 1,
    title: "Chiqindini saralash",
    description: "Chiqindilarni to'g'ri ajratishni o'rganing",
    emoji: "🗑️",
    difficulty: "Oson",
    color: "bg-primary/20",
    href: "/games/sorting",
  },
  {
    id: 2,
    title: "Qushchani qutqar",
    description: "Polaponga uyiga boradigan yo'lni topishda yordam bering",
    emoji: "🐦",
    difficulty: "O'rtacha",
    color: "bg-sky/20",
    href: "/games/bird-rescue",
  },
  {
    id: 3,
    title: "Eko-pazl",
    description: "Tabiat manzarasini bo'laklardan yig'ing",
    emoji: "🧩",
    difficulty: "Oson",
    color: "bg-accent/20",
    href: "/games/eco-puzzle",
  },
  {
    id: 4,
    title: "Tabiat jumboqlari",
    description: "Hayvonlar va o'simliklar haqidagi topishmoqlarni toping",
    emoji: "❓",
    difficulty: "O'rtacha",
    color: "bg-orange/20",
    href: "/games/riddles",
  },
];

export const GamesSection = () => {
  return (
    <section className="eco-section bg-gradient-to-b from-background to-muted/50">
      <div className="eco-container">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky/20 flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-sky-foreground" />
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                🎮 Eko-o'yinlar
              </h2>
              <p className="text-muted-foreground">O'yna va o'rgan!</p>
            </div>
          </div>
          <Link to="/games" className="hidden md:block">
            <Button variant="ghost">
              Barcha o'yinlar
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {games.map((game) => (
            <Link key={game.id} to={game.href}>
              <article className="eco-card p-6 text-center group h-full">
                {/* Emoji */}
                <div className={`${game.color} w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center`}>
                  <span className="text-4xl group-hover:scale-125 transition-transform duration-300">
                    {game.emoji}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {game.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                  {game.description}
                </p>

                {/* Difficulty */}
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground">
                  <Star className="w-3 h-3" />
                  {game.difficulty}
                </span>
              </article>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center md:hidden">
          <Link to="/games">
            <Button variant="outline">
              Barcha o'yinlar
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};