import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Matches from './pages/Matches'
import Players from './pages/Players'
import Sponsorship from './pages/Sponsorship'
import Community from './pages/Community'
import Membership from './pages/Membership'
import Profile from './pages/Profile'
import Login from './pages/Login'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/players" element={<Players />} />
          <Route path="/sponsorship" element={<Sponsorship />} />
          <Route path="/community" element={<Community />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App