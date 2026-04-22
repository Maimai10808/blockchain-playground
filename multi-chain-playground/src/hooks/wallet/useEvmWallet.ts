'use client'

import {
  useAccount,
  useConnect,
  useDisconnect,
  useSendTransaction,
  useSignTypedData,
  useSwitchChain,
} from 'wagmi'

export function useEvmWallet() {
  const account = useAccount()
  const { connectAsync, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const { switchChainAsync } = useSwitchChain()
  const { signTypedDataAsync } = useSignTypedData()
  const { sendTransactionAsync } = useSendTransaction()

  return {
    address: account.address,
    chainId: account.chainId,
    connector: account.connector,
    isConnected: account.isConnected,
    status: account.status,
    connectors,
    connectAsync,
    disconnect,
    switchChainAsync,
    signTypedDataAsync,
    sendTransactionAsync,
  }
}
