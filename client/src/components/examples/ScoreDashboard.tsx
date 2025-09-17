import ScoreDashboard from '../ScoreDashboard';

export default function ScoreDashboardExample() {
  // todo: remove mock functionality
  const mockScoreData = {
    totalScore: 1260,
    mathScore: 600,
    englishScore: 660,
    practiceQuestions: 15,
    wrongAnswers: 5
  };

  return <ScoreDashboard scoreData={mockScoreData} />;
}