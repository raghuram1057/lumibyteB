export const mockResponses = [
  {
    description: 'Here is a comprehensive analysis of the top programming languages in 2024. The data shows market share, average salary, and job demand across different technologies.',
    tableData: {
      headers: ['Language', 'Market Share (%)', 'Avg Salary (USD)', 'Job Demand', 'Difficulty'],
      rows: [
        ['JavaScript', '65', '$110,000', 'Very High', 'Medium'],
        ['Python', '58', '$120,000', 'Very High', 'Easy'],
        ['Java', '45', '$115,000', 'High', 'Medium'],
        ['TypeScript', '38', '$125,000', 'High', 'Medium'],
        ['C#', '32', '$112,000', 'Medium', 'Medium']
      ]
    }
  },
  {
    description: 'Analysis of cloud computing platforms showing their market position, pricing models, and key features. This comparison helps in making informed decisions for infrastructure choices.',
    tableData: {
      headers: ['Platform', 'Market Share (%)', 'Starting Price', 'Free Tier', 'Key Strength'],
      rows: [
        ['AWS', '32', '$0.023/hour', 'Yes', 'Comprehensive Services'],
        ['Azure', '23', '$0.020/hour', 'Yes', 'Enterprise Integration'],
        ['Google Cloud', '10', '$0.025/hour', 'Yes', 'AI/ML Capabilities'],
        ['DigitalOcean', '2', '$5/month', 'Yes', 'Simplicity'],
        ['Heroku', '1', '$7/month', 'Limited', 'Ease of Use']
      ]
    }
  },
  {
    description: 'Overview of popular web frameworks and their performance metrics. This data reflects community adoption, performance benchmarks, and learning curve considerations.',
    tableData: {
      headers: ['Framework', 'Type', 'Performance Score', 'GitHub Stars (k)', 'Learning Curve'],
      rows: [
        ['React', 'Library', '85', '220', 'Medium'],
        ['Vue.js', 'Framework', '90', '207', 'Easy'],
        ['Angular', 'Framework', '82', '95', 'Hard'],
        ['Svelte', 'Compiler', '95', '76', 'Easy'],
        ['Next.js', 'Framework', '88', '120', 'Medium']
      ]
    }
  },
  {
    description: 'Database comparison showing different database technologies with their use cases and performance characteristics. Choose based on your specific requirements.',
    tableData: {
      headers: ['Database', 'Type', 'Best For', 'Scalability', 'ACID Compliant'],
      rows: [
        ['PostgreSQL', 'SQL', 'Complex Queries', 'Vertical', 'Yes'],
        ['MongoDB', 'NoSQL', 'Flexible Schema', 'Horizontal', 'Partial'],
        ['Redis', 'Key-Value', 'Caching', 'Horizontal', 'No'],
        ['MySQL', 'SQL', 'Web Applications', 'Vertical', 'Yes'],
        ['Cassandra', 'NoSQL', 'Big Data', 'Horizontal', 'No']
      ]
    }
  },
  {
    description: 'Mobile development platforms comparison highlighting cross-platform and native solutions. Each has its own advantages depending on your project requirements.',
    tableData: {
      headers: ['Platform', 'Language', 'Performance', 'Code Reuse', 'Development Speed'],
      rows: [
        ['React Native', 'JavaScript', 'Good', '90%', 'Fast'],
        ['Flutter', 'Dart', 'Excellent', '95%', 'Fast'],
        ['Swift (iOS)', 'Swift', 'Excellent', '0%', 'Medium'],
        ['Kotlin (Android)', 'Kotlin', 'Excellent', '0%', 'Medium'],
        ['Xamarin', 'C#', 'Good', '85%', 'Medium']
      ]
    }
  }
];

export const mockSessions = [
  {
    id: 'session_1',
    title: 'Programming Languages Overview',
    createdAt: '2024-01-15T10:30:00Z',
    messages: [
      {
        id: 'msg_1_user',
        role: 'user',
        content: 'What are the top programming languages in 2024?',
        timestamp: '2024-01-15T10:30:00Z'
      },
      {
        id: 'msg_1_assistant',
        role: 'assistant',
        content: 'Here is a comprehensive analysis of the top programming languages in 2024.',
        tableData: mockResponses[0].tableData,
        timestamp: '2024-01-15T10:30:05Z',
        feedback: 'like'
      }
    ]
  },
  {
    id: 'session_2',
    title: 'Cloud Platforms Comparison',
    createdAt: '2024-01-14T14:20:00Z',
    messages: [
      {
        id: 'msg_2_user',
        role: 'user',
        content: 'Compare major cloud computing platforms',
        timestamp: '2024-01-14T14:20:00Z'
      },
      {
        id: 'msg_2_assistant',
        role: 'assistant',
        content: 'Analysis of cloud computing platforms showing their market position.',
        tableData: mockResponses[1].tableData,
        timestamp: '2024-01-14T14:20:03Z',
        feedback: null
      }
    ]
  },
  {
    id: 'session_3',
    title: 'Web Frameworks Analysis',
    createdAt: '2024-01-13T09:15:00Z',
    messages: [
      {
        id: 'msg_3_user',
        role: 'user',
        content: 'What are the best web frameworks?',
        timestamp: '2024-01-13T09:15:00Z'
      },
      {
        id: 'msg_3_assistant',
        role: 'assistant',
        content: 'Overview of popular web frameworks and their performance metrics.',
        tableData: mockResponses[2].tableData,
        timestamp: '2024-01-13T09:15:04Z',
        feedback: 'dislike'
      }
    ]
  }
];

export function generateSessionTitle(question) {
  const words = question.split(' ').slice(0, 5).join(' ');
  return words.length > 40 ? words.substring(0, 40) + '...' : words;
}
