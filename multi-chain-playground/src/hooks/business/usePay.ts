'use client'

import { parseEther } from 'viem'
import { ChainKey, ChainType, chainMap } from '@/config/chains'
import { useBtcWallet } from '@/hooks/wallet/useBtcWallet'
import { useEvmWallet } from '@/hooks/wallet/useEvmWallet'
import { markPayment } from '@/services/api/wallet'

export function usePay(chainKey: ChainKey) {
  const chain = chainMap[chainKey]
  const evm = useEvmWallet()
  const btc = useBtcWallet()

  const prepareNetwork = async () => {
    if (chain.type === ChainType.EVM) {
      if (!evm.isConnected) {
        throw new Error('Please connect EVM wallet first')
      }
      if (chain.chainId && evm.chainId !== chain.chainId) {
        await evm.switchChainAsync({ chainId: chain.chainId })
      }
      return
    }

    if (!btc.connected || !btc.adapter) {
      throw new Error('Please connect BTC wallet first')
    }
  }

  const pay = async (to: string, amount: string) => {
    await prepareNetwork()

    if (chain.type === ChainType.EVM) {
      const txHash = await evm.sendTransactionAsync({
        to: to as `0x${string}`,
        value: parseEther(amount),
      })
      await markPayment(txHash)
      return txHash
    }

    const sats = Math.floor(Number(amount) * 1e8)
    const txHash = await btc.adapter!.sendBitcoin(to, sats)
    await markPayment(txHash)
    return txHash
  }

  return { prepareNetwork, pay }
}
