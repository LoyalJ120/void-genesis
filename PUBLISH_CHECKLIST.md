# Checklist de publicación — Nebula Core #001

## Obra
- [ ] Probar Chrome/Edge y Safari/Chrome móvil; rotación, zoom, animación y rendimiento.
- [ ] Probar en URL HTTPS pública y confirmar que no use rutas locales.
- [ ] Revisar accesibilidad y compatibilidad WebGL.

## Archivos
- [ ] Crear portada/preview final de alta calidad.
- [ ] Decidir si Three.js seguirá por CDN o se empaquetará localmente.
- [ ] Subir HTML y portada a IPFS; sustituir los CID de ejemplo en `metadata.json`.
- [ ] Subir metadata JSON y comprobar todas las URI públicas.

## Contrato y lanzamiento
- [ ] Compilar y ejecutar pruebas; revisar el contrato independientemente.
- [ ] Desplegar primero en Sepolia y verificar contrato y NFT.
- [ ] Confirmar renderizado de `animation_url` en OpenSea.
- [ ] Definir precio, descripción y comisiones/royalties si se desean.
- [ ] Mainnet solo tras aprobación expresa; nunca firmar ni gastar ETH sin ella.