import type { BtcWalletAdapter } from './base'

declare global {
  interface Window {
    okxwallet?: {
      bitcoin?: {
        connect: () => Promise<{ address: string }>
        signMessage: (msg: string) => Promise<string>
        sendBitcoin: (to: string, amount: number) => Promise<string>
      }
    }
  }
}

export class OkxBtcAdapter implements BtcWalletAdapter {
  async connect() {
    const wallet = window.okxwallet?.bitcoin
    if (!wallet) {
      throw new Error('OKX BTC wallet not installed')
    }
    const res = await wallet.connect()
    return res.address
  }

  async signMessage(message: string) {
    const wallet = window.okxwallet?.bitcoin
    if (!wallet) {
      throw new Error('OKX BTC wallet not installed')
    }
    return wallet.signMessage(message)
  }

  async sendBitcoin(to: string, amountSats: number) {
    const wallet = window.okxwallet?.bitcoin
    if (!wallet) {
      throw new Error('OKX BTC wallet not installed')
    }
    return wallet.sendBitcoin(to, amountSats)
  }
}
