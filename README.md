# ZONA MORTA 3D — FPS de Sobrevivência Zumbi (Local)

Um jogo de tiro em **primeira pessoa 3D (WebGL / Three.js)** 100% local e offline, sem precisar de servidor ou instalação. Basta abrir o `index.html` no navegador!

## Como Jogar
Abra o arquivo `index.html` diretamente no navegador (Chrome, Edge ou Firefox) e clique em **Iniciar Sobrevivência 3D** para travar a mira (Pointer Lock FPS).

## Controles
- **W A S D** (ou Setas): Mover
- **Shift**: Correr • **C / Ctrl Esq.**: Slide / Deslizar
- **Espaço**: Pular / Bhop (mantenha inércia no ar e faça *air-strafe* estilo Krunker.io para acumular velocidade)
- **Mouse**: Olhar 360° e Mirar
- **Clique Esquerdo**: Atirar
- **Clique Direito** ou **V**: Mirar (ADS com alinhamento nas miras 3D e luneta óptica no Rifle / Barrett .50)
- **R**: Recarregar
- **1 – 6** (ou Scroll do Mouse): Trocar de arma 3D (inclui a sniper pesada **Barrett .50**)
- **G**: Lançar Granada 3D
- **T**: Posicionar Torreta Automática 3D
- **F**: Ligar / Desligar Lanterna Tática
- **B**: Abrir / Fechar Loja de Armas e Melhorias
- **ESC / P**: Pausar
- **M**: Silenciar / Ativar Áudio

## Recursos 3D
- **6 Modelos de Armas 3D** em primeira pessoa (com mãos táticas, recuo, animação de recarga, mira ADS alinhada, luneta óptica e clarão de disparo): Pistola 9mm, Escopeta 12, Submetralhadora, Rifle Tático, Lança-Granadas e **Barrett .50** (sniper pesada perfurante).
- **Sistema de Desmembramento & Headshots**: Tiros e explosões arrancam braços (reduz dano), pernas (deixa manco ou rastejando) e cabeças (**2x de dano crítico**, decapitação e bônus de sucata).
- **6 Tipos de Zumbis 3D Articulados**: Andarilho, Corredor, Brutamontes, Cuspideira (ácido 3D), Explosivo e **Chefe Titã Alfa** a cada 5 ondas.
- **Modo História (Livro) & Sobrevivência Infinita**: Escolha no menu entre a campanha narrativa em **4 Capítulos** contada em um **Livro / Diário aberto** (progredindo pelos 3 mapas até a Arena do Titã + Epílogo) ou o modo **Sobrevivência Infinita**.
- **3 Mapas Rotativos**: Alterne entre **Ruas da Quarentena**, **Pátio Industrial** e **Base Militar Abandonada** conforme avança na história ou vence chefões no modo infinito.
- **Portal & Arena do Chefão**: A cada 5 ondas um portal dimensional se abre na cidade levando a uma arena própria contra o **Titã Alfa**, que possui 2 fases, investida brutal, onda sísmica (pule para desviar!), rajada de orbes sombrios, invocação de lacaios e alta recompensa em sucata/pontos ao ser eliminado.
- **Cenários Escaláveis & Minimapa 2D**: Pule (`Espaço`) para subir em cima de carros, caixas, barreiras e contêineres (via caixas laterais), e acompanhe obstáculos, zumbis, itens e portais no minimapa tático rotativo.
- **Iluminação 3D e Névoa Noturna**: Lanterna dinâmica no jogador, postes iluminados, lua de sangue, sombras em tempo real e radar tático rotativo.
- **100% Offline**: Biblioteca `three.min.js` inclusa localmente + áudio procedural em Web Audio API + recordes salvos no navegador (`localStorage`).
