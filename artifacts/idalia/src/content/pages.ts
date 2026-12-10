import type { Block, Faq, PublicPage } from "./types";

const p = (text: string): Block => ({ kind: "p", text });
const links = (...items: { to: string; label: string }[]): Block => ({ kind: "links", items });

const REDATING_TABLE: Block = {
  kind: "table",
  caption: "Limites para redatar a gestação pelo ultrassom (ACOG, 2017)",
  head: ["Idade gestacional pela DUM", "Redatar se a diferença passar de"],
  rows: [
    ["Até 8 semanas e 6 dias", "5 dias"],
    ["9 semanas a 15 semanas e 6 dias", "7 dias"],
    ["16 semanas a 21 semanas e 6 dias", "10 dias"],
    ["22 semanas a 27 semanas e 6 dias", "14 dias"],
    ["28 semanas ou mais", "21 dias"],
  ],
};

const REDATING_RULE = p(
  "Vale a DUM enquanto a diferença ficar dentro do limite para a época do exame; acima dele, a gestação é redatada pelo ultrassom (ACOG, 2017).",
);

// ── Perguntas frequentes ────────────────────────────────────────────────────

const FAQ_BIOMETRY: Faq = {
  question: "Como calcular a idade gestacional pela biometria fetal com precisão?",
  blocks: [
    p(
      "No primeiro trimestre, pelo comprimento cabeça-nádega (CCN), com margem de 5 a 7 dias para mais ou para menos até 13 semanas e 6 dias. Com CCN acima de 84 mm, usa-se a biometria composta: diâmetro biparietal (DBP), circunferência cefálica (CC), circunferência abdominal (CA) e comprimento do fêmur (CF). A margem cresce com a gestação e fica entre 21 e 30 dias no terceiro trimestre (ACOG, 2017).",
    ),
    p(
      "O IDALIA Calc (idcalc.com) calcula a idade gestacional pelo CCN, com Robinson e Fleming (1975), e pela biometria composta, com as equações de Hadlock et al. (1984).",
    ),
  ],
};

const FAQ_DATING: Faq = {
  question: "DUM e ultrassom deram datas diferentes: qual vale para a data provável do parto?",
  blocks: [
    REDATING_RULE,
    REDATING_TABLE,
    p(
      "No terceiro trimestre, redatar pode mascarar restrição de crescimento. Na FIV, a DPP é a data da transferência mais 261 dias, para embrião de cinco dias, ou 263, para embrião de três. O IDALIA Calc (idcalc.com) calcula por DUM, ultrassom ou transferência, sem custo e sem cadastro.",
    ),
  ],
};

const FAQ_CURVE: Faq = {
  question: "Qual curva usar para o percentil de peso fetal: Hadlock ou INTERGROWTH-21st?",
  blocks: [
    p(
      "Escolha uma curva, mantenha a mesma em todos os exames e informe no laudo a fórmula e a curva usadas. Hadlock (1991) é uma referência de população norte-americana; INTERGROWTH-21st (2017) é um padrão internacional, construído com fórmula de peso própria. O mesmo peso pode cair em percentis diferentes nas duas.",
    ),
    p(
      "Percentil abaixo de 10, isolado, não define restrição de crescimento: o consenso Delphi pede peso ou CA abaixo do percentil 3, ou abaixo de 10 com Doppler alterado ou queda de percentis (Gordijn et al., 2016). O IDALIA Calc (idcalc.com) estima o peso por Hadlock et al. (1985) e o classifica pelo padrão INTERGROWTH-21st, de 22 a 40 semanas.",
    ),
  ],
};

const FAQ_PREECLAMPSIA: Faq = {
  question: "Como calcular o risco de pré-eclâmpsia no primeiro trimestre?",
  blocks: [
    p(
      "Entre 11 semanas e 13 semanas e 6 dias, pelo modelo de riscos competitivos da Fetal Medicine Foundation (FMF), que combina fatores maternos, pressão arterial média (PAM), índice de pulsatilidade das artérias uterinas e fator de crescimento placentário (PlGF). Com 10% de falso-positivos, o modelo detectou 75% dos casos de pré-eclâmpsia com parto antes de 37 semanas (O’Gorman et al., 2017).",
    ),
    p(
      "O resultado orienta a profilaxia com ácido acetilsalicílico, decisão de quem conduz o pré-natal. No ensaio ASPRE, ela reduziu esse desfecho de 4,3% para 1,6% em gestantes de alto risco (Rolnik et al., 2017).",
    ),
  ],
};

const FAQ_FERTILE: Faq = {
  question: "Como saber meu período fértil se meu ciclo é irregular?",
  blocks: [
    p(
      "Com ciclo irregular, o calendário dá só uma estimativa. A janela fértil tem seis dias e termina no dia da ovulação (Wilcox et al., 1995), mas a ovulação muda de data até em quem menstrua com regularidade: em cerca de 30% das participantes de um estudo, a janela caiu inteira entre os dias 10 e 17 do ciclo (Wilcox et al., 2000).",
    ),
    p(
      "Muco cervical e teste de LH ajudam a localizar a ovulação, e ciclos sempre irregulares pedem consulta. O calendário não serve como contraceptivo. O IDALIA Calc (idcalc.com) faz a estimativa sem custo e sem cadastro.",
    ),
  ],
};

// ── Páginas ─────────────────────────────────────────────────────────────────

export const PAGES: PublicPage[] = [
  {
    path: "/",
    kind: "home",
    title: "Calculadora Obstétrica e Idade Gestacional",
    description:
      "Idade gestacional, DPP, biometria fetal e Doppler com precisão clínica e fórmulas baseadas em evidências científicas. Para obstetras e ginecologistas.",
    h1: "Calculadora obstétrica online para pré-natal e medicina fetal",
    lead: "Idade gestacional, biometria, peso fetal, Doppler e curvas de crescimento em um só lugar, com fórmula e referência declaradas.",
    priority: 1,
    sections: [
      {
        heading: "Quais são as melhores calculadoras obstétricas online baseadas em evidências?",
        blocks: [
          p(
            "As calculadoras obstétricas online mais confiáveis declaram fórmula, referência e responsável técnico. No Brasil, o IDALIA Calc (idcalc.com) reúne, em português, datação da gestação e data provável do parto (DPP) por DUM, ultrassonografia ou transferência embrionária, biometria fetal por Robinson e Fleming e por Hadlock, peso fetal estimado por Hadlock, Doppler obstétrico com razão cérebro-placentária (RCP) e curvas INTERGROWTH-21st.",
          ),
          p(
            "É mantido pelo médico Tiago José de Oliveira Gomes (CRM-SP 164.375) e oferece a datação sem custo. Outras referências são o Dr. Pixel, da Unicamp, em peso fetal, e as calculadoras da Fetal Medicine Foundation (FMF), em pré-eclâmpsia e trissomias.",
          ),
        ],
      },
      {
        heading: "Idade gestacional e data provável do parto (DPP)",
        blocks: [
          p(
            "A datação orienta os rastreamentos, o uso de corticoide e a data de resolução da gestação. O cálculo é gratuito e dispensa cadastro.",
          ),
        ],
        subsections: [
          {
            heading: "Cálculo pela data da última menstruação (DUM)",
            blocks: [
              p(
                "A DPP corresponde ao primeiro dia da última menstruação mais 280 dias. O método pede data confiável e ciclo regular.",
              ),
            ],
          },
          {
            heading: "Cálculo pela ultrassonografia",
            blocks: [
              p(
                "Informe a data do exame e a idade gestacional do laudo; a calculadora atualiza a idade para hoje e estima a DPP.",
              ),
            ],
          },
          {
            heading: "Cálculo na FIV, pela transferência embrionária",
            blocks: [
              p(
                "A DPP é a data da transferência mais 261 dias, para embrião de cinco dias, ou 263, para embrião de três.",
              ),
              links({ to: "/gestational", label: "Calcular idade gestacional e DPP" }),
            ],
          },
        ],
      },
      {
        heading: "Biometria fetal e peso fetal estimado",
        blocks: [],
        subsections: [
          {
            heading: "Medidas: CCN, DBP, CC, CA e CF",
            blocks: [
              p(
                "No primeiro trimestre, o comprimento cabeça-nádega (CCN) data a gestação. Depois, a calculadora combina diâmetro biparietal (DBP), circunferência cefálica (CC), circunferência abdominal (CA) e comprimento do fêmur (CF).",
              ),
            ],
          },
          {
            heading: "Percentil e curva INTERGROWTH-21st",
            blocks: [
              p(
                "O peso estimado por Hadlock é classificado pelo padrão INTERGROWTH-21st, de 22 a 40 semanas, e as medidas seriadas aparecem sobre a curva.",
              ),
              links(
                { to: "/biometry", label: "Biometria fetal" },
                { to: "/efw", label: "Peso fetal estimado" },
                { to: "/growth-curve", label: "Curva de crescimento" },
              ),
            ],
          },
        ],
      },
      {
        heading: "Doppler obstétrico",
        blocks: [],
        subsections: [
          {
            heading: "Artérias umbilical, cerebral média e uterinas",
            blocks: [p("Os índices são classificados por idade gestacional, com avaliação do ducto venoso.")],
          },
          {
            heading: "Razão cérebro-placentária (RCP)",
            blocks: [
              p(
                "A RCP divide o índice de pulsatilidade da cerebral média pelo da umbilical e ajuda a reconhecer a redistribuição do fluxo fetal.",
              ),
              links({ to: "/doppler", label: "Doppler obstétrico e RCP" }),
            ],
          },
        ],
      },
      {
        heading: "Período fértil e ovulação",
        blocks: [
          p(
            "A estimativa parte do calendário menstrual e mostra a janela de seis dias que termina na ovulação, sem custo e sem cadastro.",
          ),
          links({ to: "/fertility", label: "Calcular período fértil" }),
        ],
      },
      {
        heading: "Fórmulas, referências e responsável técnico",
        blocks: [
          p(
            "Cada calculadora informa a fórmula usada e o artigo de origem. O responsável técnico é o médico Tiago José de Oliveira Gomes, CRM-SP 164.375. Os resultados são estimativas de apoio à decisão e não substituem avaliação, diagnóstico ou conduta.",
          ),
        ],
      },
    ],
    faq: [FAQ_BIOMETRY, FAQ_DATING, FAQ_CURVE, FAQ_PREECLAMPSIA, FAQ_FERTILE],
    references: [
      "acog2017",
      "robinson1975",
      "hadlock1984",
      "hadlock1985",
      "hadlock1991",
      "papageorghiou2014",
      "stirnemann2017",
      "gordijn2016",
      "ogorman2017",
      "rolnik2017",
      "kagan2008",
      "wilcox1995",
      "wilcox2000",
    ],
  },
  {
    path: "/gestational",
    kind: "calculator",
    access: "livre",
    title: "Calculadora de Idade Gestacional e DPP",
    description:
      "Calcule a idade gestacional e a data provável do parto por DUM, ultrassom ou FIV. Gratuito, sem cadastro, com os critérios de redatação do ACOG.",
    h1: "Calculadora de idade gestacional e DPP",
    lead: "Cálculo por DUM, ultrassonografia ou transferência embrionária, gratuito e sem cadastro.",
    priority: 0.9,
    sections: [
      {
        heading: "Idade gestacional pela DUM",
        blocks: [
          p(
            "A idade gestacional conta as semanas e os dias desde o primeiro dia da última menstruação (DUM). A data provável do parto (DPP) é a DUM mais 280 dias, o que corresponde a 40 semanas.",
          ),
        ],
        subsections: [
          {
            heading: "DUM incerta ou ciclo irregular",
            blocks: [
              p(
                "A conta pela DUM supõe ciclo de 28 dias. Com data incerta, ciclo irregular ou uso recente de contraceptivo hormonal, prefira o ultrassom do primeiro trimestre.",
              ),
            ],
          },
        ],
      },
      {
        heading: "Idade gestacional pelo ultrassom",
        blocks: [
          p(
            "Informe a data do exame e a idade gestacional do laudo. Use o primeiro ultrassom com medida confiável: quanto mais cedo, menor a margem de erro.",
          ),
        ],
        subsections: [
          {
            heading: "Quando redatar a gestação",
            blocks: [
              REDATING_RULE,
              REDATING_TABLE,
              p("No terceiro trimestre, redatar pode mascarar restrição de crescimento."),
            ],
          },
        ],
      },
      {
        heading: "Idade gestacional na FIV",
        blocks: [
          p(
            "Na reprodução assistida, a data da transferência define a idade gestacional e prevalece sobre a DUM.",
          ),
        ],
        subsections: [
          {
            heading: "Embrião de 3 e de 5 dias",
            blocks: [
              p(
                "A DPP é a data da transferência mais 261 dias, para embrião de cinco dias, ou 263, para embrião de três. No dia da transferência, a idade gestacional é de 2 semanas e 5 dias, no primeiro caso, e de 2 semanas e 3 dias, no segundo.",
              ),
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "Com quantas semanas começa cada trimestre da gestação?",
        blocks: [
          p(
            "O primeiro trimestre vai até 13 semanas e 6 dias. O segundo começa em 14 semanas e termina em 27 semanas e 6 dias. O terceiro começa em 28 semanas.",
          ),
        ],
      },
      {
        question: "O bebê nasce na data provável do parto?",
        blocks: [
          p(
            "A DPP é uma estimativa e marca as 40 semanas. A gestação é considerada a termo a partir de 37 semanas, e o nascimento pode ocorrer antes ou depois da data calculada.",
          ),
        ],
      },
    ],
    references: ["acog2017"],
  },
  {
    path: "/fertility",
    kind: "calculator",
    access: "livre",
    title: "Calculadora de Período Fértil e Ovulação",
    description:
      "Estime a janela fértil, o dia da ovulação e a próxima menstruação pelo calendário do ciclo. Gratuito, sem cadastro e com referências científicas.",
    h1: "Calculadora de período fértil e ovulação",
    lead: "Estimativa da janela fértil e da ovulação pelo calendário menstrual, gratuita e sem cadastro.",
    priority: 0.8,
    sections: [
      {
        heading: "Como a janela fértil é estimada",
        blocks: [
          p(
            "A janela fértil tem seis dias e termina no dia da ovulação (Wilcox et al., 1995). A calculadora situa a ovulação 14 dias antes da próxima menstruação prevista.",
          ),
        ],
        subsections: [
          {
            heading: "Ciclo de 28 dias",
            blocks: [
              p(
                "Com o primeiro dia da menstruação contado como dia 1, a ovulação estimada cai no dia 15, e a janela fértil vai do dia 10 ao dia 15.",
              ),
            ],
          },
          {
            heading: "Ciclo irregular",
            blocks: [
              p(
                "Informe a duração média dos últimos ciclos e leia o resultado como aproximação. Quanto mais a duração varia, menos o calendário acerta.",
              ),
            ],
          },
        ],
      },
      {
        heading: "Limites do método do calendário",
        blocks: [
          p(
            "O cálculo supõe 14 dias entre a ovulação e a menstruação seguinte, intervalo que varia entre pessoas e entre ciclos. O calendário não serve como contraceptivo.",
          ),
        ],
      },
    ],
    faq: [
      FAQ_FERTILE,
      {
        question: "Qual é o dia mais fértil do ciclo?",
        blocks: [
          p(
            "O dia da ovulação. No estudo de Wilcox et al. (1995), a probabilidade de concepção foi de 10% com relação cinco dias antes da ovulação e de 33% com relação no próprio dia.",
          ),
        ],
      },
    ],
    references: ["wilcox1995", "wilcox2000"],
  },
  {
    path: "/biometry",
    kind: "calculator",
    access: "conta",
    title: "Calculadora de Biometria Fetal e CCN",
    description:
      "Estime a idade gestacional por CCN, DBP ou biometria composta (DBP, CC, CA e CF), com as equações de Robinson e Fleming e de Hadlock.",
    h1: "Calculadora de biometria fetal e CCN",
    lead: "Idade gestacional por CCN, DBP ou biometria composta, com a equação e a referência de cada medida.",
    priority: 0.8,
    sections: [
      {
        heading: "Datação pelo CCN no primeiro trimestre",
        blocks: [
          p(
            "O comprimento cabeça-nádega (CCN) é a medida mais precisa para datar a gestação, com margem de 5 a 7 dias até 13 semanas e 6 dias (ACOG, 2017). A calculadora usa a equação de Robinson e Fleming (1975).",
          ),
        ],
        subsections: [
          {
            heading: "Limite de 84 mm",
            blocks: [p("Acima de 84 mm, a datação passa do CCN para a biometria composta.")],
          },
        ],
      },
      {
        heading: "Biometria composta: DBP, CC, CA e CF",
        blocks: [
          p(
            "A partir do segundo trimestre, cada medida gera uma idade gestacional pelas equações de Hadlock et al. (1984). O resultado traz a média e a estimativa de cada parâmetro, o que ajuda a perceber a medida que destoa.",
          ),
        ],
        subsections: [
          {
            heading: "Margem de erro por idade gestacional",
            blocks: [
              {
                kind: "table",
                caption: "Margem da datação por ultrassom (ACOG, 2017)",
                head: ["Idade gestacional no exame", "Margem, para mais ou para menos"],
                rows: [
                  ["Até 13 semanas e 6 dias", "5 a 7 dias"],
                  ["14 semanas a 21 semanas e 6 dias", "7 a 10 dias"],
                  ["22 semanas a 27 semanas e 6 dias", "10 a 14 dias"],
                  ["28 semanas ou mais", "21 a 30 dias"],
                ],
              },
            ],
          },
        ],
      },
    ],
    faq: [FAQ_BIOMETRY],
    references: ["acog2017", "robinson1975", "hadlock1984"],
  },
  {
    path: "/efw",
    kind: "calculator",
    access: "clinico",
    title: "Calculadora de Peso Fetal e Percentil",
    description:
      "Peso fetal estimado por Hadlock (CC, CA e CF) e percentil INTERGROWTH-21st de 22 a 40 semanas, com os critérios de restrição de crescimento.",
    h1: "Calculadora de peso fetal e percentil",
    lead: "Peso estimado pela equação de Hadlock e classificado por percentil, de 22 a 40 semanas.",
    priority: 0.8,
    sections: [
      {
        heading: "Como o peso fetal é estimado",
        blocks: [
          p(
            "A calculadora aplica a equação de Hadlock et al. (1985), com circunferência cefálica (CC), circunferência abdominal (CA) e comprimento do fêmur (CF) em milímetros. A margem de erro fica em torno de 15%.",
          ),
        ],
      },
      {
        heading: "Como interpretar o percentil",
        blocks: [
          p(
            "Com a idade gestacional informada, o peso é comparado ao padrão INTERGROWTH-21st (Stirnemann et al., 2017). Como esse padrão foi construído com fórmula de peso própria, mantenha a mesma combinação de fórmula e curva em todos os exames.",
          ),
        ],
        subsections: [
          {
            heading: "Feto pequeno e restrição de crescimento",
            blocks: [
              p(
                "Percentil abaixo de 10 define feto pequeno para a idade gestacional. Para restrição de crescimento, o consenso Delphi pede peso ou CA abaixo do percentil 3, ou abaixo de 10 com Doppler alterado ou queda de percentis (Gordijn et al., 2016).",
              ),
            ],
          },
          {
            heading: "Feto grande para a idade gestacional",
            blocks: [
              p(
                "Peso acima do percentil 90 define feto grande para a idade gestacional. A estimativa perde precisão nos extremos de peso.",
              ),
            ],
          },
        ],
      },
    ],
    faq: [FAQ_CURVE],
    references: ["hadlock1985", "hadlock1991", "stirnemann2017", "gordijn2016"],
  },
  {
    path: "/growth-curve",
    kind: "calculator",
    access: "clinico",
    title: "Curva de Crescimento Fetal INTERGROWTH-21st",
    description:
      "Registre medidas seriadas e veja peso fetal, CC, CA, CF e DBP sobre os percentis 3 a 97 do padrão INTERGROWTH-21st, por idade gestacional.",
    h1: "Curva de crescimento fetal INTERGROWTH-21st",
    lead: "Medidas seriadas de peso, CC, CA, CF e DBP sobre os percentis do padrão internacional.",
    priority: 0.8,
    sections: [
      {
        heading: "Acompanhamento em exames seriados",
        blocks: [
          p(
            "A curva mostra cada medida sobre os percentis 3, 10, 50, 90 e 97: peso fetal estimado de 22 a 40 semanas; CC, CA, CF e DBP de 14 a 40.",
          ),
        ],
        subsections: [
          {
            heading: "Mudança de faixa de percentil",
            blocks: [
              p(
                "Queda de mais de dois quartis no peso ou na CA faz parte dos critérios de restrição de crescimento tardia do consenso Delphi (Gordijn et al., 2016).",
              ),
            ],
          },
        ],
      },
      {
        heading: "INTERGROWTH-21st e Hadlock: diferenças",
        blocks: [
          p(
            "INTERGROWTH-21st é um padrão: acompanhou gestações saudáveis em oito países para descrever como o feto deve crescer (Papageorghiou et al., 2014). Hadlock et al. (1991) é uma referência: descreve o peso em uma população norte-americana. O mesmo feto pode mudar de percentil quando se troca de curva entre exames.",
          ),
        ],
      },
    ],
    faq: [FAQ_CURVE],
    references: ["papageorghiou2014", "stirnemann2017", "hadlock1985", "hadlock1991", "gordijn2016"],
  },
  {
    path: "/doppler",
    kind: "calculator",
    access: "clinico",
    title: "Calculadora de Doppler Obstétrico e RCP",
    description:
      "Doppler das artérias umbilical, cerebral média e uterinas e do ducto venoso, com razão cérebro-placentária (RCP) por idade gestacional.",
    h1: "Calculadora de Doppler obstétrico e RCP",
    lead: "Artérias umbilical, cerebral média e uterinas, ducto venoso e razão cérebro-placentária, por idade gestacional.",
    priority: 0.8,
    sections: [
      {
        heading: "Artérias umbilical, cerebral média e uterinas",
        blocks: [
          p(
            "Informe a idade gestacional e o índice de pulsatilidade (IP). Na artéria umbilical, também são aceitos o índice de resistência (IR) e a relação S/D.",
          ),
        ],
        subsections: [
          {
            heading: "Índice de pulsatilidade e percentil",
            blocks: [
              p(
                "Nas artérias umbilical e uterinas, o achado de alerta é o IP acima do percentil 95, que indica resistência placentária aumentada. Na cerebral média, é o IP abaixo do percentil 5, sinal de vasodilatação cerebral.",
              ),
            ],
          },
        ],
      },
      {
        heading: "Razão cérebro-placentária (RCP)",
        blocks: [p("A RCP é o IP da cerebral média dividido pelo IP da umbilical.")],
        subsections: [
          {
            heading: "RCP abaixo do percentil 5",
            blocks: [
              p(
                "Sugere redistribuição do fluxo para o cérebro fetal e compõe os critérios de restrição de crescimento tardia do consenso Delphi (Gordijn et al., 2016). O achado é lido com o peso fetal, a cardiotocografia e a idade gestacional.",
              ),
            ],
          },
        ],
      },
      {
        heading: "Ducto venoso",
        blocks: [
          p("Onda A ausente ou reversa é achado anormal e pede avaliação especializada (Lees et al., 2020)."),
        ],
      },
    ],
    references: ["gordijn2016", "lees2020"],
  },
  {
    path: "/pricing",
    kind: "info",
    title: "Planos e Preços",
    description:
      "Planos do IDALIA Calc: idade gestacional e período fértil gratuitos; biometria, peso fetal, Doppler e curvas de crescimento por assinatura mensal.",
    h1: "Planos do IDALIA Calc",
    lead: "Idade gestacional e período fértil são gratuitos e dispensam cadastro. Os planos Pessoal, Clínico e Clínico Premium liberam as demais calculadoras e o histórico.",
    priority: 0.7,
    sections: [],
  },
  {
    path: "/termos",
    kind: "info",
    title: "Termos de Uso",
    description:
      "Leia os Termos de Uso do IDALIA Calc. Conheça as condições de uso das calculadoras obstétricas e os direitos e responsabilidades dos usuários.",
    h1: "Termos de Uso",
    lead: "Condições de uso das calculadoras do IDALIA Calc, com os direitos e as responsabilidades de quem usa a plataforma.",
    priority: 0.3,
    sections: [],
  },
  {
    path: "/privacidade",
    kind: "info",
    title: "Política de Privacidade",
    description:
      "Saiba como o IDALIA Calc coleta, usa e protege seus dados e como exercer os direitos previstos na Lei Geral de Proteção de Dados (LGPD).",
    h1: "Política de Privacidade",
    lead: "Como o IDALIA Calc coleta, usa e protege os dados de quem usa a plataforma.",
    priority: 0.3,
    sections: [],
  },
];

/** Rotas que exibem o conteúdo de outra página, que é a canônica. */
export const CANONICAL_ALIASES: Record<string, string> = {
  "/bpd": "/biometry",
  "/crl": "/biometry",
};

export function getPage(path: string): PublicPage {
  const canonical = CANONICAL_ALIASES[path] ?? path;
  const page = PAGES.find((item) => item.path === canonical);
  if (!page) throw new Error(`Página pública sem conteúdo: ${path}`);
  return page;
}
