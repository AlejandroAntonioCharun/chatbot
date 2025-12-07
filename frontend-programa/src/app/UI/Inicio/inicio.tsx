import { Link } from "react-router-dom";

export default function AcademicAssistant() {
  return (
    <div className="font-display bg-gradient-to-b from-[#fdfdfd] to-[#f1f1f1] text-[#111] min-h-screen flex flex-col">
      {/* 🔹 Encabezado */}
      <header className="flex items-center justify-between border-b border-gray-200 bg-white/70 backdrop-blur-md px-6 sm:px-10 py-4 shadow-sm">
        <div className="flex items-center gap-3 text-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            fill="currentColor"
            className="w-7 h-7"
          >
            <path d="M42.17 20.17 27.83 5.83c1.31 1.31.57 4.36-1.64 7.93-1.34 2.2-3.23 4.59-5.54 6.92-2.31 2.31-4.7 4.2-6.92 5.54-3.57 2.21-6.62 2.95-7.93 1.64L20.17 42.17c1.31 1.31 4.36.57 7.93-1.64 2.2-1.34 4.59-3.23 6.92-5.54 2.31-2.31 4.2-4.7 5.54-6.92 2.21-3.57 2.95-6.62 1.64-7.93Z" />
          </svg>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight">
            Asistente Académico de Datos
          </h2>
        </div>

        <div
          className="bg-center bg-no-repeat bg-cover rounded-full size-10 border border-gray-300 shadow-sm"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDngr7wtED-7K5Kn33lY09hBLk2wJnagdT9I-kVBRiW8X2qhlVlkI2jl2vA3vht--7vs0Wvn9ZNi5Ll5lkyD3K5oRBzqcGZvvGJ3iDfaosABRJlJg49eqzs7CAGAZXvl1FSFrg2Md65_qlqxRwqu4jxh3pOcq4xJ3sKgZLGzJpOo5t_GwHp46Ynl2f1IX_v-dtpxE_n2o1xX8IGzs8950vsqJoLls83GCLVVBYs1vL3xtesWCleZCtFtDdVp4ORLmBXunsomOe46ow')",
          }}
        ></div>
      </header>

      {/* 🔹 Contenido principal */}
      <main className="flex-1 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
        <div className="text-center max-w-2xl animate-fadeIn flex flex-col items-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#111] pb-4 leading-tight">
            Tu aliado inteligente para el análisis y gestión académica
          </h1>
          <p className="text-gray-600 text-lg mb-8">
            Pregúntame lo que necesites sobre tus datos, desempeño estudiantil o informes académicos.
          </p>

          {/* 🔗 Navegación con Link */}
          <Link
            to="/chat"
            className="inline-flex items-center justify-center h-12 px-8 bg-primary text-black font-semibold rounded-full hover:text-white hover:bg-black hover:scale-105 transition-all shadow-md"
          >
            Iniciar nueva conversación
          </Link>
        </div>
      </main>
    </div>
  );
}
