import React, { useState } from 'react'
import { Shield, AlertTriangle, CheckCircle } from 'lucide-react'
import { Button } from '../Button'
import { useEssay } from '../../contexts/EssayContext'
import { checkPlagiarism } from '../../services/aiService'

export function PlagiarismChecker() {
  const { state, dispatch } = useEssay()
  const { essay, isLoading } = state
  const [report, setReport] = useState(null)

  const handleCheckPlagiarism = async () => {
    const textToCheck = essay.bodyText || essay.introduction || essay.conclusion
    
    if (!textToCheck.trim()) {
      dispatch({ type: 'SET_ERROR', payload: 'Please enter some text to check for plagiarism.' })
      return
    }

    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      const plagiarismReport = await checkPlagiarism(textToCheck)
      setReport(plagiarismReport)
      dispatch({ type: 'SET_PLAGIARISM_SCORE', payload: plagiarismReport.score })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to check for plagiarism. Please try again.' })
    }
  }

  const getScoreColor = (score) => {
    if (score <= 10) return 'text-green-600'
    if (score <= 25) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreIcon = (score) => {
    if (score <= 10) return CheckCircle
    return AlertTriangle
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-primary" />
        <h4 className="font-semibold">Plagiarism Checker</h4>
      </div>

      <p className="caption mb-4">
        Ensure your work is original and maintains academic integrity.
      </p>

      <Button 
        onClick={handleCheckPlagiarism}
        loading={isLoading}
        className="w-full"
      >
        <Shield className="w-4 h-4 mr-2" />
        Check for Plagiarism
      </Button>

      {report && (
        <div className="space-y-4 mt-6">
          <div className="p-4 bg-surface border border-border rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <h5 className="font-semibold">Plagiarism Report</h5>
              <div className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString()}
              </div>
            </div>

            <div className="flex items-center gap-3 mb-4">
              {React.createElement(getScoreIcon(report.score), {
                className: `w-6 h-6 ${getScoreColor(report.score)}`
              })}
              <div>
                <div className={`text-lg font-bold ${getScoreColor(report.score)}`}>
                  {report.score}% Similar Content
                </div>
                <div className="text-sm text-muted-foreground">
                  {report.score <= 10 
                    ? 'Excellent - Very low similarity'
                    : report.score <= 25 
                    ? 'Good - Acceptable similarity'
                    : 'High similarity detected - Review needed'
                  }
                </div>
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className={`h-2 rounded-full ${
                  report.score <= 10 
                    ? 'bg-green-500' 
                    : report.score <= 25 
                    ? 'bg-yellow-500' 
                    : 'bg-red-500'
                }`}
                style={{ width: `${Math.min(report.score, 100)}%` }}
              />
            </div>

            <div className="space-y-3">
              <div className="text-sm">
                <span className="font-medium">Words checked: </span>
                <span className="text-muted-foreground">{report.wordsChecked}</span>
              </div>
              
              <div className="text-sm">
                <span className="font-medium">Sources found: </span>
                <span className="text-muted-foreground">{report.sourcesFound}</span>
              </div>
            </div>
          </div>

          {report.matches && report.matches.length > 0 && (
            <div className="space-y-3">
              <h6 className="font-medium text-sm">Similar Content Found</h6>
              {report.matches.map((match, index) => (
                <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-medium text-sm">{match.source}</div>
                    <div className="text-xs text-yellow-700 bg-yellow-100 px-2 py-1 rounded">
                      {match.similarity}% match
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">
                    "{match.text}"
                  </div>
                  {match.url && (
                    <a 
                      href={match.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:underline"
                    >
                      View source
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <div className="font-medium text-blue-900 mb-1">Academic Integrity Tips</div>
                <ul className="text-blue-800 space-y-1 text-xs">
                  <li>• Always cite your sources properly</li>
                  <li>• Use quotation marks for direct quotes</li>
                  <li>• Paraphrase in your own words</li>
                  <li>• When in doubt, cite the source</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}