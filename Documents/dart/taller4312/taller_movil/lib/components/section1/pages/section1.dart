import 'package:flutter/material.dart';
import '../components/cards.dart';

/// Sección 1: Muestra el resumen del presupuesto del usuario.
/// 
/// Contiene:
/// - Etiqueta 'Tu presupuesto'
/// - Monto total del presupuesto
/// - Tarjetas de ingresos y gastos del período actual
class Section1 extends StatelessWidget {
  const Section1({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(16, 16, 16, 8),
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: const Color.fromARGB(255, 99, 50, 15),
        borderRadius: BorderRadius.circular(24),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Etiqueta
          const Text(
            'Tu presupuesto',
            style: TextStyle(
              color: Colors.white70,
              fontSize: 14,
              fontWeight: FontWeight.w400,
            ),
          ),

          const SizedBox(height: 6),

          // Monto principal
          RichText(
            text: const TextSpan(
              children: [
                TextSpan(
                  text: '\$ ',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 22,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                TextSpan(
                  text: '2.868.000',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 38,
                    fontWeight: FontWeight.bold,
                    letterSpacing: -1,
                  ),
                ),
                TextSpan(
                  text: ',00',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 20,
                    fontWeight: FontWeight.w400,
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 28),

          // Card de Ingresos
          const BudgetCard(
            title: 'Ingresos',
            amount: '700.000,00',
            dateRange: 'Del 1 al 31 de enero',
            isIncome: true,
          ),

          const SizedBox(height: 12),

          // Card de Gastos
          const BudgetCard(
            title: 'Gastos',
            amount: '90.000,00',
            dateRange: 'Del 1 al 31 de enero',
            isIncome: false,
          ),
        ],
      ),
    );
  }
}