export enum ChainType {
  EVM = 'EVM',
  BTC = 'BTC',
}

export enum ChainKey {
  ETH = 'ETH',
  ARBITRUM = 'ARBITRUM',
  BTC = 'BTC',
}

export type ChainConfig = {
  key: ChainKey
  type: ChainType
  name: string
  chainId?: number
  nativeCurrency: string
  rpcUrl?: string
  explorer?: string
  supports: Array<'bind' | 'pay'>
}

export const chainMap: Record<ChainKey, ChainConfig> = {
  [ChainKey.ETH]: {
    key: ChainKey.ETH,
    type: ChainType.EVM,
    name: 'Ethereum',
    chainId: 1,
    nativeCurrency: 'ETH',
    rpcUrl: 'https://eth.llamarpc.com',
    explorer: 'https://etherscan.io',
    supports: ['bind', 'pay'],
  },
  [ChainKey.ARBITRUM]: {
    key: ChainKey.ARBITRUM,
    type: ChainType.EVM,
    name: 'Arbitrum',
    chainId: 42161,
    nativeCurrency: 'ETH',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    explorer: 'https://arbiscan.io',
    supports: ['bind', 'pay'],
  },
  [ChainKey.BTC]: {
    key: ChainKey.BTC,
    type: ChainType.BTC,
    name: 'Bitcoin',
    nativeCurrency: 'BTC',
    supports: ['bind', 'pay'],
  },
}

export const supportedChains = Object.values(chainMap)
