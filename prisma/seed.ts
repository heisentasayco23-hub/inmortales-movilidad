import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.postulacion.deleteMany();
  await prisma.homologacion.deleteMany();
  await prisma.convocatoria.deleteMany();
  await prisma.costoReferencia.deleteMany();
  await prisma.universidad.deleteMany();
  await prisma.pais.deleteMany();
  await prisma.usuario.deleteMany();

  const espana = await prisma.pais.create({
    data: { nombre: "España", moneda: "EUR" },
  });
  const mexico = await prisma.pais.create({
    data: { nombre: "México", moneda: "MXN" },
  });
  const argentina = await prisma.pais.create({
    data: { nombre: "Argentina", moneda: "ARS" },
  });

  const uMadrid = await prisma.universidad.create({
    data: { nombre: "Universidad Complutense de Madrid", paisId: espana.id },
  });
  const uBarcelona = await prisma.universidad.create({
    data: { nombre: "Universidad de Barcelona", paisId: espana.id },
  });
  const uNAM = await prisma.universidad.create({
    data: { nombre: "UNAM", paisId: mexico.id },
  });
  const uBA = await prisma.universidad.create({
    data: { nombre: "Universidad de Buenos Aires", paisId: argentina.id },
  });

  await prisma.convocatoria.createMany({
    data: [
      {
        universidadId: uMadrid.id,
        semestre: "marzo",
        nivel: "pregrado",
        cicloMinimo: 6,
        fechaInicio: new Date("2026-03-01"),
        fechaFin: new Date("2026-07-30"),
        vacantes: 15,
      },
      {
        universidadId: uBarcelona.id,
        semestre: "julio",
        nivel: "pregrado",
        cicloMinimo: 5,
        fechaInicio: new Date("2026-07-01"),
        fechaFin: new Date("2026-11-30"),
        vacantes: 10,
      },
      {
        universidadId: uNAM.id,
        semestre: "marzo",
        nivel: "pregrado",
        cicloMinimo: 7,
        fechaInicio: new Date("2026-03-15"),
        fechaFin: new Date("2026-08-15"),
        vacantes: 20,
      },
      {
        universidadId: uBA.id,
        semestre: "julio",
        nivel: "posgrado",
        cicloMinimo: 8,
        fechaInicio: new Date("2026-07-10"),
        fechaFin: new Date("2026-12-10"),
        vacantes: 8,
      },
    ],
  });

  await prisma.costoReferencia.createMany({
    data: [
      {
        paisId: espana.id,
        ciudad: "Madrid",
        pasajeMin: 800,
        pasajeMax: 1200,
        alojamientoMes: 600,
        alimentacionMes: 300,
        visa: 80,
        seguro: 50,
      },
      {
        paisId: mexico.id,
        ciudad: "Ciudad de México",
        pasajeMin: 500,
        pasajeMax: 900,
        alojamientoMes: 400,
        alimentacionMes: 200,
        visa: 40,
        seguro: 30,
      },
      {
        paisId: argentina.id,
        ciudad: "Buenos Aires",
        pasajeMin: 600,
        pasajeMax: 1000,
        alojamientoMes: 350,
        alimentacionMes: 180,
        visa: 0,
        seguro: 25,
      },
    ],
  });

  await prisma.homologacion.createMany({
    data: [
      { universidadId: uMadrid.id, carrera: "Ingeniería de Sistemas", porcentaje: 85 },
      { universidadId: uBarcelona.id, carrera: "Ingeniería de Sistemas", porcentaje: 72 },
      { universidadId: uNAM.id, carrera: "Ingeniería de Sistemas", porcentaje: 65 },
      { universidadId: uBA.id, carrera: "Ingeniería de Sistemas", porcentaje: 78 },
    ],
  });

  await prisma.usuario.createMany({
    data: [
      { correo: "estudiante@uai.edu.pe", rol: "estudiante", nombre: "Estudiante Demo" },
      { correo: "admin@uai.edu.pe", rol: "administrador", nombre: "Admin Demo" },
    ],
  });

  console.log("Seed completado: 3 países, 4 universidades, 4 convocatorias, 2 usuarios");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
