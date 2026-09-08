//----------- Keywords List Start-----------
const design_theme_subject = [
    "Sports",
    "Business",
    "Political",
    "Parties / Celebrations",
    "Schools / Education",
    "Household Items / Interior Designs",
    "Animals",
    "Dogs",
    "Cats",
    "Birds",
    "Farm Animals",
    "Turtles",
    "Sharks",
    "Fish",
    "Aquatic Animals",
    "Technology",
    "Nature",
    "Trees",
    "Flowers",
    "Landscape",
    "Seascape",
    "Space",
    "Vehicles",
    "Cars",
    "Bicycles",
    "Motorcycles / Scooters",
    "Boats",
    "Planes",
    "Rockets",
    "Trains",
    "Food & Drink",
    "Coffee",
    "Bakery",
    "Fast Food",
    "Fruit",
    "Fine Dining",
    "Groceries",
];
const time_period = [
    "2000's",
    "2010's",
    "50's",
    "60's",
    "70's",
    "80's",
    "90's",
    "Futuristic / Sci-Fi",
    "Retro / Vintage",
];
const market_location = [
    "Local",
    "Regional",
    "*Random Country",
    "Urban / City",
    "Rural / Countryside",
    "Coastal / Island",
];
const target_audience = [
    "Kids",
    "Teens",
    "Young Adults",
    "Parents",
    "Elderly",
    "Tourists",
    "Businesses",
    "Churches",
    "Teachers",
    "Students",
    "Government Officials",
    "Gamers",
    "Artists / Creatives",
    "Athletes",
    "Sports Fans",
];
const type_of_design = [
    "Sign",
    "Logo",
    "Poster",
    "Banner",
    "Business Card",
    "Wall Decal / Wallpaper",
    "Clothing / Uniform",
    "Packaging",
    "Sticker / Label",
    "Social Media Graphic",
    "Song / Album Cover",
    "Book / Magazine Cover",
    "Webpage",
    "Video Game Menu",
    "Video Game Loading Screen",
];
const art_style = [
    "Abstract Art",
    "Geometric Design",
    "Organic / Fluid Design",
    "Hand-drawn / Sketch Art",
    "Collage",
    "Graffiti / Street Art",
    "Pop Art",
    "Surrealism",
    "Expressionism",
    "Cartoon / Anime",
];
// -----------Style Modifiers Start-----------
const style_modifier = [
    "Flat Design",
    "3D Rendered",
    "Gradient Heavy",
    "Line Art",
    "Monochrome",
    "Duotone",
    "Neon Glow",
    "Metallic / Chrome",
    "Vintage / Retro",
    "Futuristic / Sci-Fi",
    "Playful",
    "Serious",
    "Elegant",
    "Bold",
    "Grunge",
    "Whimsical",
    "Corporate",
    "Rustic",
    "Cozy",
    "Energetic",
    "Japanese Ukiyo-e",
    "African Tribal Patterns",
    "Latin American Folk Art",
    "Scandinavian Minimalism",
    "Bauhaus",
    "Art Deco",
    "Celtic Knotwork",
    "Native Ameircan Motifs",
    "Garifuna Motifs",
];
function RandomNumber(max = 1) {
    return Math.floor(Math.random() * max);
}
export function GeneratePrompt() {
    let rand_style_modidfier = RandomNumber(style_modifier.length - 1);
    let rand_art_style = RandomNumber(art_style.length - 1);
    let rand_design = RandomNumber(type_of_design.length - 1);
    let rand_theme = RandomNumber(design_theme_subject.length - 1);
    let rand_time = RandomNumber(time_period.length - 1);
    let rand_market = RandomNumber(market_location.length - 1);
    let rand_target = RandomNumber(target_audience.length - 1);
    // console.log(
    // 	`I need a ${style_modifier[rand_style_modidfier]} ${type_of_design[rand_design]} about ${design_theme_subject[rand_theme]} based on ${time_period[rand_time]} ${art_style[rand_art_style]} to target ${market_location[rand_market]} ${target_audience[rand_target]}.`,
    // );
    return `I need a ${style_modifier[rand_style_modidfier]} ${type_of_design[rand_design]} about ${design_theme_subject[rand_theme]} based on ${time_period[rand_time]} ${art_style[rand_art_style]} to target ${market_location[rand_market]} ${target_audience[rand_target]}.`;
}
// const button = document.getElementById("generateButton");
// button?.addEventListener("click", TestGeneratePrompt);
// TestGeneratePrompt();
//# sourceMappingURL=prompt_generator.js.map