"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`¡Gracias por tu interés! Te contactaremos pronto a: ${email}`);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AcademicPro
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">
                Características
              </a>
              <a href="#benefits" className="text-gray-700 hover:text-blue-600 transition-colors">
                Beneficios
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-colors">
                Testimonios
              </a>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Comenzar
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              El Sistema Académico
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                del Futuro
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Gestiona tu institución educativa de manera eficiente con nuestra plataforma integral.
              Todo lo que necesitas en un solo lugar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-full hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                Solicitar Demo Gratis
              </button>
              <button className="px-8 py-4 bg-white text-gray-900 text-lg font-semibold rounded-full border-2 border-gray-300 hover:border-blue-600 hover:shadow-lg transition-all duration-300">
                Ver Video
              </button>
            </div>
          </div>
          
          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-gray-600 font-medium">Instituciones</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                50K+
              </div>
              <div className="text-gray-600 font-medium">Estudiantes</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                5K+
              </div>
              <div className="text-gray-600 font-medium">Profesores</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                99.9%
              </div>
              <div className="text-gray-600 font-medium">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Características Principales
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Todo lo que necesitas para gestionar tu institución educativa de manera eficiente
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl text-white font-bold">📚</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Gestión de Cursos</h3>
              <p className="text-gray-600 leading-relaxed">
                Crea, organiza y administra cursos con facilidad. Asigna profesores, horarios y recursos de manera intuitiva.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl text-white font-bold">👥</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Gestión de Estudiantes</h3>
              <p className="text-gray-600 leading-relaxed">
                Administra inscripciones, expedientes académicos y seguimiento del progreso estudiantil en tiempo real.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-r from-pink-600 to-red-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl text-white font-bold">📊</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Calificaciones</h3>
              <p className="text-gray-600 leading-relaxed">
                Sistema completo de calificaciones con reportes automáticos, promedios y análisis de rendimiento académico.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl text-white font-bold">📅</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Horarios Inteligentes</h3>
              <p className="text-gray-600 leading-relaxed">
                Genera horarios automáticamente evitando conflictos. Optimiza el uso de aulas y recursos disponibles.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl text-white font-bold">💬</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Comunicación</h3>
              <p className="text-gray-600 leading-relaxed">
                Mantén comunicación fluida entre profesores, estudiantes y padres con mensajería integrada y notificaciones.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl text-white font-bold">📈</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Reportes y Analytics</h3>
              <p className="text-gray-600 leading-relaxed">
                Obtén insights valiosos con reportes detallados y dashboards interactivos para tomar mejores decisiones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Beneficios para Todos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Una solución completa que beneficia a toda la comunidad educativa
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* For Students */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-white">🎓</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Para Estudiantes</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Acceso 24/7 a materiales de estudio</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Seguimiento de calificaciones en tiempo real</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Comunicación directa con profesores</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Notificaciones de tareas y eventos</span>
                </li>
              </ul>
            </div>

            {/* For Teachers */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-white">👨‍🏫</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Para Profesores</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Gestión simplificada de calificaciones</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Herramientas de evaluación integradas</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Análisis de rendimiento estudiantil</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Ahorro de tiempo en tareas administrativas</span>
                </li>
              </ul>
            </div>

            {/* For Administrators */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-600 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-white">💼</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Para Administradores</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-pink-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Control total de la institución</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Reportes ejecutivos detallados</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Optimización de recursos</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-600 mr-3 text-xl">✓</span>
                  <span className="text-gray-600">Toma de decisiones basada en datos</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Lo Que Dicen Nuestros Usuarios
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Miles de instituciones confían en nosotros para gestionar su educación
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl shadow-lg">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">
                  <span className="text-2xl">★★★★★</span>
                </div>
                <p className="text-gray-700 italic leading-relaxed">
                  "AcademicPro ha transformado completamente la manera en que gestionamos nuestra universidad. 
                  La eficiencia ha aumentado un 300%."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  MC
                </div>
                <div>
                  <div className="font-bold text-gray-900">María Contreras</div>
                  <div className="text-gray-600 text-sm">Directora, Universidad Central</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl shadow-lg">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">
                  <span className="text-2xl">★★★★★</span>
                </div>
                <p className="text-gray-700 italic leading-relaxed">
                  "Como profesor, ahora puedo dedicar más tiempo a enseñar y menos a tareas administrativas. 
                  Es simplemente increíble."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  JR
                </div>
                <div>
                  <div className="font-bold text-gray-900">Jorge Ramírez</div>
                  <div className="text-gray-600 text-sm">Profesor, Colegio San José</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-gradient-to-br from-pink-50 to-red-50 p-8 rounded-2xl shadow-lg">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">
                  <span className="text-2xl">★★★★★</span>
                </div>
                <p className="text-gray-700 italic leading-relaxed">
                  "Mis padres están encantados de poder ver mis calificaciones en tiempo real. 
                  La plataforma es muy fácil de usar."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  AL
                </div>
                <div>
                  <div className="font-bold text-gray-900">Ana López</div>
                  <div className="text-gray-600 text-sm">Estudiante, Instituto Técnico</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            ¿Listo para Transformar tu Institución?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Únete a las 500+ instituciones que ya están usando AcademicPro
          </p>
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/50"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Comenzar Gratis
              </button>
            </div>
          </form>
          <p className="text-blue-100 mt-6 text-sm">
            Sin tarjeta de crédito requerida • Configuración en 5 minutos
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                AcademicPro
              </h3>
              <p className="text-gray-400">
                La plataforma académica más completa para instituciones educativas modernas.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Producto</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Características</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Precios</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Seguridad</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Actualizaciones</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Empresa</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Carreras</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Soporte</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Centro de Ayuda</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Documentación</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">API</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Estado del Sistema</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 AcademicPro. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Privacidad</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Términos</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
