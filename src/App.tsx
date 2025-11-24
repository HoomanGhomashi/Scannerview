import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { SignupPage } from './pages/SignupPage'
import { Header } from './pages/Header';
import { UserInfo } from './pages/UserInfo';
import { Dashboard } from './pages/dashboard';
import { ScanDetails } from './pages/ScanDetails';
import { Home } from './pages/Home';

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/scan" element={<ScanDetails />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/userinfo" element={<UserInfo />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </div>

  )
}
export default App
