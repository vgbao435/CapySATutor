import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/MobileMenu";
import { Menu, HelpCircle, ArrowRight } from "lucide-react";

export default function Review() {
  const handleReviewItemClick = (itemText: string) => {
    console.log(`Selected: ${itemText}`);
    alert(`Starting ${itemText}!`);
  };

  const handleHelpClick = () => {
    alert("Help: Choose what you'd like to review - your mistakes, saved questions, or start review mode!");
  };

  const reviewOptions = [
    { id: "mistakes", text: "Mistakes" },
    { id: "saved", text: "Saved for review" },
    { id: "review-mode", text: "Review mode" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center p-0">
      <div className="w-full max-w-4xl bg-gradient-to-br from-[hsl(var(--capybot-bg))] to-[hsl(var(--capybot-bg))]/90 min-h-screen relative px-8 py-8">
        {/* Hamburger Menu */}
        <div className="absolute top-8 left-8">
          <MobileMenu 
            trigger={
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-12 h-12 rounded-full bg-[hsl(var(--capybot-orange))] text-white hover:bg-[hsl(var(--capybot-orange))]/90 hover:scale-105 transition-transform"
                data-testid="button-hamburger-review"
              >
                <Menu className="h-5 w-5" />
              </Button>
            }
          />
        </div>

        {/* Main Title */}
        <h1 className="text-center text-[hsl(var(--capybot-orange))] text-3xl font-semibold mt-5 mb-12">
          It's time to review!
        </h1>

        {/* CapyBot Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-[hsl(var(--capybot-green))] rounded-full mx-auto mb-5"></div>
          <div className="text-[hsl(var(--capybot-green))] text-lg font-medium">
            Review with CapyBot!
          </div>
        </div>

        {/* Review Options */}
        <Card className="bg-white rounded-3xl px-8 py-10 shadow-lg mb-10">
          <div className="space-y-0">
            {reviewOptions.map((option, index) => (
              <div
                key={option.id}
                onClick={() => handleReviewItemClick(option.text)}
                className={`
                  flex justify-between items-center py-5 cursor-pointer transition-all duration-300 ease-in-out
                  hover:bg-gray-50 hover:-mx-5 hover:px-5 hover:rounded-xl hover:transform hover:translate-x-1
                  ${index < reviewOptions.length - 1 ? 'border-b border-gray-100' : ''}
                `}
                data-testid={`review-item-${option.id}`}
              >
                <span className="text-[hsl(var(--capybot-green))] text-lg font-medium">
                  {option.text}
                </span>
                <ArrowRight className="text-[hsl(var(--capybot-green))] h-5 w-5 font-bold" />
              </div>
            ))}
          </div>
        </Card>

        {/* Chat Bubble */}
        <div className="relative ml-16 mb-10">
          {/* Small CapyBot Avatar */}
          <div className="absolute -left-12 top-3 w-9 h-9 bg-[hsl(var(--capybot-green))] rounded-full"></div>
          
          {/* Chat Bubble */}
          <Card className="bg-white rounded-3xl px-6 py-5 shadow-md relative">
            {/* Speech Bubble Tail */}
            <div className="absolute -left-3 top-5 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[12px] border-r-white"></div>
            
            <p className="text-gray-600 text-base italic" data-testid="text-capybot-chat">
              What would you like to start with?
            </p>
          </Card>
        </div>

        {/* Help Button */}
        <Button
          onClick={handleHelpClick}
          variant="ghost"
          size="icon"
          className="absolute bottom-8 right-8 w-12 h-12 bg-white rounded-full shadow-md hover:scale-110 hover:shadow-lg text-gray-500 transition-all"
          data-testid="button-help-review"
        >
          <HelpCircle className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}