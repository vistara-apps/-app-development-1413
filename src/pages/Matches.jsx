import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import { Calendar, MapPin, Clock, Ticket } from 'lucide-react'
import { format } from 'date-fns'

export default function Matches() {
  const { state, dispatch } = useApp()
  const [filter, setFilter] = useState('all')
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [ticketQuantity, setTicketQuantity] = useState(1)

  const filteredMatches = state.matches.filter(match => {
    if (filter === 'all') return true
    return match.status === filter
  })

  const handleTicketPurchase = () => {
    // Mock ticket purchase
    dispatch({ 
      type: 'PURCHASE_TICKET', 
      payload: { 
        eventId: selectedEvent.eventId, 
        quantity: ticketQuantity 
      } 
    })
    setSelectedEvent(null)
    setTicketQuantity(1)
    alert(`Successfully purchased ${ticketQuantity} ticket(s) for ${selectedEvent.eventName}!`)
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Matches & Events</h1>
          <p className="text-textSecondary mt-1">Stay updated with all club activities</p>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant={filter === 'all' ? 'primary' : 'outline'}
            onClick={() => setFilter('all')}
            size="sm"
          >
            All
          </Button>
          <Button 
            variant={filter === 'Scheduled' ? 'primary' : 'outline'}
            onClick={() => setFilter('Scheduled')}
            size="sm"
          >
            Upcoming
          </Button>
          <Button 
            variant={filter === 'Finished' ? 'primary' : 'outline'}
            onClick={() => setFilter('Finished')}
            size="sm"
          >
            Results
          </Button>
        </div>
      </div>

      {/* Matches Section */}
      <div>
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Matches</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredMatches.map((match) => (
            <Card key={match.matchId} variant="event">
              <div className="flex items-center justify-between mb-3">
                <Badge status={match.status}>{match.status}</Badge>
                <div className="text-sm text-textSecondary">{match.league}</div>
              </div>
              
              <div className="text-center mb-4">
                <div className="font-semibold text-textPrimary text-lg mb-2">
                  {match.homeTeam} vs {match.awayTeam}
                </div>
                {match.status === 'Finished' && (
                  <div className="text-2xl font-bold text-primary">
                    {match.scoreHome} - {match.scoreAway}
                  </div>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center text-textSecondary">
                  <Clock className="h-4 w-4 mr-2" />
                  {format(match.matchDateTime, 'EEEE, MMM dd • HH:mm')}
                </div>
                <div className="flex items-center text-textSecondary">
                  <MapPin className="h-4 w-4 mr-2" />
                  {match.venue}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Events Section */}
      <div>
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Special Events</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {state.events.map((event) => (
            <Card key={event.eventId} variant="event">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-textPrimary text-lg">{event.eventName}</h3>
                {event.isTicketed && (
                  <div className="text-lg font-bold text-primary">${event.ticketPrice}</div>
                )}
              </div>
              
              <p className="text-textSecondary mb-4">{event.description}</p>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center text-textSecondary">
                  <Calendar className="h-4 w-4 mr-2" />
                  {format(event.eventDateTime, 'EEEE, MMMM dd, yyyy • HH:mm')}
                </div>
                <div className="flex items-center text-textSecondary">
                  <MapPin className="h-4 w-4 mr-2" />
                  {event.venue}
                </div>
              </div>

              {event.isTicketed && (
                <Button 
                  variant="primary" 
                  size="sm" 
                  className="w-full"
                  onClick={() => setSelectedEvent(event)}
                >
                  <Ticket className="h-4 w-4 mr-2" />
                  Buy Tickets
                </Button>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Ticket Purchase Modal */}
      <Modal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        title="Purchase Tickets"
      >
        {selectedEvent && (
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-textPrimary">{selectedEvent.eventName}</h4>
              <p className="text-sm text-textSecondary">
                {format(selectedEvent.eventDateTime, 'EEEE, MMMM dd, yyyy • HH:mm')}
              </p>
              <p className="text-sm text-textSecondary">{selectedEvent.venue}</p>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-textPrimary">Price per ticket:</span>
                <span className="font-semibold text-primary">${selectedEvent.ticketPrice}</span>
              </div>

              <Input
                label="Number of tickets"
                type="number"
                min="1"
                max="10"
                value={ticketQuantity}
                onChange={(e) => setTicketQuantity(parseInt(e.target.value))}
              />

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                <span className="font-semibold text-textPrimary">Total:</span>
                <span className="font-bold text-lg text-primary">
                  ${(selectedEvent.ticketPrice * ticketQuantity).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setSelectedEvent(null)} className="flex-1">
                Cancel
              </Button>
              <Button variant="primary" onClick={handleTicketPurchase} className="flex-1">
                Purchase
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}