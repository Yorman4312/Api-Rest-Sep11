import 'package:flutter/material.dart';

/// Widget que representa una tarjeta de producto (bebida o comida de la cafetería).
/// 
/// Parámetros:
/// - [title]: Nombre del producto
/// - [todayAmount]: Monto vendido hoy
/// - [totalAmount]: Monto total vendido
/// - [percentage]: Porcentaje de cambio
/// - [isPositive]: Indica si el cambio es positivo (true) o negativo (false)
/// - [imageUrl]: URL de la imagen del producto
class ProductCard extends StatelessWidget {
  final String title;
  final String todayAmount;
  final String totalAmount;
  final double percentage;
  final bool isPositive;
  final String imageUrl;

  const ProductCard({
    super.key,
    required this.title,
    required this.todayAmount,
    required this.totalAmount,
    required this.percentage,
    required this.isPositive,
    required this.imageUrl,
  });

  @override
  Widget build(BuildContext context) {
    final Color accentColor = isPositive
        ? const Color(0xFF00C48C)
        : const Color(0xFFFF647C);

    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.04),
            blurRadius: 10,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Row(
        children: [
          // Contenedor de imagen
          Container(
            width: 54,
            height: 54,
            decoration: BoxDecoration(
              color: const Color(0xFFF0F2FF),
              borderRadius: BorderRadius.circular(14),
            ),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(14),
              child: Image.network(
                imageUrl,
                fit: BoxFit.cover,
                width: 54,
                height: 54,
                loadingBuilder: (context, child, loadingProgress) {
                  if (loadingProgress == null) return child;
                  return const Center(
                    child: SizedBox(
                      width: 20,
                      height: 20,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        color: Color(0xFF3D5AF1),
                      ),
                    ),
                  );
                },
                errorBuilder: (context, error, stackTrace) {
                  return const Icon(
                    Icons.image_not_supported_outlined,
                    color: Color(0xFF3D5AF1),
                    size: 26,
                  );
                },
              ),
            ),
          ),

          const SizedBox(width: 14),

          // Título + subtítulo + monto
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 16,
                    color: Color(0xFF1A1A2E),
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  '+ \$ $todayAmount Hoy',
                  style: const TextStyle(
                    color: Colors.grey,
                    fontSize: 12,
                  ),
                ),
                const SizedBox(height: 4),
                RichText(
                  text: TextSpan(
                    children: [
                      const TextSpan(
                        text: '\$ ',
                        style: TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w600,
                          color: Color(0xFF1A1A2E),
                        ),
                      ),
                      TextSpan(
                        text: totalAmount,
                        style: const TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.bold,
                          color: Color(0xFF1A1A2E),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // Badge de porcentaje
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 5),
            decoration: BoxDecoration(
              color: accentColor.withOpacity(0.1),
              borderRadius: BorderRadius.circular(8),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  isPositive ? Icons.arrow_upward : Icons.arrow_downward,
                  size: 12,
                  color: accentColor,
                ),
                const SizedBox(width: 2),
                Text(
                  '${percentage.toStringAsFixed(1)} %',
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.bold,
                    color: accentColor,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}