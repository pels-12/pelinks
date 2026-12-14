// Original vector mockups. No catalogue images are loaded from another retailer.
const imprintMockup = (() => {
    const paper = '<rect x="65" y="22" width="109" height="106" rx="2" fill="#fff" stroke="#adbbbf"/><path d="M65 91h109v37H65z" fill="#003459"/><text x="77" y="45" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#003459">Pelinks.</text><path d="M77 58h77m-77 9h53m-53 9h64" stroke="#aabfc7" stroke-width="3"/><path d="m65 126 52-35h28l-53 37H65z" fill="#527789"/>';
    const panel = '<rect x="49" y="37" width="143" height="83" rx="4" fill="url(#ink)"/><path d="m127 120 58-68v30l-33 38z" fill="#87a5b4" opacity=".42"/><text x="63" y="72" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#f5f4ef">Pelinks.</text><text x="64" y="84" font-family="Arial,sans-serif" font-size="5.8" letter-spacing="1.7" fill="#e0edf2">IMPRINT</text><path d="M63 104h32m-32 4h23" stroke="#c4d9e1" stroke-width="1.3"/>';
    const designs = {
        card: '<rect x="54" y="57" width="135" height="71" rx="4" fill="#fff" stroke="#b7c6ce" transform="rotate(-12 120 90)"/>' + panel,
        sheet: '<rect x="55" y="27" width="111" height="102" rx="2" fill="#d4dde1" transform="rotate(-8 110 77)"/>' + paper,
        fold: '<path d="m39 37 54-12 51 13 57-13v89l-57 13-51-13-54 12z" fill="#fff" stroke="#b4c4ca"/><path d="m93 25 51 13v89l-51-13z" fill="url(#ink)"/><path d="M50 78h30m75-8h34m-34 10h28" stroke="#9cb1ba" stroke-width="3"/>',
        bag: '<path d="M81 43q0-35 38-35t39 35" fill="none" stroke="#00253e" stroke-width="7"/><path d="m49 38 142 0-10 91H59z" fill="url(#ink)"/><path d="m173 38 18 0-10 91-14-7z" fill="#001c30"/>',
        tote: '<path d="M82 54V39a38 38 0 0 1 76 0v15" fill="none" stroke="#8d8a80" stroke-width="7"/><path d="M48 44h144l-9 83H57z" fill="#f5f4ef" stroke="#adaba1"/><path d="M62 50v63h116V50" fill="none" stroke="#aaa79d" stroke-dasharray="2 3"/>',
        banner: '<path d="M68 115h104m-88 0-7 13m78-13 7 13" stroke="#677683" stroke-width="5"/><rect x="81" y="13" width="78" height="104" rx="3" fill="url(#ink)"/><path d="m81 108 78-56v16l-67 49H81z" fill="#fff" opacity=".2"/>',
        calendar: '<rect x="59" y="29" width="122" height="98" rx="4" fill="#fff" stroke="#aab7bf"/><path d="M59 29h122v30H59z" fill="url(#ink)"/><path d="M78 20v17m84-17v17" stroke="#52636e" stroke-width="4"/><path d="M78 76h84m-84 13h84m-84 13h84m-66-31v36m18-36v36m18-36v36m18-36v36" fill="none" stroke="#b6c3c9"/>',
        shirt: '<path d="m85 25 18-7q17 18 34 0l18 7 32 24-20 29-13-8v59H86V70l-13 8-20-29z" fill="url(#ink)"/><path d="M102 20q18 31 36 0" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>',
        hat: '<path d="M61 93q1-61 53-63 45-1 62 58l-38 14z" fill="url(#ink)"/><path d="M82 93q60-5 93-8l33 19q-42 24-91 10z" fill="#174967"/>',
        sticker: '<circle cx="91" cy="67" r="40" fill="#fff" stroke="#acc0c7"/><circle cx="149" cy="79" r="43" fill="url(#ink)"/><path d="M161 118q0-23 25-24" fill="#93acb9"/>',
        gift: '<path d="M58 57h124v67H58z" fill="url(#ink)"/><path d="M51 46h138v22H51z" fill="#214e69"/><path d="M114 46v78h12V46m-6 0c-34 0-40-17-23-19 8-1 15 9 23 19 8-10 15-20 23-19 17 2 11 19-23 19" fill="none" stroke="#f5f4ef" stroke-width="5"/>',
        envelope: '<rect x="43" y="42" width="154" height="81" rx="4" fill="#fff" stroke="#b4c1c8"/><path d="m44 44 76 55 76-55" fill="#dce6e8" stroke="#b4c1c8"/><path d="M139 104h37" stroke="#003459" stroke-width="3"/>',
        frame: '<rect x="49" y="25" width="142" height="102" fill="#003459"/><rect x="56" y="32" width="128" height="88" fill="#fff"/><path d="m66 103 32-34 23 18 29-38 25 54z" fill="#83a3b2"/><circle cx="93" cy="53" r="9" fill="#d6ae8b"/>',
        mug: '<path d="M153 50h18a22 22 0 0 1 0 44h-17" fill="none" stroke="#244e68" stroke-width="9"/><path d="M67 42h94l-5 67q-2 17-42 17t-42-17z" fill="url(#ink)"/><ellipse cx="114" cy="42" rx="47" ry="12" fill="#7895a6"/><ellipse cx="114" cy="43" rx="39" ry="8" fill="#002941"/>',
        pad: '<rect x="63" y="22" width="113" height="111" rx="4" fill="#b8c5ca"/><rect x="60" y="18" width="113" height="111" rx="4" fill="url(#ink)"/><path d="M75 18v111m83-110v111" stroke="#acbfc8" stroke-width="2"/>',
        folder: '<path d="M49 40h65l14 13h64v73H49z" fill="url(#ink)"/><path d="M61 35h112v58H61z" fill="#fff"/><path d="M49 75h143v51H49z" fill="#21516d"/>',
        umbrella: '<path d="M44 74a76 59 0 0 1 152 0q-18-12-38 0-18-12-38 0-18-12-38 0-19-12-38 0z" fill="url(#ink)"/><path d="M120 25v89q0 18 18 11" fill="none" stroke="#687985" stroke-width="4"/>',
        bottle: '<rect x="103" y="17" width="34" height="23" rx="5" fill="#202b32"/><path d="M101 37h38l11 14v62q0 15-30 15t-30-15V51z" fill="url(#ink)"/>'
    };
    const forms = {
        pillow: '<path d="M53 49q67-21 134 0l-13 57q-54 20-108 0z" fill="url(#ink)"/><path d="M53 49q18 16 13 57m121-57q-18 16-13 57" fill="none" stroke="#6b8798"/>',
        drawstring: '<path d="m73 45 94 0 12 70q-60 22-118 0z" fill="url(#ink)"/><path d="M73 45q47-14 94 0M74 45l-22 81m115-81 20 81" fill="none" stroke="#617b8b" stroke-width="3"/>',
        waist: '<path d="m34 74 173 0" stroke="#253844" stroke-width="12"/><path d="M60 63q60-35 120 0l-17 42q-43 17-86 0z" fill="url(#ink)"/><path d="M77 73h86" stroke="#8199a7" stroke-width="2"/>',
        mailer: '<path d="m52 61 121-20 16 58-124 20z" fill="url(#ink)"/><path d="m52 61 121-20 4 14-122 20z" fill="#7595a6"/><path d="m72 85 33-6 5 18-33 6z" fill="#ebefee"/>',
        wideBanner: '<path d="M49 36v83m142-83v83" stroke="#5b707d" stroke-width="4"/><rect x="48" y="39" width="144" height="70" rx="2" fill="url(#ink)"/><path d="m51 101 109-59h27l-110 64z" fill="#fff" opacity=".2"/>',
        flag: '<path d="M70 126V38q0-26 38-26" fill="none" stroke="#526677" stroke-width="4"/><path d="M71 40q13-49 79-12 37 24-31 81L71 99z" fill="url(#ink)"/><path d="M49 126h46" stroke="#526677" stroke-width="4"/>',
        displayFrame: '<path d="M57 33h126v82H57z M69 45v58h102V45z" fill="url(#ink)" fill-rule="evenodd"/><path d="m64 119-12 8m124-8 12 8" stroke="#647f91" stroke-width="4"/>',
        beanie: '<path d="M71 104q-1-74 49-76 49 2 49 76z" fill="url(#ink)"/><path d="M70 92h100v24H70z" fill="#294c61"/><path d="M83 88q1-31 18-50m56 50q-1-31-18-50" fill="none" stroke="#77929e" stroke-opacity=".55"/>',
        bucket: '<path d="m88 40 64 0 13 51-90 0z" fill="url(#ink)"/><path d="m75 81-25 33q70 22 140 0l-25-33z" fill="url(#ink)"/><path d="M77 82h86" stroke="#7e99a8" stroke-width="2"/>',
        durag: '<path d="M120 33q50-10 63 54-25 11-37 21l-35 26 10-33q-30 0-57-15 16-53 56-53z" fill="url(#ink)"/><path d="M67 84q48 11 108-1" fill="none" stroke="#7e99a8"/>',
        hoodie: '<path d="M98 39Q89 8 120 12q31-4 22 27l19 2 31 67-24 9-14-36v48H86V81l-14 36-24-9 31-67z" fill="url(#ink)"/><path d="M102 43l18 16 18-16m-29 60h22l9 12h-40z" fill="none" stroke="#b9c9ce" stroke-width="2"/>',
        sweatshirt: '<path d="m103 25 34 0 25 12 29 72-23 10-15-39v47H87V80l-15 39-23-10 29-72z" fill="url(#ink)"/><path d="M101 25q19 25 38 0m-52 93h66" fill="none" stroke="#8199a7"/>',
        vest: '<path d="M92 25h18q0 32 10 32t10-32h18q-2 28 17 49l-8 53H83l-8-53q19-21 17-49z" fill="url(#ink)"/>',
        joggers: '<path d="M76 27h88l-7 98h-29l-8-63-8 63H83z" fill="url(#ink)"/><path d="M76 37h88m-44 0v24m-24-20-9 25m57-25 9 25" stroke="#9cafb7" fill="none"/>',
        socks: '<path d="M86 27h28v64l-31 28q-28 12-39-9l42-34zm57 11h27v63l-31 28q-25 9-36-10l40-31z" fill="url(#ink)"/><path d="M86 35h28m29 11h27" stroke="#8ba2ae" stroke-width="4"/>',
        apron: '<path d="M100 42q-14-39 20-37 32-1 20 37" fill="none" stroke="#496a7c" stroke-width="5"/><path d="M99 35h42l7 37 22 8v49H70V80l22-8z" fill="url(#ink)"/><path d="M95 89h50v26H95z" fill="#77929e" opacity=".44"/>',
        towel: '<rect x="54" y="48" width="132" height="70" rx="12" fill="url(#ink)"/><path d="M69 56h106m-106 48h106m-106 5h106" stroke="#9db1bc" stroke-width="2" opacity=".7"/>',
        sash: '<path d="m79 25 28-10 60 112-25 9z" fill="url(#ink)"/><path d="m89 24 58 108m-41-114 58 106" stroke="#a2b6bd"/>',
        bodysuit: '<path d="m87 25 17-8q16 16 32 0l17 8 28 24-17 25-13-6v33l-22 25h-18l-22-25V68l-13 6-17-25z" fill="url(#ink)"/><path d="M102 18q18 24 36 0m-38 91h40" fill="none" stroke="#93a9b4"/>',
        pen: '<g transform="rotate(-28 120 75)"><rect x="46" y="67" width="141" height="15" rx="7" fill="url(#ink)"/><path d="m186 67 16 8-16 7z" fill="#8295a2"/><path d="M52 64h32v5H52z" fill="#8a9fa9"/></g>',
        keyring: '<circle cx="88" cy="56" r="21" fill="none" stroke="#758894" stroke-width="5"/><path d="M104 72l19 13" stroke="#758894" stroke-width="4"/><rect x="120" y="73" width="57" height="48" rx="8" fill="url(#ink)"/>',
        usb: '<rect x="143" y="55" width="44" height="32" rx="3" fill="#a7b3b7"/><path d="M171 61v6m0 6v6" stroke="#586e7b" stroke-width="4"/><rect x="59" y="47" width="97" height="48" rx="9" fill="url(#ink)"/>',
        grip: '<ellipse cx="120" cy="95" rx="56" ry="29" fill="#628092"/><rect x="96" y="70" width="48" height="26" fill="#003459"/><ellipse cx="120" cy="64" rx="51" ry="25" fill="url(#ink)"/>',
        cushion: '<path d="M58 35q60 13 124 0-11 40 1 79-60-11-126 0 13-41 1-79Z" fill="url(#ink)"/><path d="M65 43q56 12 110 0m-110 63q55-11 110 0" stroke="#75909e" fill="none"/>',
        case: '<rect x="54" y="44" width="132" height="68" rx="8" fill="#6f838f"/><rect x="55" y="41" width="130" height="58" rx="8" fill="url(#ink)"/><path d="M54 97h132" stroke="#c1cacf" stroke-width="2"/>',
        mat: '<rect x="48" y="36" width="144" height="81" rx="14" fill="url(#ink)"/><path d="M61 48h118v57H61z" fill="none" stroke="#7f9baa" stroke-dasharray="2 3"/>',
        tag: '<path d="M77 41l41-16 44 25v75H77z" fill="url(#ink)"/><circle cx="118" cy="47" r="5" fill="#e8efef"/><path d="M118 47q-26-39 11-34" fill="none" stroke="#827c70" stroke-width="3"/>',
        squareSticker: '<rect x="63" y="33" width="110" height="92" rx="3" fill="url(#ink)"/><path d="M149 125v-23h24z" fill="#a1b7c4"/>',
        id: '<rect x="77" y="20" width="86" height="111" rx="6" fill="#fff" stroke="#98afbb"/><rect x="77" y="85" width="86" height="46" rx="4" fill="url(#ink)"/><circle cx="120" cy="62" r="17" fill="#9fb6c1"/><rect x="109" y="27" width="22" height="4" rx="2" fill="#003459"/>'
    };
    function chooseArt(name, art) {
        for (const [test, key] of [
            [/pillow packaging/, "pillow"], [/drawstring/, "drawstring"], [/waist bags/, "waist"],
            [/courier mailers/, "mailer"], [/custom gift boxes/, "gift"], [/teardrop/, "flag"],
            [/flex banner|backdrop|presentation cheques|foam display/, "wideBanner"],
            [/snap-open|social photo frame/, "displayFrame"], [/beanies/, "beanie"], [/bucket hats/, "bucket"],
            [/durags/, "durag"], [/hoodies/, "hoodie"], [/sweatshirts/, "sweatshirt"], [/singlets/, "vest"],
            [/joggers/, "joggers"], [/socks/, "socks"], [/aprons/, "apron"], [/face towels/, "towel"],
            [/sashes/, "sash"], [/bodysuits/, "bodysuit"], [/custom pens/, "pen"], [/key rings/, "keyring"],
            [/usb drives/, "usb"], [/phone grips/, "grip"], [/throw cushions/, "cushion"],
            [/card cases/, "case"], [/mouse mats/, "mat"], [/swing tags/, "tag"], [/square stickers|bumper decals|label stickers/, "squareSticker"],
            [/id cards/, "id"]
        ]) {
            if (test.test(name)) return key;
        }
        return art;
    }

    const xml = value => value.replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
    })[character]);

    return function mockup({ art, name, id }) {
        const label = name.toLowerCase();
        const form = chooseArt(label, art);
        const garment = ["shirt", "vest", "joggers", "hoodie", "sweatshirt", "hat", "beanie", "bucket", "tote", "waist", "apron", "towel", "socks"].includes(form);
        const color = garment && /\b(black|white|cream|ivory|grey|navy)\b/.exec(label)?.[1];
        const tones = { black: ["#45484b", "#1b2024"], white: ["#ffffff", "#d9dddb"], cream: ["#f8f3e5", "#d6c7aa"], ivory: ["#fff9eb", "#ddd2bc"], grey: ["#b9c3c5", "#687981"], navy: ["#36566b", "#102738"] };
        const [light, dark] = tones[color] || ["#41677b", "#003459"];
        const backdrop = ["#edf1ef", "#e9eef0", "#f4f1ea"][id.length % 3];
        let shape = forms[form] || designs[form];
        if (form === "tote" && color) shape = shape.replace('fill="#f5f4ef"', 'fill="url(#ink)"');

        // Format and size influence the actual silhouette, not just the caption.
        const square = /square/.test(label);
        const compact = /\ba[56]\b|compact|tabletop/.test(label);
        const wide = /\bdl\b|landscape|bumper decals/.test(label);
        const stacked = /double-sided|13 sheets/.test(label);
        let scaleX = square ? .74 : wide ? 1.09 : 1;
        let scaleY = square ? 1.07 : wide ? .79 : 1;
        if (form === "id" && /landscape/.test(label)) {
            scaleX = 1.25;
            scaleY = .72;
        }
        if (compact) { scaleX *= .9; scaleY *= .9; }
        if (/large ceramic/.test(label)) { scaleX *= 1.08; scaleY *= 1.08; }
        if (form === "bag" && /wine/.test(label)) scaleX *= .65;
        if (form === "hat" && /trucker/.test(label)) shape += '<path d="M115 32q48 8 59 55l-37 9Z" fill="url(#mesh)"/>';
        if (form === "mug" && /heat-reveal/.test(label)) shape = shape.replace('fill="url(#ink)"', 'fill="#20282d"');
        if (form === "card" && /invitation|greeting|christmas|ramadan|save-the-date/.test(label)) shape += '<path d="M62 45h115v62H62z" fill="none" stroke="#d7e3e9"/>';
        const transform = 'translate(120 75) scale(' + scaleX + ' ' + scaleY + ') translate(-120 -75)';
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="150" viewBox="0 0 240 150"><defs><linearGradient id="ink" x2="1" y2="1"><stop stop-color="' + light + '"/><stop offset="1" stop-color="' + dark + '"/></linearGradient><linearGradient id="studio" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="' + backdrop + '"/></linearGradient><filter id="shadow"><feGaussianBlur stdDeviation="5"/></filter><pattern id="mesh" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#c1d4db"/></pattern></defs>' +
            '<rect width="240" height="150" fill="url(#studio)"/><ellipse cx="120" cy="127" rx="73" ry="6" fill="#173746" opacity=".20" filter="url(#shadow)"/>' +
            '<g transform="' + transform + '">' + (stacked ? '<g transform="translate(-9 -4) rotate(-8 120 75)" opacity=".32">' + shape + '</g>' : '') + shape + '</g>' +
            '<text x="120" y="145" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.3" letter-spacing=".5" font-weight="700" fill="#003459">' + xml(name.toUpperCase()) + '</text></svg>';
        return "data:image/svg+xml," + encodeURIComponent(svg);
    };
})();
