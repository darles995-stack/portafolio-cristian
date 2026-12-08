
import styles from "./TarjetaProducto.module.css";

interface TarjetaProductosProps {
  titulo: string;
  precio: number;
  precioAnterior?: number;
  emoji: string;
  calificacion: number;
  opiniones: number;
  envioGratis: boolean;
}

function TarjetaProductos({
  titulo,
  precio,
  precioAnterior,
  emoji,
  calificacion,
  opiniones,
  envioGratis,
}: TarjetaProductosProps) {

  // Calcular descuento
  const descuento = precioAnterior
    ? Math.round(
        ((precioAnterior - precio) / precioAnterior) * 100
      )
    : 0;

  // Formato de precio colombiano
  const formatoPrecio = (valor: number) =>
    valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    });

  return (
    <div className={styles.tarjeta}>

      {descuento > 0 && (
        <span className={styles.descuento}>
          -{descuento}%
        </span>
      )}

      <div className={styles.imagen}>
        {emoji}
      </div>

      <h3>{titulo}</h3>

      <div className={styles.precios}>
        <strong>{formatoPrecio(precio)}</strong>

        {precioAnterior && (
          <span className={styles.precioAnterior}>
            {formatoPrecio(precioAnterior)}
          </span>
        )}
      </div>

      <div className={styles.calificacion}>
        ⭐ {calificacion} ({opiniones} opiniones)
      </div>

      {envioGratis && (
        <p className={styles.envio}>
          🚚 Envío gratis
        </p>
      )}

    </div>
  );
}
export default TarjetaProducto
