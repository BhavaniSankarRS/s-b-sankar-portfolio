import { Component, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <p role="alert">This page could not load. Please refresh.</p> : this.props.children }
}
createRoot(document.getElementById('root')!).render(<Boundary><App /></Boundary>)
