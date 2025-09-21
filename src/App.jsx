import React from 'react';
import AppShell from './components/AppShell';
import EssayEditor from './components/EssayEditor';

function App() {
  return (
    <AppShell variant="sidebar">
      <EssayEditor />
    </AppShell>
  );
}

export default App;