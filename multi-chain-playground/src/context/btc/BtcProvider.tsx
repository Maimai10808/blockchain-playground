'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { BtcWalletAdapter } from '@/adapters/wallet/btc/base'

type BtcContextValue = {
  adapter: BtcWalletAdapter | null
  address: string
  connected: boolean
  setAdapter: (adapter: BtcWalletAdapter | null) => void
  setAddress: (address: string) => void
  disconnect: () => void
}

const BtcContext = createContext<BtcContextValue | null>(null)

export default function BtcProvider({ children }: { children: ReactNode }) {
  const [adapter, setAdapter] = useState<BtcWalletAdapter | null>(null)
  const [address, setAddress] = useState('')

  const value = useMemo(
    () => ({
      adapter,
      address,
      connected: !!address,
      setAdapter,
      setAddress,
      disconnect: () => {
        setAdapter(null)
        setAddress('')
      },
    }),
    [adapter, address]
  )

  return <BtcContext.Provider value={value}>{children}</BtcContext.Provider>
}

export const useBtcContext = () => {
  const ctx = useContext(BtcContext)
  if (!ctx) {
    throw new Error('useBtcContext must be used within BtcProvider')
  }
  return ctx
}
