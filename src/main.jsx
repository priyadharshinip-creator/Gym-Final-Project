import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MemberProvider } from './context/MemberContext.jsx'

import GymProvider from './context/GymContext.jsx'
import App from './App.jsx'


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <GymProvider>
        <MemberProvider>
           <App/>
        </MemberProvider>
      </GymProvider>
    </BrowserRouter>
  </React.StrictMode>
)
