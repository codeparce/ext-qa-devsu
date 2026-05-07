# Conclusiones de la Práctica de Karate Framework

## Resumen de Ejecución
- **Fecha**: 07 Mayo 2026
- **Framework**: Karate 2.0.7
- **API bajo prueba**: https://api.demoblaze.com
- **Resultado**: 4/4 escenarios pasaron (100% éxito)
- **Tiempo de ejecución**: 1.78 segundos

## Escenarios Probados

### 1. Crear un nuevo usuario en signup ✅
- **Objetivo**: Validar registro exitoso con datos aleatorios
- **Técnica**: Uso de `karate.faker.firstName()` y `karate.faker.randomInt()` para generar nombre único
- **Resultado**: Status 200, respuesta vacía (comportamiento de la API)

### 2. Intentar crear un usuario ya existente ✅
- **Objetivo**: Validar manejo de duplicados
- **Datos**: Usados desde `auth-data.json` 
- **Resultado**: Status 200, respuesta: `{"errorMessage": "This user already exist."}`
- **Nota**: La API devuelve 200 incluso en error (no estándar REST)

### 3. Usuario y password correcto en login ✅
- **Objetivo**: Validar autenticación exitosa
- **Resultado**: Status 200, respuesta contiene `"Auth_token"` (texto plano)
- **Validación**: `match response contains "Auth_token"`

### 4. Usuario y password incorrecto en login ✅
- **Objetivo**: Validar manejo de credenciales inválidas
- **Credenciales**: `wronguser` / `wrongpass`
- **Resultado**: Status 200, respuesta: `{"errorMessage": "Wrong password."}`

## Hallazgos Importantes

### Comportamiento de la API (demoblaze.com)
1. **No usa códigos HTTP estándar**: Devuelve 200 incluso para errores (debería ser 401/409)
2. **Respuestas mixtas**: 
   - Login exitoso devuelve texto plano (`Auth_token...`)
   - Errores devuelven JSON (`{"errorMessage": "..."}`)
3. **Signup exitoso**: Devuelve respuesta vacía, no el usuario creado


## Conclusión General

La API de demoblaze.com no sigue mejores prácticas REST, pero Karate se adapta fácilmente a diferentes formatos de respuesta.
