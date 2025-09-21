import { Button } from "@/components/ui/button";
import { HelpCircle } from "lucide-react";

export function HelpFab() {
  return (
    <div className="fixed bottom-6 right-6">
      <Button
        variant="ghost"
        size="icon"
        className="w-12 h-12 rounded-full bg-[hsl(var(--capybot-help-bg))] shadow-lg"
        data-testid="button-help"
        onClick={() => console.log("Help clicked!")}
      >
        <HelpCircle className="h-6 w-6 text-gray-600" />
      </Button>
    </div>
  );
}