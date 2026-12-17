export function addKeyword(keywords, newKeyword) {
    const trimmed = keywords.trim();
  
    if (trimmed === "") {
      return newKeyword;
    }
  
    if (trimmed.split(" ").includes(newKeyword)) {
      return keywords;
    }
  
    return trimmed + " " + newKeyword;
  }