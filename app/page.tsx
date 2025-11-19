import Header from '@/components/Header'
import Bio from '@/components/Bio'
import Publications from '@/components/Publications'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="container">
      <Header />
      <main className="main-content">
        <Bio />
        <Publications />
      </main>
      <Footer />
    </div>
  )
}

