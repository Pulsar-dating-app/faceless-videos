import { NextRequest, NextResponse } from 'next/server';
import { AGENDADOR_URL } from '@/lib/agendador';

export function GET(request: NextRequest) {
  const destino = new URL(`${AGENDADOR_URL}/functions/v1/oauth/retorno/tiktok`);
  destino.search = request.nextUrl.search;
  return NextResponse.redirect(destino);
}
