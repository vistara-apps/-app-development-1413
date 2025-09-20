import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Search, Star, Trophy, Calendar } from 'lucide-react'

export default function Players() {
  const { state } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [skillFilter, setSkillFilter] = useState('all')
  const [positionFilter, setPositionFilter] = useState('all')

  const filteredPlayers = state.players.filter(player => {
    const matchesSearch = player.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         player.teamName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSkill = skillFilter === 'all' || player.skillLevel === skillFilter
    const matchesPosition = positionFilter === 'all' || player.preferredPosition === positionFilter
    
    return matchesSearch && matchesSkill && matchesPosition
  })

  const skillLevels = ['all', 'Beginner', 'Intermediate', 'Advanced']
  const positions = ['all', 'Attacker', 'Defender', 'Midfielder']

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-textPrimary mb-2">Players & Teams</h1>
        <p className="text-textSecondary">Discover talent and showcase your skills</p>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              variant="search"
              placeholder="Search players or teams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          >
            {skillLevels.map(level => (
              <option key={level} value={level}>
                {level === 'all' ? 'All Skill Levels' : level}
              </option>
            ))}
          </select>
          
          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          >
            {positions.map(position => (
              <option key={position} value={position}>
                {position === 'all' ? 'All Positions' : position}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Players Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPlayers.map((player) => (
          <Card key={player.profileId} variant="profile">
            <div className="text-center mb-4">
              <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                {player.fullName.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="font-semibold text-lg text-textPrimary">{player.fullName}</h3>
              <p className="text-textSecondary">{player.preferredPosition}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-textSecondary">Team:</span>
                <span className="text-sm font-medium text-textPrimary">{player.teamName}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-textSecondary">Skill Level:</span>
                <Badge variant="default">{player.skillLevel}</Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-textSecondary">Availability:</span>
                <span className="text-xs text-textSecondary">{player.availability}</span>
              </div>

              {player.isRecruitable && (
                <div className="flex items-center justify-center">
                  <Badge variant="default" className="bg-green-100 text-green-800">
                    Available for Recruitment
                  </Badge>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-lg font-bold text-textPrimary">{player.stats.matches}</div>
                  <div className="text-xs text-textSecondary">Matches</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-textPrimary">{player.stats.goals}</div>
                  <div className="text-xs text-textSecondary">Goals</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-textPrimary">{player.stats.assists}</div>
                  <div className="text-xs text-textSecondary">Assists</div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            {player.achievements.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center mb-2">
                  <Trophy className="h-4 w-4 text-accent mr-1" />
                  <span className="text-sm font-medium text-textPrimary">Achievements</span>
                </div>
                <div className="space-y-1">
                  {player.achievements.map((achievement, index) => (
                    <div key={index} className="text-xs text-textSecondary flex items-center">
                      <Star className="h-3 w-3 text-accent mr-1" />
                      {achievement}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button variant="outline" size="sm" className="w-full">
                View Full Profile
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredPlayers.length === 0 && (
        <Card className="text-center py-8">
          <div className="text-textSecondary mb-4">No players found matching your criteria</div>
          <Button variant="outline" onClick={() => {
            setSearchTerm('')
            setSkillFilter('all')
            setPositionFilter('all')
          }}>
            Clear Filters
          </Button>
        </Card>
      )}

      {/* Youth Recruitment Section */}
      <Card className="bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="text-center py-6">
          <h2 className="text-2xl font-bold mb-2">Join Our Youth Program</h2>
          <p className="mb-4 opacity-90">
            Are you a young talent looking to develop your nohejbal skills? 
            Join our comprehensive youth development program.
          </p>
          <div className="space-y-2 text-sm mb-6">
            <div className="flex items-center justify-center">
              <Calendar className="h-4 w-4 mr-2" />
              Training sessions: Mon, Wed, Fri 4:00-6:00 PM
            </div>
            <div>Ages 8-18 welcome • All skill levels accepted</div>
          </div>
          <Button variant="outline" className="bg-white text-primary hover:bg-gray-50">
            Register Interest
          </Button>
        </div>
      </Card>
    </div>
  )
}