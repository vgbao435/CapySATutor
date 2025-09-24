import { useState, useEffect, type MouseEvent } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/MobileMenu";
import { Menu, HelpCircle } from "lucide-react";

export default function Game() {
  const [currentView, setCurrentView] = useState<'play' | 'store'>('play');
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
    setCurrentView('play');
    console.log("Switched to Play view");
  };

  const handleStore = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setCurrentView('store');
    console.log("Switched to Store view");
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

        {/* Layout Container - 2 Column Layout */}
        <div className="grid grid-cols-[1fr_280px] gap-8 h-full p-8 lg:grid-cols-1 lg:gap-6 lg:p-6">

          {/* Main Content - Store Interface */}
          <div className="flex flex-col items-center justify-start pt-16 px-8">
            <h1 className="text-[hsl(var(--capybot-orange))] text-5xl font-semibold mb-16 lg:text-4xl lg:mb-12" data-testid="text-welcome-title">
              Welcome to Capybara Bakery!
            </h1>
            
            {/* Play and Store Buttons */}
            <div className="flex items-center gap-16 mb-16 lg:flex-col lg:gap-8 lg:mb-12">
              {currentView === 'play' ? (
                <>
                  <Button
                    onClick={handlePlay}
                    size="lg"
                    className="rounded-[25px] px-16 py-4 text-xl font-semibold bg-[hsl(var(--capybot-orange))] lg:px-12 lg:py-3 lg:text-lg"
                    data-testid="button-play-active"
                  >
                    Play
                  </Button>
                  <button
                    onClick={handleStore}
                    className="text-[hsl(var(--capybot-orange))] text-xl font-medium lg:text-lg"
                    data-testid="button-store-link"
                  >
                    Store
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handlePlay}
                    className="text-[hsl(var(--capybot-orange))] text-xl font-medium lg:text-lg"
                    data-testid="button-play-link"
                  >
                    Play
                  </button>
                  <Button
                    onClick={handleStore}
                    size="lg"
                    className="rounded-[25px] px-16 py-4 text-xl font-semibold bg-[hsl(var(--capybot-orange))] lg:px-12 lg:py-3 lg:text-lg"
                    data-testid="button-store-active"
                  >
                    Store
                  </Button>
                </>
              )}
            </div>
            
            {/* Conditional Content Based on Current View */}
            {currentView === 'play' ? (
              // PLAY SUBPAGE CONTENT
              <div className="w-full max-w-2xl">
                {/* Question Progress */}
                <div className="text-center mb-8">
                  <div className="text-[hsl(var(--capybot-green))] text-lg font-medium" data-testid="text-question-progress">
                    Question 1/5
                  </div>
                </div>
                
                {/* Question Content Area */}
                <Card className="bg-white rounded-[20px] p-8 shadow-sm w-full min-h-[300px] mb-12">
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center space-y-6">
                      <div className="text-gray-600 text-lg">Ready to start your bakery adventure?</div>
                      <div className="text-gray-500 text-base">Click below to begin your first question!</div>
                      <Button 
                        className="bg-[hsl(var(--capybot-green))] hover:bg-[hsl(var(--capybot-green))]/90 text-white px-8 py-3 rounded-[20px]"
                        data-testid="button-start-question"
                      >
                        Start Question
                      </Button>
                    </div>
                  </div>
                </Card>
                
                {/* Layer Progress */}
                <div className="bg-white rounded-[20px] p-6 shadow-sm">
                  <div className="flex items-center justify-center gap-8 lg:gap-4">
                    {layers.map((layer) => (
                      <div key={layer.id} className="flex flex-col items-center gap-2">
                        <div 
                          className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-medium ${
                            layer.status === 'active' 
                              ? 'bg-[hsl(var(--capybot-orange))]' 
                              : 'bg-[hsl(var(--capybot-orange))]/60'
                          }`}
                          data-testid={`layer-${layer.id}`}
                        >
                          {layer.id}
                        </div>
                        <div className="text-[hsl(var(--capybot-green))] text-sm font-medium">
                          Layer {layer.id}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // STORE SUBPAGE CONTENT
              <Card className="bg-white rounded-[20px] p-8 shadow-sm w-full max-w-2xl">
                
                {/* Level Up Section */}
                <div className="text-center mb-8">
                  <div className="text-[hsl(var(--capybot-green))] text-lg font-medium mb-6" data-testid="text-level-up">
                    Level Up
                  </div>
                  
                  <div className="flex items-center justify-center gap-8 mb-8 lg:flex-col lg:gap-4">
                    <Button
                      variant="secondary"
                      className="rounded-[25px] px-8 py-3 text-base font-medium bg-gray-400 text-white cursor-not-allowed"
                      disabled={true}
                      data-testid="button-increase-orders"
                    >
                      Increase Orders
                    </Button>
                    
                    <button
                      className="text-[hsl(var(--capybot-orange))] text-base font-medium hover:underline"
                      data-testid="button-increase-rewinds"
                    >
                      Increase Rewinds
                    </button>
                  </div>
                  
                  <Button
                    className="rounded-[25px] px-12 py-3 text-lg font-semibold bg-[hsl(var(--capybot-green))] hover:bg-[hsl(var(--capybot-green))]/90 mb-8"
                    data-testid="button-shop"
                  >
                    Shop
                  </Button>
                </div>
                
                {/* Bottom Options */}
                <div className="flex justify-between items-center gap-8 pt-6 border-t border-gray-200 lg:flex-col lg:gap-4">
                  <button className="text-[hsl(var(--capybot-orange))] text-base font-medium hover:underline" data-testid="button-chef-attire">
                    Chef Attire
                  </button>
                  <button className="text-[hsl(var(--capybot-orange))] text-base font-medium hover:underline" data-testid="button-days-off">
                    Days Off
                  </button>
                  <button className="text-[hsl(var(--capybot-orange))] text-base font-medium hover:underline" data-testid="button-boosts">
                    Boosts
                  </button>
                </div>
              </Card>
            )}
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