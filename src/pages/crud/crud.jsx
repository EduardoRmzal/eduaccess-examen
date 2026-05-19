import { useState } from "react";

import {
  Button,
  TextField,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

export default function Crud() {

  const [nombre, setNombre] = useState("");
  const [puesto, setPuesto] = useState("");
  const [correo, setCorreo] = useState("");

  const [empleados, setEmpleados] = useState([]);

  const [editando, setEditando] = useState(false);

  const [indiceEditar, setIndiceEditar] =
    useState(null);

  const guardarEmpleado = () => {

    if (
      nombre === "" ||
      puesto === "" ||
      correo === ""
    ) {
      alert("Todos los campos son obligatorios");
      return;
    }

    const nuevoEmpleado = {
      nombre,
      puesto,
      correo,
    };

    // EDITAR
    if (editando) {

      const copia = [...empleados];

      copia[indiceEditar] = nuevoEmpleado;

      setEmpleados(copia);

      setEditando(false);

      setIndiceEditar(null);

    } else {

      // CREAR
      setEmpleados([
        ...empleados,
        nuevoEmpleado,
      ]);

    }

    setNombre("");
    setPuesto("");
    setCorreo("");

  };

  // ELIMINAR
  const eliminarEmpleado = (index) => {

    const confirmar = window.confirm(
      "¿Deseas eliminar este empleado?"
    );

    if (confirmar) {

      const nuevosEmpleados =
        empleados.filter(
          (_, i) => i !== index
        );

      setEmpleados(nuevosEmpleados);

    }

  };

  // EDITAR
  const editarEmpleado = (
    empleado,
    index
  ) => {

    setNombre(empleado.nombre);

    setPuesto(empleado.puesto);

    setCorreo(empleado.correo);

    setEditando(true);

    setIndiceEditar(index);

  };

  return (

    <div style={{ padding: "20px" }}>

      <Typography variant="h3" mb={3}>
        Empleados EduAccess
      </Typography>
<Typography variant="h5" mb={3}>
        Registra nuevo empleado
      </Typography>
      <Card sx={{ p: 3, mb: 4 }}>

        <TextField
          fullWidth
          label="Nombre"
          value={nombre}
          onChange={(e) =>
            setNombre(e.target.value)
          }
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Puesto"
          value={puesto}
          onChange={(e) =>
            setPuesto(e.target.value)
          }
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Correo"
          value={correo}
          onChange={(e) =>
            setCorreo(e.target.value)
          }
          sx={{ mb: 2 }}
        />

        <Button
          variant="contained"
          onClick={guardarEmpleado}
        >

          {editando
            ? "Actualizar"
            : "Guardar"}

        </Button>

      </Card>

      {empleados.map((empleado, index) => (

        <Card
          key={index}
          sx={{ mb: 2 }}
        >

          <CardContent>

            <Typography variant="h6">
              {empleado.nombre}
            </Typography>

            <Typography>
              Puesto: {empleado.puesto}
            </Typography>

            <Typography>
              Correo: {empleado.correo}
            </Typography>

            <Button
              variant="contained"
              sx={{ mt: 2, mr: 2 }}
              onClick={() =>
                editarEmpleado(
                  empleado,
                  index
                )
              }
            >
              Editar
            </Button>

            <Button
              color="error"
              variant="contained"
              sx={{ mt: 2 }}
              onClick={() =>
                eliminarEmpleado(index)
              }
            >
              Eliminar
            </Button>

          </CardContent>

        </Card>

      ))}

    </div>

  );

}