import QuestionHistory from '../QuestionHistory';

export default function QuestionHistoryExample() {
  // todo: remove mock functionality
  const mockHistory = [
    {
      id: '1',
      question: 'If 3x + 5 = 14, what is the value of x?',
      type: 'Math' as const,
      isCorrect: true,
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      difficulty: 'Easy' as const
    },
    {
      id: '2',
      question: 'The author\'s main argument in the passage can best be described as...',
      type: 'English' as const,
      isCorrect: false,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      difficulty: 'Medium' as const
    },
    {
      id: '3',
      question: 'Which of the following quadratic equations has roots at x = 2 and x = -3?',
      type: 'Math' as const,
      isCorrect: true,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      difficulty: 'Hard' as const
    }
  ];

  const handleRetryQuestion = (questionId: string) => {
    console.log('Retrying question with ID:', questionId);
  };

  return <QuestionHistory history={mockHistory} onRetryQuestion={handleRetryQuestion} />;
}