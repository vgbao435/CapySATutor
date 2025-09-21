import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ActionListProps {
  onPracticeClick: () => void;
  onReviewClick: () => void;
  onFullTestClick: () => void;
}

export function ActionList({ onPracticeClick, onReviewClick, onFullTestClick }: ActionListProps) {
  return (
    <div className="space-y-5">
      <Button
        onClick={onPracticeClick}
        variant="ghost"
        className="w-full justify-between px-8 py-7 h-auto bg-[hsl(var(--capybot-green-light))] text-[hsl(var(--capybot-green))] rounded-[var(--capybot-radius-large)] shadow-sm"
        data-testid="button-practice-english"
      >
        <span className="font-semibold text-lg">Practice 15 English questions</span>
        <ArrowRight className="h-6 w-6" />
      </Button>

      <Button
        onClick={onReviewClick}
        variant="ghost"
        className="w-full justify-between px-8 py-7 h-auto bg-[hsl(var(--capybot-green-light))] text-[hsl(var(--capybot-green))] rounded-[var(--capybot-radius-large)] shadow-sm"
        data-testid="button-review-wrong"
      >
        <span className="font-semibold text-lg">Review 5 wrong answers</span>
        <ArrowRight className="h-6 w-6" />
      </Button>

      <Button
        onClick={onFullTestClick}
        variant="ghost"
        className="w-full justify-between px-8 py-7 h-auto bg-[hsl(var(--capybot-green-light))] text-[hsl(var(--capybot-green))] rounded-[var(--capybot-radius-large)] shadow-sm"
        data-testid="button-full-test"
      >
        <span className="font-semibold text-lg">Complete a full length test</span>
        <ArrowRight className="h-6 w-6" />
      </Button>
    </div>
  );
}