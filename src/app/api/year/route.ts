import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    return NextResponse.json({
        year: new Date().getFullYear()
    }, { status: 200 });
}