(() => {
    // Paste public Instagram post or Reel URLs here, newest first.
    const postLinks = [];
    const section = document.querySelector(".imprint-instagram");
    const list = section.querySelector(".imprint-instagram-posts");
    const posts = new Set();

    for (const link of postLinks) {
        let url;
        try {
            url = new URL(link);
        } catch {
            continue;
        }
        const post = url.pathname.match(/^\/(p|reel)\/([\w-]+)\/?$/);
        if (url.protocol === "https:" && /^(www\.)?instagram\.com$/.test(url.host) && post) {
            posts.add(`https://www.instagram.com/${post[1]}/${post[2]}/`);
        }
    }

    for (const post of posts) {
        const item = document.createElement("li");
        const frame = document.createElement("iframe");
        frame.src = post + "embed/";
        frame.title = "Instagram post " + (list.children.length + 1);
        frame.loading = "lazy";
        frame.allowFullscreen = true;
        frame.referrerPolicy = "strict-origin-when-cross-origin";

        const link = document.createElement("a");
        link.href = post;
        link.textContent = "View on Instagram";
        item.append(frame, link);
        list.append(item);
    }

    if (posts.size) {
        section.querySelector(".imprint-instagram-empty").hidden = true;
        list.hidden = false;
    }
})();
