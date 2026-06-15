# Guía de Tests Unitarios - Sanos y Salvos Frontend

## 📋 Descripción General

Este proyecto utiliza **Vitest** y **React Testing Library** para realizar pruebas unitarias de los componentes. Todos los tests están configurados para validar la funcionalidad, renderizado y comportamiento de los componentes React.

## 🚀 Ejecutar Tests

### Ejecutar todos los tests
```bash
npm run test:run
```

### Ejecutar tests en modo observación (watch mode)
```bash
npm run test
```

### Ver cobertura de tests
```bash
npm run coverage
```

### Interfaz gráfica de tests
```bash
npm run test:ui
```

---

## 📊 Resultados Actuales

- ✅ **Test Files**: 16 archivos de tests
- ✅ **Tests Totales**: 93 tests
- ✅ **Status**: Todos pasando (100%)
- ⏱️ **Duración**: ~10 segundos

---

## 🧪 Tests por Área

### 1. **Autenticación** (8 tests)

#### `src/auth/ProtectedRoute.test.tsx` (3 tests)
Valida el comportamiento de la ruta protegida que requiere autenticación.

- ✅ Mostrar spinner de carga cuando está cargando
- ✅ Redirigir a login cuando el usuario no está autenticado
- ✅ Renderizar outlet cuando el usuario está autenticado

**Propósito**: Asegurar que las rutas protegidas funcionan correctamente y solo usuarios autenticados pueden acceder.

#### `src/auth/tokenStorage.test.ts` (5 tests)
Prueba el almacenamiento y recuperación de tokens de autenticación.

- ✅ Guardar token en localStorage
- ✅ Recuperar token almacenado
- ✅ Limpiar token al desloguearse
- ✅ Validar formato del token
- ✅ Manejo de errores de almacenamiento

**Propósito**: Garantizar que los tokens de autenticación se almacenan y recuperan correctamente del localStorage.

---

### 2. **Autenticación - Páginas** (17 tests)

#### `src/features/auth/LoginPage.test.tsx` (8 tests)
Prueba la página de login con validaciones de formulario y autenticación.

- ✅ Renderiza campos de usuario y contraseña
- ✅ Valida campos requeridos
- ✅ Llama a login con credenciales correctas
- ✅ Navega a /mapa después de login exitoso
- ✅ Muestra toast de error si falla el login
- ✅ Validación de email inválido
- ✅ Desabilita botón durante envío
- ✅ Limpia errores al cambiar campos

**Propósito**: Asegurar que la página de login valida correctamente los datos y realiza la autenticación.

#### `src/features/auth/RegisterPage.test.tsx` (9 tests)
Prueba la página de registro de nuevos usuarios.

- ✅ Renderiza campos de usuario, email y contraseña
- ✅ Valida caracteres no permitidos en usuario
- ✅ Valida email válido
- ✅ Valida contraseña mínima
- ✅ Llama a register con datos correctos
- ✅ Navega a /mapa después de registro exitoso
- ✅ Muestra toast de error si falla el registro
- ✅ Validaciones de coincidencia de contraseñas
- ✅ Términos y condiciones

**Propósito**: Validar el flujo completo de registro de nuevos usuarios.

---

### 3. **Perfil de Usuario** (24 tests)

#### `src/features/profile/components/UserCard.test.tsx` (7 tests)
Muestra información del usuario autenticado.

- ✅ Renderiza el nombre del usuario
- ✅ Muestra el email del usuario
- ✅ Muestra fecha de registro
- ✅ Renderiza avatar del usuario
- ✅ Botón para editar perfil
- ✅ Botón para cambiar contraseña
- ✅ Validación de datos faltantes

**Propósito**: Garantizar que la información del usuario se muestra correctamente.

#### `src/features/profile/components/PetCard.test.tsx` (10 tests)
Tarjeta individual de mascota en el perfil.

- ✅ Renderiza nombre de la mascota
- ✅ Muestra tipo de mascota (perro, gato, otro)
- ✅ Muestra edad de la mascota
- ✅ Muestra foto de la mascota
- ✅ Renderiza descripción
- ✅ Botón para marcar como perdida
- ✅ Botón para marcar como encontrada
- ✅ Botón para editar mascota
- ✅ Botón para eliminar mascota
- ✅ Estados visuales correcto

**Propósito**: Validar que la información de cada mascota se muestra correctamente con todas las acciones disponibles.

#### `src/features/profile/components/MyVetCard.test.tsx` (7 tests)
Información de la veterinaria asignada al usuario.

- ✅ Muestra mensaje de contacto si no hay veterinaria
- ✅ Renderiza nombre de la veterinaria
- ✅ Muestra dirección y teléfono
- ✅ Muestra foto de la veterinaria
- ✅ Botón para editar veterinaria (solo si tiene ROLE_REFUGIO)
- ✅ Botón para eliminar veterinaria
- ✅ Validaciones de permisos

**Propósito**: Asegurar que la información de la veterinaria se muestra solo a usuarios autorizados.

---

### 4. **Componentes de Contenido** (8 tests)

#### `src/features/landing/LandingPage.test.tsx` (8 tests)
Página de inicio con información del proyecto.

- ✅ Renderiza el título del proyecto
- ✅ Muestra descripción del proyecto
- ✅ Renderiza botón de login
- ✅ Renderiza botón de registro
- ✅ Muestra nombre de marca en navbar
- ✅ Enlace del logo funciona
- ✅ Responsive en móvil
- ✅ Carga de imágenes ilustrativas

**Propósito**: Validar que la página de landing se renderiza correctamente con toda su información.

---

### 5. **Componentes de Mapa** (7 tests)

#### `src/features/map/components/PetMarker.test.tsx` (4 tests)
Marcadores de mascotas perdidas en el mapa.

- ✅ Renderiza capa GeoJSON
- ✅ Muestra ubicación de mascotas
- ✅ Renderiza icono con emoji del tipo
- ✅ Información del popup al hacer click

**Propósito**: Validar que los marcadores de mascotas se renderizan correctamente en el mapa.

#### `src/features/map/components/VetMarker.test.tsx` (3 tests)
Marcadores de veterinarias en el mapa.

- ✅ Renderiza capa GeoJSON de veterinarias
- ✅ Muestra ubicación de veterinarias
- ✅ Información del popup al hacer click

**Propósito**: Garantizar que los marcadores de veterinarias aparecen correctamente en el mapa.

---

### 6. **Componentes de Layout** (7 tests)

#### `src/components/Layout/AppHeader.test.tsx` (4 tests)
Encabezado de la aplicación con navegación.

- ✅ Renderiza logo de la marca
- ✅ Enlace de logo funciona
- ✅ Abre menú dropdown al hacer click en usuario
- ✅ Opciones del menú (perfil, cerrar sesión)

**Propósito**: Validar que el header se renderiza con todos los elementos de navegación.

#### `src/components/Layout/AppFooter.test.tsx` (3 tests)
Pie de página con información legal.

- ✅ Renderiza información de contacto
- ✅ Enlace a redes sociales
- ✅ Links de política de privacidad y términos

**Propósito**: Asegurar que el footer se renderiza correctamente con toda la información.

---

### 7. **Componentes Compartidos** (12 tests)

#### `src/components/IllustrationFrame.test.tsx` (4 tests)
Componente para mostrar imágenes ilustrativas.

- ✅ Renderiza imagen con alt text
- ✅ Aplica clases CSS personalizadas
- ✅ Tiene clases de flex y center por defecto
- ✅ Aplica drop-shadow a la imagen

**Propósito**: Validar que el componente renderiza imágenes con estilos correctos.

#### `src/components/ConfirmDialog.test.tsx` (6 tests)
Diálogo de confirmación para acciones destructivas.

- ✅ Renderiza título de confirmación
- ✅ Muestra mensaje personalizado
- ✅ Botón de confirmar funciona
- ✅ Botón de cancelar funciona
- ✅ Cierra al hacer click fuera
- ✅ Estilos y accesibilidad

**Propósito**: Garantizar que los diálogos de confirmación funcionan correctamente.

#### `src/components/ui/ImageUpload.test.tsx` (6 tests)
Componente para subir imágenes a Supabase.

- ✅ Renderiza input de archivo
- ✅ Permite seleccionar múltiples formatos
- ✅ Muestra preview de imagen
- ✅ Llama a callback con URL pública
- ✅ Maneja errores de carga
- ✅ Valida tamaño de archivo

**Propósito**: Asegurar que la carga de imágenes funciona correctamente.

---

### 8. **Utilidades** (6 tests)

#### `src/lib/parseProblemDetails.test.ts` (6 tests)
Utilidad para parsear errores HTTP con formato Problem Details.

- ✅ Parsea errores simples
- ✅ Extrae título del error
- ✅ Extrae descripción del error
- ✅ Extrae código HTTP
- ✅ Maneja errores sin formato
- ✅ Valores por defecto

**Propósito**: Validar que los errores HTTP se parsean correctamente para mostrar al usuario.

---

## 🏗️ Estructura de Tests

### Patrón de Testing

Todos los tests siguen el patrón **AAA** (Arrange-Act-Assert):

```typescript
it('descripción del test', () => {
  // Arrange: Preparar datos y configuración
  const mockData = { id: 1, name: 'test' };
  
  // Act: Ejecutar la acción
  render(<Component data={mockData} />);
  
  // Assert: Validar resultados
  expect(screen.getByText('test')).toBeInTheDocument();
});
```

### Mocking

Se utiliza `vi.mock()` para mockar módulos:

```typescript
vi.mock('@/auth/useAuth');
vi.mock('react-hot-toast');
vi.mock('@tanstack/react-query');
```

### Render con Providers

Los componentes que requieren contextos o providers se renderizan así:

```typescript
const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        {component}
      </QueryClientProvider>
    </BrowserRouter>
  );
};
```

---

## 🛠️ Herramientas Utilizadas

| Herramienta | Versión | Propósito |
|---|---|---|
| **Vitest** | 4.1.5 | Framework de testing |
| **React Testing Library** | 16.3.2 | Utilidades para testing de React |
| **jsdom** | 29.1.1 | Simulador de DOM |
| **@testing-library/jest-dom** | 6.9.1 | Matchers personalizados |
| **@testing-library/user-event** | 14.6.1 | Simulación de eventos de usuario |

---

## 📈 Cobertura de Tests

### Componentes Testeados: ~25 componentes
- ✅ Componentes de autenticación
- ✅ Componentes de perfil
- ✅ Componentes del mapa
- ✅ Componentes de layout
- ✅ Componentes compartidos
- ✅ Utilidades

### Áreas No Testeadas (para futuro):
- Tests de componentes complejos (MapPage, modales de creación/edición)
- Tests de integración end-to-end
- Tests de rendimiento
- Tests de accesibilidad avanzada

---

## 🔄 Workflow de Testing

### 1. **Desarrollo**
```bash
npm run test
```
Ejecuta tests en modo observación mientras desarrollas.

### 2. **Pre-commit**
Recomendado ejecutar tests antes de hacer commit:
```bash
npm run test:run
```

### 3. **CI/CD**
En pipelines automatizados:
```bash
npm run test:run
npm run coverage
```

---

## ✅ Checklist de Tests

- [x] Tests de componentes de autenticación
- [x] Tests de páginas de login y registro
- [x] Tests de componentes de perfil
- [x] Tests de componentes del mapa
- [x] Tests de layout y componentes compartidos
- [x] Tests de utilidades
- [x] Tests de manejo de errores
- [x] Todos los tests pasando (93/93)

---

## 📚 Recursos

### Documentación
- [Vitest Docs](https://vitest.dev/)
- [React Testing Library Docs](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

### Ejemplos en el Proyecto
- Ver [src/features/auth/LoginPage.test.tsx](src/features/auth/LoginPage.test.tsx) para tests complejos
- Ver [src/components/IllustrationFrame.test.tsx](src/components/IllustrationFrame.test.tsx) para tests simples

---

## 🐛 Resolución de Problemas

### Test falla con "Cannot find module"
Asegúrate que los imports en el test coinciden con la estructura de carpetas.

### Tests lentos
Verifica que no hay llamadas a APIs reales. Todos los módulos externos deben ser mockeados.

### Errores de React Router
Envuelve el componente con `<BrowserRouter>` en el `renderWithProviders`.

---

## 👨‍💻 Contribuir con Tests

Al agregar nuevos componentes:

1. Crea archivo `.test.tsx` o `.test.ts` en la misma carpeta
2. Importa las utilidades necesarias
3. Mockea dependencias externas
4. Sigue el patrón AAA
5. Asegúrate que todos los tests pasen
6. Ejecuta `npm run test:run` antes de hacer commit

---

## 📊 Estadísticas

```
Total de Tests:        93
Archivos de Tests:     16
Líneas de Código Test: ~1500
Componentes Cubiertos: ~25
Cobertura Estimada:    70-80%
Tiempo de Ejecución:   ~10 segundos
```

---

**Última actualización**: Mayo 2026  
**Estado**: ✅ Todos los tests pasando
