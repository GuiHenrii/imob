import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Caminho para o brokers.json
    const brokersPath = path.join(process.cwd(), 'src/data/brokers.json');
    const brokersData = JSON.parse(fs.readFileSync(brokersPath, 'utf8'));

    // Busca o usuário
    const user = brokersData.find((b: any) => b.email === email && b.password === password);

    if (!user) {
      return NextResponse.json(
        { message: 'E-mail ou senha inválidos' },
        { status: 401 }
      );
    }

    // Cria a sessão (simples via Cookie HTTPOnly por segurança)
    const cookieStore = await cookies();
    cookieStore.set('session_user', JSON.stringify({
      id: user.id,
      name: user.name,
      role: user.role,
      avatar: user.avatar
    }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 semana
      path: '/',
    });

    return NextResponse.json({ 
      message: 'Login realizado com sucesso',
      user: {
        id: user.id,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Erro no login:', error);
    return NextResponse.json(
      { message: 'Erro interno no servidor' },
      { status: 500 }
    );
  }
}
