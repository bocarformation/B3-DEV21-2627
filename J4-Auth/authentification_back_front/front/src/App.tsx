import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LoginForm } from './features/auth/ui/LoginForm'
import { RegisterForm } from './features/auth/ui/RegisterForm'
import { Layout } from './features/base/ui/Layout'
import { RequireAuth } from './features/auth/ui/RequireAuth';
import { lazy, Suspense } from 'react';
import { Center, Spinner } from '@chakra-ui/react';

// Le fichier de cette page n'est téléchargé que quand on l'ouvre
const Project = lazy(() => import("./features/projects/ui/Project"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/projects" replace />} />
          <Route path="login" element={<LoginForm />} />
          <Route path="register" element={<RegisterForm />} />

          {/* Toutes les routes en dessous necéssitent d'être connecté*/}
          <Route element={<RequireAuth />}>
            <Route path="projects" element={
              <Suspense fallback={<Center py={20}><Spinner size={"xl"}/></Center>}>
                <Project />
              </Suspense>
            } />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
