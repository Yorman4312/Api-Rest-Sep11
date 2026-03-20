import 'package:flutter/material.dart';

/// Widget que representa una tarjeta de presupuesto (ingreso o gasto).
/// 
/// Parámetros:
/// - [title]: Título de la tarjeta ('Ingresos' o 'Gastos')
/// - [amount]: Monto a mostrar
/// - [dateRange]: Rango de fechas del período
/// - [isIncome]: Indica si es un ingreso (true) o gasto (false)
class BudgetCard extends StatelessWidget {
  final String title;
  final String amount;
  final String dateRange;
  final bool isIncome;

  const BudgetCard({
    super.key,
    required this.title,
    required this.amount,
    required this.dateRange,
    required this.isIncome,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.18),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        children: [
          // Contenedor ícono flecha
          Container(
            width: 42,
            height: 42,
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(10),
            ),
            child: Icon(
              isIncome ? Icons.arrow_upward : Icons.arrow_downward,
              color: isIncome
                  ? const Color(0xFF00C48C)
                  : const Color(0xFFFF647C),
              size: 20,
            ),
          ),

          const SizedBox(width: 12),

          // Título
          Text(
            title,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 16,
              fontWeight: FontWeight.w500,
            ),
          ),

          const Spacer(),

          // Monto + rango de fechas
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              RichText(
                text: TextSpan(
                  children: [
                    const TextSpan(
                      text: '\$ ',
                      style: TextStyle(
                        color: Colors.white,
                        fontSize: 13,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                    TextSpan(
                      text: amount,
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 2),
              Text(
                dateRange,
                style: TextStyle(
                  color: Colors.white.withOpacity(0.7),
                  fontSize: 11,
                ),
              ),
            ],
          ),

          const SizedBox(width: 12),

          // Botón chevron
          Container(
            width: 32,
            height: 32,
            decoration: BoxDecoration(
              border: Border.all(
                color: Colors.white.withOpacity(0.5),
                width: 1.5,
              ),
              borderRadius: BorderRadius.circular(8),
            ),
            child: const Icon(
              Icons.chevron_right,
              color: Colors.white,
              size: 18,
            ),
          ),
        ],
      ),
    );
  }
}