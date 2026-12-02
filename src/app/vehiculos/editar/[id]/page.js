"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabaseClient";

export default function EditarVehiculo() {
  const { id } = useParams();
  const router = useRouter();
  const supabase = createClient();

  const [cargando, setCargando] = useState(true);

  const [formulario, setFormulario] = useState({
    placa: "",
    tipo: "",
    marca: "",
    modelo: "",
    capacidad: "",
    estado: "Disponible",
  });

  useEffect(() => {
    obtenerVehiculo();
  }, [id]);

  async function obtenerVehiculo() {
    const { data, error } = await supabase
      .from("vehiculos")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      alert("No se pudo cargar el vehículo.");
      router.push("/vehiculos");
      return;
    }

    setFormulario({
      placa: data.placa || "",
      tipo: data.tipo || "",
      marca: data.marca || "",
      modelo: data.modelo || "",
      capacidad: data.capacidad || "",
      estado: data.estado || "Disponible",
    });

    setCargando(false);
  }

  function cambiarDato(e) {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  }

  async function actualizarVehiculo(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("vehiculos")
      .update({
        placa: formulario.placa,
        tipo: formulario.tipo,
        marca: formulario.marca,
        modelo: formulario.modelo,
        capacidad: formulario.capacidad,
        estado: formulario.estado,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      alert("No se pudo actualizar el vehículo.");
      return;
    }

    alert("Vehículo actualizado correctamente.");
    router.push("/vehiculos");
    router.refresh();
  }

  if (cargando) {
    return <main className="pagina">Cargando...</main>;
  }

  return (
    <main className="pagina">
      <div className="encabezadoFormulario">
        <h1>Editar Vehículo</h1>
        <p>Modifica la información del vehículo.</p>
      </div>

      <section className="formularioContenedor">
        <form
          className="formulario"
          onSubmit={actualizarVehiculo}
        >
          <div className="filaFormulario">
            <div className="campo">
              <label>Placa</label>
              <input
                name="placa"
                value={formulario.placa}
                onChange={cambiarDato}
                required
              />
            </div>

            <div className="campo">
              <label>Tipo</label>
              <select
                name="tipo"
                value={formulario.tipo}
                onChange={cambiarDato}
              >
                <option value="Camión">Camión</option>
                <option value="Camioneta">Camioneta</option>
                <option value="Tráiler">Tráiler</option>
                <option value="Van">Van</option>
              </select>
            </div>
          </div>

          <div className="filaFormulario">
            <div className="campo">
              <label>Marca</label>
              <input
                name="marca"
                value={formulario.marca}
                onChange={cambiarDato}
              />
            </div>

            <div className="campo">
              <label>Modelo</label>
              <input
                name="modelo"
                value={formulario.modelo}
                onChange={cambiarDato}
              />
            </div>
          </div>

          <div className="filaFormulario">
            <div className="campo">
              <label>Capacidad</label>
              <input
                name="capacidad"
                value={formulario.capacidad}
                onChange={cambiarDato}
              />
            </div>

            <div className="campo">
              <label>Estado</label>
              <select
                name="estado"
                value={formulario.estado}
                onChange={cambiarDato}
              >
                <option value="Disponible">Disponible</option>
                <option value="Asignado">Asignado</option>
                <option value="Mantenimiento">
                  Mantenimiento
                </option>
                <option value="Fuera de servicio">
                  Fuera de servicio
                </option>
              </select>
            </div>
          </div>

          <div className="botonesFormulario">
            <button
              type="button"
              className="botonCancelar"
              onClick={() => router.push("/vehiculos")}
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