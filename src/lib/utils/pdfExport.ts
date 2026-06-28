import type { AnalysisResult } from "@/types";

export async function exportToPDF(result: AnalysisResult): Promise<void> {
  // Dynamically import jsPDF to avoid SSR issues
  const { default: jsPDF } = await import("jspdf");

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pw = doc.internal.pageSize.getWidth();
  let y = 20;

  const addLine = (text: string, opts?: { size?: number; bold?: boolean; color?: [number, number, number]; indent?: number }) => {
    doc.setFontSize(opts?.size ?? 11);
    doc.setFont("helvetica", opts?.bold ? "bold" : "normal");
    if (opts?.color) doc.setTextColor(...opts.color);
    else doc.setTextColor(30, 30, 60);
    const x = opts?.indent ?? 20;
    const lines = doc.splitTextToSize(text, pw - x - 20);
    doc.text(lines, x, y);
    y += (lines.length * ((opts?.size ?? 11) * 0.4)) + 3;
    if (y > 270) { doc.addPage(); y = 20; }
  };

  const separator = () => {
    doc.setDrawColor(200, 200, 230);
    doc.line(20, y, pw - 20, y);
    y += 6;
  };

  // Header
  doc.setFillColor(15, 15, 40);
  doc.rect(0, 0, pw, 35, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("InvestIQ Research Report", 20, 18);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`${result.companyName} · ${new Date(result.analyzedAt).toLocaleDateString()}`, 20, 27);
  y = 45;

  // Recommendation
  const rec = result.decision?.recommendation ?? "N/A";
  const conf = result.decision?.confidence ?? 0;
  addLine("INVESTMENT RECOMMENDATION", { size: 14, bold: true, color: [79, 110, 247] });
  addLine(`${rec} — Confidence: ${conf}%`, { size: 16, bold: true, color: rec === "INVEST" ? [22, 163, 74] : rec === "PASS" ? [220, 38, 38] : [234, 179, 8] });
  separator();

  // Reasoning
  if (result.decision?.reasoning) {
    addLine("Reasoning", { size: 13, bold: true });
    addLine(result.decision.reasoning);
    y += 4;
  }

  // Company overview
  if (result.research) {
    separator();
    addLine("Company Overview", { size: 13, bold: true });
    addLine(`${result.research.companyName} (${result.research.ticker ?? "—"}) · ${result.research.industry}`);
    addLine(result.research.description ?? "");
    addLine(`Market Cap: ${result.research.marketCap ?? "—"}  |  Revenue: ${result.research.revenue ?? "—"}  |  Employees: ${result.research.employees ?? "—"}`);
    y += 4;
  }

  // Scorecard
  if (result.decision?.scoreCard) {
    separator();
    addLine("Investment Scorecard", { size: 13, bold: true });
    const sc = result.decision.scoreCard;
    const dims = [
      ["Financial Health", sc.financialHealth], ["Growth", sc.growth],
      ["Profitability", sc.profitability], ["Market Position", sc.marketPosition],
      ["Valuation", sc.valuation], ["Risk Score", sc.risk],
    ] as [string, number][];
    dims.forEach(([label, score]) => addLine(`${label}: ${score}/100`, { indent: 25 }));
    addLine(`OVERALL: ${sc.total}/100`, { bold: true });
    y += 4;
  }

  // Strengths
  if (result.decision?.strengths.length) {
    separator();
    addLine("Key Strengths", { size: 13, bold: true });
    result.decision.strengths.forEach((s) => addLine(`• ${s}`, { indent: 25 }));
    y += 4;
  }

  // Key Risks
  if (result.decision?.keyRisks.length) {
    separator();
    addLine("Key Risks", { size: 13, bold: true });
    result.decision.keyRisks.forEach((r) => addLine(`• ${r}`, { indent: 25 }));
    y += 4;
  }

  // Long-term outlook
  if (result.decision?.longTermOutlook) {
    separator();
    addLine("Long-Term Outlook", { size: 13, bold: true });
    addLine(result.decision.longTermOutlook);
  }

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`InvestIQ AI Research · Page ${i} of ${pageCount} · For informational purposes only`, pw / 2, 290, { align: "center" });
  }

  doc.save(`InvestIQ_${result.companyName.replace(/\s+/g, "_")}_Report.pdf`);
}
