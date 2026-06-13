import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import DemoStore from './pages/DemoStore'
import Awareness from './pages/Awareness'
import Checkout from './pages/Checkout'
import Success from './pages/Success'
import Intercept from './pages/Intercept'
import Pitch from './pages/Pitch'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/demo" element={<DemoStore />} />
        <Route path="/awareness/:id" element={<Awareness />} />
        <Route path="/pay/:id" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/intercept" element={<Intercept />} />
        <Route path="/pitch" element={<Pitch />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
