'use client'

import { ChainType, chainMap } from '@/config/chains'
import { useBtcWallet } from '@/hooks/wallet/useBtcWallet'
import { useEvmWallet } from '@/hooks/wallet/useEvmWallet'
import { useAppStore } from '@/store/app'

export default function WalletStatusCard() {
  const currentChain = useAppStore((state) => state.currentChain)
  const chain = chainMap[currentChain]
  const evm = useEvmWallet()
  const btc = useBtcWallet()

  const address = chain.type === ChainType.EVM ? evm.address : btc.address

  return (
    <div
      style={{
        border: '1px solid rgba(23, 23, 23, 0.15)',
        borderRadius: 12,
        padding: 16,
        background: 'rgba(255, 255, 255, 0.72)',
      }}
    >
      <div>Current Chain: {chain.name}</div>
      <div>Address: {address || 'Not connected'}</div>
    </div>
  )
}
