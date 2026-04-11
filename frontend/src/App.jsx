import './App.css'
import SignInPage from './SignInPage'
import SignUpPage from './SignUpPage';
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <SignInPage />
      <SignUpPage />
    </BrowserRouter>
  )
}

export default App