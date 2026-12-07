import { NextRequest, NextResponse } from 'next/server';

const AGENDADOR = (process.env.AGENDADOR_URL || 'https://mvmjjranoftxcdpsndsl.supabase.co').replace(/\/$/, '');

export function GET(request: NextRequest) {
  const destino = new URL(`${AGENDADOR}/functions/v1/oauth/retorno/instagram`);
  destino.search = request.nextUrl.search;
  return NextResponse.redirect(destino);
}
