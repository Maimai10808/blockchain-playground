'use client'

import { buildBtcBindMessage } from '@/adapters/sign/btc'
import { buildBindTypedData } from '@/adapters/sign/evm'
import { ChainKey, ChainType, chainMap } from '@/config/chains'
import { useBtcWallet } from '@/hooks/wallet/useBtcWallet'
import { useEvmWallet } from '@/hooks/wallet/useEvmWallet'
import { bindWallet, getBindChallenge } from '@/services/api/auth'
import { useAppStore } from '@/store/app'

export function useBindWallet(chainKey: ChainKey) {
  const chain = chainMap[chainKey]
  const evm = useEvmWallet()
  const btc = useBtcWallet()
  const setBoundAddress = useAppStore((state) => state.setBoundAddress)

  const bind = async () => {
    if (chain.type === ChainType.EVM) {
      if (!evm.isConnected || !evm.address || !chain.chainId) {
        throw new Error('Please connect EVM wallet first')
      }

      if (evm.chainId !== chain.chainId) {
        await evm.switchChainAsync({ chainId: chain.chainId })
      }

      const challenge = await getBindChallenge(chain.key)
      const typedData = buildBindTypedData(
        evm.address,
        challenge.nonce,
        chain.chainId
      )
      const signature = await evm.signTypedDataAsync(typedData)

      await bindWallet({
        address: evm.address,
        chain: chain.key,
        signature,
        nonce: challenge.nonce,
      })

      setBoundAddress(chain.key, evm.address)
      return
    }

    if (!btc.connected || !btc.address || !btc.adapter) {
      throw new Error('Please connect BTC wallet first')
    }

    const challenge = await getBindChallenge(chain.key)
    const message = buildBtcBindMessage(btc.address, challenge.nonce)
    const signature = await btc.adapter.signMessage(message)

    await bindWallet({
      address: btc.address,
      chain: chain.key,
      signature,
      nonce: challenge.nonce,
    })

    setBoundAddress(chain.key, btc.address)
  }

  return { bind }
}
