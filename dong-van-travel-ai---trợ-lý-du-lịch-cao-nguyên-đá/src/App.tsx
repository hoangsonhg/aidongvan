/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Compass, UtensilsCrossed, LineChart, Menu, X, Landmark, MapPin, Sparkles, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { AssistantMode } from './types';
import ChatWindow from './components/ChatWindow';
import { SYSTEM_INSTRUCTIONS } from './lib/gemini';
import LiveSession from './components/LiveSession';

const MODES: { id: AssistantMode; label: string; icon: any; description: string; color: string }[] = [
  { 
    id: 'tourism', 
    label: 'Khám phá Đồng Văn', 
    icon: Compass, 
    description: 'Tư vấn du lịch, Mã Pì Lèng, Lễ hội...',
    color: 'bg-emerald-600'
  },
  { 
    id: 'restaurant', 
    label: 'Nhà hàng CND', 
    icon: UtensilsCrossed, 
    description: 'Đặt bàn, tư vấn món ăn đặc sắc',
    color: 'bg-orange-600'
  },
  { 
    id: 'marketing', 
    label: 'Quản trị & Marketing', 
    icon: LineChart, 
    description: 'Hỗ trợ doanh nghiệp, chiến lược vùng',
    color: 'bg-indigo-600'
  },
];

export default function App() {
  const [mode, setMode] = useState<AssistantMode>('tourism');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLiveActive, setIsLiveActive] = useState(true);

  const activeMode = MODES.find(m => m.id === mode)!;

  return (
    <div className="flex h-screen bg-stone-50 overflow-hidden">
      {/* Live Session Overlay */}
      <AnimatePresence>
        {isLiveActive && (
          <LiveSession 
            onClose={() => setIsLiveActive(false)} 
            systemInstruction={SYSTEM_INSTRUCTIONS[mode]}
          />
        )}
      </AnimatePresence>
      {/* Sidebar Mobile Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-20 p-2 bg-white rounded-full shadow-md border border-stone-200"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-72 bg-white border-r border-stone-200 z-40 transform transition-transform duration-300 lg:relative lg:translate-x-0 overflow-y-auto flex flex-col",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex flex-col items-center border-b border-stone-100">
          <div className="w-16 h-16 bg-olive-800 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-olive-800/20">
            <Landmark className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-stone-800">Đồng Văn AI</h1>
          <p className="text-xs text-stone-400 font-medium tracking-wider uppercase mt-1">Trợ lý cao cấp vùng cao</p>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMode(m.id);
                setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group text-left",
                mode === m.id 
                  ? "bg-olive-800 text-white shadow-md shadow-olive-800/10" 
                  : "hover:bg-stone-100 text-stone-600"
              )}
            >
              <div className={cn(
                "p-2 rounded-lg transition-colors",
                mode === m.id ? "bg-white/20" : "bg-stone-100 group-hover:bg-stone-200"
              )}>
                <m.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">{m.label}</p>
                <p className={cn(
                  "text-[10px] leading-tight mt-0.5",
                  mode === m.id ? "text-stone-100/70" : "text-stone-400"
                )}>{m.description}</p>
              </div>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <div className="bg-stone-50 rounded-xl p-4 border border-stone-100">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-olive-800" />
              <span className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Thời tiết hôm nay</span>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-2xl font-serif font-bold text-stone-800">18°C</p>
                <p className="text-[10px] text-stone-400 mt-1 uppercase">Đang có nắng nhẹ</p>
              </div>
              <Sparkles className="w-8 h-8 text-yellow-500 animate-pulse" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full items-center justify-center relative bg-stone-50">
        <header className="absolute top-0 left-0 right-0 h-16 bg-white/50 backdrop-blur-md border-b border-stone-200/50 flex items-center justify-between px-6 lg:px-12 z-10">
          <div className="flex items-center gap-2">
            <div className={cn("w-2 h-2 rounded-full", activeMode.color)} />
            <h2 className="font-bold text-stone-700 tracking-tight">{activeMode.label}</h2>
          </div>

          <button 
            onClick={() => setIsLiveActive(true)}
            className="flex items-center gap-2 px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full text-xs font-bold transition-all shadow-lg shadow-red-500/20 active:scale-95"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            LIVE MODE
          </button>
        </header>

        <div className="w-full max-w-4xl mx-auto h-full pt-16 flex flex-col">
          <ChatWindow mode={mode} />
        </div>
      </main>
    </div>
  );
}
