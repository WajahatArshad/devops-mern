import { useState, useEffect } from 'react'
import { healthApi } from '../services/api'
import './HealthCheck.css'

export default function HealthCheck() {
  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState('Checking health...')
  const [timestamp, setTimestamp] = useState(null)

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const data = await healthApi.checkHealth()
        if (data.status === 'ok') {
          setStatus('healthy')
          setMessage('All systems operational')
          setTimestamp(new Date(data.timestamp).toLocaleString())
        } else {
          setStatus('warning')
          setMessage('System partially operational')
        }
      } catch (error) {
        setStatus('unhealthy')
        setMessage(`Health check failed: ${error.message}`)
      }
    }

    checkHealth()
    const interval = setInterval(checkHealth, 30000) // Check every 30s

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`health-check health-${status}`}>
      <div className='health-header'>
        <h3>System Health</h3>
        <div className={`health-indicator ${status}`}></div>
      </div>
      <p className='health-message'>{message}</p>
      {timestamp && <p className='health-timestamp'>Last checked: {timestamp}</p>}
    </div>
  )
}
