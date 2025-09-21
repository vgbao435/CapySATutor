import { useLocation } from "wouter";
import { HeaderBar } from "@/components/HeaderBar";
import { ScoreCard } from "@/components/ScoreCard";
import { ChatCtaSection } from "@/components/ChatCtaSection";
import { ActionList } from "@/components/ActionList";
import { HelpFab } from "@/components/HelpFab";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const handleChatClick = () => {
    console.log("Chat with CapyBot clicked!");
    setLocation("/chat");
  };

  const handlePracticeClick = () => {
    console.log("Practice English questions clicked!");
  };

  const handleReviewClick = () => {
    console.log("Review wrong answers clicked!");
  };

  const handleFullTestClick = () => {
    console.log("Complete full length test clicked!");
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--capybot-bg))]">
      <HeaderBar />

      {/* Main Content */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Left Column - Score Display & Chat */}
          <div className="lg:col-span-2 space-y-6">
            <ScoreCard />
            <ChatCtaSection onChatClick={handleChatClick} />
          </div>

          {/* Right Column - Action Items */}
          <div>
            <ActionList 
              onPracticeClick={handlePracticeClick}
              onReviewClick={handleReviewClick}
              onFullTestClick={handleFullTestClick}
            />
          </div>
        </div>
      </div>

      <HelpFab />
    </div>
  );
}