# ASCII Paint — 8086 Assembly (Web Edition)

Aplicación web construida con **Next.js** que ejecuta de forma nativa en el navegador un programa de dibujo gráfico desarrollado íntegramente en **Assembler x86 (16 bits)** para MS-DOS, mediante emulación WebAssembly con **js-dos v8**.

---

## Características del Proyecto

### Programa en Assembler x86 (8086)

- **Modo Gráfico VGA 12h:** Resolución de `640×480` píxeles a 16 colores mediante interrupciones de BIOS (`INT 10h`).
- **Soporte de Mouse:** Detección de posición y estado de botones en tiempo real utilizando el driver de mouse de DOS (`INT 33h`).
- **Rutina de Atención de Interrupción (ISR) Propia:** Vector `INT 60h` instalado dinámicamente (`AH=25h` / `AH=35h`) encargado de limpiar el lienzo de dibujo.
- **Pinceles ASCII Configurables:** Selección de distintos caracteres de trazado, paleta de colores VGA y ajuste dinámico del tamaño del pincel.
- **Arquitectura Modular:** Código separado en módulos (`main.asm`, `interfaz.asm` y rutinas auxiliares) compilado y enlazado con **TASM** y **TLINK**.

### Entorno Web (Next.js + js-dos)

- **Ejecución 100% Client-Side:** Emulación aislada en el navegador del usuario vía WebAssembly (`wdosbox.wasm`), sin procesos en el servidor.
- **Inicio Automatizado:** Enganche al ciclo de vida del emulador (`ci-ready`) para lanzar `MAIN.EXE` de forma directa al cargar la página.
- **Cabeceras de Aislamiento:** Configuración de `Cross-Origin-Opener-Policy` y `Cross-Origin-Embedder-Policy` para compatibilidad completa con `SharedArrayBuffer` y despliegues en **Vercel**.

---

## Estructura del Proyecto

```text
├── app/
│   ├── globals.css
│   ├── layout.tsx          # Metadatos y carga de hojas de estilo de js-dos
│   └── page.tsx
├── components/
│   └── DosPlayer.tsx       # Wrapper cliente del emulador js-dos y auto-ejecución
├── public/
│   ├── js-dos/             # Binarios WebAssembly y scripts del motor DOSBox
│   └── paint.jsdos         # Bundle comprimido con MAIN.EXE y configuración DOS
├── next.config.ts
└── package.json
```
