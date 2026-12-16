import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const assets = 'C:/Users/Administrator/.cursor/projects/c-Users-Administrator-Downloads-rk-lifecare-2-module18/assets';
const outDir = 'public/visuals';
const jobs = [
  ['supply-form', 'Futuristic_Pharmaceutical_Lab_with_Teal_Molecular_-72cc9f7e-6eef-4109-bbb5-3d5b3cc1c07f.jpg', 'Conceptual laboratory with unbranded vials and a glass model, not an RK Life Care facility or product'],
  ['supply-lattice', 'Glowing_Cyan_Molecular_Lattice-1-59b211a5-ce7f-4ca3-856a-337aa6b256f0.jpg', 'Abstract glass-like lattice, not a verified chemical structure'],
  ['supply-cleanroom', 'Modern_Biotech_Cleanroom_Interior-2-24c96358-4721-43ad-bd87-c7fbe8ea371e.jpg', 'Conceptual cleanroom illustration, not a photograph of the Jhajjar facility'],
  ['supply-fill', 'p5-e234fae3-de53-41de-b569-452747a5bea0.jpg', 'Conceptual vial filling line, not a photograph of RK Life Care production'],
  ['supply-inspect', 'p7-314e6305-3cf3-4d15-a2b2-f86198cdcda6.jpg', 'Conceptual inspection illustration, not a photograph of RK Life Care staff or products'],
  ['supply-podium', 'p1-10382298-c42f-4f01-b7da-ea2fefae1fb3.jpg', 'Conceptual unbranded vials on a display, not marketed product packaging'],
  ['supply-vials', 'Futuristic_Teal_Pharmaceutical_Lab-4-2b3e7405-6ec2-4b7e-b5fb-a13b1db27636.jpg', 'Conceptual unbranded vials, not product photography'],
  ['supply-line', 'p3-be44b2a3-e24e-459c-9f94-c4dc997f1ebd.jpg', 'Conceptual production line, not a photograph of the RK Life Care facility'],
  ['supply-campus', 'Futuristic_Teal_Pharmaceutical_Facility-6-b7c12f45-3c0a-43c2-bc8e-148fe92f3426.jpg', 'Conceptual building illustration, not a photograph of the Jhajjar facility'],
  ['supply-dna', 'Glowing_DNA_Helix_in_a_Molecular_Lab-5-12ef0cf8-6d13-4cb1-ab15-62f365eeb284.jpg', 'Abstract helix illustration, not a verified genetic or chemical structure'],
  ['supply-composite', 'p2-a091f4b6-aae2-480c-8559-8ea6fa059b31.jpg', 'Conceptual laboratory and building illustration, not a photograph of RK Life Care'],
];
mkdirSync(outDir, { recursive: true });
const made = [];
for (const [name, file, alt] of jobs) {
  const input = path.join(assets, file);
  const sizes = [[1500, 1000, ''], [960, 640, '-960'], [480, 320, '-480']];
  for (const [w, h, suffix] of sizes) {
    const dest = path.join(outDir, `${name}${suffix}.webp`);
    await sharp(input).resize(w, h, { fit: 'cover', position: 'centre' }).webp({ quality: 78 }).toFile(dest);
    const bytes = readFileSync(dest);
    const url = `/visuals/${name}${suffix}.webp`;
    made.push({ name, url, dest, alt, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex'), w, h, master: suffix === '' });
  }
}
const manifestPath = 'docs/media-asset-manifest.json';
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const existing = new Set(manifest.assets.map((a) => a.path));
for (const item of made) {
  if (existing.has(item.url)) throw new Error('already registered ' + item.url);
  const family = `/visuals/${item.name}.webp`;
  manifest.assets.push({
    id: createHash('sha256').update(item.url).digest('hex').slice(0, 16),
    filename: path.basename(item.url),
    path: item.url,
    sourceClassification: 'Supplied conceptual illustration',
    aiGenerated: false,
    source: 'Supplied conceptual artwork, placed only where an existing visual was repeated',
    generationDescription: item.alt,
    intendedPage: null,
    intendedSection: item.name,
    intendedPlacement: item.name,
    width: item.w,
    height: item.h,
    bytes: item.bytes,
    altText: item.alt,
    desktopVariant: family,
    mobileVariants: [`/visuals/${item.name}-960.webp`, `/visuals/${item.name}-480.webp`],
    sha256: item.sha256,
    visualHash: null,
    usageStatus: 'source referenced',
    usage: [],
    sourceReferences: ['components/ScienceStudy.tsx', 'components/art-direction.ts', 'components/facility-media.ts'],
    license: 'Supplied conceptual asset; not company photography',
    generationStatus: 'supplied file converted to WebP',
    placementId: null,
    assignedComponent: null,
    optimizationStatus: 'WebP responsive family',
    integrationStatus: 'referenced from visual key ' + item.name,
    visualVerificationStatus: 'converted locally; not a photograph of RK Life Care',
  });
}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(JSON.stringify(made.map((m) => ({ url: m.url, bytes: m.bytes })), null, 2));
