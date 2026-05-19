import {
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Chip,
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
      color: "#1976d2", // azul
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
      color: "#2e7d32", // verde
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
      color: "#ed6c02", // naranja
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
      color: "#9c27b0", // morado
    },
  ];

  return (
    <PageContainer title="Equipo de trabajo">
      
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Nuestro Equipo
        </Typography>
        <Typography color="text.secondary">
          Conoce a las personas detrás del proyecto EduAccess
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {integrantes.map((integrante, index) => (
          <Grid item xs={12} md={6} lg={4} key={index}>
            <Card
              sx={{
                borderRadius: 4,
                p: 2,
                borderTop: `6px solid ${integrante.color}`,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 6,
                },
              }}
            >
              
              {/* HEADER */}
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Avatar
                  src={integrante.foto}
                  sx={{
                    width: 60,
                    height: 60,
                    mr: 2,
                    border: `2px solid ${integrante.color}`,
                  }}
                />

                <Box>
                  <Typography variant="h6">
                    {integrante.nombre}
                  </Typography>

                  <Chip
                    label={integrante.rol}
                    size="small"
                    sx={{
                      mt: 0.5,
                      backgroundColor: integrante.color,
                      color: "white",
                    }}
                  />
                </Box>
              </Box>

              <CardContent sx={{ p: 0 }}>
                <Typography variant="body2" color="text.secondary">
                  <b>Matrícula:</b> {integrante.matricula}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  <b>Carrera:</b> {integrante.carrera}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  <b>Correo:</b> {integrante.correo}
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