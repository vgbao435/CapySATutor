import { useState } from "react";
import { useLocation } from "wouter";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

interface MobileMenuProps {
  trigger: React.ReactNode;
}

interface MenuItem {
  id: string;
  label: string;
  path: string;
  showChevron?: boolean;
}

const menuItems: MenuItem[] = [
  { id: "home", label: "Home", path: "/", showChevron: true },
  { id: "practice", label: "Practice Mode", path: "/practice" },
  { id: "review", label: "Review Mode", path: "/review" },
  { id: "fulltest", label: "Full Length Practice", path: "/fulltest" },
  { id: "game", label: "Game Mode", path: "/game" },
];

export function MobileMenu({ trigger }: MobileMenuProps) {
  const [, setLocation] = useLocation();
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleItemClick = (item: MenuItem) => {
    console.log("Selected:", item.label);
    setLocation(item.path);
    setIsOpen(false); // Close menu after selection
  };

  const isActiveItem = (path: string) => {
    return location === path;
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        {trigger}
      </SheetTrigger>
      <SheetContent 
        side="left" 
        className="w-[280px] p-0 bg-white border-none"
        data-testid="mobile-menu"
      >
        <div className="flex flex-col h-full pt-8 pb-8 px-5 gap-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`
                relative py-5 px-4 text-center rounded-[25px] text-base font-medium 
                cursor-pointer transition-all duration-300 ease-in-out
                hover:transform hover:-translate-y-0.5 hover:shadow-lg
                ${isActiveItem(item.path)
                  ? 'bg-[hsl(var(--capybot-orange))] text-white shadow-lg shadow-[hsl(var(--capybot-orange))]/40 hover:shadow-xl hover:shadow-[hsl(var(--capybot-orange))]/60'
                  : 'bg-[hsl(var(--capybot-orange))]/10 text-[hsl(var(--capybot-orange))] hover:shadow-md hover:shadow-black/15'
                }
              `}
              data-testid={`menu-item-${item.id}`}
            >
              {item.showChevron && isActiveItem(item.path) && (
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-xs opacity-70">
                  ❮❯
                </div>
              )}
              {item.label}
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}