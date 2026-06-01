import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';

const propertiesPath = path.join(process.cwd(), 'src/data/properties.json');

// DELETE: Remove um imóvel
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('session_user');
    if (!session) return NextResponse.json({ message: 'Não autorizado' }, { status: 401 });
    
    const user = JSON.parse(session.value);
    const { id } = await params;
    
    const propertiesData = JSON.parse(fs.readFileSync(propertiesPath, 'utf8'));
    
    // Verifica se o imóvel pertence a este corretor (segurança)
    const property = propertiesData.find((p: any) => p.id === id);
    if (!property || property.brokerId !== user.id) {
      return NextResponse.json({ message: 'Acesso negado' }, { status: 403 });
    }

    const newProperties = propertiesData.filter((p: any) => p.id !== id);
    fs.writeFileSync(propertiesPath, JSON.stringify(newProperties, null, 2));

    return NextResponse.json({ message: 'Imóvel removido com sucesso' });
  } catch (error) {
    return NextResponse.json({ message: 'Erro ao remover imóvel' }, { status: 500 });
  }
}

// PUT: Atualiza um imóvel
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('session_user');
    if (!session) return NextResponse.json({ message: 'Não autorizado' }, { status: 401 });
    
    const user = JSON.parse(session.value);
    const { id } = await params;
    const updates = await request.json();
    
    const propertiesData = JSON.parse(fs.readFileSync(propertiesPath, 'utf8'));
    
    const propertyIndex = propertiesData.findIndex((p: any) => p.id === id);
    if (propertyIndex === -1 || propertiesData[propertyIndex].brokerId !== user.id) {
      return NextResponse.json({ message: 'Acesso negado ou imóvel não encontrado' }, { status: 403 });
    }

    propertiesData[propertyIndex] = { ...propertiesData[propertyIndex], ...updates };
    fs.writeFileSync(propertiesPath, JSON.stringify(propertiesData, null, 2));

    return NextResponse.json({ message: 'Imóvel atualizado com sucesso' });
  } catch (error) {
    return NextResponse.json({ message: 'Erro ao atualizar imóvel' }, { status: 500 });
  }
}
