import { BrainCircuit, ChevronRight, Send } from 'lucide-react';

interface MentorChatProps {
  showChat: boolean;
  setShowChat: (show: boolean) => void;
  chatMessages: { role: string; text: string }[];
  inputText: string;
  setInputText: (text: string) => void;
  handleSendMessage: (e: React.FormEvent) => void;
}

export function MentorChat({ 
  showChat, 
  setShowChat, 
  chatMessages, 
  inputText, 
  setInputText, 
  handleSendMessage 
}: MentorChatProps) {
  if (!showChat) return null;

  return (
    <div className="w-80 bg-white border-l border-slate-200 flex flex-col shadow-xl z-20 shrink-0">
      <div className="p-4 border-b border-slate-200 bg-primary-600 text-white flex justify-between items-center">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-5 h-5" />
          <h3 className="font-semibold">Mentor Inteligente</h3>
        </div>
        <button onClick={() => setShowChat(false)} className="text-white/80 hover:text-white">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {chatMessages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-lg text-sm shadow-sm ${msg.role === 'user' ? 'bg-primary-600 text-white rounded-br-none' : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'}`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 bg-white border-t border-slate-200">
        <form onSubmit={handleSendMessage} className="relative">
          <input 
            type="text" 
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder="Pregúntale a tu mentor..."
            className="w-full border border-slate-300 rounded-full pl-4 pr-10 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-primary-600 hover:text-primary-700 p-1">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
