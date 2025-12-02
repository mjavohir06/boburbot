import { backmenu, bot } from "../../bot.js";
import { delmess, delmessages } from "../funksiyalar/delmess.js";
import { addkino, Kinolar } from "../jsonreaders/kino.js";



export default function(){
    bot.callbackQuery('Addkino',async(ctx)=>{
        delmess(ctx)
        const msg=await ctx.reply("Kino yuklang", {
            reply_markup: backmenu
        });
        delmessages.set(ctx.chat.id, msg);
        ctx.session.step="addkino"
    })

    bot.on('message:video',async (ctx)=>{
        if(ctx.session.step=="addkino"){
            delmess(ctx)
            Kinolar.push(ctx.message.video.file_id)
            addkino()
            const msg=await ctx.reply("Kino yuklandi. Kino kodi: "+Kinolar.length+'. Istasangiz yana kino yuklang', {
                reply_markup: backmenu
            });
            delmessages.set(ctx.chat.id, msg);
        }
    })
}