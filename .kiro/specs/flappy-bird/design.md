# Design — Flappy Bird Clone

## Arquitectura

El juego se implementa con **HTML5 Canvas + JavaScript vanilla**, sin dependencias externas.

## Componentes

### 1. Game Loop
- `requestAnimationFrame` para el ciclo principal
- Estados: `IDLE | PLAYING | GAME_OVER`

### 2. Bird (Pájaro)
- Posición: `{ x, y }`
- Velocidad vertical: `velocity`
- Gravedad constante aplicada cada frame
- Impulso negativo al saltar

### 3. Pipes (Tuberías)
- Array de objetos `{ x, topHeight, gap }`
- Se generan cada N frames con altura aleatoria
- Se eliminan al salir del canvas por la izquierda

### 4. Collision Detection
- AABB (Axis-Aligned Bounding Box) entre pájaro y tuberías
- Colisión con suelo y techo

### 5. Score
- Incrementa cuando el pájaro supera el eje X de una tubería
- `localStorage` para persistir el high score

## Diagrama de estados


IDLE ──(click/space)──► PLAYING ──(colisión)──► GAME_OVER
▲                                                   │
└───────────────(click/space)──────────────────────┘


## Paleta visual
- Fondo: azul cielo `#70C5CE`
- Pájaro: amarillo `#F7DC6F` con detalles
- Tuberías: verde `#2ECC71`
- Suelo: marrón `#DEB887`