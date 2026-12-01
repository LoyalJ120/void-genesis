# VØID — GENESIS | Nebula Core #001

Actualizado: 2026-12-01

## Publicado en GitHub
Repositorio: https://github.com/LoyalJ120/void-genesis

Incluye el HTML interactivo Three.js, metadata de ejemplo, contrato ERC-721, configuración de despliegue, proyecto Hardhat, pruebas, guías, checklist y workflow de GitHub Actions.

## Validaciones conocidas
- Sintaxis JavaScript de la configuración Hardhat y del archivo de pruebas: revisada con `node --check` antes de la carga.
- `package.json`: JSON válido.
- La instalación npm en el entorno de preparación falló por DNS `EAI_AGAIN` al resolver `registry.npmjs.org`; por ello no se pudo compilar Solidity ni ejecutar Hardhat localmente.
- GitHub Actions está configurado para compilar y probar en cada push/PR que afecte `contract-project/`. No declarar CI exitoso hasta comprobar un run verde.

## Pendiente
- Confirmar ejecución exitosa de CI (compilación y pruebas).
- Revisar la obra en navegador de escritorio y móvil; requiere WebGL e internet para cargar Three.js desde CDN.
- Crear portada final; subir HTML, portada y metadata a IPFS; reemplazar los CID de ejemplo.
- Desplegar y probar primero en Sepolia; comprobar metadata y render en OpenSea.
- Mainnet y acuñación real requieren autorización explícita posterior.

## Seguridad
El contrato no está auditado. No se han desplegado contratos, acuñado tokens, firmado transacciones ni gastado fondos. Nunca almacenar claves privadas o frases semilla en este repositorio.
