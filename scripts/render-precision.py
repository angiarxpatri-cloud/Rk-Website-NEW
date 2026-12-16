"""Original illustrative campaign artwork, not photography. Requires Pillow and CairoSVG."""
from pathlib import Path
from PIL import Image
import cairosvg, io, re, math
out=Path(__file__).resolve().parents[1]/'public/visuals'
base=(out/'signature-vials.svg').read_text()
defs=base[base.index('<defs>'):base.index('</defs>')+7]
# Remove all printed label text from the generic conceptual models.
defs=re.sub(r'<text\b[^>]*>.*?</text>','',defs,flags=re.S)
defs=defs.replace('#d9f4e2','#4c8067').replace('#f2fff1','#ffffff').replace('#082b1d','#497c64')
def save(name,svg):
 (out/(name+'.svg')).write_text(svg)
 im=Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svg.encode()))).convert('RGB')
 for w in [480,960,im.width]:
  target=im if w==im.width else im.resize((w,round(im.height*w/im.width)),Image.Resampling.LANCZOS)
  target.save(out/(name+('' if w==im.width else '-'+str(w))+'.webp'),'WEBP',quality=88 if w==im.width else 82,method=6)
head='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1500" height="1000" viewBox="0 0 1500 1000">'
extra='''<defs><linearGradient id="paper" x2="1" y2="1"><stop stop-color="#f7f9f2"/><stop offset=".5" stop-color="#e1eee0"/><stop offset="1" stop-color="#95bca4"/></linearGradient><radialGradient id="soft"><stop stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient><linearGradient id="ped" x2="0" y2="1"><stop stop-color="#bfd4c1"/><stop offset="1" stop-color="#698b77"/></linearGradient><radialGradient id="shadow"><stop stop-color="#163d2a" stop-opacity=".3"/><stop offset="1" stop-color="#163d2a" stop-opacity="0"/></radialGradient></defs>'''
svg=head+defs+extra+'''<rect width="1500" height="1000" fill="url(#paper)"/><ellipse cx="920" cy="350" rx="620" ry="580" fill="url(#soft)"/><g opacity=".24" fill="none" stroke="#40735a"><path d="M100 800 L1400 140 M130 860 L1430 200" stroke-dasharray="3 15"/><ellipse cx="880" cy="462" rx="455" ry="354" transform="rotate(-20 880 462)"/><ellipse cx="880" cy="462" rx="380" ry="300" transform="rotate(-20 880 462)"/></g><path d="M0 860 L1500 700 V1000 H0Z" fill="#d2e3d1"/><ellipse cx="900" cy="820" rx="540" ry="125" fill="url(#shadow)"/><path d="M390 800 V875 Q850 1010 1310 875 V800Z" fill="url(#ped)"/><ellipse cx="850" cy="800" rx="460" ry="94" fill="#e6eee2" stroke="#aec7b5" stroke-width="2"/><g transform="translate(1090 568) rotate(9) scale(.61)"><use xlink:href="#vial"/></g><g transform="translate(610 590) rotate(-17) scale(.69)"><use xlink:href="#vial"/></g><g transform="translate(862 445) rotate(-3) scale(1.08)"><use xlink:href="#vial"/></g><g fill="#f7fff7" stroke="#6f9e82" stroke-width="1.5" opacity=".7"><path d="M287 318 L365 204 L485 256 M365 204 L329 118 M1215 230 L1337 288 L1395 185" fill="none"/><circle cx="287" cy="318" r="9"/><circle cx="365" cy="204" r="15"/><circle cx="485" cy="256" r="10"/><circle cx="329" cy="118" r="7"/><circle cx="1215" cy="230" r="13"/><circle cx="1337" cy="288" r="10"/><circle cx="1395" cy="185" r="7"/></g></svg>'''
save('precision-studio',svg)
# A second composition, intentionally a conceptual, non-chemical network.
parts=[head,'''<defs><radialGradient id="field" cx="65%" cy="45%" r="75%"><stop stop-color="#315c44"/><stop offset="1" stop-color="#0b231a"/></radialGradient><radialGradient id="sphere" cx="30%" cy="25%" r="75%"><stop stop-color="#f5fff1"/><stop offset=".24" stop-color="#c5e9c4"/><stop offset=".65" stop-color="#6ca786"/><stop offset="1" stop-color="#163c29"/></radialGradient><linearGradient id="rod"><stop stop-color="#a4cbb0"/><stop offset=".5" stop-color="#d5ecce"/><stop offset="1" stop-color="#326d50"/></linearGradient></defs><rect width="1500" height="1000" fill="url(#field)"/>''']
pts=[(340,500,55),(590,310,90),(850,490,130),(1100,270,68),(1195,620,95),(780,780,65),(435,770,44)]
for a,b in [(0,1),(1,2),(2,3),(2,4),(2,5),(5,6),(6,0),(3,4)]:
 x,y,_=pts[a];xx,yy,_=pts[b];parts.append(f'<path d="M{x} {y} L{xx} {yy}" stroke="url(#rod)" stroke-width="22" stroke-linecap="round" opacity=".7"/>')
for x,y,r in pts:parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#sphere)" stroke="#9dc8ac" stroke-width="2"/><ellipse cx="{x-r*.27}" cy="{y-r*.33}" rx="{r*.25}" ry="{r*.10}" fill="#ffffff" opacity=".42" transform="rotate(-28 {x-r*.27} {y-r*.33})"/>')
parts.append('<g stroke="#94c2a0" stroke-width="1" opacity=".22" fill="none"><ellipse cx="780" cy="500" rx="600" ry="380" transform="rotate(-18 780 500)"/><ellipse cx="780" cy="500" rx="520" ry="320" transform="rotate(18 780 500)"/></g></svg>')
save('molecular-study',''.join(parts))
# Conceptual animal-health symbol with unbranded vial, no species/medical claims.
svg=head+defs+extra+'''<rect width="1500" height="1000" fill="url(#paper)"/><ellipse cx="1050" cy="480" rx="600" ry="520" fill="url(#soft)"/><g fill="#3b7753" opacity=".13" transform="translate(1040 465) rotate(-13)"><ellipse cx="-205" cy="-90" rx="84" ry="115" transform="rotate(-25 -205 -90)"/><ellipse cx="-70" cy="-205" rx="75" ry="116"/><ellipse cx="85" cy="-190" rx="75" ry="116"/><ellipse cx="218" cy="-65" rx="84" ry="115" transform="rotate(25 218 -65)"/><path d="M-210 186 Q-230 60 -80 3 Q0 -41 80 3 Q230 60 210 186 Q180 265 0 206 Q-180 265 -210 186Z"/></g><path d="M0 855 L1500 700 V1000 H0Z" fill="#d3e3d1"/><ellipse cx="520" cy="820" rx="360" ry="90" fill="url(#shadow)"/><g transform="translate(520 500) rotate(-8) scale(.92)"><use xlink:href="#vial"/></g><g transform="translate(775 635) rotate(8) scale(.55)"><use xlink:href="#vial"/></g></svg>'''
save('veterinary-study',svg)
