'use client'

import { useBindWallet } from '@/hooks/business/useBindWallet'
import { useAppStore } from '@/store/app'

export default function BindWalletButton() {
  const currentChain = useAppStore((state) => state.currentChain)
  const bindMap = useAppStore((state) => state.bindMap)
  const { bind } = useBindWallet(currentChain)

  return (
    <button onClick={() => void bind()}>
      {bindMap[currentChain] ? `Bound: ${bindMap[currentChain]}` : 'Bind Wallet'}
    </button>
  )
}
