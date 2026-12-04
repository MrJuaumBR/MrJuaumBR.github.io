/* MrJuaumBR Universal Ecosystem Runtime — theme, palettes, locale, motion, windows, toasts. */
(() => {
	"use strict";
	// Site-specific theme contract. Define window.MrJuaumTheme.siteConfig before this file
	// to provide { siteId, skins, defaultSkin, defaultMode, defaultPalette, skinLabels,
	// paletteDefinitions }. The main-site catalog is only inferred for legacy portfolio pages.
	const MAIN_SITE_SKINS = [
		"default", "cyberpunk", "discord", "solo-leveling", "xbox-360",
		"windows-xp", "piece-ocean", "kaiju-war", "comic-dither", "neo-japan",
	];
	const themeAPI = (window.MrJuaumTheme = window.MrJuaumTheme || {});
	const siteConfig = themeAPI.siteConfig || themeAPI.config || {};
	const parseSkinEntries = (input) => {
		if (typeof input === "string") input = input.split(",").map((x) => x.trim()).filter(Boolean);
		if (!Array.isArray(input)) return [];
		return input.map((item) => typeof item === "string"
			? { key: item, name: item }
			: item && typeof item === "object" ? { key: item.key || item.id, name: item.name } : null)
			.filter((item) => item && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.key));
	};
	const mainClassMarker = [...document.body.classList].some((name) =>
		MAIN_SITE_SKINS.includes(name.replace(/^skin-/, "")) && name.startsWith("skin-"),
	);
	const legacySkinSelect = document.querySelector("#skinSelect");
	const legacyMainMarker = mainClassMarker || (legacySkinSelect &&
		[...legacySkinSelect.options].some((option) => MAIN_SITE_SKINS.includes(option.value)));
	const declaredSkins = parseSkinEntries(siteConfig.skins || siteConfig.skinCatalog || document.body.dataset.ugSkins);
	const SKIN_ENTRIES = declaredSkins.length
		? declaredSkins
		: legacyMainMarker
			? MAIN_SITE_SKINS.map((key) => ({ key, name: "" }))
			: [{ key: "default", name: "" }];
	const SKINS = [...new Set(SKIN_ENTRIES.map((entry) => entry.key))];
	const SKIN_LABELS = Object.fromEntries(SKIN_ENTRIES.map((entry) => [entry.key, entry.name]));
	const IS_MAIN_SITE = siteConfig.migrateLegacyStorage === true || siteConfig.siteId === "mrjuaumbr-main" || (!siteConfig.siteId && !declaredSkins.length && Boolean(legacyMainMarker));
	const SITE_ID = String(siteConfig.siteId || document.body.dataset.siteId ||
		document.documentElement.dataset.siteId || (IS_MAIN_SITE ? "mrjuaumbr-main" : location.hostname || "site"))
		.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "site";
	const STORAGE_PREFIX = `ug:${SITE_ID}:`;
	const EN = {
		title: "Appearance",
		skin: "Site skin",
		mode: "Appearance mode",
		dark: "Dark",
		light: "Light",
		palettes: "Accent palettes",
		language: "Language",
		motion: "Scroll animation speed",
		borders: "Animated borders",
		effects: "Background motion",
		close: "Close",
		minimize: "Minimize",
		maximize: "Maximize",
		restore: "Restore",
		top: "Scroll to top",
		drag: "Drag to move",
		custom: "Custom accent color",
		noPalettes: "No palettes available",
	};
	const PT = {
		title: "Aparência",
		skin: "Tema visual",
		mode: "Modo de aparência",
		dark: "Escuro",
		light: "Claro",
		palettes: "Paletas de destaque",
		language: "Idioma",
		motion: "Velocidade da rolagem",
		borders: "Bordas animadas",
		effects: "Movimento do fundo",
		close: "Fechar",
		minimize: "Minimizar",
		maximize: "Maximizar",
		restore: "Restaurar",
		top: "Voltar ao topo",
		drag: "Arraste para mover",
		custom: "Cor de destaque personalizada",
		noPalettes: "Nenhuma paleta disponível",
	};
	const EXTRA_PT = {
		"Choose site skin": "Escolha o tema visual",
		Menu: "Menu",
		"Windows system tray": "Área de notificações do Windows",
		"Scroll to top": "Voltar ao topo",
		"View products": "Ver produtos",
		"Promo Products window controls": "Controles da janela de ofertas",
		"Minimize promo products": "Minimizar ofertas",
		"Maximize promo products": "Maximizar ofertas",
		"Close promo products": "Fechar ofertas",
		Minimize: "Minimizar",
		Maximize: "Maximizar",
		Close: "Fechar",
		"My PC setups through the years": "Meus setups de PC ao longo dos anos",
		"Previous setup": "Setup anterior",
		"Next setup": "Próximo setup",
		"Choose a setup photo": "Escolha uma foto do setup",
		"Show 2023 setup": "Mostrar setup de 2023",
		"Show 2024 setup": "Mostrar setup de 2024",
		"Show 2026 setup": "Mostrar setup de 2026",
		"View products": "Ver produtos",
		"Promo Products": "Produtos em oferta",
		"Buy →": "Comprar →",
		Prev: "Anterior",
		"◀ Prev": "◀ Anterior",
		"Next ▶": "Próximo ▶",
		"These products are sold by third parties":
			"Estes produtos são vendidos por terceiros",
		"By buying these products you will help me :)":
			"Ao comprar estes produtos, você me ajuda :)",
		"Show more": "Mostrar mais",
		"Hide more": "Ocultar mais",
		More: "Mais",
		"View products": "Ver produtos",
		"Promo Products": "Produtos em oferta",
		"Buy →": "Comprar →",
		"◀ Prev": "◀ Anterior",
		"These products are sold by third parties":
			"Estes produtos são vendidos por terceiros",
		"By buying these products you will help me :)":
			"Ao comprar estes produtos, você me ajuda :)",
		"Hide more": "Ocultar mais",
		"See offers": "Ver ofertas",
		"Show more games": "Mostrar mais jogos",
		"Show less": "Mostrar menos",
		Theme: "Aparência",
		"Site Skin": "Tema visual",
		"Color palettes": "Paletas de cores",
		"Border Effect": "Efeito de borda",
		"Animated borders": "Bordas animadas",
		"My Favorite Games": "Meus jogos favoritos",
		"My Favorite Artists": "Meus artistas favoritos",
		"Who am I": "Quem sou eu",
		"What I know": "O que eu sei",
		"My setup": "Meu setup",
		Contact: "Contato",
		Projects: "Projetos",
		GitHub: "GitHub",
		"Default · original experience": "Padrão · experiência original",
		"Night City · Cyberpunk": "Night City · Cyberpunk",
		"Discord · community": "Discord · comunidade",
		"Solo Leveling · Shadow Monarch": "Solo Leveling · Monarca das Sombras",
		"Xbox 360 Dashboard · Blades / NXE": "Painel Xbox 360 · Blades / NXE",
		"Windows XP · Classic Luna": "Windows XP · Luna clássico",
			"Comic Dither": "Comic Dither · Risograph",
			"Neo Japan": "Neo-Japan · Cyber Shrine",
		"Abyssal Eclipse · project preview":
			"Abyssal Eclipse · prévia do projeto",
		"Main Menu": "Menu principal",
		Campaigns: "Campanhas",
		Catalog: "Catálogo",
		Achievements: "Conquistas",
		"In-Game": "No jogo",
	};
	const PT_STRINGS = {
		"MrJuaumBR · dev & creator": "MrJuaumBR · dev e criador",
		MrJuaum: "MrJuaum",
		BR: "BR",
		Theme: "Tema",
		"Site Skin": "Visual do site",
		"Default · original experience": "Padrão · experiência original",
		"Night City · Cyberpunk": "Night City · Cyberpunk",
		"Discord · community": "Discord · comunidade",
		"Solo Leveling · Shadow Monarch": "Solo Leveling · Monarca das Sombras",
		"Xbox 360 Dashboard · Blades / NXE":
			"Xbox 360 Dashboard · Blades / NXE",
		"Windows XP · Classic Luna": "Windows XP · Luna clássico",
			"Comic Dither": "Comic Dither · Risograph",
			"Neo Japan": "Neo-Japan · Cyber Shrine",
		"Piece Ocean": "Piece Ocean",
		"Kaiju War": "Kaiju War",
		"Color palettes": "Paletas de cores",
		Dark: "Escuro",
		Light: "Claro",
		"Border Effect": "Efeito de borda",
		"Animated borders": "Bordas animadas",
		"Who am I": "Quem sou",
		"What I know": "O que sei",
		Projects: "Projetos",
		GitHub: "GitHub",
		Contact: "Contato",
		"My setup": "Meu setup",
		"Promo Products": "Produtos em promoção",
		"Who am I?": "Quem sou eu?",
		"My name is João Pedro, I'm from Brazil, born on May 9, 2008.":
			"Meu nome é João Pedro, sou do Brasil e nasci em 9 de maio de 2008.",
		"I love programming and have been coding since I was 10 years old.":
			"Adoro programar e escrevo código desde os 10 anos.",
		"Started with Small Basic, moved to Scratch to learn logic, then Luau (Roblox),":
			"Comecei com Small Basic, passei para Scratch para aprender lógica, depois para Luau (Roblox),",
		"and now Python, JavaScript, and more.":
			"e agora trabalho com Python, JavaScript e outras tecnologias.",
		"My Favorite Games": "Meus jogos favoritos",
		"Show more games": "Mostrar mais jogos",
		"My Favorite Artists": "Meus artistas favoritos",
		Python: "Python",
		"Proficient in Python programming, including libraries like PyGame and Tkinter.":
			"Domino a programação em Python, incluindo bibliotecas como PyGame e Tkinter.",
		HTML: "HTML",
		"Proficient in HTML markup and structure.":
			"Domino a marcação e a estruturação em HTML.",
		CSS: "CSS",
		"Proficient in CSS styling and layout techniques.":
			"Domino técnicas de estilização e layout com CSS.",
		JavaScript: "JavaScript",
		"Proficient in JavaScript programming and DOM manipulation.":
			"Domino a programação em JavaScript e a manipulação do DOM.",
		Luau: "Luau",
		"Proficient in Luau scripting for Roblox game development.":
			"Domino a criação de scripts em Luau para desenvolver jogos no Roblox.",
		Blender: "Blender",
		"Skilled in 3D modeling using Blender.":
			"Tenho habilidade em modelagem 3D com Blender.",
		Aseprite: "Aseprite",
		"Skilled in creating pixel art, sprites, and animations for games.":
			"Tenho habilidade em criar pixel art, sprites e animações para jogos.",
		"3D Printing": "Impressão 3D",
		"Experienced in 3D printing, slicing, and maintenance. I own an Anycubic Kobra X (with Ace2 Pro).":
			"Tenho experiência com impressão 3D, fatiamento e manutenção. Tenho uma Anycubic Kobra X (com Ace2 Pro).",
		"Here are some of my projects (some are still in development).":
			"Aqui estão alguns dos meus projetos (alguns ainda estão em desenvolvimento).",
		"Medieval Life": "Medieval Life",
		"Pixel Dungeon 2": "Pixel Dungeon 2",
		JPyDB: "JPyDB",
		"Abyssal Eclipse": "Abyssal Eclipse",
		"Abyssal Eclipse 3DS": "Abyssal Eclipse 3DS",
		"Wireless Keyboard": "Wireless Keyboard",
		"The Eclipse": "The Eclipse",
		LunaEngine: "LunaEngine",
		NCheats: "NCheats",
		"LunaEngine Games": "LunaEngine Games",
		"Dungeon Generator": "Dungeon Generator",
		RizzLeveling: "RizzLeveling",
		"ROBLOX PROJECT · RPG": "PROJETO ROBLOX · RPG",
		"A Roblox RPG described as using simple mechanics. Its screenshot shows a moonlit settlement scene, player-status readouts and an on-screen level-progress display.":
			"Um RPG no Roblox descrito como um jogo de mecânicas simples. A captura de tela mostra um povoado iluminado pela lua, indicadores de status do jogador e uma barra de progresso de nível.",
		"What the screenshot shows": "O que a captura mostra",
		"A nighttime world, a visible player panel, and a Level 76 progress bar. The Roblox page does not currently provide more public detail, so the description stays close to the original summary and supplied image.":
			"Um mundo noturno, um painel do jogador visível e uma barra de progresso do nível 76. A página no Roblox não oferece mais detalhes públicos no momento, então a descrição se baseia no resumo original e na imagem fornecida.",
		Platform: "Plataforma",
		"Play it on Roblox. The tab’s preview is a screenshot from the project.":
			"Jogue no Roblox. A prévia da aba é uma captura de tela do projeto.",
		Roblox: "Roblox",
		RPG: "RPG",
		"Player-status HUD": "HUD de status do jogador",
		"In-game screenshot · moonlit world and player level display":
			"Captura do jogo · mundo ao luar e indicador de nível do jogador",
		"Play Medieval Life on Roblox": "Jogar Medieval Life no Roblox",
		"GITHUB PROJECT · PYTHON RPG": "PROJETO GITHUB · RPG EM PYTHON",
		"A pixel-art RPG project made with Python and Pygame. The linked repository currently does not expose a readable README, so this summary uses the existing project description and the supplied in-game screenshot.":
			"Um projeto de RPG em pixel art feito com Python e Pygame. O repositório vinculado não disponibiliza um README legível no momento, então este resumo usa a descrição existente do projeto e a captura de tela do jogo fornecida.",
		"Project snapshot": "Visão geral do projeto",
		"The included screenshot identifies version 1.0.3 and shows a main menu with Play, Options, Mods and Exit entries.":
			"A captura incluída identifica a versão 1.0.3 e mostra um menu principal com as opções Jogar, Opções, Mods e Sair.",
		"Tech and build": "Tecnologias e implementação",
		"The existing portfolio identifies Python and Pygame as the project’s stack. An FPS counter is also visible in the screenshot.":
			"O portfólio existente identifica Python e Pygame como as tecnologias do projeto. Um contador de FPS também aparece na captura.",
		Pygame: "Pygame",
		"v1.0.3 screenshot": "Captura da v1.0.3",
		"Version 1.0.3 · Play / Options / Mods / Exit":
			"Versão 1.0.3 · Jogar / Opções / Mods / Sair",
		"Open Pixel Dungeon 2 on GitHub": "Abrir Pixel Dungeon 2 no GitHub",
		"GITHUB PROJECT · PYTHON STORAGE":
			"PROJETO GITHUB · ARMAZENAMENTO EM PYTHON",
		"A pure-Python storage system with a SQL-inspired table workflow for creating tables, defining columns, saving values, and loading the database again.":
			"Um sistema de armazenamento feito inteiramente em Python, com um fluxo de tabelas inspirado em SQL para criar tabelas, definir colunas, salvar valores e carregar o banco de dados novamente.",
		"Database workflow": "Fluxo do banco de dados",
		"The README examples create tables and typed columns, add rows, save the database, and use a handler to work with it.":
			"Os exemplos do README criam tabelas e colunas tipadas, adicionam linhas, salvam o banco de dados e usam um gerenciador para trabalhar com ele.",
		"Sheet export": "Exportação de planilhas",
		"It also documents exporting saved table data as a":
			"Também há documentação sobre como exportar os dados salvos das tabelas para uma planilha",
		".xls": ".xls",
		"spreadsheet through": "usando",
		"GetSheet()": "GetSheet()",
		"SQL-inspired API": "API inspirada em SQL",
		"Pickle · Base64": "Pickle · Base64",
		"Explore JPyDB": "Explorar JPyDB",
		"GITHUB PROJECT · ROGUELIKE SHOOTER":
			"PROJETO GITHUB · JOGO DE TIRO ROGUELIKE",
		"An in-development 2D roguelike shooter written in Python. The project README describes randomized level-up cards, each with different effects.":
			"Um jogo de tiro roguelike 2D em desenvolvimento, escrito em Python. O README do projeto descreve cartas aleatórias ao subir de nível, cada uma com efeitos diferentes.",
		"Level-up choices": "Escolhas ao subir de nível",
		"Randomized cards appear at level-ups, giving the run different effects and choices.":
			"Cartas aleatórias aparecem ao subir de nível, trazendo diferentes efeitos e escolhas para a partida.",
		"Development snapshot": "Estado do desenvolvimento",
		"The README marks the project as still in development and includes a command for listing the available cards:":
			"O README indica que o projeto ainda está em desenvolvimento e inclui um comando para listar as cartas disponíveis:",
		"python abyssaleclipse.py --cards": "python abyssaleclipse.py --cards",
		"2D": "2D",
		"Roguelike shooter": "Jogo de tiro roguelike",
		"Randomized upgrade cards": "Cartas de melhoria aleatórias",
		"Abyssal Eclipse · project preview":
			"Abyssal Eclipse · prévia do projeto",
		"Explore Abyssal Eclipse on GitHub":
			"Explorar Abyssal Eclipse no GitHub",
		"NINTENDO 3DS HOMEBREW · DARK FANTASY ROGUELITE":
			"HOMEBREW PARA NINTENDO 3DS · ROGUELITE DE FANTASIA SOMBRIA",
		"A 2D pixel-art arena-survivor roguelite built natively for the original Nintendo 3DS. Written in C++17 with devkitARM, libctru, citro3d, and citro2d. Status:":
			"Um roguelite 2D em pixel art de sobrevivência em arena, desenvolvido nativamente para o Nintendo 3DS original. Escrito em C++17 com devkitARM, libctru, citro3d e citro2d. Status:",
		"v0.1 release": "v0.1 lançada",
		Gameplay: "Jogabilidade",
		"You control a lone knight in a looping nightmare. Weapons attack automatically; move, dodge, collect experience, spend stat points, and build a spell loadout through timed waves and boss fights. There are":
			"Você controla um cavaleiro solitário em um pesadelo que se repete. As armas atacam automaticamente; mova-se, esquive, colete experiência, gaste pontos de atributos e monte seu conjunto de feitiços ao enfrentar ondas cronometradas e chefes. São",
		"147 spells": "147 feitiços",
		"across six elements,": "distribuídos em seis elementos,",
		"25 enemy types": "25 tipos de inimigos",
		", and": ", e",
		"five seasons": "cinco temporadas",
		"(Forest, Desert, Snow, Mountain, Eclipse) with 15 campaign levels. Clearing all 15 unlocks the All‑Seasons Map, an 800×600 arena that mixes enemies from every season.":
			"(Floresta, Deserto, Neve, Montanha, Eclipse), com 15 níveis de campanha. Concluir os 15 desbloqueia o Mapa de Todas as Temporadas, uma arena de 800×600 que mistura inimigos de todas as temporadas.",
		"Content and progression": "Conteúdo e progressão",
		"23 achievements": "23 conquistas",
		"cover season clears, lifetime kill milestones, catalog discovery, spell‑use challenges, play‑time milestones, and cosmetic unlocks.":
			"abrangem a conclusão de temporadas, marcos de abates acumulados, descobertas no catálogo, desafios de uso de feitiços, marcos de tempo de jogo e desbloqueios cosméticos.",
		"Nine weapons": "Nove armas",
		"are available, with the Machine Gun gated behind full campaign completion. Unused level‑up points can be banked for later in a run.":
			"estão disponíveis, e a Metralhadora só é desbloqueada após concluir toda a campanha. Pontos de nível não utilizados podem ser guardados para depois durante a partida.",
		Presentation: "Apresentação",
		"Sprites, bitmap text, sound effects, and music are generated procedurally. A 256×256 RGBA8 texture atlas is built in RAM at startup, so the game needs no external runtime art files. Full English and Brazilian Portuguese localization.":
			"Sprites, texto bitmap, efeitos sonoros e música são gerados proceduralmente. Um atlas de texturas RGBA8 de 256×256 é criado na RAM ao iniciar, então o jogo não precisa de arquivos gráficos externos durante a execução. Localização completa em inglês e português brasileiro.",
		Technical: "Detalhes técnicos",
		"Fixed gameplay pools and no gameplay heap allocation for old‑3DS stability, an optional 30 FPS battery‑saving mode, and a save loader that migrates legacy v1–v4 files to the current v5 format.":
			"Pools fixos para a jogabilidade e nenhuma alocação no heap durante o jogo para garantir estabilidade no 3DS original, modo opcional de 30 FPS para economizar bateria e um carregador de saves que migra arquivos antigos v1–v4 para o formato atual v5.",
		"C++17": "C++17",
		devkitARM: "devkitARM",
		libctru: "libctru",
		citro3d: "citro3d",
		citro2d: "citro2d",
		"Nintendo 3DS": "Nintendo 3DS",
		"v0.1": "v0.1",
		"Main Menu": "Menu principal",
		Campaigns: "Campanhas",
		Catalog: "Catálogo",
		Achievements: "Conquistas",
		"In‑Game": "Em jogo",
		"Open Abyssal Eclipse 3DS on GitHub":
			"Abrir Abyssal Eclipse 3DS no GitHub",
		"GITHUB PROJECT · PC CONTROL": "PROJETO GITHUB · CONTROLE DO PC",
		"A small Python tool for controlling a PC from a phone. Start its server on the computer, then open the address it prints in the phone’s browser.":
			"Uma pequena ferramenta em Python para controlar um PC pelo celular. Inicie o servidor no computador e abra o endereço exibido no navegador do celular.",
		"Connect a phone": "Conectar um celular",
		"The README describes scanning a QR code or typing the generated URL into a browser to reach the server.":
			"O README descreve como acessar o servidor escaneando um código QR ou digitando a URL gerada em um navegador.",
		"Under the hood": "Por dentro",
		"The repository lists Flask, keyboard and pycaw among its requirements. Its README does not document a fuller list of phone controls, so the panel avoids claiming specific keys or actions.":
			"O repositório lista Flask, keyboard e pycaw entre os requisitos. O README não documenta uma lista mais completa dos controles pelo celular, então o painel evita afirmar quais teclas ou ações estão disponíveis.",
		Flask: "Flask",
		"Phone-to-PC": "Do celular para o PC",
		"QR / local URL": "QR / URL local",
		"View Wireless Keyboard on GitHub": "Ver Wireless Keyboard no GitHub",
		"ROBLOX PROJECT · DARK FANTASY RPG":
			"PROJETO ROBLOX · RPG DE FANTASIA SOMBRIA",
		"A Roblox dark-fantasy RPG framed around a world locked in eternal night. The original project description casts the player as a chosen adventurer exploring cursed lands, fighting creatures and uncovering the eclipse’s story.":
			"Um RPG de fantasia sombria no Roblox ambientado em um mundo preso em uma noite eterna. A descrição original apresenta o jogador como um aventureiro escolhido que explora terras amaldiçoadas, enfrenta criaturas e desvenda a história do eclipse.",
		"World and story": "Mundo e história",
		"The project blurb highlights an ominous setting, cursed regions and mystery surrounding the event that darkened the world.":
			"O resumo do projeto destaca uma ambientação sinistra, regiões amaldiçoadas e o mistério em torno do evento que mergulhou o mundo na escuridão.",
		"Combat and devlogs": "Combate e diários de desenvolvimento",
		"Combat and exploration are central themes. Two embedded devlogs below show the project’s development updates.":
			"Combate e exploração são temas centrais. Os dois diários de desenvolvimento incorporados abaixo mostram as atualizações do projeto.",
		"Dark fantasy": "Fantasia sombria",
		"Combat · exploration · lore": "Combate · exploração · história",
		"Open The Eclipse on Roblox": "Abrir The Eclipse no Roblox",
		"Devlog #1": "Diário de desenvolvimento #1",
		"Devlog #2": "Diário de desenvolvimento #2",
		"GITHUB PROJECT · PYTHON GAME FRAMEWORK":
			"PROJETO GITHUB · FRAMEWORK DE JOGOS EM PYTHON",
		"A Python 2D game framework with separate systems for scenes, rendering, UI, effects, audio, storage, and debugging.":
			"Um framework de jogos 2D em Python com sistemas separados para cenas, renderização, interface, efeitos, áudio, armazenamento e depuração.",
		"Framework features": "Recursos do framework",
		"Build scenes and UI, then add particle effects, dynamic lighting, and managed audio.":
			"Crie cenas e interfaces e adicione efeitos de partículas, iluminação dinâmica e gerenciamento de áudio.",
		"Built to explore": "Feito para explorar",
		"Python 3.11+ project using Pygame, NumPy, OpenGL, and OpenAL, with examples and documentation in the repository.":
			"Projeto em Python 3.11+ que usa Pygame, NumPy, OpenGL e OpenAL, com exemplos e documentação no repositório.",
		"Python 3.11+": "Python 3.11+",
		"Pygame · NumPy": "Pygame · NumPy",
		"PyOpenGL · PyOpenAL": "PyOpenGL · PyOpenAL",
		"LunaEngine source on GitHub": "Código-fonte do LunaEngine no GitHub",
		"GITHUB PROJECT · WEB TOOL": "PROJETO GITHUB · FERRAMENTA WEB",
		"A browser-based cheat-code library for Nintendo Switch, Nintendo 3DS, and Game Boy Advance.":
			"Uma biblioteca de códigos de trapaça no navegador para Nintendo Switch, Nintendo 3DS e Game Boy Advance.",
		"Find codes faster": "Encontre códigos mais rápido",
		"Search game names with fuzzy matching, and search by title ID on Switch and 3DS.":
			"Pesquise nomes de jogos com correspondência aproximada e busque pelo ID do título no Switch e no 3DS.",
		"Made for quick use": "Feito para uso rápido",
		"Browse by platform and copy a game's cheat block in one click. The app fetches data in the browser and does not require a custom backend.":
			"Navegue por plataforma e copie o bloco de códigos de um jogo com um clique. O app busca os dados no navegador e não precisa de um backend próprio.",
		"HTML · CSS · JavaScript": "HTML · CSS · JavaScript",
		"JSON data": "Dados em JSON",
		"Python data tools": "Ferramentas de dados em Python",
		"Browse NCheats source": "Explorar o código-fonte do NCheats",
		"GITHUB PROJECT · GAME LAUNCHER": "PROJETO GITHUB · LAUNCHER DE JOGOS",
		"LunaEngine-Games": "LunaEngine-Games",
		"A companion game collection organized around LunaLauncher, a desktop launcher for browsing and managing the games.":
			"Uma coleção complementar de jogos organizada em torno do LunaLauncher, um launcher para desktop que permite explorar e gerenciar os jogos.",
		"Launcher features": "Recursos do launcher",
		"View game details, then install, update, uninstall, or launch a game from the library.":
			"Veja os detalhes de um jogo e instale, atualize, desinstale ou inicie o jogo pela biblioteca.",
		"Game packaging": "Empacotamento dos jogos",
		"Project scripts collect per-game metadata, calculate package sizes, and generate downloadable ZIP archives.":
			"Os scripts do projeto coletam metadados de cada jogo, calculam os tamanhos dos pacotes e geram arquivos ZIP para download.",
		"CustomTkinter · PyQt5": "CustomTkinter · PyQt5",
		"Requests · PyYAML": "Requests · PyYAML",
		"Browse LunaEngine-Games": "Explorar LunaEngine-Games",
		"GITHUB PROJECT · PROCEDURAL GENERATION":
			"PROJETO GITHUB · GERAÇÃO PROCEDURAL",
		DungeonGenerator: "DungeonGenerator",
		"A configurable Python generator for seeded, multi-floor dungeon layouts, with both reusable generation code and a graphical app.":
			"Um gerador configurável em Python de mapas de masmorras com vários andares a partir de sementes, com código de geração reutilizável e um aplicativo gráfico.",
		"How the layout is built": "Como o mapa é construído",
		"Rooms are placed with Binary Space Partitioning (BSP), then a graph/BFS connection pass links the rooms and floors.":
			"As salas são posicionadas por particionamento binário do espaço (BSP), e uma etapa de conexão por grafo/BFS interliga as salas e os andares.",
		"What comes out": "O que é gerado",
		"Generate room grids, assign room roles such as spawn, stairs, boss, and ending areas, and export the results as JSON.":
			"Gere grades de salas, atribua funções como ponto de surgimento, escadas, chefe e áreas finais, e exporte os resultados em JSON.",
		"Python · NumPy": "Python · NumPy",
		"LunaEngine · Pygame app": "LunaEngine · app em Pygame",
		"Seeded multi-floor maps": "Mapas de vários andares com sementes",
		"Explore DungeonGenerator": "Explorar DungeonGenerator",
		"GITHUB PROJECT · INTERACTIVE WEB UI":
			"PROJETO GITHUB · INTERFACE WEB INTERATIVA",
		"A playful “Rizz System” character dashboard—and the project you pointed to as a reference for the Solo Leveling skin.":
			"Um painel de personagem divertido chamado “Rizz System” — e o projeto que você indicou como referência para o visual de Solo Leveling.",
		"Player-status layout": "Layout de status do jogador",
		"A character profile and level sit alongside stats, skill descriptions, and an inventory panel.":
			"O perfil e o nível do personagem aparecem junto aos atributos, às descrições de habilidades e a um painel de inventário.",
		"Personal visual touches": "Toques visuais personalizados",
		"The page adds a live clock, canvas-based effects, glowing cards, and custom styling with plain HTML, CSS, and JavaScript.":
			"A página inclui um relógio em tempo real, efeitos em canvas, cards brilhantes e estilização personalizada usando apenas HTML, CSS e JavaScript.",
		"Canvas effects": "Efeitos em canvas",
		"Character HUD": "HUD do personagem",
		"See RizzLeveling on GitHub": "Ver RizzLeveling no GitHub",
		"My goals": "Meus objetivos",
		"Finish my studies": "Concluir meus estudos",
		"Get into a good college (Computer Science / Data Science)":
			"Entrar em uma boa faculdade (Ciência da Computação / Ciência de Dados)",
		"Create a cool 2D Python game": "Criar um jogo 2D legal em Python",
		"Master Python optimization": "Dominar a otimização em Python",
		"…and much more": "…e muito mais",
		"GitHub Projects": "Projetos no GitHub",
		"Repos per page:": "Repositórios por página:",
		Prev: "Anterior",
		Next: "Próxima",
		"Loading projects…": "Carregando projetos…",
		Contacts: "Contatos",
		Discord: "Discord",
		"User: mrjuaum": "Usuário: mrjuaum",
		"Discord server": "Servidor do Discord",
		link: "link",
		Steam: "Steam",
		juaumpe: "juaumpe",
		MrJuaumBR: "MrJuaumBR",
		YouTube: "YouTube",
		"@MrJuaumBR": "@MrJuaumBR",
		profile: "perfil",
		group: "grupo",
		MyAnimeList: "MyAnimeList",
		JuaumPdro: "JuaumPdro",
		SteamDB: "SteamDB",
		Calculator: "Calculadora",
		CSRep: "CSRep",
		Profile: "Perfil",
		PC: "PC",
		Consoles: "Consoles",
		"MY WORKSPACE": "MEU ESPAÇO DE TRABALHO",
		"Setup evolution": "Evolução do setup",
		"From my 2023 setup to the desk I use today.":
			"Do meu setup de 2023 à mesa que uso hoje.",
		"THE BEGINNING": "O COMEÇO",
		"THE UPGRADE": "A MELHORIA",
		"CURRENT DESK": "MESA ATUAL",
		CPU: "CPU",
		"Ryzen 5 5500": "Ryzen 5 5500",
		Motherboard: "Placa-mãe",
		"Asus Prime A520M-E": "Asus Prime A520M-E",
		GPU: "GPU",
		"GeForce RTX 4060 MSI": "GeForce RTX 4060 MSI",
		RAM: "RAM",
		"2x16GB DDR4 3200MHz": "2x16GB DDR4 3200MHz",
		PSU: "Fonte",
		"650W Aigo (80+ Bronze)": "650W Aigo (80+ Bronze)",
		"Storage 1": "Armazenamento 1",
		"512GB NVMe": "512GB NVMe",
		"Storage 2": "Armazenamento 2",
		"1TB SSD": "1TB SSD",
		OS: "Sistema operacional",
		"Windows 11": "Windows 11",
		Keyboard: "Teclado",
		"Machenike K500 B94 100%": "Machenike K500 B94 100%",
		Mouse: "Mouse",
		"Fire Phoenix Bk-R3X": "Fire Phoenix Bk-R3X",
		Monitor: "Monitor",
		'Kolke 27" 120Hz Curved & mnBox 24" 75Hz':
			'Kolke 27" 120Hz curvo e mnBox 24" 75Hz',
		"3D Printer": "Impressora 3D",
		"Anycubic Kobra X (with Ace2 Pro)": "Anycubic Kobra X (com Ace2 Pro)",
		"Nintendo Switch": "Nintendo Switch",
		"v1 (HAC-001)": "v1 (HAC-001)",
		"Xbox 360": "Xbox 360",
		"Super Slim (250GB)": "Super Slim (250GB)",
		"Meta Quest 3S": "Meta Quest 3S",
		"128GB": "128GB",
		"Old (Original)": "Antigo (Original)",
		Drone: "Drone",
		"DJI Mini 2": "DJI Mini 2",
		"See offers": "Ver ofertas",
		"MrJuaumBR · 2026": "MrJuaumBR · 2026",
		"Show more": "Mostrar mais",
		"Hide more": "Ocultar mais",
		More: "Mais",
		"My database system has been reworked. Choose version:":
			"Meu sistema de banco de dados foi reformulado. Escolha a versão:",
		"Old version": "Versão antiga",
		"New version": "Versão nova",
		"An open-world action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification.":
			"Uma história de ação e aventura em mundo aberto ambientada em Night City, uma megalópole obcecada por poder, glamour e modificações corporais.",
		"Dynamic seasons change everything at the world's greatest automotive festival. Race, stunt, and explore in beautiful open-world Britain.":
			"Estações dinâmicas mudam tudo no maior festival automotivo do mundo. Dispute corridas, faça manobras e explore as belas paisagens da Grã-Bretanha em um mundo aberto.",
		Racing: "Corrida",
		"The ultimate open-world racing experience with stunning graphics, dynamic weather, and a massive car list across an expansive map.":
			"A experiência definitiva de corrida em mundo aberto, com gráficos incríveis, clima dinâmico e uma enorme variedade de carros em um mapa vasto.",
		"Dig, fight, explore, build! Nothing is impossible in this action-packed sandbox adventure game with over a thousand items to discover.":
			"Escave, lute, explore e construa! Nada é impossível nesta aventura de criação livre repleta de ação, com mais de mil itens para descobrir.",
		Sandbox: "Criação livre",
		"Cooperative action-RPG with sandbox building. Travel between worlds, craft weapons, and defeat monstrous bosses.":
			"Um RPG de ação cooperativo com construção livre. Viaje entre mundos, fabrique armas e derrote chefes monstruosos.",
		"The iconic sandbox game where you can build anything, explore infinite worlds, and survive against creatures of the night.":
			"O icônico jogo de criação livre em que você pode construir qualquer coisa, explorar mundos infinitos e sobreviver às criaturas da noite.",
		"An arcade-style kart racer with stunt arenas, power-ups, and chaotic local multiplayer action.":
			"Um jogo de corrida de kart no estilo arcade, com arenas de manobras, itens especiais e partidas multijogador locais cheias de caos.",
		"Arcade Racing": "Corrida arcade",
		"The legendary fighting franchise returns with a brutal roster, X-ray moves, and a story that rewrites history.":
			"A lendária franquia de luta está de volta com um elenco brutal, golpes com visão de raio X e uma história que reescreve o passado.",
		Fighting: "Luta",
		"The next generation of Mortal Kombat introduces new characters, brutal fatalities, and a cinematic story mode.":
			"A nova geração de Mortal Kombat apresenta novos personagens, finalizações brutais e um modo história cinematográfico.",
		"A vast open-world game where you build your criminal empire, customize everything, and cause chaos in Stilwater.":
			"Um vasto jogo de mundo aberto em que você constrói seu império criminoso, personaliza tudo e espalha o caos por Stilwater.",
		"Open World": "Mundo aberto",
		"The Dark Knight returns in a brand new LEGO adventure! Fight crime, solve puzzles, and explore Gotham City with the Caped Crusader.":
			"O Cavaleiro das Trevas está de volta em uma nova aventura LEGO! Combata o crime, resolva quebra-cabeças e explore Gotham City com o Cruzado Encapuzado.",
		"Action Adventure": "Ação e aventura",
		"Join Bilbo Baggins, Gandalf, and the dwarves on an epic adventure through Middle-earth in this LEGO adaptation of the classic tale.":
			"Junte-se a Bilbo Baggins, Gandalf e aos anões em uma aventura épica por Middle-earth nesta adaptação LEGO do conto clássico.",
		"The Marvel universe comes to life in LEGO! Play as your favourite heroes and villains, save the world, and unlock hilarious characters.":
			"O universo Marvel ganha vida em LEGO! Jogue com seus heróis e vilões favoritos, salve o mundo e desbloqueie personagens hilários.",
		"A creative survival sandbox game where you build amazing machines, vehicles, and structures with a vast array of interactive parts. Survive against farmbots in a handcrafted world.":
			"Um jogo de sobrevivência e criação livre em que você constrói máquinas, veículos e estruturas incríveis com uma enorme variedade de peças interativas. Sobreviva aos robôs agrícolas em um mundo criado à mão.",
		"The Dynamic Duo returns to save Gotham City from the Joker and Lex Luthor. Play as Batman, Robin, Superman, Wonder Woman, and more in an open-world LEGO adventure.":
			"A Dupla Dinâmica está de volta para salvar Gotham City de Joker e Lex Luthor. Jogue com Batman, Robin, Superman, Wonder Woman e muitos outros em uma aventura LEGO de mundo aberto.",
		"An epic space exploration game set in an infinite procedurally generated universe. Discover new worlds, alien creatures, and uncover the mysteries of the cosmos.":
			"Um jogo épico de exploração espacial ambientado em um universo infinito gerado proceduralmente. Descubra novos mundos e criaturas alienígenas e desvende os mistérios do cosmos.",
		Survival: "Sobrevivência",
		"A colony simulation game where you manage a team of duplicants as they dig, build, and survive in a hostile asteroid. Manage oxygen, temperature, food, and more.":
			"Um jogo de simulação de colônia em que você gerencia uma equipe de duplicantes enquanto eles escavam, constroem e sobrevivem em um asteroide hostil. Administre o oxigênio, a temperatura, a comida e muito mais.",
		Simulation: "Simulação",
		"An open-world survival horror game combining first-person shooter, tower defense, and role-playing elements. Set in a post-apocalyptic world overrun by zombies.":
			"Um jogo de terror e sobrevivência em mundo aberto que combina tiro em primeira pessoa, defesa de torres e elementos de RPG. Ambientado em um mundo pós-apocalíptico tomado por zumbis.",
		"Survival Horror": "Terror e sobrevivência",
		"Explore, discover, and create in an infinite, procedurally generated LEGO universe. Build anything you can imagine with a vast array of bricks and tools.":
			"Explore, descubra e crie em um universo LEGO infinito gerado proceduralmente. Construa tudo o que imaginar com uma enorme variedade de peças e ferramentas.",
		"A realistic VR drumming experience that lets you play drums with intuitive controls, custom kits, and support for electronic drum pedals.":
			"Uma experiência realista de bateria em realidade virtual, com controles intuitivos, kits personalizados e suporte a pedais de bateria eletrônica.",
		Music: "Música",
		"An open-ended, isometric survival RPG set in a zombie-infested world. Scavenge for supplies, build fortifications, and try to survive as long as possible.":
			"Um RPG de sobrevivência isométrico com liberdade de ação, ambientado em um mundo infestado de zumbis. Vasculhe o ambiente em busca de suprimentos, construa fortificações e tente sobreviver pelo maior tempo possível.",
		"A classic Pokémon RPG set in the Hoenn region, remade with enhanced graphics, new Mega Evolutions, and a deep underwater exploration system.":
			"Um RPG clássico de Pokémon ambientado na região de Hoenn, recriado com gráficos aprimorados, novas Mega Evoluções e um sistema aprofundado de exploração subaquática.",
		"A colony simulation and survival game where you build settlements, manage resources, and defend against monsters in a procedurally generated world.":
			"Um jogo de simulação de colônia e sobrevivência em que você constrói assentamentos, gerencia recursos e se defende de monstros em um mundo gerado proceduralmente.",
		"A mind-bending puzzle-platformer where you rotate the world in 2D to reveal new perspectives and uncover secrets in a charming voxel universe.":
			"Um jogo de plataforma e quebra-cabeças que desafia sua percepção: gire o mundo em 2D para revelar novas perspectivas e descobrir segredos em um encantador universo de voxels.",
		Puzzle: "Quebra-cabeças",
		"Swing through a snowy New York City as Miles Morales, mastering new powers and facing a war between Roxxon and a high-tech criminal army.":
			"Balance entre os prédios de uma New York City coberta de neve como Miles Morales, dominando novos poderes e enfrentando uma guerra entre a Roxxon e um exército criminoso de alta tecnologia.",
		"A physics-driven VR action game that lets you experiment, fight, and explore in a surreal world. Use your body, objects, and weapons in creative ways.":
			"Um jogo de ação em realidade virtual baseado em física, no qual você pode experimentar, lutar e explorar um mundo surreal. Use seu corpo, objetos e armas de maneiras criativas.",
		Action: "Ação",
		"A silly physics-based party brawler where you control gelatinous characters and fight in absurd city environments. Great for local multiplayer!":
			"Um divertido jogo de pancadaria em grupo baseado em física, no qual você controla personagens gelatinosos e luta em cenários urbanos absurdos. Ótimo para jogar com amigos no multijogador local!",
		Game: "Jogo",
		"No description available.": "Nenhuma descrição disponível.",
		"No public repositories found.":
			"Nenhum repositório público encontrado.",
		"No description": "Sem descrição",
		"Failed to load projects. Please try again later.":
			"Não foi possível carregar os projetos. Tente novamente mais tarde.",
		"No games added yet.": "Nenhum jogo adicionado ainda.",
		"No artists added yet.": "Nenhum artista adicionado ainda.",
		"Play Now": "Jogar agora",
		"Toggle details for": "Mostrar ou ocultar detalhes de",
		followers: "seguidores",
		following: "seguindo",
		repos: "repositórios",
		TBD: "A definir",
		"GITHUB PROJECT · GAME REPOSITORY":
			"PROJETO GITHUB · REPOSITÓRIO DE JOGOS",
		"A game collection for LunaEngine and compatible projects. The current catalog lists 15 games with metadata and distributable ZIP builds; this repository is a catalog and build source, not a desktop launcher.":
			"Uma coleção de jogos para LunaEngine e projetos compatíveis. O catálogo atual lista 15 jogos com metadados e pacotes ZIP distribuíveis; este repositório reúne o catálogo e os builds, não é um launcher para desktop.",
		"Catalog and builds": "Catálogo e builds",
		"The root data.json describes each game's version, tags, requirements, and build package. Ready-to-download ZIPs are stored in games-build/.":
			"O arquivo data.json na raiz descreve a versão, as tags, os requisitos e o pacote de cada jogo. Os ZIPs prontos para download ficam em games-build/.",
		"Community submissions": "Contribuições da comunidade",
		"Games are reviewed through Discord before being added to ext.json. Submissions include an info.yaml game manifest and any required dependencies.":
			"Os jogos são avaliados pela comunidade no Discord antes de serem adicionados ao ext.json. Cada envio inclui um manifesto info.yaml e as dependências necessárias.",
		"15 games · current catalog": "15 jogos · catálogo atual",
		"JSON metadata · ZIP builds": "Metadados JSON · builds ZIP",
		"Python data tooling": "Ferramentas de dados em Python",
		"A community-maintained collection of games for LunaEngine. It currently lists 15 games with metadata and distributable ZIP builds; entries may also use other frameworks.":
			"Uma coleção comunitária de jogos para LunaEngine. Atualmente, ela lista 15 jogos com metadados e builds ZIP distribuíveis; também há jogos feitos com outros frameworks.",
		"Toggle navigation": "Alternar navegação",
	};
	const legacyRead = (k, fallback) => {
		try { return localStorage.getItem(k) ?? fallback; } catch { return fallback; }
	};
	const read = (k, fallback) => {
		const value = legacyRead(STORAGE_PREFIX + k, null);
		return value !== null ? value : IS_MAIN_SITE ? legacyRead(k, fallback) : fallback;
	};
	const write = (k, value) => {
		try {
			localStorage.setItem(STORAGE_PREFIX + k, value);
			// Keep legacy main-site consumers working while new state remains namespaced.
			if (IS_MAIN_SITE) localStorage.setItem(k, value);
		} catch {}
	};
	const allowedLang = ["en", "pt-BR"];
	let language = allowedLang.includes(read("ug-language", "en"))
		? read("ug-language", "en")
		: "en";
	const tr = () => (language === "pt-BR" ? PT : EN);
	const $ = (s, r = document) => r.querySelector(s),
		$$ = (s, r = document) => [...r.querySelectorAll(s)];
	const make = (tag, attrs = {}, text = "") => {
		const e = document.createElement(tag);
		for (const [k, v] of Object.entries(attrs)) {
			if (k === "class") e.className = v;
			else if (k === "hidden") e.hidden = v;
			else e.setAttribute(k, v);
		}
		if (text) e.textContent = text;
		return e;
	};
	const enhancedSliders = new WeakSet();
	function enhanceSliders(root = document) {
		const inputs = [];
		if (root.matches?.('input[type="range"]')) inputs.push(root);
		inputs.push(...(root.querySelectorAll?.('input[type="range"]') || []));
		for (const input of inputs) {
			if (enhancedSliders.has(input)) continue;
			enhancedSliders.add(input);
			const updateTrack = () => {
				const min = Number(input.min || 0), max = Number(input.max || 100), value = Number(input.value || min);
				const percent = max > min ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) : 0;
				input.style.setProperty("--ug-slider-progress", `${percent}%`);
			};
			input.addEventListener("input", updateTrack);
			input.addEventListener("change", () => {
				const magneticStep = Number(input.dataset.magneticStep);
				if (Number.isFinite(magneticStep) && magneticStep > 0) {
					const min = Number(input.min || 0), max = Number(input.max || 100), nativeStep = Number(input.step || 1);
					const candidate = min + Math.round((Number(input.value) - min) / magneticStep) * magneticStep;
					const snapped = min + Math.round((candidate - min) / nativeStep) * nativeStep;
					const decimals = Math.max(0, (String(magneticStep).split(".")[1] || "").length, (String(nativeStep).split(".")[1] || "").length);
					input.value = String(Number(Math.min(max, Math.max(min, snapped)).toFixed(decimals)));
					input.dispatchEvent(new Event("input", { bubbles: true }));
				}
				updateTrack();
			});
			updateTrack();
		}
		return inputs.length;
	}
	const getSkin = () =>
		SKINS.find((skin) => document.body.classList.contains("skin-" + skin)) ||
		(SKINS.includes(read("siteSkin", "")) ? read("siteSkin", "") : (siteConfig.defaultSkin && SKINS.includes(siteConfig.defaultSkin) ? siteConfig.defaultSkin : SKINS[0]));
	const getMode = () => document.body.classList.contains("theme-light") ? "light" : "dark";
	const getPalette = () => {
		const keys = typeof getPaletteKeys === "function" ? getPaletteKeys(getSkin()) : ["a", "b", "c", "d"];
		return keys.find((key) => document.body.classList.contains("palette-" + key)) ||
			(siteConfig.defaultPalette || "a");
	};
	let speed = Number(read("ug-motion", "100"));
	if (!Number.isFinite(speed)) speed = 100;
	if (speed > 0 && speed <= 1.7) speed = Math.round(speed * 100);
	speed = Math.min(170, Math.max(30, speed));
	document.documentElement.style.setProperty(
		"--ug-motion-scale",
		String(2 - speed / 100),
	);
	const localeStrings = { ...PT_STRINGS, ...EXTRA_PT };
	function translatePage(root = document) {
		if (language !== "pt-BR") return;
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
		const nodes = [];
		while (walker.nextNode()) nodes.push(walker.currentNode);
		for (const node of nodes) {
			const raw = node.nodeValue;
			if (!raw || !raw.trim()) continue;
			const key = raw.trim().replace(/\s+/g, " ");
			const value = localeStrings[key];
			if (value && value !== key) {
				const lead = raw.match(/^\s*/)?.[0] || "",
					tail = raw.match(/\s*$/)?.[0] || "";
				node.nodeValue = lead + value + tail;
			}
		}
		const attrs = ["aria-label", "title", "alt", "placeholder"];
		const elements =
			root.nodeType === 1
				? [root, ...(root.querySelectorAll?.("*") || [])]
				: [...(root.querySelectorAll?.("*") || [])];
		for (const el of elements) {
			for (const attr of attrs) {
				const val = el.getAttribute(attr);
				if (!val) continue;
				if (
					attr === "aria-label" &&
					val.startsWith("Toggle details for ")
				) {
					el.setAttribute(
						attr,
						"Mostrar detalhes de " +
							val.slice("Toggle details for ".length),
					);
					continue;
				}
				if (localeStrings[val])
					el.setAttribute(attr, localeStrings[val]);
			}
		}
	}
	document.documentElement.lang = language;
	// Appearance window: focused, movable, minimizable/maximizable, safe on phones and compatible with the shop controls.
	const trigger = make("button", {
		class: "ug-appearance-trigger",
		type: "button",
		"aria-label": tr().title,
		"aria-expanded": "false",
		"aria-controls": "ugAppearance",
	});
	trigger.append(
		make("i", { class: "fa-solid fa-palette", "aria-hidden": "true" }),
	);
	const win = make("section", {
		class: "ug-window ug-appearance-window",
		id: "ugAppearance",
		role: "dialog",
		"aria-label": tr().title,
		hidden: true,
	});
	const titlebar = make("header", { class: "ug-window-titlebar" }),
		title = make("strong", {}, tr().title),
		winButtons = make("div", { class: "ug-window-controls" });
	const minBtn = make(
			"button",
			{
				type: "button",
				"aria-label": tr().minimize,
				title: tr().minimize,
			},
			"−",
		),
		maxBtn = make(
			"button",
			{
				type: "button",
				"aria-label": tr().maximize,
				title: tr().maximize,
			},
			"□",
		),
		closeBtn = make(
			"button",
			{ type: "button", "aria-label": tr().close, title: tr().close },
			"×",
		);
	winButtons.append(minBtn, maxBtn, closeBtn);
	titlebar.append(title, winButtons);
	const body = make("div", { class: "ug-window-content" });
	win.append(titlebar, body);
	document.body.append(trigger, win);
	const formrow = (label, id) => {
		const row = make("div", { class: "ug-settings-row" });
		row.append(make("label", { for: id }, label));
		return row;
	};
	const skinSelect = make("select", {
		id: "ugSkin",
		"aria-label": tr().skin,
	});
	const skinNames = {
		default: "Default · Ecosystem",
		cyberpunk: "Night City · Cyberpunk",
		discord: "Discord · Community",
		"solo-leveling": "Solo Leveling · Shadow Monarch",
		"xbox-360": "Xbox 360 Dashboard",
		"windows-xp": "Windows XP · Classic Luna",
		"piece-ocean": "One Piece Ocean",
		"kaiju-war": "Kaiju War",
		...SKIN_LABELS,
		...(siteConfig.skinLabels || {}),
	};
	for (const s of SKINS)
		skinSelect.append(make("option", { value: s }, skinNames[s] || s.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase())));
	const modeGroup = make("div", {
			class: "ug-segmented",
			role: "group",
			"aria-label": tr().mode,
		}),
		darkBtn = make(
			"button",
			{ type: "button", "data-mode": "dark" },
			"☾ " + tr().dark,
		),
		lightBtn = make(
			"button",
			{ type: "button", "data-mode": "light" },
			"☼ " + tr().light,
		);
	modeGroup.append(darkBtn, lightBtn);
	const paletteBox = make("div", {
		class: "ug-palette-grid",
		role: "group",
		"aria-label": tr().palettes,
	});
	const languageSelect = make("select", {
		id: "ugLanguage",
		"aria-label": tr().language,
	});
	languageSelect.append(
		make("option", { value: "en" }, "English (US)"),
		make("option", { value: "pt-BR" }, "Português (Brasil)"),
	);
	const speedRow = formrow(tr().motion, "ugMotion"),
		speedInput = make("input", {
			id: "ugMotion",
			class: "ug-magnetic-slider",
			type: "range",
			min: "30",
			max: "170",
			step: "1",
			"data-magnetic-step": "10",
			"aria-valuemin": "30",
			"aria-valuemax": "170",
		}),
		speedValue = make(
			"output",
			{ for: "ugMotion", class: "ug-speed-value" },
			`${speed}%`,
		);
	speedInput.value = String(speed);
	enhanceSliders(speedInput);
	speedInput.style.setProperty("--ug-slider-progress", `${((speed - 30) / 140) * 100}%`);
	speedRow.append(speedInput, speedValue);
	const borderRow = make("label", { class: "ug-check-row" }),
		borderCheck = make("input", { type: "checkbox", id: "ugBorders" });
	borderRow.append(borderCheck, make("span", {}, tr().borders));
	const motionRow = make("label", { class: "ug-check-row" }),
		motionCheck = make("input", { type: "checkbox", id: "ugBackgroundMotion" });
	motionRow.append(motionCheck, make("span", {}, tr().effects));
	const customRow = formrow(tr().custom, "ugCustomAccent"),
		customColor = make("input", {
			type: "color",
			id: "ugCustomAccent",
			"aria-label": tr().custom,
		});
	customRow.append(customColor);
	body.append(
		formrow(tr().skin, "ugSkin"),
		skinSelect,
		formrow(tr().mode, "ugMode"),
		modeGroup,
		make("h3", { class: "ug-section-label" }, tr().palettes),
		paletteBox,
		formrow(tr().language, "ugLanguage"),
		languageSelect,
		speedRow,
		borderRow,
		motionRow,
		customRow,
	);
	function refreshWindowLabels() {
		const l = tr();
		title.textContent = l.title;
		win.setAttribute("aria-label", l.title);
		trigger.setAttribute("aria-label", l.title);
		darkBtn.textContent = "☾ " + l.dark;
		lightBtn.textContent = "☼ " + l.light;
		body.querySelector("label[for=ugSkin]").textContent = l.skin;
		body.querySelector("label[for=ugMode]").textContent = l.mode;
		body.querySelector("label[for=ugLanguage]").textContent = l.language;
		body.querySelector("label[for=ugMotion]").textContent = l.motion;
		const checkLabels = body.querySelectorAll("label.ug-check-row span");
		if (checkLabels[0]) checkLabels[0].textContent = l.borders;
		if (checkLabels[1]) checkLabels[1].textContent = l.effects;
		body.querySelector("label[for=ugCustomAccent]").textContent = l.custom;
		body.querySelector("h3").textContent = l.palettes;
		for (const [b, key] of [
			[closeBtn, "close"],
			[minBtn, "minimize"],
			[maxBtn, "maximize"],
		]) {
			b.title = l[key];
			b.setAttribute("aria-label", l[key]);
		}
	}
		const MAIN_SITE_PALETTES = {
		default: [
			{ key: "a", name: "Amethyst", swatch: "#8b5cf6" },
			{ key: "b", name: "Rose", swatch: "#ec4899" },
			{ key: "c", name: "Graphite", swatch: "#6b7280" },
			{ key: "d", name: "Lagoon", swatch: "#14b8a6" },
		],
		cyberpunk: [
			{ key: "a", name: "Neon Cyan", swatch: "#00f0ff" },
			{ key: "b", name: "Hotline Red", swatch: "#ff2d75" },
			{ key: "c", name: "Acid Chrome", swatch: "#c7ff3d" },
			{ key: "d", name: "Afterlife Violet", swatch: "#bd66ff" },
		],
		discord: [
			{ key: "a", name: "Blurple", swatch: "#5865f2" },
			{ key: "b", name: "Mint", swatch: "#3ba55d" },
			{ key: "c", name: "Coral", swatch: "#ed5e91" },
			{ key: "d", name: "Slate", swatch: "#747f8d" },
		],
		"solo-leveling": [
			{ key: "a", name: "Shadow Monarch", swatch: "#6678ff" },
			{ key: "b", name: "Ruler’s Light", swatch: "#59c8ff" },
			{ key: "c", name: "Blood-red Gate", swatch: "#e34d78" },
			{ key: "d", name: "Golden Rank", swatch: "#e3b34b" },
		],
		"xbox-360": [
			{ key: "a", name: "Xbox Live Green", swatch: "#8bc53f" },
			{ key: "b", name: "Blade Blue", swatch: "#3bb5d8" },
			{ key: "c", name: "Halo Gold", swatch: "#d8ae42" },
			{ key: "d", name: "Crimson Ring", swatch: "#cb4250" },
		],
		"windows-xp": [
			{ key: "a", name: "Luna Blue", swatch: "#316ac5" },
			{ key: "b", name: "Olive Green", swatch: "#6f7c36" },
			{ key: "c", name: "Silver", swatch: "#74899e" },
			{ key: "d", name: "Royale Blue", swatch: "#2459a6" },
		],
		"piece-ocean": [
			{ key: "a", name: "Monkeyd", swatch: "#d9292f" },
			{ key: "b", name: "Namorange", swatch: "#ff8a00" },
			{ key: "c", name: "Gomu (Purple)", swatch: "#7b3fe4" },
			{ key: "d", name: "FrankCoke", swatch: "#15a8bd" },
		],
		"kaiju-war": [
			{ key: "a", name: "Kafka Electric Blue", swatch: "#176dff" },
			{ key: "b", name: "Tesla Arc Cyan", swatch: "#00a9e8" },
			{ key: "c", name: "Kaiju Flare", swatch: "#d43b51" },
			{ key: "d", name: "Reactor Gold", swatch: "#d58b09" },
		],
		"comic-dither": [
			{ key: "a", name: "Ultramarine", swatch: "#2a4bd7" },
			{ key: "b", name: "Teal · Sunflower", swatch: "#00766e" },
			{ key: "c", name: "Noir · Red", swatch: "#f2493d" },
			{ key: "d", name: "Moss · Lilac", swatch: "#66734a" },
		],
		"neo-japan": [
			{ key: "a", name: "Sakura Neon", swatch: "#ff4fa0" },
			{ key: "b", name: "Shrine Cyan", swatch: "#22e6ff" },
			{ key: "c", name: "Torii Red", swatch: "#ff3b2f" },
			{ key: "d", name: "Gold Leaf", swatch: "#e8b74b" },
		],
	};
		themeAPI.paletteDefinitions = {
			...(IS_MAIN_SITE ? MAIN_SITE_PALETTES : {}),
		...(themeAPI.paletteDefinitions || {}),
		...(siteConfig.paletteDefinitions || {}),
	};
	function paletteListFor(definition, mode) {
		if (Array.isArray(definition)) return definition;
		if (!definition || typeof definition !== "object") return [];
		return definition[mode] || definition.dark || definition.light || [];
	}
	function getPalettes(skin, mode = getMode()) {
		const definition = themeAPI.paletteDefinitions?.[skin] || (skin === "default" ? themeAPI.paletteDefinitions?.default : []) || [];
		return paletteListFor(definition, mode);
	}
	function getPaletteKeys(skin) {
		const definition = themeAPI.paletteDefinitions?.[skin] || (skin === "default" ? themeAPI.paletteDefinitions?.default : []) || [];
		const all = [...paletteListFor(definition, "dark"), ...paletteListFor(definition, "light")];
		return [...new Set(all.map((item) => item?.key).filter((key) => typeof key === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key)))];
	}
	function normalizeTheme(input = {}) {
		const skin = SKINS.includes(input.skin) ? input.skin :
			(siteConfig.defaultSkin && SKINS.includes(siteConfig.defaultSkin) ? siteConfig.defaultSkin : SKINS[0]);
		const mode = ["dark", "light"].includes(input.mode) ? input.mode :
			(["dark", "light"].includes(siteConfig.defaultMode) ? siteConfig.defaultMode : "dark");
		const keys = getPaletteKeys(skin);
		const requestedDefault = (siteConfig.defaultPalettes && siteConfig.defaultPalettes[skin]) || siteConfig.defaultPalette;
		const fallbackPalette = keys.includes(requestedDefault) ? requestedDefault : (keys[0] || "a");
		const palette = typeof input.palette === "string" && keys.includes(input.palette) ? input.palette : fallbackPalette;
		return { skin, mode, palette };
	}
	function colorValue(value) {
		return typeof value === "string" && window.CSS?.supports?.("color", value) ? value : null;
	}
	function applyCustomAccent(value = read("ug-custom-accent", "")) {
		const safeColor = colorValue(value);
		if (!safeColor) return false;
		for (const property of ["--primary", "--primary-light", "--accent", "--color-primary", "--color-primary-strong", "--color-accent", "--color-focus"])
			document.body.style.setProperty(property, safeColor);
		return true;
	}
	function applyPalette(skin, mode, key) {
		const paletteClassNames = [...document.body.classList].filter((name) => /^palette-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name));
		document.body.classList.remove(...paletteClassNames, "theme-dark", "theme-light");
		document.body.classList.add("palette-" + key, "theme-" + mode);
		const definition = themeAPI.paletteDefinitions?.[skin] || (skin === "default" ? themeAPI.paletteDefinitions?.default : []) || [];
		const list = paletteListFor(definition, mode);
		const entry = list.find((item) => item?.key === key);
		const modeColors = entry?.[mode] && typeof entry[mode] === "object" ? entry[mode] : {};
		const colors = entry?.colors?.[mode] || modeColors;
		const fields = {
			primary: colors.primary || entry?.primary,
			strong: colors.strong || colors.primaryStrong || entry?.strong || entry?.primaryStrong,
			accent: colors.accent || entry?.accent,
			primaryText: colors.primaryText || entry?.primaryText,
			focus: colors.focus || entry?.focus,
		};
		const customDefinition = !IS_MAIN_SITE || !MAIN_SITE_SKINS.includes(skin);
		if (customDefinition && !fields.primary && entry?.swatch) fields.primary = entry.swatch;
		for (const property of ["--primary", "--primary-light", "--accent", "--color-primary", "--color-primary-strong", "--color-accent", "--color-primary-text", "--color-focus"]) document.body.style.removeProperty(property);
		const set = (property, value) => { const valid = colorValue(value); if (valid) document.body.style.setProperty(property, valid); };
		set("--primary", fields.primary);
		set("--color-primary", fields.primary);
		set("--primary-light", fields.strong || fields.primary);
		set("--color-primary-strong", fields.strong || fields.primary);
		set("--accent", fields.accent);
		set("--color-accent", fields.accent);
		set("--color-primary-text", fields.primaryText);
		set("--color-focus", fields.focus || fields.strong || fields.primary);
	}
	let persistedTheme = null;
	try { persistedTheme = JSON.parse(read("theme-state", "null")); } catch { persistedTheme = null; }
	const classSkin = SKINS.find((skin) => document.body.classList.contains("skin-" + skin));
	const initialTheme = normalizeTheme(persistedTheme || {
		skin: classSkin || read("siteSkin", siteConfig.defaultSkin || SKINS[0]),
		mode: document.body.classList.contains("theme-light") ? "light" : (document.body.classList.contains("theme-dark") ? "dark" : siteConfig.defaultMode),
		palette: getPalette(),
	});
	const themeBySkin = persistedTheme?.bySkin && typeof persistedTheme.bySkin === "object" ? persistedTheme.bySkin : {};
	function persistTheme(state) {
		themeBySkin[state.skin] = { mode: state.mode, palette: state.palette };
		write("theme-state", JSON.stringify({ version: 1, ...state, bySkin: themeBySkin }));
		write("siteSkin", state.skin);
		write("ug-palette", state.palette);
	}
	let comicDitherShader = null;
	function shaderHex(value, fallback) {
		const match = String(value || "").trim().match(/^#([0-9a-f]{6})$/i);
		if (!match) return fallback;
		return [0, 2, 4].map((offset) => parseInt(match[1].slice(offset, offset + 2), 16) / 255);
	}
	function initComicDitherShader() {
		if (comicDitherShader || !document.querySelector(".background")) return;
		const canvas = document.createElement("canvas");
		canvas.className = "comic-dither-shader";
		canvas.setAttribute("aria-hidden", "true");
		canvas.style.imageRendering = "pixelated";
		document.querySelector(".background").append(canvas);
		const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
		if (!gl) { canvas.remove(); return; }
		const vertexSource = "attribute vec2 p; void main(){gl_Position=vec4(p,0.0,1.0);}";
		const fragmentSource = `precision mediump float; uniform vec2 uResolution; uniform float uTime; uniform vec3 uPaper; uniform vec3 uInkA; uniform vec3 uInkB;
		float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
		void main(){ vec2 cell=floor(gl_FragCoord.xy/3.0); float frame=floor(uTime*12.0)/12.0; float wave=sin((cell.x+cell.y)*0.075+frame*2.2)*0.5+0.5; float dots=step(0.52,hash(cell+floor(frame*12.0))); float ink=step(0.58,fract(wave+dots*0.31)); vec3 c=mix(uPaper,uInkA,ink); c=mix(c,uInkB,step(0.87,hash(cell*0.73+frame))); gl_FragColor=vec4(c,0.68); }`;
		const compile=(type, source)=>{ const shader=gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null; };
		const vs=compile(gl.VERTEX_SHADER, vertexSource), fs=compile(gl.FRAGMENT_SHADER, fragmentSource);
		if (!vs || !fs) { canvas.remove(); return; }
		const program=gl.createProgram(); gl.attachShader(program,vs); gl.attachShader(program,fs); gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { canvas.remove(); return; }
		const buffer=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
		const position=gl.getAttribLocation(program,"p"), resolution=gl.getUniformLocation(program,"uResolution"), time=gl.getUniformLocation(program,"uTime"), paper=gl.getUniformLocation(program,"uPaper"), inkA=gl.getUniformLocation(program,"uInkA"), inkB=gl.getUniformLocation(program,"uInkB");
		comicDitherShader={canvas,gl,program,buffer,position,resolution,time,paper,inkA,inkB,started:false,frame:0};
		const resize=()=>{ const rect=canvas.getBoundingClientRect(); const dpr=Math.min(2,window.devicePixelRatio||1); canvas.width=Math.max(1,Math.floor(rect.width*dpr)); canvas.height=Math.max(1,Math.floor(rect.height*dpr)); gl.viewport(0,0,canvas.width,canvas.height); renderComicDither(); };
		window.addEventListener("resize",resize,{passive:true}); resize();
	}
	function renderComicDither() {
		const state=comicDitherShader; if (!state) return;
		const styles=getComputedStyle(document.body); const colors=[shaderHex(styles.getPropertyValue("--color-bg"),[0.9,0.9,0.85]),shaderHex(styles.getPropertyValue("--color-primary"),[0.16,0.29,0.84]),shaderHex(styles.getPropertyValue("--color-accent"),[1,0.31,0.63])];
		const {gl,program}=state; gl.useProgram(program); gl.bindBuffer(gl.ARRAY_BUFFER,state.buffer); gl.enableVertexAttribArray(state.position); gl.vertexAttribPointer(state.position,2,gl.FLOAT,false,0,0); gl.uniform2f(state.resolution,state.canvas.width,state.canvas.height); gl.uniform1f(state.time,state.frame); gl.uniform3fv(state.paper,colors[0]); gl.uniform3fv(state.inkA,colors[1]); gl.uniform3fv(state.inkB,colors[2]); gl.drawArrays(gl.TRIANGLES,0,6);
	}
	function syncComicDitherShader() {
		if (!document.body.classList.contains("skin-comic-dither")) { if (comicDitherShader) comicDitherShader.canvas.hidden=true; return; }
		initComicDitherShader(); if (!comicDitherShader) return;
		comicDitherShader.canvas.hidden=false; renderComicDither();
		const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches; const enabled=!document.body.classList.contains("ug-background-motion-off") && !reduce;
		if (enabled && !comicDitherShader.started) { comicDitherShader.started=true; const loop=(now)=>{ if (!comicDitherShader || !comicDitherShader.started) return; comicDitherShader.frame=now/1000; renderComicDither(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
		if (!enabled) comicDitherShader.started=false;
	}
	function applyThemeState(input, { persist = true } = {}) {
		const state = normalizeTheme(input);
		const skinClasses = [...document.body.classList].filter((name) => name.startsWith("skin-"));
		document.body.classList.remove(...skinClasses);
		document.body.classList.add("skin-" + state.skin);
		applyPalette(state.skin, state.mode, state.palette);
		applyCustomAccent();
		if (persist) persistTheme(state);
		syncComicDitherShader();
		document.dispatchEvent(new CustomEvent("themechange", { detail: { ...state } }));
		return state;
	}
	applyThemeState(initialTheme, { persist: true });
	function renderPalettes() {
		paletteBox.replaceChildren();
		const list = getPalettes(skinSelect.value);
		list.forEach((p) => {
			if (!p || typeof p.key !== "string") return;
			const b = make("button", {
				type: "button",
				class: "ug-palette-choice",
				"data-palette": p.key,
				"aria-label": p.name || p.key,
				"aria-pressed": String(p.key === getPalette()),
			});
			b.style.setProperty("--ug-swatch", colorValue(p.swatch) || "var(--color-primary)");
			const swatch = make("span", { class: "ug-swatch", "aria-hidden": "true" });
			const name = make("span", {}, p.name || p.key);
			b.append(swatch, name);
			b.onclick = () => {
				write("ug-custom-accent", "");
				customColor.value = colorValue(p.swatch) || "#7b2cbf";
				applyThemeState({ skin: skinSelect.value, mode: getMode(), palette: p.key });
				syncControls();
				renderPalettes();
			};
			paletteBox.append(b);
		});
		if (!paletteBox.childElementCount) paletteBox.append(make("p", {}, tr().noPalettes));
	}
	function syncControls() {
		skinSelect.value = getSkin();
		languageSelect.value = language;
		const darkActive = getMode() === "dark";
		darkBtn.classList.toggle("active", darkActive);
		lightBtn.classList.toggle("active", !darkActive);
		darkBtn.setAttribute("aria-pressed", String(darkActive));
		lightBtn.setAttribute("aria-pressed", String(!darkActive));
		$$(".ug-palette-choice", paletteBox).forEach((b) =>
			b.setAttribute(
				"aria-pressed",
				String(b.dataset.palette === getPalette()),
			),
		);
	}
	skinSelect.value = getSkin();
	languageSelect.value = language;
	borderCheck.checked = read("animatedBorder", "true") !== "false";
	document.body.classList.toggle("animated-border", borderCheck.checked);
	motionCheck.checked = read("backgroundMotion", "true") !== "false";
	document.body.classList.toggle("ug-background-motion-off", !motionCheck.checked);
	renderPalettes();
	syncControls();
	refreshWindowLabels();
	function clampWindowToViewport(target, left = target.getBoundingClientRect().left, top = target.getBoundingClientRect().top) {
		const viewportWidth = document.documentElement.clientWidth || innerWidth;
		const viewportHeight = document.documentElement.clientHeight || innerHeight;
		const maxLeft = Math.max(8, viewportWidth - target.offsetWidth - 8);
		const visibleTitle = Math.min(64, target.offsetHeight || 64);
		const maxTop = Math.max(8, viewportHeight - visibleTitle - 8);
		target.style.left = Math.min(maxLeft, Math.max(8, left)) + "px";
		target.style.top = Math.min(maxTop, Math.max(8, top)) + "px";
		target.style.right = "auto";
		target.style.bottom = "auto";
		target.style.transform = "none";
	}
	const clampOpenWindows = () => {
		for (const target of $$(".ug-window:not(.is-maximized)")) {
			if (target.style.left || target.style.top) clampWindowToViewport(target);
		}
	};
	window.addEventListener("resize", clampOpenWindows, { passive: true });
	document.addEventListener("themechange", () => requestAnimationFrame(clampOpenWindows));
	function toggleMaximize(target, button) {
		if (target.classList.contains("is-maximized")) {
			target.classList.remove("is-maximized");
			if (target.dataset.restoreStyle !== undefined) {
				target.setAttribute("style", target.dataset.restoreStyle);
				delete target.dataset.restoreStyle;
			}
			button.textContent = "□";
			button.title = tr().maximize;
			button.setAttribute("aria-label", tr().maximize);
		} else {
			target.dataset.restoreStyle = target.getAttribute("style") || "";
			target.classList.add("is-maximized");
			target.removeAttribute("style");
			button.textContent = "❐";
			button.title = tr().restore;
			button.setAttribute("aria-label", tr().restore);
		}
	}
	function open() {
		win.hidden = false;
		win.classList.remove("is-minimized");
		trigger.setAttribute("aria-expanded", "true");
		syncControls();
		renderPalettes();
		requestAnimationFrame(() => closeBtn.focus());
	}
	function close() {
		win.hidden = true;
		trigger.setAttribute("aria-expanded", "false");
		trigger.focus();
	}
	trigger.onclick = () => (win.hidden ? open() : close());
	closeBtn.onclick = close;
	minBtn.onclick = () => win.classList.toggle("is-minimized");
	maxBtn.onclick = () => toggleMaximize(win, maxBtn);
	let drag = null;
	titlebar.addEventListener("pointerdown", (e) => {
		if (
			e.target.closest("button") ||
			win.classList.contains("is-maximized")
		)
			return;
		const r = win.getBoundingClientRect();
		drag = { x: e.clientX, y: e.clientY, left: r.left, top: r.top };
		titlebar.setPointerCapture(e.pointerId);
	});
	titlebar.addEventListener("pointermove", (e) => {
		if (!drag) return;
		clampWindowToViewport(win, drag.left + e.clientX - drag.x, drag.top + e.clientY - drag.y);
	});
	titlebar.addEventListener("pointerup", () => (drag = null));
	titlebar.addEventListener("pointercancel", () => (drag = null));
	skinSelect.onchange = () => {
		write("ug-custom-accent", "");
		document.body.style.removeProperty("--primary");
		document.body.style.removeProperty("--primary-light");
		document.body.style.removeProperty("--accent");
		const nextSkin = SKINS.includes(skinSelect.value) ? skinSelect.value : SKINS[0];
		const remembered = themeBySkin[nextSkin] || {};
		const nextState = { skin: nextSkin, mode: remembered.mode || getMode(), palette: remembered.palette || siteConfig.defaultPalette || "a" };
		const old = $("#skinSelect");
		if (old && old !== skinSelect) { old.value = nextSkin; old.dispatchEvent(new Event("change", { bubbles: true })); }
		applyThemeState(nextState);
		syncControls();
		renderPalettes();
	};
	const setMode = (mode) => {
		applyThemeState({ skin: getSkin(), mode, palette: getPalette() });
		syncControls();
	};
	darkBtn.onclick = () => setMode("dark");
	lightBtn.onclick = () => setMode("light");
	languageSelect.onchange = () => {
		language = languageSelect.value;
		write("ug-language", language);
		location.reload();
	};
	speedInput.oninput = () => {
		speed = Number(speedInput.value);
		speedValue.value = `${speed}%`;
		speedValue.textContent = `${speed}%`;
		speedInput.style.setProperty("--ug-slider-progress", `${((speed - 30) / 140) * 100}%`);
		document.documentElement.style.setProperty(
			"--ug-motion-scale",
			String(2 - speed / 100),
		);
		write("ug-motion", String(speed));
	};
	borderCheck.onchange = () => {
		document.body.classList.toggle("animated-border", borderCheck.checked);
		write("animatedBorder", String(borderCheck.checked));
	};
	motionCheck.onchange = () => {
		document.body.classList.toggle("ug-background-motion-off", !motionCheck.checked);
		write("backgroundMotion", String(motionCheck.checked));
	};
	const savedCustomAccent = read("ug-custom-accent", "");
	customColor.value = colorValue(savedCustomAccent) || "#7b2cbf";
	customColor.oninput = () => {
		applyCustomAccent(customColor.value);
		write("ug-custom-accent", customColor.value);
	};
	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape" && !win.hidden) close();
	});
	// Keep the back-to-top control visible while respecting motion settings and reduced-motion preferences.
	const top =
		$("#scrollTop") ||
		make("button", {
			class: "ug-scroll-top",
			type: "button",
			"aria-label": tr().top,
		});
	if (!top.isConnected) {
		top.append(
			make("i", { class: "fa-solid fa-arrow-up", "aria-hidden": "true" }),
		);
		document.body.append(top);
	}
	top.classList.add("ug-scroll-top");
	top.setAttribute("aria-label", tr().top);
	const scrollTopThreshold = Number(top.dataset.threshold) || 300;
	let scrollVisibilityFrame = 0;
	const updateScrollTopVisibility = () =>
		top.classList.toggle("show", window.scrollY > scrollTopThreshold);
	updateScrollTopVisibility();
	window.addEventListener(
		"scroll",
		() => {
			if (scrollVisibilityFrame) return;
			scrollVisibilityFrame = requestAnimationFrame(() => {
				updateScrollTopVisibility();
				scrollVisibilityFrame = 0;
			});
		},
		{ passive: true },
	);
	let scrollAnim = 0;
	top.addEventListener(
		"click",
		(e) => {
			e.preventDefault();
			e.stopImmediatePropagation();
			const start = window.scrollY,
				rate = speed / 100,
				duration = 650 / rate;
			if (
				matchMedia("(prefers-reduced-motion: reduce)").matches ||
				start < 4
			) {
				window.scrollTo(0, 0);
				return;
			}
			const began = performance.now();
			cancelAnimationFrame(scrollAnim);
			const frame = (now) => {
				const p = Math.min((now - began) / duration, 1),
					ease = 1 - Math.pow(1 - p, 3);
				window.scrollTo(0, start * (1 - ease));
				if (p < 1) scrollAnim = requestAnimationFrame(frame);
			};
			scrollAnim = requestAnimationFrame(frame);
		},
		{ capture: true },
	);
	// Accessible, closeable status notifications with duration progress.
	const toastRegion = make("div", {
		class: "ug-toast-region",
		"aria-live": "polite",
		"aria-atomic": "false",
	});
	document.body.append(toastRegion);
	const UI = window.MrJuaumUI || {};
	UI.notify = (
		message,
		{ type = "info", duration = 4000, progress = true } = {},
	) => {
		const kind = ["success", "danger", "warn", "info"].includes(type)
				? type
				: "info",
			box = make("div", {
				class: "ug-toast",
				"data-kind": kind,
				role: "status",
			}),
			p = make("p", {}, String(message)),
			dismiss = make(
				"button",
				{
					class: "ug-toast-close",
					"aria-label": tr().close,
					type: "button",
				},
				"×",
			);
		box.append(p, dismiss);
		if (progress) {
			const bar = make("span", { class: "ug-toast-progress" });
			bar.style.setProperty("--ug-duration", `${duration}ms`);
			box.append(bar);
		}
		toastRegion.append(box);
		let timer = setTimeout(() => {
			box.classList.add("is-leaving");
			setTimeout(() => box.remove(), 180);
		}, duration);
		dismiss.onclick = () => {
			clearTimeout(timer);
			box.classList.add("is-leaving");
			setTimeout(() => box.remove(), 180);
		};
		return {
			close: () => {
				clearTimeout(timer);
				box.remove();
			},
		};
	};
	// Reusable draggable, minimized/maximized app window. Pass Node for rich content; strings are rendered as text.
	UI.openWindow = ({
		title = "Window",
		content = "",
		width = "min(720px, calc(100vw - 24px))",
		modal = false,
	} = {}) => {
		const w = make("section", {
				class: "ug-window ug-app-window",
				role: "dialog",
				"aria-modal": String(Boolean(modal)),
			}),
			bar = make("header", { class: "ug-window-titlebar" }),
			h = make("strong", {}, title),
			controls = make("div", { class: "ug-window-controls" }),
			mn = make(
				"button",
				{ type: "button", "aria-label": tr().minimize },
				"−",
			),
			mx = make(
				"button",
				{ type: "button", "aria-label": tr().maximize },
				"□",
			),
			cl = make(
				"button",
				{ type: "button", "aria-label": tr().close },
				"×",
			),
			c = make("div", { class: "ug-window-content" });
		if (content instanceof Node) c.append(content);
		else c.textContent = String(content);
		controls.append(mn, mx, cl);
		bar.append(h, controls);
		w.append(bar, c);
		w.style.width = width;
		const previousFocus = document.activeElement;
		w.tabIndex = -1;
		document.body.append(w);
		w.focus();
		const destroy = () => {
			w.remove();
			previousFocus?.focus?.();
		};
		w.addEventListener("keydown", (e) => {
			if (e.key === "Escape") destroy();
		});
		let d = null;
		bar.onpointerdown = (e) => {
			if (
				e.target.closest("button") ||
				w.classList.contains("is-maximized")
			)
				return;
			const r = w.getBoundingClientRect();
			d = { x: e.clientX, y: e.clientY, left: r.left, top: r.top };
			bar.setPointerCapture(e.pointerId);
		};
		bar.onpointermove = (e) => {
			if (!d) return;
			clampWindowToViewport(w, d.left + e.clientX - d.x, d.top + e.clientY - d.y);
		};
		bar.onpointerup = bar.onpointercancel = () => (d = null);
		mn.onclick = () => w.classList.toggle("is-minimized");
		mx.onclick = () => toggleMaximize(w, mx);
		cl.onclick = destroy;
		return { element: w, close: destroy };
	};
	const syncHeaderLayout = () =>
		document.body.classList.toggle(
			"ug-vertical-header",
			document.body.classList.contains("skin-discord"),
		);
	syncHeaderLayout();
	new MutationObserver(syncHeaderLayout).observe(document.body, {
		attributes: true,
		attributeFilter: ["class"],
	});
	window.MrJuaumUI = UI;
	themeAPI.translatePage = translatePage;
	themeAPI.getState = () => ({ skin: getSkin(), mode: getMode(), palette: getPalette() });
	themeAPI.applyState = (state) => applyThemeState(state);
	themeAPI.enhanceSliders = enhanceSliders;
	themeAPI.setEffectsEnabled = (enabled) => {
		document.body.classList.toggle("ug-background-motion-off", !enabled);
		write("backgroundMotion", String(Boolean(enabled)));
		motionCheck.checked = Boolean(enabled);
	};
	window.MrJuaumTheme.setLocale = (l) => {
		if (!allowedLang.includes(l)) return;
		write("ug-language", l);
		location.reload();
	};
	if (language === "pt-BR") {
		translatePage();
		const observer = new MutationObserver((records) => {
			for (const r of records)
				for (const n of r.addedNodes) {
					if (n.nodeType === 1) translatePage(n);
					else if (n.nodeType === 3) {
						const raw = n.nodeValue,
							key = raw.trim().replace(/\s+/g, " ");
						if (localeStrings[key])
							n.nodeValue = raw.replace(key, localeStrings[key]);
					}
				}
		});
		observer.observe(document.body, { childList: true, subtree: true });
	}
})();
