import { NextRequest, NextResponse } from 'next/server';
import { cacheLife } from 'next/cache'
import { discordRest } from '@/lib/discordRest';
import { APIUser, Routes } from 'discord.js';
import path from 'path';
import fs from "fs/promises";

const DEFAULT_DISCORD_AVATAR_URL = "https://cdn.discordapp.com/embed/avatars/0.png"

async function getUserAvatarURL(sns_type: "discord", user_id: string) {
  'use cache'

  cacheLife('days')

  if (sns_type == "discord") {
    const discordUser = (await discordRest?.get(Routes.user(user_id))) as APIUser
    if (!discordUser.avatar) return DEFAULT_DISCORD_AVATAR_URL;
    return `https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.png`
  }

  return null
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const user_id = searchParams.get('uid')
  if (!user_id) {
    return NextResponse.json(
      { error: { message: '不正なパラメータ' } },
      { status: 400 }
    );
  }

  try {
    const jsonDirectory = path.join(process.cwd(), 'app/data');
    const filePath = path.join(jsonDirectory, `members.json`);

    const fileContents = await fs.readFile(filePath, "utf-8");
    const data = JSON.parse(fileContents);

    if (!data.allowUserIds.includes(user_id)) {
        return NextResponse.json(
            { error: { message: 'ユーザーが存在しません。' } },
            { status: 404 }
        );
    }

    const user = await getUserAvatarURL("discord", user_id);
    if (!user) return NextResponse.json(
      { error: { message: '読み込みに失敗しました。' } },
      { status: 404 }
    );

    return NextResponse.json({
        avatar_url: user
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: { message: '読み込みに失敗しました。' } },
      { status: 404 }
    );
  }
}