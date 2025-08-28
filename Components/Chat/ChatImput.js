import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Mic, Paperclip, Terminal, Zap, Image, Play, Code2, Cpu } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ChatInput({ onSendMessage, isLoading }) {
  const [message, setMessage] = useState("");
  const [model, setModel] = useState("vantamind-unlimited");
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim(), model);
      setMessage("");
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const adjustTextareaHeight = (e) => {
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
  };

  const insertCommand = (command) => {
    setMessage(`vantamind "${command}"`);
    textareaRef.current?.focus();
  };

  return (
    <div className="border-t border-purple-900/30 bg-black/80 backdrop-blur-xl p-6">
      {/* Enhanced Quick Command Buttons */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        <Button
          variant="outline"
          size="sm"
          onClick={() => insertCommand("Generate a high-resolution cyberpunk cityscape image")}
          className="glass-morphism border-purple-500/30 text-purple-300 hover:text-white whitespace-nowrap"
        >
          <Image className="w-3 h-3 mr-1" />
          HD Images
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => insertCommand("Generate a professional video about AI technology")}
          className="glass-morphism border-cyan-500/30 text-cyan-300 hover:text-white whitespace-nowrap"
        >
          <Play className="w-3 h-3 mr-1" />
          HD Videos
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => insertCommand("Execute: sudo systemctl status nginx")}
          className="glass-morphism border-green-500/30 text-green-300 hover:text-white whitespace-nowrap"
        >
          <Terminal className="w-3 h-3 mr-1" />
          Linux Commands
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => insertCommand("Build ShadowShell OS with VantaMind AI and gaming optimization")}
          className="glass-morphism border-blue-500/30 text-blue-300 hover:text-white whitespace-nowrap"
        >
          <Cpu className="w-3 h-3 mr-1" />
          Build ShadowShell OS
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => insertCommand("Write and preview a complete React app with authentication")}
          className="glass-morphism border-cyan-500/30 text-cyan-300 hover:text-white whitespace-nowrap"
        >
          <Code2 className="w-3 h-3 mr-1" />
          Full Apps
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => insertCommand("Generate executable desktop app for task management")}
          className="glass-morphism border-orange-500/30 text-orange-300 hover:text-white whitespace-nowrap"
        >
          <Play className="w-3 h-3 mr-1" />
          Executables
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                adjustTextareaHeight(e);
              }}
              onKeyDown={handleKeyDown}
              placeholder={`Ask VantaMind AI... Try: "Build ShadowShell OS with gaming optimization and UltraAV" or "Generate an app to track my crypto portfolio"`}
              className="glass-morphism border-purple-500/30 bg-black/50 text-white placeholder:text-purple-300/60 resize-none min-h-[60px] pr-12"
              disabled={isLoading}
            />
            <div className="absolute right-3 top-3 flex gap-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-purple-400 hover:text-white"
              >
                <Paperclip className="w-4 h-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-purple-400 hover:text-white"
              >
                <Mic className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger className="w-40 glass-morphism border-purple-500/30 text-purple-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-black/95 border-purple-500/30">
                <SelectItem value="vantamind-unlimited">VantaMind Unlimited</SelectItem>
                <SelectItem value="vantamind-system">VantaMind + System Access</SelectItem>
                <SelectItem value="vantamind-builder">VantaMind + OS Builder</SelectItem>
                <SelectItem value="shadowshell-integrated">ShadowShell Integrated</SelectItem>
                <SelectItem value="linux-admin">Linux Administrator</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              type="submit"
              disabled={!message.trim() || isLoading}
              className="h-12 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 neon-glow"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}