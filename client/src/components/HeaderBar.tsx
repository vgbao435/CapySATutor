import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { MobileMenu } from "@/components/MobileMenu";

export function HeaderBar() {
  return (
    <div className="flex items-center justify-start p-6">
      <MobileMenu 
        trigger={
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-12 h-12 rounded-full bg-[hsl(var(--capybot-orange))] text-white hover:bg-[hsl(var(--capybot-orange))]/90"
            data-testid="button-menu"
          >
            <Menu className="h-6 w-6" />
          </Button>
        }
      />
    </div>
  );
}