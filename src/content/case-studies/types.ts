export type CaseStudyDecision = {
  title: string;
  context: string;
  decision: string;
  tradeoff: string;
};

export type CaseStudyCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  facts: readonly { label: string; value: string }[];
  problem: {
    title: string;
    paragraphs: readonly string[];
  };
  architecture: {
    title: string;
    intro: string;
    diagramAriaLabel: string;
    diagramCaption: string;
    diagram: {
      browserTitle: string;
      browserSub: string;
      webTitle: string;
      webSub: string;
      apiTitle: string;
      apiSub: string;
      dbTitle: string;
      dbSub: string;
      storageTitle: string;
      storageSub: string;
      authTitle: string;
      authSub: string;
      obsTitle: string;
      obsSub: string;
      edgeHttps: string;
      edgeSsr: string;
      edgeRest: string;
      edgeAuth: string;
      edgeSql: string;
      edgeObs: string;
      edgeLogin: string;
      edgeErrors: string;
      edgeCovers: string;
      edgeUpload: string;
    };
    highlights: readonly string[];
  };
  decisions: {
    title: string;
    items: readonly CaseStudyDecision[];
  };
  quality: {
    title: string;
    intro: string;
    highlights: readonly string[];
  };
};
