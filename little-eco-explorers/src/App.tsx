import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AnimalsPage from "./pages/AnimalsPage";
import PlantsPage from "./pages/PlantsPage";
import GamesPage from "./pages/GamesPage";
import ArticlesPage from "./pages/ArticlesPage";
import QuizzesPage from "./pages/QuizzesPage";
import RecycleGamePage from "./pages/games/RecycleGamePage";
import TreeGamePage from "./pages/games/TreeGamePage";
import QuizGamePage from "./pages/games/QuizGamePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/animals" element={<AnimalsPage />} />
          <Route path="/plants" element={<PlantsPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/games/recycle" element={<RecycleGamePage />} />
          <Route path="/games/tree" element={<TreeGamePage />} />
          <Route path="/games/quiz" element={<QuizGamePage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/quizzes" element={<QuizzesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
