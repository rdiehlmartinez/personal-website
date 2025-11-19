export default function Bio() {
  return (
    <section className="bio-section">
      <h1 className="name-title">Richard Diehl Martinez</h1>
      <div className="bio-text">
        <p>
          I am a Research Fellow in Computer Science at the <strong>University of Cambridge</strong>. 
        </p>
        <p>
          I completed my Ph.D. at the <strong>University of Cambridge</strong> as a Gates Scholar. <br />
          Before that, I worked as an Applied Research Scientist at <strong>Amazon Alexa</strong>, focusing on language modeling research. I have a M.S. in Computer Science and a B.S. in Management Science from <strong>Stanford University</strong>.
        </p>
        
        <p>
          Currently, I research pre-training techniques and develop analytical methods to improve the performance
          and efficiency of language models. More broadly, my interests lie at the 
          intersection of machine learning, linguistics, and neuroscience.
        </p>

        <a 
          href="https://picolm.io" 
          target="_blank" 
          rel="noopener noreferrer"
          className="pico-highlight-link"
        >
          <div className="pico-highlight">
            <img src="/pico-logo.png" alt="Pico" className="pico-logo-img" />
            <p>
            Building open-source tools and frameworks for small language model research and development. 
            </p>
          </div>
        </a>
        
        <p className="scholar-links">
          📜{' '}
          <a 
            href="https://scholar.google.com/citations?hl=en&user=E9HDYC4AAAAJ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-link"
          >
            Google Scholar
          </a>
          {' • '}
          🎙️{' '}
          <a 
            href="https://pretrained.fm/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-link"
          >
            Podcast
          </a>
        </p>
      </div>
    </section>
  )
}

