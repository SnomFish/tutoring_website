import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

import { StrictMode } from 'react'
import { AuthProvider } from './contexts/AuthContext.js'
import { UserProvider } from './contexts/UserContext.js'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <UserProvider>
        <App />
      </UserProvider>
    </AuthProvider>
  </StrictMode>,
)
