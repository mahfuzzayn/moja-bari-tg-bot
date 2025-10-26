import { Bot, InlineKeyboard } from "grammy";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const bot = new Bot(process.env.Telegram_Bot_Api_Key as string);

const geminiApiKey = process.env.Gemini_Api_Key;

const ai = new GoogleGenAI({ apiKey: geminiApiKey });

const pollOptions = ["Science", "Business", "Commerce"];

bot.command("start", async (ctx) => {
    await ctx.replyWithPoll("Who are you?", pollOptions, {
        is_anonymous: false,
    });
    setTimeout(async () => {
        await ctx.reply("Join our updates channel for exclusive offers 🚀", {
            reply_markup: new InlineKeyboard().url(
                "Join Channel",
                "https://t.me/updateearningnewschannl"
            ),
        });
    }, 1000);
});

bot.command("gemini", async (ctx) => {
    await ai.models
        .generateContent({
            model: "gemini-2.5-flash",
            contents: "How's the weather today in Lawai, Sylhet",
        })
        .then((result) => {
            console.log(result.text);

            ctx.reply(result.text!);
        });
});

bot.on("poll_answer", async (ctx) => {
    const answer = ctx.update.poll_answer;
    const user = answer.user;
    const selectedOptions = answer.option_ids;

    await bot.api.sendMessage(
        user!.id,
        `${user?.first_name} ${user?.last_name} selected ${
            pollOptions[selectedOptions[0]]
        }`
    );
});

bot.command("test", (ctx) => ctx.reply("Bala ni rebo?"));

bot.on("message", (ctx) => ctx.reply("Got another message!"));

bot.start();
