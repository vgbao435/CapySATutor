import { Card, CardContent } from "@/components/ui/card";

export function UserProfile() {
  return (
    <Card className="px-8 py-10 mb-6 w-full min-h-[240px]" data-testid="card-user-profile">
      <CardContent className="flex flex-col items-center text-center p-0 space-y-5">
        <div className="w-20 h-20 bg-[hsl(var(--capybot-green))] rounded-full flex items-center justify-center shadow-lg">
          <div className="w-12 h-12 bg-[hsl(var(--capybot-green))]/80 rounded-full"></div>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-xl text-gray-800" data-testid="text-username">Name</p>
          <p className="text-base text-muted-foreground" data-testid="text-user-handle">@user123</p>
        </div>
        <div className="pt-3 space-y-3 w-full">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Study Streak</span>
            <span className="font-semibold text-[hsl(var(--capybot-green))]">7 days</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Total Questions</span>
            <span className="font-semibold text-[hsl(var(--capybot-green))]">156</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Accuracy Rate</span>
            <span className="font-semibold text-[hsl(var(--capybot-green))]">84%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}