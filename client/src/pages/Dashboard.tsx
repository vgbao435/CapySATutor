import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Menu, ArrowRight, HelpCircle, Moon, Sun } from "lucide-react";
import capyBotIcon from "@assets/generated_images/CapyBot_mascot_icon_e2b8aa5c.png";

export default function Dashboard() {
  const [isDark, setIsDark] = useState(false);
  const [, setLocation] = useLocation();

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newTheme);
    console.log(`Theme switched to: ${newTheme ? "dark" : "light"}`);
  };

  const handleChatClick = () => {
    console.log("Chat with CapyBot clicked!");
    setLocation("/chat");
  };

  const handlePracticeClick = () => {
    console.log("Practice English questions clicked!");
  };

  const handleReviewClick = () => {
    console.log("Review wrong answers clicked!");
  };

  const handleFullTestClick = () => {
    console.log("Complete full length test clicked!");
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#E8D5B7' }}>
      {/* Header */}
      <div className="flex items-center justify-between p-6">
        <Button 
          variant="ghost" 
          size="icon" 
          className="w-12 h-12 rounded-full bg-orange-400 hover:bg-orange-500 text-white"
          data-testid="button-menu"
        >
          <Menu className="h-6 w-6" />
        </Button>

        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme}
            className="w-10 h-10"
            data-testid="button-theme-toggle"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          
          <Card className="px-4 py-2" data-testid="card-user-profile">
            <CardContent className="flex items-center gap-3 p-0">
              <div className="w-10 h-10 bg-green-400 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-green-600 rounded-full"></div>
              </div>
              <div>
                <p className="font-semibold text-sm" data-testid="text-username">Name</p>
                <p className="text-xs text-muted-foreground" data-testid="text-user-handle">@user123</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Left Column - Score Display */}
          <div className="lg:col-span-2">
            <Card className="p-8 text-center bg-white rounded-3xl shadow-lg" data-testid="card-score-display">
              <CardContent className="p-0">
                <p className="text-orange-400 text-lg mb-4" data-testid="text-learning-header">Based on your learning:</p>
                
                <div className="mb-8">
                  <h1 className="text-8xl font-bold text-amber-800 mb-6" data-testid="text-total-score">1260</h1>
                  
                  <div className="flex justify-center gap-16">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-amber-800 mb-1" data-testid="text-math-score">600</div>
                      <div className="text-orange-400 text-lg font-medium" data-testid="text-math-label">Math</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-amber-800 mb-1" data-testid="text-english-score">660</div>
                      <div className="text-orange-400 text-lg font-medium" data-testid="text-english-label">English</div>
                    </div>
                  </div>
                </div>

                {/* Chat with CapyBot Button */}
                <Button
                  onClick={handleChatClick}
                  className="w-full max-w-md mx-auto bg-transparent hover:bg-green-50 text-gray-700 border-0 p-8 rounded-3xl"
                  data-testid="button-chat-capybot"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center">
                      <img 
                        src={capyBotIcon} 
                        alt="CapyBot" 
                        className="w-12 h-12 rounded-full"
                      />
                    </div>
                    <span className="text-lg font-medium">Chat with CapyBot!</span>
                  </div>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Action Items */}
          <div className="space-y-4">
            <Button
              onClick={handlePracticeClick}
              variant="ghost"
              className="w-full justify-between p-6 h-auto bg-green-100 hover:bg-green-200 text-green-700 rounded-2xl"
              data-testid="button-practice-english"
            >
              <span className="font-medium">Practice 15 English questions</span>
              <ArrowRight className="h-5 w-5" />
            </Button>

            <Button
              onClick={handleReviewClick}
              variant="ghost"
              className="w-full justify-between p-6 h-auto bg-green-100 hover:bg-green-200 text-green-700 rounded-2xl"
              data-testid="button-review-wrong"
            >
              <span className="font-medium">Review 5 wrong answers</span>
              <ArrowRight className="h-5 w-5" />
            </Button>

            <Button
              onClick={handleFullTestClick}
              variant="ghost"
              className="w-full justify-between p-6 h-auto bg-green-100 hover:bg-green-200 text-green-700 rounded-2xl"
              data-testid="button-full-test"
            >
              <span className="font-medium">Complete a full length test</span>
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Help Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          variant="ghost"
          size="icon"
          className="w-12 h-12 rounded-full bg-white hover:bg-gray-100 shadow-lg"
          data-testid="button-help"
          onClick={() => console.log("Help clicked!")}
        >
          <HelpCircle className="h-6 w-6 text-gray-600" />
        </Button>
      </div>
    </div>
  );
}