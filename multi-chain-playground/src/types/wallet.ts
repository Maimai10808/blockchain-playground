export type WalletBindPayload = {
  address: string
  chain: string
  signature: string
  nonce: string
}

export type BindChallenge = {
  nonce: string
  message: string
}
