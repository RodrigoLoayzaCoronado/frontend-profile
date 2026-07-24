import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;
  const backendUrl = `${process.env.NEXT_PUBLIC_API_URL}/user/${encodeURIComponent(username)}`;

  try {
    const response = await fetch(backendUrl, {
      headers: {
        Accept: 'application/json',
      },
      cache: 'no-store',
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: data?.message ?? 'No se pudo obtener el perfil del usuario' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : 'Error al consultar el backend',
      },
      { status: 500 }
    );
  }
}
