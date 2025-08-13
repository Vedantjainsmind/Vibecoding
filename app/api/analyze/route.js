export const dynamic = 'force-dynamic';

let cachedData = null;

export async function POST(req) {
  try {
    const form = await req.formData();
    const file = form.get('file');
    const fileName = file?.name || 'Report.pdf';

    // Pretend to analyze
    cachedData = {
      fileName,
      overview: "The company shows solid top-line momentum with stable margins. Risks cluster around SMB churn and input costs, while opportunities exist in pricing, automation, and portfolio focus.",
      opportunities: [
        { label: "Pricing uplift in North America", potential: "High" },
        { label: "Automation in fulfillment", potential: "Medium" },
        { label: "SKU rationalization", potential: "Medium" },
        { label: "Partner-led enterprise sales", potential: "High" }
      ],
      risks: [
        { label: "Input cost volatility", level: "Medium" },
        { label: "Customer churn in SMB", level: "High" },
        { label: "Supply chain bottlenecks", level: "Low" }
      ],
      kpis: [
        { name: "Revenue Growth", value: "12.4%", yoy: "+2.1%" },
        { name: "Gross Margin", value: "49.3%", yoy: "+0.6%" },
        { name: "Opex Ratio", value: "23.1%", yoy: "-0.4%" },
        { name: "Leverage (Debt/Equity)", value: "1.12", yoy: "-0.1" }
      ],
      actions: [
        {
          title: "Pilot a 2% price increase on top 20 SKUs",
          description: "Run a 6-week controlled test across NA with guardrail metrics (conversion, churn). Use value messaging in upsell flows.",
          function: "Strategy", effort: "Low", impact: "High", timeline: "Quarter",
          citations: [{ page: 14, snippet: "Revenue concentration in top SKUs indicates pricing power." }],
          confidence: 0.78
        },
        {
          title: "Automate pick-to-pack in DC #2",
          description: "Introduce robotics in the highest-variance node to reduce handling time by 12–18%. Pair with QA sampling.",
          function: "Operations", effort: "Medium", impact: "High", timeline: "2+ Quarters",
          citations: [{ page: 47, snippet: "Cycle-time variance peaks in DC #2 vs benchmark." }],
          confidence: 0.73
        },
        {
          title: "Consolidate long-tail SKUs by 15%",
          description: "Phase-out lowest-margin SKUs and negotiate MOQs — improves working capital and reduces spoilage.",
          function: "Finance", effort: "Medium", impact: "Medium", timeline: "Quarter",
          citations: [{ page: 58, snippet: "Gross margin drag from long-tail below 12%." }],
          confidence: 0.69
        },
        {
          title: "Stand up partner-led enterprise motions",
          description: "Recruit 3–5 strategic resellers; co-marketing plan and SPIFFs tied to ACV tiers.",
          function: "Marketing", effort: "High", impact: "High", timeline: "2+ Quarters",
          citations: [{ page: 22, snippet: "Enterprise segments show higher LTV and lower churn." }],
          confidence: 0.74
        }
      ],
      sources: ["Annual Report 2024", "Investor Presentation"]
    };

    return new Response(JSON.stringify({ status: 'ok' }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
  }
}

export async function GET() {
  return new Response(JSON.stringify(cachedData || {}), { status: 200 });
}
