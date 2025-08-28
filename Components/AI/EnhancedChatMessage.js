import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Download, Heart, Share, Play, Eye, Code, ExternalLink, Maximize, Terminal, Image, Cpu, HardDrive } from "lucide-react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";

export default function EnhancedChatMessage({ message, index, onExecuteCommand, onDownloadISO }) {
  const [showPreview, setShowPreview] = useState(false);
  const [previewMode, setPreviewMode] = useState("desktop");
  const [commandOutput, setCommandOutput] = useState("");
  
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
      case "command": return "🔧";
      case "iso": return "💿";
      case "linux_command": return "🐧";
      case "video": return "🎥";
      default: return "";
    }
  };

  const executeLinuxCommand = async (command) => {
    try {
      const result = await onExecuteCommand(command);
      setCommandOutput(result);
    } catch (error) {
      setCommandOutput(`Error: ${error.message}`);
    }
  };

  const renderVideoGeneration = () => {
    if (!message.metadata?.generated_video) return null;

    return (
      <Card className="mt-4 glass-morphism border-cyan-500/30">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm text-cyan-300 flex items-center gap-2">
            <Play className="w-4 h-4" />
            AI Generated Video
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <video
              src={message.metadata.generated_video}
              controls
              className="w-full rounded-lg max-h-96 border border-cyan-500/30"
              poster={message.metadata.video_thumbnail}
            >
              Your browser does not support the video tag.
            </video>
            <div className="flex items-center justify-between text-sm text-gray-300">
              <span>Duration: {message.metadata.video_specs?.duration || 'N/A'}</span>
              <span>Resolution: {message.metadata.video_specs?.resolution || 'N/A'}</span>
              <span>Format: {message.metadata.video_specs?.format || 'N/A'}</span>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = message.metadata.generated_video;
                  link.download = 'vantamind_generated_video.mp4';
                  link.click();
                }}
                className="glass-morphism border-cyan-500/30 text-cyan-300"
              >
                <Download className="w-3 h-3 mr-1" />
                Download HD
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(message.metadata.generated_video, '_blank')}
                className="glass-morphism border-cyan-500/30 text-cyan-300"
              >
                <ExternalLink className="w-3 h-3 mr-1" />
                Full Screen
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderLinuxTerminal = () => {
    if (!message.metadata?.linux_commands) return null;

    return (
      <Card className="mt-4 glass-morphism border-green-500/30">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm text-green-300 flex items-center gap-2">
            <Terminal className="w-4 h-4" />
            Linux Terminal Commands
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-black/50 rounded-lg p-4 font-mono text-sm">
            {message.metadata.linux_commands.map((cmd, index) => (
              <div key={index} className="mb-3 border-b border-gray-700 pb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-green-400">$ {cmd}</span>
                  <Button
                    size="sm"
                    onClick={() => executeLinuxCommand(cmd)}
                    className="h-6 px-3 bg-green-600 hover:bg-green-700"
                  >
                    <Play className="w-3 h-3 mr-1" />
                    Execute
                  </Button>
                </div>
                {commandOutput && (
                  <div className="text-gray-300 bg-gray-900 p-2 rounded mt-2">
                    <pre className="whitespace-pre-wrap">{commandOutput}</pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderISOBuilder = () => {
    if (!message.metadata?.iso_build) return null;

    const isoBuild = message.metadata.iso_build;

    return (
      <Card className="mt-4 glass-morphism border-blue-500/30">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm text-blue-300 flex items-center gap-2">
            <HardDrive className="w-4 h-4" />
            ShadowShell OS ISO Builder - VantaMind AI
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400">OS Name</p>
                <p className="text-white font-semibold">{isoBuild.name}</p>
              </div>
              <div>
                <p className="text-gray-400">Base System</p>
                <p className="text-white">{isoBuild.base_system.toUpperCase()}</p>
              </div>
              <div>
                <p className="text-gray-400">Kernel</p>
                <p className="text-white">Linux {isoBuild.kernel_version}</p>
              </div>
              <div>
                <p className="text-gray-400">Desktop</p>
                <p className="text-white">{isoBuild.desktop_environment.toUpperCase()}</p>
              </div>
            </div>

            {isoBuild.packages && (
              <div>
                <p className="text-gray-400 text-sm mb-2">Packages Included:</p>
                <div className="flex flex-wrap gap-2">
                  {isoBuild.packages.slice(0,5).map((pkg, i) => (
                    <Badge key={i} variant="outline" className="text-xs border-blue-500/30 text-blue-300">{pkg}</Badge>
                  ))}
                  {isoBuild.packages.length > 5 && <Badge variant="outline" className="text-xs border-blue-500/30 text-blue-300">...and more</Badge>}
                </div>
              </div>
            )}

            <div className="bg-black/30 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-blue-300 text-sm">Build Progress</span>
                <span className="text-blue-300 text-sm">{isoBuild.build_progress}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${isoBuild.build_progress}%` }}
                ></div>
              </div>
              {isoBuild.build_log && (
                <div className="mt-2 text-xs text-gray-400 font-mono">
                  {isoBuild.build_log}
                </div>
              )}
            </div>

            {isoBuild.build_status === 'completed' && (
              <div className="space-y-3">
                <div className="flex items-center gap-4 text-sm flex-wrap">
                  <Badge className="bg-green-500/20 text-green-300">✅ Build Complete</Badge>
                  <span className="text-gray-400">Size: {isoBuild.iso_size}</span>
                  <span className="text-gray-400">Checksum: {isoBuild.checksum?.substring(0, 8)}...</span>
                </div>

                <div className="bg-green-500/10 p-3 rounded-lg border border-green-500/30">
                  <p className="text-green-300 text-sm mb-2">🎉 ShadowShell OS Ready for Download!</p>
                  <p className="text-xs text-gray-300">
                    Complete Linux distribution with VantaMind AI integration, gaming optimization,
                    and security features. Ready for installation on Lenovo IdeaPad 330.
                  </p>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <Button
                    onClick={() => onDownloadISO?.(isoBuild)}
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download ShadowShell OS ISO
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigator.clipboard.writeText(isoBuild.direct_download_url || isoBuild.download_url)}
                    className="glass-morphism border-blue-500/30 text-blue-300"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Direct Link
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => window.open('https://vantamind-ai.com/shadowshell-support', '_blank')}
                    className="glass-morphism border-purple-500/30 text-purple-300"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Installation Guide
                  </Button>
                </div>
              </div>
            )}

            {isoBuild.build_status === 'building' && (
              <div className="bg-yellow-500/20 p-3 rounded-lg">
                <div className="flex items-center gap-2 text-yellow-300">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-300"></div>
                  <span className="text-sm">Building ShadowShell OS... Almost ready!</span>
                </div>
              </div>
            )}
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
          <CardTitle className="text-sm text-purple-300 flex items-center gap-2">
            <Image className="w-4 h-4" />
            AI Generated Image
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <img
              src={message.metadata.generated_image}
              alt="AI Generated content"
              className="w-full rounded-lg max-h-96 object-cover border border-purple-500/30"
            />
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = message.metadata.generated_image;
                  link.download = 'vantamind_generated_image.png';
                  link.click();
                }}
                className="glass-morphism border-purple-500/30 text-purple-300"
              >
                <Download className="w-3 h-3 mr-1" />
                Download HD
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowPreview(!showPreview)}
                className="glass-morphism border-purple-500/30 text-purple-300"
              >
                <Maximize className="w-3 h-3 mr-1" />
                Full Screen
              </Button>
            </div>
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
      <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
        isUser
          ? 'bg-gradient-to-r from-cyan-500 to-blue-500 neon-glow'
          : 'bg-gradient-to-r from-purple-500 to-pink-500 neon-glow'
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
          {/* Enhanced Message Header */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="text-xs font-medium text-purple-300">
              {isUser ? "You" : "VantaMind AI"}
            </span>
            {message.type && message.type !== "text" && (
              <Badge variant="outline" className="text-xs border-purple-500/30 text-purple-300">
                {getMessageTypeIcon()} {message.type}
              </Badge>
            )}
            {isCommand && (
              <Badge variant="outline" className="text-xs border-cyan-500/30 text-cyan-300">
                ⚡ Advanced Command
              </Badge>
            )}
            {message.metadata?.has_preview && (
              <Badge variant="outline" className="text-xs border-green-500/30 text-green-300">
                👁️ Live Preview
              </Badge>
            )}
            {message.metadata?.linux_commands && (
              <Badge variant="outline" className="text-xs border-orange-500/30 text-orange-300">
                🐧 Linux Commands
              </Badge>
            )}
            {message.metadata?.iso_build && (
              <Badge variant="outline" className="text-xs border-blue-500/30 text-blue-300">
                💿 ISO Builder
              </Badge>
            )}
            <span className="text-xs text-gray-400 ml-auto">
              {formatTimestamp(message.timestamp)}
            </span>
          </div>

          {/* Message Body */}
          <div className="prose prose-invert prose-purple max-w-none">
            <ReactMarkdown className="text-white leading-relaxed">
              {message.content}
            </ReactMarkdown>
          </div>

          {/* Enhanced Content Renderers */}
          {renderImageGeneration()}
          {renderVideoGeneration()}
          {renderLinuxTerminal()}
          {renderISOBuilder()}

          {/* Enhanced Message Metadata */}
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
                {message.metadata.iso_build?.build_status === 'completed' && (
                  <span>Status: <span className="text-blue-300 font-mono">ISO Ready</span></span>
                )}
                <span className="text-purple-400">Powered by <span className="font-mono">vantamind-ai.com</span></span>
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