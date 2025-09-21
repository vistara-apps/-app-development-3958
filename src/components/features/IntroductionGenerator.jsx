import React, { useState } from 'react'
import { PenTool, Wand2 } from 'lucide-react'
import { Button } from '../Button'
import { TextArea } from '../TextArea'
import { AIChatDisplay } from '../AIChatDisplay'
import { useEssay } from '../../contexts/EssayContext'
import { generateIntroduction, generateConclusion } from '../../services/aiService'

export function IntroductionGenerator() {
  const { state, dispatch } = useEssay()
  const { essay, isLoading } = state
  const [generatedIntros, setGeneratedIntros] = useState([])
  const [generatedConclusions, setGeneratedConclusions] = useState([])
  const [activeTab, setActiveTab] = useState('introduction')

  const handleGenerateIntroduction = async () => {
    if (!essay.topic.trim()) {
      dispatch({ type: 'SET_ERROR', payload: 'Please enter a topic or prompt first.' })
      return
    }

    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      const introduction = await generateIntroduction(essay.topic, essay.outline)
      const newIntro = {
        id: Date.now(),
        content: introduction,
        timestamp: new Date().toLocaleTimeString(),
      }
      
      setGeneratedIntros(prev => [newIntro, ...prev])
      dispatch({ type: 'SET_INTRODUCTION', payload: introduction })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to generate introduction. Please try again.' })
    }
  }

  const handleGenerateConclusion = async () => {
    if (!essay.topic.trim()) {
      dispatch({ type: 'SET_ERROR', payload: 'Please enter a topic or prompt first.' })
      return
    }

    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      const conclusion = await generateConclusion(essay.topic, essay.outline, essay.bodyText)
      const newConclusion = {
        id: Date.now(),
        content: conclusion,
        timestamp: new Date().toLocaleTimeString(),
      }
      
      setGeneratedConclusions(prev => [newConclusion, ...prev])
      dispatch({ type: 'SET_CONCLUSION', payload: conclusion })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to generate conclusion. Please try again.' })
    }
  }

  const handleUseIntroduction = (intro) => {
    dispatch({ type: 'SET_INTRODUCTION', payload: intro.content })
  }

  const handleUseConclusion = (conclusion) => {
    dispatch({ type: 'SET_CONCLUSION', payload: conclusion.content })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <PenTool className="w-5 h-5 text-primary" />
        <h4 className="font-semibold">Introduction & Conclusion Generator</h4>
      </div>

      {/* Tab Navigation */}
      <div className="flex bg-muted rounded-md p-1">
        <button
          onClick={() => setActiveTab('introduction')}
          className={`flex-1 py-2 px-3 rounded-sm text-sm font-medium transition-colors ${
            activeTab === 'introduction' 
              ? 'bg-surface text-text shadow-sm' 
              : 'text-muted-foreground hover:text-text'
          }`}
        >
          Introduction
        </button>
        <button
          onClick={() => setActiveTab('conclusion')}
          className={`flex-1 py-2 px-3 rounded-sm text-sm font-medium transition-colors ${
            activeTab === 'conclusion' 
              ? 'bg-surface text-text shadow-sm' 
              : 'text-muted-foreground hover:text-text'
          }`}
        >
          Conclusion
        </button>
      </div>

      {activeTab === 'introduction' ? (
        <div className="space-y-4">
          <p className="caption">
            Generate compelling introductions that hook your readers and set up your argument.
          </p>

          <Button 
            onClick={handleGenerateIntroduction}
            disabled={!essay.topic.trim()}
            loading={isLoading}
            className="w-full"
          >
            <Wand2 className="w-4 h-4 mr-2" />
            Generate Introduction
          </Button>

          {generatedIntros.length > 0 && (
            <div className="space-y-3">
              <h5 className="font-medium text-sm">Generated Introductions</h5>
              {generatedIntros.map((intro) => (
                <AIChatDisplay
                  key={intro.id}
                  content={intro.content}
                  timestamp={intro.timestamp}
                  onUse={() => handleUseIntroduction(intro)}
                />
              ))}
            </div>
          )}

          {essay.introduction && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-text mb-2">
                Current Introduction
              </label>
              <TextArea
                value={essay.introduction}
                onChange={(e) => dispatch({ 
                  type: 'SET_INTRODUCTION', 
                  payload: e.target.value 
                })}
                placeholder="Your essay introduction will appear here..."
                className="min-h-[150px]"
              />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <p className="caption">
            Generate strong conclusions that summarize your arguments and leave a lasting impression.
          </p>

          <Button 
            onClick={handleGenerateConclusion}
            disabled={!essay.topic.trim()}
            loading={isLoading}
            className="w-full"
          >
            <Wand2 className="w-4 h-4 mr-2" />
            Generate Conclusion
          </Button>

          {generatedConclusions.length > 0 && (
            <div className="space-y-3">
              <h5 className="font-medium text-sm">Generated Conclusions</h5>
              {generatedConclusions.map((conclusion) => (
                <AIChatDisplay
                  key={conclusion.id}
                  content={conclusion.content}
                  timestamp={conclusion.timestamp}
                  onUse={() => handleUseConclusion(conclusion)}
                />
              ))}
            </div>
          )}

          {essay.conclusion && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-text mb-2">
                Current Conclusion
              </label>
              <TextArea
                value={essay.conclusion}
                onChange={(e) => dispatch({ 
                  type: 'SET_CONCLUSION', 
                  payload: e.target.value 
                })}
                placeholder="Your essay conclusion will appear here..."
                className="min-h-[150px]"
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}