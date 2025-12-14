import { Routes, Route } from 'react-router'
import { HomeLayout } from './pages/layout.tsx'
import { Home } from './pages/Home.tsx'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<HomeLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
