import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const brokersPath = path.join(process.cwd(), 'src/data/brokers.json');

// DELETE: Remove um corretor
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await params;
    const brokersData = JSON.parse(fs.readFileSync(brokersPath, 'utf8'));
    
    // Protege o admin master de ser deletado
    if (id === 'admin-master') {
      return NextResponse.json({ message: 'Não é possível remover o Administrador Master' }, { status: 403 });
    }

    const newBrokers = brokersData.filter((b: any) => b.id !== id);
    fs.writeFileSync(brokersPath, JSON.stringify(newBrokers, null, 2));

    return NextResponse.json({ message: 'Corretor removido com sucesso' });
  } catch (error) {
    return NextResponse.json({ message: 'Erro ao remover corretor' }, { status: 500 });
  }
}

// PUT: Atualiza um corretor
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await params;
    const updates = await request.json();
    const brokersData = JSON.parse(fs.readFileSync(brokersPath, 'utf8'));

    const brokerIndex = brokersData.findIndex((b: any) => b.id === id);
    if (brokerIndex === -1) {
      return NextResponse.json({ message: 'Corretor não encontrado' }, { status: 404 });
    }

    brokersData[brokerIndex] = { ...brokersData[brokerIndex], ...updates };
    fs.writeFileSync(brokersPath, JSON.stringify(brokersData, null, 2));

    return NextResponse.json({ message: 'Corretor atualizado com sucesso' });
  } catch (error) {
    return NextResponse.json({ message: 'Erro ao atualizar corretor' }, { status: 500 });
  }
}
