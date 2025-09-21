import React from 'react'
import { PenTool, FileText, CheckCircle2, Shield, Settings, User } from 'lucide-react'
import { Button } from './Button'

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <PenTool className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="heading2 text-text">ScribelyAI</h1>
                <p className="caption">Your AI-powered essay writing companion</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <User className="w-4 h-4 mr-2" />
                Free Plan
              </Button>
              <Button variant="primary" size="sm">
                Upgrade
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6 h-[calc(100vh-88px)]">
        {children}
      </main>
    </div>
  )
}