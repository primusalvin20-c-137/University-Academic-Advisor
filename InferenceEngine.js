// Backward-chaining goal evaluation with conflict resolution by specificity, then certainty factor.
class InferenceEngine {
  constructor(knowledgeBase) { this.rules = knowledgeBase.rules || []; }
  matches(condition, facts) {
    if (condition === true) return true;
    if (typeof condition !== "object") return false;
    return Object.entries(condition).every(([key,value]) => {
      if (key === "intent") return facts.intent === value;
      return facts.features?.[key] === value;
    });
  }
  solve(facts) {
    const candidates = this.rules.filter(r => this.matches(r.if, facts));
    candidates.sort((a,b) => {
      const specificity = Object.keys(b.if).length - Object.keys(a.if).length;
      return specificity || b.cf - a.cf;
    });
    // Keep all fired rules for explainability; highest-specificity rule is the primary decision.
    const fired = candidates;
    const primary = fired[0] || null;
    if (!primary) return {primary:null, fired:[], result:{status:"GENERAL_QUERY",message:"I could not map that question to a specific academic procedure. Try asking about registration, exams, academic leave, credit transfer or progression."}};
    return {primary, fired, result:primary.then};
  }
}
window.InferenceEngine = InferenceEngine;
