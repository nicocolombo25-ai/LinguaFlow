import React from 'react';
import { Message, Feedback } from '../types';
import { AlertCircle, CheckCircle, Info, GraduationCap } from 'lucide-react';

interface FeedbackPanelProps {
  selectedMessage: Message | null;
  isOpen: boolean;
  onClose: () => void;
}

const FeedbackPanel: React.FC<FeedbackPanelProps> = ({ selectedMessage, isOpen, onClose }) => {
  if (!isOpen) return null;

  const feedback = selectedMessage?.feedback;

  const getTypeColor = (type?: string) => {
    switch (type) {
      case 'grammar': return 'text-red-600 bg-red-50 border-red-200';
      case 'vocabulary': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'syntax': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'praise': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getTypeIcon = (type?: string) => {
    switch (type) {
      case 'praise': return <CheckCircle className="w-5 h-5" />;
      default: return <AlertCircle className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-full h-full md:w-80 bg-white border-l border-gray-200 flex flex-col absolute right-0 top-0 bottom-0 z-20 md:relative shadow-xl md:shadow-none">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <div className="flex items-center gap-2 text-gray-800">
          <GraduationCap className="w-5 h-5 text-indigo-600" />
          <h2 className="font-semibold">Tutor Feedback</h2>
        </div>
        <button onClick={onClose} className="md:hidden text-gray-400 hover:text-gray-600">
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {!selectedMessage ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 space-y-3">
            <Info className="w-10 h-10 text-gray-300" />
            <p className="text-sm">Click on any of your messages in the chat to see detailed AI feedback.</p>
          </div>
        ) : !feedback ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
            <p className="text-sm">No feedback generated for this message.</p>
          </div>
        ) : (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Original Message</h3>
              <div className="p-3 bg-gray-50 rounded-lg text-gray-700 italic border border-gray-100">
                "{selectedMessage.content}"
              </div>
            </div>

            {feedback.correction && feedback.correction !== feedback.originalText && (
              <div>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Suggested Correction</h3>
                <div className="p-3 bg-indigo-50 rounded-lg text-indigo-900 border border-indigo-100 font-medium">
                  {feedback.correction}
                </div>
              </div>
            )}

            <div className={`p-4 rounded-xl border ${getTypeColor(feedback.type)}`}>
              <div className="flex items-center gap-2 mb-2 font-medium capitalize">
                {getTypeIcon(feedback.type)}
                {feedback.type}
              </div>
              <p className="text-sm leading-relaxed opacity-90">
                {feedback.explanation}
              </p>
            </div>
            
            {feedback.tone === 'encouraging' && (
              <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-2 rounded-lg justify-center">
                 <span className="text-lg">💪</span> Keep up the great work!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackPanel;