import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginWithUsernameAndPassword from './pages/login-page'
import Home from './pages/Home'
import RecipeDetailsPage from './pages/RecipeDetailsPage'
import CommentPage from './pages/CommentPage'
import IngredientPage from './pages/IngredientPage'
import UserPage from './pages/UserPage'
import SignUpPage from './pages/SignUpPage'

function App() {
  return (
    <BrowserRouter>
    <div>
      <Routes>
        <Route path="/" element={<LoginWithUsernameAndPassword />}></Route>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/recipe" element={<RecipeDetailsPage />}></Route>
        <Route path="/comment" element={<CommentPage />}></Route>
        <Route path="/ingredient" element={<IngredientPage />}></Route>
        <Route path="/user" element={<UserPage />}></Route>
        <Route path="/user/signup" element={<SignUpPage />}></Route>
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App
