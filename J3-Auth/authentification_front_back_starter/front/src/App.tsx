import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LoginForm } from './features/auth/ui/LoginForm'
import { RegisterForm } from './features/auth/ui/RegisterForm'
import { Layout } from './features/base/ui/Layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="login" element={<LoginForm />} />
          <Route path="register" element={<RegisterForm />} />
          {/* Ajouter ici les autres routes */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
