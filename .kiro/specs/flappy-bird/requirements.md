# Requirements — Flappy Bird Clone

## User Stories

### US-001: Iniciar el juego
**Como** jugador,  
**quiero** presionar una tecla o hacer clic para iniciar el juego,  
**para** comenzar a controlar al pájaro.

**Criterios de aceptación:**
- [ ] El juego muestra una pantalla de inicio con instrucciones
- [ ] Al presionar Espacio o clic, el juego inicia
- [ ] El pájaro aparece en el centro-izquierda de la pantalla

---

### US-002: Controlar el pájaro
**Como** jugador,  
**quiero** presionar Espacio o clic para hacer volar al pájaro,  
**para** esquivar los obstáculos.

**Criterios de aceptación:**
- [ ] Cada pulsación aplica un impulso hacia arriba
- [ ] La gravedad jala al pájaro hacia abajo constantemente
- [ ] El pájaro no puede salir por los bordes superior/inferior

---

### US-003: Obstáculos (tuberías)
**Como** jugador,  
**quiero** que aparezcan tuberías con espacios variables,  
**para** tener un desafío dinámico.

**Criterios de aceptación:**
- [ ] Las tuberías aparecen desde la derecha y se mueven hacia la izquierda
- [ ] El espacio entre tubería superior e inferior es suficiente para pasar
- [ ] Las alturas de las tuberías son aleatorias

---

### US-004: Puntuación
**Como** jugador,  
**quiero** ver mi puntuación en tiempo real,  
**para** saber cuántas tuberías he superado.

**Criterios de aceptación:**
- [ ] El puntaje aumenta +1 al pasar cada tubería
- [ ] Se muestra en pantalla durante el juego
- [ ] Se muestra el high score al terminar

---

### US-005: Game Over
**Como** jugador,  
**quiero** ver una pantalla de Game Over al colisionar,  
**para** saber que perdí y poder reiniciar.

**Criterios de aceptación:**
- [ ] El juego termina al tocar una tubería o el suelo
- [ ] Se muestra pantalla con puntaje final y high score
- [ ] Se puede reiniciar con Espacio o clic