const STOP_WORDS = new Set([
  "and", "the", "for", "with", "that", "this", "from", "you", "your", "are", "our", "will",
  "have", "has", "was", "were", "job", "role", "work", "team", "using", "use", "able", "about",
  "into", "than", "then", "they", "their", "them", "who", "what", "when", "where", "which",
  "why", "how", "can", "may", "must", "should", "experience", "skills", "candidate", "responsibilities"
]);

const IMPORTANT_TERMS = [
  "react", "node", "express", "mongodb", "mongoose", "javascript", "typescript", "python",
  "java", "spring", "sql", "postgresql", "mysql", "aws", "azure", "docker", "kubernetes",
  "git", "github", "rest", "graphql", "api", "jwt", "redux", "tailwind", "bootstrap",
  "html", "css", "testing", "jest", "cypress", "ci", "cd", "agile", "scrum", "frontend",
  "backend", "fullstack", "microservices", "database", "security", "authentication"
];

export const extractKeywords = (text = "", limit = 18) => {
  const normalized = text.toLowerCase().replace(/[^a-z0-9+#.\s-]/g, " ");
  const tokens = normalized.split(/\s+/).filter(Boolean);
  const counts = new Map();

  for (const token of tokens) {
    if (token.length < 3 || STOP_WORDS.has(token)) continue;
    counts.set(token, (counts.get(token) || 0) + 1);
  }

  for (const term of IMPORTANT_TERMS) {
    if (normalized.includes(term)) {
      counts.set(term, (counts.get(term) || 0) + 3);
    }
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word]) => word);
};

