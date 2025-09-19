import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from './components/Navigation';
import { Hero } from './components/home/Hero';
import { LessonView } from './components/lesson/LessonView';
import { DashboardView } from './components/dashboard/DashboardView';
import { Lesson } from './types';
import { generateMockLesson, mockLessons } from './data/mockData';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);

  const handleStartLesson = (topic: string) => {
    // Check if we have a pre-made lesson for this topic
    const topicKey = topic.toLowerCase().replace(/\s+/g, '-');
    const lesson = mockLessons[topicKey] || generateMockLesson(topic);
    
    setCurrentLesson(lesson);
    setCurrentView('lesson');
  };

  const handleLessonComplete = () => {
    setCurrentView('dashboard');
    setCurrentLesson(null);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setCurrentLesson(null);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Hero onStartLesson={handleStartLesson} />;
      case 'lesson':
        return currentLesson ? (
          <LessonView
            lesson={currentLesson}
            onBack={handleBackToHome}
            onComplete={handleLessonComplete}
          />
        ) : null;
      case 'dashboard':
        return <DashboardView onViewChange={setCurrentView} />;
      case 'lessons':
        return <Hero onStartLesson={handleStartLesson} />;
      default:
        return <Hero onStartLesson={handleStartLesson} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;