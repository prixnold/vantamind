import React, { useState, useEffect } from "react";
import { Conversation } from "@/entities/Conversation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { History as HistoryIcon, Search, MessageSquare, Trash2, Star } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

export default function History() {
  const [conversations, setConversations] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTimeframe, setSelectedTimeframe] = useState("all");
  const [selectedConversation, setSelectedConversation] = useState(null);

  const timeframes = [
    { id: "all", name: "All Time" },
    { id: "today", name: "Today" },
    { id: "week", name: "This Week" },
    { id: "month", name: "This Month" }
  ];

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    const data = await Conversation.list("-updated_date");
    setConversations(data);
  };

  const deleteConversation = async (id) => {
    await Conversation.delete(id);
    setConversations(prev => prev.filter(c => c.id !== id));
    if (selectedConversation?.id === id) {
      setSelectedConversation(null);
    }
  };

  const filterByTimeframe = (conversations, timeframe) => {
    if (timeframe === "all") return conversations;
    
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    return conversations.filter(conv => {
      const convDate = new Date(conv.updated_date);
      switch (timeframe) {
        case "today": return convDate >= today;
        case "week": return convDate >= thisWeek;
        case "month": return convDate >= thisMonth;
        default: return true;
      }
    });
  };

  const filteredConversations = filterByTimeframe(
    conversations.filter(conv =>
      conv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.messages.some(msg => msg.content.toLowerCase().includes(searchQuery.toLowerCase()))
    ),
    selectedTimeframe
  );

  const getConversationStats = () => {
    const totalMessages = conversations.reduce((sum, conv) => sum + conv.messages.length, 0);
    const avgMessages = conversations.length > 0 ? Math.round(totalMessages / conversations.length) : 0;
    const mostUsedModel = conversations.reduce((acc, conv) => {
      acc[conv.model] = (acc[conv.model] || 0) + 1;
      return acc;
    }, {});
    const topModel = Object.keys(mostUsedModel).reduce((a, b) => mostUsedModel[a] > mostUsedModel[b] ? a : b, "none");

    return { totalMessages, avgMessages, topModel };
  };

  const stats = getConversationStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-cyan-900/20 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center neon-glow">
              <HistoryIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Conversation History</h1>
              <p className="text-purple-300">Browse and manage your VantaMind sessions</p>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="glass-morphism border-purple-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-purple-300">Total Chats</p>
                    <p className="text-2xl font-bold text-white">{conversations.length}</p>
                  </div>
                  <MessageSquare className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-morphism border-cyan-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-cyan-300">Total Messages</p>
                    <p className="text-2xl font-bold text-white">{stats.totalMessages}</p>
                  </div>
                  <div className="text-2xl">💬</div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-morphism border-green-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-300">Avg per Chat</p>
                    <p className="text-2xl font-bold text-white">{stats.avgMessages}</p>
                  </div>
                  <div className="text-2xl">📊</div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-morphism border-yellow-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-yellow-300">Top Model</p>
                    <p className="text-sm font-bold text-white">{stats.topModel}</p>
                  </div>
                  <div className="text-2xl">🧠</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Conversations List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search and Filter */}
            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-400" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 glass-morphism border-purple-500/30 bg-black/50 text-white placeholder:text-purple-300/60"
                />
              </div>
              <div className="flex gap-1">
                {timeframes.map((timeframe) => (
                  <Button
                    key={timeframe.id}
                    variant={selectedTimeframe === timeframe.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTimeframe(timeframe.id)}
                    className={`whitespace-nowrap ${
                      selectedTimeframe === timeframe.id
                        ? 'bg-gradient-to-r from-purple-500 to-cyan-500 neon-glow'
                        : 'glass-morphism border-purple-500/30 text-purple-300 hover:text-white'
                    }`}
                  >
                    {timeframe.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Conversations */}
            <div className="space-y-4">
              {filteredConversations.map((conversation, index) => (
                <motion.div
                  key={conversation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className={`glass-morphism transition-all duration-300 cursor-pointer ${
                    selectedConversation?.id === conversation.id
                      ? 'neon-glow border-purple-500/50'
                      : 'border-purple-500/20 hover:border-purple-500/40'
                  }`}
                  onClick={() => setSelectedConversation(conversation)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-white truncate">{conversation.title}</h3>
                            <Badge variant="outline" className="text-xs border-cyan-500/30 text-cyan-300">
                              {conversation.model}
                            </Badge>
                          </div>
                          
                          <p className="text-sm text-purple-300 line-clamp-2 mb-3">
                            {conversation.messages.length > 0 
                              ? conversation.messages[0].content.substring(0, 150) + "..."
                              : "Empty conversation"
                            }
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex gap-3 text-xs text-gray-400">
                              <span>{conversation.messages.length} messages</span>
                              <span>{format(new Date(conversation.updated_date), "MMM d, yyyy")}</span>
                            </div>
                            <div className="flex gap-1">
                              {conversation.tags?.map((tag, i) => (
                                <Badge key={i} variant="outline" className="text-xs border-green-500/30 text-green-300">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-1 ml-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-yellow-400 hover:text-yellow-300"
                          >
                            <Star className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteConversation(conversation.id);
                            }}
                            className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              
              {filteredConversations.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <HistoryIcon className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>No conversations found for the selected criteria</p>
                </div>
              )}
            </div>
          </div>

          {/* Conversation Detail */}
          <div>
            {selectedConversation ? (
              <Card className="glass-morphism border-cyan-500/30 sticky top-4">
                <CardHeader>
                  <CardTitle className="text-white text-lg">
                    {selectedConversation.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400">Created</p>
                        <p className="text-white">{format(new Date(selectedConversation.created_date), "MMM d, yyyy")}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Updated</p>
                        <p className="text-white">{format(new Date(selectedConversation.updated_date), "MMM d, yyyy")}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Messages</p>
                        <p className="text-white">{selectedConversation.messages.length}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Model</p>
                        <p className="text-white text-xs">{selectedConversation.model}</p>
                      </div>
                    </div>
                    
                    <div className="max-h-60 overflow-y-auto space-y-3 bg-black/20 p-3 rounded-lg">
                      {selectedConversation.messages.map((message, index) => (
                        <div key={index} className={`p-2 rounded text-xs ${
                          message.role === "user" 
                            ? "bg-cyan-500/20 text-cyan-300" 
                            : "bg-purple-500/20 text-purple-300"
                        }`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold">
                              {message.role === "user" ? "You" : "VantaMind"}
                            </span>
                            <span className="text-gray-400">
                              {format(new Date(message.timestamp), "HH:mm")}
                            </span>
                          </div>
                          <p className="line-clamp-3">{message.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="glass-morphism border-purple-500/30">
                <CardContent className="p-8 text-center">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 text-purple-400 opacity-30" />
                  <p className="text-purple-300">Select a conversation to view details</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}