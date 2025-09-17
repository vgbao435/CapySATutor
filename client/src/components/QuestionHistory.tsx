import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, CheckCircle, XCircle, RotateCcw } from "lucide-react";

interface HistoryItem {
  id: string;
  question: string;
  type: 'Math' | 'English';
  isCorrect?: boolean;
  timestamp: Date;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

interface QuestionHistoryProps {
  history?: HistoryItem[];
  onRetryQuestion?: (questionId: string) => void;
}

export default function QuestionHistory({ history = [], onRetryQuestion }: QuestionHistoryProps) {
  return (
    <Card data-testid="card-question-history">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Questions
        </CardTitle>
      </CardHeader>
      <CardContent>
        {history.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p data-testid="text-no-history">No questions analyzed yet.</p>
            <p className="text-sm mt-1">Start by asking CapyBot to analyze a SAT question!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between p-3 bg-muted/50 rounded-lg hover-elevate"
                data-testid={`history-item-${item.id}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" data-testid={`badge-type-${item.id}`}>
                      {item.type}
                    </Badge>
                    <Badge 
                      variant={item.difficulty === 'Easy' ? 'default' : item.difficulty === 'Medium' ? 'secondary' : 'destructive'}
                      data-testid={`badge-difficulty-${item.id}`}
                    >
                      {item.difficulty}
                    </Badge>
                    {item.isCorrect !== undefined && (
                      <div className="flex items-center">
                        {item.isCorrect ? (
                          <CheckCircle className="h-4 w-4 text-green-500" data-testid={`icon-correct-${item.id}`} />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" data-testid={`icon-incorrect-${item.id}`} />
                        )}
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-foreground truncate" data-testid={`text-question-${item.id}`}>
                    {item.question}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1" data-testid={`text-time-${item.id}`}>
                    {item.timestamp.toLocaleDateString()} at {item.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    console.log('Retrying question:', item.id);
                    onRetryQuestion?.(item.id);
                  }}
                  data-testid={`button-retry-${item.id}`}
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}