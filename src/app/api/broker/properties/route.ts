import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('session_user');
    if (!session) return NextResponse.json({ message: 'Não autorizado' }, { status: 401 });
    
    const user = JSON.parse(session.value);
    const newProperty = await request.json();
    
    const propertiesPath = path.join(process.cwd(), 'src/data/properties.json');
    const propertiesData = JSON.parse(fs.readFileSync(propertiesPath, 'utf8'));

    // Formata o novo imóvel
    const propertyToAdd = {
      id: `prop-${Date.now()}`,
      brokerId: user.id,
      title: newProperty.title,
      image: newProperty.image || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
      tour360: newProperty.tour360 || "",
      price: newProperty.price,
      stats: newProperty.stats,
      minIncome: newProperty.minIncome,
      neighborhood: newProperty.neighborhood,
      tags: {
        incomeTier: [newProperty.minIncome, "Acima de R$ 50.000"], // Exemplo simplificado
        work: ["100% Remoto", "Híbrido Flexível"],
        family: ["Família com Filhos", "Casal"],
        vibe: ["Natureza e Tranquilidade", "Luxo e Exclusividade"]
      },
      features: {
        incomeReason: "Excelente oportunidade de valorização.",
        workReason: "Espaço perfeito para home office.",
        spaceReason: "Planta inteligente com aproveitamento total.",
        routineReason: "Perto de todas as conveniências do bairro."
      }
    };

    propertiesData.unshift(propertyToAdd); // Adiciona no início
    fs.writeFileSync(propertiesPath, JSON.stringify(propertiesData, null, 2));

    return NextResponse.json({ message: 'Imóvel cadastrado com sucesso' });
  } catch (error) {
    console.error('Erro ao cadastrar imóvel:', error);
    return NextResponse.json({ message: 'Erro ao cadastrar imóvel' }, { status: 500 });
  }
}
