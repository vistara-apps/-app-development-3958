import React, { useState } from 'react'
import { CheckCircle2, AlertCircle, Check, X } from 'lucide-react'
import { Button } from '../Button'
import { useEssay } from '../../contexts/EssayContext'
import { checkGrammar } from '../../services/aiService'

export function GrammarChecker() {
  const { state, dispatch } = useEssay()
  const { essay, isLoading } = state
  const [suggestions, setSuggestions] = useState([])

  const handleCheckGrammar = async () => {
    const textToCheck = essay.bodyText || essay.introduction || essay.conclusion
    
    if (!textToCheck.trim()) {
      dispatch({ type: 'SET_ERROR', payload: 'Please enter some text to check.' })
      return
    }

    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      const grammarSuggestions = await checkGrammar(textToCheck)
      setSuggestions(grammarSuggestions)
      dispatch({ type: 'SET_GRAMMAR_SUGGESTIONS', payload: grammarSuggestions })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to check grammar. Please try again.' })
    }
  }

  const applySuggestion = (suggestionId) => {
    setSuggestions(prev => 
      prev.map(s => 
        s.id === suggestionId 
          ? { ...s, applied: true }
          : s
      )
    )
  }

  const dismissSuggestion = (suggestionId) => {
    setSuggestions(prev => 
      prev.map(s => 
        s.id === suggestionId 
          ? { ...s, dismissed: true }
          : s
      )
    )
  }

  const activeSuggestions = suggestions.filter(s => !s.applied && !s.dismissed)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <CheckCircle2 className="w-5 h-5 text-primary" />
        <h4 className="font-semibold">Grammar & Style Checker</h4>
      </div>

      <p className="caption mb-4">
        Improve your writing with advanced grammar checking and style suggestions.
      </p>

      <Button 
        onClick={handleCheckGrammar}
        loading={isLoading}
        className="w-full"
      >
        <CheckCircle2 className="w-4 h-4 mr-2" />
        Check Grammar & Style
      </Button>

      {suggestions.length > 0 && (
        <div className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <h5 className="font-medium text-sm">
              Suggestions ({activeSuggestions.length})
            </h5>
            {activeSuggestions.length === 0 && (
              <span className="text-sm text-green-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                All clear!
              </span>
            )}
          </div>

          <div className="space-y-3">
            {suggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className={`p-3 rounded-md border ${
                  suggestion.applied 
                    ? 'bg-green-50 border-green-200' 
                    : suggestion.dismissed
                    ? 'bg-gray-50 border-gray-200 opacity-60'
                    : suggestion.type === 'error'
                    ? 'bg-red-50 border-red-200'
                    : 'bg-yellow-50 border-yellow-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {suggestion.applied ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : suggestion.type === 'error' ? (
                      <AlertCircle className="w-4 h-4 text-red-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium mb-1">
                      {suggestion.message}
                    </div>
                    
                    {suggestion.original && (
                      <div className="text-xs space-y-1">
                        <div>
                          <span className="text-muted-foreground">Original: </span>
                          <span className="bg-red-100 px-1 rounded">{suggestion.original}</span>
                        </div>
                        {suggestion.suggestion && (
                          <div>
                            <span className="text-muted-foreground">Suggested: </span>
                            <span className="bg-green-100 px-1 rounded">{suggestion.suggestion}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  
                  {!suggestion.applied && !suggestion.dismissed && (
                    <div className="flex gap-1">
                      {suggestion.suggestion && (
                        <button
                          onClick={() => applySuggestion(suggestion.id)}
                          className="p-1 text-green-600 hover:bg-green-100 rounded"
                          title="Apply suggestion"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => dismissSuggestion(suggestion.id)}
                        className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                        title="Dismiss"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}