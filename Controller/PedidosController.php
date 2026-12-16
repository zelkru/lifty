<?php
// Consulta de pedidos, detalle y cambio de estado
include_once __DIR__ . '/../Model/PedidosModel.php';
include_once __DIR__ . '/../Model/InventarioModel.php';
include_once __DIR__ . '/ConfigController.php';

// ---------- Estados ----------

// Trae los estados de pedido
function ConsultarEstadosPedido()
{
    static $estados = null;

    if ($estados === null) {
        $estados = array_column(ConsultarEstadosModel(1), 'Nombre');
    }
    return $estados;
}

// Dice a cuáles estados puede pasar un pedido
function TransicionesPedido($estadoActual)
{
    $transiciones = [
        'Pendiente' => ['Cancelado'],
        'Pagado'    => ['Enviado', 'Cancelado'],
        'Enviado'   => ['Entregado', 'Cancelado'],
        'Entregado' => [],
        'Cancelado' => []
    ];

    return array_values(array_intersect(ConsultarEstadosPedido(), $transiciones[$estadoActual] ?? []));
}

// El color de cada estado
function ClaseEstadoPedido($estado)
{
    $clases = ['Pendiente' => 'warning', 'Pagado' => 'info', 'Enviado' => 'primary', 'Entregado' => 'success', 'Cancelado' => 'danger'];
    return $clases[$estado] ?? 'secondary';
}

// ---------- Consultas ----------

// Nombres de los métodos para el filtro
function ConsultarNombresMetodosPago()
{
    return array_column(ConsultarMetodosPagoModel(0), 'Nombre');
}

// El administrador ve todos y el cliente solo los suyos
function ConsultarPedidos()
{
    return ConsultarPedidosModel(EsAdministrador() ? 0 : $_SESSION['ConsecutivoUsuario']);
}

// El cliente puede filtrar sus pedidos por estado
function ConsultarPedidosPorEstado($estado)
{
    $pedidos = ConsultarPedidos();
    if (EsAdministrador() || $estado == '') {
        return $pedidos;
    }
    return array_filter($pedidos, function ($pedidoActual) use ($estado) { return $pedidoActual['EstadoPedido'] == $estado; });
}

// Un cliente no puede ver el pedido de otro
function ConsultarPedido($consecutivo)
{
    $pedido = ConsultarPedidoModel($consecutivo);

    if ($pedido && (EsAdministrador() || $pedido['ConsecutivoUsuario'] == $_SESSION['ConsecutivoUsuario'])) {
        return $pedido;
    }
    return null;
}

// Productos del pedido
function ConsultarDetallePedido($consecutivo)
{
    return ConsultarDetallePedidoModel($consecutivo);
}

// ---------- Acciones del administrador ----------

// Cambia el estado, si ese cambio se permite
if (isset($_POST['btnCambiarEstadoPedido'])) {
    ValidarAdmin();

    $consecutivo = LeerEntero('txtConsecutivo');
    $nuevoEstado = LeerTexto('txtEstadoPedido');
    $pedido = ConsultarPedidoModel($consecutivo);
    $retorno = LeerTexto('txtRetorno') == 'detalle' ? 'order.php?id=' . $consecutivo : 'orders.php';

    if (!$pedido || !in_array($nuevoEstado, TransicionesPedido($pedido['EstadoPedido']))) {
        AsignarMensaje('Ese cambio de estado no es válido para el pedido.', 'danger');
    }
    else if (ActualizarEstadoPedidoModel($consecutivo, $nuevoEstado)) {
        AsignarMensaje('El pedido #' . $consecutivo . ' pasó a ' . $nuevoEstado . '.');
    }
    else {
        AsignarMensaje('No se pudo cambiar el estado del pedido.', 'danger');
    }

    Redirigir($retorno);
}
