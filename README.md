<div align="center">

<img src="build/icon.ico" alt="L´GaVeta" width="120" height="120" />

# L´GaVeta · Web

**POS local-first para mipymes cubanas. Caja e inventario en CUP, con o sin internet.**

[![Web](https://img.shields.io/badge/Web-PWA-02f5a1?style=for-the-badge&logo=googlechrome&logoColor=07191e)](https://github.com/maxstatsrepos/L-GaVeta_Web)
[![React](https://img.shields.io/badge/React-19-02f5a1?style=for-the-badge&logo=react&logoColor=07191e)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-02f5a1?style=for-the-badge&logo=vite&logoColor=07191e)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-02f5a1?style=for-the-badge&logo=typescript&logoColor=07191e)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-02f5a1?style=for-the-badge&logo=opensourceinitiative&logoColor=07191e)](LICENSE)

</div>

---

## 🧭 ¿Qué es L´GaVeta?

**L´GaVeta** es un punto de venta (POS) **local-first** diseñado para mipymes cubanas. Opera **completamente sin internet**, guarda todo en el navegador (IndexedDB) y trabaja en **CUP entero** (sin decimales, sin redondeos raros).

Esta es la **versión web**: se ejecuta en cualquier navegador moderno y guarda los datos en el almacenamiento local del dispositivo.

> 🖥️ ¿Buscas escritorio? → [lgaveta-pc](https://github.com/maxstatsrepos/L-GaVeta_PC)  
> 📱 ¿Buscas Android? → [lgaveta-android](https://github.com/Tmaxstatsrepos/L-GaVeta_Android)

---

## ✨ Características

| | |
|---|---|
| 🛒 **Caja rápida** | Agrega productos, cobra en efectivo, transferencia o mixto. Vuelto calculado automáticamente. |
| 📦 **Inventario** | Stock, costo, margen, precio manual, alertas de stock bajo. |
| 💰 **Turnos y caja** | Apertura con fondo inicial, cierre con conteo ciego o asistido, cuadre por método de pago. |
| 🧾 **Historial** | Ventas con método de pago, referencia de transferencia y costo histórico congelado. |
| 🔐 **Modo dueño** | PIN protegido con PBKDF2-SHA256 (100k iteraciones). Acciones sensibles requieren PIN. |
| 💾 **Respaldo** | Exportar/restaurar JSON validado. |
| 📴 **Offline** | Funciona sin internet. Los datos viven en tu dispositivo. |
| 🇨🇺 **CUP entero** | Montos como enteros de CUP. Precio sugerido redondeado al alza. |

---

## 🚀 Inicio rápido


# 1. Clonar
git clone https://github.com/TU_USUARIO/lgaveta-web.git
cd lgaveta-web

# 2. Instalar dependencias
npm ci

# 3. Desarrollo
npm run dev

# 4. Build de producción
npm run build

# 5. Previsualizar el build
npm run preview

Abre http://localhost:5173 en el navegador.

    PIN por defecto: 2468. Cámbialo en Respaldo → PIN del dueño.

🧱 Stack
Capa	Tecnología
UI	React 19 + TypeScript 5.9
Build	Vite 7
Estilos	Tailwind CSS v4
Estado local	React hooks (sin Redux/Zustand)
Persistencia	IndexedDB (snapshot local)
Seguridad	PBKDF2-SHA256 (WebCrypto)
Tests	Vitest 4
Iconos	Lucide React
´´´bash
📁 Estructura
text

lgaveta-web/
├─ .github/workflows/main.yml    # CI: typecheck + tests + build
├─ build/icon.ico                # Icono fuente
├─ index.html                    # Entrada Vite
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
└─ src/
   ├─ main.tsx
   ├─ App.tsx                    # UI completa (páginas + modales)
   ├─ index.css                  # Tema oscuro #07191e / #02f5a1
   ├─ assets/icon.ico            # Icono importado en la UI
   ├─ utils/cn.ts                # clsx + tailwind-merge
   └─ lib/
      ├─ types.ts                # Tipos de dominio
      ├─ constants.ts            # PIN default, seeds, nombres
      ├─ money.ts                # CUP entero, cálculos, formatters
      ├─ security.ts             # PBKDF2, hash/verify PIN
      ├─ parsers.ts              # Validación runtime
      ├─ backupValidation.ts     # Validación profunda de backups
      ├─ repository.ts           # Interfaz IDatabaseRepository
      ├─ indexedDbRepository.ts  # Implementación IndexedDB
      ├─ runtime.ts              # Factory (web → IndexedDB)
      ├─ format.ts               # timeLabel/dateLabel memoizados
      └─ money.test.ts           # Tests de dominio ´´´

🔐 Seguridad

    PIN derivado con PBKDF2-SHA256, 100 000 iteraciones, salt aleatorio 16 bytes.

    Comparación en tiempo constante.

    Sesión de dueño con expiración de 5 minutos y limpieza al cambiar de ventana/visibilidad.

    Validación runtime de todos los payloads (productos, ventas, pagos).

    Backups validados semánticamente (UUID v4, sumas, métodos únicos, un solo turno abierto).

    Sin red: no hay peticiones externas. connect-src 'self'.

    ⚠️ La versión web usa IndexedDB como almacenamiento. Limpiar los datos del navegador borra la base. Exporta un respaldo JSON frecuentemente.

💾 Respaldo y restauración

    Exportar JSON: incluye productos, turnos, ventas, items, pagos y el hash del PIN.

    Restaurar: valida el archivo completo antes de reemplazar los datos locales.

    Validaciones: UUID v4, montos enteros, coherencia temporal (updated_at >= created_at), totales de venta vs items, pagos vs total, métodos únicos, SKU activo único, un solo turno abierto.

    Los backups no se envían a ningún servidor.

🧪 Tests
bash

npm test

Cubre:

    money.test.ts: precio sugerido, precio manual, vuelto, pagos mixtos, rechazo de decimales, ganancia estimada.

🌐 CI / Build

El workflow .github/workflows/main.yml corre en cada push a main:

    npm ci

    npx tsc --noEmit

    npm test --if-present

    npm run build

    Sube dist/ como artifact web-dist

Descarga el artifact desde Actions → Build LGaVeta Web → último run → Artifacts.
🎨 Tema
Token	Valor
Fondo	#07191e
Acento / texto	#02f5a1
Superficie	#0a2228
Superficie 2	#0d2a31
Borde	#123239
Peligro	#ff5d6c
Advertencia	#f5b942
🗺️ Roadmap

    ☑

    Caja rápida con pagos mixtos
    ☑

    Inventario con stock bajo
    ☑

    Turnos con conteo ciego
    ☑

    Historial con referencias de transferencia
    ☑

    Respaldo/restauración JSON validado
    ☑

    Modo dueño con PIN PBKDF2
    ☑

    Tema oscuro #07191e / #02f5a1
    □

    PWA (manifest + service worker)
    □

    Tests de contrato para IndexedDbRepository
    □

    Exportar CSV de ventas
    □

    Impresión de ticket

🤝 Contribuir

    Fork del repo.

    Crea una rama: git checkout -b feature/mi-cambio.

    Commit: git commit -m "feat: mi cambio".

    Push: git push origin feature/mi-cambio.

    Abre un Pull Request.

📄 Licencia

MIT © L´GaVeta
<div align="center">

Hecho con 💚 para mipymes cubanas.

#07191e · #02f5a1
</div>
