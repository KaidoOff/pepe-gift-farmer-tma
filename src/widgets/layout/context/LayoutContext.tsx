import { createContext, useContext, useState, ReactNode } from 'react'

interface LayoutContextType {
  topContent: ReactNode
  bottomContent: ReactNode
  navHidden: boolean
  setTopContent: (node: ReactNode) => void
  setBottomContent: (node: ReactNode) => void
  setNavHidden: (hidden: boolean) => void
}

const LayoutContext = createContext<LayoutContextType | null>(null)

export const LayoutProvider = ({ children }: { children: ReactNode }) => {
  const [topContent, setTopContent] = useState<ReactNode>(null)
  const [bottomContent, setBottomContent] = useState<ReactNode>(null)
  const [navHidden, setNavHidden] = useState(true)

  return (
    <LayoutContext.Provider
      value={{
        topContent,
        bottomContent,
        navHidden,
        setTopContent,
        setBottomContent,
        setNavHidden
      }}
    >
      {children}
    </LayoutContext.Provider>
  )
}

export const useLayout = () => {
  const ctx = useContext(LayoutContext)
  if (!ctx) throw new Error('useLayout must be used within LayoutProvider')
  return ctx
}