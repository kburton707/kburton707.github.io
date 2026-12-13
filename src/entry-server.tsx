import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export { portrait, site } from './content'

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
