# Inmortales Movilidad Académica

## Problema
Los estudiantes de Ingeniería de Sistemas no tienen un lugar centralizado para encontrar convocatorias internacionales, comparar costos y verificar si cumplen los requisitos de ciclo y homologación antes de postular.

## Funcionalidades implementadas
- [x] Listado de convocatorias con filtros por país y nivel (filtros en URL)
- [x] Detalle de convocatoria con requisitos y costos estimados
- [x] Calculadora de costos totales en servidor (API `/api/calculadora` + función pura)
- [x] Formulario de postulación con validación Zod en cliente y servidor
- [x] Semáforo de elegibilidad en tiempo real (regla de ciclo mínimo y homologación ≥ 70%)
- [x] Pantalla de consulta de postulaciones registradas
- [x] Persistencia en SQLite con Prisma
- [x] Pruebas automatizadas de las funciones de dominio (7 tests en Vitest)
- [ ] Autenticación con roles (no requerida en categoría Web Developer)
- [ ] Panel administrador completo (no requerido en categoría Web Developer)

## Requisitos técnicos
- Node.js 24 LTS
- npm 11+
- SQLite (incluido, no requiere instalación)

## Instalación y ejecución
```bash
npm install
cp .env.example .env
npx prisma db push
npm run db:seed
npm run dev
