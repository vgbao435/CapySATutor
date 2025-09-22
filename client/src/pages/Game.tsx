import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle } from "lucide-react";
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
    <div className="min-h-screen bg-gradient-to-br from-gray-500 to-gray-600 p-5">
      <div className="bg-gradient-to-br from-[hsl(var(--capybot-bg))] to-[hsl(var(--capybot-bg))]/90 rounded-2xl p-8 max-w-7xl mx-auto min-h-[calc(100vh-2.5rem)] relative">
        {/* 3-Column Grid Layout */}
        <div className="grid grid-cols-[250px_1fr_300px] gap-8 h-full lg:grid-cols-1 lg:gap-5">
          
          {/* Left Sidebar - Navigation */}
          <div className="flex flex-col gap-4 lg:flex-row lg:overflow-x-auto lg:gap-3">
            {navigationItems.map((item) => {
              const isActive = location === item.path;
              return (
                <Link key={item.path} href={item.path}>
                  <div
                    className={`
                      px-6 py-5 text-center rounded-[25px] text-base font-medium cursor-pointer transition-all duration-300
                      hover:transform hover:-translate-y-1 hover:shadow-md
                      lg:min-w-[140px] lg:px-5 lg:py-4 lg:text-sm
                      ${isActive 
                        ? 'bg-[hsl(var(--capybot-orange))] text-white shadow-lg shadow-[hsl(var(--capybot-orange))]/40' 
                        : 'bg-[hsl(var(--capybot-orange))]/10 text-[hsl(var(--capybot-orange))]'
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
          <div className="flex flex-col items-center justify-center text-center px-5 py-10">
            <h1 className="text-[hsl(var(--capybot-orange))] text-4xl font-semibold mb-10 lg:text-3xl" data-testid="text-welcome-title">
              Welcome to Capybara Bakery!
            </h1>
            
            <div className="flex items-center gap-10 mb-16 lg:flex-col lg:gap-5">
              <Button
                onClick={handlePlay}
                disabled={isPlaying}
                className={`
                  rounded-[25px] px-12 py-5 text-xl font-semibold transition-all duration-300
                  hover:transform hover:-translate-y-1 hover:shadow-lg lg:px-10 lg:py-4 lg:text-lg
                  ${isPlaying 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-[hsl(var(--capybot-orange))] hover:bg-[hsl(var(--capybot-orange))]/90 shadow-md shadow-[hsl(var(--capybot-orange))]/30'
                  }
                `}
                data-testid="button-play-game"
              >
                {isPlaying ? "Starting..." : "Play"}
              </Button>
              
              <button
                onClick={handleStore}
                className="text-[hsl(var(--capybot-orange))] text-xl font-medium hover:transform hover:-translate-y-1 hover:text-shadow transition-all duration-300 lg:text-lg"
                data-testid="button-store-link"
              >
                Store
              </button>
            </div>
            
            {/* Progress Section */}
            <Card className="bg-white rounded-[20px] p-8 shadow-lg w-full max-w-2xl">
              <div className="text-[hsl(var(--capybot-green))] text-lg font-medium mb-6 text-left" data-testid="text-question-counter">
                Question 1/5
              </div>
              
              <div className="flex justify-between items-center gap-4 md:flex-wrap md:justify-center">
                {layers.map((layer) => (
                  <div key={layer.id} className="flex flex-col items-center gap-3" data-testid={`layer-${layer.id}`}>
                    <div 
                      className={`
                        w-16 h-16 rounded-full flex items-center justify-center text-white font-bold
                        md:w-12 md:h-12
                        ${layer.status === 'active' 
                          ? 'bg-[hsl(var(--capybot-orange))] shadow-lg shadow-[hsl(var(--capybot-orange))]/40' 
                          : 'bg-[#f4d19b]'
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
          <div className="lg:order-first">
            <Card className="bg-white rounded-[20px] p-6 shadow-lg text-center h-fit">
              <div className="w-20 h-20 bg-[hsl(var(--capybot-green))] rounded-full mx-auto mb-5" data-testid="profile-avatar"></div>
              <div className="text-gray-800 text-xl font-semibold mb-1" data-testid="text-profile-name">Capybara Name</div>
              <div className="text-gray-500 text-sm mb-6" data-testid="text-profile-level">Current Level</div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[hsl(var(--capybot-orange))] text-sm font-medium">Current Balance:</span>
                  <span className="text-gray-800 text-2xl font-semibold" data-testid="text-balance">${stats.balance}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-[hsl(var(--capybot-orange))] text-sm font-medium">Baker Stats:</span>
                  <span className="text-gray-800 text-base font-semibold"></span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-[hsl(var(--capybot-orange))] text-sm font-medium">Reputation</span>
                  <span className="text-gray-800 text-base font-semibold" data-testid="text-reputation">{stats.reputation}%</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-[hsl(var(--capybot-orange))] text-sm font-medium">Orders Today</span>
                  <span className="text-gray-800 text-base font-semibold" data-testid="text-orders-today">{stats.ordersToday}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-[hsl(var(--capybot-orange))] text-sm font-medium">Perfect Pastries</span>
                  <span className="text-gray-800 text-base font-semibold" data-testid="text-perfect-pastries">{stats.perfectPastries}</span>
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
          className="absolute bottom-8 right-8 w-12 h-12 bg-white rounded-full shadow-md hover:scale-110 hover:shadow-lg text-gray-500 transition-all"
          data-testid="button-help-game"
        >
          <HelpCircle className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}