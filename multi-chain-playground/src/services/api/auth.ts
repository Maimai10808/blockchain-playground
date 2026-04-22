import type { BindChallenge, WalletBindPayload } from '@/types/wallet'

export async function getBindChallenge(chain: string): Promise<BindChallenge> {
  return {
    nonce: `${Date.now()}`,
    message: `Bind wallet for ${chain}`,
  }
}

export async function bindWallet(payload: WalletBindPayload) {
  console.log('bindWallet payload', payload)
  return { success: true }
}
