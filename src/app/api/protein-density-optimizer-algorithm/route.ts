import { NextResponse } from 'next/server';
import { z } from 'zod';

const requestSchema = z.object({
  input: z.string().min(1),
  options: z.record(z.any()).optional()
});

// TODO: replace with DB
const highDensityAdditions = [
  { id: "1", name: "Chicken Breast (100g)", protein: 31, calories: 165, density: 18.8 },
  { id: "2", name: "Egg Whites (3 large)", protein: 11, calories: 52, density: 21.2 },
  { id: "3", name: "Whey Isolate (30g)", protein: 25, calories: 100, density: 25.0 },
  { id: "4", name: "Tuna (100g)", protein: 26, calories: 116, density: 22.4 },
  { id: "5", name: "Greek Yogurt 0% (200g)", protein: 20, calories: 120, density: 16.7 }
];

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request body", code: "VALIDATION_ERROR" }, { status: 400 });
  }

  let recipes: Array<{ name?: string; protein: number; calories: number }>;
  try {
    const raw = JSON.parse(parsed.data.input);
    if (!Array.isArray(raw)) throw new Error();
    recipes = raw.filter(r => typeof r.protein === 'number' && typeof r.calories === 'number' && r.calories > 0);
  } catch {
    return NextResponse.json({ error: "Input must be valid JSON array of recipes", code: "PARSE_ERROR" }, { status: 400 });
  }

  const ranked = recipes.map(r => ({
    name: r.name || 'Unnamed',
    protein: r.protein,
    calories: r.calories,
    proteinPer100Cal: (r.protein / r.calories) * 100
  })).sort((a, b) => b.proteinPer100Cal - a.proteinPer100Cal);

  const currentProtein = ranked.reduce((sum, r) => sum + r.protein, 0);
  const targetMin = 60, targetMax = 80;
  const deficit = Math.max(0, targetMin - currentProtein);

  const suggestions = deficit > 0 
    ? highDensityAdditions
        .sort((a, b) => b.density - a.density)
        .slice(0, 3)
        .map(item => ({ ...item, portionsNeeded: Math.ceil(deficit / item.protein) }))
    : [];

  return NextResponse.json({
    result: {
      rankedRecipes: ranked,
      currentProtein,
      targetRange: `${targetMin}-${targetMax}g`,
      deficit,
      suggestions
    },
    metadata: { processedAt: new Date().toISOString(), recipeCount: ranked.length }
  });
}