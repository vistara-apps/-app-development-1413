import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import { 
  CheckCircle, 
  CreditCard, 
  Calendar, 
  Users, 
  Trophy,
  Star,
  Gift
} from 'lucide-react'

export default function Membership() {
  const { state } = useApp()
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: '',
    email: ''
  })

  const membershipPlans = [
    {
      id: 'basic',
      name: 'Basic Member',
      price: { monthly: 0, yearly: 0 },
      features: [
        'Access to community feed',
        'View match schedules',
        'Basic player profiles',
        'Event notifications'
      ],
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium Member',
      price: { monthly: 5, yearly: 50 },
      features: [
        'All Basic features',
        'Advanced player statistics',
        'Priority event booking',
        'Exclusive training content',
        'Member-only events',
        'Mobile app access'
      ],
      popular: true
    },
    {
      id: 'coach',
      name: 'Coach Access',
      price: { monthly: 15, yearly: 150 },
      features: [
        'All Premium features',
        'Team management tools',
        'Player performance analytics',
        'Training session planning',
        'Direct player communication',
        'Match strategy tools'
      ],
      popular: false
    }
  ]

  const handleSubscribe = () => {
    // Mock payment processing
    alert(`Successfully subscribed to ${selectedPlan.name}! Welcome to the club.`)
    setSelectedPlan(null)
    setPaymentForm({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      name: '',
      email: ''
    })
  }

  const handleInputChange = (e) => {
    setPaymentForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-2">Membership Plans</h1>
        <p className="text-textSecondary max-w-2xl mx-auto">
          Join Nohejbalový Klub Opava and unlock exclusive features, training content, and community access.
        </p>
      </div>

      {/* Current Membership Status */}
      {state.isAuthenticated && (
        <Card className="bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-textPrimary">Current Membership</h3>
                <p className="text-sm text-textSecondary">Premium Member • Active until Jan 2025</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Manage
            </Button>
          </div>
        </Card>
      )}

      {/* Billing Period Toggle */}
      <div className="flex justify-center mb-6">
        <div className="bg-gray-100 p-1 rounded-lg flex">
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              billingPeriod === 'monthly'
                ? 'bg-white text-textPrimary shadow-sm'
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              billingPeriod === 'yearly'
                ? 'bg-white text-textPrimary shadow-sm'
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            Yearly
            <span className="ml-1 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
              Save 17%
            </span>
          </button>
        </div>
      </div>

      {/* Membership Plans */}
      <div className="grid gap-6 md:grid-cols-3">
        {membershipPlans.map((plan) => (
          <Card 
            key={plan.id}
            className={`relative ${plan.popular ? 'ring-2 ring-primary border-primary' : ''}`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  <Star className="h-3 w-3 mr-1" />
                  Most Popular
                </div>
              </div>
            )}
            
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-textPrimary mb-2">{plan.name}</h3>
              <div className="text-3xl font-bold text-primary">
                ${plan.price[billingPeriod]}
                <span className="text-base font-normal text-textSecondary">
                  /{billingPeriod === 'monthly' ? 'month' : 'year'}
                </span>
              </div>
              {billingPeriod === 'yearly' && plan.price.yearly > 0 && (
                <div className="text-sm text-green-600 mt-1">
                  Save ${(plan.price.monthly * 12) - plan.price.yearly}/year
                </div>
              )}
            </div>

            <div className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-sm text-textPrimary">{feature}</span>
                </div>
              ))}
            </div>

            <Button 
              variant={plan.popular ? 'primary' : 'outline'} 
              className="w-full"
              onClick={() => setSelectedPlan(plan)}
            >
              {plan.price[billingPeriod] === 0 ? 'Get Started' : 'Subscribe'}
            </Button>
          </Card>
        ))}
      </div>

      {/* Membership Benefits */}
      <Card className="bg-gray-50">
        <h2 className="text-2xl font-semibold text-textPrimary mb-6 text-center">Why Become a Member?</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="text-center">
            <Users className="h-12 w-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Community Access</h3>
            <p className="text-sm text-textSecondary">Connect with players, coaches, and fans</p>
          </div>
          <div className="text-center">
            <Trophy className="h-12 w-12 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Exclusive Events</h3>
            <p className="text-sm text-textSecondary">Member-only tournaments and training sessions</p>
          </div>
          <div className="text-center">
            <Calendar className="h-12 w-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Priority Booking</h3>
            <p className="text-sm text-textSecondary">First access to popular events and training</p>
          </div>
          <div className="text-center">
            <Gift className="h-12 w-12 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Member Perks</h3>
            <p className="text-sm text-textSecondary">Discounts on gear, events, and services</p>
          </div>
        </div>
      </Card>

      {/* Payment Modal */}
      <Modal
        isOpen={!!selectedPlan}
        onClose={() => setSelectedPlan(null)}
        title="Complete Your Subscription"
        className="max-w-lg"
      >
        {selectedPlan && (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-textPrimary">{selectedPlan.name}</h4>
              <div className="text-xl font-bold text-primary">
                ${selectedPlan.price[billingPeriod]}/{billingPeriod === 'monthly' ? 'month' : 'year'}
              </div>
            </div>

            {selectedPlan.price[billingPeriod] > 0 ? (
              <>
                <div className="grid gap-4">
                  <Input
                    label="Full Name"
                    name="name"
                    value={paymentForm.name}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    name="email"
                    value={paymentForm.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="border-t pt-4">
                  <h5 className="font-medium text-textPrimary mb-3 flex items-center">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Payment Information
                  </h5>
                  <div className="space-y-3">
                    <Input
                      label="Card Number"
                      name="cardNumber"
                      value={paymentForm.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      required
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        label="Expiry Date"
                        name="expiryDate"
                        value={paymentForm.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        required
                      />
                      <Input
                        label="CVV"
                        name="cvv"
                        value={paymentForm.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        required
                      />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-4">
                <p className="text-textSecondary">
                  No payment required for the Basic membership. 
                  You'll get immediate access to all basic features.
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setSelectedPlan(null)} className="flex-1">
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSubscribe} className="flex-1">
                {selectedPlan.price[billingPeriod] === 0 ? 'Join Now' : 'Subscribe'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}