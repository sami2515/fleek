import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { User, MessageCircle, AlertTriangle, Bot, Send, MoreVertical, Phone, Video } from 'lucide-react';

const LiveChats = () => {
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [loading, setLoading] = useState(true);
    const bottomRef = useRef(null);

    // Poll for updates every 3 seconds
    useEffect(() => {
        fetchChats();
        const interval = setInterval(fetchChats, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        // Scroll to bottom when chat opens or history updates
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [selectedChat?.history]);

    const fetchChats = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/chats');
            setChats(res.data);
            // Update selected chat references to keep it live
            if (selectedChat) {
                const updated = res.data.find(c => c._id === selectedChat._id);
                if (updated) setSelectedChat(prev => ({ ...updated, history: updated.history }));
            }
            setLoading(false);
        } catch (error) {
            console.error("Error fetching chats", error);
        }
    };

    const toggleAi = async (chatId, currentStatus) => {
        try {
            await axios.post(`http://localhost:5000/api/admin/chats/${chatId}/toggle-ai`, {
                isActive: !currentStatus
            });
            fetchChats();
            // Optimistic update
            setSelectedChat(prev => ({ ...prev, isAiActive: !currentStatus }));
        } catch (error) {
            console.error("Error toggling AI", error);
        }
    };

    if (loading) return (
        <div className="flex h-full items-center justify-center text-slate-400 animate-pulse">
            <div className="flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                <p>Loading conversations...</p>
            </div>
        </div>
    );

    return (
        <div className="flex h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

            {/* Sidebar List */}
            <div className="w-1/3 border-r border-slate-100 flex flex-col bg-slate-50/30">
                <div className="p-4 border-b border-slate-100">
                    <input
                        type="text"
                        placeholder="Search messages..."
                        className="w-full px-4 py-2.5 rounded-xl bg-white border-none shadow-sm focus:ring-2 focus:ring-indigo-100 outline-none text-sm placeholder-slate-400"
                    />
                </div>

                <div className="flex-1 overflow-y-auto">
                    {chats.map(chat => (
                        <div
                            key={chat._id}
                            onClick={() => setSelectedChat(chat)}
                            className={`p-4 border-b border-slate-50 cursor-pointer transition-all hover:bg-white hover:shadow-md ${selectedChat?._id === chat._id ? 'bg-white border-l-4 border-indigo-500 shadow-md z-10' : 'border-l-4 border-transparent'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <div className="flex items-center gap-3">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm ${selectedChat?._id === chat._id ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                                        <User size={20} />
                                    </div>
                                    <div>
                                        <h3 className={`font-semibold text-sm ${selectedChat?._id === chat._id ? 'text-indigo-900' : 'text-slate-700'}`}>{chat.phoneNumber}</h3>
                                        <p className="text-xs text-slate-400 mt-1">
                                            {new Date(chat.lastInteraction).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                                {chat.needsHuman && (
                                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                                )}
                            </div>
                            <div className="ml-15 pl-1">
                                <p className="text-xs text-slate-500 truncate w-full pr-4">
                                    {chat.history[chat.history.length - 1]?.parts[0] || 'No messages'}
                                </p>
                                {chat.needsHuman && (
                                    <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-red-500 bg-red-50 px-2 py-1 rounded-full">
                                        <AlertTriangle size={10} /> Human Needed
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="w-2/3 flex flex-col bg-white relative">
                {selectedChat ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white/80 backdrop-blur-sm z-10 sticky top-0">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center">
                                    <span className="font-bold text-sm">#</span>
                                </div>
                                <div>
                                    <h2 className="font-bold text-slate-800">{selectedChat.phoneNumber}</h2>
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full ${selectedChat.isAiActive ? 'bg-green-500' : 'bg-amber-400'}`}></span>
                                        <span className="text-xs font-medium text-slate-500">{selectedChat.isAiActive ? 'AI Automopilot On' : 'AI Paused'}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => toggleAi(selectedChat._id, selectedChat.isAiActive)}
                                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all shadow-sm flex items-center gap-2 ${selectedChat.isAiActive
                                            ? 'bg-amber-50 text-amber-600 border border-amber-200 hover:bg-amber-100'
                                            : 'bg-green-50 text-green-600 border border-green-200 hover:bg-green-100'
                                        }`}
                                >
                                    <Bot size={14} />
                                    {selectedChat.isAiActive ? 'Pause AI' : 'Activate AI'}
                                </button>
                                <div className="h-8 w-px bg-slate-200 mx-1"></div>
                                <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Phone size={18} /></button>
                                <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Video size={18} /></button>
                                <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><MoreVertical size={18} /></button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                            {selectedChat.history.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'} group`}>
                                    <div className={`flex flex-col max-w-[70%] ${msg.role === 'user' ? 'items-start' : 'items-end'}`}>
                                        <div className={`
                      p-4 rounded-2xl shadow-sm text-sm leading-relaxed relative
                      ${msg.role === 'user'
                                                ? 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                                                : 'bg-indigo-600 text-white shadow-indigo-200 rounded-tr-none'
                                            }
                    `}>
                                            {msg.parts[0]}
                                        </div>
                                        <span className="text-[10px] text-slate-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity px-1">
                                            {msg.role === 'user' ? 'User' : 'Assistant'} • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </div>
                            ))}
                            <div ref={bottomRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-slate-100 bg-white">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Type a message to reply manually..."
                                    className="w-full pl-5 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all placeholder-slate-400 text-sm"
                                />
                                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200">
                                    <Send size={16} />
                                </button>
                            </div>
                            <p className="text-center text-[10px] text-slate-300 mt-2">
                                Manual replies will automatically pause the AI for 5 minutes.
                            </p>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center bg-slate-50/30">
                        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-200 mb-6">
                            <MessageCircle size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">Select a Conversation</h3>
                        <p className="text-slate-400 max-w-xs text-center">Choose a chat from the left sidebar to view details, history, and manage AI settings.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LiveChats;
