"""Make a local equirectangular decorative land mask from Natural Earth low-res public-domain data.
Usage: python scripts/create-globe-texture.py /path/to/naturalearth_lowres.shp
Requires geopandas, Pillow, shapely. No network access required.
"""
from pathlib import Path
import sys
import geopandas as gpd
from PIL import Image, ImageDraw
from shapely.ops import unary_union
src=Path(sys.argv[1]); out=Path(__file__).resolve().parents[1]/'public/3d/earth-land.webp'
w,h=1024,512
im=Image.new('RGB',(w,h),'#174635');d=ImageDraw.Draw(im)
land=unary_union(gpd.read_file(src).geometry)
for poly in getattr(land,'geoms',[land]):
    def pts(coords): return [((180-x)/360*(w-1),(90-y)/180*(h-1)) for x,y in coords]
    d.polygon(pts(poly.exterior.coords),fill='#80a991')
    for ring in poly.interiors:d.polygon(pts(ring.coords),fill='#174635')
im.save(out,'WEBP',quality=91);print(out,out.stat().st_size)
