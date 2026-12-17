import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import '@/styles/index.scss'
import '@/shared/i18n/i18n'

import { Buffer } from "buffer";

window.Buffer = window.Buffer || Buffer;


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>
)

