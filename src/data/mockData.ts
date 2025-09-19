import { User, Lesson, Analytics, Badge } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
  level: 12,
  xp: 2450,
  currentStreak: 7,
  badges: [
    {
      id: '1',
      name: 'Quick Learner',
      description: 'Completed 5 lessons in one day',
      icon: '⚡',
      unlockedAt: new Date('2024-01-15')
    },
    {
      id: '2',
      name: 'Science Explorer',
      description: 'Mastered 10 science topics',
      icon: '🔬',
      unlockedAt: new Date('2024-01-10')
    }
  ],
  completedTopics: ['quantum-physics', 'machine-learning', 'photosynthesis']
};

export const mockLessons: Record<string, Lesson> = {
  'quantum-physics': {
    id: '1',
    topic: 'Quantum Physics',
    content: {
      text: `Quantum physics is the branch of physics that studies the behavior of matter and energy at the smallest scales. At the quantum level, particles exhibit strange behaviors that seem to defy our everyday understanding of reality.

**Key Principles:**

1. **Wave-Particle Duality**: Particles can behave like waves, and waves can behave like particles
2. **Uncertainty Principle**: You cannot simultaneously know both the position and momentum of a particle with perfect accuracy
3. **Quantum Superposition**: Particles can exist in multiple states simultaneously until observed
4. **Quantum Entanglement**: Particles can become correlated in such a way that the quantum state of each particle cannot be described independently

**Real-World Applications:**
- Quantum computers leverage superposition for exponentially faster calculations
- MRI machines use quantum properties of atomic nuclei
- Lasers operate on quantum principles of stimulated emission
- GPS satellites require quantum corrections for accuracy`,
      audioUrl: '/audio/quantum-physics.mp3',
      imageUrl: 'https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    difficulty: 'advanced',
    duration: 15,
    progress: 100,
    completedAt: new Date('2024-01-15'),
    quiz: {
      id: '1',
      questions: [
        {
          id: '1',
          question: 'What does wave-particle duality mean?',
          options: [
            'Waves and particles are the same thing',
            'Matter can exhibit properties of both waves and particles',
            'Waves can only be particles',
            'Particles can only be waves'
          ],
          correctAnswer: 1,
          explanation: 'Wave-particle duality means that all matter and energy can exhibit properties of both waves and particles, depending on how they are observed.'
        },
        {
          id: '2',
          question: 'What is quantum superposition?',
          options: [
            'When particles stack on top of each other',
            'When particles exist in multiple states simultaneously',
            'When particles move very fast',
            'When particles are very small'
          ],
          correctAnswer: 1,
          explanation: 'Quantum superposition is the principle that particles can exist in multiple quantum states simultaneously until they are observed or measured.'
        }
      ],
      score: 85,
      completedAt: new Date('2024-01-15')
    }
  }
};

export const mockAnalytics: Analytics = {
  totalUsers: 15420,
  activeUsers: 3240,
  totalLessons: 892,
  popularTopics: [
    { topic: 'Machine Learning', count: 1250 },
    { topic: 'Quantum Physics', count: 980 },
    { topic: 'Climate Change', count: 875 },
    { topic: 'Space Exploration', count: 720 },
    { topic: 'Biotechnology', count: 650 }
  ],
  averageScore: 78.5,
  completionRate: 82.3
};

export const generateMockLesson = (topic: string): Lesson => {
  const lessons = {
    'machine-learning': {
      text: `Machine Learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed. Instead of following pre-programmed instructions, ML systems build mathematical models based on training data.

**Core Concepts:**

1. **Supervised Learning**: Learning from labeled examples (input-output pairs)
2. **Unsupervised Learning**: Finding patterns in data without labels
3. **Reinforcement Learning**: Learning through trial and error with rewards/penalties
4. **Deep Learning**: Using neural networks with multiple layers

**Common Algorithms:**
- Linear Regression for predicting continuous values
- Decision Trees for classification problems  
- Neural Networks for complex pattern recognition
- Support Vector Machines for classification and regression

**Applications:**
- Recommendation systems (Netflix, Spotify)
- Image recognition (medical diagnosis, autonomous vehicles)
- Natural language processing (chatbots, translation)
- Fraud detection in banking`,
      imageUrl: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    'photosynthesis': {
      text: `Photosynthesis is the process by which plants, algae, and some bacteria convert light energy into chemical energy stored in glucose. This process is fundamental to life on Earth, producing oxygen and serving as the foundation of most food chains.

**The Process:**

1. **Light Reactions**: Occur in the thylakoids
   - Chlorophyll absorbs light energy
   - Water molecules are split, releasing oxygen
   - Energy is captured in ATP and NADPH

2. **Calvin Cycle**: Occurs in the stroma
   - CO₂ is fixed into organic compounds
   - Uses ATP and NADPH from light reactions
   - Produces glucose and other sugars

**Chemical Equation:**
6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂

**Importance:**
- Produces oxygen for aerobic respiration
- Forms the base of food webs
- Removes CO₂ from atmosphere
- Enables life on Earth as we know it`,
      imageUrl: 'https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  };

  const content = lessons[topic.toLowerCase().replace(/\s+/g, '-') as keyof typeof lessons] || {
    text: `Welcome to your lesson on ${topic}! This is an AI-generated comprehensive guide covering the fundamental concepts, key principles, and practical applications.

**Introduction:**
${topic} is a fascinating subject that plays a crucial role in our understanding of the world. Through this interactive lesson, you'll explore the core concepts and discover how they apply to real-world scenarios.

**Key Learning Objectives:**
1. Understand the fundamental principles
2. Identify practical applications  
3. Connect concepts to everyday life
4. Develop critical thinking skills

**Let's Begin:**
We'll start with the basics and gradually build up to more complex ideas. Feel free to ask questions or request clarification on any topic as we progress through the material.`,
    imageUrl: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=800'
  };

  return {
    id: Date.now().toString(),
    topic,
    content: {
      text: content.text,
      imageUrl: content.imageUrl
    },
    difficulty: 'intermediate',
    duration: Math.floor(Math.random() * 20) + 10,
    progress: 0
  };
};