// --- Fragmento actualizado de App.jsx ---
import React, { useState } from 'react';
import logo from '../hospital psiquiatrico.JPEG'; // Asegúrate de colocar tu logo aquí

export default function App() {
  const [tipo, setTipo] = useState('soborno');
  const [anonimo, setAnonimo] = useState(true);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [nombreFuncionario, setNombreFuncionario] = useState('');
  const [cargoFuncionario, setCargoFuncionario] = useState('');
  const [area, setArea] = useState('');
  const [fechaActo, setFechaActo] = useState('');
  const [horaActo, setHoraActo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [passphrase, setPassphrase] = useState('');
  const [status, setStatus] = useState('inactivo');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('procesando');

    if (!descripcion.trim()) {
      alert('Escribe una descripción de la denuncia.');
      setStatus('inactivo');
      return;
    }

    const payload = {
      tipo,
      anonimo,
      reporter: anonimo ? null : { nombre, email, telefono },
      funcionario: {
        nombre: nombreFuncionario,
        cargo: cargoFuncionario,
        area,
      },
      fechaActo,
      horaActo,
      descripcion,
      submittedAt: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert('✅ Denuncia enviada correctamente.');
        setStatus('enviado');
      } else {
        alert('Error al enviar la denuncia.');
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      alert('Error de conexión al enviar.');
      setStatus('error');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* --- Encabezado con logo --- */}
      <header className="bg-blue-700 text-white py-6 shadow-md text-center flex flex-col items-center gap-2">
        <img src="/logo_hospital.png" alt="Logo Hospital" className="h-20 w-auto mb-2" />
        <h1 className="text-3xl font-bold tracking-wide">HOSPITAL NACIONAL PSIQUIÁTRICO</h1>
        <p className="text-sm text-blue-100">CANAL DE DENUNCIAS ANTISOBORNO</p>
        <p className="text-xs text-blue-200 italic">Comprometidos con la transparencia y la ética institucional</p>
      </header>

      <main className="p-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-semibold mb-2">Formulario de denuncia</h2>

          <form onSubmit={handleSubmit}>
            <label className="block mb-2 font-medium">Tipo de denuncia</label>
            <select value={tipo} onChange={e => setTipo(e.target.value)} className="w-full mb-4 p-3 border rounded-lg">
              <option value="soborno">Soborno</option>
              <option value="conflicto_interes">Conflicto de interés</option>
              <option value="cohecho">Cohecho</option>
              <option value="otro">Otro</option>
            </select>

            {/* Datos del denunciante */}
            <div className="flex items-center gap-4 mb-4">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={anonimo} onChange={e => setAnonimo(e.target.checked)} />
                <span className="text-sm">Enviar como anónimo</span>
              </label>
            </div>

            {!anonimo && (
              <div className="grid md:grid-cols-3 gap-3 mb-4">
                <input value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Nombre completo" className="p-3 border rounded-lg" />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Correo electrónico" className="p-3 border rounded-lg" />
                <input value={telefono} onChange={e => setTelefono(e.target.value)} placeholder="Teléfono" className="p-3 border rounded-lg" />
              </div>
            )}

            {/* Datos del funcionario */}
            <h3 className="font-medium mt-6 mb-2">Funcionario denunciado</h3>
            <div className="grid md:grid-cols-2 gap-3 mb-4">
              <input value={nombreFuncionario} onChange={e => setNombreFuncionario(e.target.value)} placeholder="Nombre del funcionario" className="p-3 border rounded-lg" />
              <input value={cargoFuncionario} onChange={e => setCargoFuncionario(e.target.value)} placeholder="Cargo del funcionario" className="p-3 border rounded-lg" />
            </div>

            <label className="block mb-2 font-medium">Área o departamento</label>
            <input value={area} onChange={e => setArea(e.target.value)} placeholder="Área donde ocurrió" className="w-full p-3 border rounded-lg mb-4" />

            {/* Fecha y hora */}
            <div className="grid md:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block mb-2 font-medium">Fecha del acto</label>
                <input type="date" value={fechaActo} onChange={e => setFechaActo(e.target.value)} className="w-full p-3 border rounded-lg" />
              </div>
              <div>
                <label className="block mb-2 font-medium">Hora del acto</label>
                <input type="time" value={horaActo} onChange={e => setHoraActo(e.target.value)} className="w-full p-3 border rounded-lg" />
              </div>
            </div>

            <label className="block mb-2 font-medium">Descripción</label>
            <textarea value={descripcion} onChange={e => setDescripcion(e.target.value)} required className="w-full p-3 border rounded-lg mb-4 min-h-[120px]" placeholder="Describe lo ocurrido..."></textarea>

            <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700">Enviar denuncia</button>
          </form>
        </div>
      </main>
    </div>
  );
}
