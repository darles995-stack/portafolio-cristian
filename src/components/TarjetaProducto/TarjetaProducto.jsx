function TarjetaProducto({
  titulo,
  precio,
  precioAnterior,
  emoji,
  calificacion,
  opiniones,
  envioGratis
}) {

  const descuento = precioAnterior
    ? Math.round(
        ((precioAnterior - precio) / precioAnterior) * 100
      )
    : 0;

  const formatoPrecio = (valor) =>
    valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    });

  return (
    <div className="tarjeta">

      <span className="descuento">
        {descuento > 0 ? `-${descuento}%` : ""}
      </span>

      <div className="imagen-producto">
        {emoji}
      </div>

      <h3>{titulo}</h3>

      <div className="precios">
        <strong>{formatoPrecio(precio)}</strong>

        {precioAnterior && (
          <span className="precio-anterior">
            {formatoPrecio(precioAnterior)}
          </span>
        )}
      </div>

      <p>⭐ {calificacion} ({opiniones} opiniones)</p>

      {envioGratis && <p className="envio">🚚 Envío gratis</p>}

    </div>
  );
}

export default TarjetaProducto;