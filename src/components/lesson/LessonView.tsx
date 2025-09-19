import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PlayIcon,
  PauseIcon,
  SpeakerWaveIcon,
  PhotoIcon,
  ChatBubbleLeftRightIcon,
  ArrowLeftIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Lesson } from '../../types';
import { QuizView } from './QuizView';

interface LessonViewProps {
  lesson: Lesson;
  onBack: () => void;
  onComplete: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({ lesson, onBack, onComplete }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [progress, setProgress] = useState(lesson.progress || 0);
  const [showVoiceChat, setShowVoiceChat] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => Math.min(prev + 1, 100));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleCompleteLesson = () => {
    if (lesson.quiz) {
      setShowQuiz(true);
    } else {
      onComplete();
    }
  };

  if (showQuiz && lesson.quiz) {
    return (
      <QuizView
        quiz={lesson.quiz}
        onComplete={(score) => {
          console.log('Quiz completed with score:', score);
          onComplete();
        }}
        onBack={() => setShowQuiz(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {lesson.topic}
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {lesson.difficulty} • {lesson.duration} min
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {Math.round(progress)}% Complete
                </p>
                <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-600 to-purple-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Media Controls */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Audio Narration
                </h2>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    onClick={() => setShowVoiceChat(!showVoiceChat)}
                  >
                    <ChatBubbleLeftRightIcon className="w-5 h-5" />
                  </Button>
                  <Button variant="secondary" onClick={handlePlayPause}>
                    {isPlaying ? (
                      <PauseIcon className="w-5 h-5 mr-2" />
                    ) : (
                      <PlayIcon className="w-5 h-5 mr-2" />
                    )}
                    {isPlaying ? 'Pause' : 'Play'}
                  </Button>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <SpeakerWaveIcon className="w-6 h-6 text-blue-600" />
                <div className="flex-1">
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-blue-600"
                      animate={{ width: isPlaying ? ['0%', '100%'] : '0%' }}
                      transition={{ duration: lesson.duration * 60, ease: 'linear', repeat: isPlaying ? Infinity : 0 }}
                    />
                  </div>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {lesson.duration}:00
                </span>
              </div>

              <AnimatePresence>
                {showVoiceChat && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      Ask a question about this topic:
                    </p>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="e.g., Can you explain quantum entanglement?"
                        className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      />
                      <Button size="sm">Ask</Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>

            {/* Lesson Content */}
            <Card className="p-6">
              <div className="prose prose-lg max-w-none dark:prose-invert">
                <div
                  className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed"
                  style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                >
                  {lesson.content.text.split('**').map((part, index) => {
                    if (index % 2 === 1) {
                      return (
                        <strong key={index} className="font-semibold text-gray-900 dark:text-white">
                          {part}
                        </strong>
                      );
                    }
                    return <span key={index}>{part}</span>;
                  })}
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-between">
              <Button variant="secondary">
                Save for Later
              </Button>
              
              {progress >= 100 ? (
                <Button onClick={handleCompleteLesson}>
                  <CheckCircleIcon className="w-5 h-5 mr-2" />
                  {lesson.quiz ? 'Take Quiz' : 'Mark Complete'}
                </Button>
              ) : (
                <Button onClick={() => setProgress(100)}>
                  Skip to End
                </Button>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Visual Aid */}
            {lesson.content.imageUrl && (
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  <PhotoIcon className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Visual Aid</h3>
                </div>
                <img
                  src={lesson.content.imageUrl}
                  alt={`Visual representation of ${lesson.topic}`}
                  className="w-full rounded-lg"
                />
              </Card>
            )}

            {/* Quick Facts */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Facts</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Difficulty</span>
                  <span className="font-medium capitalize text-gray-900 dark:text-white">
                    {lesson.difficulty}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Duration</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {lesson.duration} min
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Type</span>
                  <span className="font-medium text-gray-900 dark:text-white">Interactive</span>
                </div>
              </div>
            </Card>

            {/* Related Topics */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Related Topics</h3>
              <div className="space-y-2">
                {[
                  'Advanced Quantum Mechanics',
                  'String Theory Basics',
                  'Quantum Computing'
                ].map((topic) => (
                  <button
                    key={topic}
                    className="block w-full text-left p-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};