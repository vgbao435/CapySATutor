import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Trophy, BookOpen, Calculator } from "lucide-react";

interface ScoreData {
  totalScore: number;
  mathScore: number;
  englishScore: number;
  practiceQuestions: number;
  wrongAnswers: number;
}

interface ScoreDashboardProps {
  scoreData: ScoreData;
}

export default function ScoreDashboard({ scoreData }: ScoreDashboardProps) {
  const { totalScore, mathScore, englishScore, practiceQuestions, wrongAnswers } = scoreData;
  
  return (
    <div className="space-y-6">
      {/* Main Score Display */}
      <Card className="text-center" data-testid="card-main-score">
        <CardHeader>
          <p className="text-sm text-muted-foreground" data-testid="text-score-label">Based on your learning:</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <h2 className="text-6xl font-bold text-primary" data-testid="text-total-score">{totalScore}</h2>
            <div className="flex justify-center gap-8">
              <div className="text-center">
                <div className="text-2xl font-semibold" data-testid="text-math-score">{mathScore}</div>
                <div className="text-sm font-medium" style={{color: '#FF8B6B'}} data-testid="text-math-label">Math</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold" data-testid="text-english-score">{englishScore}</div>
                <div className="text-sm font-medium" style={{color: '#FF8B6B'}} data-testid="text-english-label">English</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Study Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover-elevate" data-testid="card-practice-questions">
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <BookOpen className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Practice Questions</p>
              <p className="text-2xl font-bold" data-testid="text-practice-count">{practiceQuestions}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate" data-testid="card-wrong-answers">
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="p-2 rounded-lg bg-[#FFF5F1] dark:bg-[#FF8B6B]/20">
              <Calculator className="w-5 h-5" style={{color: '#FF8B6B'}} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Review Needed</p>
              <p className="text-2xl font-bold" data-testid="text-wrong-count">{wrongAnswers}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate" data-testid="card-accuracy">
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Trophy className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Accuracy</p>
              <p className="text-2xl font-bold" data-testid="text-accuracy">
                {practiceQuestions > 0 ? Math.round(((practiceQuestions - wrongAnswers) / practiceQuestions) * 100) : 0}%
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Visualization */}
      <Card data-testid="card-progress">
        <CardHeader>
          <CardTitle>Study Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Math Section</span>
              <span data-testid="text-math-progress">{Math.round((mathScore / 800) * 100)}%</span>
            </div>
            <Progress value={(mathScore / 800) * 100} className="h-2" data-testid="progress-math" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>English Section</span>
              <span data-testid="text-english-progress">{Math.round((englishScore / 800) * 100)}%</span>
            </div>
            <Progress value={(englishScore / 800) * 100} className="h-2" data-testid="progress-english" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}