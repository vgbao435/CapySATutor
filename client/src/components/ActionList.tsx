import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ActionListProps {
  onPracticeClick: () => void;
  onReviewClick: () => void;
  onFullTestClick: () => void;
}

export function ActionList({ onPracticeClick, onReviewClick, onFullTestClick }: ActionListProps) {
  return (
    <div className="space-y-4">
      <Button
        onClick={onPracticeClick}
        variant="ghost"
        className="w-full justify-between p-6 h-auto bg-[hsl(var(--capybot-green-light))] hover:bg-[hsl(var(--capybot-green-light))]/80 text-[hsl(var(--capybot-green))] rounded-2xl"
        data-testid="button-practice-english"
      >
        <span className="font-medium">Practice 15 English questions</span>
        <ArrowRight className="h-5 w-5" />
      </Button>

      <Button
        onClick={onReviewClick}
        variant="ghost"
        className="w-full justify-between p-6 h-auto bg-[hsl(var(--capybot-green-light))] hover:bg-[hsl(var(--capybot-green-light))]/80 text-[hsl(var(--capybot-green))] rounded-2xl"
        data-testid="button-review-wrong"
      >
        <span className="font-medium">Review 5 wrong answers</span>
        <ArrowRight className="h-5 w-5" />
      </Button>

      <Button
        onClick={onFullTestClick}
        variant="ghost"
        className="w-full justify-between p-6 h-auto bg-[hsl(var(--capybot-green-light))] hover:bg-[hsl(var(--capybot-green-light))]/80 text-[hsl(var(--capybot-green))] rounded-2xl"
        data-testid="button-full-test"
      >
        <span className="font-medium">Complete a full length test</span>
        <ArrowRight className="h-5 w-5" />
      </Button>
    </div>
  );
}