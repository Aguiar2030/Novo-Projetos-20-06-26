import { create } from 'zustand';

export interface FiscalDocument {
  access_key: string;
  document_type: 'NFE' | 'NFCE' | 'CTE' | 'NFSE';
  issue_date: string;
  total_value: number;
  direction: 'INBOUND' | 'OUTBOUND';
  declarant_cnpj: string;
  issuer: { name: string; cnpj_cpf: string };
  recipient: { name: string; cnpj_cpf: string };
  items: any[];
}

interface FiscalState {
  documents: FiscalDocument[];
  selectedCnpj: string | 'ALL';
  availableCnpjs: string[];
  settings: { regime?: string };
  setDocuments: (docs: FiscalDocument[]) => void;
  setSelectedCnpj: (cnpj: string | 'ALL') => void;
  clearSession: () => void;
}

export const useFiscalStore = create<FiscalState>((set, get) => ({
  documents: [],
  selectedCnpj: 'ALL',
  availableCnpjs: [],
  settings: { regime: 'Simples Nacional' },

  setDocuments: (docs) => {
    const cnpjs = Array.from(new Set(docs.map(d => d.declarant_cnpj)));
    set({ 
      documents: docs, 
      availableCnpjs: cnpjs,
      selectedCnpj: get().selectedCnpj === 'ALL' || cnpjs.includes(get().selectedCnpj) ? get().selectedCnpj : 'ALL'
    });
  },

  setSelectedCnpj: (cnpj) => set({ selectedCnpj: cnpj }),
  clearSession: () => set({ documents: [], selectedCnpj: 'ALL', availableCnpjs: [] })
}));

export const useFilteredDocuments = () => {
  const { documents, selectedCnpj } = useFiscalStore();
  if (selectedCnpj === 'ALL') return documents;
  return documents.filter(doc => doc.declarant_cnpj === selectedCnpj);
};