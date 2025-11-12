export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Sistema Académico
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-200">
              del Futuro
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Gestiona tu institución educativa de manera eficiente con nuestra plataforma integral. 
            Estudiantes, profesores y administradores conectados en un solo lugar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105">
              Comenzar Ahora
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
              Ver Demo
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Características Principales
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Todo lo que necesitas para gestionar tu institución educativa en una sola plataforma
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl font-bold text-white">📚</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Gestión de Cursos</h3>
              <p className="text-gray-600 leading-relaxed">
                Administra cursos, horarios, materiales y asignaciones de manera intuitiva y eficiente.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl font-bold text-white">👥</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Portal de Estudiantes</h3>
              <p className="text-gray-600 leading-relaxed">
                Los estudiantes acceden a calificaciones, tareas, horarios y recursos desde cualquier dispositivo.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl font-bold text-white">📊</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Reportes y Análisis</h3>
              <p className="text-gray-600 leading-relaxed">
                Genera reportes detallados y visualiza el rendimiento académico con gráficos interactivos.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl font-bold text-white">✉️</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Comunicación Integrada</h3>
              <p className="text-gray-600 leading-relaxed">
                Sistema de mensajería y notificaciones para mantener a todos conectados e informados.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl font-bold text-white">📅</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Calendario Académico</h3>
              <p className="text-gray-600 leading-relaxed">
                Planifica y visualiza eventos, exámenes, entregas y actividades en un calendario unificado.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl font-bold text-white">🔒</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Seguridad Avanzada</h3>
              <p className="text-gray-600 leading-relaxed">
                Protección de datos con encriptación, control de acceso y cumplimiento de normativas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Beneficios para Todos
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Una solución diseñada para satisfacer las necesidades de cada miembro de tu institución
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Students */}
            <div className="bg-white bg-opacity-10 backdrop-blur-lg p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="text-3xl">🎓</span>
                Estudiantes
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Acceso 24/7 a materiales y calificaciones</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Notificaciones de tareas y eventos</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Seguimiento de progreso académico</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Comunicación directa con profesores</span>
                </li>
              </ul>
            </div>

            {/* Teachers */}
            <div className="bg-white bg-opacity-10 backdrop-blur-lg p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="text-3xl">👨‍🏫</span>
                Profesores
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Gestión simplificada de calificaciones</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Creación y distribución de contenido</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Análisis de rendimiento estudiantil</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Automatización de tareas repetitivas</span>
                </li>
              </ul>
            </div>

            {/* Administrators */}
            <div className="bg-white bg-opacity-10 backdrop-blur-lg p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="text-3xl">💼</span>
                Administradores
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Control total de la institución</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Reportes y métricas en tiempo real</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Gestión de usuarios y permisos</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-300 text-xl mt-1">✓</span>
                  <span>Optimización de recursos</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Resultados que Hablan
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Miles de instituciones confían en nuestro sistema
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
                500+
              </div>
              <div className="text-gray-700 font-semibold text-lg">
                Instituciones
              </div>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
                50K+
              </div>
              <div className="text-gray-700 font-semibold text-lg">
                Estudiantes Activos
              </div>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 mb-2">
                98%
              </div>
              <div className="text-gray-700 font-semibold text-lg">
                Satisfacción
              </div>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl">
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-2">
                24/7
              </div>
              <div className="text-gray-700 font-semibold text-lg">
                Soporte Técnico
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Lo que Dicen Nuestros Usuarios
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Testimonios reales de instituciones que transformaron su gestión académica
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                &quot;Este sistema transformó completamente la manera en que gestionamos nuestra universidad. 
                La eficiencia aumentó un 80% y los estudiantes están más satisfechos que nunca.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  MC
                </div>
                <div>
                  <div className="font-bold text-gray-900">María Contreras</div>
                  <div className="text-gray-600 text-sm">Directora Académica</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "Como profesor, ahora puedo dedicar más tiempo a enseñar y menos a tareas administrativas. 
                La interfaz es intuitiva y mis estudiantes la adoran."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  JR
                </div>
                <div>
                  <div className="font-bold text-gray-900">Jorge Ramírez</div>
                  <div className="text-gray-600 text-sm">Profesor de Matemáticas</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "Finalmente puedo revisar mis calificaciones y tareas desde mi teléfono. 
                El sistema es rápido, moderno y fácil de usar. ¡Excelente!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  AS
                </div>
                <div>
                  <div className="font-bold text-gray-900">Ana Sánchez</div>
                  <div className="text-gray-600 text-sm">Estudiante de Ingeniería</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para Transformar tu Institución?
          </h2>
          <p className="text-xl text-purple-100 mb-8 leading-relaxed">
            Únete a cientos de instituciones que ya están disfrutando de una gestión académica moderna y eficiente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-white text-purple-600 rounded-lg font-semibold text-lg hover:bg-purple-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105">
              Solicitar Demo Gratuita
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300">
              Contactar Ventas
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <h3 className="text-white text-xl font-bold mb-4">Sistema Académico</h3>
              <p className="text-gray-400 leading-relaxed">
                La plataforma líder en gestión educativa para instituciones modernas.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-white font-semibold mb-4">Producto</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Características</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Precios</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Seguridad</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Actualizaciones</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreras</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-white font-semibold mb-4">Soporte</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Centro de Ayuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentación</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Estado del Sistema</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Sistema Académico. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Términos de Servicio
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Política de Privacidad
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
