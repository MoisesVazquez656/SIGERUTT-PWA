"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabaseClient";

export default function EditarAsignacion() {
  const { id } = useParams();
  const router = useRouter();
  const supabase = createClient();

  const [rutas, setRutas] = useState([]);
  const [vehiculos, setVehiculos] = useState([]);
  const [operadores, setOperadores] = useState([]);

  const [cargando, setCargando] = useState(true);

  const [formulario, setFormulario] = useState({
    ruta_id: "",
    vehiculo_id: "",
    operador_id: "",
    fecha: "",
    hora: "",
    estado: "Programada",
  });

  useEffect(() => {
    cargarDatos();
  }, [id]);

  async function cargarDatos() {
    const [
      asignacion,
      rutasResultado,
      vehiculosResultado,
      operadoresResultado,
    ] = await Promise.all([
      supabase
        .from("asignaciones")
        .select("*")
        .eq("id", id)
        .single(),

      supabase
        .from("rutas")
        .select("id,nombre"),

      supabase
        .from("vehiculos")
        .select("id,placa"),

      supabase
        .from("operadores")
        .select("id,nombre"),
    ]);

    if (asignacion.error) {
      alert("No se pudo cargar la asignación.");
      router.push("/asignaciones");
      return;
    }

    setRutas(rutasResultado.data || []);
    setVehiculos(vehiculosResultado.data || []);
    setOperadores(operadoresResultado.data || []);

    const a = asignacion.data;

    setFormulario({
      ruta_id: String(a.ruta_id),
      vehiculo_id: String(a.vehiculo_id),
      operador_id: String(a.operador_id),
      fecha: a.fecha || "",
      hora: a.hora ? a.hora.substring(0, 5) : "",
      estado: a.estado || "Programada",
    });

    setCargando(false);
  }

  function cambiarDato(e) {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  }

  async function actualizarAsignacion(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("asignaciones")
      .update({
        ruta_id: Number(formulario.ruta_id),
        vehiculo_id: Number(formulario.vehiculo_id),
        operador_id: Number(formulario.operador_id),
        fecha: formulario.fecha,
        hora: formulario.hora || null,
        estado: formulario.estado,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      alert("No se pudo actualizar.");
      return;
    }

    alert("Asignación actualizada correctamente.");
    router.push("/asignaciones");
    router.refresh();
  }

  if (cargando) {
    return <main className="pagina">Cargando...</main>;
  }

  return (
    <main className="pagina">
      <div className="encabezadoFormulario">
        <h1>Editar Asignación</h1>
        <p>Modifica la asignación seleccionada.</p>
      </div>

      <section className="formularioContenedor">
        <form
          className="formulario"
          onSubmit={actualizarAsignacion}
        >
          <div className="campo">
            <label>Ruta</label>

            <select
              name="ruta_id"
              value={formulario.ruta_id}
              onChange={cambiarDato}
            >
              {rutas.map((ruta) => (
                <option
                  key={ruta.id}
                  value={ruta.id}
                >
                  {ruta.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="filaFormulario">
            <div className="campo">
              <label>Vehículo</label>

              <select
                name="vehiculo_id"
                value={formulario.vehiculo_id}
                onChange={cambiarDato}
              >
                {vehiculos.map((vehiculo) => (
                  <option
                    key={vehiculo.id}
                    value={vehiculo.id}
                  >
                    {vehiculo.placa}
                  </option>
                ))}
              </select>
            </div>

            <div className="campo">
              <label>Operador</label>

              <select
                name="operador_id"
                value={formulario.operador_id}
                onChange={cambiarDato}
              >
                {operadores.map((operador) => (
                  <option
                    key={operador.id}
                    value={operador.id}
                  >
                    {operador.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="filaFormulario">
            <div className="campo">
              <label>Fecha</label>

              <input
                type="date"
                name="fecha"
                value={formulario.fecha}
                onChange={cambiarDato}
              />
            </div>

            <div className="campo">
              <label>Hora</label>

              <input
                type="time"
                name="hora"
                value={formulario.hora}
                onChange={cambiarDato}
              />
            </div>
          </div>

          <div className="campo">
            <label>Estado</label>

            <select
              name="estado"
              value={formulario.estado}
              onChange={cambiarDato}
            >
              <option value="Programada">
                Programada
              </option>

              <option value="En ruta">
                En ruta
              </option>

              <option value="Finalizada">
                Finalizada
              </option>

              <option value="Cancelada">
                Cancelada
              </option>
            </select>
          </div>

          <div className="botonesFormulario">
            <button
              type="button"
              className="botonCancelar"
              onClick={() =>
                router.push("/asignaciones")
              }
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="botonGuardar"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}