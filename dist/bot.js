"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const grammy_1 = require("grammy");
const genai_1 = require("@google/genai");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const bot = new grammy_1.Bot(process.env.Telegram_Bot_Api_Key);
const geminiApiKey = process.env.Gemini_Api_Key;
const ai = new genai_1.GoogleGenAI({ apiKey: geminiApiKey });
const pollOptions = ["Science", "Business", "Commerce"];
bot.command("start", (ctx) => __awaiter(void 0, void 0, void 0, function* () {
    yield ctx.replyWithPoll("Who are you?", pollOptions, {
        is_anonymous: false,
    });
    setTimeout(() => __awaiter(void 0, void 0, void 0, function* () {
        yield ctx.reply("Join our updates channel for exclusive offers 🚀", {
            reply_markup: new grammy_1.InlineKeyboard().url("Join Channel", "https://t.me/updateearningnewschannl"),
        });
    }), 1000);
}));
bot.command("gemini", (ctx) => __awaiter(void 0, void 0, void 0, function* () {
    yield ai.models
        .generateContent({
        model: "gemini-2.5-flash",
        contents: "How's the weather today in Lawai, Sylhet",
    })
        .then((result) => {
        console.log(result.text);
        ctx.reply(result.text);
    });
}));
bot.on("poll_answer", (ctx) => __awaiter(void 0, void 0, void 0, function* () {
    const answer = ctx.update.poll_answer;
    const user = answer.user;
    const selectedOptions = answer.option_ids;
    yield bot.api.sendMessage(user.id, `${user === null || user === void 0 ? void 0 : user.first_name} ${user === null || user === void 0 ? void 0 : user.last_name} selected ${pollOptions[selectedOptions[0]]}`);
}));
bot.command("test", (ctx) => ctx.reply("Bala ni rebo?"));
bot.on("message", (ctx) => ctx.reply("Got another message!"));
bot.start();
