'use client'

import { ChainKey, supportedChains } from '@/config/chains'
import { useAppStore } from '@/store/app'

export default function ChainSelector() {
  const currentChain = useAppStore((state) => state.currentChain)
  const setCurrentChain = useAppStore((state) => state.setCurrentChain)

  return (
    <select
      value={currentChain}
      onChange={(event) => setCurrentChain(event.target.value as ChainKey)}
      style={{ padding: '10px 12px', borderRadius: 10 }}
    >
      {supportedChains.map((chain) => (
        <option key={chain.key} value={chain.key}>
          {chain.name}
        </option>
      ))}
    </select>
  )
}
