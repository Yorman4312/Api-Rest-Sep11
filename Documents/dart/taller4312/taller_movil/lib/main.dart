import 'package:flutter/material.dart';
import 'package:taller_movil/components/header.dart';
import 'package:taller_movil/components/section1/pages/section1.dart';
import 'package:taller_movil/components/section2/pages/section2.dart';

/// Punto de entrada de la aplicación Flutter.
/// Inicializa y ejecuta la aplicación principal.
void main() {
  runApp(const MainApp());
}

/// Widget raíz de la aplicación.
/// 
/// Configura MaterialApp sin el banner de debug y define
/// la estructura general de la interfaz de usuario.
class MainApp extends StatelessWidget {
  const MainApp({super.key});

  @override
  Widget build(BuildContext context) {
    /// Configura MaterialApp como contenedor principal de la aplicación.
    /// - debugShowCheckedModeBanner: false elimina el banner de "DEBUG"
    /// - home: Define la pantalla principal con Scaffold
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Scaffold(
        /// Color de fondo gris claro personalizado
        backgroundColor: const Color(0xFFF4F6FA),
        body: SafeArea(
          /// SafeArea garantiza que el contenido no se superponga
          /// con barras del sistema (notificaciones, botones de navegación)
          child: SingleChildScrollView(
            /// SingleChildScrollView permite desplazamiento vertical
            /// cuando el contenido excede el altura de la pantalla
            child: Column(
              children: const [
                /// Encabezado con avatar, nombre y opciones
                AppHeader(),
                /// Sección 1: Resumen del presupuesto
                Section1(),
                /// Sección 2: Productos y estadísticas de ventas
                Section2(),
              ],
            ),
          ),
        ),
      ),
    );
  }
}