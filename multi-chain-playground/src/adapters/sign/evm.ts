export function buildBindTypedData(
  address: `0x${string}`,
  nonce: string,
  chainId: number
) {
  return {
    domain: {
      name: 'MultiChain Demo',
      version: '1',
      chainId,
    },
    types: {
      BindWallet: [
        { name: 'address', type: 'address' },
        { name: 'nonce', type: 'string' },
      ],
    },
    primaryType: 'BindWallet',
    message: {
      address,
      nonce,
    },
  } as const
}
