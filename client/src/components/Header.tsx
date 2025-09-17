import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import capyBotIcon from "@assets/generated_images/CapyBot_mascot_icon_e2b8aa5c.png";

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = stored === "dark" || (!stored && systemDark);
    
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newTheme);
    console.log(`Theme switched to: ${newTheme ? "dark" : "light"}`);
  };

  return (
    <header className="flex items-center justify-between p-4 border-b bg-card">
      <div className="flex items-center gap-3">
        <img 
          src={capyBotIcon} 
          alt="CapyBot" 
          className="w-10 h-10 rounded-lg"
          data-testid="img-capybot-logo"
        />
        <div>
          <h1 className="text-xl font-semibold" data-testid="text-app-title">CapyBot</h1>
          <p className="text-sm text-muted-foreground" data-testid="text-app-subtitle">SAT Study Assistant</p>
        </div>
      </div>
      
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={toggleTheme}
        data-testid="button-theme-toggle"
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
    </header>
  );
}