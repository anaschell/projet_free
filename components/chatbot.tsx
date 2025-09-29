"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageCircle, X, Send, User, Bot, Phone } from "lucide-react"

interface Message {
  id: string
  content: string
  sender: "user" | "bot" | "system"
  timestamp: Date
}

const complexKeywords = [
  "problème technique",
  "panne",
  "résiliation",
  "facturation",
  "litige",
  "réclamation",
  "remboursement",
  "installation",
  "technicien",
  "urgence",
  "dysfonctionnement",
  "coupure",
  "débit faible",
  "connexion impossible",
]

const simpleResponses = {
  horaires: "Nos horaires d'ouverture sont du lundi au vendredi de 8h à 20h, et le samedi de 9h à 18h.",
  contact: "Vous pouvez nous contacter au 3244 (service gratuit + prix appel) ou via notre espace client.",
  prix: "Nos offres Freebox commencent à partir de 19,99€/mois. Consultez notre comparatif pour plus de détails.",
  éligibilité: "Testez votre éligibilité directement sur notre site en saisissant votre adresse.",
  livraison: "La livraison de votre Freebox est gratuite et s'effectue sous 7 à 10 jours ouvrés.",
  activation: "L'activation de votre ligne se fait automatiquement à la réception de votre Freebox.",
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Bonjour ! Je suis l'assistant Free. Comment puis-je vous aider aujourd'hui ?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const isComplexQuery = (message: string): boolean => {
    const lowerMessage = message.toLowerCase()
    return complexKeywords.some((keyword) => lowerMessage.includes(keyword))
  }

  const getSimpleResponse = (message: string): string | null => {
    const lowerMessage = message.toLowerCase()
    for (const [key, response] of Object.entries(simpleResponses)) {
      if (lowerMessage.includes(key)) {
        return response
      }
    }
    return null
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      let botResponse: Message

      if (isComplexQuery(inputValue)) {
        botResponse = {
          id: (Date.now() + 1).toString(),
          content:
            "Je détecte que votre demande nécessite une assistance personnalisée. Je vous mets en relation avec un conseiller humain qui pourra mieux vous aider.",
          sender: "system",
          timestamp: new Date(),
        }

        // Add transfer to human message
        setTimeout(() => {
          const transferMessage: Message = {
            id: (Date.now() + 2).toString(),
            content: "Transfert vers un conseiller en cours... Vous pouvez également nous appeler directement au 3244.",
            sender: "system",
            timestamp: new Date(),
          }
          setMessages((prev) => [...prev, transferMessage])
        }, 1500)
      } else {
        const simpleResponse = getSimpleResponse(inputValue)
        botResponse = {
          id: (Date.now() + 1).toString(),
          content:
            simpleResponse ||
            "Je peux vous aider avec les questions courantes sur nos offres, horaires, et services. Pour des demandes plus spécifiques, je peux vous mettre en relation avec un conseiller.",
          sender: "bot",
          timestamp: new Date(),
        }
      }

      setMessages((prev) => [...prev, botResponse])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chatbot Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="h-14 w-14 rounded-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-300"
          size="icon"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>
      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[500px] max-w-[calc(100vw-2rem)]">
          <Card className="h-full flex flex-col shadow-2xl border-0 bg-white">
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-coral-500 to-coral-600 text-white rounded-t-lg">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                <span className="font-semibold">Assistant Free</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.sender === "user"
                          ? "bg-coral-500 text-white"
                          : message.sender === "system"
                            ? "bg-amber-100 text-amber-800 border border-amber-200"
                            : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {message.sender === "bot" && <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                        {message.sender === "user" && <User className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                        {message.sender === "system" && <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                      <div className="flex items-center gap-2">
                        <Bot className="h-4 w-4" />
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tapez votre message..."
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="bg-coral-500 hover:bg-coral-600"
                  size="icon"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  )
}
