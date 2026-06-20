'use client';

import { useFiscalStore } from '@/application/store/useFiscalStore';

export default function CompanySelector() {
  const { availableCnpjs, selectedCnpj, setSelectedCnpj } = useFiscalStore();

  if (availableCnpjs.length === 0) return null;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-outfit)' }}>
      <label htmlFor="company-select" style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
        Empresa Ativa:
      </label>
      <select
        id="company-select"
        value={selectedCnpj}
        onChange={(e) => setSelectedCnpj(e.target.value)}
        style={{
          padding: '6px 12px',
          borderRadius: '6px',
          border: '1px solid #cbd5e1',
          backgroundColor: '#fff',
          fontSize: '13px',
          fontWeight: '500',
          color: '#1e293b',
          cursor: 'pointer'
        }}
      >
        <option value="ALL">Consolidado (Todas as Empresas)</option>
        {availableCnpjs.map((cnpj) => (
          <option key={cnpj} value={cnpj}>
            CNPJ: {cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5")}
          </option>
        ))}
      </select>
    </div>
  );
}