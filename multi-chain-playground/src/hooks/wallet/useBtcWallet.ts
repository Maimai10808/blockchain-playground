'use client'

import { OkxBtcAdapter } from '@/adapters/wallet/btc/okx'
import { UnisatAdapter } from '@/adapters/wallet/btc/unisat'
import { useBtcContext } from '@/context/btc/BtcProvider'

export function useBtcWallet() {
  const ctx = useBtcContext()

  const connect = async (walletName: 'unisat' | 'okx') => {
    const adapter =
      walletName === 'unisat' ? new UnisatAdapter() : new OkxBtcAdapter()

    const address = await adapter.connect()
    ctx.setAdapter(adapter)
    ctx.setAddress(address)
    return address
  }

  return {
    address: ctx.address,
    connected: ctx.connected,
    adapter: ctx.adapter,
    connect,
    disconnect: ctx.disconnect,
  }
}
