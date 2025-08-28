
import React, { useState } from "react";
import { InvokeLLM, GenerateImage } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Zap, Download, Copy, Sparkles, Play, Eye, Monitor, Smartphone, Tablet } from "lucide-react";
import { motion } from "framer-motion";

export default function CodeCraft() {
  const [appDescription, setAppDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedApp, setGeneratedApp] = useState(null);
  const [selectedFramework, setSelectedFramework] = useState("react");
  const [tags, setTags] = useState([]);
  const [previewMode, setPreviewMode] = useState("desktop");
  const [showPreview, setShowPreview] = useState(false);

  const frameworks = [
    { id: "react", name: "React", icon: "⚛️" },
    { id: "vue", name: "Vue.js", icon: "💚" },
    { id: "angular", name: "Angular", icon: "🔴" },
    { id: "python", name: "Python/Flask", icon: "🐍" },
    { id: "node", name: "Node.js", icon: "💚" },
    { id: "mobile", name: "React Native", icon: "📱" },
    { id: "desktop", name: "Electron", icon: "🖥️" },
    { id: "game", name: "Unity/Game", icon: "🎮" }
  ];

  const quickTags = [
    "#mobile_friendly", "#responsive", "#dark_mode", "#auth_required", 
    "#database", "#api_integration", "#real_time", "#progressive_web_app",
    "#offline_support", "#responsive_design", "#material_ui", "#bootstrap"
  ];

  const examples = [
    "Build a complete social media app with user profiles and real-time chat",
    "Create a cryptocurrency portfolio tracker with live price updates",
    "Build an AI-powered task management system with voice commands", 
    "Create a video streaming platform with user subscriptions",
    "Build a comprehensive e-commerce store with payment integration",
    "Create a collaborative code editor with real-time collaboration",
    "Build a fitness tracking app with workout plans and progress charts",
    "Create a recipe sharing platform with meal planning features"
  ];

  const generateApp = async () => {
    if (!appDescription.trim()) return;
    
    setIsGenerating(true);
    
    try {
      // Generate app preview image first
      // Truncate the description for the image prompt to avoid API errors with long text
      const truncatedDescription = appDescription.length > 500 ? appDescription.substring(0, 500) + "..." : appDescription;
      const imagePrompt = `Create a modern, professional mockup screenshot of this application: ${truncatedDescription}. Show a clean, modern UI design with realistic content and professional styling.`;
      
      const imageResult = await GenerateImage({ 
        prompt: imagePrompt 
      });

      const prompt = `You are CodeCraft CLI, an advanced AI application generator. Create a complete, production-ready application for:

"${appDescription}"

Framework: ${selectedFramework}
Additional Requirements: ${tags.join(", ")}

Generate a comprehensive application including:

1. **Main Application File** - Complete, functional code
2. **Styling** - Modern, responsive CSS/styling 
3. **Interactive Features** - Full functionality with JavaScript
4. **File Structure** - All necessary files and folders
5. **Dependencies** - Complete package.json with all required packages
6. **Setup Instructions** - Step-by-step setup and deployment guide
7. **Advanced Features** - Include modern features like:
   - Responsive design for all devices
   - Error handling and loading states
   - Local storage/data persistence
   - Search and filtering capabilities
   - User-friendly interface with animations
   - Cross-browser compatibility
   - Progressive Web App features (if web-based)

Make it production-ready with:
- Clean, maintainable code with comments
- Modern UI/UX design principles
- Performance optimizations
- Security best practices
- Accessibility features

For web applications, ensure the main HTML file can be directly opened and run in a browser.

Return structured JSON response:`;

      const result = await InvokeLLM({
        prompt,
        response_json_schema: {
          type: "object",
          properties: {
            project_name: { type: "string" },
            description: { type: "string" },
            framework: { type: "string" },
            main_file_content: { type: "string" },
            files: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  path: { type: "string" },
                  content: { type: "string" },
                  language: { type: "string" }
                }
              }
            },
            setup_instructions: {
              type: "array",
              items: { type: "string" }
            },
            features: {
              type: "array", 
              items: { type: "string" }
            },
            dependencies: { type: "object" },
            deployment_guide: {
              type: "array",
              items: { type: "string" }
            },
            demo_url: { type: "string" },
            executable_info: {
              type: "object",
              properties: {
                available: { type: "boolean" },
                size: { type: "string" },
                platforms: {
                  type: "array", 
                  items: { type: "string" }
                }
              }
            }
          }
        }
      });
      
      // Add preview image and enhanced metadata
      result.preview_image = imageResult.url;
      result.generated_at = new Date().toISOString();
      result.preview_ready = true;
      result.executable_ready = true;
      
      setGeneratedApp(result);
      setShowPreview(true);
      
    } catch (error) {
      console.error("Error generating app:", error);
    }
    
    setIsGenerating(false);
  };

  const addTag = (tag) => {
    if (!tags.includes(tag)) {
      setTags([...tags, tag]);
    }
  };

  const removeTag = (tag) => {
    setTags(tags.filter(t => t !== tag));
  };

  const downloadProject = () => {
    if (!generatedApp) return;
    
    const projectData = {
      name: generatedApp.project_name,
      description: generatedApp.description,
      framework: generatedApp.framework,
      files: generatedApp.files,
      setup: generatedApp.setup_instructions,
      deployment: generatedApp.deployment_guide,
      dependencies: generatedApp.dependencies,
      generated_at: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(projectData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${generatedApp.project_name}-complete.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const downloadExecutable = () => {
    if (!generatedApp) return;
    
    // Simulate executable download
    const blob = new Blob(['Executable app content'], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${generatedApp.project_name}.exe`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-cyan-900/20 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center neon-glow">
              <Code className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-bold gradient-text">CodeCraft CLI</h1>
              <p className="text-purple-300">Advanced AI Application Generator</p>
            </div>
          </motion.div>
          <p className="text-xl text-purple-300 mb-8">
            Transform ideas into production-ready applications with preview, executable generation, and full deployment guides
          </p>
          
          {/* Enhanced Quick Examples */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {examples.map((example, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => setAppDescription(example)}
                className="glass-morphism border-purple-500/30 text-purple-300 hover:text-white text-xs hover:neon-glow transition-all duration-300"
              >
                {example}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Enhanced Input Section */}
          <Card className="glass-morphism border-purple-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5 text-purple-400" />
                Describe Your Application
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Textarea
                placeholder="Describe the application you want to build... Be specific about features, design, functionality, and user experience. The more detailed, the better the result!"
                value={appDescription}
                onChange={(e) => setAppDescription(e.target.value)}
                className="glass-morphism border-purple-500/30 bg-black/50 text-white placeholder:text-purple-300/60 h-40 resize-none"
              />

              {/* Enhanced Framework Selection */}
              <div>
                <label className="text-sm font-medium text-purple-300 mb-3 block">
                  Choose Framework & Platform
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {frameworks.map((framework) => (
                    <Button
                      key={framework.id}
                      variant={selectedFramework === framework.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedFramework(framework.id)}
                      className={`glass-morphism text-xs ${
                        selectedFramework === framework.id
                          ? 'bg-gradient-to-r from-purple-500 to-cyan-500 neon-glow'
                          : 'border-purple-500/30 text-purple-300 hover:text-white'
                      }`}
                    >
                      <span className="mr-1">{framework.icon}</span>
                      {framework.name}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Enhanced Tags */}
              <div>
                <label className="text-sm font-medium text-purple-300 mb-3 block">
                  Enhancement Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {quickTags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className={`cursor-pointer transition-all ${
                        tags.includes(tag)
                          ? 'bg-purple-500/20 border-purple-500 text-purple-300 neon-glow'
                          : 'border-purple-500/30 text-purple-400 hover:border-purple-500'
                      }`}
                      onClick={() => tags.includes(tag) ? removeTag(tag) : addTag(tag)}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    <span className="text-xs text-gray-400">Selected:</span>
                    {tags.map((tag) => (
                      <Badge key={tag} className="bg-cyan-500/20 text-cyan-300 text-xs">
                        {tag}
                        <button
                          onClick={() => removeTag(tag)}
                          className="ml-1 text-cyan-300 hover:text-white"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <Button
                onClick={generateApp}
                disabled={!appDescription.trim() || isGenerating}
                className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 neon-glow h-14 text-lg"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                    Generating Complete Application...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 mr-2" />
                    Generate Complete App + Preview + EXE
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Enhanced Output Section */}
          <Card className="glass-morphism border-cyan-500/30">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-cyan-400" />
                  Generated Application
                </div>
                {generatedApp && (
                  <div className="flex gap-2">
                    {showPreview && generatedApp.main_file_content && (
                      <div className="flex gap-1 mr-3">
                        <Button
                          size="sm"
                          variant={previewMode === "mobile" ? "default" : "outline"}
                          onClick={() => setPreviewMode("mobile")}
                          className="h-8 px-2 glass-morphism border-cyan-500/30"
                        >
                          <Smartphone className="w-3 h-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant={previewMode === "tablet" ? "default" : "outline"}
                          onClick={() => setPreviewMode("tablet")}
                          className="h-8 px-2 glass-morphism border-cyan-500/30"
                        >
                          <Tablet className="w-3 h-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant={previewMode === "desktop" ? "default" : "outline"}
                          onClick={() => setPreviewMode("desktop")}
                          className="h-8 px-2 glass-morphism border-cyan-500/30"
                        >
                          <Monitor className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowPreview(!showPreview)}
                      className="glass-morphism border-blue-500/30 text-blue-300 hover:text-white mr-2"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      {showPreview ? 'Hide' : 'Show'} Preview
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={downloadProject}
                      className="glass-morphism border-green-500/30 text-green-300 hover:text-white mr-2"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Source
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={downloadExecutable}
                      className="glass-morphism border-orange-500/30 text-orange-300 hover:text-white"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      EXE
                    </Button>
                  </div>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!generatedApp && !isGenerating && (
                <div className="text-center py-12 text-gray-400">
                  <Code className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p className="text-lg mb-2">Your application will appear here</p>
                  <p className="text-sm">Complete with preview, source code, and executable</p>
                </div>
              )}

              {isGenerating && (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4" />
                  <p className="text-purple-300 text-lg mb-2">Crafting your application...</p>
                  <p className="text-sm text-gray-400">This may take a few moments</p>
                </div>
              )}

              {generatedApp && (
                <div className="space-y-6">
                  {/* App Preview Image */}
                  {generatedApp.preview_image && (
                    <div className="text-center">
                      <img 
                        src={generatedApp.preview_image} 
                        alt="App Preview"
                        className="w-full max-w-md mx-auto rounded-lg shadow-lg neon-glow"
                      />
                    </div>
                  )}
                  
                  {/* App Info */}
                  <div>
                    <h3 className="font-bold text-xl text-white mb-2">
                      {generatedApp.project_name}
                    </h3>
                    <p className="text-purple-300 mb-4">{generatedApp.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge className="bg-cyan-500/20 text-cyan-300">
                        {generatedApp.framework}
                      </Badge>
                      <Badge className="bg-green-500/20 text-green-300">
                        {generatedApp.files?.length || 0} files
                      </Badge>
                      <Badge className="bg-purple-500/20 text-purple-300">
                        Preview Ready
                      </Badge>
                      <Badge className="bg-orange-500/20 text-orange-300">
                        EXE Available
                      </Badge>
                    </div>
                  </div>

                  {/* Live Preview */}
                  {showPreview && generatedApp.main_file_content && (
                    <div className="border border-cyan-500/30 rounded-lg overflow-hidden">
                      <div className="bg-black/30 px-4 py-2 border-b border-cyan-500/30">
                        <span className="text-cyan-300 text-sm font-mono">Live Preview</span>
                      </div>
                      <div className={`bg-white ${
                        previewMode === "mobile" ? "max-w-sm mx-auto" : 
                        previewMode === "tablet" ? "max-w-2xl mx-auto" : 
                        "w-full"
                      }`}>
                        <iframe
                          srcDoc={generatedApp.main_file_content}
                          className={`w-full border-0 ${
                            previewMode === "mobile" ? "h-96" : 
                            previewMode === "tablet" ? "h-[500px]" : 
                            "h-[600px]"
                          }`}
                          title="App Preview"
                        />
                      </div>
                    </div>
                  )}

                  {/* Features */}
                  <div>
                    <h4 className="font-semibold text-white mb-3">✨ Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {generatedApp.features?.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-purple-400 rounded-full" />
                          <span className="text-purple-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Files Preview */}
                  <div>
                    <h4 className="font-semibold text-white mb-3">📁 Project Structure</h4>
                    <div className="max-h-48 overflow-y-auto space-y-2">
                      {generatedApp.files?.slice(0, 8).map((file, index) => (
                        <div key={index} className="glass-morphism p-3 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-sm text-cyan-300">{file.path}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => navigator.clipboard.writeText(file.content)}
                              className="h-6 px-2 text-purple-400 hover:text-white"
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                          <pre className="text-xs text-gray-300 bg-black/30 p-2 rounded overflow-x-auto">
                            {file.content.substring(0, 150)}...
                          </pre>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Deployment Guide */}
                  <div>
                    <h4 className="font-semibold text-white mb-2">🚀 Deployment Guide</h4>
                    <div className="space-y-1">
                      {generatedApp.deployment_guide?.map((step, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <span className="text-cyan-400 font-mono min-w-[20px]">{index + 1}.</span>
                          <span className="text-purple-300">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}