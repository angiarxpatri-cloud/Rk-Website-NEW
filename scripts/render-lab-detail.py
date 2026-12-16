"""Original conceptual lab close-up; not a real facility or product photograph."""
from pathlib import Path
import cairosvg
from PIL import Image
from io import BytesIO
root=Path(__file__).resolve().parents[1]/'public/visuals'
# Deliberately illustrative glass chromatography / sample array, no instrument claims.
s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 1000"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#e5ede4"/><stop offset="1" stop-color="#456e5b"/></linearGradient><linearGradient id="glass"><stop stop-color="#294e40" stop-opacity=".74"/><stop offset=".17" stop-color="#d9f5e5" stop-opacity=".87"/><stop offset=".45" stop-color="#90b7a5" stop-opacity=".38"/><stop offset=".77" stop-color="#d8f0df" stop-opacity=".68"/><stop offset="1" stop-color="#204f3c" stop-opacity=".7"/></linearGradient><linearGradient id="steel"><stop stop-color="#4e665e"/><stop offset=".25" stop-color="#eef5ed"/><stop offset=".55" stop-color="#94ada0"/><stop offset=".83" stop-color="#e0e9df"/><stop offset="1" stop-color="#3d5d4c"/></linearGradient><radialGradient id="glow"><stop stop-color="#f8fff5" stop-opacity=".8"/><stop offset="1" stop-color="#e2f8e7" stop-opacity="0"/></radialGradient></defs><rect width="1500" height="1000" fill="url(#bg)"/><ellipse cx="710" cy="270" rx="680" ry="500" fill="url(#glow)"/><path d="M0 615 L1500 430 V1000 H0Z" fill="#a5baaa"/><path d="M0 780 L1500 595 V1000 H0Z" fill="#c9d8ca"/><g stroke="#e8f3e8" opacity=".6">'
for x in range(-400,1800,135):s+=f'<path d="M{x} 1000 L{x+900} 485"/>'
s+='</g><g transform="translate(110 135) rotate(-10 650 430)">'
for row in range(3):
 for col in range(5):
  x=col*230+row*37;y=280+row*150;scale=.74+row*.08
  s+=f'<g transform="translate({x} {y}) scale({scale})"><ellipse cx="102" cy="338" rx="106" ry="28" fill="#1e4235" opacity=".18"/><rect x="24" y="65" width="156" height="270" rx="36" fill="url(#glass)" stroke="#e3f3e6" stroke-width="3"/><ellipse cx="102" cy="319" rx="74" ry="14" fill="#b0d2ae" opacity=".8"/><path d="M36 247 Q102 260 168 247 V315 Q102 340 36 315Z" fill="#dce5c4" opacity=".78"/><rect x="36" y="136" width="132" height="83" rx="3" fill="#f2f5e9"/><path d="M37 203 H168 V219 H37Z" fill="#1e6040"/><rect x="46" y="27" width="112" height="65" rx="10" fill="url(#steel)"/><ellipse cx="102" cy="28" rx="56" ry="13" fill="#255942"/><path d="M44 103 V235" stroke="#f5fff4" stroke-width="7" opacity=".7" stroke-linecap="round"/><text x="102" y="171" fill="#315b46" font-family="sans-serif" font-size="12" text-anchor="middle" letter-spacing="3">SAMPLE</text><text x="102" y="186" fill="#315b46" font-family="sans-serif" font-size="8" text-anchor="middle">CONCEPT STUDY</text></g>'
s+='</g><path d="M0 0 H1500 V1000 H0Z" fill="none" stroke="#f0f7ef" stroke-opacity=".4" stroke-width="10"/></svg>'
(root/'lab-detail.svg').write_text(s)
im=Image.open(BytesIO(cairosvg.svg2png(bytestring=s.encode(),output_width=1500,output_height=1000))).convert('RGB');im.save(root/'lab-detail.webp',quality=86,method=6)
