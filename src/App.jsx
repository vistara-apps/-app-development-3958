import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { EssayEditor } from './components/EssayEditor'
import { FeaturePanel } from './components/FeaturePanel'
import { EssayProvider } from './contexts/EssayContext'

function App() {
  const [activeFeature, setActiveFeature] = useState('outline')

  return (
    <EssayProvider>
      <AppShell>
        <div className="flex flex-col lg:flex-row h-full gap-6">
          <div className="flex-1 min-w-0">
            <EssayEditor />
          </div>
          <div className="w-full lg:w-96 flex-shrink-0">
            <FeaturePanel 
              activeFeature={activeFeature}
              onFeatureChange={setActiveFeature}
            />
          </div>
        </div>
      </AppShell>
    </EssayProvider>
  )
}

export default App