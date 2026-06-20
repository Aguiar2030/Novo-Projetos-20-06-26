# 🚀 Simples Apuração RTC — Especificação e Código Consolidado
## Versão 3.1.0-beta · Homologada para Vercel
**Data:** Junho/2026 | **Status:** Pronto para Produção

Este documento centraliza todas as lógicas de negócio, segurança, estado global e componentes de interface desenvolvidos e validados nos **Sprints 7 e 8**. Toda a estrutura respeita as regras de isolamento multi-empresa e o empacotamento *slim* profissional pronto para deploy direto na Vercel.

---

## 📂 1. CONFIGURAÇÃO DE INFRAESTRUTURA & SEGURANÇA

### `next.config.ts`
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const supabaseDomain = supabaseUrl ? new URL(supabaseUrl).hostname : "";

    const cspHeader = `
      default-src 'self';
      script-src 'self' 'unsafe-inline' 'unsafe-eval';
      style-src 'self' 'unsafe-inline';
      img-src 'self' blob: data:;
      font-src 'self';
      object-src 'none';
      base-uri 'self';
      form-action 'self';
      frame-ancestors 'none';
      connect-src 'self' ${supabaseDomain ? `https://${supabaseDomain}` : ""} https://*.supabase.co;
      upgrade-insecure-requests;
    `.replace(/\s{2,}/g, ' ').trim();

    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: cspHeader },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
        ],
      },
    ];
  },
};

export default nextConfig;