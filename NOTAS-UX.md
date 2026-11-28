# Notas de UX · Stellar

Revisión del 27 nov 2026. Solo tomé ideas de diseño, flujo e interacción. No copié preguntas, textos, imágenes, logos ni código.

**Alcance de la revisión**
- **MedReview**: revisada por dentro con tu sesión (inicio, página de curso, banco de preguntas, vista de pregunta ya corregida, maquetas, examen por tema).
- **Bancatón**: solo la portada pública. El dashboard pide "Continuar con Google" y la sesión no quedó guardada en el panel del navegador. No inicié sesión por ti. Si quieres, entras tú y reviso el dashboard, la pregunta y los resultados antes de programar.

---

## 1. Qué hace bien cada una

### MedReview
- **Barra de estado siempre arriba**: racha, XP y cofres como chips pequeños. Se ve tu motivación sin ocupar espacio.
- **Cabecera de curso con números**: nivel, preguntas totales, % de dominio y % de precisión, más una barra hacia el siguiente nivel.
- **"Ronda" que se retoma**: una tarjeta muestra "Pregunta N de M · ✓ aciertos · ✕ fallos", con **Continuar** y **Empezar de nuevo**. Filtros rápidos en chips (Todas / Examen pasado / No vistas).
- **Rejilla de navegación siempre visible** en la vista de pregunta: casillas numeradas con color (rojo si fallaste, borde si es la actual).
- **Feedback por opción dentro de la opción**: al corregir, cada alternativa muestra debajo, en gris y más pequeño, por qué está mal. La correcta en verde y la tuya en rojo.
- **Bloque "INCORRECTA · LA CLAVE ES E"** con borde de color a la izquierda, justo debajo de las opciones, sin cambiar de columna.
- **Mini-ficha enlazada** al final de la explicación, con etiquetas ("Importante", "Salió en examen"), un "Para recordar" y el botón **Ver la ficha completa**.
- **Barra inferior fija**: Anterior · Volver a mi pregunta · Siguiente (botón principal destacado).
- **Etiquetas de origen** en cada pregunta: "SALIÓ EN EXAMEN", examen y ciclo, semana.
- **Maquetas**: modos Aprende / Cuál es cuál / Escribe el nombre / Atlas, filtros por semana en chips, contador "Estructura 1 de 8", controles + − ⟲ superpuestos a la foto.
- **Simulacro con el formato real** del examen (preguntas + estaciones de maquetas, cronómetro) y sin explicaciones hasta terminar.
- **Navegación inferior por curso en el celular** (pestañas abajo, al alcance del pulgar).
- **Gamificación ligera**: "Próximo cofre · 9 respuestas más" con puntitos de progreso.

### Bancatón (solo portada)
- **Identidad fuerte**: un color, tipografía enorme, mucho aire. Se recuerda.
- **Las "pepas" son el producto**: las vende como mnemotecnias cortas y memorables, que es justo la fortaleza de Stellar.
- **Mensaje "un solo banco"**: progreso, racha y "los temas donde te chocas" en un solo lugar.
- **Simulacro "igual que el examen real"** como promesa central.

---

## 2. Qué le falta a Stellar comparado con ellas

| Área | Hoy en Stellar | Falta |
|---|---|---|
| Inicio | Lista de cursos con barra | Resumen del día: racha, meta diaria, "Repasa hoy" (errores + tema débil), continuar sesión |
| Curso | Panel de rendimiento por tema | Cabecera con números (dominio, precisión, respondidas), progreso parcial vs final |
| Pregunta | Dos columnas; explicación separada a la derecha | En el celular la explicación queda lejos; falta un bloque de resultado claro junto a las opciones, animación al acertar o fallar y enlace "Ver ficha completa" |
| Navegación | Rejilla en un desplegable | Rejilla o mini-mapa visible; atajos visibles (ayuda con `?`) |
| Pepas | Caja ámbar | Debería ser la estrella: arriba, más visible, también en las fichas |
| Simulacro | Nota /20 y desglose | Temporizador opcional con cuenta regresiva, aviso de preguntas sin responder antes de terminar, revisión filtrable (solo falladas) |
| Maquetas | Zoom con botones, arrastre | Pellizcar para hacer zoom en el celular, rueda del mouse, puntos más grandes, pista en "Escribe el nombre" ("casi: revisa la tilde") |
| Móvil | Una columna | Barra inferior al alcance del pulgar, pestañas del curso que se desplacen sin cortar |
| Tema | Sigue al sistema | Botón para elegir claro / oscuro / sistema |
| Estados vacíos | Texto gris | Con acción concreta (botón para empezar) |
| Rendimiento | Todo se pinta de golpe; `all()` se recalcula en cada búsqueda | Índice por id, imágenes con `loading="lazy"` y `decoding="async"` |

---

## 3. Mejoras con prioridad

### Alta
1. **Vista de pregunta rehecha** (móvil primero): enunciado cómodo (máx. ~68 caracteres por línea), opciones grandes, al responder: bloque de resultado debajo de las opciones ("Correcta" o "Incorrecta · la clave es C"), explicación de cada opción dentro de la opción, **pepas destacadas arriba de la explicación**, mini-ficha con "Ver ficha completa". En el celular todo en una columna; en laptop, dos columnas con la explicación fija al costado.
2. **Atajos de teclado completos y visibles**: 1–6 / A–F, Enter o → siguiente, ← anterior, M marcar, N notas, `?` muestra la ayuda. Ya existen casi todos; falta N, `?` y mostrarlos.
3. **Inicio "Hoy"**: racha, preguntas de hoy contra una meta diaria, botón **Repasa hoy** (tus errores + el tema más débil de todos los cursos), Continuar sesión, y luego los cursos.
4. **Cabecera de curso con números**: respondidas / total, % de precisión, errores pendientes, y avance parcial vs final.
5. **Simulacro**: temporizador opcional (sin límite / 30 / 60 min con cuenta regresiva y fin automático), aviso "te faltan N sin responder", revisión con filtro "solo falladas", desglose por tema con nota /20 (ya existe, se pule).
6. **Modo claro / oscuro / sistema** con botón en la cabecera (se guarda aparte, sin tocar `banco-pb-v2`).
7. **Accesibilidad**: contraste AA, foco visible en todo, `aria-live` para el resultado, `aria-pressed`/`aria-selected` coherentes, respetar "reducir movimiento".

### Media
8. **Maquetas**: pellizcar y arrastrar con dos dedos, zoom con rueda y doble toque, puntos de 36–44 px de área táctil, en "Escribe el nombre" mostrar "Casi: era *X*" cuando la tolerancia lo aceptó con un error, y aceptar Enter para pasar a la siguiente.
9. **Rejilla de navegación** de la sesión: visible en laptop al costado; en el celular, el desplegable actual mejorado.
10. **Microanimaciones**: aparición suave del resultado, pequeño rebote de la opción correcta, barra de progreso animada. Todo apagado si el sistema pide menos movimiento.
11. **Estados vacíos útiles** con botón de acción ("Practica tu primer tema").
12. **Rendimiento**: mapa id → pregunta, `loading="lazy"` en todas las imágenes, render de listas largas solo cuando se ven.

### Baja
13. Gamificación ligera (meta diaria con anillo de progreso). Nada de XP ni cofres por ahora: no aporta al estudio y añade ruido.
14. Pantalla de ayuda / atajos.
15. Exportar e importar mi progreso como archivo (respaldo).

### Lo que NO voy a hacer
- No cambio las claves `banco-pb-v2` ni `stellar-maquetas`, ni el formato de lo guardado. Lo nuevo (meta diaria, tema elegido) va en claves nuevas o en campos nuevos opcionales que el código viejo ignora.
- No toco el contenido de `data/`.
- Sigue siendo un solo `index.html` sin frameworks.

---

## 4. Segunda pasada por MedReview (revisión a fondo)

Vi también: inicio con tarjetas por curso, cabecera del curso en escritorio (barra lateral izquierda), pestañas Teoría, Maquetas, Banco, Mis errores, Examen final por tema, Repaso final y Ranking, y la vista de pregunta a 1280 px y en el celular. No tomo nada del glosario, de "Mejorar plan", de los avisos de "Elegir plan" ni del ranking.

**Ideas nuevas que sí sirven para Stellar (rehechas a mi manera)**
- **Escritorio con barra lateral** (Inicio + cursos) y **celular con barra inferior**: navegar sin volver atrás.
- **Ronda inteligente**: un botón para practicar todo el curso donde **primero salen las que aún no dominas** (sin responder → falladas → las de menor acierto).
- **Filtro "Salió en examen"** en la ronda y en el simulacro (Stellar ya tiene el campo `real`).
- **Mis errores con regla clara**: sale cuando la aciertas. Se explica en una línea.
- **Simulacro con cronómetro** y **sin explicaciones hasta terminar**, con nota de 0 a 20.
- **Pregunta en escritorio**: MedReview usa una sola columna angosta; en pantallas grandes deja mucho espacio vacío y obliga a bajar para leer la explicación. **Stellar lo hará mejor**: dos columnas en pantallas anchas (pregunta fija a la izquierda, explicación a la derecha) y una columna en el celular.
- **Puntos de MedReview que Stellar supera**: su pestaña Teoría no cargó contenido en dos cursos; las pestañas del curso se cortan en el celular; no hay atajos de teclado visibles ni modo claro.

**Qué descarto a propósito**: XP, cofres, niveles, sonidos y ranking. No ayudan a estudiar mejor y meten ruido.

---

## 5. Aplicado a partir de la revisión de Bancatón (otro chat) · 27 nov 2026

- Alternativas **barajadas** en cada intento (se puede apagar en Ajustes); la clave guardada sigue siendo el índice original.
- "La vez anterior marcaste X" y tiempo de respuesta en el resultado.
- **Análisis del simulacro**: mapa del examen (correcta, incorrecta, en blanco, lenta, cambiaste), cuatro indicadores (acierto, tiempo total, tiempo por pregunta, cambios que sumaron o restaron), rendimiento por tema Fuerte/Medio/Débil con aviso de poca muestra, plan de repaso automático y comparación con el simulacro anterior.
- **Los temas que más caen** con ★ Sí o sí entra (contados con preguntas reales) e historial de simulacros.
- **Fechas de examen** con cuenta regresiva y "N preguntas por día para verlo todo".
- **Ajustes**: barajar, fechas, descargar o restaurar el respaldo del progreso y reiniciar con doble confirmación.
- **Pendiente**: repetición espaciada de fichas (tarjetas tipo Anki), resaltado de texto, notas con formato, laboratorio y gráfico radar.

## 6. Plan acordado (28-nov-2026), en este orden
1. Repaso espaciado real: falladas vuelven a 1/3/7/15 días hasta 2 aciertos seguidos; fichas como tarjetas con huecos; "Repasa hoy" como cola diaria.
2. Simulacro calibrado: mismo nº de preguntas y tiempo que el examen real, temas en proporción histórica (★★★ pesan más), nota estimada con rango y los 3 temas que más suben.
3. Preguntas con imagen: cargar las ~40 de Tegu/PM que se omitieron, recortando la foto de los escaneos.
4. Modo "¿por qué fallé?": no sabía / lo confundí con… / leí mal → pares trampa personales.
5. Plan día a día hasta la fecha del examen, que se reajusta si te atrasas.
6. Hoja de la última noche por semana (una línea por enfermedad + pepas ★★★), imprimible.
7. Completar contenido: exámenes de Pb1, Bancos I y II de Nervioso, fichas de Nervi/PM al nivel de Tegu, modo Ingrid para otros cursos.
Antes de empezar: el usuario subirá archivos de otros chats con preguntas con imagen y preguntas generadas por curso. Omitir las repetidas; si la versión nueva trae foto o es mejor, reemplazar/mejorar la existente.

## 7. Hecho el 28-nov-2026 (plan de la sección 6)
- **1 Repaso espaciado**: falladas vuelven a 1 día y luego 3/7/15; salen tras 2 aciertos seguidos en su día. Fichas como tarjetas con hueco (máx. 10 nuevas al día). Ambas en "Repasa hoy". Campos nuevos opcionales `sr` y `srf` en banco-pb-v2.
- **2 Simulacro calibrado**: preguntas y minutos por curso en Ajustes (40/60 por defecto), semanas en proporción a las preguntas reales (★★★ pesan más), nota estimada con rango y los 3 temas que más la suben.
- **4 ¿Por qué fallé?**: No lo sabía / Lo confundí / Leí mal al fallar; pares trampa en Mis errores. Campo `why`.
- **5 Plan día a día**: tarjeta "Plan de hoy" en Inicio y "Ver plan completo"; se recalcula solo. Clave nueva `stellar-plan`.
- **6 Hoja de la última noche**: botón 🌙 en Practicar (por semana), imprimible.
- **Pendiente** 3 (preguntas con imagen) y 7 (contenido faltante): necesitan los escaneos y exámenes.
