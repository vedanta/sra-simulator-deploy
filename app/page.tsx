'use client'

import dynamic from 'next/dynamic'

// Dynamically import the simulator to avoid SSR issues with Recharts
const SRASimulator = dynamic(() => import('../components/SRASimulator'), {
  ssr: false,
  loading: () => <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontSize: '18px',
    fontFamily: "'DM Sans', sans-serif"
  }}>Loading SRA Financial Simulator...</div>
})

export default function Home() {
  return (
    <main>
      <SRASimulator />
    </main>
  )
}