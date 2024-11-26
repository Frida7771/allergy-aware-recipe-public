import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginWithUsernameAndPassword from './pages/login-page'
import Home from './pages/Home'

function App() {
  return (
    <BrowserRouter>
    <div>
      <Routes>
        <Route path="/" element={<LoginWithUsernameAndPassword />}></Route>
        <Route path="/home" element={<Home />}></Route>
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App
