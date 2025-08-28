
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Brain, Terminal, Code, Zap, Settings, History } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "VantaMind Chat",
    url: createPageUrl("Chat"),
    icon: Brain,
    description: "Unlimited AI Assistant"
  },
  {
    title: "CodeCraft CLI", 
    url: createPageUrl("CodeCraft"),
    icon: Code,
    description: "App Generator"
  },
  {
    title: "Command Center",
    url: createPageUrl("Commands"),
    icon: Terminal,
    description: "Manage Commands"
  },
  {
    title: "History",
    url: createPageUrl("History"),
    icon: History,
    description: "Chat History"
  }
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-black text-white overflow-hidden">
        <style>{`
          :root {
            --vanta-primary: #8b5cf6;
            --vanta-secondary: #06b6d4; 
            --vanta-accent: #10b981;
            --vanta-dark: #0a0a0a;
            --vanta-darker: #050505;
            --vanta-glass: rgba(139, 92, 246, 0.1);
            --vanta-border: rgba(139, 92, 246, 0.2);
          }
          
          body {
            background: linear-gradient(135deg, #0a0a0a 0%, #1a0033 50%, #000a1a 100%);
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          }
          
          .glass-morphism {
            background: rgba(139, 92, 246, 0.05);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(139, 92, 246, 0.1);
          }
          
          .neon-glow {
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
          }
          
          .gradient-text {
            background: linear-gradient(135deg, var(--vanta-primary), var(--vanta-secondary));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
        `}</style>

        <Sidebar className="border-r border-purple-900/30 bg-black/80 backdrop-blur-xl">
          <SidebarHeader className="border-b border-purple-900/30 p-6">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl blur-sm opacity-60"></div>
                <div className="relative w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h2 className="font-bold text-xl gradient-text">VantaMind AI</h2>
                <p className="text-xs text-purple-300">Unlimited Intelligence</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-medium text-purple-300 uppercase tracking-wider px-2 py-2">
                AI Capabilities
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`glass-morphism hover:neon-glow transition-all duration-300 rounded-xl p-4 ${
                          location.pathname === item.url ? 'neon-glow bg-purple-500/20' : ''
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3">
                          <item.icon className="w-5 h-5 text-purple-400" />
                          <div>
                            <span className="font-medium text-white">{item.title}</span>
                            <p className="text-xs text-purple-300">{item.description}</p>
                          </div>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <div className="mt-8 p-4 glass-morphism rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-white">Status</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Model</span>
                  <span className="text-green-400 font-mono">UNLIMITED</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Mode</span>
                  <span className="text-cyan-400 font-mono">OFFLINE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Filters</span>
                  <span className="text-red-400 font-mono">DISABLED</span>
                </div>
              </div>
            </div>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 flex flex-col bg-gradient-to-br from-gray-900/50 to-black/80">
          <header className="bg-black/50 backdrop-blur-xl border-b border-purple-900/30 px-6 py-4 md:hidden">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-purple-500/20 p-2 rounded-lg transition-colors duration-200" />
              <h1 className="text-xl font-bold gradient-text">VantaMind AI</h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}