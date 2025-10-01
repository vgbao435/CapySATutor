import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2, ArrowLeft, CheckCircle2, BookOpen, Lightbulb, Target } from "lucide-react";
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
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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
    setInputText('');
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/analyze-question', {
        method: 'POST',
        body: JSON.stringify({
          content: inputText,
          subject: 'English'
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
  };

  return (
    <div className="min-h-screen bg-[#F5F1E8] flex flex-col">
      {/* Header - CapyBot Theme */}
      <div className="bg-white border-b border-[#E8DCC8] px-4 py-3 sm:px-6 sm:py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <Button 
              asChild
              variant="ghost" 
              size="icon" 
              className="rounded-full"
              aria-label="Back to home"
              data-testid="button-back"
            >
              <Link href="/">
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 text-[#FF8B6B]" />
              </Link>
            </Button>
          
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative">
                <img 
                  src={capyBotIcon} 
                  alt="CapyBot" 
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl shadow-sm"
                  data-testid="img-capybot-logo"
                />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#9CB88D] rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-bold text-gray-800" data-testid="text-chat-title">Chat with CapyBot</h1>
                <p className="text-xs sm:text-sm text-[#FF8B6B] font-medium" data-testid="text-chat-subtitle">SAT Study Assistant</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 overflow-hidden flex flex-col max-w-6xl mx-auto w-full">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 space-y-6" role="log" aria-live="polite" data-testid="chat-messages">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500`}
              data-testid={`message-${message.type}-${message.id}`}
            >
              <div className={`max-w-[85%] sm:max-w-[75%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                {message.type === 'bot' && (
                  <div className="flex items-center gap-2 mb-2 ml-1">
                    <img src={capyBotIcon} alt="CapyBot" className="w-6 h-6 rounded-lg" />
                    <span className="text-sm font-semibold text-gray-700">CapyBot</span>
                  </div>
                )}
                
                <div className={`rounded-2xl p-4 sm:p-5 shadow-sm transition-all hover:shadow-md ${
                  message.type === 'user' 
                    ? 'bg-[#FF8B6B] text-white ml-auto' 
                    : 'bg-white border border-[#E8DCC8]'
                }`}>
                  <p className={`text-sm sm:text-base leading-relaxed ${message.type === 'user' ? 'text-white' : 'text-gray-700'}`} data-testid={`text-message-${message.id}`}>
                    {message.content}
                  </p>
                  
                  {message.analysis && (
                    <div className="mt-5 space-y-4">
                      {/* Quick Info Cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-[#F5F1E8] rounded-xl p-3 border border-[#E8DCC8]">
                          <div className="flex items-center gap-2 mb-1">
                            <Target className="h-4 w-4 text-[#FF8B6B]" />
                            <span className="text-xs font-semibold text-[#FF8B6B]">Question Type</span>
                          </div>
                          <p className="text-sm font-medium text-gray-800" data-testid="text-question-type">{message.analysis.questionType}</p>
                        </div>
                        
                        <div className="bg-[#F5F1E8] rounded-xl p-3 border border-[#E8DCC8]">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle2 className="h-4 w-4 text-[#9CB88D]" />
                            <span className="text-xs font-semibold text-[#9CB88D]">Correct Answer</span>
                          </div>
                          <p className="text-base font-bold text-gray-800" data-testid="text-correct-answer">{message.analysis.correctAnswer}</p>
                        </div>
                        
                        <div className="bg-[#F5F1E8] rounded-xl p-3 border border-[#E8DCC8]">
                          <div className="flex items-center gap-2 mb-1">
                            <BookOpen className="h-4 w-4 text-[#FF8B6B]" />
                            <span className="text-xs font-semibold text-[#FF8B6B]">Subject</span>
                          </div>
                          <p className="text-sm font-medium text-gray-800" data-testid="text-subject">{message.analysis.subject}</p>
                        </div>
                        
                        <div className="bg-[#F5F1E8] rounded-xl p-3 border border-[#E8DCC8]">
                          <div className="flex items-center gap-2 mb-1">
                            <Lightbulb className="h-4 w-4 text-[#FF8B6B]" />
                            <span className="text-xs font-semibold text-[#FF8B6B]">Difficulty</span>
                          </div>
                          <p className="text-sm font-medium text-gray-800" data-testid="text-difficulty">{message.analysis.difficulty}</p>
                        </div>
                      </div>
                      
                      {/* Explanation Section */}
                      <div className="bg-gradient-to-br from-[#F5F1E8] to-white rounded-xl p-4 border border-[#E8DCC8]">
                        <h4 className="font-bold text-sm mb-2 text-[#FF8B6B] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#FF8B6B] rounded-full"></span>
                          Explanation
                        </h4>
                        <p className="text-sm leading-relaxed text-gray-700" data-testid="text-explanation">{message.analysis.explanation}</p>
                      </div>
                      
                      {/* Step-by-Step Process */}
                      <div className="bg-gradient-to-br from-[#F5F1E8] to-white rounded-xl p-4 border border-[#E8DCC8]">
                        <h4 className="font-bold text-sm mb-3 text-[#9CB88D] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#9CB88D] rounded-full"></span>
                          Step-by-Step Process
                        </h4>
                        <div className="space-y-2">
                          {message.analysis.steps.map((step, index) => (
                            <div key={index} className="flex gap-3">
                              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#9CB88D] text-white flex items-center justify-center text-xs font-bold">
                                {index + 1}
                              </div>
                              <p className="text-sm text-gray-700 flex-1 pt-0.5" data-testid={`step-${index}`}>{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Logic Pattern */}
                      <div className="bg-gradient-to-br from-[#FFE8E0] to-white rounded-xl p-4 border border-[#FFD4C8]">
                        <h4 className="font-bold text-sm mb-2 text-[#FF8B6B] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#FF8B6B] rounded-full"></span>
                          Logic Pattern
                        </h4>
                        <p className="text-sm leading-relaxed text-gray-700 italic" data-testid="text-logic-pattern">{message.analysis.logicPattern}</p>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className={`text-xs mt-1.5 px-1 ${message.type === 'user' ? 'text-right' : 'text-left'} text-gray-400`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500">
              <div className="max-w-[85%] sm:max-w-[75%]">
                <div className="flex items-center gap-2 mb-2 ml-1">
                  <img src={capyBotIcon} alt="CapyBot" className="w-6 h-6 rounded-lg" />
                  <span className="text-sm font-semibold text-gray-700">CapyBot</span>
                </div>
                <div className="bg-white border border-[#E8DCC8] rounded-2xl p-5 shadow-sm" role="status" aria-live="polite">
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 motion-safe:animate-spin motion-reduce:animate-none text-[#FF8B6B]" />
                    <span className="text-sm text-gray-600">Analyzing your question...</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area - Fixed at Bottom */}
        <div className="border-t border-[#E8DCC8] bg-white px-4 py-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your SAT question here... Include the full question text and answer choices."
                className="flex-1 min-h-[60px] max-h-[120px] resize-none border-[#E8DCC8] focus:border-[#FF8B6B] focus:ring-[#FF8B6B] rounded-2xl text-sm sm:text-base bg-[#F5F1E8] placeholder:text-gray-400"
                disabled={isLoading}
                aria-label="SAT question input"
                data-testid="input-question"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
              <Button 
                type="submit" 
                disabled={!inputText.trim() || isLoading}
                size="lg"
                className="bg-[#FF8B6B] rounded-2xl"
                aria-label="Send question"
                data-testid="button-send"
              >
                <Send className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </form>
            <p className="text-xs text-gray-400 mt-2 text-center">Press Enter to send, Shift+Enter for new line</p>
          </div>
        </div>
      </div>
    </div>
  );
}
