import React, { useState } from 'react';
import { FileText, Lightbulb, CheckCircle, Shield, Loader2 } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';
import TextArea from './ui/TextArea';
import AIChatDisplay from './ui/AIChatDisplay';

const EssayEditor = () => {
  const [essay, setEssay] = useState({
    title: '',
    topic: '',
    outline: '',
    introduction: '',
    bodyText: '',
    conclusion: '',
  });
  
  const [activeTab, setActiveTab] = useState('outline');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [grammarSuggestions, setGrammarSuggestions] = useState([]);
  const [plagiarismScore, setPlagiarismScore] = useState(null);

  const generateOutline = async () => {
    if (!essay.topic.trim()) {
      alert('Please enter an essay topic first.');
      return;
    }

    setLoading(true);
    
    try {
      // Simulated AI response for demo - replace with actual OpenAI API call
      const outlineContent = `I. Introduction
   A. Hook: Engaging opening statement about ${essay.topic}
   B. Background information
   C. Thesis statement

II. Main Point 1
   A. Supporting evidence
   B. Analysis and explanation
   C. Connection to thesis

III. Main Point 2
   A. Supporting evidence
   B. Analysis and explanation
   C. Counter-argument consideration

IV. Main Point 3
   A. Supporting evidence
   B. Analysis and explanation
   C. Real-world implications

V. Conclusion
   A. Restate thesis
   B. Summarize main points
   C. Call to action or final thought`;

      setEssay(prev => ({ ...prev, outline: outlineContent }));
      
      const newMessages = [
        { role: 'user', content: `Generate an outline for: ${essay.topic}` },
        { role: 'assistant', content: `I've created a comprehensive outline for your essay on "${essay.topic}". The structure includes an introduction with a hook and thesis, three main supporting points with evidence, and a strong conclusion. This framework will help you organize your thoughts and ensure a logical flow throughout your essay.` }
      ];
      
      setMessages(newMessages);
      setActiveTab('outline');
    } catch (error) {
      console.error('Error generating outline:', error);
      alert('Failed to generate outline. Please try again.');
    }
    
    setLoading(false);
  };

  const generateIntroduction = async () => {
    if (!essay.topic.trim()) {
      alert('Please enter an essay topic first.');
      return;
    }

    setLoading(true);
    
    try {
      const introContent = `The landscape of ${essay.topic} has undergone remarkable transformation in recent years, challenging our fundamental understanding of its role in modern society. As we navigate an increasingly complex world, the significance of this subject becomes ever more apparent, demanding our careful consideration and analysis. This essay will explore the multifaceted dimensions of ${essay.topic}, examining its current implications and future potential.`;

      setEssay(prev => ({ ...prev, introduction: introContent }));
      
      const newMessages = [
        { role: 'user', content: `Generate an introduction for: ${essay.topic}` },
        { role: 'assistant', content: `I've crafted an engaging introduction that establishes context and draws readers into your topic. The introduction includes a compelling hook, provides necessary background, and sets up your main argument. Feel free to modify it to match your specific angle and voice.` }
      ];
      
      setMessages(newMessages);
      setActiveTab('writing');
    } catch (error) {
      console.error('Error generating introduction:', error);
      alert('Failed to generate introduction. Please try again.');
    }
    
    setLoading(false);
  };

  const generateConclusion = async () => {
    if (!essay.bodyText.trim()) {
      alert('Please write some body content first.');
      return;
    }

    setLoading(true);
    
    try {
      const conclusionContent = `In conclusion, our examination of ${essay.topic} reveals its profound impact on contemporary society and its potential to shape our future. The evidence presented throughout this analysis demonstrates the complexity and significance of this subject matter. As we move forward, it is crucial that we continue to engage with these ideas thoughtfully and constructively, recognizing both the opportunities and challenges that lie ahead. Ultimately, understanding ${essay.topic} is not merely an academic exercise, but a vital component of informed citizenship in our interconnected world.`;

      setEssay(prev => ({ ...prev, conclusion: conclusionContent }));
      
      const newMessages = [
        { role: 'user', content: 'Generate a conclusion for my essay' },
        { role: 'assistant', content: `I've created a strong conclusion that ties together your main points and provides a thoughtful closing to your essay. The conclusion restates your key arguments, synthesizes the evidence you've presented, and ends with a compelling final thought that resonates with readers.` }
      ];
      
      setMessages(newMessages);
      setActiveTab('writing');
    } catch (error) {
      console.error('Error generating conclusion:', error);
      alert('Failed to generate conclusion. Please try again.');
    }
    
    setLoading(false);
  };

  const checkGrammar = async () => {
    const fullText = `${essay.introduction}\n\n${essay.bodyText}\n\n${essay.conclusion}`;
    
    if (!fullText.trim()) {
      alert('Please write some content first.');
      return;
    }

    setLoading(true);
    
    try {
      // Simulated grammar suggestions - replace with actual API call
      const suggestions = [
        {
          text: 'has undergone remarkable transformation',
          suggestion: 'has undergone a remarkable transformation',
          type: 'Article usage'
        },
        {
          text: 'increasingly complex world',
          suggestion: 'an increasingly complex world',
          type: 'Article usage'
        },
        {
          text: 'This essay will explore',
          suggestion: 'This essay explores',
          type: 'Tense consistency'
        }
      ];
      
      setGrammarSuggestions(suggestions);
      setActiveTab('grammar');
      
      const newMessages = [
        { role: 'user', content: 'Check my essay for grammar and style issues' },
        { role: 'assistant', content: `I've analyzed your essay and found ${suggestions.length} suggestions for improvement. These include recommendations for article usage, tense consistency, and overall clarity. Review each suggestion to enhance the quality and professionalism of your writing.` }
      ];
      
      setMessages(newMessages);
    } catch (error) {
      console.error('Error checking grammar:', error);
      alert('Failed to check grammar. Please try again.');
    }
    
    setLoading(false);
  };

  const checkPlagiarism = async () => {
    const fullText = `${essay.introduction}\n\n${essay.bodyText}\n\n${essay.conclusion}`;
    
    if (!fullText.trim()) {
      alert('Please write some content first.');
      return;
    }

    setLoading(true);
    
    try {
      // Simulated plagiarism check - replace with actual API call
      const score = Math.floor(Math.random() * 15) + 1; // Random score between 1-15%
      setPlagiarismScore(score);
      setActiveTab('plagiarism');
      
      const newMessages = [
        { role: 'user', content: 'Check my essay for plagiarism' },
        { role: 'assistant', content: `Your plagiarism scan is complete! Your essay has a ${score}% similarity score, which is ${score < 10 ? 'excellent' : score < 20 ? 'good' : 'needs attention'}. ${score < 10 ? 'Your work appears to be original.' : score < 20 ? 'This is within acceptable limits for most academic institutions.' : 'You may want to review and add more original content or proper citations.'}` }
      ];
      
      setMessages(newMessages);
    } catch (error) {
      console.error('Error checking plagiarism:', error);
      alert('Failed to check plagiarism. Please try again.');
    }
    
    setLoading(false);
  };

  const tabs = [
    { id: 'outline', name: 'Outline', icon: FileText },
    { id: 'writing', name: 'Writing', icon: FileText },
    { id: 'grammar', name: 'Grammar', icon: CheckCircle },
    { id: 'plagiarism', name: 'Plagiarism', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-heading1">Essay Assistant</h1>
          <p className="text-caption mt-1">Create, edit, and improve your essays with AI assistance</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            variant="outline" 
            onClick={generateOutline}
            loading={loading}
            disabled={loading}
          >
            <Lightbulb size={16} className="mr-2" />
            Generate Outline
          </Button>
          <Button 
            variant="outline" 
            onClick={generateIntroduction}
            loading={loading}
            disabled={loading}
          >
            Generate Intro
          </Button>
          <Button 
            variant="outline" 
            onClick={generateConclusion}
            loading={loading}
            disabled={loading}
          >
            Generate Conclusion
          </Button>
        </div>
      </div>

      {/* Topic Input */}
      <Card className="p-6">
        <label className="block text-sm font-medium text-text mb-2">
          Essay Topic or Prompt
        </label>
        <TextArea
          value={essay.topic}
          onChange={(e) => setEssay(prev => ({ ...prev, topic: e.target.value }))}
          placeholder="Enter your essay topic or assignment prompt here..."
          rows={2}
          className="mb-4"
        />
        <div className="flex flex-wrap gap-2">
          <Button onClick={generateOutline} loading={loading} disabled={loading}>
            <Lightbulb size={16} className="mr-2" />
            Generate Outline
          </Button>
          <Button variant="secondary" onClick={checkGrammar} loading={loading} disabled={loading}>
            <CheckCircle size={16} className="mr-2" />
            Check Grammar
          </Button>
          <Button variant="secondary" onClick={checkPlagiarism} loading={loading} disabled={loading}>
            <Shield size={16} className="mr-2" />
            Check Plagiarism
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="border-b border-border">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap
                    ${activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-text hover:border-border'
                    }
                  `}
                >
                  <tab.icon size={16} />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <Card className="p-6">
            {activeTab === 'outline' && (
              <div className="space-y-4">
                <h2 className="text-heading2">Essay Outline</h2>
                <TextArea
                  value={essay.outline}
                  onChange={(e) => setEssay(prev => ({ ...prev, outline: e.target.value }))}
                  placeholder="Your essay outline will appear here. Click 'Generate Outline' to get AI assistance."
                  rows={15}
                  variant="resizable"
                />
              </div>
            )}

            {activeTab === 'writing' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={essay.title}
                    onChange={(e) => setEssay(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Essay title..."
                    className="w-full p-3 border border-border rounded-lg bg-surface text-text placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Introduction
                  </label>
                  <TextArea
                    value={essay.introduction}
                    onChange={(e) => setEssay(prev => ({ ...prev, introduction: e.target.value }))}
                    placeholder="Write your introduction here or use AI to generate one..."
                    rows={4}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Body
                  </label>
                  <TextArea
                    value={essay.bodyText}
                    onChange={(e) => setEssay(prev => ({ ...prev, bodyText: e.target.value }))}
                    placeholder="Write the main body of your essay here..."
                    rows={10}
                    variant="resizable"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Conclusion
                  </label>
                  <TextArea
                    value={essay.conclusion}
                    onChange={(e) => setEssay(prev => ({ ...prev, conclusion: e.target.value }))}
                    placeholder="Write your conclusion here or use AI to generate one..."
                    rows={4}
                  />
                </div>
              </div>
            )}

            {activeTab === 'grammar' && (
              <div className="space-y-4">
                <h2 className="text-heading2">Grammar & Style Suggestions</h2>
                {grammarSuggestions.length > 0 ? (
                  <div className="space-y-3">
                    {grammarSuggestions.map((suggestion, index) => (
                      <Card key={index} variant="simple" className="p-4 border-l-4 border-l-accent">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="text-sm font-medium text-text mb-1">
                              {suggestion.type}
                            </div>
                            <div className="text-sm text-muted-foreground mb-2">
                              Original: "{suggestion.text}"
                            </div>
                            <div className="text-sm text-accent">
                              Suggested: "{suggestion.suggestion}"
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            Apply
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No grammar suggestions yet. Click "Check Grammar" to analyze your essay.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'plagiarism' && (
              <div className="space-y-4">
                <h2 className="text-heading2">Plagiarism Check</h2>
                {plagiarismScore !== null ? (
                  <div className="space-y-4">
                    <Card variant="simple" className="p-6 text-center">
                      <div className={`text-4xl font-bold mb-2 ${
                        plagiarismScore < 10 ? 'text-green-500' : 
                        plagiarismScore < 20 ? 'text-yellow-500' : 'text-red-500'
                      }`}>
                        {plagiarismScore}%
                      </div>
                      <div className="text-lg font-medium mb-1">Similarity Score</div>
                      <div className={`text-sm ${
                        plagiarismScore < 10 ? 'text-green-600' : 
                        plagiarismScore < 20 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {plagiarismScore < 10 ? 'Excellent - Original content' : 
                         plagiarismScore < 20 ? 'Good - Within acceptable limits' : 
                         'Needs attention - Consider revising'}
                      </div>
                    </Card>
                    <div className="text-caption">
                      <p>This score represents the percentage of text that matches existing sources online. 
                      Most academic institutions accept scores below 20%.</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Shield size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No plagiarism check performed yet. Click "Check Plagiarism" to scan your essay.</p>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>

        {/* AI Assistant Panel */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-heading2 mb-4">AI Assistant</h3>
            {messages.length > 0 ? (
              <AIChatDisplay messages={messages} variant="simple" />
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Lightbulb size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-sm">Your AI assistant is ready to help! Use the buttons above to generate outlines, introductions, or check your writing.</p>
              </div>
            )}
          </Card>

          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={generateIntroduction}
                disabled={loading}
              >
                <Lightbulb size={16} className="mr-2" />
                Generate Introduction
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={generateConclusion}
                disabled={loading}
              >
                <Lightbulb size={16} className="mr-2" />
                Generate Conclusion
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={checkGrammar}
                disabled={loading}
              >
                <CheckCircle size={16} className="mr-2" />
                Grammar Check
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={checkPlagiarism}
                disabled={loading}
              >
                <Shield size={16} className="mr-2" />
                Plagiarism Check
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EssayEditor;