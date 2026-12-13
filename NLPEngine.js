// Browser-native NLP: tokenization, normalization, chunking, lightweight NER and feature extraction.
class NLPEngine {
  constructor() {
    this.stop = new Set(["the","a","an","is","am","are","was","were","to","for","of","in","on","at","and","or","my","i","me","you","we","do","does","can","could","please","ni","na","ya","wa"]);
    this.lexicon = {
      registration:["register","registration","enrol","enroll","unit","course","prerequisite","ongeza","unit yangu"],
      special_exam:["special exam","special examination","missed exam","sikufanya exam","deferred exam"],
      supplementary:["supplementary","sup","supplementary exam"],
      retake:["retake","repeat","resit","failed exam","carry","carryover"],
      academic_leave:["academic leave","leave of absence","pause studies","break from school"],
      credit_transfer:["credit transfer","transfer credits","exempt","exemption","equivalence"],
      progression:["progression","proceed","move to next year","gpa","academic standing"],
      marks_query:["marks","mark","grade","result","score"],
      fees:["fees","fee balance","school fees","payment","finance"],
      deadline:["deadline","closing date","when does registration close","academic calendar"],
      deferment:["defer","deferment","postpone studies"],
      graduation:["graduate","graduation","clearance","complete course"],
      appeal:["appeal","complain","challenge result","review decision"],
      course_info:["what is","course details","unit details","curriculum","course code"]
    };
    this.stems = {"registering":"register","registered":"register","registration":"register","enrolled":"enrol","examinations":"exam","examination":"exam","units":"unit","courses":"course","marks":"mark","fees":"fee","transferred":"transfer","transferring":"transfer"};
  }
  tokenize(text) {
    return (text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?|\d+(?:\.\d+)?/g) || []);
  }
  stem(token) { return this.stems[token] || token; }
  extract(text) {
    const tokens = this.tokenize(text);
    const normalized = tokens.map(t => this.stem(t));
    const clean = normalized.filter(t => !this.stop.has(t));
    const courseMatches = [...text.toUpperCase().matchAll(/\b[A-Z]{2,5}\s?-?\s?\d{2,4}\b/g)].map(m => m[0].replace(/\s+/g," "));
    const gpaMatch = text.match(/\b(?:gpa\s*)?([0-4]\.\d{1,2})\b/i);
    const markMatch = text.match(/\b(?:mark|score|got|scored)\s*(?:of\s*)?(\d{1,3})\s*%?/i) || text.match(/\b(\d{1,3})\s*%\b/);
    const yearMatch = text.match(/\b(?:semester|sem|year)\s*(one|two|three|four|1|2|3|4)\b/i);
    const lower = text.toLowerCase();
    let intent = "general";
    let best = 0;
    for (const [name, phrases] of Object.entries(this.lexicon)) {
      const score = phrases.reduce((n,p) => n + (lower.includes(p) ? p.split(" ").length + 1 : 0), 0);
      if (score > best) { best = score; intent = name; }
    }
    const negation = /\b(no|not|never|without|si|hapana|sija|sikuna)\b/i.test(text);
    const reason = /\b(because|due to|sick|ill|hospital|bereavement|family|accident|medical|reason|ugonjwa)\b/i.test(text);
    const institution = /\b(university|college|institution|campus|kabianga|nairobi|ku)\b/i.test(text);
    const failed = /\b(fail|failed|resit|repeat|carry)\b/i.test(text);
    const semester = !!yearMatch || /\bsemester\s*[12]\b/i.test(text);
    return {
      raw:text, tokens, normalized, contentTokens:clean, intent,
      entities:{courses:courseMatches, gpa:gpaMatch?Number(gpaMatch[1]):null, mark:markMatch?Number(markMatch[1]):null, semester:yearMatch?yearMatch[0]:null},
      features:{hasCourse:courseMatches.length>0, hasGpa:!!gpaMatch, hasMark:!!markMatch, hasSemester:semester, hasReason:reason, hasInstitution:institution, hasFailedMark:failed, negation},
      chunks: {courseCodes:courseMatches, numbers:tokens.filter(t=>/^\d/.test(t)), keyPhrases:clean.slice(0,12)}
    };
  }
}
window.NLPEngine = NLPEngine;
