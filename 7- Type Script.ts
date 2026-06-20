'use client';

import { useState, useMemo } from 'react';
import { useFilteredDocuments } from '@/application/store/useFiscalStore';
import { TaxAnalyzerService } from '@/application/services/TaxAnalyzerService';
import CompanySelector from '@/components/ui/CompanySelector';

export default function ReportsPage() {
  const documents = useFilteredDocuments();
  const [docTypeFilter, setDocTypeFilter] = useState<string>('ALL');
  const [searchProvider, setSearchProvider] = useState<string>('');
  const [cfopFilter, setCfopFilter] = useState<string>('');

  const allInconformes = useMemo(() => TaxAnalyzerService.getInconformes(documents) || [], [documents]);

  const filteredInconformes = useMemo(() => {
    return allInconformes.filter((doc: any) => {
      const matchType = docTypeFilter === 'ALL' || doc.document_type === docTypeFilter;
      const providerName = doc.issuer?.name?.toLowerCase() || '';
      const providerCnpj = doc.issuer?.cnpj_cpf || '';
      const matchProvider = searchProvider === '' || providerName.includes(searchProvider.toLowerCase()) || providerCnpj.includes(searchProvider);
      const matchCfop = cfopFilter === '' || doc.items?.some((item: any) => String(item.cfop).includes(cfopFilter));
      return matchType && matchProvider && matchCfop;
    });
  }, [allInconformes, docTypeFilter, searchProvider, cfopFilter]);

  return (
    <div style={{ padding: '24px', fontFamily: 'var(--font-outfit)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Análise de Conformidade</h2>
          <p style={{ color: '#666' }}>Filtros avançados e identificação de inconsistências RTC por escopo isolado.</p>
        </div>
        <CompanySelector />
      </div>
      {/* Aqui entra a sua listagem estilizada consumindo a variável filteredInconformes */}
    </div>
  );
}