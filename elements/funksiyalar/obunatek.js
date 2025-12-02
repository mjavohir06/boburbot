import { chanelsaqla, CHANNELS } from "../jsonreaders/chanel.js";
import { delmessages, delmess } from "./delmess.js";
import { bot, backmenu, userId } from "../../bot.js";
import { memberQoshish, MEMBERS } from "../jsonreaders/member.js";
import fs from "fs";
import { qaytaol, yukla } from "../admin/messagetomembers.js";
import { JOIN_REQUESTS } from "../ega/Memberchange.js";


async function obunami(ctx) {
    if (!ctx.session) ctx.session = {};
    let unsubscribed = [];

    for (let ch of CHANNELS) {
        if (ch.username === "telegram") {
            try {
                const member = await ctx.api.getChatMember(ch.id, ctx.from.id);
                
                
                if (!['member', 'administrator', 'creator'].includes(member.status)) {
                    unsubscribed.push(ch);
                }
            } catch {
                unsubscribed.push(ch);
            }
        }
    }

    if (unsubscribed.length !== 0 && MEMBERS[ctx.from.id].turi === "member") {
        ctx.session.obunami = false;
        await obunatek(ctx);
        ctx.session.step = undefined;
        ctx.session.nomi = undefined;
    } else {
        ctx.session.obunami = true;
    }
}

async function obunatek(ctx) {
    if (!ctx.session) ctx.session = {};
    yukla();
    await delmess(ctx);
    try {
        await ctx.editMessageReplyMarkup({
            inline_keyboard: []
        })
    } catch { }
    let unsubscribed = [];
    ctx.session.step = undefined;
    ctx.session.nomi = undefined;
    ctx.session.turi = undefined;
    ctx.session.step2 = undefined
    ctx.session.anime_phototuri = undefined
    ctx.session.anime_number = 0


    let ObunaSet;
    if (MEMBERS[ctx.from.id]) {
        ObunaSet = new Set(MEMBERS[ctx.from.id].obunalar);
    }

    for (let ch of CHANNELS) {
    if (ch.username === "telegram") {

        // USER KANALGA JOIN REQUEST YUBORGANMI?
        const hasRequested = JOIN_REQUESTS[ctx.from.id]?.has(parseInt(ch.id));
        console.log(hasRequested);
        
        try {
            const member = await ctx.api.getChatMember(ch.id, ctx.from.id);

            const isMember = ['member', 'administrator', 'creator'].includes(member.status);

            // ❗ User a'zo emas va request ham yubormagan
            if (!isMember && !hasRequested && ch.soni !== 0) {
                unsubscribed.push(ch);

                if (ObunaSet?.has(ch.link) && ch.soni > 0) {
                    ch.soni += 1;
                    ObunaSet.delete(ch.link);
                    MEMBERS[ctx.from.id].obunalar = [...ObunaSet];
                }

            } else {
                // A'zo bo‘lgan yoki JOIN REQUEST yuborgan user
                if (ObunaSet && !ObunaSet.has(ch.link) && ch.soni > 0) {
                    ch.soni -= 1;
                    ObunaSet.add(ch.link);
                    MEMBERS[ctx.from.id].obunalar = [...ObunaSet];
                }
            }

        } catch {
            // Agar bot userni ko‘ra olmasa → request yuborgan bo‘lsa unsub qilinmaydi
            if (!hasRequested) unsubscribed.push(ch);
        }
    }
}

    if(unsubscribed.length>0){
    for (let ch of CHANNELS) {
        if(ch.username=="boshqa"){
            unsubscribed.unshift(ch)
        }
    }
    }

    if (unsubscribed.length === 0) {
        ctx.session.obunami = true;
        chanelsaqla();

        const objega = [
            { setting_sub: "📢Majburiy kanal sozlamalari", member_change: "A'zolar Statusini o'zgartirish" }
        ];
        const objadmin = [
            { send_messagetm: "💬Barcha bot a'zolariga habar yuborish", foydalanuvchi_soni: "👥Bot foydalanuvchilari soni" },
            { xabarochir: "A'zolarga yuborilgan habarlarni o'chirish" ,Addkino:"Kino qo'shish"}
        ];

        objega.push(...objadmin)
        const menu = [];
        if (MEMBERS[ctx.chat.id].turi === "ega") {
            objega.forEach((row) => {
                menu.push(Object.keys(row).map((k) => ({ text: row[k], callback_data: k })));
            });
        } else if (MEMBERS[ctx.chat.id].turi === "admin") {
            objadmin.forEach((row) => {
                menu.push(Object.keys(row).map((k) => ({ text: row[k], callback_data: k })));
            });
        } 
        menu.push([{text: "Kino kodi",url:"https://t.me/shodiyevboburshoh"}])
        

            const msg = await ctx.reply(
                `🖐 𝗦𝗮𝗹𝗼𝗺 <a href="tg://user?id=${ctx.from.id}" >${ctx.from.first_name}</a> \n\n🔍 𝗙𝗶𝗹𝗺 𝗸𝗼𝗱𝗶𝗻𝗶 𝗸𝗶𝗿𝗶𝘁𝗶𝗻𝗴:�`,
                { parse_mode:'HTML',reply_markup: { inline_keyboard: menu } }
            );
            delmessages.set(ctx.chat.id, msg);
        
    } else {
        const buttons = unsubscribed.map((ch) => [{ text: ch.name, url: ch.link }]);
        buttons.push([{ text: '✅ Yana tekshirish', callback_data: 'check_sub' }]);

        const msg = await ctx.reply(
            "❌ Kechirasiz botimizdan foydalanishdan oldin ushbu kanallarga a'zo bo'lishingiz kerak.",
            { reply_markup: { inline_keyboard: buttons } }
        );
        delmessages.set(ctx.chat.id, msg);
    }
}

export default obunatek;
export { obunami };
