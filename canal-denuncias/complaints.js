// api/complaints.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const data = req.body;

    console.log("📩 Denuncia recibida:", data);

    // ✅ Aquí podrías guardar los datos o reenviarlos por correo.
    // Ejemplo simple: solo confirmar recepción
    return res.status(200).json({
      ok: true,
      recibido: true,
      fecha: new Date().toISOString(),
    });

  } catch (error) {
    console.error("❌ Error en handler:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}
