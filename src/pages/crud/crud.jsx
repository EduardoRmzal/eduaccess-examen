import { useState } from "react";
import {
  Button,
  TextField,
  Typography,
  Card,
  CardContent,
  Grid,
  Divider,
} from "@mui/material";

export default function Crud() {
  const [nombre, setNombre] = useState("");
  const [puesto, setPuesto] = useState("");
  const [correo, setCorreo] = useState("");

  const [empleados, setEmpleados] = useState([]);
  const [editando, setEditando] = useState(false);
  const [indiceEditar, setIndiceEditar] = useState(null);

  const guardarEmpleado = () => {
    if (!nombre || !puesto || !correo) {
      alert("Todos los campos son obligatorios");
      return;
    }

    const nuevoEmpleado = { nombre, puesto, correo };

    if (editando) {
      const copia = [...empleados];
      copia[indiceEditar] = nuevoEmpleado;
      setEmpleados(copia);
      setEditando(false);
      setIndiceEditar(null);
    } else {
      setEmpleados([...empleados, nuevoEmpleado]);
    }

    setNombre("");
    setPuesto("");
    setCorreo("");
  };

  const eliminarEmpleado = (index) => {
    if (window.confirm("¿Deseas eliminar este empleado?")) {
      setEmpleados(empleados.filter((_, i) => i !== index));
    }
  };

  const editarEmpleado = (empleado, index) => {
    setNombre(empleado.nombre);
    setPuesto(empleado.puesto);
    setCorreo(empleado.correo);
    setEditando(true);
    setIndiceEditar(index);
  };

  return (
    <div style={{ padding: 30, background: "#f4f6f8", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Panel de Empleados
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" mb={3}>
        Gestión de personal EduAccess
      </Typography>

      <Grid container spacing={3}>
        
        {/* FORMULARIO */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" mb={2}>
              {editando ? "Editar empleado" : "Nuevo empleado"}
            </Typography>

            <TextField
              fullWidth
              label="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Puesto"
              value={puesto}
              onChange={(e) => setPuesto(e.target.value)}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Correo"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Button
              fullWidth
              variant="contained"
              onClick={guardarEmpleado}
            >
              {editando ? "Actualizar" : "Guardar"}
            </Button>
          </Card>
        </Grid>

        {/* LISTA */}
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" mb={2}>
              Lista de empleados
            </Typography>
            <Divider sx={{ mb: 2 }} />

            {empleados.length === 0 ? (
              <Typography color="text.secondary">
                No hay empleados registrados
              </Typography>
            ) : (
              empleados.map((empleado, index) => (
                <Card
                  key={index}
                  sx={{
                    mb: 2,
                    p: 2,
                    borderRadius: 3,
                    background: "#fafafa",
                  }}
                >
                  <Typography variant="h6">
                    {empleado.nombre}
                  </Typography>

                  <Typography color="text.secondary">
                    {empleado.puesto}
                  </Typography>

                  <Typography variant="body2" mb={2}>
                    {empleado.correo}
                  </Typography>

                  <Button
                    size="small"
                    variant="outlined"
                    sx={{ mr: 1 }}
                    onClick={() => editarEmpleado(empleado, index)}
                  >
                    Editar
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    variant="outlined"
                    onClick={() => eliminarEmpleado(index)}
                  >
                    Eliminar
                  </Button>
                </Card>
              ))
            )}
          </Card>
        </Grid>
      </Grid>
    </div>
  );
}