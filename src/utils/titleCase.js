const titleCaseAcronyms = new Map([
  ["AC", "AC"],
  ["AI", "AI"],
  ["API", "API"],
  ["AMC", "AMC"],
  ["B2B", "B2B"],
  ["BBQ", "BBQ"],
  ["DIY", "DIY"],
  ["FAJ", "FAJ"],
  ["FAQ", "FAQ"],
  ["FAQS", "FAQs"],
  ["GCC", "GCC"],
  ["GE", "GE"],
  ["HVAC", "HVAC"],
  ["IFB", "IFB"],
  ["LED", "LED"],
  ["LG", "LG"],
  ["MEP", "MEP"],
  ["OEM", "OEM"],
  ["PCB", "PCB"],
  ["PPM", "PPM"],
  ["SKM", "SKM"],
  ["TCL", "TCL"],
  ["TV", "TV"],
  ["UAE", "UAE"],
  ["UK", "UK"],
  ["USA", "USA"],
  ["VRF", "VRF"],
  ["VRV", "VRV"],
]);

export function toTitleCase(value) {
  if (typeof value !== "string") return value;

  return value.replace(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu, (word) => {
    const acronym = titleCaseAcronyms.get(word.toUpperCase());
    if (acronym) return acronym;
    const possessive = word.match(/^(.+)(['’]s)$/i);
    const baseAcronym = possessive && titleCaseAcronyms.get(possessive[1].toUpperCase());
    if (baseAcronym) return baseAcronym + possessive[2].toLowerCase();
    if (/[a-z][A-Z]/.test(word)) return word;

    const lowercaseWord = word.toLowerCase();
    return lowercaseWord.charAt(0).toUpperCase() + lowercaseWord.slice(1);
  });
}
