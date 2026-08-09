import { useState } from "react";
import { Mail, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // API so'rovini simulyatsiya qilish
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast.success("Urra! Yangiliklarimizga obuna bo'ldingiz! 🎉", {
      description: "Tez orada sizga birinchi xatni yuboramiz",
    });
    
    setEmail("");
    setIsLoading(false);
  };

  return (
    <section className="eco-section relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/90" />
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-sky/20 blur-3xl" />
        
        {/* Floating emojis */}
        <div className="absolute top-10 left-[10%] text-4xl animate-float">🌍</div>
        <div className="absolute top-20 right-[15%] text-3xl animate-float" style={{ animationDelay: "1s" }}>🌱</div>
        <div className="absolute bottom-20 left-[20%] text-3xl animate-float" style={{ animationDelay: "2s" }}>🦋</div>
        <div className="absolute bottom-10 right-[25%] text-4xl animate-float" style={{ animationDelay: "3s" }}>🌻</div>
      </div>

      <div className="eco-container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent mb-6">
            <Mail className="w-8 h-8 text-accent-foreground" />
          </div>

          {/* Title */}
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Eko-maslahatlarni pochtangizda qabul qiling! ✉️
          </h2>

          {/* Description */}
          <p className="text-primary-foreground/80 text-lg mb-8">
            Yangiliklarimizga obuna bo'ling va tabiat haqidagi yangi maqolalar, 
            o'yinlar hamda viktorinalardan birinchilardan bo'lib xabardor bo'ling!
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Sizning elektron pochtangiz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 bg-card/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:bg-card/20"
              required
            />
            <Button
              type="submit"
              variant="accent"
              size="lg"
              disabled={isLoading}
              className="h-12"
            >
              {isLoading ? (
                <Sparkles className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Obuna bo'lish
                </>
              )}
            </Button>
          </form>

          {/* Note */}
          <p className="text-primary-foreground/60 text-sm mt-4">
            Biz spam yubormaymiz. Faqat foydali ma'lumotlar! 🌿
          </p>
        </div>
      </div>
    </section>
  );
};