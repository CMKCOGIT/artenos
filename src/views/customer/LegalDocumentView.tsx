import React from 'react';
import { FileText, ShieldCheck } from 'lucide-react';
import { useMarketplace } from '../../store/marketplaceStore';
import termosHtml from '../../content/legal/termos.html?raw';
import privacidadeHtml from '../../content/legal/privacidade.html?raw';

type LegalDocument = 'termos' | 'privacidade';

const DOCUMENTS: Record<LegalDocument, { title: string; subtitle: string; html: string }> = {
  termos: {
    title: 'Termos e Condições de Uso',
    subtitle: 'Regras comerciais e operacionais da plataforma Artenós',
    html: termosHtml,
  },
  privacidade: {
    title: 'Política de Privacidade',
    subtitle: 'Versão 08.12.2026 · Tratamento de dados pessoais conforme a LGPD',
    html: privacidadeHtml,
  },
};

export const LegalDocumentView: React.FC<{ document: LegalDocument }> = ({ document }) => {
  const { navigate } = useMarketplace();
  const doc = DOCUMENTS[document];
  const Icon = document === 'termos' ? FileText : ShieldCheck;

  // Links internos (ex.: "#/privacidade") usam a navegação da plataforma.
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    const anchor = (event.target as HTMLElement).closest('a');
    const href = anchor?.getAttribute('href');
    if (href?.startsWith('#/')) {
      event.preventDefault();
      navigate(href.slice(1));
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-xl bg-[#F8EFE9] text-[#8E3E19]">
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-[#2D241E]">{doc.title}</h1>
          <p className="text-xs text-[#6B5A4E]">{doc.subtitle}</p>
        </div>
      </div>

      <div className="flex gap-2 text-xs">
        <button
          onClick={() => navigate('/termos')}
          className={`px-3 py-1.5 rounded-full border cursor-pointer ${document === 'termos' ? 'bg-[#8E3E19] text-white border-[#8E3E19]' : 'border-[#EDE5D8] text-[#6B5A4E] hover:bg-white'}`}
        >
          Termos de Uso
        </button>
        <button
          onClick={() => navigate('/privacidade')}
          className={`px-3 py-1.5 rounded-full border cursor-pointer ${document === 'privacidade' ? 'bg-[#8E3E19] text-white border-[#8E3E19]' : 'border-[#EDE5D8] text-[#6B5A4E] hover:bg-white'}`}
        >
          Privacidade & LGPD
        </button>
      </div>

      <article
        className="legal-doc bg-white border border-[#EDE5D8] rounded-2xl p-5 sm:p-8"
        onClick={handleClick}
        dangerouslySetInnerHTML={{ __html: doc.html }}
      />
    </div>
  );
};
