import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ day: string }> }
) {
  try {
    const { day } = await context.params;

    if (day.length != 4) {
      return NextResponse.json(
        { error: { message: '不正なリクエスト' } },
        { status: 400 }
      );
    }

    if (!/^[0-9]+$/.test(day)) {
      return NextResponse.json(
        { error: { message: '不正なリクエスト' } },
        { status: 400 }
      );
    }

    const res = await fetch("https://today-api.nuko-server.xyz/today/" + day + ".json");

    return NextResponse.json(await res.json(), { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { error: { message: '読み込みに失敗しました。' } },
      { status: 404 }
    );
  }
}