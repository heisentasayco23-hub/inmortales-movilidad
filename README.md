# Inmortales Movilidad Académica — UAI

## Problema
Los estudiantes de Ingeniería de Sistemas de la Universidad Autónoma de Ica no tienen un canal centralizado para encontrar convocatorias de movilidad académica internacional, comparar costos reales y verificar si cumplen los requisitos de ciclo y homologación antes de postular.

## Funcionalidades implementadas
- [x] Listado de convocatorias con filtros por país y nivel (filtros en URL compartible)
- [x] Detalle de convocatoria con requisitos, fechas y costos referenciales
- [x] Calculadora de costos totales en servidor (`/api/calculadora` + función pura)
- [x] Formulario de postulación con validación Zod en cliente y servidor
- [x] Semáforo de elegibilidad en tiempo real (ciclo mínimo + homologación ≥ 70%)
- [x] Pantalla de consulta de postulaciones registradas
- [x] Autenticación con cookie firmada HMAC-SHA256 y 2 roles (`estudiante`, `administrador`)
- [x] Panel de administrador protegido (`/admin`) con métricas y tabla de postulaciones
- [x] Identidad visual oficial UAI (azul `#0F3D91`, rojo `#C8102E`, plata `#B2B2B2`) y lema institucional
- [x] Accesibilidad: foco visible, `aria-live`, semáforo no dependiente solo del color, contraste WCAG
- [x] Persistencia en SQLite con Prisma
- [x] Pruebas automatizadas de dominio (7 tests en Vitest)
- [ ] CRUD completo de convocatorias desde el panel admin (no requerido en Web Developer)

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
