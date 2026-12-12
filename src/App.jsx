import { useState } from 'react'
import QuizContainer from './components/QuizContainer';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container py-4" style={{ maxWidth: '720px' }}>
      <p className="fw-semibold text-secondary mb-4">React Quiz Application</p>
      <QuizContainer />
    </div>
  )
}

export default App
