// Generic product and format names. Availability and pricing are confirmed by quote.
const imprintProductGroups = [
    ["Bags & Packaging", "Custom Packaging", "Pillow packaging A4|Pillow packaging A5|Paper shopping bags A3|Paper shopping bags A4|Paper shopping bags A5|Extra-large paper shopping bags|Wine bottle gift bags|Courier mailers A3|Courier mailers A4|Black cotton totes|Cream cotton totes|Drawstring bags|Black waist bags|White waist bags|Custom gift boxes"],
    ["Banners & Large Format", "General Printing", "Flex banner 7 × 3 ft|Flex banner 5 × 3 ft|Roll-up banner with wide base|Roll-up banner with compact base|Snap-open display frames|X-frame banners|Teardrop flags|Event backdrop banners|A4 tabletop roller displays|Oversized presentation cheques|Social photo frame boards|Door banners|Foam display boards"],
    ["Brochures & booklets", "General Printing", "Tri-fold brochures|A5 bi-fold brochures|A4 bi-fold brochures|Custom comic booklets|Food and drink menus"],
    ["Business Cards", "General Printing", "Single-sided business cards|Double-sided business cards|Single-sided square business cards|Double-sided square business cards"],
    ["Calendars", "General Printing", "Custom calendars|A5 desk calendar with 7 sheets|A5 desk calendar with 13 sheets|A3 wall calendar with 7 sheets|A3 wall calendar with 13 sheets|A2 wall calendar with 7 sheets|A2 wall calendar with 13 sheets"],
    ["Campaign print", "Promotional Products", "Campaign print packs|Navy campaign tees|Black campaign tees|White campaign tees"],
    ["Caps & Hats", "Branded Merchandise", "Trucker caps|Black beanies|Navy beanies|White beanies|Black bucket hats|White bucket hats|Navy bucket hats|Black snapback caps|White snapback caps|Navy snapback caps|Durags"],
    ["Clothing & Apparel", "Branded Merchandise", "Grey joggers|White singlets|Ivory tees|Grey tees|White sweatshirts|Navy sweatshirts|Black sweatshirts|White socks|Navy aprons|Navy face towels|White face towels|Navy hoodies|Black hoodies|White hoodies|Event sashes|Baby bodysuits"],
    ["Stickers & Labels", "Custom Packaging", "Clothing swing tags|Product label stickers|Square stickers 3.5 in|Round stickers 3.5 in|Bumper decals 7 × 3 in"],
    ["Corporate Gifts", "Corporate Gifts", "Executive notebooks|Business card cases|Mouse mats|Branded water bottles|Branded block pads|Metal key rings|Custom pens|Branded USB drives|Phone grips|Throw cushions|Insulated bottles|Soft-touch bottles"],
    ["Letterheads", "General Printing", "Continuation paper|Custom letterheads"],
    ["Envelopes", "General Printing", "DL envelopes|C4 envelopes"],
    ["Flyers & Handbills", "General Printing", "A4 single-sided flyers|A4 double-sided flyers|A5 single-sided flyers|A5 double-sided flyers|A6 single-sided flyers|A6 double-sided flyers|DL single-sided flyers|DL double-sided flyers"],
    ["Frames & Wall Art", "General Printing", "Landscape canvas prints|Square canvas prints"],
    ["Greeting cards", "General Printing", "Ramadan greeting cards|A6 postcards|Thank-you cards|Square Christmas cards|Christmas cards"],
    ["ID cards", "General Printing", "Portrait ID cards|Landscape ID cards"],
    ["Mugs", "Branded Merchandise", "Heat-reveal mugs|Classic ceramic mugs|Large ceramic mugs"],
    ["Notepads", "General Printing", "A4 notepads|A5 notepads|A6 notepads"],
    ["Posters", "General Printing", "A1 posters|A2 posters|A3 posters"],
    ["Presentation Folders", "General Printing", "Presentation folders"],
    ["Promotional items", "Promotional Products", "Branded umbrellas|Polyester promotional umbrellas"],
    ["Wedding stationery", "Event Souvenirs", "A6 save-the-date cards|Wedding invitations"]
];

const imprintSlug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const imprintProductSpecs = {
    "Bags & Packaging": ["Packaging for retail purchases, dispatch or gifts.", "Kraft paper|Coated paper|Paperboard", "Uncoated|Matte|Gloss", "bag"],
    "Banners & Large Format": ["Large-format graphics for displays, events and promotions.", "Vinyl|Fabric|Foam board", "Indoor|Outdoor|Stand or mounting", "banner"],
    "Brochures & booklets": ["Folded or bound print for menus, programmes and company information.", "Coated paper|Uncoated paper", "Matte|Gloss|Uncoated", "fold"],
    "Business Cards": ["Printed contact cards for introductions, networking and appointments.", "Cardstock|Textured cardstock", "Matte|Gloss|Uncoated", "card"],
    "Calendars": ["Custom calendars for desks, walls and year-round brand visibility.", "Coated paper|Uncoated paper", "Wire binding|Custom binding", "calendar"],
    "Campaign print": ["Custom print and apparel for outreach and events.", "Paper|Cotton|Blended fabric", "Request a print finish", "shirt"],
    "Caps & Hats": ["Branded headwear for teams, events and giveaways.", "Cotton|Polyester|Blended fabric", "Embroidery|Printed branding", "hat"],
    "Clothing & Apparel": ["Custom apparel and textile merchandise for teams and events.", "Cotton|Polyester|Blended fabric", "Printed branding|Embroidery", "shirt"],
    "Stickers & Labels": ["Adhesive graphics for products, packaging and promotions.", "Paper label stock|Vinyl label stock", "Matte|Gloss|Custom cut", "sticker"],
    "Corporate Gifts": ["Branded items for teams, clients and event gifts.", "Confirm the material for this item", "Printed branding|Engraving where suitable", "gift"],
    "Letterheads": ["Business stationery for correspondence and official documents.", "Uncoated paper|Textured paper", "Uncoated|Custom stock", "sheet"],
    "Envelopes": ["Custom envelopes for company mail and printed inserts.", "Uncoated paper|Kraft paper", "Printed front|Custom closure", "envelope"],
    "Flyers & Handbills": ["Printed handouts for offers, launches and event information.", "Coated paper|Uncoated paper", "Matte|Gloss|Uncoated", "sheet"],
    "Frames & Wall Art": ["Display prints for offices, events or interior spaces.", "Canvas|Photo paper", "Stretched canvas|Framed", "frame"],
    "Greeting cards": ["Personalised cards for occasions, messages and customer thank-yous.", "Cardstock|Textured cardstock", "Matte|Uncoated|Folded", "card"],
    "ID cards": ["Printed identification for staff, visitors and event attendees.", "PVC|Cardstock", "Single-sided|Double-sided", "card"],
    "Mugs": ["Custom drinkware for branded gifts and promotional sets.", "Ceramic", "Printed design|Wrap design", "mug"],
    "Notepads": ["Branded writing pads for meetings, desks and giveaways.", "Uncoated paper|Card backing", "Top glued|Side glued", "pad"],
    "Posters": ["Large printed graphics for campaigns, announcements and indoor displays.", "Coated paper|Poster paper", "Matte|Gloss", "sheet"],
    "Presentation Folders": ["Branded folders for proposals, documents and meeting packs.", "Cardstock|Coated cardstock", "Matte|Gloss|Pockets", "folder"],
    "Promotional items": ["Custom-branded merchandise for promotions and events.", "Confirm the material for this item", "Printed branding", "umbrella"],
    "Wedding stationery": ["Printed invitations and stationery for weddings and celebrations.", "Cardstock|Textured cardstock", "Uncoated|Matte|Special finish enquiry", "card"]
};

function imprintProductFormat(name, category) {
    const size = name.match(/\b(?:A[1-6]|DL|C4)\b|\d+(?:\.\d+)? × \d+(?:\.\d+)? (?:ft|in)|\d+(?:\.\d+)? in/);
    if (size) return size[0];
    if (/square/i.test(name)) return "Square (confirm dimensions)";
    if (/tote|waist bag|drawstring/i.test(name)) return "Confirm bag dimensions";
    if (/caps|hats|beanies|durags/i.test(name)) return "Confirm head size or fit";
    if (/mugs|bottles/i.test(name)) return "Confirm capacity";
    if (category === "Clothing & Apparel" || /campaign tees/i.test(name)) return "Confirm garment sizes and size breakdown";
    return "Confirm finished dimensions";
}

function imprintProductSpec(name, category, description, materials, finishes, art) {
    if (/cotton totes|drawstring bags|waist bags/i.test(name)) return ["Custom carry bags for events, retail and giveaways.", "Cotton|Polyester|Confirm fabric", "Printed branding|Confirm placement", "tote"];
    if (/courier mailers/i.test(name)) return ["Branded mailers for dispatch and order presentation.", "Courier film|Confirm mailer stock", "Printed logo|Confirm closure", "envelope"];
    if (/campaign print packs/i.test(name)) return ["Combine handouts and display print for an outreach brief.", "Coated paper|Uncoated paper", "Confirm pack contents", "sheet"];
    if (/notebooks|block pads/i.test(name)) return ["Branded writing stationery for meetings and gifting.", "Paper|Card cover", "Printed cover|Confirm binding", "pad"];
    if (/water bottles|insulated bottles|soft-touch bottles/i.test(name)) return ["Reusable drinkware for branded gifts and merchandise.", "Stainless steel|Confirm body material", "Printed branding|Engraving where suitable", "bottle"];
    if (/custom pens|usb drives|key rings|phone grips/i.test(name)) return [description, "Confirm body material", "Printed branding|Confirm marking area", "gift"];
    return [description, materials, finishes, art];
}

const imprintCategoryOrder = ["Business Cards", "Flyers & Handbills", "Brochures & booklets", "Banners & Large Format", "Bags & Packaging", "Calendars", "Corporate Gifts", "Clothing & Apparel", "Caps & Hats", "Mugs", "Stickers & Labels", "ID cards", "Letterheads", "Envelopes", "Notepads", "Posters", "Frames & Wall Art", "Presentation Folders", "Promotional items", "Wedding stationery"];

const imprintProducts = imprintProductGroups.flatMap(([category, service, items]) =>
    items.split("|").map(name => {
        const [description, materials, finishes, art] = imprintProductSpec(name, category, ...imprintProductSpecs[category]);
        const id = imprintSlug(name);
        return { id, name, category, service, description, art,
            size: imprintProductFormat(name, category), materials: materials.split("|"), finishes: finishes.split("|"),
            image: {
                card: "./product-images/" + id + ".webp",
                detail: "./product-images/" + id + "-large.webp",
                alt: "Pelinks Imprint product mockup: " + name
            } };
    })
);
