# Generate clean, dimension-specific technical illustrations (no annotations).
# Rebuild with: uv run --with pillow python scripts/render-ubolt-images.py
from pathlib import Path
from PIL import Image,ImageDraw
import re
root=Path(__file__).resolve().parents[1]
src=(root/"shop.html").read_text(encoding="utf-8")
out=root/"assets/produkte/u-buegel";out.mkdir(exist_ok=True)
for id,m,w,l,g in re.findall(r'<option value="(\d+)" data-cent="\d+">M(\d+) · (\d+) × (\d+) mm · G (\d+) mm</option>',src):
 m,w,l,g=map(int,(m,w,l,g));sc=1300/(l+m);image=Image.new("RGB",(1500,1500),"white");d=ImageDraw.Draw(image)
 top=100;bottom=1400;outer=(w+2*m)*sc;left=(1500-outer)/2;right=left+outer;th=m*sc
 d.rounded_rectangle((left,top,right,bottom),radius=th*1.35,fill="#41474c")
 d.rounded_rectangle((left+2,top+2,right-2,bottom-2),radius=th*1.35-2,fill="#a9aeb3")
 d.rectangle((left,top,right,top+th*2),fill="#a9aeb3")
 d.rounded_rectangle((left+th,top-100,right-th,bottom-th),radius=th*.36,fill="white")
 for x in (left,right-th):
  d.line((x,top,x+th,top),fill="#51585f",width=3)
  for step in range(int(g*sc//8)):
   y=top+7+step*8;d.line((x+1,y,x+th-1,y-5),fill="#565e63",width=2)
 image.save(out/(id+".png"),optimize=True)
