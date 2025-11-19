const publications = [
  {
    title: "Pico: A Modular Framework for Hypothesis-Driven Small Language Model Research",
    authors: "Richard Diehl Martinez, David Demitri Africa, Yuval Weiss, Suchir Salhan, Ryan Daniels, Paula Buttery",
    venue: "EMNLP 2025 (System Demonstrations)",
    venueType: "Conference",
    description: "Building language models (LMs), especially small and medium ones, remains more art than science. We introduce Pico, a lightweight, modular framework that enables systematic, hypothesis-driven research for small and medium-scale language model development with reproducible experimentation.",
    link: "https://aclanthology.org/2025.emnlp-demos.22/"
  },
  {
    title: "Investigating ReLoRA: Effects on the Learning Dynamics of Small Language Models",
    authors: "Yuval Weiss, David Demitri Africa, Paula Buttery, Richard Diehl Martinez",
    venue: "BlackboxNLP 2025",
    venueType: "Workshop",
    description: "We investigate whether ReLoRA, a parameter-efficient method that works well for large language models, is beneficial for small language models. Our analysis reveals insights about rank deficiency and learning dynamics in smaller models.",
    link: "https://aclanthology.org/2025.blackboxnlp-1.9/"
  },
  {
    title: "Meta-Pretraining for Zero-Shot Cross-Lingual Named Entity Recognition in Low-Resource Philippine Languages",
    authors: "David Demitri Africa, Suchir Salhan, Yuval Weiss, Paula Buttery, Richard Diehl Martinez",
    venue: "MRL 2025",
    venueType: "Workshop",
    description: "We explore whether small decoder LMs can be pretrained to adapt quickly and transfer zero-shot to languages unseen during pretraining. Using MAML with Tagalog and Cebuano, we achieve significant improvements in zero-shot named entity recognition.",
    link: "https://aclanthology.org/2025.mrl-main.8/"
  },
  {
    title: "Mitigating Frequency Bias and Anisotropy in Language Model Pre-Training with Syntactic Smoothing",
    authors: "Richard Diehl Martinez, Zebulon Goriely, Andrew Caines, Paula Buttery, Lisa Beinborn",
    venue: "EMNLP 2024",
    venueType: "Conference",
    description: "Language models over-rely on token frequency during pre-training, leading to poor generalization for infrequent tokens and anisotropic representations. Our method, Syntactic Smoothing, induces a syntactic prior to improve model performance on rare tokens and reduce anisotropy.",
    link: "https://aclanthology.org/2024.emnlp-main.344/"
  },
  {
    title: "Tending Towards Stability: Convergence Challenges in Small Language Models",
    authors: "Richard Diehl Martinez, Pietro Lesci, Paula Buttery",
    venue: "EMNLP Findings 2024",
    venueType: "Conference",
    description: "Smaller language models struggle to converge as efficiently as larger ones, especially in later training stages. Our analysis of the Pythia model suite investigates how the effective rank of parameters impacts convergence dynamics across model sizes.",
    link: "https://aclanthology.org/2024.findings-emnlp.187/"
  },
  // Not published yet
  // {
  //   title: "SumTablets: A Transliteration Dataset of Sumerian Tablets",
  //   authors: "Cole Simmons, Richard Diehl Martinez, Dan Jurafsky",
  //   venue: "ACL Workshop 2024",
  //   venueType: "Workshop",
  //   description: "SumTablets offers the largest collection of Unicode glyph–transliteration pairs for Sumerian cuneiform tablets, enabling NLP techniques for transliteration with nearly 7 million glyphs across 91,606 tablets. Released as a Hugging Face Dataset.",
  //   link: "https://aclanthology.org/2024.ml4al-1.20/"
  // },
  {
    title: "CLIMB: Curriculum Learning for Infant-inspired Model Building",
    authors: "Richard Diehl Martinez, Hope McGovern, Zebulon Goriely, Christopher Davis, Andrew Caines, Paula Buttery, Lisa Beinborn",
    venue: "CoNNL 2023 (Best Paper)",
    venueType: "Conference",
    description: "Our CLIMB model, built for the BabyLM Challenge, uses cognitively-inspired curriculum learning to improve small language model training. We explore vocabulary, data, and objective curricula to enhance linguistic generalization capabilities.",
    link: "https://aclanthology.org/2023.conll-babylm.10/"
  },
  {
    title: "Attention-based Contextual Language Model Adaptation for Speech Recognition",
    authors: "Richard Diehl Martinez, Scott Novotney, Ivan Bulyko, Ariya Rastrow, Andreas Stolcke, Ankur Gandhe",
    venue: "ACL 2021",
    venueType: "Conference",
    description: "We introduce a contextual attention mechanism for language models in speech recognition, incorporating non-linguistic data like utterance time. Our model outperforms conventional LMs, reducing perplexity by 9.0% in long-tail utterances.",
    link: "https://aclanthology.org/2021.findings-acl.175/"
  },
  {
    title: "Automatically Neutralizing Subjective Bias in Text",
    authors: "Reid Pryzant, Richard Diehl Martinez, Nathan Dass, Sadao Kurohashi, Dan Jurafsky, Diyi Yang",
    venue: "AAAI 2020",
    venueType: "Conference",
    description: "We present the first dataset for automatically neutralizing subjective bias in text, sourced from Wikipedia edits. Our BERT-based models achieve strong performance in identifying and neutralizing biased language across four domains.",
    link: "https://arxiv.org/abs/1911.09709"
  }
]

export default function Publications() {
  return (
    <section className="publications-section">
      <h2 className="section-title">Select Publications</h2>
      <div className="publications-grid">
        {publications.map((pub, index) => (
          <a 
            key={index}
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            className="publication-card-link"
          >
            <article className="publication-card">
              <h3 className="publication-title">{pub.title}</h3>
              <p className="publication-authors">{pub.authors}</p>
              <p className="publication-venue">
                <strong>{pub.venueType}:</strong> {pub.venue}
              </p>
              <p className="publication-description">{pub.description}</p>
              <span className="publication-link-text">
                Read Paper →
              </span>
            </article>
          </a>
        ))}
      </div>
    </section>
  )
}

