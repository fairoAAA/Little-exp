import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Clock, HelpCircle, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const quizzes = [
  {
    id: 1,
    title: "Sen qaysi o'rmon hayvonisan?",
    description: "Testdan o't va o'rmon aholisining qaysi biriga o'xshashingni bilib ol!",
    questions: 10,
    time: "5 daqiqa",
    participants: 2341,
    emoji: "🦊",
    color: "from-orange/30 to-accent/30",
    href: "/quizzes/forest-animal",
  },
  {
    id: 2,
    title: "Chiqindilarni to'g'ri saralaysanmi?",
    description: "Chiqindilarni alohida yig'ish bo'yicha bilimlaringni tekshirib ko'r.",
    questions: 8,
    time: "4 daqiqa",
    participants: 1876,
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
    participants: 3456,
    emoji: "🌍",
    color: "from-sky/30 to-primary/30",
    href: "/quizzes/eco-literacy",
  },
  {
    id: 4,
    title: "Daraxtni tavsifidan top",
    description: "Daraxtlarni qanchalik yaxshi tanishingni sinab ko'r.",
    questions: 10,
    time: "5 daqiqa",
    participants: 987,
    emoji: "🌳",
    color: "from-primary/30 to-accent/30",
    href: "/quizzes/guess-tree",
  },
  {
    id: 5,
    title: "Sen qanday eko-qahramonsan?",
    description: "Eko-shaxsing turini aniqla va foydali maslahatlar ol.",
    questions: 15,
    time: "8 daqiqa",
    participants: 4521,
    emoji: "🦸",
    color: "from-accent/30 to-orange/30",
    href: "/quizzes/eco-hero",
  },
  {
    id: 6,
    title: "Qizil kitob hayvonlari",
    description: "Noyob va yo'qolib borayotgan turlar haqidagi bilimlaringni tekshir.",
    questions: 12,
    time: "6 daqiqa",
    participants: 1234,
    emoji: "📕",
    color: "from-orange/30 to-primary/30",
    href: "/quizzes/red-book",
  },
];

const QuizzesPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary/10 via-sky/10 to-accent/10 py-16 md:py-24">
          <div className="eco-container text-center">
            <span className="text-7xl md:text-8xl mb-4 inline-block animate-bounce-slow">🧠</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Viktorinalar
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Qiziqarli testlar orqali ekologiya va tabiat haqidagi bilimlaringni sinab ko'r!
            </p>
          </div>
        </section>

        {/* Quizzes Grid */}
        <section className="eco-section">
          <div className="eco-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quizzes.map((quiz) => (
                <Link key={quiz.id} to={quiz.href}>
                  <article className="eco-card overflow-hidden group h-full flex flex-col">
                    {/* Header with Gradient */}
                    <div className={`bg-gradient-to-br ${quiz.color} p-8 text-center relative overflow-hidden`}>
                      <span className="text-7xl inline-block group-hover:animate-wiggle">
                        {quiz.emoji}
                      </span>
                      <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-card/20" />
                      <div className="absolute -bottom-2 -left-2 w-12 h-12 rounded-full bg-card/20" />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {quiz.title}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm mb-4 flex-1">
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

                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Users className="w-4 h-4" />
                          {quiz.participants.toLocaleString()} kishi o'tdi
                        </span>
                        <Button variant="accent" size="sm">
                          <Trophy className="w-4 h-4" />
                          Boshlash
                        </Button>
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

export default QuizzesPage;