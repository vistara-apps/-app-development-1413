import React from 'react'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { Calendar, Users, Trophy, TrendingUp, MapPin, Clock } from 'lucide-react'
import { format } from 'date-fns'

export default function Dashboard() {
  const { state } = useApp()

  const upcomingMatches = state.matches
    .filter(match => match.status === 'Scheduled')
    .slice(0, 3)

  const recentResults = state.matches
    .filter(match => match.status === 'Finished')
    .slice(0, 2)

  const upcomingEvents = state.events.slice(0, 2)
  const featuredPlayers = state.players.slice(0, 3)

  const stats = {
    totalPlayers: state.players.length,
    activeTeams: 4,
    upcomingMatches: upcomingMatches.length,
    monthlyEvents: 2
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-2">Welcome to Nohejbal Hub</h1>
        <p className="text-textSecondary">Stay updated with the latest from Nohejbalový Klub Opava</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="text-center">
          <Users className="h-8 w-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{stats.totalPlayers}</div>
          <div className="text-sm text-textSecondary">Active Players</div>
        </Card>
        <Card className="text-center">
          <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{stats.activeTeams}</div>
          <div className="text-sm text-textSecondary">Teams</div>
        </Card>
        <Card className="text-center">
          <Calendar className="h-8 w-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{stats.upcomingMatches}</div>
          <div className="text-sm text-textSecondary">Upcoming</div>
        </Card>
        <Card className="text-center">
          <TrendingUp className="h-8 w-8 text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{stats.monthlyEvents}</div>
          <div className="text-sm text-textSecondary">Events</div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Matches */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-textPrimary">Upcoming Matches</h2>
            <Link to="/matches">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {upcomingMatches.map((match) => (
              <div key={match.matchId} className="border-l-4 border-primary pl-4 py-2">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-medium text-textPrimary">
                    {match.homeTeam} vs {match.awayTeam}
                  </div>
                  <Badge status={match.status}>{match.status}</Badge>
                </div>
                <div className="flex items-center text-sm text-textSecondary space-x-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {format(match.matchDateTime, 'MMM dd, HH:mm')}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {match.venue}
                  </div>
                </div>
                <div className="text-xs text-textSecondary mt-1">{match.league}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Results */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-textPrimary">Recent Results</h2>
            <Link to="/matches">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {recentResults.map((match) => (
              <div key={match.matchId} className="border-l-4 border-accent pl-4 py-2">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-medium text-textPrimary">
                    {match.homeTeam} vs {match.awayTeam}
                  </div>
                  <div className="text-lg font-bold text-textPrimary">
                    {match.scoreHome} - {match.scoreAway}
                  </div>
                </div>
                <div className="flex items-center text-sm text-textSecondary space-x-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {format(match.matchDateTime, 'MMM dd')}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {match.venue}
                  </div>
                </div>
                <div className="text-xs text-textSecondary mt-1">{match.league}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-textPrimary">Upcoming Events</h2>
            <Link to="/matches">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.eventId} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-medium text-textPrimary mb-2">{event.eventName}</h3>
                <p className="text-sm text-textSecondary mb-3">{event.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-textSecondary">
                    <Calendar className="h-4 w-4 mr-1" />
                    {format(event.eventDateTime, 'MMM dd, HH:mm')}
                  </div>
                  {event.isTicketed && (
                    <div className="font-medium text-primary">${event.ticketPrice}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Featured Players */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-textPrimary">Featured Players</h2>
            <Link to="/players">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {featuredPlayers.map((player) => (
              <div key={player.profileId} className="flex items-center space-x-3">
                <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                  {player.fullName.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-textPrimary">{player.fullName}</div>
                  <div className="text-sm text-textSecondary">{player.preferredPosition} • {player.teamName}</div>
                  <div className="text-xs text-textSecondary">{player.stats.matches} matches, {player.stats.goals} goals</div>
                </div>
                <Badge variant="default">{player.skillLevel}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="text-center py-8">
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Quick Actions</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/membership">
            <Button variant="primary">Join Club</Button>
          </Link>
          <Link to="/community">
            <Button variant="outline">Join Community</Button>
          </Link>
          <Link to="/sponsorship">
            <Button variant="accent">Become Sponsor</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}