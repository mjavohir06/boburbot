import { backmenu, bot } from "../../bot.js";
import { delmess, delmessages } from "../funksiyalar/delmess.js";
import { addkino, Kinolar } from "../jsonreaders/kino.js";
import { MEMBERS } from "../jsonreaders/member.js";



export default function () {
    bot.on('message:text', async (ctx) => {
        const text = ctx.message.text
        if (ctx.session.step == undefined) {
            delmess(ctx)
            if (!isNaN(parseInt(text))) {
                const i=parseInt(text)-1
                const id=ctx.chat.id
                if(MEMBERS[id].turi=="member"){
                    await ctx.replyWithVideo(Kinolar[i],{caption:"@"+ctx.me.username,protect_content:true})
                }else{
                    await ctx.replyWithVideo(Kinolar[i],{caption:"@"+ctx.me.username})
                }
            } else {
                const msg = await ctx.reply("Kino kodi raqam bo'lishi kerak!!!", {
                    reply_markup: backmenu
                });
            }

        }
    })
}