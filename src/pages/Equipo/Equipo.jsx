import {
  Grid,
  Card,
  CardContent,
  Typography,
  CardMedia,
} from "@mui/material";

import PageContainer from "../../componets/commons/PageContairner";

export default function Equipo() {
  const integrantes = [
    {
      nombre: "Maria Isabel Martinez Lopez",
      matricula: "2022150480686",
      carrera: "Ingeniería en Sistemas Computacionales",
      correo: "isabel@eduaccess.com",
      rol: "Frontend",
      descripcion:
        "Encargada del diseño visual y desarrollo de componentes en React.",
      foto: "/img/isabel.jpeg",
    },

    {
      nombre: "Carlos Eduardo Ramirez Alcalde",
      matricula: "2022150480925",
      carrera: "Ingeniería en Sistemas Computacionales",
      correo: "carlos@eduaccess.com",
      rol: "Backend",
      descripcion:
        "Encargado de la lógica del sistema y validación de datos.",
      foto: "/img/carlos.jpeg",
    },

    {
      nombre: "Ivan Segundo Montiel",
      matricula: "20221504801011",
      carrera: "Ingeniería en Sistemas Computacionales",
      correo: "ivan@eduaccess.com",
      rol: "Base de Datos",
      descripcion:
        "Responsable de la estructura y administración de la base de datos.",
      foto: "/img/ivan.jpeg",
    },

    {
      nombre: "Emma Solis Gonzalez",
      matricula: "2022150480620",
      carrera: "Ingeniería en Sistemas Computacionales",
      correo: "emma@eduaccess.com",
      rol: "Documentación",
      descripcion:
        "Responsable de documentación, pruebas y apoyo en el desarrollo.",
      foto: "/img/emma.jpeg",
    },
  ];

  return (
    <PageContainer title="Equipo de trabajo">
      <Grid container spacing={3}>
        {integrantes.map((integrante, index) => (
          <Grid item xs={12} md={6} lg={4} key={index}>
            <Card sx={{ borderRadius: 3 }}>
              <CardMedia
                component="img"
                height="250"
                image={integrante.foto}
                alt={integrante.nombre}
              />

              <CardContent>
                <Typography variant="h6">
                  {integrante.nombre}
                </Typography>

                <Typography>
                  Matrícula: {integrante.matricula}
                </Typography>

                <Typography>
                  Carrera: {integrante.carrera}
                </Typography>

                <Typography>
                  Correo: {integrante.correo}
                </Typography>

                <Typography>
                  Rol: {integrante.rol}
                </Typography>

                <Typography sx={{ mt: 2 }}>
                  {integrante.descripcion}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  );
}