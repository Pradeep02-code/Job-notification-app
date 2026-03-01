import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppShell } from './components'
import {
  Home,
  Dashboard,
  Settings,
  Saved,
  Digest,
  Proof,
  NotFound,
} from './pages'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/digest" element={<Digest />} />
          <Route path="/proof" element={<Proof />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
