import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Eye, 
  CheckCircle, 
  Star,
  BarChart3,
  Target
} from 'lucide-react'

export default function Sponsorship() {
  const { state } = useApp()
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [inquiryForm, setInquiryForm] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleInquiry = () => {
    // Mock form submission
    alert(`Thank you for your interest in the ${selectedPackage.packageName}! We'll contact you within 24 hours.`)
    setSelectedPackage(null)
    setInquiryForm({
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      message: ''
    })
  }

  const handleInputChange = (e) => {
    setInquiryForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  // Mock ROI data
  const roiData = {
    totalReach: 15420,
    engagementRate: 8.5,
    brandMentions: 342,
    websiteClicks: 856
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-2">Sponsorship Opportunities</h1>
        <p className="text-textSecondary max-w-2xl mx-auto">
          Partner with Nohejbalový Klub Opava and reach our passionate community of players and fans. 
          Choose from flexible sponsorship packages that deliver measurable results.
        </p>
      </div>

      {/* ROI Dashboard for existing sponsors */}
      {state.isAuthenticated && state.user?.role === 'Sponsor' && (
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-textPrimary">Your Sponsorship Dashboard</h2>
            <Badge variant="default" className="bg-green-100 text-green-800">Active Sponsor</Badge>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Eye className="h-5 w-5 text-primary mr-1" />
                <span className="text-2xl font-bold text-textPrimary">{roiData.totalReach.toLocaleString()}</span>
              </div>
              <div className="text-sm text-textSecondary">Total Reach</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="h-5 w-5 text-accent mr-1" />
                <span className="text-2xl font-bold text-textPrimary">{roiData.engagementRate}%</span>
              </div>
              <div className="text-sm text-textSecondary">Engagement Rate</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Target className="h-5 w-5 text-primary mr-1" />
                <span className="text-2xl font-bold text-textPrimary">{roiData.brandMentions}</span>
              </div>
              <div className="text-sm text-textSecondary">Brand Mentions</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <BarChart3 className="h-5 w-5 text-accent mr-1" />
                <span className="text-2xl font-bold text-textPrimary">{roiData.websiteClicks}</span>
              </div>
              <div className="text-sm text-textSecondary">Website Clicks</div>
            </div>
          </div>
        </Card>
      )}

      {/* Sponsorship Packages */}
      <div>
        <h2 className="text-2xl font-semibold text-textPrimary mb-6 text-center">Choose Your Package</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {state.sponsorPackages.map((pkg, index) => (
            <Card 
              key={pkg.packageId} 
              className={`relative ${index === 1 ? 'ring-2 ring-primary border-primary' : ''}`}
            >
              {index === 1 && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <Star className="h-3 w-3 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-textPrimary mb-2">{pkg.packageName}</h3>
                <p className="text-textSecondary mb-4">{pkg.description}</p>
                <div className="text-3xl font-bold text-primary">
                  ${pkg.price}
                  <span className="text-base font-normal text-textSecondary">/month</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {pkg.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-sm text-textPrimary">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={index === 1 ? 'primary' : 'outline'} 
                className="w-full"
                onClick={() => setSelectedPackage(pkg)}
              >
                Get Started
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Why Sponsor Us */}
      <Card className="bg-gray-50">
        <h2 className="text-2xl font-semibold text-textPrimary mb-6 text-center">Why Sponsor Nohejbalový Klub Opava?</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="text-center">
            <Users className="h-12 w-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Active Community</h3>
            <p className="text-sm text-textSecondary">Over 200+ active members and 1000+ social media followers</p>
          </div>
          <div className="text-center">
            <Target className="h-12 w-12 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Local Reach</h3>
            <p className="text-sm text-textSecondary">Strong presence in Opava and surrounding regions</p>
          </div>
          <div className="text-center">
            <TrendingUp className="h-12 w-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Growing Sport</h3>
            <p className="text-sm text-textSecondary">Nohejbal is experiencing rapid growth across Czech Republic</p>
          </div>
          <div className="text-center">
            <BarChart3 className="h-12 w-12 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Measurable ROI</h3>
            <p className="text-sm text-textSecondary">Track your investment with detailed analytics and reporting</p>
          </div>
        </div>
      </Card>

      {/* Sponsorship Inquiry Modal */}
      <Modal
        isOpen={!!selectedPackage}
        onClose={() => setSelectedPackage(null)}
        title="Sponsorship Inquiry"
        className="max-w-2xl"
      >
        {selectedPackage && (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-textPrimary">{selectedPackage.packageName}</h4>
              <p className="text-sm text-textSecondary mb-2">{selectedPackage.description}</p>
              <div className="text-xl font-bold text-primary">${selectedPackage.price}/month</div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Company Name"
                name="companyName"
                value={inquiryForm.companyName}
                onChange={handleInputChange}
                required
              />
              <Input
                label="Contact Person"
                name="contactName"
                value={inquiryForm.contactName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Email"
                type="email"
                name="email"
                value={inquiryForm.email}
                onChange={handleInputChange}
                required
              />
              <Input
                label="Phone"
                name="phone"
                value={inquiryForm.phone}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1">
                Message (Optional)
              </label>
              <textarea
                name="message"
                rows={4}
                value={inquiryForm.message}
                onChange={handleInputChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Tell us about your sponsorship goals..."
              />
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setSelectedPackage(null)} className="flex-1">
                Cancel
              </Button>
              <Button variant="primary" onClick={handleInquiry} className="flex-1">
                Submit Inquiry
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}