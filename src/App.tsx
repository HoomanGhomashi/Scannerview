import './App.css'
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { SignupPage } from './pages/SignupPage'
import { Header } from './pages/Header';

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Routes>
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
      </Router>
    </div>

  )
}
export default App
