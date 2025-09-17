import CapyBotChat from '../CapyBotChat';

export default function CapyBotChatExample() {
  const handleQuestionSubmit = (question: string) => {
    console.log('Question submitted to CapyBot:', question);
  };

  return (
    <div className="h-[600px]">
      <CapyBotChat onQuestionSubmit={handleQuestionSubmit} />
    </div>
  );
}