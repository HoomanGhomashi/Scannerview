import './App.css'
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { SignupPage } from './pages/SignupPage'
import { Header } from './pages/Header';
import { UserInfo } from './pages/UserInfo';
import { Dashboard } from './pages/dashboard';

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Routes>
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/userinfo" element={<UserInfo />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </div>

  )
}
export default App
