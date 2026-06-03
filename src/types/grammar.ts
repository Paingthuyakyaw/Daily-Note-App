export type GrammarMatch = {
  offset: number;
  length: number;
  message: string;
  shortMessage: string;
  replacements: string[];
  ruleId: string;
  ruleDescription: string;
  ruleIssueType: string;
  ruleCategoryId: string;
  ruleCategoryName: string;
};

export type GrammarCheckData = {
  language: string;
  text: string;
  matches: GrammarMatch[];
};

export type GrammarCheckResponse = {
  message: string;
  data: GrammarCheckData;
};

export type GrammarCheckPayload = {
  text: string;
  language?: string;
};
