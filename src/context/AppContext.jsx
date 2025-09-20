import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  isAuthenticated: false,
  matches: [
    {
      matchId: '1',
      homeTeam: 'Opava Seniors A',
      awayTeam: 'Ostrava Eagles',
      matchDateTime: new Date('2024-01-15T15:00:00'),
      venue: 'Opava Sports Hall',
      scoreHome: 3,
      scoreAway: 1,
      status: 'Finished',
      league: 'Czech League Division 1'
    },
    {
      matchId: '2',
      homeTeam: 'Opava Youth U18',
      awayTeam: 'Brno Juniors',
      matchDateTime: new Date('2024-01-20T16:30:00'),
      venue: 'Opava Training Center',
      scoreHome: null,
      scoreAway: null,
      status: 'Scheduled',
      league: 'Youth Championship'
    },
    {
      matchId: '3',
      homeTeam: 'Olomouc Wolves',
      awayTeam: 'Opava Seniors A',
      matchDateTime: new Date('2024-01-25T18:00:00'),
      venue: 'Olomouc Arena',
      scoreHome: null,
      scoreAway: null,
      status: 'Scheduled',
      league: 'Czech League Division 1'
    }
  ],
  players: [
    {
      profileId: '1',
      fullName: 'Jan Novák',
      preferredPosition: 'Attacker',
      skillLevel: 'Advanced',
      teamName: 'Opava Seniors A',
      stats: { matches: 15, goals: 23, assists: 8 },
      achievements: ['League Top Scorer 2023', 'Team Captain'],
      availability: 'Mon-Wed-Fri evenings',
      photoUrl: '/api/placeholder/80/80',
      isRecruitable: false
    },
    {
      profileId: '2',
      fullName: 'Marie Svobodová',
      preferredPosition: 'Defender',
      skillLevel: 'Intermediate',
      teamName: 'Opava Women',
      stats: { matches: 12, goals: 5, assists: 15 },
      achievements: ['Best Defensive Player 2023'],
      availability: 'Tue-Thu-Sat mornings',
      photoUrl: '/api/placeholder/80/80',
      isRecruitable: true
    },
    {
      profileId: '3',
      fullName: 'Tomáš Dvořák',
      preferredPosition: 'Midfielder',
      skillLevel: 'Beginner',
      teamName: 'Opava Youth U18',
      stats: { matches: 8, goals: 3, assists: 4 },
      achievements: ['Most Improved Player 2023'],
      availability: 'Daily after school',
      photoUrl: '/api/placeholder/80/80',
      isRecruitable: true
    }
  ],
  events: [
    {
      eventId: '1',
      eventName: 'Annual Club Championship',
      eventDateTime: new Date('2024-02-15T10:00:00'),
      venue: 'Opava Sports Complex',
      description: 'The biggest tournament of the year featuring all club teams.',
      ticketPrice: 15.00,
      isTicketed: true
    },
    {
      eventId: '2',
      eventName: 'Youth Training Camp',
      eventDateTime: new Date('2024-02-20T09:00:00'),
      venue: 'Opava Training Center',
      description: 'Intensive 3-day training camp for young players.',
      ticketPrice: 0,
      isTicketed: false
    }
  ],
  sponsorPackages: [
    {
      packageId: '1',
      packageName: 'Bronze Package',
      description: 'Perfect for small local businesses',
      price: 50.00,
      benefits: ['Logo on team jerseys', 'Social media mentions', 'Event invitations']
    },
    {
      packageId: '2',
      packageName: 'Silver Package',
      description: 'Great visibility for growing companies',
      price: 150.00,
      benefits: ['Logo on team jerseys', 'Website banner', 'Social media campaigns', 'VIP event access']
    },
    {
      packageId: '3',
      packageName: 'Gold Package',
      description: 'Premium partnership opportunity',
      price: 300.00,
      benefits: ['Stadium naming rights', 'Premium logo placement', 'Exclusive events', 'Marketing collaboration']
    }
  ],
  posts: [
    {
      postId: '1',
      author: 'Jan Novák',
      content: 'Great training session today! Ready for the upcoming match against Ostrava Eagles 💪',
      imageUrl: '/api/placeholder/400/200',
      timestamp: new Date('2024-01-10T18:30:00'),
      likes: 12,
      comments: 3
    },
    {
      postId: '2',
      author: 'Marie Svobodová',
      content: 'Excited to announce our new youth recruitment program! If you know any talented young players, send them our way.',
      imageUrl: null,
      timestamp: new Date('2024-01-09T14:15:00'),
      likes: 8,
      comments: 5
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true
      }
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false
      }
    case 'ADD_POST':
      return {
        ...state,
        posts: [action.payload, ...state.posts]
      }
    case 'LIKE_POST':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.postId === action.payload
            ? { ...post, likes: post.likes + 1 }
            : post
        )
      }
    case 'UPDATE_PLAYER':
      return {
        ...state,
        players: state.players.map(player =>
          player.profileId === action.payload.profileId
            ? { ...player, ...action.payload }
            : player
        )
      }
    case 'PURCHASE_TICKET':
      return {
        ...state,
        // In a real app, this would update user's tickets
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}