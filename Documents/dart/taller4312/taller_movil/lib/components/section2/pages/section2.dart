import 'package:flutter/material.dart';
import '../components/product_card.dart';

/// Sección 2: Muestra los productos de la cafetería con estadísticas de ventas.
/// 
/// Contiene:
/// - Tab bar para cambiar entre 'Categorías' y 'Transacciones'
/// - Lista de productos con imagen, nombre y montos de ventas
/// - Indicador de cambio porcentual en las ventas
class Section2 extends StatefulWidget {
  const Section2({super.key});

  @override
  State<Section2> createState() => _Section2State();
}

class _Section2State extends State<Section2> {
  int _selectedTab = 0;

  // Imágenes de red para cada producto de la cafetería.
  // Reemplaza las URLs por rutas locales (Image.asset) si prefieres
  // usar imágenes propias en la carpeta assets/.
  static const List<Map<String, dynamic>> _products = [
    {
      'title': 'Café Americano',
      'todayAmount': '18.500',
      'totalAmount': '391.254,00',
      'percentage': 1.8,
      'isPositive': true,
      'imageUrl': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&q=80',
    },
    {
      'title': 'Capuchino',
      'todayAmount': '24.000',
      'totalAmount': '512.800,00',
      'percentage': 12.4,
      'isPositive': true,
      'imageUrl': 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&q=80',
    },
    {
      'title': 'Té Verde',
      'todayAmount': '9.000',
      'totalAmount': '87.300,00',
      'percentage': 5.2,
      'isPositive': true,
      'imageUrl': 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200&q=80',
    },
    {
      'title': 'Croissant',
      'todayAmount': '15.000',
      'totalAmount': '280.500,00',
      'percentage': 8.9,
      'isPositive': true,
      'imageUrl': 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&q=80',
    },
    {
      'title': 'Torta de Zanahoria',
      'todayAmount': '5.500',
      'totalAmount': '38.200,00',
      'percentage': 25.6,
      'isPositive': false,
      'imageUrl': 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=200&q=80',
    },
    {
      'title': 'Jugo Natural',
      'todayAmount': '12.000',
      'totalAmount': '176.400,00',
      'percentage': 3.1,
      'isPositive': false,
      'imageUrl': 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&q=80',
    },
  ];

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: 12),

        // Tab bar
        Container(
          margin: const EdgeInsets.symmetric(horizontal: 16),
          padding: const EdgeInsets.all(4),
          decoration: BoxDecoration(
            color: const Color(0xFFEAECF5),
            borderRadius: BorderRadius.circular(14),
          ),
          child: Row(
            children: [
              _buildTab('Categorías', 0),
              _buildTab('Transacciones', 1),
            ],
          ),
        ),

        const SizedBox(height: 14),

        // Ver todo
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Align(
            alignment: Alignment.centerRight,
            child: GestureDetector(
              onTap: () {},
              child: const Text(
                'Ver todo',
                style: TextStyle(
                  color: Color(0xFF3D5AF1),
                  fontWeight: FontWeight.w600,
                  fontSize: 14,
                ),
              ),
            ),
          ),
        ),

        const SizedBox(height: 8),

        // Lista de productos
        ..._products.map(
          (product) => ProductCard(
            title: product['title'] as String,
            todayAmount: product['todayAmount'] as String,
            totalAmount: product['totalAmount'] as String,
            percentage: product['percentage'] as double,
            isPositive: product['isPositive'] as bool,
            imageUrl: product['imageUrl'] as String,
          ),
        ),

        const SizedBox(height: 28),
      ],
    );
  }

  Widget _buildTab(String label, int index) {
    final bool isActive = _selectedTab == index;

    return Expanded(
      child: GestureDetector(
        onTap: () => setState(() => _selectedTab = index),
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          padding: const EdgeInsets.symmetric(vertical: 11),
          decoration: BoxDecoration(
            color: isActive ? Colors.white : Colors.transparent,
            borderRadius: BorderRadius.circular(10),
            boxShadow: isActive
                ? [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.07),
                      blurRadius: 8,
                      offset: const Offset(0, 2),
                    ),
                  ]
                : [],
          ),
          child: Text(
            label,
            textAlign: TextAlign.center,
            style: TextStyle(
              fontSize: 14,
              fontWeight: isActive ? FontWeight.bold : FontWeight.normal,
              color: isActive
                  ? const Color(0xFF1A1A2E)
                  : const Color(0xFF9E9E9E),
            ),
          ),
        ),
      ),
    );
  }
}