import React, { createContext, useContext, useReducer } from 'react'

const EssayContext = createContext()

const initialState = {
  essay: {
    title: '',
    topic: '',
    outline: '',
    introduction: '',
    conclusion: '',
    bodyText: '',
    grammarSuggestions: [],
    plagiarismScore: null,
  },
  isLoading: false,
  error: null,
}

function essayReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'UPDATE_ESSAY':
      return {
        ...state,
        essay: { ...state.essay, ...action.payload },
        isLoading: false,
        error: null,
      }
    case 'SET_OUTLINE':
      return {
        ...state,
        essay: { ...state.essay, outline: action.payload },
        isLoading: false,
        error: null,
      }
    case 'SET_INTRODUCTION':
      return {
        ...state,
        essay: { ...state.essay, introduction: action.payload },
        isLoading: false,
        error: null,
      }
    case 'SET_CONCLUSION':
      return {
        ...state,
        essay: { ...state.essay, conclusion: action.payload },
        isLoading: false,
        error: null,
      }
    case 'SET_GRAMMAR_SUGGESTIONS':
      return {
        ...state,
        essay: { ...state.essay, grammarSuggestions: action.payload },
        isLoading: false,
        error: null,
      }
    case 'SET_PLAGIARISM_SCORE':
      return {
        ...state,
        essay: { ...state.essay, plagiarismScore: action.payload },
        isLoading: false,
        error: null,
      }
    default:
      return state
  }
}

export function EssayProvider({ children }) {
  const [state, dispatch] = useReducer(essayReducer, initialState)

  return (
    <EssayContext.Provider value={{ state, dispatch }}>
      {children}
    </EssayContext.Provider>
  )
}

export function useEssay() {
  const context = useContext(EssayContext)
  if (!context) {
    throw new Error('useEssay must be used within an EssayProvider')
  }
  return context
}