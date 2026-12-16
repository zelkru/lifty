<?php
// Los números del panel y los reportes
include_once __DIR__ . '/../Model/ReportesModel.php';
include_once __DIR__ . '/ConfigController.php';

// Trae los totales del sistema
function ConsultarResumen()
{
    return ConsultarResumenModel();
}

// Arma las tarjetas del panel
function ConsultarTarjetasResumen()
{
    $resumen = ConsultarResumen();
    return [
        ['ti-coin', 'Ventas', Dinero($resumen['Ventas'] ?? 0)],
        ['ti-receipt', 'Pedidos', $resumen['Pedidos'] ?? 0],
        ['ti-clock', 'Pendientes', $resumen['PedidosPendientes'] ?? 0],
        ['ti-package', 'Productos activos', $resumen['Productos'] ?? 0],
        ['ti-stack-2', 'Unidades en stock', $resumen['UnidadesStock'] ?? 0],
        ['ti-users', 'Clientes', $resumen['Clientes'] ?? 0]
    ];
}

// Trae cuántos pedidos hay en cada estado
function ReportePedidosPorEstado()
{
    return ReportePedidosPorEstadoModel();
}

// Trae los productos con 5 unidades o menos
function ReporteStockBajo()
{
    return ReporteStockBajoModel(UMBRAL_STOCK_BAJO);
}
