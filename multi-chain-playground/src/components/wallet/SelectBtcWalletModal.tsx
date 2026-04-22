'use client'

type Props = {
  onSelect: (wallet: 'unisat' | 'okx') => void | Promise<unknown>
}

export default function SelectBtcWalletModal({ onSelect }: Props) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button onClick={() => void onSelect('unisat')}>Connect Unisat</button>
      <button onClick={() => void onSelect('okx')}>Connect OKX BTC</button>
    </div>
  )
}
