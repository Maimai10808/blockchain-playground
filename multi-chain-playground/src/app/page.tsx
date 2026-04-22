import BindWalletButton from '@/components/business/BindWalletButton'
import PayButton from '@/components/business/PayButton'
import ChainSelector from '@/components/wallet/ChainSelector'
import ConnectWalletButton from '@/components/wallet/ConnectWalletButton'
import WalletStatusCard from '@/components/wallet/WalletStatusCard'

export default function HomePage() {
  return (
    <main
      style={{
        padding: 24,
        display: 'grid',
        gap: 16,
        maxWidth: 640,
        margin: '0 auto',
      }}
    >
      <h1 style={{ marginBottom: 0 }}>Multi-chain Wallet Demo</h1>
      <p style={{ margin: 0, opacity: 0.75 }}>
        Switch chain, connect wallet, bind address, and send a demo payment.
      </p>
      <ChainSelector />
      <ConnectWalletButton />
      <WalletStatusCard />
      <BindWalletButton />
      <PayButton />
    </main>
  )
}
