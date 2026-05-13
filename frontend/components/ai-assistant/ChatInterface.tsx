'use client'

import React, { useState } from 'react'
import { PaperAirplaneIcon } from '@heroicons/react/24/solid'

interface Message {
    id: string
    text: string
    sender: 'user' | 'ai'
    timestamp: Date
}

export function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'سلام! زه څنګه مرسته کولی شم؟ (Hello! How can I help you?)',
            sender: 'ai',
            timestamp: new Date()
        }
    ])
    const [input, setInput] = useState('')
    const [language, setLanguage] = useState<'english' | 'pashto' | 'dari'>('english')

    const sendMessage = async () => {
        if (!input.trim()) return

        const userMessage: Message = {
            id: Date.now().toString(),
            text: input,
            sender: 'user',
            timestamp: new Date()
        }

        setMessages([...messages, userMessage])
        setInput('')

        // Simulate AI response
        setTimeout(() => {
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: 'I can help you with passport applications, visa services, education, health records, and job opportunities. What would you like to know?',
                sender: 'ai',
                timestamp: new Date()
            }
            setMessages(prev => [...prev, aiMessage])
        }, 1000)
    }

    return (
        <div className="flex flex-col h-[600px] bg-white rounded-lg shadow-lg">
            {/* Header */}
            <div className="p-4 bg-afghan-green text-white rounded-t-lg">
                <h2 className="text-xl font-bold">AI Government Assistant</h2>
                <div className="flex gap-2 mt-2">
                    <button
                        onClick={() => setLanguage('english')}
                        className={`px-3 py-1 rounded ${language === 'english' ? 'bg-white text-afghan-green' : 'bg-green-700'}`}
                    >
                        English
                    </button>
                    <button
                        onClick={() => setLanguage('pashto')}
                        className={`px-3 py-1 rounded ${language === 'pashto' ? 'bg-white text-afghan-green' : 'bg-green-700'}`}
                    >
                        پښتو
                    </button>
                    <button
                        onClick={() => setLanguage('dari')}
                        className={`px-3 py-1 rounded ${language === 'dari' ? 'bg-white text-afghan-green' : 'bg-green-700'}`}
                    >
                        دری
                    </button>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[70%] p-3 rounded-lg ${message.sender === 'user'
                                    ? 'bg-afghan-green text-white'
                                    : 'bg-gray-100 text-gray-900'
                                }`}
                        >
                            <p>{message.text}</p>
                            <span className="text-xs opacity-70">
                                {message.timestamp.toLocaleTimeString()}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        placeholder="Type your message..."
                        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-afghan-green"
                    />
                    <button
                        onClick={sendMessage}
                        className="px-4 py-2 bg-afghan-green text-white rounded-lg hover:bg-green-700"
                    >
                        <PaperAirplaneIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    )
}
