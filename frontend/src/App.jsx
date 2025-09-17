import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Games from './pages/Games'
import Matchup from './pages/Matchup'
import ProfileSetup from './pages/ProfileSetup'
import PrivateRoute from './components/PrivateRoute'
import PictureRecall from './pages/PictureRecall'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import OddOneOut from './pages/OddOneOut'

function App() {
  return(
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/u/:username" element={<Dashboard />}/>
      <Route path="/games" element={<PrivateRoute><Games /></PrivateRoute>}/>
      <Route path="/games/matchup" element={<PrivateRoute><Matchup /></PrivateRoute>}/>
      <Route path="/games/picture-recall" element={<PrivateRoute><PictureRecall /></PrivateRoute>}/>
      <Route path="/games/odd-one-out" element={<PrivateRoute><OddOneOut /></PrivateRoute>}/>
      <Route path="/profile-setup" element={<PrivateRoute><ProfileSetup /></PrivateRoute>}/>
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:uid/:token" element={<ResetPassword />} />
    </Routes>
  )
}

export default App
