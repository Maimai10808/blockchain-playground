'use client'

import { ChainType, chainMap } from '@/config/chains'
import { useBtcWallet } from '@/hooks/wallet/useBtcWallet'
import { useEvmWallet } from '@/hooks/wallet/useEvmWallet'
import { useAppStore } from '@/store/app'
import SelectBtcWalletModal from './SelectBtcWalletModal'

export default function ConnectWalletButton() {
  const currentChain = useAppStore((state) => state.currentChain)
  const chain = chainMap[currentChain]
  const evm = useEvmWallet()
  const btc = useBtcWallet()

  if (chain.type === ChainType.EVM) {
    return (
      <button
        onClick={() => {
          const connector = evm.connectors[0]
          if (!connector) {
            throw new Error('No EVM connector available')
          }
          void evm.connectAsync({ connector })
        }}
      >
        Connect EVM Wallet
      </button>
    )
  }

  return <SelectBtcWalletModal onSelect={btc.connect} />
}
