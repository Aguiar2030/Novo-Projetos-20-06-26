import { FiscalDocument } from "@/application/store/useFiscalStore";

export class AiContextService {
  /**
   * Constrói e higieniza o payload textual para o Gemini com base rígida no isolamento multi-empresa
   */
  public static buildContext(
    documents: FiscalDocument[], 
    settings: any, 
    selectedCnpj: string | 'ALL'
  ): string {
    const scopeDocuments = selectedCnpj === 'ALL' 
      ? documents 
      : documents.filter(doc => doc.declarant_cnpj === selectedCnpj);

    if (scopeDocuments.length === 0) {
      return "Nenhum documento disponível para o escopo selecionado.";
    }

    const totalInbound = scopeDocuments
      .filter(d => d.direction === 'INBOUND')
      .reduce((acc, d) => acc + d.total_value, 0);

    const totalOutbound = scopeDocuments
      .filter(d => d.direction === 'OUTBOUND')
      .reduce((acc, d) => acc + d.total_value, 0);

    // REGRA DE OURO DE PRIVACIDADE: Omissão de dados corporativos brutos e chaves reais
    let contextText = `--- CONTEXTO DE ANÁLISE TRIBUTÁRIA (RTC 2026) ---\n`;
    contextText += `Escopo da Análise: ${selectedCnpj === 'ALL' ? 'Consolidado (Multi-empresas)' : 'Empresa Individual (Isolada)'}\n`;
    contextText += `Regime Informado do Declarante: ${settings.regime || 'Não Informado'}\n`;
    contextText += `Volume de Documentos no Escopo: ${scopeDocuments.length} arquivos processados.\n`;
    contextText += `Total de Entradas (Inbound): R$ ${totalInbound.toFixed(2)}\n`;
    contextText += `Total de Saídas (Outbound): R$ ${totalOutbound.toFixed(2)}\n`;
    
    return contextText;
  }
}