import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, Download, Heart, Share, Play, Eye, Code, ExternalLink, Maximize } from "lucide-react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ChatMessage({ message, index }) {
  const [showPreview, setShowPreview] = useState(false);
  const [previewMode, setPreviewMode] = useState("desktop");
  
  const isUser = message.role === "user";
  const isCommand = message.content.startsWith("vantamind ");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content);
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getMessageTypeIcon = () => {
    switch (message.type) {
      case "image": return "🖼️";
      case "code": return "💻";
      case "app": return "🚀";
      case "executable": return "⚡";
      case "command": return "⚡";
      default: return "";
    }
  };

  const downloadExecutable = () => {
    if (message.metadata?.executable_url) {
      const link = document.createElement('a');
      link.href = message.metadata.executable_url;
      link.download = `${message.metadata.app_name || 'app'}.exe`;
      link.click();
    }
  };

  const renderCodePreview = () => {
    if (!message.metadata?.preview_html) return null;

    return (
      <Card className="mt-4 glass-morphism border-cyan-500/30">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm text-cyan-300">Live Preview</CardTitle>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={previewMode === "mobile" ? "default" : "outline"}
                onClick={() => setPreviewMode("mobile")}
                className="h-8 px-3 text-xs glass-morphism border-cyan-500/30"
              >
                📱
              </Button>
              <Button
                size="sm"
                variant={previewMode === "tablet" ? "default" : "outline"}
                onClick={() => setPreviewMode("tablet")}
                className="h-8 px-3 text-xs glass-morphism border-cyan-500/30"
              >
                📺
              </Button>
              <Button
                size="sm"
                variant={previewMode === "desktop" ? "default" : "outline"}
                onClick={() => setPreviewMode("desktop")}
                className="h-8 px-3 text-xs glass-morphism border-cyan-500/30"
              >
                🖥️
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowPreview(!showPreview)}
                className="h-8 px-3 text-xs glass-morphism border-purple-500/30"
              >
                <Maximize className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className={`bg-white rounded-lg overflow-hidden ${
            previewMode === "mobile" ? "max-w-sm mx-auto" : 
            previewMode === "tablet" ? "max-w-2xl mx-auto" : 
            "w-full"
          }`}>
            <iframe
              srcDoc={message.metadata.preview_html}
              className={`w-full border-0 ${
                previewMode === "mobile" ? "h-96" : 
                previewMode === "tablet" ? "h-[500px]" : 
                "h-[600px]"
              }`}
              title="Code Preview"
            />
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderAppFiles = () => {
    if (!message.metadata?.app_files) return null;

    return (
      <Card className="mt-4 glass-morphism border-green-500/30">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm text-green-300">Generated App Files</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-h-60 overflow-y-auto space-y-2">
            {message.metadata.app_files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-2 glass-morphism rounded-lg">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-green-400" />
                  <span className="font-mono text-sm text-green-300">{file.path}</span>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigator.clipboard.writeText(file.content)}
                  className="h-6 px-2 text-green-400 hover:text-white"
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderImageGeneration = () => {
    if (!message.metadata?.generated_image) return null;

    return (
      <Card className="mt-4 glass-morphism border-purple-500/30">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm text-purple-300">Generated Image</CardTitle>
        </CardHeader>
        <CardContent>
          <img 
            src={message.metadata.generated_image} 
            alt="Generated content"
            className="w-full rounded-lg max-h-96 object-cover"
          />
          <div className="flex gap-2 mt-3">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                const link = document.createElement('a');
                link.href = message.metadata.generated_image;
                link.download = 'generated_image.png';
                link.click();
              }}
              className="glass-morphism border-purple-500/30 text-purple-300"
            >
              <Download className="w-3 h-3 mr-1" />
              Download
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className={`group flex gap-4 p-6 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
        isUser 
          ? 'bg-gradient-to-r from-cyan-500 to-blue-500' 
          : 'bg-gradient-to-r from-purple-500 to-pink-500'
      }`}>
        {isUser ? "👤" : "🧠"}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-4xl ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`glass-morphism rounded-2xl p-6 ${
          isUser 
            ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/20' 
            : 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20'
        }`}>
          {/* Message Header */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-medium text-purple-300">
              {isUser ? "You" : "VantaMind AI"}
            </span>
            {message.type && (
              <Badge variant="outline" className="text-xs border-purple-500/30 text-purple-300">
                {getMessageTypeIcon()} {message.type}
              </Badge>
            )}
            {isCommand && (
              <Badge variant="outline" className="text-xs border-cyan-500/30 text-cyan-300">
                ⚡ Command
              </Badge>
            )}
            {message.metadata?.has_preview && (
              <Badge variant="outline" className="text-xs border-green-500/30 text-green-300">
                👁️ Preview
              </Badge>
            )}
            <span className="text-xs text-gray-400 ml-auto">
              {formatTimestamp(message.timestamp)}
            </span>
          </div>

          {/* Message Body */}
          <div className="prose prose-invert prose-purple max-w-none">
            {message.type === "code" ? (
              <pre className="bg-black/50 rounded-lg p-4 overflow-x-auto">
                <code className="text-green-300 font-mono text-sm">
                  {message.content}
                </code>
              </pre>
            ) : (
              <ReactMarkdown className="text-white leading-relaxed">
                {message.content}
              </ReactMarkdown>
            )}
          </div>

          {/* Enhanced Content Renderers */}
          {renderImageGeneration()}
          {renderCodePreview()}
          {renderAppFiles()}

          {/* Message Metadata */}
          {message.metadata && (
            <div className="mt-4 p-3 bg-black/20 rounded-lg">
              <div className="flex items-center gap-4 text-xs text-gray-400 flex-wrap">
                {message.metadata.model && (
                  <span>Model: <span className="text-purple-300 font-mono">{message.metadata.model}</span></span>
                )}
                {message.metadata.tokens && (
                  <span>Tokens: <span className="text-cyan-300 font-mono">{message.metadata.tokens}</span></span>
                )}
                {message.metadata.generation_time && (
                  <span>Time: <span className="text-green-300 font-mono">{message.metadata.generation_time}s</span></span>
                )}
                {message.metadata.executable_url && (
                  <span>Status: <span className="text-orange-300 font-mono">EXE Ready</span></span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Enhanced Action Buttons */}
        <div className={`flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-wrap ${
          isUser ? 'justify-end' : 'justify-start'
        }`}>
          <Button
            variant="ghost"
            size="sm"
            onClick={copyToClipboard}
            className="h-8 px-3 glass-morphism border-purple-500/20 text-purple-300 hover:text-white"
          >
            <Copy className="w-3 h-3 mr-1" />
            Copy
          </Button>
          
          {message.type === "code" && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-3 glass-morphism border-cyan-500/20 text-cyan-300 hover:text-white"
            >
              <Download className="w-3 h-3 mr-1" />
              Save
            </Button>
          )}
          
          {message.metadata?.preview_html && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowPreview(!showPreview)}
              className="h-8 px-3 glass-morphism border-green-500/20 text-green-300 hover:text-white"
            >
              <Eye className="w-3 h-3 mr-1" />
              Preview
            </Button>
          )}
          
          {message.metadata?.executable_url && (
            <Button
              variant="ghost"
              size="sm"
              onClick={downloadExecutable}
              className="h-8 px-3 glass-morphism border-orange-500/20 text-orange-300 hover:text-white"
            >
              <Download className="w-3 h-3 mr-1" />
              Download EXE
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-3 glass-morphism border-pink-500/20 text-pink-300 hover:text-white"
          >
            <Heart className="w-3 h-3 mr-1" />
            Like
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-3 glass-morphism border-blue-500/20 text-blue-300 hover:text-white"
          >
            <Share className="w-3 h-3 mr-1" />
            Share
          </Button>
        </div>
      </div>
    </motion.div>
  );
}