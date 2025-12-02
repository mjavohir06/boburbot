import { Bot, session, InlineKeyboard } from "grammy";


import { MEMBERS, memberQoshish } from "./elements/jsonreaders/member.js";
import obunatek, { obunami } from "./elements/funksiyalar/obunatek.js";


import Chanel_change from "./elements/ega/Chanel_change.js";
import messagetomembers from "./elements/admin/messagetomembers.js";
import Memberchange from "./elements/ega/Memberchange.js";
import Foydalanuchilar_soni from "./elements/admin/Foydalanuchilar_soni.js";
import Habarochir from "./elements/admin/Habarochir.js";
import Messagetochanel from "./elements/admin/Messagetochanel.js";
import Kinoqidir from "./elements/foydalanuvchi/Kinoqidir.js";
import AddKino from "./elements/admin/AddKino.js";

// Bot token va egasi
const bot_token = "7800742220:AAEByvU8lJ42_ogEHDLn32bUtGVQSQZyQao";
const ega = 8083369279;

// Grammy botini yaratish
const bot = new Bot(bot_token);
bot.use(session({
    initial: () => ({})
}));
bot.catch(async err => {
    const ctx = err.ctx

    try {
        await bot.api.sendMessage(ega, `------❗Botda Xatolik❗------ \n \n User: ${ctx.from.first_name}, ID:${ctx.from.id} \n\n Error: ${err.error.message}`)
        console.log(err);
        if (ctx.update?.message && ctx.from) {
            try {
                await ctx.reply("Botda nosozlik aniqlandi va bu xaqida bot egasiga xabar berildi! \n Iltimos /start tugmasini qayta bosing.")
            } catch {

            }
        }
    } catch (e) {
        console.log("Ega id xatosi: " + e.message);
    }


})

// Majburiy obuna kanallari
const newMembersMap = new Map(Object.entries(MEMBERS));

// Global o'zgaruvchilar
let userId, bott;
const backmenu = new InlineKeyboard().text("🔙 Bosh menuga qaytish", "check_sub");

// ✅ /start komandasi
bot.command("start", async (ctx) => {
    bott = ctx;
    userId = ctx.from.id;

    if (newMembersMap.has(String(userId))) {
        MEMBERS[userId].name = ctx.from.first_name;
    } else {
        MEMBERS[userId] = {
            name: ctx.from.first_name,
            turi: "member",
            obunalar: [],
        };
    }
    memberQoshish();
    await obunatek(ctx);
});

// ✅ "Tekshirish" tugmasi
bot.callbackQuery("check_sub", async (ctx) => {
    await obunatek(ctx);
    if (!ctx.session) ctx.session = {};
    await ctx.answerCallbackQuery(); // tugma bosilganda xabar berish
});

//-----------------------------------------Majburiy-kanal-a'zoligi---------------------------------------------//
// Majburiy kanal sozlamari faqat bot egasi uchun ishlaydi 
Chanel_change();

// Foydaluvchi statusini o'zgartirish : member, admin, ega
Memberchange();

//-------------A'zolarga xabar yuborish-----------//
messagetomembers();
Habarochir();
Foydalanuchilar_soni();
Messagetochanel()
Kinoqidir()
AddKino()

// Botni ishga tushurish
bot.start({
    drop_pending_updates: true, // pending update'larni o'chirish
});
console.log("✅ Bot ishga tushdi...");

// Export qilish
export { bott, userId, bot, backmenu };
