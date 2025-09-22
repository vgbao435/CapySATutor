import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/MobileMenu";
import { Menu, HelpCircle } from "lucide-react";
import { Link, useLocation } from "wouter";

const navigationItems = [
  { path: "/", label: "Home" },
  { path: "/practice", label: "Practice Mode" },
  { path: "/review", label: "Review Mode" },
  { path: "/fulltest", label: "Full Length Practice" },
  { path: "/game", label: "Game Mode" }
];

export default function Game() {
  const [location] = useLocation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [stats, setStats] = useState({
    balance: 127,
    reputation: 82,
    ordersToday: 28,
    perfectPastries: 25
  });

  const layers = [
    { id: 1, status: "active" },
    { id: 2, status: "completed" },
    { id: 3, status: "completed" },
    { id: 4, status: "completed" },
    { id: 5, status: "completed" }
  ];

  // Simulate dynamic stats updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        setStats(prev => ({
          ...prev,
          ordersToday: prev.ordersToday + 1,
          reputation: Math.random() > 0.7 && prev.reputation < 100 
            ? Math.min(100, prev.reputation + 1) 
            : prev.reputation
        }));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handlePlay = () => {
    setIsPlaying(true);
    
    setTimeout(() => {
      alert("Welcome to Capybara Bakery!\n\nStart baking delicious pastries and build your bakery empire!");
      console.log("Game started");
      setIsPlaying(false);
    }, 1500);
  };

  const handleStore = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Welcome to the Bakery Store!\n\nHere you can buy new equipment, ingredients, and decorations for your bakery!");
    console.log("Store opened");
  };

  const handleHelp = () => {
    alert(
      "Capybara Bakery Help:\n\n" +
      "• Complete questions to progress through layers\n" +
      "• Earn money by baking perfect pastries\n" +
      "• Build your reputation by fulfilling orders\n" +
      "• Visit the store to upgrade your bakery!"
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--capybot-bg))] to-[hsl(var(--capybot-bg))]/90 p-5">
      <div className="bg-gradient-to-br from-[hsl(var(--capybot-bg))] to-[hsl(var(--capybot-bg))]/90 rounded-2xl max-w-7xl mx-auto min-h-[calc(100vh-2.5rem)] relative">
        {/* Hamburger Menu - Always Visible */}
        <div className="absolute top-8 left-8 z-50">
          <MobileMenu 
            trigger={
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-12 h-12 rounded-full bg-[hsl(var(--capybot-orange))] text-white hover:bg-[hsl(var(--capybot-orange))]/90 hover:scale-105 transition-transform"
                data-testid="button-hamburger-game"
              >
                <Menu className="h-5 w-5" />
              </Button>
            }
          />
        </div>

        {/* Layout Container */}
        <div className="grid grid-cols-[200px_1fr_280px] gap-8 h-full p-8 lg:grid-cols-1 lg:gap-6 lg:p-6">
          
          {/* Left Sidebar - Navigation */}
          <div className="flex flex-col gap-4 lg:flex-row lg:overflow-x-auto lg:gap-3">
            {navigationItems.map((item) => {
              const isActive = location === item.path;
              return (
                <Link key={item.path} href={item.path}>
                  <div
                    className={`
                      px-8 py-4 text-center rounded-[25px] text-base font-medium cursor-pointer transition-all duration-300
                      hover:scale-105 hover:shadow-lg
                      lg:min-w-[140px] lg:px-5 lg:py-3 lg:text-sm
                      ${isActive 
                        ? 'bg-[hsl(var(--capybot-orange))] text-white shadow-lg' 
                        : 'bg-[hsl(var(--capybot-orange))]/15 text-[hsl(var(--capybot-orange))] hover:bg-[hsl(var(--capybot-orange))]/25'
                      }
                    `}
                    data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Main Content */}
          <div className="flex flex-col items-center justify-start pt-16 px-8">
            <h1 className="text-[hsl(var(--capybot-orange))] text-5xl font-semibold mb-16 lg:text-4xl lg:mb-12" data-testid="text-welcome-title">
              Welcome to Capybara Bakery!
            </h1>
            
            <div className="flex items-center gap-16 mb-24 lg:flex-col lg:gap-8 lg:mb-16">
              <Button
                onClick={handlePlay}
                disabled={isPlaying}
                size="lg"
                className={`
                  rounded-[25px] px-16 py-4 text-xl font-semibold
                  lg:px-12 lg:py-3 lg:text-lg
                  ${isPlaying 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-[hsl(var(--capybot-orange))]'
                  }
                `}
                data-testid="button-play-game"
              >
                {isPlaying ? "Starting..." : "Play"}
              </Button>
              
              <button
                onClick={handleStore}
                className="text-[hsl(var(--capybot-orange))] text-xl font-medium lg:text-lg"
                data-testid="button-store-link"
              >
                Store
              </button>
            </div>
            
            {/* Progress Section */}
            <Card className="bg-white rounded-[20px] p-8 shadow-sm w-full max-w-2xl">
              <div className="text-[hsl(var(--capybot-green))] text-lg font-medium mb-8 text-left" data-testid="text-question-counter">
                Question 1/5
              </div>
              
              <div className="flex justify-between items-center gap-6 md:flex-wrap md:justify-center">
                {layers.map((layer) => (
                  <div key={layer.id} className="flex flex-col items-center gap-4" data-testid={`layer-${layer.id}`}>
                    <div 
                      className={`
                        w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg
                        md:w-14 md:h-14
                        ${layer.status === 'active' 
                          ? 'bg-[hsl(var(--capybot-orange))]' 
                          : 'bg-[#e8d5b7]'
                        }
                      `}
                    >
                      {layer.id}
                    </div>
                    <div className="text-[hsl(var(--capybot-green))] text-sm font-medium">
                      Layer {layer.id}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Profile Section */}
          <div className="flex flex-col items-center pt-16 lg:order-first lg:pt-8">
            <div className="w-24 h-24 bg-[hsl(var(--capybot-green))] rounded-full mb-6" data-testid="profile-avatar"></div>
            <div className="text-gray-800 text-xl font-semibold mb-2" data-testid="text-profile-name">Capybara Name</div>
            <div className="text-gray-400 text-sm mb-8" data-testid="text-profile-level">Current Level</div>
            
            <Card className="bg-white rounded-[20px] p-6 shadow-sm w-full">
              <div className="space-y-5">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Current Balance:</span>
                  <span className="text-gray-800 text-2xl font-bold" data-testid="text-balance">${stats.balance}</span>
                </div>
                
                <div className="pt-2">
                  <div className="text-gray-400 text-sm mb-4">Baker Stats:</div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Reputation</span>
                      <span className="text-gray-800 text-base font-semibold" data-testid="text-reputation">{stats.reputation}%</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Orders Today</span>
                      <span className="text-gray-800 text-base font-semibold" data-testid="text-orders-today">{stats.ordersToday}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Perfect Pastries</span>
                      <span className="text-gray-800 text-base font-semibold" data-testid="text-perfect-pastries">{stats.perfectPastries}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Help Button */}
        <Button
          onClick={handleHelp}
          variant="ghost"
          size="icon"
          className="absolute bottom-8 right-8 w-12 h-12 bg-white rounded-full shadow-sm text-gray-400 hover:text-gray-600 transition-colors"
          data-testid="button-help-game"
        >
          <HelpCircle className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}