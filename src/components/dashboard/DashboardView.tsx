import React from 'react';
import { motion } from 'framer-motion';
import {
  UserGroupIcon,
  BookOpenIcon,
  ChartBarIcon,
  TrophyIcon,
  ClockIcon,
  FireIcon
} from '@heroicons/react/24/outline';
import { Card } from '../ui/Card';
import { mockUser, mockAnalytics } from '../../data/mockData';
import { format } from 'date-fns';

interface DashboardViewProps {
  onViewChange: (view: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onViewChange }) => {
  const stats = [
    {
      name: 'Total Users',
      value: mockAnalytics.totalUsers.toLocaleString(),
      icon: UserGroupIcon,
      change: '+12%',
      changeType: 'positive' as const
    },
    {
      name: 'Active Learners',
      value: mockAnalytics.activeUsers.toLocaleString(),
      icon: BookOpenIcon,
      change: '+8%',
      changeType: 'positive' as const
    },
    {
      name: 'Lessons Generated',
      value: mockAnalytics.totalLessons.toLocaleString(),
      icon: ChartBarIcon,
      change: '+23%',
      changeType: 'positive' as const
    },
    {
      name: 'Avg. Score',
      value: `${mockAnalytics.averageScore}%`,
      icon: TrophyIcon,
      change: '+5%',
      changeType: 'positive' as const
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300">Monitor learning progress and platform analytics</p>
        </div>

        {/* User Overview */}
        <Card className="p-6 mb-8" gradient>
          <div className="flex items-center space-x-6">
            <img
              src={mockUser.avatar}
              alt={mockUser.name}
              className="w-20 h-20 rounded-full"
            />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{mockUser.name}</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">Level {mockUser.level} Learner</p>
              
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <TrophyIcon className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {mockUser.xp.toLocaleString()} XP
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <FireIcon className="w-5 h-5 text-orange-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {mockUser.currentStreak} day streak
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpenIcon className="w-5 h-5 text-blue-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {mockUser.completedTopics.length} topics completed
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="flex space-x-2 mb-4">
                {mockUser.badges.slice(0, 3).map((badge) => (
                  <div
                    key={badge.id}
                    className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold"
                    title={badge.name}
                  >
                    {badge.icon}
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                +{mockUser.badges.length - 3} more badges
              </p>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6" hover>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <stat.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
                      {stat.name}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Popular Topics */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Popular Topics
            </h3>
            <div className="space-y-4">
              {mockAnalytics.popularTopics.map((topic, index) => (
                <div key={topic.topic} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {topic.topic}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {topic.count} learners
                    </span>
                    <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${(topic.count / mockAnalytics.popularTopics[0].count) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                {
                  action: 'Completed lesson on Quantum Physics',
                  time: '2 hours ago',
                  icon: BookOpenIcon,
                  color: 'text-blue-600'
                },
                {
                  action: 'Earned "Science Explorer" badge',
                  time: '1 day ago',
                  icon: TrophyIcon,
                  color: 'text-yellow-600'
                },
                {
                  action: 'Started Machine Learning course',
                  time: '2 days ago',
                  icon: ClockIcon,
                  color: 'text-green-600'
                },
                {
                  action: 'Achieved 7-day learning streak',
                  time: '3 days ago',
                  icon: FireIcon,
                  color: 'text-orange-600'
                }
              ].map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <activity.icon className={`w-5 h-5 ${activity.color} flex-shrink-0 mt-0.5`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {activity.action}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};