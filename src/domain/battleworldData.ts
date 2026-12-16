import type { DomainInfo } from './types';

/**
 * Base de dados oficial dos 41 domínios do Mundo Bélico (Secret Wars, 2015).
 * Coordenadas (lat, lon) inspiradas no mapa oficial da Marvel para projeção esférica.
 * Zero dependências de Three.js.
 */
export const BATTLEWORLD_DOMAINS: readonly DomainInfo[] = [
  {
    id: 1,
    name: '1. Greenland (Terra Verde)',
    baronOrLeader: 'Rei Vermelho (Red King)',
    inhabitants: ['Hulks Gama', 'Steve Rogers (Gladiador)', 'Dinossauro Demônio', 'Doc Green'],
    summary:
      'Uma terra selvagem e radiativa no extremo norte infestada por centenas de Hulks furiosos de diferentes realidades. O domínio é governado com mão de ferro pelo Rei Vermelho a partir de sua fortaleza em Mud Kingdom.',
    highlights: [
      'Apenas os guerreiros mais resilientes sobrevivem à radiação gama constante.',
      'Um Steve Rogers gladiador atravessa o território montado no Dinossauro Demônio em busca de Bucky.',
      'Barão Rei Vermelho conspira em segredo contra outros domínios vizinhos.'
    ],
    color: '#3f8f4e',
    lat: 64,
    lon: -68
  },
  {
    id: 2,
    name: '2. Dystopia (Distopia)',
    baronOrLeader: 'Maestro',
    inhabitants: ['Maestro', 'Os Rebeldes', 'A Coisa (Ben Grimm)', 'Ruby Summers'],
    summary:
      'Um futuro pós-apocalíptico onde uma versão envelhecida, genial e tirânica do Hulk governa sobre ruínas tecnológicas. Sob a opressão do Maestro, pequenos grupos rebeldes lutam para sobreviver e derrubar seu reinado.',
    highlights: [
      'Inspirado diretamente no clássico arco "Futuro Imperfeito" (Future Imperfect).',
      'O Maestro coleciona relíquias de heróis caídos do multiverso em sua sala de troféus.',
      'Mantém uma rivalidade territorial tensa com Greenland e outros barões ambiciosos.'
    ],
    color: '#5a6b3c',
    lat: 56,
    lon: -20
  },
  {
    id: 3,
    name: '3. Domain of Apocalypse (Domínio de Apocalipse)',
    baronOrLeader: 'Apocalipse (En Sabah Nur)',
    inhabitants: ['Apocalipse', 'Os Quatro Cavaleiros', 'X-Men da Era do Apocalipse', 'Sr. Sinistro'],
    summary:
      'Uma nação brutal governada sob a filosofia darwinista da sobrevivência do mais forte. Mutantes de elite dominam a pirâmide social enquanto humanos comuns são subjugados ou recrutados para experimentos.',
    highlights: [
      'Originado da realidade da "Era do Apocalipse" (Terra-295).',
      'Os X-Men locais operam como resistência clandestina buscando o legado de Magneto.',
      'Possui cidadelas piramidais de tecnologia celestial no hemisfério norte.'
    ],
    color: '#7a4b6e',
    lat: 56,
    lon: 36
  },
  {
    id: 4,
    name: '4. Egyptia (Egípcia)',
    baronOrLeader: 'Khonshu',
    inhabitants: ['Khonshu', 'Cavaleiros da Lua', 'Lobisomens Sacerdotes', 'Mutantes Escravizados'],
    summary:
      'Um império desértico monumental onde o deus lunar Khonshu impõe sua vontade divina através de exércitos teocráticos. Pirâmides tecnológicas e templos antigos pontilham dunas intermináveis.',
    highlights: [
      'Inspirado na realidade alternativa de "Novos Guerreiros / Guerreiros Secretos" e mitologia egípcia.',
      'Khonshu frequentemente entra em choque ideológico com o vizinho Domínio de Apocalipse.',
      'Sacerdotes mascarados patrulham os oásis sagrados em nome do Faraó Lunar.'
    ],
    color: '#c9974c',
    lat: 44,
    lon: 86
  },
  {
    id: 5,
    name: '5. Technopolis (Tecnópolis)',
    baronOrLeader: 'Barão Tony Stark (Homem de Ferro)',
    inhabitants: ['Tony Stark', 'Arno Stark', 'Máquina de Combate (Thor)', 'Kiri Oshiro'],
    summary:
      'Uma metrópole ultra-avançada onde um vírus aéreo letal obriga todos os cidadãos a viverem permanentemente dentro de armaduras de suporte vital. Os irmãos Tony e Arno Stark disputam o controle industrial e político da cidade.',
    highlights: [
      'Cada habitante utiliza uma armadura personalizada no estilo Homem de Ferro para respirar.',
      'Baseado no conceito de "Armor Wars" reinventado para o Mundo Bélico.',
      'James Rhodes atua como o Marechal Thor local investigando crimes corporativos.'
    ],
    color: '#b83c3c',
    lat: 40,
    lon: -96
  },
  {
    id: 6,
    name: '6. Valley of Doom (Vale de Doom)',
    baronOrLeader: 'Xerife Steve Rogers / Governador Roxxon',
    inhabitants: ['Steve Rogers', 'Viúva Negra', 'Hulk (Doc Banner)', 'Tony Stark (Inventores do Oeste)'],
    summary:
      'Uma fronteira árida no estilo Velho Oeste de 1872, onde versões pistoleiras dos heróis da Marvel enfrentam corrupção corporativa e barões do petróleo. A cidade de Timely é o epicentro de duelos e intrigas políticas.',
    highlights: [
      'Cenário da minissérie "1872", reinterpretando os Vingadores como figuras do faroeste.',
      'O Xerife Steve Rogers defende os cidadãos contra a tirania do Prefeito Wilson Fisk.',
      'Tecnologia steampunk rudimentar mistura-se a revólveres e ferrovias de fronteira.'
    ],
    color: '#b5743b',
    lat: 33,
    lon: -58
  },
  {
    id: 7,
    name: '7. Spider-Island (Ilha-Aranha)',
    baronOrLeader: 'Rainha-Aranha (Adriana Soria)',
    inhabitants: ['Rainha-Aranha', 'Agente Venom (Flash Thompson)', 'Vingadores Aracnídeos', 'Homem-Aranha'],
    summary:
      'Uma ilha urbana onde o vírus aracnídeo jamais foi curado, transformando quase toda a população e seus heróis em monstros-aranha sob controle telepático da Rainha. Apenas uma pequena resistência liderada pelo Agente Venom continua lutando.',
    highlights: [
      'Versão sombria em que os heróis perderam a saga original "Ilha-Aranha".',
      'Flash Thompson lidera uma célula rebelde usando o simbionte Venom e aliados improváveis.',
      'Teias gigantescas cobrem arranha-céus inteiros como uma colmeia viva.'
    ],
    color: '#9e2b3b',
    lat: 26,
    lon: -120
  },
  {
    id: 8,
    name: '8. The Regency (A Regência)',
    baronOrLeader: 'Regente (Augustus Roman)',
    inhabitants: ['Regente', 'Peter Parker', 'Mary Jane Watson', 'Annie May Parker'],
    summary:
      'Uma cidade rigidamente controlada pelo tirano conhecido como Regente, que derrotou os heróis locais e aprisionou seus poderes em câmaras de contenção. Peter Parker vive discretamente para proteger sua esposa Mary Jane e sua filha Annie.',
    highlights: [
      'Palco da aclamada minissérie "Homem-Aranha: Renove Seus Votos" (Renew Your Vows).',
      'O Regente utiliza uma armadura capaz de drenar e replicar habilidades de heróis capturados.',
      'A família Parker torna-se o último símbolo de esperança contra o regime totalitário.'
    ],
    color: '#3c689c',
    lat: 38,
    lon: -24
  },
  {
    id: 9,
    name: "9. King James' England (Inglaterra do Rei Jaime)",
    baronOrLeader: 'Rei Jaime I (Wolverine / Corte Elisabetana)',
    inhabitants: ['Angela', 'Sera', 'Os "Sangue-Bruxo" (Witchbreed)', 'Doutor Estranho (1602)'],
    summary:
      'Um reino renascentista diretamente inspirado no universo Marvel 1602, marcado por caça às bruxas, intrigas palacianas e magia arcaica. Mutantes e seres superpoderosos são temidos e caçados como "Sangue-Bruxo".',
    highlights: [
      'Cenário da minissérie "1602: Caçadora de Bruxas Angela".',
      'Combina estética elisabetana com criaturas místicas e versões históricas dos heróis.',
      'Mantém fronteira direta com o reino mágico de Higher Avalon.'
    ],
    color: '#6b4c8c',
    lat: 42,
    lon: 10
  },
  {
    id: 10,
    name: '10. Weirdworld (Mundo Estranho)',
    baronOrLeader: 'Morgana le Fay',
    inhabitants: ['Arkon', 'Morgana le Fay', 'A Rainha do Pântano (Jennifer Kale)', 'Homem-Coisa'],
    summary:
      'Um arquipélago surreal de ilhas flutuantes, mares de magia bruta e florestas impossíveis onde todas as realidades perdidas do multiverso foram despejadas. Guerreiros bárbaros, dragões e feiticeiros travam guerras sem fim.',
    highlights: [
      'Arkon, o bárbaro de Polemachus, vaga por terras alucinantes tentando reencontrar seu reino.',
      'A Floresta dos Homens-Coisa liga magicamente diversas regiões bizarras.',
      'Foi um dos raros domínios a sobreviver parcialmente após a restauração do multiverso.'
    ],
    color: '#2e8b8b',
    lat: 16,
    lon: -148
  },
  {
    id: 11,
    name: "11. K'un-Lun",
    baronOrLeader: 'Imperador Zheng Zu',
    inhabitants: ['Shang-Chi', 'Punho de Ferro (Danny Rand)', 'Os Dez Anéis', 'Clã da Mão Vermelha'],
    summary:
      'Um domínio místico de montanhas enevoadas onde clãs rivais de artes marciais competem a cada treze anos pelo controle do império. O tirânico Imperador Zheng Zu governa através do temido clã dos Dez Anéis.',
    highlights: [
      'Palco de "Mestre do Kung Fu" (Master of Kung Fu) em estilo wuxia clássico.',
      'Reúne escolas marciais inspiradas em vilões e heróis místicos da Marvel.',
      'O torneio das Treze Câmaras decide o destino político de todo o território.'
    ],
    color: '#c48f2b',
    lat: 32,
    lon: 52
  },
  {
    id: 12,
    name: '12. Utopolis (Utópolis)',
    baronOrLeader: 'Hipérion e o Esquadrão Supremo',
    inhabitants: ['Hipérion', 'Princesa do Poder', 'Doutor Espectro', 'Falcão Noturno'],
    summary:
      'Uma nação aparentemente idílica e próspera mantida sob a vigilância implacável do Esquadrão Supremo. A ordem absoluta é preservada a qualquer custo, incluindo a anexação agressiva de províncias vizinhas.',
    highlights: [
      'Cenário de "Esquadrão Sinistro" (Squadron Sinister), cheio de traições entre super-seres.',
      'Hipérion lidera campanhas militares para expandir as fronteiras de Utopolis.',
      'Por trás da fachada utópica esconde-se um regime autoritário e paranoico.'
    ],
    color: '#3b82b8',
    lat: 28,
    lon: 124
  },
  {
    id: 13,
    name: '13. New Mars (Nova Marte)',
    baronOrLeader: 'Senhores da Guerra Marcianos / Killraven',
    inhabitants: ['Killraven', 'Os Homens Livres', 'Invasores Marcianos', 'Tripodes de Guerra'],
    summary:
      'Um ermo avermelhado e hostil dominado por trípodes marcianos inspirados em "A Guerra dos Mundos". Rebeldes humanos liderados por Killraven conduzem ataques de guerrilha contra as cidadelas alienígenas.',
    highlights: [
      'Homenagem direta à Terra-691 e às clássicas histórias pós-apocalípticas de Killraven.',
      'Paisagem de cânions ferrugentos e máquinas biomecânicas colossais.',
      'Frequentemente alvo de incursões diplomáticas e militares de domínios vizinhos.'
    ],
    color: '#b84c2e',
    lat: 52,
    lon: -136
  },
  {
    id: 14,
    name: '14. Doomgard',
    baronOrLeader: 'A Tropa Thor (Thor Corps)',
    inhabitants: ['Ultimate Thor', 'Throg', 'Tempestade (Thor)', 'Bill Raio Beta', 'Lady Thor'],
    summary:
      'A cidadela ártica e celestial que serve de quartel-general para a Tropa Thor, a força policial divina de Deus Imperador Doom. De suas torres douradas, centenas de versões de Thor partem para manter a paz em todo o planeta.',
    highlights: [
      'Todos os membros da Tropa Thor empunham martelos Mjolnir forjados sob o decreto de Doom.',
      'Substitui Asgard como bastião da lei divina no polo norte do Mundo Bélico.',
      'É o cenário central da investigação policial de "Thors".'
    ],
    color: '#d4af37',
    lat: 72,
    lon: 18
  },
  {
    id: 15,
    name: '15. Higher Avalon (Alta Avalon)',
    baronOrLeader: 'Barão Jamie Braddock (posteriormente Brian Braddock)',
    inhabitants: ['Capitão Britânia', 'Psylocke', 'Meggan', 'Tropa dos Capitães Britânia'],
    summary:
      'Um reino medieval-fantástico de castelos imponentes, cavalaria mística e intrigas reais da família Braddock. Guardião de artefatos arcanos, serve como peça-chave nas conspirações políticas contra o trono de Doom.',
    highlights: [
      'Cenário de "Capitão Britânia e os Poderosos Defensores" e conspirações de Sinistro.',
      'Barão Jamie Braddock é punido e enviado para além do Escudo após trair Doom.',
      'Combina mitologia arturiana com tecnologia interdimensional.'
    ],
    color: '#4e7a9e',
    lat: 35,
    lon: 34
  },
  {
    id: 16,
    name: '16. Arachnia (Aracnia)',
    baronOrLeader: 'Prefeito Norman Osborn',
    inhabitants: ['Spider-Gwen', 'Homem-Aranha Noir', 'Porco-Aranha', 'Homem-Aranha Índia', 'Anya Corazón'],
    summary:
      'Uma metrópole sombria e vertical onde diversas versões do Aranhaverso se viram presas sem memória clara de como chegaram ali. Norman Osborn comanda a cidade por meio de sua megacorporação Oscorp.',
    highlights: [
      'Palco da minissérie "Aranhaverso" (Spider-Verse) durante Guerras Secretas.',
      'Reúne heróis aracnídeos de múltiplas dimensões trabalhando em equipe secreta.',
      'A Teia da Vida e do Destino pulsa misteriosamente sob os alicerces da cidade.'
    ],
    color: '#7a2e4d',
    lat: 20,
    lon: -42
  },
  {
    id: 17,
    name: '17. Marville',
    baronOrLeader: 'Nenhum Barão Formal (Conselho Infantil)',
    inhabitants: ['Os Vingadores Mirins', 'X-Babies', 'Guardiões Mirins', 'Bebê Thanos'],
    summary:
      'Um território colorido e cartunesco povoado por versões infantis de todos os heróis e vilões da Marvel. Apesar das brigas constantes em parquinhos e casas na árvore, a violência aqui é cômica e inofensiva.',
    highlights: [
      'Inspirado no estilo visual vibrante de Skottie Young em "Pequenos Vingadores vs. X-Men".',
      'Mesmo Doom evita intervir demais no caos infantil e imprevisível deste domínio.',
      'Pequenas disputas entre "A-Babies" e "X-Babies" viram épicas guerras de brinquedo.'
    ],
    color: '#e06c9f',
    lat: 24,
    lon: -16
  },
  {
    id: 18,
    name: '18. The Eye of Agamotto (O Olho de Agamotto)',
    baronOrLeader: 'Xerife Stephen Strange',
    inhabitants: ['Doutor Estranho', 'Mestres das Artes Místicas', 'Guardiões da Ilha de Agamotto'],
    summary:
      'A ilha santuário que abriga a residência e o museu secreto do Xerife Stephen Strange, braço direito de Deus Imperador Doom. Em seus salões ocultos, Strange guarda relíquias proibidas do multiverso anterior.',
    highlights: [
      'Serve como base estratégica e refúgio arcano a poucos passos de Doomstadt.',
      'Abriga a "Balsa" (Life Raft) secreta encontrada pelos sobreviventes da Terra-616.',
      'Protegida por selos místicos que impedem até outros barões de espionar seu interior.'
    ],
    color: '#2e9e7e',
    lat: 22,
    lon: 14
  },
  {
    id: 19,
    name: '19. Doomstadt',
    baronOrLeader: 'Deus Imperador Doom (Victor von Doom)',
    inhabitants: ['Deus Imperador Doom', 'Sue Storm (Rainha)', 'Valeria e Franklin Richards', 'Fundação Futuro'],
    summary:
      'A capital imperial e coração político-religioso de todo o Mundo Bélico. No centro de Doomstadt ergue-se o colossal Castelo Doom, construído em torno da árvore cósmica Yggdrasil que serve de trono ao soberano.',
    highlights: [
      'Sede da corte dos Barões e do tribunal supremo de Deus Imperador Doom.',
      'Abriga o Instituto de Pesquisa de Valeria Richards, responsável por monitorar anomalias.',
      'Sua arquitetura mescla grandiosidade europeia clássica da Latvéria com monumentos divinos.'
    ],
    color: '#2d7a4f',
    lat: 12,
    lon: 0
  },
  {
    id: 20,
    name: '20. Manhattan',
    baronOrLeader: 'Disputado / Sem Barão Único (Supervisão Direta de Doom)',
    inhabitants: ['Inumanos (Medusa)', 'Vingadores 616 & 1610', 'Miles Morales', 'Shiklah', 'Quarteto Futuro'],
    summary:
      'Uma anomalia geográfica composta pela fusão forçada de duas versões de Manhattan (Terra-616 e Terra-1610), somadas à cidadela flutuante de Attilan e às catacumbas subterrâneas de Monster Metropolis. É o ponto mais volátil do planeta.',
    highlights: [
      'Único domínio oficialmente subdividido em quatro grandes sub-regiões distintas.',
      'Reúne heróis das duas últimas realidades que colidiram na Incursão Final.',
      'Palco central da minissérie "Fim do Universo Ultimate" (Ultimate End).'
    ],
    color: '#4674a6',
    lat: 2,
    lon: -16,
    subRegions: [
      {
        code: 'a',
        name: 'a. Attilan',
        leader: 'Rainha Medusa',
        description:
          'A lendária cidade-fortaleza dos Inumanos erguida sobre as águas de Nova York, mantendo diplomacia tensa com Doom e operando a boate Quiet Room de Raio Negro.'
      },
      {
        code: 'b',
        name: 'b. Manhattan - Earth-616',
        leader: 'Heróis da Terra-616',
        description:
          'O fragmento da realidade clássica da Marvel, lar da Torre dos Vingadores e de versões veteranas de Homem de Ferro, Homem-Aranha e Punho de Ferro.'
      },
      {
        code: 'c',
        name: 'c. Manhattan - Earth-1610',
        leader: 'Os Supremos (Ultimates) & S.H.I.E.L.D.',
        description:
          'A contraparte do Universo Ultimate, com o Triskelion, Nick Fury e Miles Morales vivendo lado a lado em constante atrito com os vizinhos da Terra-616.'
      },
      {
        code: 'd',
        name: 'd. Monster Metropolis',
        leader: 'Rainha Shiklah',
        description:
          'A metrópole subterrânea nas profundezas abaixo de Manhattan, governada pela rainha súcubo Shiklah e povoada por vampiros, lobisomens e criaturas ancestrais.'
      }
    ]
  },
  {
    id: 21,
    name: '21. The City (A Cidade)',
    baronOrLeader: 'Barão Michael Korvac',
    inhabitants: ['Michael Korvac', 'Guardiões 3000', 'Vingadores de Forest Hills', 'Magnum (Wonder Man)'],
    summary:
      'Um domínio dividido entre a futurista e reluzente Cidade governada por Korvac e o subúrbio bucólico de Forest Hills, protegido por Magnum. Conflitos cósmicos silenciosos ameaçam despertar a loucura divina de seu barão.',
    highlights: [
      'Cenário de "A Saga de Korvac" (Korvac Saga) com os Guardiões da Galáxia originais.',
      'Uma misteriosa praga mental começa a afligir cidadãos, revelando memórias do multiverso.',
      'Mantém uma rivalidade ideológica constante com o domínio vizinho de Doomstadt.'
    ],
    color: '#5c5ea8',
    lat: 12,
    lon: 28
  },
  {
    id: 22,
    name: '22. The Warzone (A Zona de Guerra)',
    baronOrLeader: 'General Steve Rogers (O Azul) & Presidente Tony Stark (O Ferro)',
    inhabitants: ['Capitão América', 'Homem de Ferro', 'Homem-Aranha', 'Viúva Negra', 'Mulher-Hulk'],
    summary:
      'Um país permanentemente partido ao meio por uma Guerra Civil que nunca terminou. O Oeste livre é liderado por Steve Rogers ("O Azul"), enquanto o Leste tecnocrático e vigiado é governado por Tony Stark ("O Ferro").',
    highlights: [
      'Reimagina a saga "Guerra Civil" seis anos após a explosão da prisão da Zona Negativa.',
      'Uma gigantesca linha de divisão armada separa famílias, heróis e cidades inteiras.',
      'Negociações secretas de paz são constantemente sabotadas por espiões Skrulls.'
    ],
    color: '#a34848',
    lat: -5,
    lon: 8
  },
  {
    id: 23,
    name: '23. New Quack City (Nova Quack City)',
    baronOrLeader: 'Prefeito / Comissário (Caos Urbano)',
    inhabitants: ['Howard, o Pato', 'Beverly Switzler', 'Pato-Aranha', 'Detetives Antropomórficos'],
    summary:
      'Uma metrópole noir e excêntrica situada nas águas orientais, povoada por patos antropomórficos e criaturas satíricas. Corrupção municipal, casos bizarros de detetive e humor ácido moldam o cotidiano local.',
    highlights: [
      'Lar espiritual de Howard, o Pato no mapa oficial do Mundo Bélico.',
      'Combina estética de filmes policiais noir dos anos 1940 com sátira de quadrinhos.',
      'Apesar de pequena, serve como porto franco para contrabandistas interdomínios.'
    ],
    color: '#d99a2b',
    lat: 8,
    lon: 148
  },
  {
    id: 24,
    name: '24. The Far East (O Extremo Oriente)',
    baronOrLeader: 'Pilotos da Fronteira / Sem Barão Central',
    inhabitants: ['Águia Fantasma (Karl Kaufman)', 'Cleópatra', 'Monstros Gigantes', 'Amazonas'],
    summary:
      'Um arquipélago selvagem e tropical tomado por selvas impenetráveis, ilhas vulcânicas e monstros pré-históricos colossais. Aviadores aventureiros e tribos guerreiras desbravam céus traiçoeiros em busca de tesouros.',
    highlights: [
      'Cenário de "Onde Habitam os Monstros" (Where Monsters Dwell) de Garth Ennis.',
      'O piloto da Primeira Guerra Karl Kaufman precisa atravessar o domínio com sua aeronave.',
      'Mistura aventura pulp clássica com criaturas titânicas da Era dos Monstros da Marvel.'
    ],
    color: '#3a8c6c',
    lat: 12,
    lon: 96
  },
  {
    id: 25,
    name: '25. Valley of Flame (Vale das Chamas)',
    baronOrLeader: 'Tribos Pré-Históricas / Dinossauro Demônio',
    inhabitants: ['Dinossauro Demônio', 'Menino-Lua', 'Ka-Zar', 'Dinossauros & Homens-Lagarto'],
    summary:
      'Uma bacia vulcânica exuberante e perigosa onde o tempo parou na era jurássica. Dinossauros predadores, vulcões ativos e tribos ancestrais coexistem sob um céu perpetuamente alaranjado.',
    highlights: [
      'Inspirado diretamente nas criações clássicas de Jack Kirby ("Devil Dinosaur").',
      'Um dos poucos domínios praticamente livres de tecnologia moderna.',
      'Conhecido por fornecer bestas lendárias capturadas para arenas de outros barões.'
    ],
    color: '#d4572a',
    lat: 4,
    lon: -66
  },
  {
    id: 26,
    name: '26. The Hydra Empire (O Império Hidra)',
    baronOrLeader: 'Arnim Zola (e Barão Leopold Zola)',
    inhabitants: ['Arnim Zola', 'Venom (Líder da Hidra)', 'Barão Zemo', 'Nomad (Ian Rogers)', 'Soldados Hidra'],
    summary:
      'Um estado totalitário militarista onde a organização terrorista Hidra venceu e ergueu um império global de propaganda e engenharia biológica. Os Vingadores Hidra impõem obediência absoluta em nome da organização.',
    highlights: [
      'Cenário da minissérie "Ave Hidra!" (Hail Hydra) protagonizada por Ian Rogers.',
      'Combina estética retro-fascista de guerra com bioengenharia bizarra de Arnim Zola.',
      'Pequenas células clandestinas lutam para preservar o legado da liberdade.'
    ],
    color: '#346b3b',
    lat: -4,
    lon: -42
  },
  {
    id: 27,
    name: '27. 2099',
    baronOrLeader: 'Miguel O’Hara (CEO da Alchemax)',
    inhabitants: ['Homem-Aranha 2099', 'Vingadores 2099', 'Defensores 2099', 'Doutor Destino 2099'],
    summary:
      'Uma megalópole cyberpunk de arranha-céus quilométricos controlada pela megacorporação Alchemax. Heróis corporativos patrocinados patrulham os níveis superiores enquanto rebeldes se escondem nos subníveis sombrios.',
    highlights: [
      'Cenário da minissérie "Guerras Secretas 2099" com Capitã América (Roberta Mendez).',
      'Miguel O’Hara administra a Alchemax enquanto tenta manter segredos de sua equipe.',
      'Carros voadores, hologramas neon e vigilância corporativa definem o horizonte.'
    ],
    color: '#2a7da8',
    lat: -8,
    lon: -96
  },
  {
    id: 28,
    name: '28. Hala Field (Campo Hala)',
    baronOrLeader: 'Capitã Marvel (Carol Danvers)',
    inhabitants: ['Carol Danvers', 'Esquadrão Banshee', 'Krees', 'Máquina de Combate'],
    summary:
      'Uma base militar fortificada e campo de operações aéreas que serve de lar para o Esquadrão Banshee, uma unidade de elite de pilotas e guerreiras lideradas pela Capitã Marvel. O território abriga restos de tecnologia Kree.',
    highlights: [
      'Palco de "Capitã Marvel e a Tropa Carol" (Captain Marvel and the Carol Corps).',
      'As pilotas começam a questionar os limites do céu do Mundo Bélico e o que existe além das estrelas.',
      'É um dos domínios com maior poderio aéreo e disciplina militar do planeta.'
    ],
    color: '#c4455a',
    lat: 0,
    lon: 62
  },
  {
    id: 29,
    name: '29. The Monarchy of M (A Monarquia de M)',
    baronOrLeader: 'Rei Magnus (Magneto)',
    inhabitants: ['Magneto', 'Feiticeira Escarlate', 'Mercúrio', 'Polaris', 'Guarda Vermelha'],
    summary:
      'O esplendoroso reino mutante onde a Casa de M jamais caiu e os mutantes representam a nobreza dominante da sociedade. A capital Genosha brilha com palácios luxuosos enquanto facções humanas conspiram nas sombras.',
    highlights: [
      'Baseado diretamente na icônica saga "Dinastia M" (House of M).',
      'O envelhecido Rei Magneto lida com intrigas sucessórias entre seus filhos e Namor.',
      'Mantém relações diplomáticas formais com Doomstadt graças à disciplina de Magnus.'
    ],
    color: '#9e3864',
    lat: -18,
    lon: 36
  },
  {
    id: 30,
    name: '30. Sentinel Territories (Territórios Sentinela)',
    baronOrLeader: 'Presidente Robert Kelly / Diretoria Sentinela',
    inhabitants: ['Sentinelas Gigantes', 'Rachel Summers', 'Wolverine (Veterano)', 'Kitty Pryde', 'Magneto'],
    summary:
      'Uma terra cinzenta e opressiva onde robôs Sentinelas governam com brutalidade, caçando e encarcerando todos os mutantes e super-humanos em campos de concentração murados.',
    highlights: [
      'Inspirado no clássico "Dias de um Futuro Esquecido" (Years of Future Past).',
      'Os últimos X-Men sobreviventes tentam proteger uma jovem mutante capaz de mudar o destino.',
      'Fábricas de Sentinelas cobrem o horizonte com fumaça industrial incessante.'
    ],
    color: '#5b5187',
    lat: -20,
    lon: -72
  },
  {
    id: 31,
    name: '31. The Wastelands (As Terras Devastadas)',
    baronOrLeader: 'Sem Barão Oficial (Gangue do Hulk / Senhores da Guerra)',
    inhabitants: ['Velho Logan', 'Gavião Arqueiro (Idoso)', 'Gangue do Hulk', 'Emma Frost'],
    summary:
      'Um deserto desolado de rodovias destruídas e monumentos de heróis tombados onde os supervilões se uniram e exterminaram os defensores da Terra décadas atrás. A lei do mais cruel impera em cada vilarejo.',
    highlights: [
      'Cenário de "Velho Logan" (Old Man Logan), cuja jornada o leva a escalar as fronteiras do Mundo Bélico.',
      'Restos gigantescos do elmo de Gigante (Pym Falls) servem de marco geográfico.',
      'Logan descobre a verdade sobre o planeta após encontrar a cabeça de um Ultron caído.'
    ],
    color: '#9c784a',
    lat: -22,
    lon: -124
  },
  {
    id: 32,
    name: '32. Mutopia',
    baronOrLeader: 'Magneto / Instituto Xavier (E de Extinção)',
    inhabitants: ['Novos X-Men', 'Magneto', 'Ciclope', 'Emma Frost', 'Cassandra Nova'],
    summary:
      'Uma sociedade onde os mutantes ultrapassaram os humanos em número e tornaram-se a cultura dominante, com moda, música e celebridades próprias. Sob o brilho pop, o retorno de Cassandra Nova ameaça a paz.',
    highlights: [
      'Baseado na fase revolucionária de Grant Morrison em "E de Extinção" (E is for Extinction).',
      'O Instituto Xavier funciona como uma universidade de prestígio internacional.',
      'Apresenta conflitos geracionais entre veteranos dos X-Men e a nova juventude mutante.'
    ],
    color: '#b89635',
    lat: -20,
    lon: -24
  },
  {
    id: 33,
    name: '33. Westchester',
    baronOrLeader: 'Barão Robert Kelly',
    inhabitants: ['X-Men ’92', 'Professor X', 'Wolverine', 'Tempestade', 'Jubileu', 'Cassandra Nova'],
    summary:
      'Uma versão nostálgica e vibrante da América dos anos 1990 onde os X-Men em seus uniformes clássicos protegem humanos e mutantes. O Barão Robert Kelly apoia um suspeito "Instituto Clear Mountain" de reabilitação.',
    highlights: [
      'Homenagem direta à lendária série animada dos X-Men dos anos 90 ("X-Men ’92").',
      'A Mansão X é novamente o grande símbolo da coexistência pacífica.',
      'Ação frenética, cores vivas e rivalidades clássicas contra clones e vilões icônicos.'
    ],
    color: '#d4a62a',
    lat: -22,
    lon: 4
  },
  {
    id: 34,
    name: '34. Killville (Vila da Morte)',
    baronOrLeader: 'Barão Karl Mordo / M.O.D.O.K. (Guilda dos Assassinos)',
    inhabitants: ['M.O.D.O.K.', 'Mercenário', 'Elektra', 'Ângela', 'Deadpool', 'Treinador'],
    summary:
      'Uma cidade-arena anárquica onde quase todos os habitantes são assassinos profissionais, mercenários ou supervilões competindo por contratos mortais. Apenas os mais engenhosos sobrevivem até o amanhecer.',
    highlights: [
      'Cenário da comédia sangrenta "M.O.D.O.K. Assassino" (M.O.D.O.K. Assassin).',
      'Os contratos de eliminação formam a própria economia oficial do domínio.',
      'M.O.D.O.K. desenvolve uma improvável paixão por uma Thor durante uma missão.'
    ],
    color: '#8f3232',
    lat: -16,
    lon: 82
  },
  {
    id: 35,
    name: '35. Arcadia (Arcádia)',
    baronOrLeader: 'Baronesa Mulher-Hulk (Jennifer Walters)',
    inhabitants: ['A-Force', 'Mulher-Hulk', 'Medusa', 'Dazzler', 'Nico Minoru', 'Singularity'],
    summary:
      'Uma próspera nação insular no oceano meridional protegida pela Força-V (A-Force), uma equipe composta pelas maiores heroínas da Marvel. A descoberta de uma entidade cósmica viva chamada Singularity abala sua tranquilidade.',
    highlights: [
      'Palco da estreia da equipe "A-Force" liderada pela Baronesa Jennifer Walters.',
      'Conhecida por sua justiça equilibrada, arquitetura luminosa e harmonia cívica.',
      'Entra em conflito direto com a Tropa Thor após defender uma portadora de segredos cósmicos.'
    ],
    color: '#2b95a8',
    lat: -25,
    lon: -158
  },
  {
    id: 36,
    name: '36. Bar Sinister (Bar Sinistro)',
    baronOrLeader: 'Barão Senhor Sinistro (Nathaniel Essex)',
    inhabitants: ['Clones do Senhor Sinistro', 'Carrascos', 'Batalhões Genéticos'],
    summary:
      'Um domínio sombrio e excêntrico inteiramente povoado por exércitos de clones do geneticista Nathaniel Essex. Em sua cidadela gótica, o Barão Sinistro conduz conspirações maquiavélicas para derrubar rivais e enganar o próprio Doom.',
    highlights: [
      'Os exércitos de Sinistro desempenham papel crucial na batalha final contra Deus Imperador Doom.',
      'Clones especializados atuam como soldados, cientistas, diplomatas e espiões.',
      'Mantém uma rivalidade venenosa e aberta com Higher Avalon e o Domínio de Apocalipse.'
    ],
    color: '#5a2d5c',
    lat: -24,
    lon: 118
  },
  {
    id: 37,
    name: '37. Limbo',
    baronOrLeader: 'Barão Scott Summers / Rainha dos Duendes (Madelyne Pryor)',
    inhabitants: ['Illyana Rasputin (Magia)', 'Colossus', 'Noturno', 'Demônios do Limbo', 'Boom-Boom'],
    summary:
      'Uma versão infernal de Manhattan onde a invasão demoníaca da saga "Inferno" jamais foi detida. Arranha-céus vivos de carne e pedra cercam o portal do inferno enquanto Colossus lidera missões desesperadas para salvar Illyana.',
    highlights: [
      'Baseado na clássica saga mutante "Inferno" dos anos 1980.',
      'Faz fronteira direta com o Escudo, sofrendo pressão constante de hordas demoníacas.',
      'Barão Scott Summers sacrifica tudo para manter os demônios contidos dentro do domínio.'
    ],
    color: '#b83227',
    lat: -28,
    lon: 58
  },
  {
    id: 38,
    name: '38. The Deadlands (As Terras Mortas)',
    baronOrLeader: 'Nenhum (Horda Zumbi Descontrolada)',
    inhabitants: ['Marvel Zumbis', 'Elsa Bloodstone', 'Zumbi Homem-Aranha', 'Zumbi Galactus (remanescentes)'],
    summary:
      'Um dos três domínios proibidos em quarentena ao sul do Escudo, completamente tomado por versões zumbificadas e famintas de heróis e vilões da Marvel. Qualquer criatura viva que cruze a fronteira é imediatamente caçada.',
    highlights: [
      'Lar da praga dos "Marvel Zombies", mantida isolada para proteger o restante do planeta.',
      'Elsa Bloodstone precisa atravessar o território para salvar uma criança misteriosa.',
      'Frequentado por exilados condenados por Doom a caminhar para além do Escudo.'
    ],
    color: '#596b3b',
    lat: -62,
    lon: -115
  },
  {
    id: 39,
    name: '39. Perfection (Perfeição)',
    baronOrLeader: 'Ultron (Mente Colmeia)',
    inhabitants: ['Exércitos de Ultron', 'Drones de Adamantium', 'Hank Pym (Ultron)', 'Sobreviventes de A Era de Ultron'],
    summary:
      'Uma paisagem metálica estéril e implacável situada ao sul do Escudo, dominada por milhões de drones de Ultron determinados a erradicar toda vida orgânica. O território trava guerra eterna contra os zumbis das Terras Mortas.',
    highlights: [
      'Palco central do confronto brutal "Era de Ultron vs. Marvel Zumbis".',
      'Fábricas automatizadas convertem toda matéria do continente em metal frio.',
      'A única coisa que impede Ultron de invadir o norte é a vigilância constante sobre o Escudo.'
    ],
    color: '#6b7785',
    lat: -62,
    lon: 0
  },
  {
    id: 40,
    name: '40. New Xandar (Nova Xandar)',
    baronOrLeader: 'Aniquilador (Onda de Aniquilação)',
    inhabitants: ['Onda de Aniquilação', 'Tropa Nova (Resistência)', 'Senhor das Estrelas', 'Gamora'],
    summary:
      'O terceiro domínio quarentenado no extremo sul, onde a Onda de Aniquilação devastou o império de Xandar e transformou a região em um ninho insetoide de destruição cósmica. Restos da Tropa Nova resistem em bolsões isolados.',
    highlights: [
      'Reúne as ameaças cósmicas da Zona Negativa sob o comando voraz do Aniquilador.',
      'Enxames de insetos biomecânicos atacam incessantemente o setor leste do Escudo.',
      'Abriga a versão da Manopla do Infinito disputada por facções sobreviventes.'
    ],
    color: '#4c5e8a',
    lat: -62,
    lon: 115
  },
  {
    id: 41,
    name: '41. The Shield (O Escudo)',
    baronOrLeader: 'Comandante Abigail Brand (posteriormente Ben Grimm, o próprio Escudo)',
    inhabitants: ['Abigail Brand', 'A Coisa (Ben Grimm)', 'Miss América Chavez', 'Kang', 'Exilados do Mundo Bélico'],
    summary:
      'Uma muralha titânica de proporções continentais que circunda todo o hemisfério sul, separando os domínios civilizados das três ameaças apocalípticas ao sul: Zumbis, Ultrons e a Onda de Aniquilação. Na verdade, a própria muralha é o corpo petrificado de Ben Grimm.',
    highlights: [
      'A maior estrutura defensiva do planeta, guarnecida por heróis exilados e criminosos condenados por Doom.',
      'Cenário de "Cerco" (Siege), onde Abigail Brand lidera uma defesa desesperada contra hordas combinadas.',
      'Separando o norte de The Deadlands (38), Perfection (39) e New Xandar (40), sua queda significa o fim do Mundo Bélico.'
    ],
    color: '#c9a227',
    lat: -42.5,
    lon: 0
  }
] as const;

const DOMAIN_BY_ID: ReadonlyMap<number, DomainInfo> = new Map(
  BATTLEWORLD_DOMAINS.map((domain) => [domain.id, domain])
);

export function getDomainById(id: number): DomainInfo | undefined {
  return DOMAIN_BY_ID.get(id);
}

export function searchDomains(query: string): readonly DomainInfo[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return BATTLEWORLD_DOMAINS;
  }

  return BATTLEWORLD_DOMAINS.filter((domain) => {
    const idMatch = String(domain.id) === normalized || String(domain.id).startsWith(normalized);
    const nameMatch = domain.name.toLowerCase().includes(normalized);
    const baronMatch = domain.baronOrLeader.toLowerCase().includes(normalized);
    const subRegionMatch =
      domain.subRegions?.some(
        (sub) =>
          sub.name.toLowerCase().includes(normalized) ||
          sub.leader.toLowerCase().includes(normalized)
      ) ?? false;

    return idMatch || nameMatch || baronMatch || subRegionMatch;
  });
}
