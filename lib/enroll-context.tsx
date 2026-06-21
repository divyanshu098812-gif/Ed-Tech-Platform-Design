'use client'

import { createContext, useContext, useState, useCallback } from 'react'

interface EnrollState {
  isOpen: boolean
  course: string
}

interface EnrollContextValue {
  state: EnrollState
  openModal: (course?: string) => void
  closeModal: () => void
}

const EnrollContext = createContext<EnrollContextValue | null>(null)

export function EnrollProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<EnrollState>({ isOpen: false, course: '' })

  const openModal = useCallback((course = '') => {
    setState({ isOpen: true, course })
  }, [])

  const closeModal = useCallback(() => {
    setState({ isOpen: false, course: '' })
  }, [])

  return (
    <EnrollContext.Provider value={{ state, openModal, closeModal }}>
      {children}
    </EnrollContext.Provider>
  )
}

export function useEnroll() {
  const ctx = useContext(EnrollContext)
  if (!ctx) throw new Error('useEnroll must be used within <EnrollProvider>')
  return ctx
}
