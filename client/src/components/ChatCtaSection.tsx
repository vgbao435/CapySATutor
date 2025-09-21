import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import capyBotIcon from "@assets/generated_images/CapyBot_mascot_icon_e2b8aa5c.png";

interface ChatCtaSectionProps {
  onChatClick: () => void;
}

export function ChatCtaSection({ onChatClick }: ChatCtaSectionProps) {
  return (
    <Card className="p-8 text-center bg-white rounded-3xl shadow-lg" data-testid="card-chat-section">
      <CardContent className="p-0">
        <Button
          onClick={onChatClick}
          className="w-full max-w-md mx-auto bg-transparent hover:bg-green-50 text-gray-700 border-0 p-8 rounded-3xl"
          data-testid="button-chat-capybot"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-[hsl(var(--capybot-green))] rounded-full flex items-center justify-center">
              <img 
                src={capyBotIcon} 
                alt="CapyBot" 
                className="w-12 h-12 rounded-full"
              />
            </div>
            <span className="text-lg font-medium">Chat with CapyBot!</span>
          </div>
        </Button>
      </CardContent>
    </Card>
  );
}