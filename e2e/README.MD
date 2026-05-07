# SauceDemo E2E Tests con Cypress

Automatización de pruebas end-to-end para [SauceDemo](https://www.saucedemo.com/) usando Cypress.

## Prerrequisitos

- Node.js 

## Instalación

2. Instalar dependencias:
   ```bash
   npm install
   ```

## Configuración de Variables de Entorno

Crear un archivo `cypress.env.json` en la raíz del proyecto con las credenciales:

```json
{
  "user": "standard_user",
  "password": "secret_sauce",
  "baseUrl": "https://www.saucedemo.com"
}
```

**Credenciales disponibles en SauceDemo:**
- `standard_user` / `secret_sauce` (usuario válido)
- `locked_out_user` / `secret_sauce` (usuario bloqueado)
- `problem_user` / `secret_sauce`
- `performance_glitch_user` / `secret_sauce`

## Ejecución de Pruebas

### Con Interfaz (Interactive Mode)

Abre el Cypress Test Runner para ejecutar pruebas visualmente:

```bash
npm run open
```

1. Se abrirá la ventana de Cypress
2. Selecciona "E2E Testing"
3. Elige el navegador (Chrome, Edge, Electron)
4. Haz clic en el archivo de prueba (`.cy.js`) que desees ejecutar

### Sin Interfaz (Headless Mode)

Ejecuta todas las pruebas en modo headless (útil para CI/CD):

```bash
npm run test
```



