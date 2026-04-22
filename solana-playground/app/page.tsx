"use client";

import { useMemo, useState } from "react";
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function HomePage() {
  const { connection } = useConnection();
  const { publicKey, connected, sendTransaction } = useWallet();

  const [balance, setBalance] = useState<number | null>(null);
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("0.01");
  const [message, setMessage] = useState("");

  const shortAddress = useMemo(() => {
    if (!publicKey) return "Not connected";
    const value = publicKey.toBase58();
    return `${value.slice(0, 4)}...${value.slice(-4)}`;
  }, [publicKey]);

  async function handleGetBalance() {
    if (!publicKey) {
      setMessage("Please connect wallet first.");
      return;
    }

    try {
      setMessage("Loading balance...");
      const lamports = await connection.getBalance(publicKey);
      setBalance(lamports / LAMPORTS_PER_SOL);
      setMessage("Balance loaded.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to get balance.");
    }
  }

  async function handleAirdrop() {
    if (!publicKey) {
      setMessage("Please connect wallet first.");
      return;
    }

    try {
      setMessage("Requesting airdrop...");
      const signature = await connection.requestAirdrop(
        publicKey,
        1 * LAMPORTS_PER_SOL,
      );

      const latestBlockhash = await connection.getLatestBlockhash();

      await connection.confirmTransaction({
        signature,
        blockhash: latestBlockhash.blockhash,
        lastValidBlockHeight: latestBlockhash.lastValidBlockHeight,
      });

      const lamports = await connection.getBalance(publicKey);
      setBalance(lamports / LAMPORTS_PER_SOL);
      setMessage("Airdrop success.");
    } catch (error) {
      console.error(error);
      setMessage("Airdrop failed. Devnet faucet may be limited.");
    }
  }

  async function handleSendSol() {
    if (!publicKey) {
      setMessage("Please connect wallet first.");
      return;
    }

    try {
      setMessage("Sending transaction...");

      const toPubkey = new PublicKey(recipient);
      const lamports = Math.floor(Number(amount) * LAMPORTS_PER_SOL);

      if (!lamports || lamports <= 0) {
        setMessage("Amount must be greater than 0.");
        return;
      }

      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey,
          lamports,
        }),
      );

      const signature = await sendTransaction(transaction, connection);

      const latestBlockhash = await connection.getLatestBlockhash();

      await connection.confirmTransaction({
        signature,
        blockhash: latestBlockhash.blockhash,
        lastValidBlockHeight: latestBlockhash.lastValidBlockHeight,
      });

      const nextBalance = await connection.getBalance(publicKey);
      setBalance(nextBalance / LAMPORTS_PER_SOL);

      setMessage(`Transfer success: ${signature}`);
    } catch (error) {
      console.error(error);
      setMessage("Transfer failed.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
          <h1 className="text-3xl font-bold">Solana Devnet Demo</h1>
          <p className="mt-2 text-sm text-slate-400">
            Connect Phantom, check balance, request airdrop, and send SOL.
          </p>

          <div className="mt-6">
            <WalletMultiButton />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Wallet Info</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p>Connected: {connected ? "Yes" : "No"}</p>
            <p>Address: {shortAddress}</p>
            <p>Balance: {balance ?? "Not loaded"} SOL</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={handleGetBalance}
              className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-slate-900"
            >
              Get Balance
            </button>
            <button
              onClick={handleAirdrop}
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm"
            >
              Airdrop 1 SOL
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Send SOL</h2>

          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Recipient Address
              </label>
              <input
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Enter recipient public key"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Amount (SOL)
              </label>
              <input
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.01"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none"
              />
            </div>

            <button
              onClick={handleSendSol}
              className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-black"
            >
              Send
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-300">
          <strong>Status:</strong>
          <p className="mt-2 break-all">{message || "Idle"}</p>
        </div>
      </div>
    </main>
  );
}
