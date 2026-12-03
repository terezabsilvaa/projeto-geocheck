export function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  if (
    lat1 === null ||
    lon1 === null ||
    lat2 === null ||
    lon2 === null ||
    lat1 === undefined ||
    lon1 === undefined ||
    lat2 === undefined ||
    lon2 === undefined
  ) {
    return null;
  }

  const paraRadianos = (valor) => (valor * Math.PI) / 180;
  const raioTerraKm = 6371;

  const dLat = paraRadianos(lat2 - lat1);
  const dLon = paraRadianos(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(paraRadianos(lat1)) *
      Math.cos(paraRadianos(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return raioTerraKm * c;
}

export function formatarDistancia(distanciaKm) {
  if (distanciaKm === null || isNaN(distanciaKm)) {
    return 'Indisponível';
  }
  if (distanciaKm < 1) {
    const metros = Math.round(distanciaKm * 1000);
    return `${metros} m`;
  }
  return `${distanciaKm.toFixed(2)} km`;
}

export function formatarCoordenada(valor) {
  if (typeof valor !== 'number') return '0.00000';
  return valor.toFixed(5);
}