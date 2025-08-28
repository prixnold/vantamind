import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileCode, Folder, CheckCircle } from "lucide-react";

export default function NextjsGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const projectFiles = {
    "package.json": `{
  "name": "vantamind-ai",
  "version": "1.0.0",
  "description": "VantaMind AI - Advanced AI Assistant Platform",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  },
  "dependencies": {
    "next": "^14.0.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@types/node": "^20.10.5",
    "@types/react": "^18.2.45",
    "@types/react-dom": "^18.2.18",
    "typescript": "^5.3.3",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "clsx": "^2.0.0",
    "class-variance-authority": "^0.7.0",
    "lucide-react": "^0.300.0",
    "@radix-ui/react-slot": "^1.0.2",
    "framer-motion": "^10.16.16",
    "tailwindcss-animate": "^1.0.7"
  },
  "devDependencies": {
    "eslint": "^8.56.0",
    "eslint-config-next": "^14.0.4",
    "@typescript-eslint/eslint-plugin": "^6.15.0",
    "@typescript-eslint/parser": "^6.15.0",
    "prettier": "^3.1.1",
    "prettier-plugin-tailwindcss": "^0.5.9"
  },
  "keywords": [
    "vantamind",
    "ai",
    "assistant",
    "nextjs",
    "typescript",
    "tailwindcss"
  ],
  "author": "VantaMind AI Team",
  "license": "MIT"
}`,
    
    "tsconfig.json": `{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/lib/*": ["./src/lib/*"],
      "@/types/*": ["./src/types/*"],
      "@/utils/*": ["./src/utils/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}`,

    "next.config.js": `/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost', 'vantamind-ai.com'],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
}

module.exports = nextConfig`,

    "tailwind.config.js": `/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './src/pages/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        vanta: {
          primary: "#8b5cf6",
          secondary: "#06b6d4",
          accent: "#10b981",
          dark: "#0a0a0a",
          darker: "#050505",
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "fade-in": {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "neon-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)" },
          "50%": { boxShadow: "0 0 30px rgba(139, 92, 246, 0.5)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "neon-glow": "neon-glow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}`,

    "postcss.config.js": `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,

    "src/app/layout.tsx": `import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VantaMind AI - Advanced AI Assistant',
  description: 'VantaMind AI is an advanced AI assistant platform with unlimited capabilities including image generation, code assistance, and system management.',
  keywords: ['AI', 'Assistant', 'VantaMind', 'Machine Learning', 'Artificial Intelligence'],
  authors: [{ name: 'VantaMind AI Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={\`\${inter.className} min-h-screen bg-gradient-to-br from-vanta-dark via-purple-900/20 to-cyan-900/20\`}>
        {children}
      </body>
    </html>
  )
}`,

    "src/app/page.tsx": `'use client'

import { useState, useEffect } from 'react'
import { Brain, Zap, Code, Terminal, Image, Video, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const features = [
    {
      icon: Brain,
      title: "Unlimited AI",
      description: "Advanced AI with no limitations",
      color: "text-purple-400"
    },
    {
      icon: Image,
      title: "HD Images",
      description: "Generate stunning high-res images",
      color: "text-pink-400"
    },
    {
      icon: Video,
      title: "HD Videos",
      description: "Create professional videos",
      color: "text-cyan-400"
    },
    {
      icon: Code,
      title: "Code Generation",
      description: "Build complete applications",
      color: "text-green-400"
    },
    {
      icon: Terminal,
      title: "Linux Commands",
      description: "Execute real system commands",
      color: "text-orange-400"
    },
    {
      icon: Cpu,
      title: "OS Builder",
      description: "Build ShadowShell OS ISO",
      color: "text-blue-400"
    }
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >
        {/* Logo and Title */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl blur-lg opacity-50 animate-neon-glow"></div>
            <div className="relative w-20 h-20 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl flex items-center justify-center">
              <Brain className="w-10 h-10 text-white" />
            </div>
          </div>
          <div className="text-left">
            <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              VantaMind AI
            </h1>
            <p className="text-xl text-purple-300 font-medium">Advanced AI Assistant Platform</p>
          </div>
        </div>

        {/* Status Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-12 p-6 glass-morphism rounded-2xl border border-purple-500/20"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Zap className="w-6 h-6 text-green-400" />
            <span className="text-2xl font-semibold text-white">VantaMind AI is running</span>
          </div>
          <p className="text-purple-300">
            Next.js 14 • TypeScript • TailwindCSS • Ready for AI Operations
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12 max-w-4xl"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="p-4 glass-morphism rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 group cursor-pointer"
            >
              <feature.icon className={\`w-8 h-8 \${feature.color} mb-3 group-hover:scale-110 transition-transform duration-300\`} />
              <h3 className="text-white font-semibold text-sm mb-1">{feature.title}</h3>
              <p className="text-purple-300/80 text-xs">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* System Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="glass-morphism rounded-xl p-6 border border-purple-500/20 max-w-md mx-auto"
        >
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" />
            System Status
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Framework</span>
              <span className="text-green-400 font-mono">Next.js 14</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Language</span>
              <span className="text-blue-400 font-mono">TypeScript</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Styling</span>
              <span className="text-cyan-400 font-mono">TailwindCSS</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">AI Model</span>
              <span className="text-purple-400 font-mono">UNLIMITED</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Status</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-mono">ONLINE</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 text-center"
        >
          <p className="text-purple-300/60 text-sm">
            Powered by VantaMind AI Technology • Built with Next.js 14
          </p>
          <p className="text-purple-300/40 text-xs mt-2">
            © 2024 VantaMind AI. All rights reserved.
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}`,

    "src/app/globals.css": `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 262.1 83.3% 57.8%;
    --primary-foreground: 210 40% 98%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 262.1 83.3% 57.8%;
    --radius: 0.75rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

@layer components {
  .glass-morphism {
    @apply bg-white/5 backdrop-blur-xl border border-white/10;
  }
  
  .neon-glow {
    @apply shadow-lg;
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
  }
  
  .gradient-text {
    @apply bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent;
  }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  @apply bg-gray-900/20;
}

::-webkit-scrollbar-thumb {
  @apply bg-purple-500/30 rounded-full;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-purple-500/50;
}

/* Animations */
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}`,

    "src/components/ui/button.tsx": `import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        vanta: "bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:from-purple-600 hover:to-cyan-600 shadow-lg hover:shadow-xl transition-all duration-300",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }`,

    "src/lib/utils.ts": `import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwindcss-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}`,

    ".gitignore": `# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.js
.yarn/install-state.gz

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
Thumbs.db`,

    ".eslintrc.json": `{
  "extends": [
    "next/core-web-vitals",
    "@typescript-eslint/recommended"
  ],
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint"],
  "rules": {
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "warn",
    "prefer-const": "error",
    "no-var": "error"
  }
}`,

    ".prettierrc": `{
  "semi": false,
  "trailingComma": "es5",
  "singleQuote": true,
  "tabWidth": 2,
  "useTabs": false,
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"]
}`,

    "README.md": `# VantaMind AI - Next.js Project

A complete Next.js 14 application for VantaMind AI, the advanced AI assistant platform with unlimited capabilities.

## Features

- 🧠 **Advanced AI Assistant** - Unlimited AI capabilities
- 🖼️ **HD Image Generation** - Create stunning high-resolution images
- 🎥 **HD Video Generation** - Generate professional videos
- 💻 **Code Generation** - Build complete applications
- 🐧 **Linux Command Execution** - Execute real system commands
- 💿 **OS Builder** - Build ShadowShell OS ISO files
- ⚡ **Modern Tech Stack** - Next.js 14, TypeScript, TailwindCSS

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS with custom VantaMind theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Development**: ESLint, Prettier, TypeScript

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Create a new directory for your project:
\`\`\`bash
mkdir vantamind-ai-nextjs
cd vantamind-ai-nextjs
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run start\` - Start production server
- \`npm run lint\` - Run ESLint
- \`npm run type-check\` - Run TypeScript type checking
- \`npm run format\` - Format code with Prettier
- \`npm run format:check\` - Check code formatting

## Project Structure

\`\`\`
vantamind-ai-nextjs/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── ui/
│   │       └── button.tsx
│   └── lib/
│       └── utils.ts
├── public/
├── .eslintrc.json
├── .gitignore
├── .prettierrc
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
\`\`\`

## License

MIT License - see LICENSE file for details.

## Support

For support and questions, visit [vantamind-ai.com](https://vantamind-ai.com)
`
  };

  const generateProject = async () => {
    setIsGenerating(true);
    
    // Simulate generation time
    setTimeout(() => {
      setIsGenerating(false);
      setIsGenerated(true);
    }, 2000);
  };

  const downloadProject = () => {
    const projectStructure = {
      name: "VantaMind AI Next.js 14 Project",
      version: "1.0.0",
      created: new Date().toISOString(),
      files: projectFiles,
      instructions: `
Setup Instructions:
1. Create a new directory: mkdir vantamind-ai-nextjs && cd vantamind-ai-nextjs
2. Create all the files with their respective content as provided
3. Run: npm install
4. Run: npm run dev
5. Open http://localhost:3000

Project Structure:
- All src/app/ files go in src/app/ directory
- All src/components/ files go in src/components/ directory  
- All src/lib/ files go in src/lib/ directory
- Root config files go in the project root
- Make sure to create the directories if they don't exist

The project includes:
✅ Next.js 14 with App Router
✅ TypeScript configuration
✅ TailwindCSS with VantaMind theme
✅ Framer Motion animations
✅ Custom UI components
✅ Responsive design
✅ Development tools (ESLint, Prettier)
      `
    };

    const blob = new Blob([JSON.stringify(projectStructure, null, 2)], { 
      type: 'application/json' 
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vantamind-ai-nextjs-project.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">VantaMind AI Next.js Generator</h1>
          <p className="text-xl text-gray-600">
            Generate a complete Next.js 14 project with TypeScript and TailwindCSS
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <FileCode className="w-6 h-6 text-blue-600" />
              Project Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Next.js 14 with App Router</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>TypeScript configuration</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>TailwindCSS with VantaMind theme</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Framer Motion animations</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Custom UI components</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>ESLint & Prettier</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Responsive design</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Production ready</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-6">
          {!isGenerated && (
            <Button
              onClick={generateProject}
              disabled={isGenerating}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg"
            >
              {isGenerating ? (
                <>
                  <Folder className="w-5 h-5 mr-2 animate-spin" />
                  Generating Project...
                </>
              ) : (
                <>
                  <FileCode className="w-5 h-5 mr-2" />
                  Generate VantaMind AI Project
                </>
              )}
            </Button>
          )}

          {isGenerated && (
            <div className="space-y-6">
              <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                  <h3 className="text-xl font-semibold text-green-800">Project Generated Successfully!</h3>
                </div>
                <p className="text-green-700 mb-4">
                  Your VantaMind AI Next.js project is ready for download. The file contains all source code and setup instructions.
                </p>
              </div>

              <Button
                onClick={downloadProject}
                size="lg"
                className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white px-8 py-4 text-lg"
              >
                <Download className="w-5 h-5 mr-2" />
                Download VantaMind AI Project
              </Button>

              <div className="text-sm text-gray-600 max-w-2xl mx-auto">
                <p className="mb-2"><strong>Setup Instructions:</strong></p>
                <ol className="list-decimal list-inside space-y-1 text-left">
                  <li>Download the JSON file and extract the content</li>
                  <li>Create project directory: <code className="bg-gray-100 px-1 rounded">mkdir vantamind-ai-nextjs</code></li>
                  <li>Create all files with their respective content</li>
                  <li>Run: <code className="bg-gray-100 px-1 rounded">npm install</code></li>
                  <li>Run: <code className="bg-gray-100 px-1 rounded">npm run dev</code></li>
                  <li>Open: <code className="bg-gray-100 px-1 rounded">http://localhost:3000</code></li>
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}