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
        <Route path="/home/guest" element={<Home isGuest={true}/>}></Route>
        <Route path="/home/:id" element={<Home isGuest={false}/>}></Route>
        <Route path="/recipe/:id" element={<RecipeDetailsPage />} />
        <Route path="/comment" element={<CommentPage recipeId={''} />}></Route>
        <Route path="/ingredient" element={<IngredientPage />}></Route>
        <Route path="/userprofile/:id" element={<UserPage />}></Route>
        <Route path="/user" element={<SignUpPage />}></Route>
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App
