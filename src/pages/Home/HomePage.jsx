import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Stack,
  Card,
  CardContent,
  Chip,
} from "@mui/material";

import BoltIcon from "@mui/icons-material/Bolt";
import SchoolIcon from "@mui/icons-material/School";
import PeopleIcon from "@mui/icons-material/People";
import MenuBookIcon from "@mui/icons-material/MenuBook";

import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        background: "#0b1220",
        minHeight: "100vh",
        color: "white",
      }}
    >
      {/* HERO */}
      <Box
        sx={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.35), transparent 40%), radial-gradient(circle at 80% 0%, rgba(99,102,241,0.35), transparent 40%), #020617",
          py: { xs: 10, md: 16 },
        }}
      >
        <Container>
          <Grid container spacing={6} alignItems="center">

            {/* TEXTO */}
            <Grid item xs={12} md={6}>
              <Stack spacing={3}>

                <Chip
                  label="PLATAFORMA EDUCATIVA"
                  sx={{
                    width: "fit-content",
                    background: "rgba(255,255,255,0.08)",
                    color: "white",
                  }}
                />

                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "2.2rem", md: "3.2rem" },
                    lineHeight: 1.2,
                  }}
                >
                  EduAccess
                  <br />
                  Aprende sin límites
                </Typography>

                <Typography
                  sx={{
                    opacity: 0.75,
                    maxWidth: 520,
                    fontSize: "1.05rem",
                  }}
                >
                  Plataforma diseñada para centralizar recursos educativos,
                  mejorar el acceso a materiales de estudio y facilitar la
                  organización del aprendizaje de estudiantes.
                </Typography>

                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<BoltIcon />}
                    onClick={() => navigate("/dashboard")}
                  >
                    Ir al sistema
                  </Button>

                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      color: "white",
                      borderColor: "rgba(255,255,255,0.3)",
                    }}
                  >
                    Explorar
                  </Button>
                </Stack>
              </Stack>
            </Grid>

            {/* STATS CARD */}
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(12px)",
                  borderRadius: 4,
                  p: 2,
                }}
              >
                <CardContent>
                  <Typography variant="h6" mb={2}>
                    Métricas del sistema
                  </Typography>

                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <SensorCard
                        icon={<PeopleIcon />}
                        label="Usuarios"
                        value="1,200"
                        color="#1976d2"
                      />
                    </Grid>

                    <Grid item xs={4}>
                      <SensorCard
                        icon={<SchoolIcon />}
                        label="Cursos"
                        value="85"
                        color="#2e7d32"
                      />
                    </Grid>

                    <Grid item xs={4}>
                      <SensorCard
                        icon={<MenuBookIcon />}
                        label="Recursos"
                        value="500+"
                        color="#ed6c02"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FEATURES */}
      <Container sx={{ py: 10 }}>
        <Grid container spacing={4}>

          <Grid item xs={12} md={4}>
            <FeatureCard
              icon={<SchoolIcon sx={{ fontSize: 40 }} />}
              title="Aprendizaje centralizado"
              text="Todo el material educativo organizado en un solo lugar."
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <FeatureCard
              icon={<PeopleIcon sx={{ fontSize: 40 }} />}
              title="Acceso para estudiantes"
              text="Diseñado para facilitar la navegación y el acceso rápido."
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <FeatureCard
              icon={<MenuBookIcon sx={{ fontSize: 40 }} />}
              title="Recursos educativos"
              text="Material actualizado para mejorar el aprendizaje autónomo."
            />
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}

/* CARD ESTADÍSTICAS */
function SensorCard({ icon, label, value, color }) {
  return (
    <Card
      sx={{
        background: "rgba(255,255,255,0.04)",
        textAlign: "center",
        borderRadius: 3,
        borderTop: `3px solid ${color}`,
      }}
    >
      <CardContent>
        <Stack spacing={1} alignItems="center">
          <Box sx={{ color }}>{icon}</Box>

          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            {label}
          </Typography>

          <Typography variant="h6" fontWeight={600}>
            {value}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

/* FEATURE CARD */
function FeatureCard({ icon, title, text }) {
  return (
    <Card
      sx={{
        height: "100%",
        background: "rgba(255,255,255,0.04)",
        borderRadius: 4,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 8,
        },
      }}
    >
      <CardContent>
        <Stack spacing={2} alignItems="center" textAlign="center">
          {icon}
          <Typography variant="h6" fontWeight={600}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            {text}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}