# ZONA MORTA 3D — FPS de Sobrevivência Zumbi (Solo & Multiplayer)

Um jogo de tiro em **primeira pessoa 3D (WebGL / Three.js)** com suporte completo a **Singleplayer Offline** e **Multiplayer Online / LAN (Co-op, PvP e PvPvE)**!

## Como Jogar

### 1. Modo Singleplayer (100% Offline)
Abra o arquivo `index.html` diretamente no navegador (Chrome, Edge ou Firefox) e clique em **Iniciar Sobrevivência 3D** ou **Abrir Diário da História**.

### 2. Modo Multiplayer (LAN / Wi-Fi / Online)
O servidor multiplayer usa **Node.js puro (zero dependências / sem `npm install`)**:
1. Dê um duplo clique em **`start-server.bat`** (Windows) **ou** execute no terminal:
   ```bash
   node server.js
   ```
2. Abra o endereço exibido no console (ex.: `http://localhost:3000` neste PC ou `http://SEU-IP-LOCAL:3000` em outros dispositivos na mesma rede Wi-Fi).
3. Clique em **🌐 MULTIPLAYER ONLINE / LAN**, escolha seu apelido, **crie uma sala** ou **entre por código / lista de salas públicas**.

> **Hospedagem Online:** Você pode publicar o projeto diretamente em plataformas como Render, Railway ou Fly.io usando o comando `npm start` (`node server.js`), pois o servidor respeita automaticamente `process.env.PORT` e faz upgrade para `wss://` em HTTPS.

## Todos os Modos Multiplayer Disponíveis (até 8 jogadores por sala)
- **📖 História Co-op**: Jogue a campanha completa em 4 capítulos + Diário/Livro + Checkpoints + Chefes + Epílogo com seus amigos.
- **♾️ Infinito Co-op**: Ondas infinitas escaladas pelo número de jogadores, loja individual `[B]`, Portal do Titã Alfa e rotação de mapas.
- **🧪 Teste Co-op ($∞)**: Sandbox cooperativo com sucata infinita para testar todas as armas e chefões juntos.
- **⚔️ PvP Arena (Todos contra Todos / FFA)**: Arsenal completo liberado, headshots 2x, respawn rápido em pontos seguros, pickups periódicos e meta de abates (10 / 15 / 25 / 40).
- **🛡️ PvP Equipes (Time Azul vs Time Vermelho / TDM)**: Uniformes e placar por equipe, escolha de time no lobby e sem fogo amigo.
- **☣️ PvPvE Caos**: Jogadores lutam entre si ENQUANTO sobrevivem às hordas de zumbis simultaneamente!

### Recursos Multiplayer Extras
- **Sistema de Caído & Reviver (Co-op)**: Ao zerar o HP com aliados vivos, você cai em vez de encerrar a partida — aliados podem segurar **`E`** perto de você para te reviver! Quem sangrar entra em **Modo Espectador** e renasce na próxima onda.
- **Avatares 3D Articulados**: Modelos de sobreviventes com cor/time, arma visível, lanterna, nome flutuante, barra de vida e hitboxes de cabeça/corpo.
- **Chat no Lobby e no Jogo** (`Enter` ou `Y`) + **Placar ao Vivo** (`Tab`) + **Migração Automática de Host** caso o criador da sala saia.

## Controles
- **W A S D** (ou Setas): Mover
- **Shift**: Correr • **C / Ctrl Esq.**: Slide / Deslizar
- **Espaço**: Pular / Bhop (*air-strafe* para acumular velocidade)
- **Mouse**: Olhar 360° e Mirar • **Clique Esquerdo**: Atirar
- **Clique Direito** ou **V**: Mirar (ADS / Luneta Óptica)
- **R**: Recarregar • **1 – 8** (ou Scroll): Trocar de arma 3D
- **E**: Escalar / Trocar Arma no Chão / **Segurar para Reviver Aliado (Co-op)**
- **G**: Granada 3D • **H**: Bandagem • **T**: Torreta Automática 3D
- **F**: Lanterna Tática • **B**: Loja de Armas e Melhorias
- **Tab**: Placar Multiplayer • **Enter / Y**: Chat no Jogo
- **ESC / P**: Pausar • **M**: Silenciar / Ativar Áudio
