import React, { useState } from 'react';
import { Menu, X, FileText, Settings, HelpCircle } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';

const AppShell = ({ children, variant = 'default' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: 'Essays', icon: FileText, current: true },
    { name: 'Settings', icon: Settings, current: false },
    { name: 'Help', icon: HelpCircle, current: false },
  ];

  const Sidebar = () => (
    <div className={`
      ${variant === 'sidebar' ? 'block' : 'hidden lg:block'}
      w-64 bg-surface border-r border-border h-full flex flex-col
    `}>
      <div className="p-6 border-b border-border">
        <h1 className="text-heading2 text-primary font-bold">ScribelyAI</h1>
        <p className="text-caption mt-1">Your AI writing companion</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => (
          <button
            key={item.name}
            className={`
              w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors
              ${item.current 
                ? 'bg-primary/10 text-primary' 
                : 'text-text hover:bg-bg'
              }
            `}
          >
            <item.icon size={20} />
            {item.name}
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-border">
        <Card variant="simple" className="p-4 bg-accent/5">
          <div className="text-caption font-medium">Free Plan</div>
          <div className="text-sm mt-1">5/10 essays this month</div>
          <Button variant="outline" size="sm" className="w-full mt-2">
            Upgrade
          </Button>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="h-screen bg-bg flex overflow-hidden">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Mobile sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 lg:hidden
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar />
      </div>
      
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <div className="lg:hidden bg-surface border-b border-border p-4 flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={16} />
          </Button>
          <h1 className="text-heading2 text-primary font-bold">ScribelyAI</h1>
          <div className="w-8" />
        </div>
        
        {/* Content area */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppShell;