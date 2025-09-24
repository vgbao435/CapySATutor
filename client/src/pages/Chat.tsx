import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Send, Loader2, ArrowLeft, Moon, Sun } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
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
  subject: string;
  difficulty: string;
}

export default function Chat() {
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
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains('dark')
  );

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newTheme);
    console.log(`Theme switched to: ${newTheme ? "dark" : "light"}`);
  };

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
    
    try {
      const response = await fetch('/api/analyze-question', {
        method: 'POST',
        body: JSON.stringify({
          content: inputText,
          subject: 'English' // Default, will be determined by AI
        }),
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (data.success) {
        const analysis = data.analysis;
        const botResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          type: 'bot',
          content: "I've analyzed your question! Here's my breakdown:",
          timestamp: new Date(),
          analysis
        };
        
        setMessages(prev => [...prev, botResponse]);
      } else {
        throw new Error(data.error || 'Analysis failed');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: "I'm sorry, I encountered an error analyzing your question. Please try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }

    setInputText('');
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#E8D5B7' }}>
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b" style={{borderColor: '#FFE4DC'}}>
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button 
              variant="ghost" 
              size="icon" 
              className="w-10 h-10 hover:bg-[#FFF5F1]"
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          
          <div className="flex items-center gap-3">
            <img 
              src={capyBotIcon} 
              alt="CapyBot" 
              className="w-10 h-10 rounded-lg"
              data-testid="img-capybot-logo"
            />
            <div>
              <h1 className="text-xl font-semibold text-amber-800" data-testid="text-chat-title">Chat with CapyBot</h1>
              <p className="text-sm" style={{color: '#FF8B6B'}} data-testid="text-chat-subtitle">SAT Question Analysis</p>
            </div>
          </div>
        </div>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleTheme}
          className="w-10 h-10"
          data-testid="button-theme-toggle"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>

      {/* Chat Container */}
      <div className="max-w-4xl mx-auto p-6">
        <Card className="h-[600px] bg-white rounded-3xl shadow-lg flex flex-col" data-testid="card-chat-container">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4" data-testid="chat-messages">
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
                      <span className="text-sm font-medium text-amber-800">CapyBot</span>
                    </div>
                  )}
                  
                  <Card className={`${message.type === 'user' ? 'text-white' : ''}`} style={message.type === 'user' ? {backgroundColor: '#FF8B6B'} : {backgroundColor: '#FFF5F1', borderColor: '#FFE4DC'}}>
                    <CardContent className="p-4">
                      <p className="text-sm" data-testid={`text-message-${message.id}`}>{message.content}</p>
                      
                      {message.analysis && (
                        <div className="mt-4 space-y-3 border-t pt-3" style={{borderColor: '#FFE4DC'}}>
                          <div className="grid grid-cols-2 gap-4 text-xs">
                            <div>
                              <span className="font-semibold" style={{color: '#E5704F'}}>Question Type:</span>
                              <p className="text-amber-800" data-testid="text-question-type">{message.analysis.questionType}</p>
                            </div>
                            <div>
                              <span className="font-semibold" style={{color: '#E5704F'}}>Correct Answer:</span>
                              <p className="text-amber-800 font-bold" data-testid="text-correct-answer">{message.analysis.correctAnswer}</p>
                            </div>
                            <div>
                              <span className="font-semibold" style={{color: '#E5704F'}}>Subject:</span>
                              <p className="text-amber-800" data-testid="text-subject">{message.analysis.subject}</p>
                            </div>
                            <div>
                              <span className="font-semibold" style={{color: '#E5704F'}}>Difficulty:</span>
                              <p className="text-amber-800" data-testid="text-difficulty">{message.analysis.difficulty}</p>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-sm mb-1" style={{color: '#E5704F'}}>Explanation:</h4>
                            <p className="text-sm text-amber-800" data-testid="text-explanation">{message.analysis.explanation}</p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-sm mb-1" style={{color: '#E5704F'}}>Step-by-Step Process:</h4>
                            <ol className="list-decimal list-inside space-y-1">
                              {message.analysis.steps.map((step, index) => (
                                <li key={index} className="text-sm text-amber-800" data-testid={`step-${index}`}>{step}</li>
                              ))}
                            </ol>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-sm mb-1" style={{color: '#E5704F'}}>Logic Pattern:</h4>
                            <p className="text-sm text-amber-800" data-testid="text-logic-pattern">{message.analysis.logicPattern}</p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  
                  <div className={`text-xs mt-1 ${message.type === 'user' ? 'text-right' : 'text-left'}`} style={{color: '#FF8B6B'}}>
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 mb-2">
                  <img src={capyBotIcon} alt="CapyBot" className="w-6 h-6 rounded" />
                  <span className="text-sm font-medium text-amber-800">CapyBot</span>
                </div>
                <Card className="ml-8" style={{backgroundColor: '#FFF5F1', borderColor: '#FFE4DC'}}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" style={{color: '#FF8B6B'}} />
                      <span className="text-sm text-amber-800">Analyzing your question...</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t p-6" style={{borderColor: '#FFE4DC'}}>
            <form onSubmit={handleSubmit} className="flex gap-3">
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your SAT question here... Include the full question text and answer choices if applicable."
                className="flex-1 min-h-[80px] resize-none border-[#FFE4DC] focus:border-[#FF8B6B]"
                disabled={isLoading}
                data-testid="input-question"
              />
              <Button 
                type="submit" 
                disabled={!inputText.trim() || isLoading}
                className="text-white px-6 bg-[#FF8B6B] hover:bg-[#E5704F]"
                data-testid="button-send"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}