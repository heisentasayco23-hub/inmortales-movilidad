# Inmortales Movilidad Académica

## Problema
Los estudiantes de Ingeniería de Sistemas no tienen un lugar centralizado para encontrar convocatorias internacionales, comparar costos y verificar si cumplen los requisitos de ciclo y homologación antes de postular.

## Funcionalidades implementadas
- [x] Listado de convocatorias con filtros por país y nivel (filtros en URL)
- [x] Detalle de convocatoria con requisitos y costos estimados
- [x] Formulario de postulación con validación Zod en cliente y servidor
- [x] Regla de elegibilidad: ciclo mínimo y homologación ≥ 70%
- [x] Persistencia en SQLite con Prisma
- [x] Pruebas automatizadas de la función de dominio (Vitest)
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
