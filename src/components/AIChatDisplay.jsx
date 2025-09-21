import React from 'react'
import { Button } from './Button'
import { Copy, Check } from 'lucide-react'

export function AIChatDisplay({ 
  content, 
  timestamp, 
  onUse, 
  variant = 'withAvatar',
  className = '' 
}) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <div className={`bg-surface border border-border rounded-lg p-4 ${className}`}>
      {variant === 'withAvatar' && (
        <div className="flex items-center gap-3 mb-3">
          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">AI</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Generated at {timestamp}
          </div>
        </div>
      )}
      
      <div className="prose prose-sm max-w-none mb-4">
        <div className="whitespace-pre-wrap text-sm leading-relaxed">
          {content}
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Button 
          variant="primary" 
          size="sm"
          onClick={onUse}
        >
          Use This
        </Button>
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 mr-1" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 mr-1" />
              Copy
            </>
          )}
        </Button>
      </div>
    </div>
  )
}