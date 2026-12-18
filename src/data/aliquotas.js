/**
 * Alíquotas da Reforma Tributária Brasileira
 * Baseado na LC 214/2025 e PEC 45/2019
 *
 * Fonte: Comitê Gestor do IBS / RFB
 * Alíquota de referência IBS + CBS: 28.0% (teto: 26.5% pela trava legal)
 */

export const ALIQUOTAS_CBS_IBS = {
  CBS: 0.0880,   // 8.8% federal (CBS)
  IBS: 0.1770,   // 17.7% estados + municípios (IBS)
  TETO: 0.265,   // 26.5% trava legal máxima
}

// Alíquotas atuais (regime PIS/Cofins)
export const ALIQUOTAS_PIS_COFINS = {
  // Lucro Presumido (cumulativo)
  LP: { PIS: 0.0065, COFINS: 0.0300 }, // 3.65% total
  // Lucro Real (não-cumulativo, sem créditos)
  LR: { PIS: 0.0165, COFINS: 0.0760 }, // 9.25% total (bruto, sem créditos)
  // Simples Nacional - não usa PIS/Cofins separado
  SN: { PIS: 0, COFINS: 0 },
}

// ISS padrão por município (varia de 2% a 5%)
export const ISS_OPCOES = [
  { label: '2%', value: 0.02 },
  { label: '2,5%', value: 0.025 },
  { label: '3%', value: 0.03 },
  { label: '4%', value: 0.04 },
  { label: '5% (máximo)', value: 0.05 },
]

// ICMS por estado (alíquota interna padrão)
export const ICMS_OPCOES = [
  { label: '12% (exportações/reduzida)', value: 0.12 },
  { label: '17% (padrão maioria dos estados)', value: 0.17 },
  { label: '18% (SP, MG, PR, RS)', value: 0.18 },
  { label: '19% (MA, MT)', value: 0.19 },
  { label: '20% (AM, CE, PE, RJ, SC)', value: 0.20 },
  { label: '22% (PI)', value: 0.22 },
]

/**
 * Coeficiente de transição do IBS por ano
 * IBS cresce gradualmente de 10% (2027) a 100% (2034)
 * Conforme LC 214/2025
 */
export const COEF_IBS = {
  2025: 0,
  2026: 0,       // fase de testes (alíquota simbólica)
  2027: 0.10,
  2028: 0.20,
  2029: 0.30,
  2030: 0.40,
  2031: 0.55,
  2032: 0.70,
  2033: 0.85,
  2034: 1.00,
}

/**
 * Coeficiente de redução do ICMS/ISS por ano
 * Os tributos antigos convivem com o IBS durante a transição.
 * A partir de 2029, começam a ser reduzidos progressivamente.
 */
export const COEF_ICMS_ISS = {
  2025: 1.00,
  2026: 1.00,
  2027: 1.00,  // ICMS/ISS ainda 100% em 2027-2028
  2028: 1.00,
  2029: 5 / 7, // ≈ 71.4%
  2030: 4 / 7, // ≈ 57.1%
  2031: 3 / 7, // ≈ 42.9%
  2032: 2 / 7, // ≈ 28.6%
  2033: 1 / 7, // ≈ 14.3%
  2034: 0,     // extinto
}

/**
 * CBS entra em vigor em 2027 (substitui PIS/Cofins)
 * Em 2026 há alíquota simbólica de 0.9% para testes
 */
export const COEF_CBS = {
  2025: 0,
  2026: 0,    // teste com 0.9%, mas escriturado com crédito (efeito ≈ zero)
  2027: 1.0,
  2028: 1.0,
  2029: 1.0,
  2030: 1.0,
  2031: 1.0,
  2032: 1.0,
  2033: 1.0,
  2034: 1.0,
}

/**
 * Tabela do Simples Nacional - Anexo III (Serviços)
 * Faixas de faturamento acumulado em 12 meses
 */
export const SIMPLES_ANEXO_III = [
  { max: 180000, aliquota: 0.060, deducao: 0 },
  { max: 360000, aliquota: 0.112, deducao: 9360 },
  { max: 720000, aliquota: 0.135, deducao: 17640 },
  { max: 1800000, aliquota: 0.160, deducao: 35640 },
  { max: 3600000, aliquota: 0.210, deducao: 125640 },
  { max: 4800000, aliquota: 0.330, deducao: 648000 },
]

/**
 * Tabela do Simples Nacional - Anexo I (Comércio)
 */
export const SIMPLES_ANEXO_I = [
  { max: 180000, aliquota: 0.040, deducao: 0 },
  { max: 360000, aliquota: 0.073, deducao: 5940 },
  { max: 720000, aliquota: 0.095, deducao: 13860 },
  { max: 1800000, aliquota: 0.107, deducao: 22500 },
  { max: 3600000, aliquota: 0.143, deducao: 87300 },
  { max: 4800000, aliquota: 0.190, deducao: 378000 },
]

export const ANOS_SIMULACAO = [2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034]

export const ANO_ATUAL = 2026
