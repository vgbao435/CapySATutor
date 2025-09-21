import { useLocation } from "wouter";
import { Plus, Minus, X, Equal, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/MobileMenu";
import { Menu, HelpCircle } from "lucide-react";

export default function Practice() {
  const [, setLocation] = useLocation();

  const handleMathClick = () => {
    console.log("Math practice selected");
    // TODO: Navigate to math practice
    alert("Starting Math Practice!");
  };

  const handleReadingClick = () => {
    console.log("Reading & Writing practice selected");
    // TODO: Navigate to reading practice
    alert("Starting Reading & Writing Practice!");
  };

  const handleHelpClick = () => {
    alert("Help: Choose Math or Reading & Writing to start practicing!");
  };

  const menuItems = [
    { id: "home", label: "Home", path: "/", isActive: false },
    { id: "practice", label: "Practice Mode", path: "/practice", isActive: true },
    { id: "review", label: "Review Mode", path: "/review", isActive: false },
    { id: "fulltest", label: "Full Length Practice", path: "/fulltest", isActive: false },
    { id: "game", label: "Game Mode", path: "/game", isActive: false },
  ];

  const handleMenuClick = (path: string) => {
    setLocation(path);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div className="w-[250px] bg-gray-50 flex flex-col p-0">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleMenuClick(item.path)}
            className={`
              mx-4 my-2 py-5 px-6 text-center text-base font-medium cursor-pointer
              transition-all duration-300 ease-in-out rounded-[25px]
              hover:transform hover:-translate-y-0.5 hover:shadow-md hover:shadow-black/10
              ${item.isActive
                ? 'bg-[hsl(var(--capybot-orange))] text-white'
                : 'bg-[hsl(var(--capybot-orange))]/10 text-[hsl(var(--capybot-orange))]'
              }
            `}
            data-testid={`sidebar-menu-${item.id}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gradient-to-br from-[hsl(var(--capybot-bg))] to-[hsl(var(--capybot-bg))]/80 relative flex flex-col">
        {/* Hamburger Menu */}
        <div className="absolute top-6 left-6 z-10">
          <MobileMenu 
            trigger={
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-11 h-11 rounded-full bg-[hsl(var(--capybot-orange))] text-white hover:bg-[hsl(var(--capybot-orange))]/90"
                data-testid="button-hamburger-practice"
              >
                <Menu className="h-4 w-4" />
              </Button>
            }
          />
        </div>

        {/* Page Title */}
        <div className="text-center text-white/80 text-xl font-normal mt-4 mb-0">
          practice
        </div>

        {/* Content Area */}
        <div className="flex-1 flex items-center justify-center px-10">
          <div className="flex gap-32 items-center">
            {/* Math Card */}
            <Card 
              className="bg-white rounded-[25px] p-12 text-center w-56 cursor-pointer transition-all duration-300 ease-in-out shadow-lg hover:transform hover:-translate-y-2 hover:shadow-xl"
              onClick={handleMathClick}
              data-testid="card-math-practice"
            >
              <div className="grid grid-cols-2 gap-2 mb-6 justify-items-center">
                <div className="w-12 h-12 bg-[hsl(var(--capybot-green))] rounded-xl flex items-center justify-center text-white text-xl font-bold">
                  <Plus className="w-5 h-5" />
                </div>
                <div className="w-12 h-12 bg-[hsl(var(--capybot-green))] rounded-xl flex items-center justify-center text-white text-xl font-bold">
                  <Minus className="w-5 h-5" />
                </div>
                <div className="w-12 h-12 bg-[hsl(var(--capybot-green))] rounded-xl flex items-center justify-center text-white text-xl font-bold">
                  <X className="w-5 h-5" />
                </div>
                <div className="w-12 h-12 bg-[hsl(var(--capybot-green))] rounded-xl flex items-center justify-center text-white text-xl font-bold">
                  <Equal className="w-5 h-5" />
                </div>
              </div>
              <div className="text-[hsl(var(--capybot-green))] text-lg font-semibold">
                Math
              </div>
            </Card>

            {/* Reading & Writing Card */}
            <Card 
              className="bg-white rounded-[25px] p-12 text-center w-56 cursor-pointer transition-all duration-300 ease-in-out shadow-lg hover:transform hover:-translate-y-2 hover:shadow-xl"
              onClick={handleReadingClick}
              data-testid="card-reading-practice"
            >
              <div className="w-24 h-16 bg-[hsl(var(--capybot-green))] rounded-xl mx-auto mb-6 flex items-center justify-center relative">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div className="text-[hsl(var(--capybot-green))] text-lg font-semibold leading-tight">
                Reading<br />&<br />Writing
              </div>
            </Card>
          </div>
        </div>

        {/* Help Button */}
        <Button
          onClick={handleHelpClick}
          variant="ghost"
          size="icon"
          className="absolute bottom-6 right-6 w-11 h-11 bg-white rounded-full shadow-md hover:scale-105 hover:shadow-lg text-gray-500"
          data-testid="button-help-practice"
        >
          <HelpCircle className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}