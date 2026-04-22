import type { BtcWalletAdapter } from './base'

declare global {
  interface Window {
    unisat?: {
      requestAccounts: () => Promise<string[]>
      signMessage: (msg: string) => Promise<string>
      sendBitcoin: (to: string, amount: number) => Promise<string>
    }
  }
}

export class UnisatAdapter implements BtcWalletAdapter {
  async connect() {
    if (!window.unisat) {
      throw new Error('Unisat not installed')
    }
    const accounts = await window.unisat.requestAccounts()
    return accounts[0]
  }

  async signMessage(message: string) {
    if (!window.unisat) {
      throw new Error('Unisat not installed')
    }
    return window.unisat.signMessage(message)
  }

  async sendBitcoin(to: string, amountSats: number) {
    if (!window.unisat) {
      throw new Error('Unisat not installed')
    }
    return window.unisat.sendBitcoin(to, amountSats)
  }
}
