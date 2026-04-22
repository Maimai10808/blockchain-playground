'use client'

import { ChainType, chainMap } from '@/config/chains'
import { usePay } from '@/hooks/business/usePay'
import { useAppStore } from '@/store/app'

const demoRecipientMap = {
  ETH: '0x000000000000000000000000000000000000dead',
  ARBITRUM: '0x000000000000000000000000000000000000dead',
  BTC: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
} as const

export default function PayButton() {
  const currentChain = useAppStore((state) => state.currentChain)
  const { pay } = usePay(currentChain)
  const chain = chainMap[currentChain]

  const amount = chain.type === ChainType.BTC ? '0.00001' : '0.001'

  return (
    <button onClick={() => void pay(demoRecipientMap[currentChain], amount)}>
      Demo Pay
    </button>
  )
}
