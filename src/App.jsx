import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import RootLayout from './layouts/RootLayout'

export default function App() {
  return (

        <Routes path="/" element={<RootLayout />}>
          <Route index element={<Home />} />

          {/* Catch-all 404 route */}
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
  )
}
