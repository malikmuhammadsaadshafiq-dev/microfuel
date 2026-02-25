import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  input: z.string().min(1, "Recipe text required"),
  options: z.object({
    scale: z.enum(['1/2', '1/3', 'half', 'third']).optional()
  }).optional()
});

function parseQty(str: string): number {
  if (str.includes('/')) {
    const parts = str.split(' ');
    if (parts.length === 2) return parseInt(parts[0]) + eval(parts[1]);
    return eval(str);
  }
  return parseFloat(str);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0].message, code: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const { input, options } = parsed.data;
  const scale = options?.scale?.includes('3') ? 1/3 : 0.5;
  
  const ingredientRegex = /(\d+(?:\/\d+)?(?:\s+\d+\/\d+)?)\s*(cup|cups|tbsp|tsp|oz|lb|g|kg|ml|l|pound|pounds|ounce|ounces)s?\s+([a-zA-Z\s]+?)(?=\n|$|,|\.)/gi;
  const timeRegex = /(\d+)\s*(minute|minutes|min|hour|hours|hr|hrs)/gi;
  
  const scaledIngredients: string[] = [];
  let match;
  
  while ((match = ingredientRegex.exec(input)) !== null) {
    const qty = parseQty(match[1]);
    const scaledQty = Math.round(qty * scale * 100) / 100;
    const unit = match[2];
    const item = match[3].trim();
    scaledIngredients.push(`${scaledQty} ${unit} ${item}`);
  }
  
  let adjustedTime = '';
  const timeMatch = timeRegex.exec(input);
  if (timeMatch) {
    const val = parseInt(timeMatch[1]);
    const isHour = timeMatch[2].startsWith('hour') || timeMatch[2].startsWith('hr');
    const totalMinutes = isHour ? val * 60 : val;
    const reduction = scale === 0.5 ? 0.75 : 0.6;
    const newMinutes = Math.max(5, Math.round(totalMinutes * reduction));
    adjustedTime = newMinutes >= 60 ? `${Math.floor(newMinutes/60)}h ${newMinutes%60}m` : `${newMinutes} min`;
  }

  return NextResponse.json({
    result: {
      scaledIngredients,
      shoppingList: scaledIngredients,
      cookingTime: adjustedTime || 'Check doneness 5 min early',
      portionScale: scale === 0.5 ? '1/2' : '1/3'
    },
    metadata: {
      originalLength: input.length,
      ingredientsFound: scaledIngredients.length,
      scaleFactor: scale
    }
  });
}