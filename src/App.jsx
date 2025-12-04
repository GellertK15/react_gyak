import './App.css'
import { useState, useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    const upButton = document.querySelector('.up')
    const downButton = document.querySelector('.down')
    const startButton = document.querySelector('.start')
    const stopButton = document.querySelector('.stop')
    const resetButton = document.querySelector('.reset')

    const handleUpClick = () => setCount(prev => prev + 1)
    const handleDownClick = () => setCount(prev => (prev > 0 ? prev - 1 : prev))

    let interval = null

    const handleStartClick = () => {
      if (interval === null) {
        interval = setInterval(() => {
          setCount(prev => prev + 1)
        }, 1000)
      }
    }

    const handleStopClick = () => {
      clearInterval(interval)
      interval = null
    }

    const handleResetClick = () => {
      setCount(0)
    }

    upButton.addEventListener('click', handleUpClick)
    downButton.addEventListener('click', handleDownClick)
    startButton.addEventListener('click', handleStartClick)
    stopButton.addEventListener('click', handleStopClick)
    resetButton.addEventListener('click', handleResetClick)

    return () => {
      upButton.removeEventListener('click', handleUpClick)
      downButton.removeEventListener('click', handleDownClick)
      startButton.removeEventListener('click', handleStartClick)
      stopButton.removeEventListener('click', handleStopClick)
      resetButton.removeEventListener('click', handleResetClick)
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('myInput')
    if (saved) setInputValue(saved)
  }, [])

  useEffect(() => {
    localStorage.setItem('myInput', inputValue)
  }, [inputValue])


  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const signal = controller.signal

    setLoading(true)
    setError(null)

    fetch('https://jsonplaceholder.typicode.com/posts/1', { signal })
      .then((res) => {
        if (!res.ok) throw new Error('Hálózati hiba')
        return res.json()
      })
      .then((json) => {
        setData(json)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <>
      <h1>Számláló feladat</h1>

      <div id="kezeloPanel">
        <button className='up'>+</button>
        <p>{count}</p>
        <button className='down'>-</button>

        <button className='start'>START</button>
        <button className='stop'>STOP</button>
        <button className='reset'>RESET</button>
      </div>

      <h1>Input figyelés</h1>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <h1>API Fetch hívás</h1>
      {loading && <p>Betöltés...</p>}
      {error && <p style={{ color: 'red' }}>Hiba: {error}</p>}
      {data && (
        <div>
          <p>{data.title}</p>
          <p>{data.body}</p>
        </div>
      )}
    </>
  )
}

export default App
