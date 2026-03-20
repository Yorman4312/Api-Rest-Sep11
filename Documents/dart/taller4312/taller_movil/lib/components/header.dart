import 'package:flutter/material.dart';

/// Widget que representa el encabezado de la aplicación.
///
/// Muestra un avatar del usuario, el nombre de la cafetería,
/// un ícono de notificaciones con badge y un menú de opciones.
class AppHeader extends StatelessWidget {
  const AppHeader({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      color: Colors.white,
      child: Row(
        children: [
          // Avatar: cuadrado redondeado con imagen local
          Container(
            width: 44,
            height: 44,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(12),
              color: const Color(0xFFE0E4FF),
            ),
            clipBehavior: Clip.hardEdge,
            child: Image.asset(
              'lib/assets/images/rostro_x.jpg',
              fit: BoxFit.cover,
              width: 44,
              height: 44,
              errorBuilder: (context, error, stackTrace) {
                // Fallback si la imagen no se encuentra
                return Container(
                  color: const Color(0xFFF5A623),
                  child: const Icon(
                    Icons.person,
                    color: Colors.white,
                    size: 26,
                  ),
                );
              },
            ),
          ),

          const SizedBox(width: 10),

          // Nombre de la cafetería
          const Text(
            'Cafetería Central',
            style: TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.bold,
              color: Color(0xFF1A1A2E),
            ),
          ),

          const Spacer(),

          // Ícono campana con badge rojo
          Stack(
            children: [
              Container(
                width: 40,
                height: 40,
                decoration: BoxDecoration(
                  border:
                      Border.all(color: const Color(0xFFE8EAF6), width: 1.5),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Icon(
                  Icons.notifications_outlined,
                  color: Color(0xFF1A1A2E),
                  size: 20,
                ),
              ),
              Positioned(
                right: 8,
                top: 8,
                child: Container(
                  width: 8,
                  height: 8,
                  decoration: const BoxDecoration(
                    color: Colors.red,
                    shape: BoxShape.circle,
                  ),
                ),
              ),
            ],
          ),

          const SizedBox(width: 10),

          // Más opciones
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              border: Border.all(color: const Color(0xFFE8EAF6), width: 1.5),
              borderRadius: BorderRadius.circular(10),
            ),
            child: const Icon(
              Icons.more_vert,
              color: Color(0xFF1A1A2E),
              size: 20,
            ),
          ),
        ],
      ),
    );
  }
}