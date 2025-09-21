import React from 'react'
import { FileText, PenTool, CheckCircle2, Shield } from 'lucide-react'
import { Card } from './Card'
import { Button } from './Button'
import { OutlineGenerator } from './features/OutlineGenerator'
import { IntroductionGenerator } from './features/IntroductionGenerator'
import { GrammarChecker } from './features/GrammarChecker'
import { PlagiarismChecker } from './features/PlagiarismChecker'

const features = [
  {
    id: 'outline',
    name: 'Outline Generator',
    icon: FileText,
    description: 'Generate structured essay outlines',
  },
  {
    id: 'introduction',
    name: 'Intro & Conclusion',
    icon: PenTool,
    description: 'Create compelling openings and endings',
  },
  {
    id: 'grammar',
    name: 'Grammar & Style',
    icon: CheckCircle2,
    description: 'Check and improve your writing',
  },
  {
    id: 'plagiarism',
    name: 'Plagiarism Check',
    icon: Shield,
    description: 'Ensure originality and integrity',
  },
]

export function FeaturePanel({ activeFeature, onFeatureChange }) {
  const renderFeatureContent = () => {
    switch (activeFeature) {
      case 'outline':
        return <OutlineGenerator />
      case 'introduction':
        return <IntroductionGenerator />
      case 'grammar':
        return <GrammarChecker />
      case 'plagiarism':
        return <PlagiarismChecker />
      default:
        return <OutlineGenerator />
    }
  }

  return (
    <Card className="h-full flex flex-col">
      {/* Feature Tabs */}
      <div className="border-b border-border p-4">
        <h3 className="heading2 mb-4">AI Writing Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
          {features.map((feature) => {
            const Icon = feature.icon
            const isActive = activeFeature === feature.id
            
            return (
              <button
                key={feature.id}
                onClick={() => onFeatureChange(feature.id)}
                className={`flex items-center gap-3 p-3 rounded-md text-left transition-colors ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'hover:bg-muted/50 text-text'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="font-medium text-sm">{feature.name}</div>
                  <div className={`text-xs ${isActive ? 'text-white/80' : 'text-muted-foreground'}`}>
                    {feature.description}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Feature Content */}
      <div className="flex-1 p-4">
        {renderFeatureContent()}
      </div>
    </Card>
  )
}