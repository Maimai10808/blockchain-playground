import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import AppProvider from '@/context/app/AppProvider'
import BtcProvider from '@/context/btc/BtcProvider'
import EvmProvider from '@/context/evm/EvmProvider'
import './globals.css'

export const metadata: Metadata = {
  title: 'Multi-chain Wallet Demo',
  description: 'Minimal EVM and BTC wallet binding and payment demo',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <EvmProvider>
            <BtcProvider>{children}</BtcProvider>
          </EvmProvider>
        </AppProvider>
      </body>
    </html>
  )
}
