import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, MessageSquare, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function ConversationSidebar({ 
  conversations, 
  currentConversation, 
  onSelectConversation, 
  onNewConversation,
  onDeleteConversation 
}) {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredConversations = conversations.filter(conv =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-80 border-r border-purple-900/30 bg-black/60 backdrop-blur-xl p-4">
      {/* Header */}
      <div className="mb-6">
        <Button
          onClick={onNewConversation}
          className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 neon-glow mb-4"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-400" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 glass-morphism border-purple-500/30 bg-black/50 text-white placeholder:text-purple-300/60"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="space-y-2 overflow-y-auto">
        {filteredConversations.map((conversation, index) => (
          <motion.div
            key={conversation.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            className={`group p-4 rounded-xl cursor-pointer transition-all duration-200 ${
              currentConversation?.id === conversation.id
                ? 'neon-glow bg-purple-500/20 border border-purple-500/30'
                : 'glass-morphism hover:bg-purple-500/10'
            }`}
            onClick={() => onSelectConversation(conversation)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <h3 className="font-medium text-white text-sm truncate">
                    {conversation.title}
                  </h3>
                </div>
                
                {conversation.messages.length > 0 && (
                  <p className="text-xs text-gray-400 line-clamp-2">
                    {conversation.messages[conversation.messages.length - 1].content.substring(0, 80)}...
                  </p>
                )}
                
                <div className="flex items-center justify-between mt-3">
                  <div className="flex gap-1">
                    {conversation.tags?.map((tag, i) => (
                      <Badge key={i} variant="outline" className="text-xs border-cyan-500/30 text-cyan-300">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">
                    {conversation.messages.length} messages
                  </span>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteConversation(conversation.id);
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0 text-red-400 hover:text-red-300"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </motion.div>
        ))}
        
        {filteredConversations.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No conversations found</p>
          </div>
        )}
      </div>
    </div>
  );
}