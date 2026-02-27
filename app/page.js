'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }

    // Save to localStorage
    const emails = JSON.parse(localStorage.getItem('waitlist_emails') || '[]')
    if (!emails.includes(email)) {
      emails.push(email)
      localStorage.setItem('waitlist_emails', JSON.stringify(emails))
    }

    setSubmitted(true)
    setError('')
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.badge}>Coming Soon</div>
        
        <h1 className={styles.headline}>
          AI That Actually
          <span className={styles.gradient}> Works </span>
          for Freelancers
        </h1>
        
        <p className={styles.subheadline}>
          Stop wasting time on repetitive tasks. Get AI tools built specifically for 
          freelance workflows — invoicing, client communication, project management, and more.
        </p>

        {!submitted ? (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
              />
              <button type="submit" className={styles.button}>
                Get Early Access
              </button>
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <p className={styles.hint}>Join 1,200+ freelancers on the waitlist</p>
          </form>
        ) : (
          <div className={styles.success}>
            <div className={styles.checkmark}>✓</div>
            <h2>You're on the list!</h2>
            <p>We'll notify you when early access opens.</p>
          </div>
        )}

        <footer className={styles.footer}>
          <p>© 2025 FreelancerAI. All rights reserved.</p>
        </footer>
      </div>

      <div className={styles.background}>
        <div className={styles.orb1}></div>
        <div className={styles.orb2}></div>
        <div className={styles.orb3}></div>
      </div>
    </main>
  )
}
