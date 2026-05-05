// ─── Dados do questionário ──────────────────────────────────────────────────

const DIMENSOES = [
  {
    id: 1,
    titulo: "Sistema de Gestão Ambiental",
    indicadores: [
      {
        nome: "Indicador 1 – Política e Governança Ambiental",
        perguntas: [
          {
            id: 1,
            texto: "A empresa possui política ambiental formalmente aprovada pela alta administração, divulgada internamente e efetivamente aplicada?",
            opcoes: [
              "Não possui política ambiental.",
              "Possui diretrizes informais sobre o tema.",
              "Possui política formal, mas pouco difundida ou sem aplicação clara.",
              "Possui política formal, aprovada e comunicada internamente.",
              "Possui política formal, aprovada, comunicada internamente, aplicada, monitorada e revisada periodicamente."
            ],
            base: "ISO 14001:2015, cláusulas 5.1 e 5.2; Guia B3 de Sustentabilidade — Passo 1: Engajamento da alta liderança."
          },
          {
            id: 2,
            texto: "A empresa possui estrutura formal (comitê, área ou responsável designado) para garantir a integração da sustentabilidade à governança e às operações, com supervisão da alta liderança?",
            opcoes: [
              "Não há qualquer estrutura ou responsabilidade definida.",
              "O tema é tratado informalmente, sem responsáveis designados.",
              "Há responsáveis designados, mas sem estrutura formal.",
              "Existe estrutura formal (comitê/área/responsável), mas sem supervisão da alta liderança.",
              "Totalmente integrada à governança, com supervisão da alta liderança e estruturas formais destinadas à garantia da sustentabilidade nas operações."
            ],
            base: "ISO 14001:2015, cláusulas 4.4 e 5.3; Guia B3 de Sustentabilidade — Passos 1 e 2; G20/OECD Principles of Corporate Governance, Capítulo V."
          }
        ]
      },
      {
        nome: "Indicador 2 – Metas e Procedimentos Ambientais",
        perguntas: [
          {
            id: 3,
            texto: "A empresa identifica seus aspectos ambientais relevantes decorrentes de sua atividade, riscos, oportunidades e requisitos legais ou outros requisitos aplicáveis?",
            opcoes: [
              "Não identifica de forma estruturada.",
              "Identifica apenas alguns temas, de forma informal.",
              "Identifica formalmente, mas de maneira incompleta ou sem atualização periódica.",
              "Identifica formalmente os temas relevantes e atualiza essas informações com alguma regularidade.",
              "Identifica formalmente, atualiza periodicamente, utiliza os resultados na gestão e revisa o processo."
            ],
            base: "ISO 14001:2015, cláusulas 6.1.2, 6.1.3 e 6.1.4; IFRS S1 — Processos para identificar, avaliar, priorizar e monitorar riscos e oportunidades relacionados à sustentabilidade."
          },
          {
            id: 4,
            texto: "A empresa possui objetivos ambientais mensuráveis, com responsáveis, recursos e prazos definidos?",
            opcoes: [
              "Não possui objetivos ambientais.",
              "Possui intenções ou metas genéricas, sem formalização.",
              "Possui objetivos formais, mas sem definição clara de responsáveis, recursos ou prazos.",
              "Possui objetivos formais, com plano de ação e acompanhamento parcial.",
              "Possui objetivos formais, mensuráveis, com plano de ação, responsáveis, recursos, acompanhamento e revisão periódica."
            ],
            base: "ISO 14001:2015, cláusulas 6.2.1 e 6.2.2."
          }
        ]
      },
      {
        nome: "Indicador 3 – Monitoramento e Avaliação de Desempenho",
        perguntas: [
          {
            id: 5,
            texto: "A empresa monitora seu desempenho sustentável, realiza auditorias internas e adota ações corretivas e de melhoria contínua?",
            opcoes: [
              "Não monitora nem audita.",
              "Monitora pontualmente, sem rotina definida.",
              "Monitora formalmente, mas sem auditoria regular ou sem uso sistemático dos resultados.",
              "Monitora e audita periodicamente, com adoção de ações corretivas.",
              "Monitora, audita, adota ações corretivas, acompanha resultados e revisa continuamente o sistema."
            ],
            base: "ISO 14001:2015, cláusulas 9.1 (Monitoramento), 9.2 (Auditoria interna), 10.2 (Não conformidade e ação corretiva) e 10.3 (Melhoria contínua)."
          }
        ]
      }
    ]
  },
  {
    id: 2,
    titulo: "Mudanças Climáticas, Emissões de GEE e Transporte",
    indicadores: [
      {
        nome: "Indicador 4 – Inventário e Monitoramento de Emissões",
        perguntas: [
          {
            id: 6,
            texto: "A empresa mensura suas emissões de gases de efeito estufa e acompanha seu progresso em relação às metas assumidas?",
            opcoes: [
              "Não mensura emissões.",
              "Mensura apenas de forma pontual ou não padronizada.",
              "Mensura formalmente, mas sem periodicidade definida ou sem vincular os dados a metas.",
              "Mensura periodicamente e utiliza os dados para acompanhamento interno.",
              "Mensura periodicamente, compara com metas, valida a consistência dos dados e revisa o processo regularmente."
            ],
            base: "Acordo de Paris, art. 13(5), 13(7) e 13(8); IFRS S2."
          }
        ]
      },
      {
        nome: "Indicador 5 – Metas e Medidas de Redução de GEE",
        perguntas: [
          {
            id: 7,
            texto: "A empresa possui estratégia formal voltada à redução de emissões e à adaptação climática, compatível com uma trajetória de desenvolvimento constante e de baixa emissão?",
            opcoes: [
              "Não existe estratégia climática.",
              "O tema é tratado pontualmente, sem estratégia estruturada.",
              "Existe estratégia formal, mas sem metas claras ou sem integração ao negócio.",
              "Existe estratégia formal, com metas e integração total à operação.",
              "Existe estratégia formal, com metas, integração total ao negócio, monitoramento e revisão periódica."
            ],
            base: "Acordo de Paris, arts. 2(1)(b), 2(1)(c) e 4(1)–(3); Climate Bonds Standard v4.1; SBTi Corporate Net-Zero Standard v1.3."
          },
          {
            id: 8,
            texto: "A empresa possui plano de transição climática com metas de descarbonização baseadas em critérios científicos, estratégia de implementação, responsabilidades e mecanismos de acompanhamento?",
            opcoes: [
              "Não possui plano de transição nem metas de descarbonização.",
              "O tema é discutido internamente, mas sem plano estruturado ou formalização técnica.",
              "Possui plano formal, mas sem base científica clara, sem governança ou sem implementação definida.",
              "Possui plano formal baseado em critérios técnicos, com estratégia e responsabilidades definidas, em implementação.",
              "Possui plano formal baseado em critérios científicos, com metas cobrindo as emissões relevantes, governança, monitoramento e revisão periódica."
            ],
            base: "SBTi Corporate Net-Zero Standard v1.3; Climate Bonds Standard v4.1; Acordo de Paris, arts. 3 e 4(3), 4(9) e 4(11)."
          }
        ]
      },
      {
        nome: "Indicador 6 – Adaptação a Riscos Climáticos",
        perguntas: [
          {
            id: 9,
            texto: "A empresa adota medidas para reduzir sua vulnerabilidade a riscos físicos associados às mudanças climáticas?",
            opcoes: [
              "Não adota medidas de adaptação climática.",
              "Adota medidas pontuais, sem planejamento estruturado.",
              "Possui iniciativas formais, mas restritas a parte das operações.",
              "Possui plano de adaptação aplicável às operações mais expostas.",
              "Possui plano de adaptação estruturado, com priorização de riscos, implementação, monitoramento e revisão periódica."
            ],
            base: "Acordo de Paris, arts. 2(1)(b) e 7; Protocolo de Kyoto, art. 10(b)."
          },
          {
            id: 10,
            texto: "A empresa divulga informações materiais sobre sustentabilidade e análise de cenários climáticos de forma confiável, consistente e integrada ao reporte financeiro, informando investidores sobre riscos e oportunidades trazidas pelas mudanças climáticas às operações?",
            opcoes: [
              "Não divulga informações sobre sustentabilidade.",
              "Divulgação pontual e não estruturada, totalmente separada do reporte financeiro.",
              "Divulgação parcial e pouco consistente, com integração limitada.",
              "Divulgação estruturada e recorrente, com integração parcial aos relatórios financeiros.",
              "Divulgação completa, consistente, periódica e integrada ao reporte financeiro, incluindo análise de cenários climáticos."
            ],
            base: "IFRS S1 — Divulgações financeiras relacionadas à sustentabilidade; IFRS S2 — Análise de cenários climáticos; G20/OECD Principles of Corporate Governance, Capítulo V; OECD Guidelines for Multinational Enterprises, Capítulo III (Disclosure)."
          }
        ]
      },
      {
        nome: "Indicador 7 – Transporte, Logística e Deslocamento de Colaboradores",
        perguntas: [
          {
            id: 11,
            texto: "A empresa monitora e gerencia as emissões de gases de efeito estufa associadas ao transporte, à logística de suas operações e ao deslocamento de colaboradores?",
            opcoes: [
              "Não monitora emissões de transporte, logística ou deslocamento de colaboradores.",
              "Monitora de forma informal ou estimativa, sem dados estruturados.",
              "Monitora formalmente, mas sem metas de redução específicas.",
              "Monitora formalmente, com metas de redução e iniciativas de mitigação em implementação.",
              "Monitora formalmente, com metas de redução, estratégia de logística sustentável e mobilidade dos colaboradores, indicadores de desempenho e revisão periódica."
            ],
            base: "Acordo de Paris, art. 4(1) — Redução de emissões antrópicas por fontes; Protocolo de Kyoto, art. 10(b)(i) — Programas para setor de transporte; IFRS S2 — Emissões de Escopo 1 e Escopo 3 (transporte e distribuição)."
          }
        ]
      }
    ]
  },
  {
    id: 3,
    titulo: "Energia",
    indicadores: [
      {
        nome: "Indicador 8 – Consumo e Eficiência Energética",
        perguntas: [
          {
            id: 12,
            texto: "A empresa realiza diagnóstico e monitoramento do consumo energético de suas operações, com dados separados por tipo de fonte energética?",
            opcoes: [
              "Não realiza diagnóstico de consumo energético.",
              "Monitora apenas o gasto financeiro com energia, sem dados de consumo físico.",
              "Monitora o consumo total, mas sem desagregação por fonte ou unidade operacional.",
              "Monitora o consumo com desagregação por fonte e unidade operacional, sem metas formais.",
              "Monitora o consumo de forma detalhada, desagregada, com indicadores de desempenho, metas e revisão periódica."
            ],
            base: "ISO 14001:2015, cláusula 9.1 — Monitoramento e medição; IFRS S2 — Métricas de consumo energético."
          },
          {
            id: 13,
            texto: "A empresa adota iniciativas de eficiência energética com metas mensuráveis de redução de consumo?",
            opcoes: [
              "Não adota iniciativas de eficiência energética.",
              "Adota medidas pontuais, sem planejamento ou metas.",
              "Adota iniciativas estruturadas, mas sem metas mensuráveis.",
              "Adota iniciativas estruturadas com metas mensuráveis, em implementação.",
              "Adota iniciativas estruturadas com metas mensuráveis, indicadores de desempenho, acompanhamento e revisão periódica."
            ],
            base: "ISO 14001:2015, cláusulas 6.2.1 e 6.2.2 — Objetivos ambientais; Art. 170, VI, da Constituição Federal de 1988 — Defesa do meio ambiente, inclusive mediante tratamento diferenciado conforme o impacto ambiental."
          }
        ]
      },
      {
        nome: "Indicador 9 – Matriz Energética e Fontes Renováveis",
        perguntas: [
          {
            id: 14,
            texto: "Qual a participação de fontes renováveis na matriz energética da empresa, e há estratégia para ampliá-la?",
            opcoes: [
              "Não utiliza fontes renováveis e não há discussão sobre o tema.",
              "Utiliza fontes renováveis de forma marginal, sem estratégia definida.",
              "Possui participação relevante de renováveis, mas sem estratégia formal de ampliação.",
              "Possui participação relevante de renováveis e estratégia formal de ampliação em implementação.",
              "Matriz energética predominantemente renovável, com metas de ampliação, monitoramento e revisão periódica."
            ],
            base: "Acordo de Paris, art. 4(1) — Trajetória de baixa emissão; IFRS S2 — Métricas de energia e transição; ISO 14001:2015, cláusula 5.2(c) — Compromisso com uso sustentável de recursos e mitigação climática."
          },
          {
            id: 15,
            texto: "A empresa adota ou investe em tecnologias voltadas à melhoria do desempenho energético?",
            opcoes: [
              "Não adota tecnologias voltadas à melhoria energética.",
              "Adota apenas quando exigido por regulação.",
              "Adota tecnologias pontualmente, sem planejamento contínuo.",
              "Possui iniciativas estruturadas de inovação energética, em implementação.",
              "Adota tecnologias voltadas à melhoria da eficiência energética, com investimento, metas e revisão periódica."
            ],
            base: "Art. 9º, V, da Lei nº 6.938/1981 (PNMA) — Incentivos à produção e instalação de equipamentos e criação ou absorção de tecnologia voltados à melhoria da qualidade ambiental; Art. 170, VI, da Constituição Federal de 1988."
          }
        ]
      }
    ]
  },
  {
    id: 4,
    titulo: "Resíduos, Materiais, Reciclagem e Economia Circular",
    indicadores: [
      {
        nome: "Indicador 10 – Gestão, Classificação e Monitoramento de Resíduos",
        perguntas: [
          {
            id: 16,
            texto: "A empresa realiza diagnóstico detalhado de seus resíduos (origem, volume, classificação por periculosidade) e os classifica conforme critérios legais e normas técnicas aplicáveis?",
            opcoes: [
              "Não realiza diagnóstico nem classificação dos resíduos.",
              "Realiza diagnóstico superficial ou classificação informal.",
              "Realiza diagnóstico e classificação parciais, sem padronização normativa completa.",
              "Realiza diagnóstico completo e classifica todos os resíduos conforme normas técnicas, sem atualização periódica.",
              "Realiza diagnóstico completo, classifica conforme normas técnicas e regulamentares, com atualização periódica e uso na tomada de decisão."
            ],
            base: "Art. 13, I e II, da Lei nº 12.305/2010 (PNRS) — Classificação por origem e periculosidade; Art. 19, I, da Lei nº 12.305/2010 — Diagnóstico dos resíduos gerados; Art. 20, da Lei nº 12.305/2010 — Plano de Gerenciamento de Resíduos Sólidos (PGRS)."
          }
        ]
      },
      {
        nome: "Indicador 11 – Redução, Reutilização e Reciclagem",
        perguntas: [
          {
            id: 17,
            texto: "A empresa adota medidas efetivas de redução na geração de resíduos, reutilização de materiais e reciclagem, observando a hierarquia legal de gestão de resíduos?",
            opcoes: [
              "Não adota medidas de redução, reutilização ou reciclagem.",
              "Adota apenas práticas de destinação final, sem considerar alternativas de redução ou reciclagem.",
              "Adota parcialmente práticas de redução ou reciclagem, sem estrutura formal.",
              "Adota práticas estruturadas de redução, reutilização e reciclagem, com procedimentos definidos, mas sem monitoramento contínuo.",
              "Adota integralmente a hierarquia legal (não geração, redução, reutilização, reciclagem, tratamento e disposição final), com indicadores de desempenho, monitoramento e revisão periódica."
            ],
            base: "Art. 9º, da Lei nº 12.305/2010 — Hierarquia de gestão de resíduos; Art. 7º, II, da Lei nº 12.305/2010 — Objetivos de não geração, redução e tratamento."
          }
        ]
      },
      {
        nome: "Indicador 12 – Economia Circular, Logística Reversa e Responsabilidade Pós-Consumo",
        perguntas: [
          {
            id: 18,
            texto: "A empresa implementa sistema de logística reversa que viabilize o processo de reciclagem e assume responsabilidade pelo ciclo de vida de seus produtos, incluindo etapas pós-consumo (fases após o uso, como coleta, reutilização, reciclagem ou descarte final)?",
            opcoes: [
              "Não implementa logística reversa nem assume responsabilidade pós-consumo.",
              "Implementa logística reversa apenas quando exigido por fiscalização.",
              "Possui iniciativas pontuais de logística reversa e responsabilidade parcial pelo ciclo de vida.",
              "Possui sistema estruturado de logística reversa e assume responsabilidade formal, mas com cobertura limitada.",
              "Possui sistema estruturado de logística reversa com abrangência, rastreabilidade e monitoramento, assumindo responsabilidade integral pelo ciclo de vida dos produtos."
            ],
            base: "Art. 30, da Lei nº 12.305/2010 — Responsabilidade pelo ciclo de vida dos produtos; Art. 33 e §1º, da Lei nº 12.305/2010 — Estruturação de sistemas de logística reversa e mecanismos; Art. 31, IV, da Lei nº 12.305/2010 — Orientação ao consumidor sobre descarte."
          },
          {
            id: 19,
            texto: "A empresa desenvolve produtos e embalagens com critérios de menor impacto ambiental ao longo do ciclo de vida (ecodesign)?",
            opcoes: [
              "Não se aplica.",
              "Considera apenas custos e eficiência produtiva, sem critérios ambientais.",
              "Considera aspectos ambientais de forma pontual em alguns produtos ou embalagens.",
              "Possui diretrizes formais de ecodesign para produtos e embalagens, em implementação.",
              "Desenvolve produtos e embalagens com base em critérios estruturados de redução de resíduos e impacto ambiental, com metas e monitoramento."
            ],
            naoAplica: true,
            base: "Art. 31, I, da Lei nº 12.305/2010 — Desenvolvimento de produtos com menor impacto; Art. 32, da Lei nº 12.305/2010 — Gestão sustentável de embalagens; Art. 7º, II, da Lei nº 12.305/2010 — Objetivos de redução de resíduos."
          }
        ]
      },
      {
        nome: "Indicador 13 – Destinação Final Adequada e Rastreabilidade",
        perguntas: [
          {
            id: 20,
            texto: "A empresa garante a destinação final ambientalmente adequada de seus resíduos e rejeitos, com rastreabilidade e controle?",
            opcoes: [
              "Não controla a destinação final dos resíduos.",
              "Há risco de destinação inadequada, sem controle estruturado.",
              "Controla parcialmente a destinação, sem rastreabilidade completa.",
              "Garante destinação adequada com procedimentos definidos, sem auditoria de terceiros.",
              "Garante destinação ambientalmente adequada com rastreabilidade completa, auditoria de terceiros e monitoramento contínuo."
            ],
            base: "Art. 7º, VIII, da Lei nº 12.305/2010 — Disposição final ambientalmente adequada; Art. 54, da Lei nº 12.305/2010 — Proibição de destinação a lixões; Art. 19, II, da Lei nº 12.305/2010 — Áreas adequadas para disposição final."
          }
        ]
      }
    ]
  },
  {
    id: 5,
    titulo: "Recursos Hídricos e Efluentes",
    indicadores: [
      {
        nome: "Indicador 14 – Planejamento e Uso Eficiente da Água",
        perguntas: [
          {
            id: 21,
            texto: "A empresa adota práticas de gestão hídrica considerando a água como recurso limitado e dotado de valor econômico, com planejamento formal, metas de racionalização e conformidade regulatória (outorga válida, quando exigida)?",
            opcoes: [
              "Não considera a limitação ou valor econômico da água e não realiza planejamento hídrico.",
              "Considera apenas o custo financeiro da água, sem planejamento de uso ou metas de redução.",
              "Considera a escassez hídrica com planejamento e metas informais, com conformidade regulatória parcial.",
              "Possui planejamento formal com critérios ambientais, metas de racionalização e outorga válida, com monitoramento contínuo.",
              "Possui planejamento formal, metas de racionalização com monitoramento e revisão periódica, integra a cobrança como instrumento de gestão, com outorga válida e conformidade regulatória contínua."
            ],
            base: "Art. 1º, II, da Lei nº 9.433/1997 (PNRH) — Água como recurso limitado e dotado de valor econômico; Art. 2º, III, da Lei nº 6.938/1981 (PNMA); Art. 7º, I, III e IV, da Lei nº 9.433/1997; Art. 5º, III e IV, da Lei nº 9.433/1997."
          }
        ]
      },
      {
        nome: "Indicador 15 – Qualidade da Água e Gestão de Efluentes",
        perguntas: [
          {
            id: 22,
            texto: "A empresa realiza gestão integrada de quantidade e qualidade da água, considerando o enquadramento dos corpos d'água e o tratamento adequado de efluentes?",
            opcoes: [
              "Não realiza gestão hídrica estruturada nem monitora qualidade de efluentes.",
              "Considera apenas o volume de água utilizado, sem monitoramento de qualidade.",
              "Monitora qualidade de forma pontual, sem considerar enquadramento dos corpos d'água.",
              "Realiza gestão integrada de quantidade e qualidade, considera enquadramento dos corpos d'água, trata efluentes adequadamente, com monitoramento contínuo e revisão periódica.",
              "Não se aplica à natureza das atividades da empresa."
            ],
            naoAplica: true,
            base: "Art. 3º, I, da Lei nº 9.433/1997 — Gestão integrada entre quantidade e qualidade da água; Art. 5º, II, da Lei nº 9.433/1997 — Enquadramento dos corpos d'água; Art. 3º, III e V, da Lei nº 9.433/1997 — Integração com gestão ambiental e uso do solo."
          }
        ]
      }
    ]
  },
  {
    id: 6,
    titulo: "Licenciamento, Conformidade e Emergência Ambiental",
    indicadores: [
      {
        nome: "Indicador 16 – Licenciamento e Conformidade Legal",
        perguntas: [
          {
            id: 23,
            texto: "A empresa possui todas as licenças e autorizações ambientais vigentes exigíveis para suas atividades, incluindo inscrição no Cadastro Técnico Federal quando aplicável?",
            opcoes: [
              "Não possui licenças ambientais, apesar de exigido.",
              "Possui licenças irregulares, vencidas ou incompletas.",
              "Possui licenças parciais, com pendências em processo de regularização.",
              "Possui todas as licenças válidas e cadastros obrigatórios, sem controle contínuo de renovação.",
              "Possui todas as licenças válidas, cadastros obrigatórios atualizados, com controle contínuo de conformidade e antecipação de renovações."
            ],
            base: "Art. 9º, IV, da Lei nº 6.938/1981 (PNMA) — Licenciamento ambiental; Art. 9º, XII, da Lei nº 6.938/1981 — Cadastro Técnico Federal de Atividades Potencialmente Poluidoras; Art. 5º, parágrafo único, da Lei nº 6.938/1981 — Consonância com as diretrizes da PNMA."
          },
          {
            id: 24,
            texto: "A empresa cumpre integralmente as obrigações legais ambientais e monitora sua conformidade com a legislação e os padrões ambientais estabelecidos?",
            opcoes: [
              "Não cumpre/conhece as obrigações legais ambientais.",
              "Cumpre parcialmente ou com atrasos frequentes.",
              "Cumpre apenas quando fiscalizada, sem monitoramento proativo.",
              "Cumpre regularmente, com monitoramento de conformidade, mas com eventuais falhas.",
              "Cumpre integralmente, com sistema estruturado de monitoramento de conformidade, controle contínuo e revisão periódica."
            ],
            base: "Art. 14, da Lei nº 6.938/1981 — Cumprimento de medidas ambientais obrigatórias; Art. 9º, III, \"e\", da Lei nº 6.938/1981 — Conformidade com padrões ambientais; Art. 4º, I, da Lei nº 6.938/1981 — Compatibilização entre desenvolvimento econômico e meio ambiente."
          }
        ]
      },
      {
        nome: "Indicador 17 – Controle de Poluição",
        perguntas: [
          {
            id: 25,
            texto: "A empresa adota medidas de controle e prevenção da poluição para evitar que suas atividades causem prejuízos à saúde, à segurança e ao bem-estar da população, à fauna, à flora e às condições estéticas e sanitárias do meio ambiente?",
            opcoes: [
              "Não adota medidas de controle ou prevenção da poluição.",
              "Atua apenas de forma reativa, quando há reclamações, incidentes ou exigência de órgão público.",
              "Adota medidas pontuais de controle, sem sistematização ou monitoramento.",
              "Adota medidas estruturadas de controle e prevenção, com procedimentos definidos, mas sem monitoramento contínuo.",
              "Possui sistema estruturado de controle e prevenção da poluição, com monitoramento contínuo, indicadores, conformidade com padrões de emissão e revisão periódica."
            ],
            base: "Art. 3º, III, \"a\", \"c\", \"d\" e \"e\", da Lei nº 6.938/1981 — Controle de atividades poluidoras; Art. 3º, II, da Lei nº 6.938/1981 — Prevenção de degradação ambiental; Art. 225, caput, da Constituição Federal de 1988 — Dever de defesa e preservação do meio ambiente."
          }
        ]
      },
      {
        nome: "Indicador 18 – Reparação de Danos e Emergências Ambientais",
        perguntas: [
          {
            id: 26,
            texto: "A empresa possui mecanismos para identificar, responsabilizar e reparar danos ambientais decorrentes de suas atividades?",
            opcoes: [
              "Não possui mecanismos de responsabilização ou reparação.",
              "Atua apenas de forma reativa quando exigida por autoridade.",
              "Possui mecanismos informais de reparação.",
              "Possui procedimentos formais de responsabilização e reparação, mas sem padronização completa.",
              "Possui sistema estruturado de identificação, responsabilização e reparação de danos ambientais, com monitoramento e validação."
            ],
            base: "Art. 225, caput e §2º, da Constituição Federal de 1988 — Dever de reparação e recuperação de áreas degradadas; Art. 3º, IV, da Lei nº 6.938/1981 — Reconhecimento da condição de poluidor; Art. 14, da Lei nº 6.938/1981 — Reparação de danos."
          },
          {
            id: 27,
            texto: "A empresa possui plano de preparação e resposta a emergências ambientais, com protocolos de comunicação e simulações periódicas?",
            opcoes: [
              "Não possui plano de emergência ambiental.",
              "Possui diretrizes informais, sem plano estruturado.",
              "Possui plano formal, mas sem simulações ou protocolos de comunicação definidos.",
              "Possui plano formal com protocolos de comunicação, mas sem simulações periódicas.",
              "Possui plano formal estruturado, com protocolos de comunicação, simulações periódicas, avaliação de resultados e revisão contínua."
            ],
            base: "ISO 14001:2015, cláusula 6.1.2 — Condições anormais e situações de emergência razoavelmente previsíveis; Art. 3º, III, \"a\", da Lei nº 6.938/1981 — Controle de atividades para evitar prejuízos à saúde, segurança e bem-estar da população; Art. 225, caput, da Constituição Federal de 1988 — Dever de defesa e preservação do meio ambiente."
          }
        ]
      }
    ]
  },
  {
    id: 7,
    titulo: "Cultura, Educação e Inovação Ambiental",
    indicadores: [
      {
        nome: "Indicador 19 – Cultura e Educação Ambiental",
        perguntas: [
          {
            id: 28,
            texto: "A sustentabilidade está integrada à cultura organizacional da empresa, influenciando valores, práticas e decisões cotidianas?",
            opcoes: [
              "Não integrada à cultura organizacional.",
              "Presença superficial, restrita a comunicações institucionais.",
              "Presença parcial, com algumas práticas pontuais.",
              "Integrada em práticas operacionais relevantes.",
              "Integrada nos valores, decisões e práticas da empresa, com evidência de influência no cotidiano organizacional."
            ],
            base: "Guia B3 de Sustentabilidade — Cultura organizacional e integração da sustentabilidade; Art. 225, caput, da Constituição Federal de 1988 — Dever coletivo de defesa e preservação do meio ambiente."
          }
        ]
      },
      {
        nome: "Indicador 20 – Engajamento e Capacitação dos Colaboradores",
        perguntas: [
          {
            id: 29,
            texto: "A empresa possui programas de educação e capacitação ambiental para seus colaboradores, com comunicação interna estruturada sobre sustentabilidade?",
            opcoes: [
              "Não possui programas de educação ambiental.",
              "Realiza ações de sensibilização pontuais e não estruturadas.",
              "Possui programa de educação ambiental, mas sem periodicidade ou abrangência definidas.",
              "Possui programa estruturado com periodicidade e abrangência, mas sem avaliação de resultados.",
              "Possui programa estruturado, periódico, abrangente, com comunicação interna ativa, avaliação de resultados e revisão contínua."
            ],
            base: "Art. 225, §1º, VI, da Constituição Federal de 1988 — Promoção da educação ambiental; ISO 14001:2015, cláusula 7.3 — Conscientização; Guia B3 de Sustentabilidade — Engajamento interno."
          }
        ]
      },
      {
        nome: "Indicador 21 – Tecnologia e Inovação Sustentável",
        perguntas: [
          {
            id: 30,
            texto: "A empresa investe em inovação e tecnologias sustentáveis voltadas à redução de impactos ambientais de suas atividades?",
            opcoes: [
              "Não investe em inovação ou tecnologias sustentáveis.",
              "Investe apenas quando exigido por regulação.",
              "Investe pontualmente, sem estratégia definida.",
              "Possui iniciativas estruturadas de inovação sustentável, em implementação.",
              "Possui estratégia contínua de inovação e tecnologia sustentável, com investimento dedicado, metas e revisão periódica."
            ],
            base: "Art. 9º, V, da Lei nº 6.938/1981 (PNMA) — Incentivos à tecnologia voltada à melhoria da qualidade ambiental; Art. 170, VI, da Constituição Federal de 1988; Acordo de Paris, art. 10 — Desenvolvimento e transferência de tecnologia."
          }
        ]
      }
    ]
  },
  {
    id: 8,
    titulo: "Compras, Fornecedores e Instalações Sustentáveis",
    indicadores: [
      {
        nome: "Indicador 22 – Critérios Ambientais em Compras e Contratações",
        perguntas: [
          {
            id: 31,
            texto: "A empresa possui critérios ambientais e de sustentabilidade formalizados para seleção e gestão de fornecedores, com monitoramento e auditorias?",
            opcoes: [
              "Não existem critérios ambientais ou de sustentabilidade para fornecedores.",
              "Critérios informais, sem aplicação sistemática.",
              "Critérios parcialmente aplicados a alguns fornecedores.",
              "Critérios formalizados e aplicados aos fornecedores relevantes, sem auditoria periódica.",
              "Critérios formalizados, aplicados, monitorados com métricas e auditorias periódicas em toda a cadeia relevante."
            ],
            base: "Guia B3 de Sustentabilidade — Gerenciamento da cadeia de valor e gestão de fornecedores; OECD Guidelines for Multinational Enterprises, Capítulo II — Políticas gerais de due diligence na cadeia de valor."
          },
          {
            id: 32,
            texto: "A empresa adota critérios de eficiência ambiental e sustentabilidade nas decisões de compras, contratações e aquisição de materiais?",
            opcoes: [
              "Não adota critérios ambientais em compras ou contratações.",
              "Adota critérios apenas quando exigido por regulação.",
              "Adota critérios ambientais pontualmente em algumas compras ou contratações.",
              "Possui diretrizes formais de compras sustentáveis, em implementação.",
              "Possui política estruturada de compras sustentáveis, com metas, indicadores e revisão periódica."
            ],
            base: "ISO 14001:2015, cláusula 8.1 — Planejamento e controle operacional; Art. 170, VI, da Constituição Federal de 1988 — Defesa do meio ambiente como princípio da ordem econômica; Green Bond Principles — Use of Proceeds (critérios de elegibilidade para projetos ambientais)."
          }
        ]
      },
      {
        nome: "Indicador 23 – Instalações, Equipamentos e Materiais de Menor Impacto",
        perguntas: [
          {
            id: 33,
            texto: "A empresa adota critérios de eficiência ambiental e menor impacto na gestão de suas instalações, na escolha de equipamentos e no uso de materiais?",
            opcoes: [
              "Não adota critérios ambientais na gestão de instalações, equipamentos ou materiais.",
              "Adota critérios apenas quando exigido por regulação ou quando há benefício econômico direto.",
              "Adota critérios ambientais pontualmente em algumas instalações ou equipamentos.",
              "Possui diretrizes formais para eficiência ambiental de instalações, equipamentos e materiais, em implementação.",
              "Possui política estruturada com metas de eficiência ambiental para instalações, equipamentos e materiais, com indicadores, monitoramento e revisão periódica."
            ],
            base: "ISO 14001:2015, cláusula 8.1 — Planejamento e controle operacional; Art. 9º, V, da Lei nº 6.938/1981 — Incentivos à tecnologia voltada à melhoria da qualidade ambiental; Art. 170, VI, da Constituição Federal de 1988."
          },
          {
            id: 34,
            texto: "A empresa avalia e monitora impactos ambientais ao longo de sua cadeia de valor, incluindo impactos e dependências de capital natural (recursos naturais, incluindo água, solo, ar, minerais e animais)?",
            opcoes: [
              "Não considera impactos ambientais na cadeia de valor.",
              "Consideração informal, restrita a temas pontuais.",
              "Avaliação parcial, limitada a fornecedores diretos ou a temas específicos.",
              "Avaliação estruturada dos principais impactos e dependências na cadeia de valor.",
              "Monitoramento completo da cadeia de valor, com identificação de impactos e dependências de capital natural, priorização por materialidade e revisão periódica."
            ],
            base: "Guia B3 de Sustentabilidade — Gerenciamento de cadeia de valor; Natural Capital Protocol, Steps 04, 05 e 09 — Identificação, mensuração e integração de impactos e dependências de capital natural; IFRS S1 — Riscos e oportunidades na cadeia de valor."
          },
          {
            id: 35,
            texto: "A empresa realiza processos de due diligence ambiental em suas operações e cadeia de valor, com compromisso formal de respeito aos direitos ambientais?",
            opcoes: [
              "Não possui compromisso formal nem realiza due diligence ambiental.",
              "O tema é reconhecido, mas sem documento formal ou processo estruturado; atuação apenas reativa.",
              "Possui compromisso formal, mas com processo de due diligence restrito a situações específicas.",
              "Possui compromisso formal e processo de due diligence aplicado a operações relevantes e parte da cadeia de valor.",
              "Possui compromisso formal, com processo estruturado, contínuo, com priorização de riscos, monitoramento, comunicação interna e externa e revisão periódica."
            ],
            base: "Guia B3 de Sustentabilidade — Gerenciamento de cadeia de valor; Natural Capital Protocol, Steps 04, 05 e 09; IFRS S1 — Riscos e oportunidades na cadeia de valor."
          }
        ]
      }
    ]
  }
];

const LETRAS = ['a', 'b', 'c', 'd', 'e'];
const STORAGE_KEY = 'metrica_fgv_respostas';

// ─── Estado ─────────────────────────────────────────────────────────────────
let respostas = {};       // { perguntaId: indiceOpcao (0-4) }
let dimAtual  = 0;        // índice da dimensão visível

// ─── Inicialização ───────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('btnIniciar')) return; // não está na página do questionário

  const salvo = localStorage.getItem(STORAGE_KEY);
  if (salvo) {
    try { respostas = JSON.parse(salvo); } catch (e) { respostas = {}; }
  }

  const temProgresso = Object.keys(respostas).length > 0;
  if (temProgresso) {
    document.getElementById('btnRetomar').style.display = 'inline-block';
  }

  document.getElementById('btnIniciar').addEventListener('click', () => iniciarQuestionario(false));
  document.getElementById('btnRetomar').addEventListener('click', () => iniciarQuestionario(true));
});

function iniciarQuestionario(retomar) {
  if (!retomar) respostas = {};
  document.getElementById('telaInicio').style.display = 'none';
  document.getElementById('telaQuestionario').style.display = 'flex';
  renderSidebar();
  renderDimensao(dimAtual);
  atualizarProgresso();
  document.getElementById('btnAnterior').addEventListener('click', navAnterior);
  document.getElementById('btnProxima').addEventListener('click', navProxima);
  document.getElementById('btnFinalizar').addEventListener('click', finalizarQuestionario);
}

// ─── Render sidebar ──────────────────────────────────────────────────────────
function renderSidebar() {
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = '';
  DIMENSOES.forEach((dim, i) => {
    const btn = document.createElement('button');
    btn.className = 'q-sidebar__item';
    btn.dataset.idx = i;

    const { total, respondidas } = contarDim(i);
    let status = '';
    if (respondidas === total) status = 'done';
    else if (respondidas > 0) status = 'partial';
    if (i === dimAtual) btn.classList.add('active');
    if (status) btn.classList.add(status);

    btn.innerHTML = `
      <div class="q-sidebar__num">${status === 'done' ? '✓' : dim.id}</div>
      <div class="q-sidebar__info">
        <div class="q-sidebar__name">${dim.titulo}</div>
        <div class="q-sidebar__prog">${respondidas}/${total} respondidas</div>
      </div>`;
    btn.addEventListener('click', () => { dimAtual = i; renderDimensao(i); renderSidebar(); });
    nav.appendChild(btn);
  });
}

// ─── Render dimensão ─────────────────────────────────────────────────────────
function renderDimensao(idx) {
  const dim = DIMENSOES[idx];

  // Header
  const hdr = document.getElementById('dimHeader');
  hdr.innerHTML = `
    <div class="q-dim-header__num">Dimensão ${dim.id} de 8</div>
    <div class="q-dim-header__title">${dim.titulo}</div>
    <div class="q-dim-header__sub">${dim.indicadores.length} indicador${dim.indicadores.length > 1 ? 'es' : ''} · ${contarDim(idx).total} perguntas</div>`;

  // Perguntas
  const container = document.getElementById('questionsContainer');
  container.innerHTML = '';

  dim.indicadores.forEach(ind => {
    // Label do indicador
    const lbl = document.createElement('div');
    lbl.className = 'q-indicator';
    lbl.textContent = ind.nome;
    container.appendChild(lbl);

    ind.perguntas.forEach(p => {
      container.appendChild(criarCard(p));
    });
  });

  // Nav footer
  const posEl = document.getElementById('dimPos');
  posEl.textContent = `Dimensão ${idx + 1} de ${DIMENSOES.length}`;
  document.getElementById('btnAnterior').disabled = idx === 0;
  document.getElementById('btnProxima').textContent =
    idx === DIMENSOES.length - 1 ? 'Revisar ➜' : 'Próxima ➜';

  // Scroll ao topo
  document.getElementById('qMain').scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Criar card de pergunta ──────────────────────────────────────────────────
function criarCard(p) {
  const card = document.createElement('div');
  card.className = 'q-card';
  card.id = `card-${p.id}`;
  if (respostas[p.id] !== undefined) card.classList.add('answered');

  const opts = p.opcoes.map((txt, i) => {
    const sel = respostas[p.id] === i ? 'selected' : '';
    return `
      <label class="q-option ${sel}" data-pid="${p.id}" data-idx="${i}">
        <input type="radio" name="q${p.id}" value="${i}" ${sel ? 'checked' : ''} />
        <span class="q-option__letter">${LETRAS[i]}</span>
        <span class="q-option__text">${txt}</span>
      </label>`;
  }).join('');

  card.innerHTML = `
    <div class="q-card__num">Pergunta ${p.id}</div>
    <div class="q-card__text">${p.texto}</div>
    <div class="q-options">${opts}</div>
    <div class="q-ref">
      <button class="q-ref__toggle" type="button">
        <span class="q-ref__arrow">▶</span> Base normativa
      </button>
      <div class="q-ref__body">${p.base}</div>
    </div>`;

  // Seleção de opção
  card.querySelectorAll('.q-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const pid = Number(opt.dataset.pid);
      const idx = Number(opt.dataset.idx);
      respostas[pid] = idx;
      salvar();

      // Atualizar visual das opções dentro do card
      card.querySelectorAll('.q-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      card.classList.add('answered');
      card.classList.remove('unanswered-highlight');

      atualizarProgresso();
      renderSidebar();
    });
  });

  // Toggle base normativa
  const toggle = card.querySelector('.q-ref__toggle');
  const body   = card.querySelector('.q-ref__body');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    body.classList.toggle('open');
  });

  return card;
}

// ─── Navegação ───────────────────────────────────────────────────────────────
function navAnterior() {
  if (dimAtual > 0) {
    dimAtual--;
    renderDimensao(dimAtual);
    renderSidebar();
  }
}

function navProxima() {
  if (dimAtual < DIMENSOES.length - 1) {
    dimAtual++;
    renderDimensao(dimAtual);
    renderSidebar();
  } else {
    mostrarRevisao();
  }
}

// ─── Tela de revisão ─────────────────────────────────────────────────────────
function mostrarRevisao() {
  const container = document.getElementById('questionsContainer');
  const hdr = document.getElementById('dimHeader');
  const navFooter = document.querySelector('.q-nav-footer');

  hdr.innerHTML = `
    <div class="q-dim-header__num">Revisão final</div>
    <div class="q-dim-header__title">Revise suas respostas</div>
    <div class="q-dim-header__sub">Clique em uma dimensão para corrigir respostas antes de gerar o relatório.</div>`;

  container.innerHTML = '';
  const review = document.createElement('div');
  review.className = 'q-review';

  const incompletas = DIMENSOES.filter(d => {
    const { total, respondidas } = contarDim(DIMENSOES.indexOf(d));
    return respondidas < total;
  });

  review.innerHTML = `
    <div class="q-review__sub">
      ${incompletas.length > 0
        ? `<span style="color:#ef4444;font-weight:600;">${incompletas.length} dimensão(ões) com perguntas não respondidas.</span> Você ainda pode gerar o relatório, mas o diagnóstico será parcial.`
        : '<span style="color:#22c55e;font-weight:600;">Todas as perguntas foram respondidas!</span> Clique em "Gerar relatório" para ver seu diagnóstico.'}
    </div>
    <div class="q-review__grid">
      ${DIMENSOES.map((dim, i) => {
        const { total, respondidas } = contarDim(i);
        const cls = respondidas === total ? 'complete' : respondidas > 0 ? '' : 'incomplete';
        const dotCls = respondidas === total ? 'green' : respondidas > 0 ? 'yellow' : 'red';
        return `
          <div class="q-review__card ${cls}" onclick="irParaDim(${i})">
            <div class="q-review__card-title">${dim.id}. ${dim.titulo}</div>
            <div class="q-review__card-status">
              <span class="status-dot ${dotCls}"></span>
              ${respondidas} de ${total} perguntas respondidas
            </div>
          </div>`;
      }).join('')}
    </div>`;

  container.appendChild(review);

  navFooter.querySelector('#btnAnterior').disabled = false;
  navFooter.querySelector('#btnAnterior').textContent = '← Anterior';
  navFooter.querySelector('#dimPos').textContent = 'Revisão final';
  navFooter.querySelector('#btnProxima').style.display = 'none';

  const btnFin = document.getElementById('btnFinalizar');
  btnFin.disabled = false;
  btnFin.style.background = '#22c55e';
  btnFin.style.borderColor = '#22c55e';
  btnFin.style.color = '#fff';
  btnFin.style.boxShadow = '0 4px 14px rgba(34,197,94,.35)';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function irParaDim(i) {
  dimAtual = i;
  renderDimensao(i);
  renderSidebar();
  document.getElementById('btnProxima').style.display = '';
}

// ─── Finalizar ───────────────────────────────────────────────────────────────
function finalizarQuestionario() {
  salvar();
  // Codifica respostas na URL: 35 dígitos (0-4) ou 'x' se não respondida
  const encoded = Array.from({length: 35}, (_, i) => {
    const v = respostas[i + 1];
    return v !== undefined ? String(v) : 'x';
  }).join('');
  window.location.href = 'relatorio.html#' + encoded;
}

// ─── Progresso global ─────────────────────────────────────────────────────────
function atualizarProgresso() {
  const total = 35;
  const respondidas = Object.keys(respostas).length;
  const pct = Math.round((respondidas / total) * 100);

  document.getElementById('navProgressFill').style.width = pct + '%';
  document.getElementById('navProgressLabel').textContent = `${respondidas} de ${total} respondidas`;
  document.getElementById('sidebarTotal').textContent = `${respondidas} / ${total} respondidas`;

  const btnFin = document.getElementById('btnFinalizar');
  btnFin.disabled = respondidas === 0;
}

// ─── Contar respostas de uma dimensão ────────────────────────────────────────
function contarDim(idx) {
  const dim = DIMENSOES[idx];
  let total = 0, respondidas = 0;
  dim.indicadores.forEach(ind => {
    ind.perguntas.forEach(p => {
      total++;
      if (respostas[p.id] !== undefined) respondidas++;
    });
  });
  return { total, respondidas };
}

// ─── Persistência ────────────────────────────────────────────────────────────
function salvar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(respostas));
  mostrarToast('Progresso salvo');
}

// ─── Toast ───────────────────────────────────────────────────────────────────
let toastTimer;
function mostrarToast(msg) {
  let toast = document.querySelector('.q-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'q-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}
