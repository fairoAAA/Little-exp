
import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

type TrashItem = {
  name: string;
  emoji: string;
  type: "plastic" | "paper" | "organic" | "metal" | "glass" | "special";
};

const allItems: TrashItem[] = [
  { name: "Tuxum", emoji: "🥚", type: "organic" },
  { name: "Pechenye", emoji: "🍪", type: "organic" },
  { name: "Non", emoji: "🍞", type: "organic" },
  { name: "Olma", emoji: "🍎", type: "organic" },
  { name: "Banan", emoji: "🍌", type: "organic" },
  { name: "Kartoshka", emoji: "🥔", type: "organic" },
  { name: "Sabzi", emoji: "🥕", type: "organic" },
  { name: "Barglar", emoji: "🍂", type: "organic" },
  { name: "Gazeta", emoji: "📰", type: "paper" },
  { name: "Quti", emoji: "📦", type: "paper" },
  { name: "Karton", emoji: "🗃️", type: "paper" },
  { name: "Kitob", emoji: "📕", type: "paper" },
  { name: "Plastik paket", emoji: "🛍️", type: "plastic" },
  { name: "Plastik stakan", emoji: "🥤", type: "plastic" },
  { name: "Shisha stakan", emoji: "🍶", type: "glass" },
  { name: "Shisha banka", emoji: "🍾", type: "glass" },
  { name: "Shisha suv", emoji: "💧", type: "glass" },
  { name: "Metall quti", emoji: "🥫", type: "metal" },
  { name: "Batareyka", emoji: "🔋", type: "special" },
  { name: "Plastik qop", emoji: "🧴", type: "plastic" },
  { name: "Stakan", emoji: "🥛", type: "glass" },
  { name: "Qalam", emoji: "✏️", type: "paper" },
  { name: "Gazak qopqog‘i", emoji: "🍬", type: "organic" },
  { name: "Plastik quti", emoji: "🧃", type: "plastic" },
  { name: "Konditsioner qopqog‘i", emoji: "🛒", type: "metal" },
];

const bins = [
  { type: "plastic" as const, name: "Plastik", emoji: "🔵", color: "bg-sky/30 border-sky" },
  { type: "paper" as const, name: "Qog‘oz", emoji: "📄", color: "bg-accent/30 border-accent" },
  { type: "organic" as const, name: "Organik", emoji: "🟢", color: "bg-primary/30 border-primary" },
  { type: "metal" as const, name: "Metall", emoji: "⚙️", color: "bg-orange/30 border-orange" },
  { type: "glass" as const, name: "Shisha", emoji: "🟦", color: "bg-cyan/30 border-cyan" },
  { type: "special" as const, name: "Maxsus", emoji: "⬛", color: "bg-black/30 border-black" },
];

const medals = ["🥇", "🥈", "🥉", "🏅", "🎖️"];

const RecycleGamePage = () => {
  const [level, setLevel] = useState(1);
  const [items, setItems] = useState<TrashItem[]>([]);
  const [score, setScore] = useState(0);
  const [draggedItem, setDraggedItem] = useState<TrashItem | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; correct: boolean } | null>(null);
  const [completed, setCompleted] = useState(false);
  const [earnedMedals, setEarnedMedals] = useState<string[]>([]);

  // Haqiqiy tasodifiy aralashtirish funksiyasi
  const shuffle = (array: TrashItem[]) => {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  };

  const generateItems = (lvl: number) => {
    const shuffled = shuffle(allItems);
    const count = Math.min(3 + lvl * 1, 15);
    return shuffled.slice(0, count);
  };

  useEffect(() => {
    setItems(generateItems(1));
  }, []);

  const handleDragStart = (item: TrashItem) => setDraggedItem(item);
  const handleDragOver = (e: React.DragEvent) => e.preventDefault();

  const handleDrop = (binType: TrashItem["type"]) => {
    if (!draggedItem) return;
    const isCorrect = draggedItem.type === binType;

    if (isCorrect) {
      setScore(prev => prev + 10);
      const newItems = items.filter(i => i !== draggedItem);
      setItems(newItems);
      setFeedback({ message: "Ajoyib! To‘g‘ri! 🎉", correct: true });

      if (newItems.length === 0) {
        setTimeout(() => {
          setCompleted(true);
          if (level % 2 === 0) {
            const mIndex = Math.floor(level / 2) - 1;
            if (mIndex < medals.length) setEarnedMedals(prev => [...prev, medals[mIndex]]);
          }
        }, 500);
      }
    } else {
      setFeedback({ message: "Yana urinib ko‘r! 🤔", correct: false });
    }
    setDraggedItem(null);
    setTimeout(() => setFeedback(null), 1200);
  };

  const nextLevel = () => {
    const nl = level + 1;
    setLevel(nl);
    setItems(generateItems(nl));
    setCompleted(false);
  };

  const resetGame = () => {
    setLevel(1);
    setScore(0);
    setItems(generateItems(1));
    setCompleted(false);
    setEarnedMedals([]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-background to-muted/50">
        <div className="eco-container py-8">
          <Link to="/games" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Orqaga
          </Link>

          <div className="text-center mb-8">
            <h1 className="font-display text-3xl font-bold mb-2">Axlatni Saralash</h1>
            <div className="flex justify-center gap-4 text-sm font-medium">
              <span className="bg-primary/10 px-3 py-1 rounded-full text-primary">Daraja: {level}</span>
              <span className="bg-orange/10 px-3 py-1 rounded-full text-orange-600">Ball: {score}</span>
            </div>
            <div className="mt-2 flex justify-center gap-1">
              {earnedMedals.map((m, i) => (
                <span key={i} className="text-2xl">{m}</span>
              ))}
            </div>
          </div>

          {completed ? (
            <div className="max-w-md mx-auto text-center py-10 bg-card rounded-3xl shadow-xl border">
              <span className="text-7xl mb-4 block">🌟</span>
              <h2 className="text-2xl font-bold mb-4">Daraja Yakunlandi!</h2>
              <div className="flex flex-col gap-3 px-10">
                <Button onClick={nextLevel} className="w-full" size="lg">Keyingi Daraja</Button>
                <Button onClick={resetGame} variant="outline" className="w-full">Qayta boshlash</Button>
              </div>
            </div>
          ) : (
            <>
              {feedback && (
                <div className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-2 rounded-full shadow-lg font-bold ${
                  feedback.correct ? "bg-green-500 text-white" : "bg-red-500 text-white"
                }`}>
                  {feedback.message}
                </div>
              )}

              <div className="bg-white/50 backdrop-blur-sm border-2 border-dashed rounded-3xl p-6 mb-10 transition-all">
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                  {items.map((item, idx) => (
                    <div
                      key={`${item.name}-${idx}`}
                      draggable
                      onDragStart={() => handleDragStart(item)}
                      onClick={() => setDraggedItem(item)}
                      className={`flex flex-col items-center p-3 rounded-2xl cursor-grab active:scale-95 transition-all ${
                        draggedItem?.name === item.name
                          ? "bg-primary/20 ring-2 ring-primary"
                          : "bg-card shadow-sm hover:shadow-md"
                      }`}
                    >
                      <span className="text-4xl mb-1">{item.emoji}</span>
                      <span className="text-[10px] font-bold uppercase opacity-70">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                {bins.map(bin => (
                  <div
                    key={bin.type}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop(bin.type)}
                    onClick={() => draggedItem && handleDrop(bin.type)}
                    className={`${bin.color} border-2 border-dashed rounded-2xl p-4 text-center hover:scale-105 transition-transform cursor-pointer`}
                  >
                    <span className="text-5xl mb-2 block">{bin.emoji}</span>
                    <span className="text-xs font-black uppercase tracking-tighter">{bin.name}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RecycleGamePage;
