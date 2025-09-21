import { Card, CardContent } from "@/components/ui/card";

export function ScoreCard() {
  return (
    <Card className="p-8 text-center bg-white rounded-3xl shadow-lg" data-testid="card-score-display">
      <CardContent className="p-0">
        <p className="text-[hsl(var(--capybot-orange-text))] text-lg mb-4" data-testid="text-learning-header">
          Based on your learning:
        </p>
        
        <div className="mb-8">
          <h1 className="text-8xl font-bold text-[hsl(var(--capybot-brown))] mb-6" data-testid="text-total-score">
            1260
          </h1>
          
          <div className="flex justify-center gap-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-[hsl(var(--capybot-brown))] mb-1" data-testid="text-math-score">
                600
              </div>
              <div className="text-[hsl(var(--capybot-orange-text))] text-lg font-medium" data-testid="text-math-label">
                Math
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[hsl(var(--capybot-brown))] mb-1" data-testid="text-english-score">
                660
              </div>
              <div className="text-[hsl(var(--capybot-orange-text))] text-lg font-medium" data-testid="text-english-label">
                English
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}