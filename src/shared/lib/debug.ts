let debugContainer: HTMLDivElement | null = null

export const initDebug = () => {
  if (process.env.NODE_ENV === 'production') return

  debugContainer = document.createElement('div')

  debugContainer.style.position = 'absolute'
  debugContainer.style.top = '0'
  debugContainer.style.left = '0'
  debugContainer.style.right = '0'
  debugContainer.style.maxHeight = '40%'
  debugContainer.style.overflowY = 'auto'
  debugContainer.style.background = 'rgba(0,0,0,0.9)'
  debugContainer.style.color = '#00ff88'
  debugContainer.style.fontSize = '12px'
  debugContainer.style.padding = '8px'
  debugContainer.style.zIndex = '99999'

  document.body.appendChild(debugContainer)
}

export const debugLog = (...args: any[]) => {
  console.log(...args)

  if (!debugContainer) return

  const line = document.createElement('div')
  line.textContent = args.map(a =>
    typeof a === 'object'
      ? JSON.stringify(a, null, 2)
      : String(a)
  ).join(' ')

  debugContainer.appendChild(line)
}