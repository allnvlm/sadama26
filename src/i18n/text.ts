// Keep a number and its unit on the same line: "14 min", "1,2 km", "2–2,5 h".
export const keepUnits = (s: string) => s.replace(/(\d) (min|km|m|h)\b/g, '$1\u00a0$2');
