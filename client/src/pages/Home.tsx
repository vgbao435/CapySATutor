import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import CapyBotChat from "@/components/CapyBotChat";
import ScoreDashboard from "@/components/ScoreDashboard";
import QuestionHistory from "@/components/QuestionHistory";
import { BarChart3, MessageSquare, History } from "lucide-react";

export default function Home() {
  // todo: remove mock functionality
  const [scoreData] = useState({
    totalScore: 1260,
    mathScore: 600,
    englishScore: 660,
    practiceQuestions: 15,
    wrongAnswers: 5
  });

  const [questionHistory] = useState([
    {
      id: '1',
      question: 'If 3x + 5 = 14, what is the value of x?',
      type: 'Math' as const,
      isCorrect: true,
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      difficulty: 'Easy' as const
    },
    {
      id: '2',
      question: 'The author\'s main argument in the passage can best be described as...',
      type: 'English' as const,
      isCorrect: false,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      difficulty: 'Medium' as const
    },
    {
      id: '3',
      question: 'Which of the following quadratic equations has roots at x = 2 and x = -3?',
      type: 'Math' as const,
      isCorrect: true,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      difficulty: 'Hard' as const
    }
  ]);

  const handleQuestionSubmit = (question: string) => {
    console.log('New question submitted:', question);
    // todo: integrate with AI analysis backend
  };

  const handleRetryQuestion = (questionId: string) => {
    console.log('Retrying question:', questionId);
    // todo: implement retry functionality
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto p-6">
        <Tabs defaultValue="chat" className="space-y-6" data-testid="main-tabs">
          <TabsList className="grid w-full grid-cols-3" data-testid="tabs-list">
            <TabsTrigger value="chat" className="flex items-center gap-2" data-testid="tab-chat">
              <MessageSquare className="h-4 w-4" />
              Chat with CapyBot
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="flex items-center gap-2" data-testid="tab-dashboard">
              <BarChart3 className="h-4 w-4" />
              Progress Dashboard
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2" data-testid="tab-history">
              <History className="h-4 w-4" />
              Question History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-4" data-testid="content-chat">
            <div className="h-[600px] border rounded-lg bg-card">
              <CapyBotChat onQuestionSubmit={handleQuestionSubmit} />
            </div>
          </TabsContent>

          <TabsContent value="dashboard" className="space-y-4" data-testid="content-dashboard">
            <ScoreDashboard scoreData={scoreData} />
          </TabsContent>

          <TabsContent value="history" className="space-y-4" data-testid="content-history">
            <QuestionHistory history={questionHistory} onRetryQuestion={handleRetryQuestion} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}