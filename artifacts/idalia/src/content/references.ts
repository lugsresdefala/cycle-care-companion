export interface Citation {
  text: string;
  /** Assunto, exibido ao lado da referência. */
  tag: string;
  pmid: string;
}

/** Referências citadas nas páginas públicas. Cada PMID foi conferido no PubMed. */
export const CITATIONS: Record<string, Citation> = {
  acog2017: {
    text: "ACOG. Committee Opinion No. 700: methods for estimating the due date. Obstet Gynecol. 2017;129(5):e150-4.",
    tag: "Datação",
    pmid: "28426621",
  },
  robinson1975: {
    text: "Robinson HP, Fleming JEE. A critical evaluation of sonar “crown-rump length” measurements. Br J Obstet Gynaecol. 1975;82(9):702-10.",
    tag: "CCN",
    pmid: "1182090",
  },
  hadlock1984: {
    text: "Hadlock FP, Deter RL, Harrist RB, Park SK. Estimating fetal age: computer-assisted analysis of multiple fetal growth parameters. Radiology. 1984;152(2):497-501.",
    tag: "Biometria",
    pmid: "6739822",
  },
  hadlock1985: {
    text: "Hadlock FP, Harrist RB, Sharman RS, Deter RL, Park SK. Estimation of fetal weight with the use of head, body, and femur measurements: a prospective study. Am J Obstet Gynecol. 1985;151(3):333-7.",
    tag: "Peso fetal",
    pmid: "3881966",
  },
  hadlock1991: {
    text: "Hadlock FP, Harrist RB, Martinez-Poyer J. In utero analysis of fetal growth: a sonographic weight standard. Radiology. 1991;181(1):129-33.",
    tag: "Peso fetal",
    pmid: "1887021",
  },
  papageorghiou2014: {
    text: "Papageorghiou AT, Ohuma EO, Altman DG, et al. International standards for fetal growth based on serial ultrasound measurements: the Fetal Growth Longitudinal Study of the INTERGROWTH-21st Project. Lancet. 2014;384(9946):869-79.",
    tag: "Crescimento",
    pmid: "25209488",
  },
  stirnemann2017: {
    text: "Stirnemann J, Villar J, Salomon LJ, et al. International estimated fetal weight standards of the INTERGROWTH-21st Project. Ultrasound Obstet Gynecol. 2017;49(4):478-86.",
    tag: "Crescimento",
    pmid: "27804212",
  },
  gordijn2016: {
    text: "Gordijn SJ, Beune IM, Thilaganathan B, et al. Consensus definition of fetal growth restriction: a Delphi procedure. Ultrasound Obstet Gynecol. 2016;48(3):333-9.",
    tag: "Restrição de crescimento",
    pmid: "26909664",
  },
  lees2020: {
    text: "Lees CC, Stampalija T, Baschat AA, et al. ISUOG Practice Guidelines: diagnosis and management of small-for-gestational-age fetus and fetal growth restriction. Ultrasound Obstet Gynecol. 2020;56(2):298-312.",
    tag: "Doppler",
    pmid: "32738107",
  },
  ogorman2017: {
    text: "O’Gorman N, Wright D, Poon LC, et al. Accuracy of competing-risks model in screening for pre-eclampsia by maternal factors and biomarkers at 11-13 weeks’ gestation. Ultrasound Obstet Gynecol. 2017;49(6):751-5.",
    tag: "Pré-eclâmpsia",
    pmid: "28067011",
  },
  rolnik2017: {
    text: "Rolnik DL, Wright D, Poon LC, et al. Aspirin versus placebo in pregnancies at high risk for preterm preeclampsia. N Engl J Med. 2017;377(7):613-22.",
    tag: "Pré-eclâmpsia",
    pmid: "28657417",
  },
  kagan2008: {
    text: "Kagan KO, Wright D, Baker A, Sahota D, Nicolaides KH. Screening for trisomy 21 by maternal age, fetal nuchal translucency thickness, free beta-human chorionic gonadotropin and pregnancy-associated plasma protein-A. Ultrasound Obstet Gynecol. 2008;31(6):618-24.",
    tag: "Trissomias",
    pmid: "18461550",
  },
  wilcox1995: {
    text: "Wilcox AJ, Weinberg CR, Baird DD. Timing of sexual intercourse in relation to ovulation. N Engl J Med. 1995;333(23):1517-21.",
    tag: "Período fértil",
    pmid: "7477165",
  },
  wilcox2000: {
    text: "Wilcox AJ, Dunson D, Baird DD. The timing of the “fertile window” in the menstrual cycle: day specific estimates from a prospective study. BMJ. 2000;321(7271):1259-62.",
    tag: "Período fértil",
    pmid: "11082086",
  },
};

export const pubmedUrl = (pmid: string) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
