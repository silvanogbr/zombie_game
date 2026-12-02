# ZONA MORTA 3D — FPS de Sobrevivência Zumbi (Local)

Um jogo de tiro em **primeira pessoa 3D (WebGL / Three.js)** 100% local e offline, sem precisar de servidor ou instalação. Basta abrir o `index.html` no navegador!

## Como Jogar
Abra o arquivo `index.html` diretamente no navegador (Chrome, Edge ou Firefox) e clique em **Iniciar Sobrevivência 3D** para travar a mira (Pointer Lock FPS).

## Controles
- **W A S D** (ou Setas): Mover
- **Shift**: Correr (consome Stamina)
- **Espaço**: Pular
- **Mouse**: Olhar 360° e Mirar
- **Clique Esquerdo**: Atirar
- **Clique Direito**: Mirar com Zoom (ADS — mais precisão)
- **R**: Recarregar
- **1 – 5** (ou Scroll do Mouse): Trocar de arma 3D
- **G**: Lançar Granada 3D
- **T**: Posicionar Torreta Automática 3D
- **F**: Ligar / Desligar Lanterna Tática
- **B**: Abrir / Fechar Loja de Armas e Melhorias
- **ESC / P**: Pausar
- **M**: Silenciar / Ativar Áudio

## Recursos 3D
- **5 Modelos de Armas 3D** em primeira pessoa (com recuo, animação de recarga, zoom ADS e clarão de disparo): Pistola 9mm, Escopeta 12, Submetralhadora, Rifle Tático (perfurante) e Lança-Granadas explosivo.
- **Sistema de Headshots**: Acertar a cabeça dos zumbis causa **2x de dano crítico**, bônus de pontos e sucata, com som e hitmarker vermelho.
- **6 Tipos de Zumbis 3D Articulados**: Andarilho, Corredor, Brutamontes, Cuspideira (ácido 3D), Explosivo e **Chefe Titã Alfa** a cada 5 ondas.
- **Iluminação 3D e Névoa Noturna**: Lanterna dinâmica no jogador, postes iluminados, lua de sangue, sombras em tempo real e radar tático rotativo.
- **100% Offline**: Biblioteca `three.min.js` inclusa localmente + áudio procedural em Web Audio API + recordes salvos no navegador (`localStorage`).
