import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import FeedbackPanel from './components/FeedbackPanel';
import Dashboard from './components/Dashboard';
import { Language, Proficiency, Mode, Message, Goal, LearningStats } from './types';
import { generateTutorResponse, analyzeUserMessage, generateGoals } from './services/geminiService';

// Mock Data for charts
const INITIAL_STATS: LearningStats = {
  vocabularyCount: 142,
  grammarScore: 78,
  totalMessages: 350,
  streakDays: 4,
  history: [
    { date: 'Mon', score: 65 },
    { date: 'Tue', score: 70 },
    { date: 'Wed', score: 68 },
    { date: 'Thu', score: 82 },
    { date: 'Fri', score: 78 },
  ]
};

const App: React.FC = () => {
  // State: Settings
  const [language, setLanguage] = useState<Language>(Language.SPANISH);
  const [proficiency, setProficiency] = useState<Proficiency>(Proficiency.BEGINNER);
  const [mode, setMode] = useState<Mode>(Mode.CASUAL);
  
  // State: Data
  const [messages, setMessages] = useState<Message[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [stats, setStats] = useState<LearningStats>(INITIAL_STATS);
  
  // State: UI
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false); 
  const [currentView, setCurrentView] = useState<'chat' | 'dashboard'>('chat');

  // Load initial goals when language/proficiency changes
  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      const generated = await generateGoals(language, proficiency);
      setGoals(generated.map((text, i) => ({ id: i.toString(), text, completed: false })));
      
      const greetings: Record<string, string> = {
        'Spanish': '¡Hola! Soy tu tutor de español. ¿Cómo puedo ayudarte?',
        'French': 'Bonjour ! Je suis votre tuteur de français. Comment puis-je vous aider ?',
        'German': 'Hallo! Ich bin dein Deutschlehrer. Wie kann ich dir helfen?',
        'Italian': 'Ciao! Sono il tuo tutor di italiano. Come posso aiutarti?',
        'Japanese': 'こんにちは！私はあなたの日本語の家庭教師です。何かお手伝いしましょうか？',
        'Portuguese': 'Olá! Sou seu tutor de português. Como posso ajudar?',
        'English': 'Hello! I am your English tutor. How can I help you today?'
      };

      setMessages([{
        id: 'init',
        role: 'model',
        content: greetings[language] || `Hello! I am your ${language} tutor.`,
        timestamp: Date.now()
      }]);
      setIsLoading(false);
    };
    init();
  }, [language, proficiency]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMsgId = Date.now().toString();
    const userMsg: Message = {
      id: userMsgId,
      role: 'user',
      content: input,
      timestamp: Date.now(),
      feedback: null
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // 1. Generate Feedback (Parallel)
      analyzeUserMessage(userMsg.content, language).then(feedback => {
        if (feedback) {
          setMessages(currentMessages => 
            currentMessages.map(m => 
              m.id === userMsgId ? { ...m, feedback } : m
            )
          );
          
          // Auto select the latest message to show feedback immediately on desktop
          if (window.innerWidth >= 768) {
             setSelectedMessageId(userMsgId);
          }
          
          // Update stats based on feedback (Mock logic)
          setStats(prev => ({
             ...prev,
             grammarScore: feedback.type === 'grammar' ? Math.max(0, prev.grammarScore - 2) : Math.min(100, prev.grammarScore + 1),
             vocabularyCount: feedback.type === 'vocabulary' ? prev.vocabularyCount : prev.vocabularyCount + 1,
             totalMessages: prev.totalMessages + 1
          }));
        }
      });

      // 2. Generate Chat Response
      // Note: messages state here does not include the new userMsg yet because of closure,
      // which is actually correct for the history parameter of ai.chats.create()
      // as we want to pass the history *up to* the new message.
      const historyForAI = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));
      
      const responseText = await generateTutorResponse(historyForAI, userMsg.content, language, proficiency, mode);
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: responseText,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Error in chat flow", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onSelectMessage = (msg: Message) => {
    setSelectedMessageId(msg.id);
    setIsFeedbackOpen(true);
  };

  const selectedMessage = messages.find(m => m.id === selectedMessageId) || null;

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar 
        language={language} setLanguage={setLanguage}
        proficiency={proficiency} setProficiency={setProficiency}
        mode={mode} setMode={setMode}
        goals={goals} setGoals={setGoals}
        currentView={currentView} setCurrentView={setCurrentView}
        isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen}
      />

      <div className="flex-1 flex flex-col h-full relative w-full">
        {/* Mobile Header */}
        <div className="md:hidden h-14 bg-white border-b border-gray-200 flex items-center px-4 justify-between z-10 shrink-0">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-semibold text-gray-800">LinguaFlow</span>
          <div className="w-8" /> {/* Spacer */}
        </div>

        <div className="flex-1 flex overflow-hidden relative">
          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0">
            {currentView === 'chat' ? (
              <ChatArea 
                messages={messages}
                input={input}
                setInput={setInput}
                onSend={handleSendMessage}
                isLoading={isLoading}
                onSelectMessage={onSelectMessage}
                selectedMessageId={selectedMessageId}
              />
            ) : (
              <Dashboard stats={stats} />
            )}
          </div>

          {/* Feedback Panel (Right Side) */}
          {/* Desktop: Always visible if message selected or as placeholder */}
          {/* Mobile: Slide over when isFeedbackOpen is true */}
          {currentView === 'chat' && (
             <div className={`
                absolute inset-y-0 right-0 z-20 w-full md:w-80 bg-white shadow-xl md:shadow-none transform transition-transform duration-300 ease-in-out md:relative md:transform-none md:flex border-l border-gray-200
                ${isFeedbackOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
             `}>
                <FeedbackPanel
                  selectedMessage={selectedMessage}
                  isOpen={true}
                  onClose={() => setIsFeedbackOpen(false)}
                />
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;