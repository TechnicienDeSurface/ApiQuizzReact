export function shuffleArray(array: any[]) {
  const newArray = [...array];

  for (let i = newArray.length - 1; i > 0; i--) {
    
    const indexRandom = Math.floor(Math.random() * (i + 1));

    const temporary = newArray[i];
    newArray[i] = newArray[indexRandom];
    newArray[indexRandom] = temporary;
  }

  return newArray;
}

export const decodeHTML = (html: string): string => {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.documentElement.textContent || "";
};