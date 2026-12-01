import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const key = process.env.PINATA_API_KEY;
const secret = process.env.PINATA_API_SECRET;
if (!key || !secret) throw new Error("Missing PINATA_API_KEY or PINATA_API_SECRET GitHub secrets.");

async function pinFile(filePath, name, mimeType) {
  const form = new FormData();
  form.append("file", new Blob([fs.readFileSync(filePath)], { type: mimeType }), name);
  form.append("pinataMetadata", JSON.stringify({ name: `VOID-GENESIS/${name}` }));
  form.append("pinataOptions", JSON.stringify({ cidVersion: 1 }));
  const response = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
    method: "POST",
    headers: { pinata_api_key: key, pinata_secret_api_key: secret },
    body: form
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body.IpfsHash) throw new Error(`Pinata upload failed for ${name}: HTTP ${response.status} ${JSON.stringify(body)}`);
  console.log(`Uploaded ${name}: ${body.IpfsHash}`);
  return body.IpfsHash;
}

const htmlPath = path.join(root, "media", "nebula-core-001.html");
const imagePath = path.join(root, "media", "void-genesis-cover-optimized.jpg");
if (!fs.existsSync(htmlPath) || !fs.existsSync(imagePath)) throw new Error("Required artwork files are missing.");

const [artworkCid, imageCid] = await Promise.all([
  pinFile(htmlPath, "nebula-core-001.html", "text/html"),
  pinFile(imagePath, "void-genesis-cover-optimized.jpg", "image/jpeg")
]);

const metadata = {
  name: "Nebula Core #001",
  description: "A singular interactive cosmic artifact from VØID — GENESIS. Nebula Core explores the turbulent boundary between stellar birth, ionized gas, and gravitational darkness. Explore the animated 3D artwork by orbiting and zooming.",
  image: `ipfs://${imageCid}`,
  animation_url: `ipfs://${artworkCid}`,
  attributes: [
    { trait_type: "Collection", value: "VØID — GENESIS" },
    { trait_type: "Artifact", value: "Nebula Core" },
    { trait_type: "Edition", value: "1/1" },
    { trait_type: "Medium", value: "Interactive 3D generative artwork" },
    { trait_type: "Interaction", value: "Orbit and zoom" },
    { trait_type: "Colorway", value: "Chromatic V3" }
  ],
  background_color: "030609"
};
const metadataPath = path.join(root, "metadata.generated.json");
fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2) + "\n");
const metadataCid = await pinFile(metadataPath, "metadata.json", "application/json");
console.log("IPFS_ARTWORK_CID=" + artworkCid);
console.log("IPFS_IMAGE_CID=" + imageCid);
console.log("IPFS_METADATA_CID=" + metadataCid);
console.log("TOKEN_URI=ipfs://" + metadataCid);
