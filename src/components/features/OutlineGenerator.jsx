import React, { useState } from 'react'
import { FileText, Wand2 } from 'lucide-react'
import { Button } from '../Button'
import { TextArea } from '../TextArea'
import { AIChatDisplay } from '../AIChatDisplay'
import { useEssay } from '../../contexts/EssayContext'
import { generateOutline } from '../../services/aiService'

export function OutlineGenerator() {
  const { state, dispatch } = useEssay()
  const { essay, isLoading } = state
  const [generatedOutlines, setGeneratedOutlines] = useState([])

  const handleGenerateOutline = async () => {
    if (!essay.topic.trim()) {
      dispatch({ type: 'SET_ERROR', payload: 'Please enter a topic or prompt first.' })
      return
    }

    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      const outline = await generateOutline(essay.topic)
      const newOutline = {
        id: Date.now(),
        content: outline,
        timestamp: new Date().toLocaleTimeString(),
      }
      
      setGeneratedOutlines(prev => [newOutline, ...prev])
      dispatch({ type: 'SET_OUTLINE', payload: outline })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to generate outline. Please try again.' })
    }
  }

  const handleUseOutline = (outline) => {
    dispatch({ type: 'SET_OUTLINE', payload: outline.content })
    // Also add to essay body if empty
    if (!essay.bodyText.trim()) {
      dispatch({ 
        type: 'UPDATE_ESSAY', 
        payload: { bodyText: `# Essay Outline\n\n${outline.content}\n\n---\n\n` }
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-5 h-5 text-primary" />
        <h4 className="font-semibold">AI Outline Generator</h4>
      </div>

      <p className="caption mb-4">
        Generate a structured outline for your essay based on your topic or prompt.
      </p>

      <Button 
        onClick={handleGenerateOutline}
        disabled={!essay.topic.trim()}
        loading={isLoading}
        className="w-full"
      >
        <Wand2 className="w-4 h-4 mr-2" />
        Generate Outline
      </Button>

      {generatedOutlines.length > 0 && (
        <div className="space-y-3">
          <h5 className="font-medium text-sm">Generated Outlines</h5>
          {generatedOutlines.map((outline) => (
            <AIChatDisplay
              key={outline.id}
              content={outline.content}
              timestamp={outline.timestamp}
              onUse={() => handleUseOutline(outline)}
            />
          ))}
        </div>
      )}

      {essay.outline && (
        <div className="mt-6">
          <label className="block text-sm font-medium text-text mb-2">
            Current Outline
          </label>
          <TextArea
            value={essay.outline}
            onChange={(e) => dispatch({ 
              type: 'SET_OUTLINE', 
              payload: e.target.value 
            })}
            placeholder="Your essay outline will appear here..."
            className="min-h-[200px]"
          />
        </div>
      )}
    </div>
  )
}