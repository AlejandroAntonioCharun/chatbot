import { useState } from "react";

export default function AcademicAssistant() {
  const [mensaje, setMensaje] = useState("");
  const [modoEntrenamiento, setModoEntrenamiento] = useState(false);
  const [conversacion, setConversacion] = useState([
    {
      remitente: "ia",
      texto: "¡Hola! Soy tu asistente académico. Puedes entrenarme o hacerme preguntas.",
    },
  ]);
  const [cargando, setCargando] = useState(false);

  // Alternar entre modo entrenamiento / consulta
  const toggleModo = () => setModoEntrenamiento((prev) => !prev);

  const enviarMensaje = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mensaje.trim()) return;

    const nuevoMensaje = { remitente: "usuario", texto: mensaje };
    setConversacion((prev) => [...prev, nuevoMensaje]);
    setMensaje("");
    setCargando(true);

    try {
      let endpoint = "";
      let body = {};

      // 🔹 Si el switch está activo -> entrenar
      if (modoEntrenamiento) {
        endpoint = "http://127.0.0.1:8000/api/v1/ia/train";
        body = { textos: [mensaje] };
      } else {
        // 🔹 Si está apagado -> consultar
        endpoint = "http://127.0.0.1:8000/api/v1/ia/ask";
        body = { prompt: mensaje };
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      let respuestaIA = "";
      if (modoEntrenamiento) {
        respuestaIA = data.ok
          ? "✅ Entrenamiento completado correctamente."
          : "❌ No se pudo entrenar el modelo.";
      } else {
        respuestaIA =
          data.response || "⚠️ No se pudo obtener respuesta del modelo.";
      }

      setConversacion((prev) => [
        ...prev,
        { remitente: "ia", texto: respuestaIA },
      ]);
    } catch (error) {
      console.error("Error al llamar al backend:", error);
      setConversacion((prev) => [
        ...prev,
        {
          remitente: "ia",
          texto:
            "❌ Error de conexión con el servidor. Revisa tu backend o la red.",
        },
      ]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="font-display bg-[#fff] text-[#000] min-h-screen flex flex-col">
      {/* 🔹 Encabezado con switch */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <i className="fa-solid fa-brain text-blue-600"></i>
          Asistente Académico
        </h2>

        {/* 🔁 Switch Modo */}
        <div className="flex items-center gap-2 text-sm">
          <span
            className={`font-medium ${
              modoEntrenamiento ? "text-gray-400" : "text-blue-600"
            }`}
          >
            Consultar
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={modoEntrenamiento}
              onChange={toggleModo}
              className="sr-only peer"
            />
            <div className="w-12 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-400 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
          <span
            className={`font-medium ${
              modoEntrenamiento ? "text-blue-600" : "text-gray-400"
            }`}
          >
            Entrenar
          </span>
        </div>
      </header>

      {/* 💬 Chat principal */}
      <div className="w-full max-w-3xl mx-auto flex flex-col h-full">
        {/* 🔹 Área de mensajes */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {conversacion.map((msg, index) => (
            <div
              key={index}
              className={`flex items-end gap-3 p-3 ${
                msg.remitente === "ia" ? "justify-start" : "justify-end"
              }`}
            >
              {msg.remitente === "ia" && (
                <div
                  className="bg-center bg-no-repeat bg-cover rounded-full w-8 h-8 border border-gray-200 shadow-sm"
                  style={{
                    backgroundImage:
                      "url('https://www.shutterstock.com/image-vector/generate-ai-artificial-intelligence-logo-600nw-2492648973.jpg')",
                  }}
                ></div>
              )}
              <div
                className={`px-4 py-2 rounded-2xl text-sm shadow-sm max-w-[80%] ${
                  msg.remitente === "ia"
                    ? "bg-blue-100 text-gray-800 rounded-bl-none"
                    : "bg-blue-600 text-white rounded-br-none"
                }`}
              >
                {msg.texto}
              </div>
            </div>
          ))}

          {cargando && (
            <div className="flex items-center gap-2 text-gray-500 text-sm animate-pulse">
              <i className="fa-solid fa-robot text-blue-500"></i>
              <span>
                {modoEntrenamiento
                  ? "Entrenando modelo..."
                  : "Escribiendo respuesta..."}
              </span>
            </div>
          )}
        </div>

        {/* 📤 Campo de entrada */}
        <form
          onSubmit={enviarMensaje}
          className="p-4 border-t border-gray-100 bg-white"
        >
          <div className="flex items-center bg-white border border-gray-200 rounded-full px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-400/50 transition-all duration-200">
            <input
              type="text"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder={
                modoEntrenamiento
                  ? "Escribe texto para entrenar el modelo..."
                  : "Haz una pregunta al modelo..."
              }
              className="flex-1 bg-transparent border-none focus:outline-none text-gray-800 placeholder-gray-400 px-3 text-base"
            />
            <button
              type="submit"
              disabled={cargando}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-150 shadow-sm disabled:opacity-50"
              title={modoEntrenamiento ? "Entrenar" : "Consultar"}
            >
              <i
                className={`fa-solid ${
                  modoEntrenamiento ? "fa-brain" : "fa-paper-plane"
                } text-sm`}
              ></i>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
