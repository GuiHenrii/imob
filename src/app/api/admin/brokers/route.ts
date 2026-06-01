import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const brokersPath = path.join(process.cwd(), 'src/data/brokers.json');

// GET: Lista todos os corretores
export async function GET() {
  try {
    const brokersData = JSON.parse(fs.readFileSync(brokersPath, 'utf8'));
    // Remove as senhas antes de enviar para o cliente
    const safeBrokers = brokersData.map(({ password, ...rest }: any) => rest);
    return NextResponse.json(safeBrokers);
  } catch (error) {
    return NextResponse.json({ message: 'Erro ao listar corretores' }, { status: 500 });
  }
}

// POST: Cria um novo corretor
export async function POST(request: Request) {
  try {
    const newBroker = await request.json();
    const brokersData = JSON.parse(fs.readFileSync(brokersPath, 'utf8'));

    // Verifica se email já existe
    if (brokersData.some((b: any) => b.email === newBroker.email)) {
      return NextResponse.json({ message: 'E-mail já cadastrado' }, { status: 400 });
    }

    // Adiciona ID e role padrão se não vier
    const brokerToAdd = {
      id: `broker-${Date.now()}`,
      role: 'broker',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(newBroker.name)}&background=random`,
      ...newBroker
    };

    brokersData.push(brokerToAdd);
    fs.writeFileSync(brokersPath, JSON.stringify(brokersData, null, 2));

    return NextResponse.json({ message: 'Corretor cadastrado com sucesso', broker: brokerToAdd });
  } catch (error) {
    return NextResponse.json({ message: 'Erro ao cadastrar corretor' }, { status: 500 });
  }
}
