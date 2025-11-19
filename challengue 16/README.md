# Challenge 16 — Friends & Cities Graph

Proyecto listo para correr en **Visual Studio Code** y mostrar un grafo de **personas** y **ciudades** con `react-d3-graph`.

## Requisitos del reto cumplidos
- Cada **persona** y cada **ciudad** es un **nodo**.
- Cada persona tiene **nombre** y **edad** y está **referenciada a una ciudad** (arista *lives in*).
- Cada ciudad tiene **nombre**.
- Se puede **imprimir (listar) las personas** que viven en una ciudad específica (selector en la barra lateral).
- Visualización en pantalla con **react-d3-graph**.
- Incluye **datos de ejemplo** y **persistencia en `localStorage`**.

## Cómo ejecutar
1. Abre la carpeta en VS Code: `graph-friends-cities-final/`
2. En una terminal:  
   ```bash
   npm install
   npm run dev
   ```
3. Abre el enlace local (normalmente `http://localhost:5173/`).

> Si te aparecía el error de JSX, aquí todos los archivos con JSX usan extensión **.jsx**, por lo que Vite no tendrá problemas.

## Cómo usar
- **Crear Ciudad:** escribe el nombre y presiona *Agregar ciudad*.
- **Crear Persona:** ingresa nombre, edad y selecciona ciudad.
- **Conectar Amistad:** selecciona dos personas y crea la relación.
- **Personas por Ciudad:** selecciona una ciudad para ver su lista de residentes.
- **Restaurar datos:** botón *Restaurar datos de ejemplo*.

## Estructura
```
src/
  App.jsx
  main.jsx
  styles.css
  components/
    CityForm.jsx
    PersonForm.jsx
    FriendForm.jsx
    ResidentsByCity.jsx
index.html
vite.config.js
package.json
```

---

Hecho con ❤️ para el **Challenge 16**.