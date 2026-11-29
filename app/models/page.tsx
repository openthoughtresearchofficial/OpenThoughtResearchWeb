import { Metadata } from 'next'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import Link from 'next/link'
import { RealtimeProjects, Project } from '@/components/sections/realtime-projects'

export const metadata: Metadata = {
  title: 'Models — Open Thought Research',
  description: 'Active computational models and future perspectives from Open Thought Research, including MathTok, Mathematics of Ethics, and Transformer Tem.',
}

const initialProjects: Project[] = [
  // ── MODELS ─────────────────────────────────────────────────────────────
  {
    id: 'mathtok',
    number: '01',
    category: 'Models',
    status: 'Active Investigation',
    title: 'MathTok: Specialized Tokenization & Symbolic Reasoning Model',
    url: 'https://github.com/openthoughtresearchofficial/MathTok',
    description: 'Designing syntax-aware tokenization architectures and autoregressive representations specialized for mathematical expressions, algebraic structures, and formal proofs without textual fragmentation.',
    focus: [
      'Native Mathematical Syntax Tokenization',
      'Abstract Syntax Tree (AST) Embeddings',
      'Symbolic & Algebraic Decomposition',
      'Proof-State Autoregressive Generation',
      'Formal Verification Loop Integration',
    ],
    research_question: 'How can neural language models overcome token fragmentation in mathematical expressions through structured, syntax-aware symbolic representations?',
    conceptual_motivation: 'Standard subword tokenizers (e.g. BPE, WordPiece) arbitrarily fragment numbers, operators, and mathematical variables, degrading arithmetic precision and severing semantic dependencies in formal mathematical proofs.',
    methodological_direction: 'Constructing a dual-stream tokenizer combining formal context-free grammars for mathematical syntax with continuous vector embeddings for symbolic operators and relational trees.',
    open_problems: 'Differentiable alignment between continuous token latent spaces and discrete proof-step syntax trees across interactive theorem provers (Lean 4, Isabelle).',
  },

  // ── FUTURE PERSPECTIVES ────────────────────────────────────────────────
  {
    id: 'math-ethics',
    number: '02',
    category: 'Future Perspectives',
    status: 'In-Process',
    title: 'Mathematics of Ethics',
    description: 'Formulating mathematical foundations, axiomatic frameworks, and algebraic geometries for normative ethics, value alignment, deontological constraint manifolds, and multi-agent ethical arbitration.',
    focus: [
      'Axiomatic Ethical Formulations',
      'Deontological Constraint Manifolds',
      'Incommensurable Value Geometries',
      'Formal Social Welfare & Arbitration Functors',
    ],
    research_question: 'How can ethical principles and deontological constraints be formulated as rigorous mathematical structures without reducing normative desiderata to utilitarian scalar sums?',
    conceptual_motivation: 'Standard alignment frameworks reduce complex ethical commitments to scalar rewards, obscuring lexicographic moral prohibitions and creating severe vulnerabilities to specification gaming.',
    methodological_direction: 'Developing category-theoretic and poset-based models of ethical constraints, preserving non-negotiable boundaries through topological barrier invariants.',
    open_problems: 'Resolving incommensurable ethical dilemmas across resource-bounded multi-agent environments with non-stationary dynamics.',
  },
  {
    id: 'transformer-tem',
    number: '03',
    category: 'Future Perspectives',
    status: 'In-Process',
    title: 'Transformer Tem',
    description: 'Investigating temporal event modeling, topological state memory, and recurrent relational inductive biases within transformer architectures for long-horizon structured reasoning.',
    focus: [
      'Temporal Event Modeling (TEM)',
      'Topological State Memory & Recurrence',
      'Long-Horizon Relational Abstractions',
      'Structured Latent Transition Dynamics',
    ],
    research_question: 'How can transformer attention mechanisms incorporate persistent topological and temporal state dynamics to maintain coherent reasoning across extended horizons?',
    conceptual_motivation: 'Standard transformers exhibit attention dilution and state drift over extended sequences; integrating structured temporal-relational memory inductive biases provides stable causal grounding.',
    methodological_direction: 'Synthesizing transformer self-attention with temporal-state transition operators and continuous latent memory manifolds.',
    open_problems: 'Maintaining linear computational complexity during continuous temporal update steps across open-ended context sequences.',
  },
]

export default function ModelsPage() {
  return (
    <>
      <Navigation />
      <main className="bg-black text-white pt-24">
        {/* Hero */}
        <section className="py-32 px-8 md:px-16 lg:px-24">
          <div className="max-w-[1800px] mx-auto space-y-8">
            <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
              Investigations & Architectures
            </div>
            <h1 className="text-[4rem] md:text-[6rem] lg:text-[8rem] leading-[0.9] font-light tracking-tight">
              Models
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-4xl font-light leading-relaxed">
              Our research develops native computational architectures and foundational reasoning systems.
              Featuring our active model <strong>MathTok</strong> alongside our future perspectives in
              <strong> Mathematics of Ethics</strong> and <strong>Transformer Tem</strong>.
            </p>
          </div>
        </section>

        {/* Realtime Component */}
        <section className="pb-32 px-8 md:px-16 lg:px-24">
          <RealtimeProjects initialProjects={initialProjects} />
        </section>

        {/* CTA */}
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-900">
          <div className="max-w-[1800px] mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">
              Interested in Collaboration?
            </h2>
            <p className="text-gray-400 font-light max-w-xl mx-auto text-sm">
              We welcome dialogue with researchers working on formal reasoning, tokenization models,
              and foundations of intelligence.
            </p>
            <div>
              <Link
                href="https://github.com/openthoughtresearchofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-light tracking-wider text-gray-400 hover:text-white transition-colors border-b border-gray-800 hover:border-white pb-1"
              >
                View Research Repositories on GitHub →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
