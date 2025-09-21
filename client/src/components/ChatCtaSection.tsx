import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import capyBotIcon from "@assets/generated_images/CapyBot_mascot_icon_e2b8aa5c.png";

interface ChatCtaSectionProps {
  onChatClick: () => void;
}

export function ChatCtaSection({ onChatClick }: ChatCtaSectionProps) {
  return (
    <Card className="p-10 text-center bg-[hsl(var(--capybot-card-bg))] rounded-[var(--capybot-radius-large)] shadow-md" data-testid="card-chat-section">
      <CardContent className="p-0">
        <Button
          onClick={onChatClick}
          className="w-full max-w-md mx-auto bg-transparent text-[hsl(var(--capybot-text-primary))] border-0 p-6 rounded-[var(--capybot-radius-large)]"
          data-testid="button-chat-capybot"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 bg-[hsl(var(--capybot-green))] rounded-full flex items-center justify-center">
              <img 
                src={capyBotIcon} 
                alt="CapyBot" 
                className="w-14 h-14 rounded-full"
              />
            </div>
            <span className="text-xl font-semibold">Chat with CapyBot!</span>
          </div>
        </Button>
      </CardContent>
    </Card>
  );
}