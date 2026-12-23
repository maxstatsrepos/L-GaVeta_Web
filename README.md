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

> 🖥️ ¿Buscas escritorio? → [lgaveta-pc](#)  
> 📱 ¿Buscas Android? → [lgaveta-android](#)

---

## ✨ Características

| | |
|---|---|
| 🛒 **Caja rápida** | Agrega productos, cobra en efectivo, transferencia o mixto. Vuelto calculado automáticamente. |
| 📦 **Inventario** | Stock, costo, margen, precio manual, alertas de stock bajo. |
| 💰 **Turnos y caja** | Apertura con fondo inicial, cierre con conteo ciego o asistido, cuadre por método de pago. |
| 🧾 **Historial** | Ventas con método de pago, referencia de transferencia y costo histórico congelado. |
| 🔐 **Modo dueño** | PIN protegido con PBKDF2-SHA256 (100k iteraciones). Acciones sensibles requieren PIN. |
| 💾 **Respaldo** | Exportar/restaurar JSON validado. Copia `.db` solo en escritorio. |
| 📴 **Offline** | Funciona sin internet. Los datos viven en tu dispositivo. |
| 🇨🇺 **CUP entero** | Montos como enteros de CUP. Precio sugerido redondeado al alza. |

---

## 🚀 Inicio rápido

```bash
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
