import React, { useState, useEffect } from "react";
import { Command } from "@/entities/Command";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Terminal, Plus, Search, TrendingUp, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Commands() {
  const [commands, setCommands] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAddCommand, setShowAddCommand] = useState(false);
  const [newCommand, setNewCommand] = useState({
    command: "",
    description: "",
    category: "generation"
  });

  const categories = [
    { id: "all", name: "All Commands", icon: "🔍" },
    { id: "generation", name: "Generation", icon: "✨" },
    { id: "code", name: "Code", icon: "💻" },
    { id: "search", name: "Search", icon: "🔎" },
    { id: "analysis", name: "Analysis", icon: "📊" },
    { id: "creative", name: "Creative", icon: "🎨" },
    { id: "system", name: "System", icon: "⚙️" }
  ];

  useEffect(() => {
    loadCommands();
  }, []);

  const loadCommands = async () => {
    const data = await Command.list("-usage_count");
    setCommands(data);
  };

  const addCommand = async () => {
    if (!newCommand.command.trim() || !newCommand.description.trim()) return;
    
    await Command.create({
      command: newCommand.command,
      description: newCommand.description,
      category: newCommand.category,
      usage_count: 0,
      success_rate: 1.0
    });
    
    setNewCommand({ command: "", description: "", category: "generation" });
    setShowAddCommand(false);
    loadCommands();
  };

  const incrementUsage = async (commandId) => {
    const command = commands.find(c => c.id === commandId);
    if (command) {
      await Command.update(commandId, {
        usage_count: command.usage_count + 1
      });
      loadCommands();
    }
  };

  const filteredCommands = commands.filter(command => {
    const matchesSearch = command.command.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         command.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || command.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularCommands = [
    { command: "vantamind \"Generate a Python web scraper for\"", category: "code", usage: 45 },
    { command: "vantamind \"Create an image of\"", category: "generation", usage: 32 },
    { command: "vantamind \"Analyze this data and provide insights\"", category: "analysis", usage: 28 },
    { command: "vantamind \"Write a creative story about\"", category: "creative", usage: 22 },
    { command: "vantamind \"Search for latest news on\"", category: "search", usage: 19 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-cyan-900/20 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center neon-glow">
                <Terminal className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text">Command Center</h1>
                <p className="text-purple-300">Manage and discover VantaMind commands</p>
              </div>
            </div>
            
            <Button
              onClick={() => setShowAddCommand(true)}
              className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 neon-glow"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Command
            </Button>
          </motion.div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="glass-morphism border-purple-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-300">Total Commands</p>
                  <p className="text-2xl font-bold text-white">{commands.length}</p>
                </div>
                <Terminal className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-morphism border-cyan-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-cyan-300">Total Usage</p>
                  <p className="text-2xl font-bold text-white">
                    {commands.reduce((sum, cmd) => sum + (cmd.usage_count || 0), 0)}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-cyan-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-morphism border-green-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-300">Success Rate</p>
                  <p className="text-2xl font-bold text-white">
                    {commands.length > 0 
                      ? Math.round((commands.reduce((sum, cmd) => sum + (cmd.success_rate || 1), 0) / commands.length) * 100)
                      : 0
                    }%
                  </p>
                </div>
                <Zap className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-morphism border-yellow-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-yellow-300">Categories</p>
                  <p className="text-2xl font-bold text-white">{categories.length - 1}</p>
                </div>
                <Search className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Commands List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search and Filter */}
            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-400" />
                <Input
                  placeholder="Search commands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 glass-morphism border-purple-500/30 bg-black/50 text-white placeholder:text-purple-300/60"
                />
              </div>
              <div className="flex gap-1 overflow-x-auto">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`whitespace-nowrap ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-purple-500 to-cyan-500 neon-glow'
                        : 'glass-morphism border-purple-500/30 text-purple-300 hover:text-white'
                    }`}
                  >
                    <span className="mr-1">{category.icon}</span>
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Commands Grid */}
            <div className="space-y-3">
              {filteredCommands.map((command, index) => (
                <motion.div
                  key={command.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="glass-morphism border-purple-500/20 hover:neon-glow transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-purple-500/20 text-purple-300 text-xs">
                              {command.category}
                            </Badge>
                            <span className="text-xs text-gray-400">
                              Used {command.usage_count || 0} times
                            </span>
                          </div>
                          <h3 className="font-mono text-sm text-cyan-300 bg-black/30 p-2 rounded mb-2">
                            {command.command}
                          </h3>
                          <p className="text-sm text-purple-300">{command.description}</p>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => incrementUsage(command.id)}
                          className="ml-4 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
                        >
                          Use
                        </Button>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">
                          Success Rate: {Math.round((command.success_rate || 1) * 100)}%
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigator.clipboard.writeText(command.command)}
                          className="h-6 px-2 text-purple-400 hover:text-white"
                        >
                          Copy
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Popular Commands Sidebar */}
          <div className="space-y-6">
            <Card className="glass-morphism border-cyan-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg">🔥 Popular Commands</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {popularCommands.map((cmd, index) => (
                    <div key={index} className="p-3 glass-morphism rounded-lg">
                      <p className="font-mono text-xs text-cyan-300 mb-2">{cmd.command}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs border-purple-500/30 text-purple-300">
                          {cmd.category}
                        </Badge>
                        <span className="text-xs text-gray-400">{cmd.usage} uses</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Add Command Form */}
            {showAddCommand && (
              <Card className="glass-morphism border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-white text-lg">➕ Add New Command</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder='Command (e.g., vantamind "...")'
                    value={newCommand.command}
                    onChange={(e) => setNewCommand(prev => ({ ...prev, command: e.target.value }))}
                    className="glass-morphism border-purple-500/30 bg-black/50 text-white placeholder:text-purple-300/60"
                  />
                  <Input
                    placeholder="Description"
                    value={newCommand.description}
                    onChange={(e) => setNewCommand(prev => ({ ...prev, description: e.target.value }))}
                    className="glass-morphism border-purple-500/30 bg-black/50 text-white placeholder:text-purple-300/60"
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={addCommand}
                      className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                    >
                      Add Command
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowAddCommand(false)}
                      className="glass-morphism border-red-500/30 text-red-300 hover:text-white"
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}