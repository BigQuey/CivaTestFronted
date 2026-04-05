
# 🚌 Panel de Gestión de Buses - Reto Técnico CIVA (Frontend)

Interfaz de usuario desarrollada para consumir la API de Gestión de Buses, cumpliendo con los requerimientos del reto técnico FullStack.

## 📸 Vista Previa

<img width="1780" height="937" alt="Captura desde 2026-04-05 00-03-13" src="https://github.com/user-attachments/assets/a392899f-35a2-4722-a84e-a504eba9abc1" />

## 🚀 Tecnologías Utilizadas

* **Librería Principal:** React 19
* **Lenguaje:** TypeScript
* **Build Tool:** Vite
* **Estilos:** CSS puro (Personalizado)

## ✨ Características Implementadas

* **Requerimientos Obligatorios:**
    * Uso de React 18+ y manejo de estado con `useState`.
    * Fetching de datos utilizando `fetch` y `useEffect`.
    * Visualización de los datos en una tabla estructurada.
* **Requerimientos Opcionales (Plus):**
    * Implementación de **Paginación** en el cliente (conectada al backend).
    * Consumo del endpoint `/bus/{id}` al hacer clic en "Ver Detalle", mostrando la información en un alert nativo.
    * Tipado estricto en toda la aplicación utilizando **TypeScript**.
    * Separación de responsabilidades en la arquitectura (`services`, `components`, `types`).

## 📋 Requisitos Previos

* [Node.js](https://nodejs.org/) (Versión 18 o superior recomendada).
* El backend de este reto debe estar en ejecución en `http://localhost:8080`.

## ⚙️ Configuración y Ejecución

1.  Clonar el repositorio.
2.  Instalar las dependencias:
    ```bash
    npm install
    ```
3.  Iniciar el servidor de desarrollo:
    ```bash
    npm run dev
    ```
4.  Abrir el navegador en la URL que indique la terminal (usualmente `http://localhost:5173`).

---
