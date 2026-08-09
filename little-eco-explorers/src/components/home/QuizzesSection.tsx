import { Link } from "react-router-dom";
import { ArrowRight, Clock, HelpCircle, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const quizzes = [
  {
    id: 1,
    title: "Sen qaysi o'rmon hayvonisan?",
    description: "Testdan o't va o'rmon aholisining qaysi biriga o'xshashingni bilib ol!",
    questions: 10,
    time: "5 daqiqa",
    emoji: "🦊",
    color: "from-orange/30 to-accent/30",
    href: "/quizzes/forest-animal",
  },
  {
    id: 2,
    title: "Chiqindini to'g'ri saralaysanmi?",
    description: "Chiqindilarni alohida yig'ish bo'yicha bilimlaringni tekshirib ko'r",
    questions: 8,
    time: "4 daqiqa",
    emoji: "♻️",
    color: "from-primary/30 to-sky/30",
    href: "/quizzes/recycling-test",
  },
  {
    id: 3,
    title: "Ekologik savodxonlik darajang",
    description: "Tabiatni himoya qilish qoidalarini qanchalik yaxshi bilasan?",
    questions: 12,
    time: "6 daqiqa",
    emoji: "🌍",
    color: "from-sky/30 to-primary/30",
    href: "/quizzes/eco-literacy",
  },
];

export const QuizzesSection = () => {
  return (
    <section className="eco-section bg-muted/50">
      <div className="eco-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            🧠 Viktorinadan o't
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Qiziqarli testlar orqali ekologiya va tabiat haqidagi bilimlaringni sinab ko'r!
          </p>
        </div>

        {/* Quiz Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <Link key={quiz.id} to={quiz.href}>
              <article className="eco-card overflow-hidden group h-full">
                {/* Header with Gradient */}
                <div className={`bg-gradient-to-br ${quiz.color} p-8 text-center relative overflow-hidden`}>
                  <span className="text-7xl inline-block group-hover:animate-wiggle">
                    {quiz.emoji}
                  </span>
                  
                  {/* Decorative circles */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-card/20" />
                  <div className="absolute -bottom-2 -left-2 w-12 h-12 rounded-full bg-card/20" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {quiz.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4">
                    {quiz.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <HelpCircle className="w-4 h-4" />
                      {quiz.questions} ta savol
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {quiz.time}
                    </span>
                  </div>

                  {/* CTA */}
                  <Button variant="accent" className="w-full group-hover:shadow-glow">
                    <Trophy className="w-4 h-4" />
                    Testni boshlash
                  </Button>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-10 text-center">
          <Link to="/quizzes">
            <Button variant="outline" size="lg">
              Barcha viktorinalar
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};