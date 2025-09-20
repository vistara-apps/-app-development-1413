import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Badge from '../components/ui/Badge'
import { User, Edit, Save, X, Trophy, Calendar, MapPin } from 'lucide-react'

export default function Profile() {
  const { state, dispatch } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    fullName: 'Jan Novák',
    email: state.user?.email || 'jan.novak@email.com',
    preferredPosition: 'Attacker',
    skillLevel: 'Advanced',
    availability: 'Mon-Wed-Fri evenings',
    bio: 'Passionate nohejbal player with 5+ years of experience. Love the competitive spirit and team dynamics.',
    achievements: ['League Top Scorer 2023', 'Team Captain', 'Best Offensive Player 2022']
  })

  const handleInputChange = (e) => {
    setProfileData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSave = () => {
    // In a real app, this would update the user's profile
    dispatch({ 
      type: 'UPDATE_PLAYER', 
      payload: { 
        profileId: '1', 
        ...profileData 
      } 
    })
    setIsEditing(false)
    alert('Profile updated successfully!')
  }

  const handleCancel = () => {
    // Reset form to original data
    setProfileData({
      fullName: 'Jan Novák',
      email: state.user?.email || 'jan.novak@email.com',
      preferredPosition: 'Attacker',
      skillLevel: 'Advanced',
      availability: 'Mon-Wed-Fri evenings',
      bio: 'Passionate nohejbal player with 5+ years of experience. Love the competitive spirit and team dynamics.',
      achievements: ['League Top Scorer 2023', 'Team Captain', 'Best Offensive Player 2022']
    })
    setIsEditing(false)
  }

  // Mock player stats
  const playerStats = {
    matchesPlayed: 15,
    goals: 23,
    assists: 8,
    winRate: 73
  }

  const recentMatches = [
    { date: '2024-01-15', opponent: 'Ostrava Eagles', result: 'W', score: '3-1' },
    { date: '2024-01-08', opponent: 'Brno Stars', result: 'L', score: '1-2' },
    { date: '2024-01-01', opponent: 'Prague United', result: 'W', score: '2-0' }
  ]

  if (!state.isAuthenticated) {
    return (
      <div className="p-4 lg:p-6 max-w-2xl mx-auto">
        <Card className="text-center py-8">
          <User className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-textPrimary mb-2">Please Sign In</h2>
          <p className="text-textSecondary mb-4">You need to be logged in to view your profile</p>
          <Button variant="primary">Sign In</Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-4 lg:p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-textPrimary">My Profile</h1>
        {!isEditing ? (
          <Button variant="outline" onClick={() => setIsEditing(true)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center text-white font-bold text-2xl">
                {profileData.fullName.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-textPrimary">{profileData.fullName}</h2>
                <p className="text-textSecondary">{profileData.preferredPosition}</p>
                <Badge variant="default">{profileData.skillLevel}</Badge>
              </div>
            </div>

            <div className="space-y-4">
              {isEditing ? (
                <>
                  <Input
                    label="Full Name"
                    name="fullName"
                    value={profileData.fullName}
                    onChange={handleInputChange}
                  />
                  <Input
                    label="Email"
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleInputChange}
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-textPrimary">
                        Preferred Position
                      </label>
                      <select
                        name="preferredPosition"
                        value={profileData.preferredPosition}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        <option value="Attacker">Attacker</option>
                        <option value="Defender">Defender</option>
                        <option value="Midfielder">Midfielder</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-textPrimary">
                        Skill Level
                      </label>
                      <select
                        name="skillLevel"
                        value={profileData.skillLevel}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                  </div>
                  <Input
                    label="Availability"
                    name="availability"
                    value={profileData.availability}
                    onChange={handleInputChange}
                    placeholder="e.g., Mon-Wed-Fri evenings"
                  />
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-textPrimary">
                      Bio
                    </label>
                    <textarea
                      name="bio"
                      rows={3}
                      value={profileData.bio}
                      onChange={handleInputChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1">Email</label>
                    <p className="text-textPrimary">{profileData.email}</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-textSecondary mb-1">Position</label>
                      <p className="text-textPrimary">{profileData.preferredPosition}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-textSecondary mb-1">Skill Level</label>
                      <p className="text-textPrimary">{profileData.skillLevel}</p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1">Availability</label>
                    <p className="text-textPrimary flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-textSecondary" />
                      {profileData.availability}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1">Bio</label>
                    <p className="text-textPrimary">{profileData.bio}</p>
                  </div>
                </>
              )}
            </div>
          </Card>

          {/* Achievements */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
              <Trophy className="h-5 w-5 mr-2 text-accent" />
              Achievements
            </h3>
            <div className="space-y-2">
              {profileData.achievements.map((achievement, index) => (
                <div key={index} className="flex items-center text-textPrimary">
                  <Trophy className="h-4 w-4 text-accent mr-3" />
                  {achievement}
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Matches */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Recent Matches</h3>
            <div className="space-y-3">
              {recentMatches.map((match, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${match.result === 'W' ? 'bg-green-500' : 'bg-red-500'}`} />
                    <div>
                      <div className="font-medium text-textPrimary">vs {match.opponent}</div>
                      <div className="text-sm text-textSecondary">{match.date}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-textPrimary">{match.score}</div>
                    <div className={`text-sm ${match.result === 'W' ? 'text-green-600' : 'text-red-600'}`}>
                      {match.result === 'W' ? 'Win' : 'Loss'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Season Stats</h3>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{playerStats.matchesPlayed}</div>
                <div className="text-sm text-textSecondary">Matches Played</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{playerStats.goals}</div>
                <div className="text-sm text-textSecondary">Goals Scored</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{playerStats.assists}</div>
                <div className="text-sm text-textSecondary">Assists</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{playerStats.winRate}%</div>
                <div className="text-sm text-textSecondary">Win Rate</div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Team Info</h3>
            <div className="space-y-3">
              <div>
                <div className="text-sm text-textSecondary">Current Team</div>
                <div className="font-medium text-textPrimary">Opava Seniors A</div>
              </div>
              <div>
                <div className="text-sm text-textSecondary">Position</div>
                <div className="font-medium text-textPrimary">Team Captain</div>
              </div>
              <div>
                <div className="text-sm text-textSecondary">Next Match</div>
                <div className="font-medium text-textPrimary flex items-center">
                  <MapPin className="h-4 w-4 mr-1 text-textSecondary" />
                  Jan 25 vs Olomouc
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}