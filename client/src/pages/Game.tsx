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

        {/* Layout Container - Center-Focused Layout */}
        <div className="flex h-full p-8 gap-6">

          {/* Main Content - Center Focus */}
          <div className="flex-1 min-w-0 flex flex-col items-center justify-start pt-12 px-4">
            <h1 className="text-[hsl(var(--capybot-orange))] text-7xl font-bold mb-12 lg:text-5xl lg:mb-8 max-w-5xl" data-testid="text-welcome-title">
              Welcome to Capybara Bakery!
            </h1>
            
            {/* Play and Store Buttons - Active has Orange Background */}
            <div className="flex items-center gap-8 mb-12">
              <Button
                onClick={handlePlay}
                size="lg"
                className={`rounded-[25px] px-16 py-4 text-xl font-semibold lg:px-12 lg:py-3 lg:text-lg ${
                  currentView === 'play' 
                    ? 'bg-[hsl(var(--capybot-orange))] text-white border-none' 
                    : 'bg-transparent text-[hsl(var(--capybot-orange))] border-none'
                }`}
                data-testid={currentView === 'play' ? "button-play-active" : "button-play-link"}
              >
                Play
              </Button>
              
              <Button
                onClick={handleStore}
                size="lg"
                className={`rounded-[25px] px-16 py-4 text-xl font-semibold lg:px-12 lg:py-3 lg:text-lg ${
                  currentView === 'store' 
                    ? 'bg-[hsl(var(--capybot-orange))] text-white border-none' 
                    : 'bg-transparent text-[hsl(var(--capybot-orange))] border-none'
                }`}
                data-testid={currentView === 'store' ? "button-store-active" : "button-store-link"}
              >
                Store
              </Button>
            </div>
            
            {/* Conditional Content Based on Current View */}
            {currentView === 'play' ? (
              // PLAY SUBPAGE CONTENT
              <div className="w-full max-w-4xl">
                {/* Question and Answer Split Layout */}
                <Card className="bg-white rounded-[20px] p-8 shadow-sm w-full min-h-[400px] mb-4">
                  <div className="flex h-full gap-8">
                    
                    {/* Left Side - Question Content with Progress */}
                    <div className="flex-1 p-4" data-testid="question-content">
                      <div className="h-full flex flex-col justify-center">
                        <div className="text-left space-y-6">
                          {/* Question Progress - Now integrated */}
                          <div className="text-[hsl(var(--capybot-green))] text-lg font-medium" data-testid="text-question-progress">
                            Question 1/5
                          </div>
                          
                          {/* Main Question */}
                          <div className="text-gray-700 text-lg font-medium">
                            What is the value of x in the equation 3x + 7 = 22?
                          </div>
                          
                          {/* Instructions */}
                          <div className="text-gray-500 text-sm">
                            Choose the correct answer from the options on the right.
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Right Side - 4 Scrollable Answer Choices */}
                    <div className="flex-1 p-4" data-testid="answer-choices">
                      <div className="h-full max-h-[320px] overflow-y-auto space-y-3">
                        {[
                          { id: 'A', text: 'x = 5' },
                          { id: 'B', text: 'x = 3' },
                          { id: 'C', text: 'x = 7' },
                          { id: 'D', text: 'x = 15' }
                        ].map((answer) => (
                          <button
                            key={answer.id}
                            className="w-full p-4 text-left bg-gray-50 hover:bg-gray-100 rounded-[15px] border border-gray-200 transition-colors"
                            data-testid={`answer-choice-${answer.id.toLowerCase()}`}
                          >
                            <div className="flex items-start gap-3">
                              <div className="flex-shrink-0 w-8 h-8 bg-[hsl(var(--capybot-orange))] text-white rounded-full flex items-center justify-center font-medium text-sm">
                                {answer.id}
                              </div>
                              <div className="text-gray-700 text-base leading-relaxed">
                                {answer.text}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                    
                  </div>
                </Card>
                
                {/* Layer Progress - Full Width Distribution */}
                <div className="bg-white rounded-[20px] p-8 shadow-sm">
                  <div className="flex items-center justify-between">
                    {layers.map((layer) => (
                      <div key={layer.id} className="flex flex-col items-center gap-3">
                        <div 
                          className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold text-lg ${
                            layer.status === 'active' 
                              ? 'bg-[#FF8B6B]' 
                              : 'bg-[#F5DEB3]'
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
              // STORE SUBPAGE CONTENT - With White Background
              <Card className="bg-white rounded-[20px] p-8 shadow-sm w-full max-w-4xl">
                <div className="space-y-6">
                  {/* Level Up Title */}
                  <div className="text-center">
                    <div className="text-[#9CB88D] text-2xl font-bold" data-testid="text-level-up">
                      Level Up
                    </div>
                  </div>
                  
                  {/* Two Display Elements - Middle 3/5 Width (Bar 2-4) */}
                  <div className="flex justify-center">
                    <div className="flex items-center gap-4 w-3/5">
                      <div
                        className="flex-1 rounded-[25px] px-8 py-6 text-xl font-semibold bg-gray-400 text-white text-center"
                        data-testid="element-increase-orders"
                      >
                        Increase Orders
                      </div>
                      
                      <div
                        className="flex-1 rounded-[25px] px-8 py-6 text-xl font-semibold bg-[#F5F2E8] text-[#FF8B6B] text-center"
                        data-testid="element-increase-rewinds"
                      >
                        Increase Rewinds
                      </div>
                    </div>
                  </div>
                  
                  {/* Shop Display Element */}
                  <div className="text-center">
                    <div
                      className="inline-block rounded-[25px] px-16 py-4 text-2xl font-bold bg-white text-[#9CB88D]"
                      data-testid="element-shop"
                    >
                      Shop
                    </div>
                  </div>
                  
                  {/* Bottom Choosable Sections - Evenly Distributed */}
                  <div className="flex justify-between items-center gap-4 pt-3">
                    <button 
                      className="flex-1 py-16 text-center bg-[#F5F2E8] text-[#FF8B6B] text-lg font-medium rounded-[15px] hover:bg-[#F5F2E8]/80 transition-colors"
                      data-testid="section-chef-attire"
                    >
                      Chef Attire
                    </button>
                    <button 
                      className="flex-1 py-16 text-center bg-[#F5F2E8] text-[#FF8B6B] text-lg font-medium rounded-[15px] hover:bg-[#F5F2E8]/80 transition-colors"
                      data-testid="section-days-off"
                    >
                      Days Off
                    </button>
                    <button 
                      className="flex-1 py-16 text-center bg-[#F5F2E8] text-[#FF8B6B] text-lg font-medium rounded-[15px] hover:bg-[#F5F2E8]/80 transition-colors"
                      data-testid="section-boosts"
                    >
                      Boosts
                    </button>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Extended Right Profile Section */}
          <div className="flex flex-col items-center pt-12 space-y-3 w-[200px] min-w-[200px] max-w-[200px] flex-shrink-0">
            {/* Extended Profile Card */}
            <Card className="bg-white rounded-[20px] p-6 shadow-sm w-full min-h-[500px]">
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 bg-[hsl(var(--capybot-green))] rounded-full" data-testid="profile-avatar"></div>
                <div>
                  <div className="text-gray-800 text-lg font-semibold" data-testid="text-profile-name">Capybara Name</div>
                  <div className="text-gray-400 text-sm" data-testid="text-profile-level">Current Level</div>
                </div>
                
                <div className="w-full pt-4 border-t border-gray-100">
                  <div className="text-[hsl(var(--capybot-orange))] text-sm font-medium mb-3">Current Balance:</div>
                  <div className="text-gray-800 text-2xl font-bold mb-6" data-testid="text-balance">${stats.balance}</div>
                </div>
                
                <div className="w-full pt-2 border-t border-gray-100">
                  <div className="text-[hsl(var(--capybot-orange))] text-sm font-medium mb-4 text-center">Baker Stats:</div>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-gray-400 text-sm">Reputation</div>
                      <div className="text-gray-800 text-lg font-semibold" data-testid="text-reputation">{stats.reputation}%</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400 text-sm">Orders Today</div>
                      <div className="text-gray-800 text-lg font-semibold" data-testid="text-orders-today">{stats.ordersToday}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400 text-sm">Perfect Pastries</div>
                      <div className="text-gray-800 text-lg font-semibold" data-testid="text-perfect-pastries">{stats.perfectPastries}</div>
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