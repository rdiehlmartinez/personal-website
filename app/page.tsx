import Image from 'next/image'

const links = [
  { label: 'Email', href: 'mailto:richarddiehl@gmail.com' },
  { label: 'Resume', href: '/Resume.pdf' },
  { label: 'GitHub', href: 'https://github.com/rdiehlmartinez' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/richard-diehl-martinez-9a4a26a8/',
  },
  {
    label: 'Scholar',
    href: 'https://scholar.google.com/citations?hl=en&user=E9HDYC4AAAAJ',
  },
]

export default function Home() {
  return (
    <main className="page">
      <section className="sheet" aria-labelledby="name">
        <div className="portraitWrap">
          <Image
            src="/profile.jpg"
            alt="Richard Diehl Martinez"
            width={4284}
            height={5712}
            className="portrait"
            priority
          />
        </div>

        <div className="content">
          <p className="role">Member of Technical Staff at Samaya AI</p>
          <h1 id="name">Richard Diehl Martinez</h1>

          <div className="copy">
            <p>
              I currently develop language models and long-horizon agentic
              systems for financial intelligence at Samaya AI. I believe that
              finance represents one of the last and most challenging frontiers
              of AI.
            </p>

            <p>
              Previously, I got my PhD in Computer Science at Cambridge, worked
              on language modeling at Amazon Alexa, and studied computer science
              at Stanford. My research has generally focused on computationally
              efficient models; you can read my papers on{' '}
              <a
                href="https://scholar.google.com/citations?hl=en&user=E9HDYC4AAAAJ"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Scholar
              </a>
              .
            </p>

            <p>
              I also host{' '}
              <a
                href="https://pretrained.fm/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pretrained FM
              </a>
              , a podcast about modern language models, and maintain{' '}
              <a
                href="https://picolm.io"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pico
              </a>
              , an open-source pre-training framework for fast and reproducible
              language model research.
            </p>
          </div>

          <nav className="links" aria-label="Links">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  link.href.startsWith('http') ? 'noopener noreferrer' : undefined
                }
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>
    </main>
  )
}
