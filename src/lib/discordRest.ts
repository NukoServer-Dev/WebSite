import { REST as DiscordRest } from "discord.js";
import { config } from "dotenv";

config();

export var discordRest: DiscordRest | null = null

if (process.env.DISCORD_TOKEN) {
    discordRest = new DiscordRest()
    discordRest.setToken(process.env.DISCORD_TOKEN as string)
} else {
    console.log("現在discordAPIを使用する機能は使用できません。")
}