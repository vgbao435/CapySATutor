import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/MobileMenu";
import { Menu, HelpCircle } from "lucide-react";

export default function FullTest() {
  const [isStarting, setIsStarting] = useState(false);

  const handleStartTest = () => {
    setIsStarting(true);
    
    // Simulate test initialization
    setTimeout(() => {
      alert("Starting Full Length Test!\n\nGood luck with your practice test!");
      console.log("Full length test initiated");
      setIsStarting(false);
    }, 1500);
  };

  const handleHelpClick = () => {
    alert(
      "Help: The full length test simulates the complete SAT exam experience.\n\n" +
      "It includes:\n" +
      "• Math section\n" +
      "• Reading & Writing section\n" +
      "• Timed conditions\n" +
      "• Detailed results"
    );
    console.log("Help button clicked");
  };

  return (
    <div className="h-screen bg-gradient-to-br from-gray-500 to-gray-600 overflow-hidden relative">
      <div className="h-full bg-gradient-to-br from-[hsl(var(--capybot-bg))] to-[hsl(var(--capybot-bg))]/90 flex items-center justify-center">
        {/* Hamburger Menu */}
        <div className="absolute top-8 left-8">
          <MobileMenu 
            trigger={
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-12 h-12 rounded-full bg-[hsl(var(--capybot-orange))] text-white hover:bg-[hsl(var(--capybot-orange))]/90 hover:scale-105 transition-transform"
                data-testid="button-hamburger-fulltest"
              >
                <Menu className="h-5 w-5" />
              </Button>
            }
          />
        </div>

        {/* Main Card */}
        <Card className="bg-white rounded-[25px] px-16 py-20 text-center shadow-xl max-w-2xl w-[90%] mx-5">
          <h1 className="text-[hsl(var(--capybot-brown))] text-3xl font-semibold mb-10 leading-tight" data-testid="text-main-title">
            Ready for a full length test?
          </h1>
          
          <Button
            onClick={handleStartTest}
            disabled={isStarting}
            className={`
              rounded-[25px] px-12 py-5 text-xl font-semibold transition-all duration-300
              hover:transform hover:-translate-y-1 hover:shadow-lg active:transform active:-translate-y-0.5
              ${isStarting 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-[hsl(var(--capybot-orange))] hover:bg-[hsl(var(--capybot-orange))]/90 shadow-md shadow-[hsl(var(--capybot-orange))]/30 hover:shadow-lg hover:shadow-[hsl(var(--capybot-orange))]/40'
              }
            `}
            data-testid="button-start-test"
          >
            {isStarting ? "Starting..." : "Start"}
          </Button>
        </Card>

      </div>

      {/* Help Button - fixed to viewport bottom right */}
      <Button
        onClick={handleHelpClick}
        variant="ghost"
        size="icon"
        className="w-12 h-12 bg-white rounded-full shadow-md hover:scale-110 hover:shadow-lg text-gray-500 transition-all"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 50
        }}
        data-testid="button-help-fulltest"
      >
        <HelpCircle className="h-5 w-5" />
      </Button>
    </div>
  );
}