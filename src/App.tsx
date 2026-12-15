import { GEMINI_SALES_ROUTE, VIBE_CODING_ROUTE } from './assets/data/courses'
import { GeminiSalesPage } from './pages/GeminiSalesPage'
import { HomePage } from './pages/HomePage'
import { VibeCodingPage } from './pages/VibeCodingPage'

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

  if (currentPath === VIBE_CODING_ROUTE) return <VibeCodingPage />
  if (currentPath === GEMINI_SALES_ROUTE) return <GeminiSalesPage />

  return <HomePage />
}

export default App
