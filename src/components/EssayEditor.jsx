import React from 'react'
import { Card } from './Card'
import { TextArea } from './TextArea'
import { useEssay } from '../contexts/EssayContext'

export function EssayEditor() {
  const { state, dispatch } = useEssay()
  const { essay } = state

  const handleFieldChange = (field, value) => {
    dispatch({
      type: 'UPDATE_ESSAY',
      payload: { [field]: value }
    })
  }

  return (
    <Card className="h-full p-6">
      <div className="space-y-6 h-full flex flex-col">
        <div>
          <h2 className="heading2 mb-4">Essay Editor</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Essay Title
              </label>
              <input
                type="text"
                value={essay.title}
                onChange={(e) => handleFieldChange('title', e.target.value)}
                placeholder="Enter your essay title..."
                className="w-full p-3 text-text bg-surface border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Topic/Prompt
              </label>
              <TextArea
                value={essay.topic}
                onChange={(e) => handleFieldChange('topic', e.target.value)}
                placeholder="Enter your essay topic or prompt..."
                className="min-h-[80px]"
              />
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <label className="block text-sm font-medium text-text mb-2">
            Essay Content
          </label>
          <TextArea
            value={essay.bodyText}
            onChange={(e) => handleFieldChange('bodyText', e.target.value)}
            placeholder="Start writing your essay here, or use the AI tools to generate outlines, introductions, and conclusions..."
            className="flex-1 min-h-[400px] font-mono"
            variant="resizable"
          />
        </div>
      </div>
    </Card>
  )
}