"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabaseClient";

export default function EditarOperador() {
  const { id } = useParams();
  const router = useRouter();
  const supabase = createClient();

  const [cargando, setCargando] = useState(true);

  const [formulario, setFormulario] = useState({
    nombre: "",
    licencia: "",
    telefono: "",
    correo: "",
    estado: "Disponible",
  });

  useEffect(() => {
    obtenerOperador();
  }, [id]);

  async function obtenerOperador() {
    const { data, error } = await supabase
      .from("operadores")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      alert("No se pudo cargar el operador.");
      router.push("/operadores");
      return;
    }

    setFormulario({
      nombre: data.nombre || "",
      licencia: data.licencia || "",
      telefono: data.telefono || "",
      correo: data.correo || "",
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

  async function actualizarOperador(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("operadores")
      .update({
        nombre: formulario.nombre,
        licencia: formulario.licencia,
        telefono: formulario.telefono,
        correo: formulario.correo,
        estado: formulario.estado,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      alert("No se pudo actualizar el operador.");
      return;
    }

    alert("Operador actualizado correctamente.");
    router.push("/operadores");
    router.refresh();
  }

  if (cargando) {
    return <main className="pagina">Cargando...</main>;
  }

  return (
    <main className="pagina">
      <div className="encabezadoFormulario">
        <h1>Editar Operador</h1>
        <p>Modifica la información del operador.</p>
      </div>

      <section className="formularioContenedor">
        <form
          className="formulario"
          onSubmit={actualizarOperador}
        >
          <div className="campo">
            <label>Nombre</label>
            <input
              name="nombre"
              value={formulario.nombre}
              onChange={cambiarDato}
              required
            />
          </div>

          <div className="filaFormulario">
            <div className="campo">
              <label>Licencia</label>
              <input
                name="licencia"
                value={formulario.licencia}
                onChange={cambiarDato}
                required
              />
            </div>

            <div className="campo">
              <label>Teléfono</label>
              <input
                name="telefono"
                value={formulario.telefono}
                onChange={cambiarDato}
              />
            </div>
          </div>

          <div className="filaFormulario">
            <div className="campo">
              <label>Correo</label>
              <input
                type="email"
                name="correo"
                value={formulario.correo}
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
                <option value="Descanso">Descanso</option>
                <option value="Inactivo">Inactivo</option>
              </select>
            </div>
          </div>

          <div className="botonesFormulario">
            <button
              type="button"
              className="botonCancelar"
              onClick={() => router.push("/operadores")}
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