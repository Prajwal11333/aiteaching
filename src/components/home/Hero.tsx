import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MagnifyingGlassIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface HeroProps {
  onStartLesson: (topic: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartLesson }) => {
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsGenerating(false);
    onStartLesson(topic);
  };

  const popularTopics = [
    'Quantum Physics',
    'Machine Learning',
    'Climate Change',
    'Space Exploration',
    'Biotechnology',
    'Cryptocurrency'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-block mb-8"
          >
            <SparklesIcon className="w-16 h-16 text-purple-600 mx-auto" />
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Learn{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Anything
            </span>
            <br />
            with AI Power
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
            Experience personalized, multimodal learning with AI-generated explanations, 
            voice narration, and visual aids. Enter any topic and start your journey.
          </p>

          <Card className="max-w-2xl mx-auto p-8 mb-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="What would you like to learn today?"
                  className="w-full px-6 py-4 text-lg rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
                <MagnifyingGlassIcon className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
              </div>

              <Button
                type="submit"
                size="lg"
                loading={isGenerating}
                disabled={!topic.trim()}
                className="w-full"
              >
                {isGenerating ? 'Generating Lesson...' : 'Start Learning'}
              </Button>
            </form>

            <div className="mt-8">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Popular topics:</p>
              <div className="flex flex-wrap gap-2">
                {popularTopics.map((popularTopic) => (
                  <motion.button
                    key={popularTopic}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setTopic(popularTopic)}
                    className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    {popularTopic}
                  </motion.button>
                ))}
              </div>
            </div>
          </Card>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              {
                icon: '🧠',
                title: 'AI-Powered Content',
                description: 'Dynamic explanations tailored to your learning style'
              },
              {
                icon: '🎵',
                title: 'Voice Narration',
                description: 'Natural speech synthesis with synchronized highlighting'
              },
              {
                icon: '🎨',
                title: 'Visual Learning',
                description: 'AI-generated diagrams and illustrations'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <Card className="p-6 text-center hover:shadow-xl transition-shadow" hover>
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};