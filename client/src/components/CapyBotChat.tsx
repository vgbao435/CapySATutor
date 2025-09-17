import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Send, Loader2 } from "lucide-react";
import capyBotIcon from "@assets/generated_images/CapyBot_mascot_icon_e2b8aa5c.png";

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  analysis?: QuestionAnalysis;
}

interface QuestionAnalysis {
  questionType: string;
  correctAnswer: string;
  explanation: string;
  steps: string[];
  logicPattern: string;
}

interface CapyBotChatProps {
  onQuestionSubmit?: (question: string) => void;
}

export default function CapyBotChat({ onQuestionSubmit }: CapyBotChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      content: "Hi! I'm CapyBot, your SAT study assistant. Send me any SAT question and I'll analyze the logic behind it, provide the correct answer, and walk you through the solution step by step.",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    console.log('Question submitted:', inputText);
    
    // Call the onQuestionSubmit callback if provided
    onQuestionSubmit?.(inputText);
    
    // todo: remove mock functionality - simulate AI response
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: "I've analyzed your question! Here's my breakdown:",
        timestamp: new Date(),
        analysis: {
          questionType: "Reading Comprehension",
          correctAnswer: "B",
          explanation: "The passage suggests that the main character's motivation stems from their desire to understand the complex relationship between tradition and progress.",
          steps: [
            "Identify the main theme of the passage",
            "Look for contextual clues about character motivation",
            "Eliminate answers that contradict the passage",
            "Select the answer that best aligns with textual evidence"
          ],
          logicPattern: "This is a typical inference question that requires you to read between the lines and understand implicit meaning rather than explicit statements."
        }
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 2000);

    setInputText('');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" data-testid="chat-messages">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            data-testid={`message-${message.type}-${message.id}`}
          >
            <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
              {message.type === 'bot' && (
                <div className="flex items-center gap-2 mb-2">
                  <img src={capyBotIcon} alt="CapyBot" className="w-6 h-6 rounded" />
                  <span className="text-sm font-medium">CapyBot</span>
                </div>
              )}
              
              <Card className={message.type === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card'}>
                <CardContent className="p-3">
                  <p className="text-sm" data-testid={`text-message-${message.id}`}>{message.content}</p>
                  
                  {message.analysis && (
                    <div className="mt-4 space-y-3 border-t pt-3">
                      <div>
                        <h4 className="font-semibold text-sm" data-testid="text-question-type">Question Type: {message.analysis.questionType}</h4>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-sm" data-testid="text-correct-answer">Correct Answer: {message.analysis.correctAnswer}</h4>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-sm mb-1">Explanation:</h4>
                        <p className="text-sm" data-testid="text-explanation">{message.analysis.explanation}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-sm mb-1">Step-by-Step Process:</h4>
                        <ol className="list-decimal list-inside space-y-1">
                          {message.analysis.steps.map((step, index) => (
                            <li key={index} className="text-sm" data-testid={`step-${index}`}>{step}</li>
                          ))}
                        </ol>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-sm mb-1">Logic Pattern:</h4>
                        <p className="text-sm" data-testid="text-logic-pattern">{message.analysis.logicPattern}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              <div className={`text-xs text-muted-foreground mt-1 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 mb-2">
              <img src={capyBotIcon} alt="CapyBot" className="w-6 h-6 rounded" />
              <span className="text-sm font-medium">CapyBot</span>
            </div>
            <Card className="bg-card ml-8">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Analyzing your question...</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste your SAT question here..."
            className="flex-1 min-h-[80px] resize-none"
            disabled={isLoading}
            data-testid="input-question"
          />
          <Button 
            type="submit" 
            disabled={!inputText.trim() || isLoading}
            data-testid="button-send"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}