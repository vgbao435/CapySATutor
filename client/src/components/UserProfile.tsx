import { Card, CardContent } from "@/components/ui/card";

export function UserProfile() {
  return (
    <Card className="px-4 py-2 mb-6" data-testid="card-user-profile">
      <CardContent className="flex items-center gap-3 p-0">
        <div className="w-10 h-10 bg-[hsl(var(--capybot-green))] rounded-full flex items-center justify-center">
          <div className="w-6 h-6 bg-[hsl(var(--capybot-green))]/80 rounded-full"></div>
        </div>
        <div>
          <p className="font-semibold text-sm" data-testid="text-username">Name</p>
          <p className="text-xs text-muted-foreground" data-testid="text-user-handle">@user123</p>
        </div>
      </CardContent>
    </Card>
  );
}