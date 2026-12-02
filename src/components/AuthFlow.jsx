import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Eye, EyeOff, Leaf } from 'lucide-react'
import { photo } from '../photo'

const demoAccounts = new Map()

function AuthForm({ signup = false }) {
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || '').trim().toLowerCase()
    const password = String(formData.get('password') || '')

    if (signup) {
      const name = String(formData.get('name') || '').trim()
      if (!name) {
        setError('Enter your name to create a demo account.')
        return
      }
      if (demoAccounts.has(email)) {
        setError('An account with this email already exists in this session. Log in instead.')
        return
      }

      demoAccounts.set(email, { name, password })
      setSubmitted(true)
      return
    }

    const account = demoAccounts.get(email)
    if (!account || account.password !== password) {
      setError('Email or password is incorrect. Create a demo account first if you have not signed up in this session.')
      return
    }

    setSubmitted(true)
  }

  return <section className="page-container auth-page">
    <div className="auth-photo">
      <img src={photo('photo-1547592180-85f173990554', 1200)} alt="A fresh meal prepared with colorful ingredients" />
      <div><Leaf size={30} /><h2>A little joy.<br />In every bite.</h2><p>Good food brings us together.</p></div>
    </div>
    <div className="auth-form">
      <span className="eyebrow">YOUR SEAT AT THE TABLE</span>
      <h1>Welcome to {signup ? 'Signup' : 'Login'}<span className="heading-dot">.</span></h1>
      <p>{signup ? 'Good food and good days start here.' : 'Your favorites have been waiting for you.'}</p>
      {submitted ? <div className="auth-success" role="status">
        <CheckCircle2 size={36} />
        <h2>{signup ? 'Your demo account is ready.' : 'Your credentials are verified.'}</h2>
        <p>{signup ? 'Log in with the email and password you just registered.' : 'You are logged in for this demo session. No account data is saved.'}</p>
        <Link className="btn btn-brand" to={signup ? '/login' : '/food'}>
          {signup ? 'Continue to login' : 'Explore the menu'} <ArrowRight size={16} />
        </Link>
      </div> : <form onSubmit={handleSubmit}>
        {signup && <div className="mb-3">
          <label className="form-label" htmlFor="name">Full name</label>
          <input id="name" name="name" className="form-control" autoComplete="name" placeholder="Your name" required maxLength={100} />
        </div>}
        <div className="mb-3">
          <label className="form-label" htmlFor="email">Email address</label>
          <input id="email" name="email" className="form-control" type="email" autoComplete="email" placeholder="you@example.com" required />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="password">Password</label>
          <div className="password-field">
            <input id="password" name="password" className="form-control" type={showPassword ? 'text' : 'password'} autoComplete={signup ? 'new-password' : 'current-password'} placeholder="At least 8 characters" minLength={8} required />
            <button type="button" className="icon-button" title={showPassword ? 'Hide password' : 'Show password'} aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
        <p className="demo-note">Demo only. Accounts last until page reload; do not use a real password.</p>
        <button className="btn btn-brand auth-submit" type="submit">{signup ? 'Create account' : 'Login'}<ArrowRight size={17} /></button>
        <p className="auth-switch">{signup ? 'Already part of the table?' : 'New to FoodCourt?'} <Link to={signup ? '/login' : '/signup'}>{signup ? 'Login' : 'Sign up'}</Link></p>
      </form>}
    </div>
  </section>
}

export function Signup() { return <AuthForm key="signup" signup /> }
export function Login() { return <AuthForm key="login" /> }