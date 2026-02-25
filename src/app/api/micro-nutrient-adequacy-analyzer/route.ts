import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ input: z.string().min(1), options: z.record(z.any()).optional() });

// Weekly RDIs (daily * 7): B12 mcg, iron mg, magnesium mg
const RDI = { B12: 16.8, iron: 126, magnesium: 2240 };

// Heuristic nutrient database (per 100g)
const NUTRIENTS: Record<string, {B12:number, iron:number, magnesium:number}> = {
  beef: {B12:2.6, iron:2.6, magnesium:21}, chicken: {B12:0.3, iron:1, magnesium:25},
  fish: {B12:5, iron:1.2, magnesium:30}, salmon: {B12:4.8, iron:0.8, magnesium:29},
  tuna: {B12:10, iron:1.3, magnesium:42}, egg: {B12:1.1, iron:1.2, magnesium:12},
  yogurt: {B12:0.5, iron:0.1, magnesium:11}, milk: {B12:0.4, iron:0.03, magnesium:11},
  cheese: {B12:1.5, iron:0.2, magnesium:20}, spinach: {B12:0, iron:2.7, magnesium:79},
  lentil: {B12:0, iron:6.5, magnesium:36}, bean: {B12:0, iron:5.1, magnesium:140},
  tofu: {B12:0, iron:5.4, magnesium:30}, oats: {B12:0, iron:4.7, magnesium:177},
  cereal: {B12:6, iron:18, magnesium:80}, nut: {B12:0, iron:6.7, magnesium:292},
  rice: {B12:0, iron:0.8, magnesium:25}, bread: {B12:0, iron:3.6, magnesium:76},
  banana: {B12:0, iron:0.3, magnesium:27}
};

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input", code: "VALIDATION_ERROR" }, { status: 400 });
  
  const text = parsed.data.input.toLowerCase();
  const totals = { B12: 0, iron: 0, magnesium: 0 };
  
  Object.entries(NUTRIENTS).forEach(([food, vals]) => {
    const matches = text.match(new RegExp(`\\b${food}s?\\b`, "g"));
    if (matches) {
      const portions = matches.length * 1.5; // assume 150g avg serving
      totals.B12 += portions * vals.B12;
      totals.iron += portions * vals.iron;
      totals.magnesium += portions * vals.magnesium;
    }
  });
  
  const pct = {
    B12: Math.round((totals.B12 / RDI.B12) * 100),
    iron: Math.round((totals.iron / RDI.iron) * 100),
    magnesium: Math.round((totals.magnesium / RDI.magnesium) * 100)
  };
  
  const deficiencies = [];
  if (pct.B12 < 80) deficiencies.push({ nutrient: "B12", severity: pct.B12 < 50 ? "high" : "moderate", current: Math.round(totals.B12), target: RDI.B12 });
  if (pct.iron < 80) deficiencies.push({ nutrient: "iron", severity: pct.iron < 50 ? "high" : "moderate", current: Math.round(totals.iron), target: RDI.iron });
  if (pct.magnesium < 80) deficiencies.push({ nutrient: "magnesium", severity: pct.magnesium < 50 ? "high" : "moderate", current: Math.round(totals.magnesium), target: RDI.magnesium });
  
  return NextResponse.json({
    result: { weeklyIntake: totals, rdiPercentages: pct, deficiencies, status: deficiencies.length ? "deficient" : "adequate" },
    metadata: { analyzedFoods: Object.keys(NUTRIENTS).filter(f => text.includes(f)), threshold: "80%" }
  });
}