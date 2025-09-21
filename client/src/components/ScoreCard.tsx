import { Card, CardContent } from "@/components/ui/card";

export function ScoreCard() {
  return (
    <Card className="p-12 text-center bg-[hsl(var(--capybot-card-bg))] rounded-[var(--capybot-radius-large)] shadow-lg" data-testid="card-score-display">
      <CardContent className="p-0">
        <p className="text-[hsl(var(--capybot-orange-text))] text-xl mb-6 font-medium" data-testid="text-learning-header">
          Based on your learning:
        </p>
        
        <div className="mb-6">
          <h1 className="text-[7rem] font-extrabold text-[hsl(var(--capybot-brown))] mb-8 leading-none" data-testid="text-total-score">
            1260
          </h1>
          
          <div className="flex justify-center gap-20">
            <div className="text-center">
              <div className="text-5xl font-bold text-[hsl(var(--capybot-brown))] mb-2" data-testid="text-math-score">
                600
              </div>
              <div className="text-[hsl(var(--capybot-orange-text))] text-xl font-semibold" data-testid="text-math-label">
                Math
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[hsl(var(--capybot-brown))] mb-2" data-testid="text-english-score">
                660
              </div>
              <div className="text-[hsl(var(--capybot-orange-text))] text-xl font-semibold" data-testid="text-english-label">
                English
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}