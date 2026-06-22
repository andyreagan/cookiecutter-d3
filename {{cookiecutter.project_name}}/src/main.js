// Bootstrap 5 styling + Popper-powered JS (no jQuery), bundled by Vite.
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import './app.css'

import { mount } from 'svelte'
import App from './App.svelte'

const app = mount(App, {
  target: document.getElementById('app'),
})

export default app
