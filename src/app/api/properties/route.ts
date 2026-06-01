import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const propertiesPath = path.join(process.cwd(), 'src/data/properties.json');
    if (!fs.existsSync(propertiesPath)) {
      return NextResponse.json([]);
    }
    const properties = JSON.parse(fs.readFileSync(propertiesPath, 'utf8'));
    return NextResponse.json(properties);
  } catch (error) {
    return NextResponse.json({ message: 'Erro ao carregar imóveis' }, { status: 500 });
  }
}
