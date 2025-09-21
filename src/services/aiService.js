// Mock AI service for demonstration
// In production, this would integrate with OpenAI API

// Simulated API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export async function generateOutline(topic) {
  await delay(2000) // Simulate API call
  
  const outlines = [
    `I. Introduction
   A. Hook: ${topic.split(' ').slice(0, 3).join(' ')} has become increasingly important
   B. Background information
   C. Thesis statement

II. Main Body Paragraph 1
   A. Primary argument/point
   B. Supporting evidence
   C. Analysis and explanation

III. Main Body Paragraph 2
   A. Secondary argument/point
   B. Supporting evidence
   C. Analysis and explanation

IV. Main Body Paragraph 3
   A. Third argument/point or counterargument
   B. Supporting evidence
   C. Analysis and explanation

V. Conclusion
   A. Restate thesis
   B. Summarize main points
   C. Call to action or final thought`,

    `# Essay Structure for: ${topic}

## Opening
- Attention-grabbing introduction
- Context and background
- Clear thesis statement

## Development
### Point 1: [Main Argument]
- Evidence and examples
- Analysis and interpretation

### Point 2: [Supporting Argument]
- Research and data
- Critical evaluation

### Point 3: [Additional Perspective]
- Alternative viewpoints
- Synthesis of ideas

## Conclusion
- Thesis reinforcement
- Key takeaways
- Implications for the future`
  ]
  
  return outlines[Math.floor(Math.random() * outlines.length)]
}

export async function generateIntroduction(topic, outline = '') {
  await delay(1500)
  
  const introductions = [
    `In today's rapidly evolving world, ${topic.toLowerCase()} has emerged as a critical issue that demands our attention. As we navigate through complex challenges and opportunities, understanding the various facets of this topic becomes essential for informed decision-making. This essay will explore the key aspects of ${topic.toLowerCase()}, examining its implications and providing insights that can guide future discussions and actions.`,
    
    `The significance of ${topic.toLowerCase()} cannot be overstated in contemporary discourse. From its historical roots to its modern-day applications, this subject has shaped our understanding and continues to influence various aspects of society. Through careful analysis and examination of relevant evidence, this essay aims to shed light on the complexities surrounding ${topic.toLowerCase()} and present a comprehensive perspective on its role in our current context.`,
    
    `What makes ${topic.toLowerCase()} such a compelling subject for academic inquiry? The answer lies in its multifaceted nature and far-reaching consequences that extend beyond immediate observations. As we delve into this topic, we will uncover layers of meaning and significance that have important implications for how we approach related challenges and opportunities in the future.`
  ]
  
  return introductions[Math.floor(Math.random() * introductions.length)]
}

export async function generateConclusion(topic, outline = '', bodyText = '') {
  await delay(1500)
  
  const conclusions = [
    `In conclusion, our exploration of ${topic.toLowerCase()} has revealed the complexity and significance of this important subject. Through the analysis presented in this essay, we have seen how various factors contribute to our understanding and how different perspectives can enrich our knowledge. As we move forward, it is essential to continue examining these issues with critical thinking and open minds, ensuring that our conclusions are well-informed and beneficial for all stakeholders involved.`,
    
    `The examination of ${topic.toLowerCase()} throughout this essay demonstrates the need for continued research and thoughtful consideration. The evidence presented highlights both the challenges and opportunities that lie ahead. By maintaining a commitment to thorough analysis and evidence-based reasoning, we can work toward solutions that address the core issues while building upon the strengths identified in our discussion.`,
    
    `As this essay has shown, ${topic.toLowerCase()} represents more than just an academic exercise—it reflects real-world concerns that require our attention and action. The insights gained from this analysis provide a foundation for future work and decision-making. Moving forward, it will be crucial to apply these lessons while remaining open to new evidence and perspectives that may further enhance our understanding of this important topic.`
  ]
  
  return conclusions[Math.floor(Math.random() * conclusions.length)]
}

export async function checkGrammar(text) {
  await delay(2000)
  
  // Mock grammar suggestions based on common patterns
  const suggestions = []
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0)
  
  sentences.forEach((sentence, index) => {
    // Mock some common grammar issues
    if (sentence.includes(' there ') && Math.random() > 0.7) {
      suggestions.push({
        id: `grammar-${index}-1`,
        type: 'error',
        message: 'Possible incorrect use of "there" - did you mean "their" or "they\'re"?',
        original: 'there',
        suggestion: 'their',
        applied: false,
        dismissed: false
      })
    }
    
    if (sentence.includes(' its ') && Math.random() > 0.8) {
      suggestions.push({
        id: `grammar-${index}-2`,
        type: 'warning',
        message: 'Consider if "it\'s" (it is) is more appropriate than "its" (possessive)',
        original: 'its',
        suggestion: "it's",
        applied: false,
        dismissed: false
      })
    }
    
    if (sentence.length > 150 && Math.random() > 0.6) {
      suggestions.push({
        id: `style-${index}-1`,
        type: 'suggestion',
        message: 'This sentence is quite long. Consider breaking it into shorter sentences for better readability.',
        original: sentence.trim(),
        suggestion: null,
        applied: false,
        dismissed: false
      })
    }
    
    if (sentence.includes('very ') && Math.random() > 0.7) {
      suggestions.push({
        id: `style-${index}-2`,
        type: 'suggestion',
        message: 'Consider using a stronger adjective instead of "very + adjective"',
        original: 'very',
        suggestion: null,
        applied: false,
        dismissed: false
      })
    }
  })
  
  // Add some positive suggestions if no issues found
  if (suggestions.length === 0) {
    suggestions.push({
      id: 'positive-1',
      type: 'info',
      message: 'Great job! Your writing shows good grammar and style.',
      original: null,
      suggestion: null,
      applied: false,
      dismissed: false
    })
  }
  
  return suggestions.slice(0, 5) // Limit to 5 suggestions
}

export async function checkPlagiarism(text) {
  await delay(3000) // Longer delay for plagiarism check
  
  const wordCount = text.split(/\s+/).length
  const score = Math.floor(Math.random() * 30) // Random score between 0-30%
  
  const mockMatches = score > 15 ? [
    {
      source: 'Wikipedia - Academic Writing',
      similarity: Math.floor(Math.random() * 20) + 10,
      text: text.substring(0, 100) + '...',
      url: 'https://en.wikipedia.org/wiki/Academic_writing'
    },
    {
      source: 'Research Journal Database',
      similarity: Math.floor(Math.random() * 15) + 5,
      text: text.substring(50, 150) + '...',
      url: null
    }
  ] : []
  
  return {
    score,
    wordsChecked: wordCount,
    sourcesFound: mockMatches.length,
    matches: mockMatches,
    timestamp: new Date().toISOString()
  }
}

// Uncomment and configure for actual OpenAI integration
/*
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateOutline(topic) {
  const response = await openai.chat.completions.create({
    model: "google/gemini-2.0-flash-001",
    messages: [
      {
        role: "system",
        content: "You are an expert essay writing assistant. Generate a detailed, well-structured outline for academic essays."
      },
      {
        role: "user",
        content: `Create a detailed essay outline for the topic: "${topic}". Include main points, sub-points, and brief descriptions.`
      }
    ],
    max_tokens: 800,
    temperature: 0.7
  })
  
  return response.choices[0].message.content
}

// Similar implementations for other functions...
*/