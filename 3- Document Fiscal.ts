import { FiscalDocument } from "@/application/store/useFiscalStore";

export interface FiscalItemEnriched {
  cfop: string;
  originalCfop: string;
  direction: "INBOUND" | "OUTBOUND";
  vIBS: number;
  vCBS: number;
}

export class TaxAnalyzerService {
  /**
   * BUGFIX: Normaliza CFOPs brutos de saída gravados no XML do fornecedor para a perspectiva de entrada
   */
  public static enrichItem(item: any, direction: "INBOUND" | "OUTBOUND"): FiscalItemEnriched {
    const rawCfop = String(item.CFOP || item.cfop || "");
    let calibratedCfop = rawCfop;

    if (direction === "INBOUND") {
      if (rawCfop.startsWith("5")) calibratedCfop = "1" + rawCfop.substring(1);
      else if (rawCfop.startsWith("6")) calibratedCfop = "2" + rawCfop.substring(1);
      else if (rawCfop.startsWith("7")) calibratedCfop = "3" + rawCfop.substring(1);
    }

    return {
      direction,
      originalCfop: rawCfop,
      cfop: calibratedCfop,
      vIBS: Number(item.vIBS || 0),
      vCBS: Number(item.vCBS || 0)
    };
  }

  /**
   * Avalia e retorna documentos inconsistentes sem destaque de IBS/CBS por fornecedores RPA em 2026
   */
  public static getInconformes(documents: FiscalDocument[]): FiscalDocument[] {
    return documents.filter(doc => {
      const isIncoming = doc.direction === 'INBOUND';
      const hasNoTax = doc.items.reduce((acc, item) => acc + (Number(item.vIBS) + Number(item.vCBS)), 0) === 0;
      return isIncoming && hasNoTax;
    });
  }
}