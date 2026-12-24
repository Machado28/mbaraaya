

import { checkDatabaseHealth } from '@/lib/db';

const DOCUMENT_CARDS = [
  {
    title: 'Controlo Entradas e Saídas Geral',
    endpoint: 'POST /api/documents/controlo-geral',
    builder: 'ControloGeralWorkbookBuilder',
    source: 'CONTROLO ENTRADAS E SAIDAS GERAL DEZEMBRO.xlsx',
    accent: 'border-amber-400 bg-amber-50/40',
    details: '33 motorizadas + 10 motores, blocos diários lado a lado, carry-forward automático e totais por unidade (STOCK, TANDU-FAR, MADEIRA).',
  },
  {
    title: 'Gestão Mensal — Madeira',
    endpoint: 'POST /api/documents/gestao-unidade',
    builder: 'GestaoUnidadeWorkbookBuilder',
    source: 'MADEIRA DEZEMBRO.xlsx',
    accent: 'border-sky-800 bg-sky-50/40',
    details: '8 abas completas (Dashboard, Vendas, Estoque, Metas, Despesas 5 col., Vendedores, Relatório Mensal, Instruções) com formatação condicional e validações.',
  },
  {
    title: 'Gestão Mensal — Tandu-Far',
    endpoint: 'POST /api/documents/gestao-unidade',
    builder: 'GestaoUnidadeWorkbookBuilder',
    source: 'TANDU-FAR DEZEMBRO.xlsx',
    accent: 'border-blue-700 bg-blue-50/40',
    details: 'Mesma classe reutilizável com perfil TANDU-FAR (aba Despesas 6 col. com Categoria e fórmula ajustada para Despesas!D:D).',
  },
  {
    title: 'Relatório Mensal — Madeira',
    endpoint: 'POST /api/documents/relatorio-mensal',
    builder: 'RelatorioMensalWorkbookBuilder',
    source: 'RELATÓRIO MENSAL MADEIRA.xlsx',
    accent: 'border-emerald-600 bg-emerald-50/40',
    details: 'Layout verde (#00B050), cabeçalho de impressão oficial, 5 blocos semanais, fórmulas E-F, subtotais semanais e GERAL.',
  },
  {
    title: 'Relatório Mensal — Tandu-Far',
    endpoint: 'POST /api/documents/relatorio-mensal',
    builder: 'RelatorioMensalWorkbookBuilder',
    source: 'RELATÓRIO MENSAL TANDU-FAR.xlsx',
    accent: 'border-indigo-500 bg-indigo-50/40',
    details: 'Mesma classe reutilizável com paleta azul suave (#B4C6E7 / #8EA9DB) e cabeçalho oficial UNIDADE: TANDU-FAR.',
  },
] as const;

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const dbHealth = await checkDatabaseHealth();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-10 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1f4e78]">
            MBARAYA COMÉRCIO E SERVIÇOS, LDA
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Setup &amp; Gerador Oficial de Excel
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Next.js + TailwindCSS + PostgreSQL (`mbaraya`) com classes Clean Code reutilizáveis.
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
            dbHealth.ok
              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
              : 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
          }`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              dbHealth.ok ? 'bg-emerald-500' : 'bg-rose-500'
            }`}
          />
          PostgreSQL ({dbHealth.database}): {dbHealth.ok ? 'Conectado' : 'Offline'}
        </div>
      </header>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {DOCUMENT_CARDS.map((card) => (
          <article
            key={card.title}
            className={`rounded-xl border-l-4 border border-slate-200 bg-white p-5 shadow-sm ${card.accent}`}
          >
            <h2 className="text-base font-semibold text-slate-900">{card.title}</h2>
            <p className="mt-2 text-xs text-slate-600">{card.details}</p>
            <dl className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
              <div>
                <dt className="font-semibold text-slate-500">Origem</dt>
                <dd className="font-mono text-slate-800">{card.source}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Classe</dt>
                <dd className="font-mono text-[#1f4e78]">{card.builder}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Endpoint</dt>
                <dd className="font-mono text-slate-700">{card.endpoint}</dd>
              </div>
            </dl>
          </article>
        ))}
      </section>
    </main>
  );
}
