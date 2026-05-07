# Karate API Test Project (CLI Mode)

## Prerrequisitos

- Node.js 
- Cucumber (extencion)
- Karate CLI

### Ejecutar los tests:

```bash
cd api
karate features/
```

### Ver reporte
```bash
start target\karate-reports\karate-summary.html   
```

## Reportes
Los reportes HTML se generan automáticamente en `target/karate-reports/karate-summary.html`

## URLs de prueba
- Signup: https://api.demoblaze.com/signup
- Login: https://api.demoblaze.com/login

## Criterios de aceptación implementados
1. ✅ Crear un nuevo usuario en signup
2. ✅ Intentar crear un usuario ya existente 
3. ✅ Usuario y password correcto en login 
4. ✅ Usuario y password incorrecto en login
