"use strict";
//----------- Keywords List Start-----------
const design_theme_subject = [
    "Sports",
    "Business",
    "Political",
    "Party / Celebration",
    "School / Education",
    "Household / Interior",
    "Animals",
    "Dog",
    "Cat",
    "Bird",
    "Farm Animals",
    "Turtle",
    "Shark",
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
// -----------Style Modifiers Start-----------
// const style_modifier: readonly string[][] = [
// 	[
// 		"Abstract Art",
// 		"Geometric Design",
// 		"Organic / Fluid Design",
// 		"Hand-drawn / Sketch Art",
// 		"Collage",
// 		"Graffiti / Street Art",
// 		"Pop Art",
// 		"Surrealism",
// 		"Expressionism",
// 		"Cartoon / Anime",
// 	],
// 	[
// 		"Flat Design",
// 		"3D Rendered",
// 		"Gradient Heavy",
// 		"Line Art",
// 		"Monochrome",
// 		"Duotone",
// 		"Neon Glow",
// 		"Metallic / Chrome",
// 		"Vintage / Retro",
// 		"Futuristic / Sci-Fi",
// 	],
// 	[
// 		"Playful",
// 		"Serious",
// 		"Elegant",
// 		"Bold",
// 		"Grunge",
// 		"Whimsical",
// 		"Corporate",
// 		"Rustic",
// 		"Cozy",
// 		"Energetic",
// 	],
// 	[
// 		"Japanese Ukiyo-e",
// 		"African Tribal Patterns",
// 		"Latin American Folk Art",
// 		"Scandinavian Minimalism",
// 		"Bauhaus",
// 		"Art Deco",
// 		"Celtic Knotwork",
// 		"Native Ameircan Motifs",
// 		"Garifuna Motifs",
// 	],
// ];
class StyleModifier {
    artistic_style = [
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
    design_aesthetics = [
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
    ];
    mood_tone = [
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
    ];
    cultural_regional_influences = [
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
}
// -----------Style Modifiers End-----------
//-----------Keywords List End-----------
// const output_template: string = `I need a ${style_modifier} ${type_of_design} about ${design_theme_subject} based on ${time_period} ${market_location} to target ${target_audience}.`;
class PromptString {
    rand_style;
    // rand_style_secondary: number | undefined;
    rand_design;
    rand_theme;
    rand_time;
    rand_market;
    rand_target;
    constructor() {
        this.rand_style = Math.floor(Math.random() * (StyleModifier.length - 1));
        console.log(this.rand_style);
        // this.rand_style_secondary = Math.floor(Math.random() * (style_modifier[rand_style].length - 1));
        this.rand_design = Math.floor(Math.random() * (design_theme_subject.length - 1));
        this.rand_theme = Math.floor(Math.random() * (design_theme_subject.length - 1));
        this.rand_time = Math.floor(Math.random() * (time_period.length - 1));
        this.rand_market = Math.floor(Math.random() * (market_location.length - 1));
        this.rand_target = Math.floor(Math.random() * (target_audience.length - 1));
    }
}
function RandomNumber(max = 1) {
    return Math.floor(Math.random() * max);
}
function TestGeneratePrompt() {
    // let rand_style: number | undefined;
    // rand_style = (RandomNumber(style_modifier.length - 1));
    // let rand_style_secondary: number | undefined; 
    // rand_style_secondary = RandomNumber(
    // 	style_modifier[rand_style].length - 1
    // );
    // let rand_design: number = RandomNumber(type_of_design.length - 1);
    // let rand_theme: number = RandomNumber(design_theme_subject.length - 1);
    // let rand_time: number = RandomNumber(time_period.length - 1);
    // let rand_market: number = RandomNumber(market_location.length - 1);
    // let rand_target: number = RandomNumber(target_audience.length - 1);
    // return `I need a ${style_modifier[rand_style][rand_style_secondary]} ${type_of_design[rand_design]} about ${design_theme_subject[rand_theme]} based on ${time_period[rand_time]} ${market_location[rand_market]} to target ${target_audience[rand_target]}.`;
    // 	console.log(
    // 		`I need a ${style_modifier[rand_style][rand_style_secondary]} ${type_of_design[rand_design]} about ${design_theme_subject[rand_theme]} based on ${time_period[rand_time]} ${style_modifier[0][rand_style_secondary]} to target ${market_location[rand_market]} ${target_audience[rand_target]}.`,
    // 	);
    const test = new PromptString();
    console.log(test.rand_style);
}
TestGeneratePrompt();
