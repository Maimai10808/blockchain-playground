import { create } from 'zustand'
import { ChainKey, chainMap } from '@/config/chains'

type AppStore = {
  currentChain: ChainKey
  bindMap: Record<string, string>
  setCurrentChain: (chain: ChainKey) => void
  setBoundAddress: (chain: string, address: string) => void
}

export const useAppStore = create<AppStore>((set) => ({
  currentChain: ChainKey.ETH,
  bindMap: {},
  setCurrentChain: (chain) => set({ currentChain: chain }),
  setBoundAddress: (chain, address) =>
    set((state) => ({
      bindMap: {
        ...state.bindMap,
        [chain]: address,
      },
    })),
}))

export const getCurrentChainConfig = () => {
  const chain = useAppStore.getState().currentChain
  return chainMap[chain]
}
