import { Routes, Route } from 'react-router'
import { Home } from './pages/Home.tsx'
import { NotFound } from './pages/NotFound'
import { NavigationLayout } from './layouts/NavigationLayout.tsx'
import { RootLayout } from './layouts/RootLayout.tsx'

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route element={<NavigationLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
