"""Original procedural optical study (not actual product photography). NumPy, Numba, Pillow."""
from pathlib import Path
import math,numpy as np
from numba import njit,prange
from PIL import Image,ImageFilter,ImageEnhance
OUT=Path(__file__).resolve().parents[1]/'public/visuals'
def scene(layout):
 out=[]
 for x,z,s in layout:
  def profile(p,m,sign=1):
   for (y,r),(yy,rr) in zip(p,p[1:]):out.append([x,z,y*s,yy*s,r*s,rr*s,m,sign])
  profile([(.04,.45),(.10,.57),(.20,.60),(1.71,.60),(1.83,.57),(2.02,.32),(2.26,.29)],1)
  profile([(.13,.43),(.20,.53),(1.69,.53),(1.79,.50),(2.02,.25),(2.26,.23)],1,-1)
  profile([(2.08,.34),(2.10,.38),(2.36,.38),(2.40,.35)],2)
  profile([(2.40,.35),(2.43,.35),(2.45,.31)],3)
  profile([(.18,.52),(.32,.52),(.40,.49)],4)
  out.extend([[x,z,.04*s,.04*s,.45*s,0,1,-1],[x,z,.13*s,.13*s,.43*s,0,1,1],[x,z,2.45*s,2.45*s,.31*s,0,3,1],[x,z,.40*s,.40*s,.49*s,0,4,1]])
 return np.array(out,np.float64)
@njit
def norm(x):return x/(np.sqrt(np.dot(x,x))+1e-12)
@njit
def hit(o,d,seg):
 closest=1e8;n=np.zeros(3);mat=0
 if d[1]<-1e-7:
  t=-o[1]/d[1]
  if t>1e-4:closest=t;n=np.array([0.,1.,0.]);mat=5
 for j in range(len(seg)):
  x,z,y0,y1,r0,r1,m,sign=seg[j];ox=o[0]-x;oz=o[2]-z
  if abs(y1-y0)<1e-8:
   if abs(d[1])<1e-8:continue
   t=(y0-o[1])/d[1]
   if t>1e-4 and t<closest and (ox+t*d[0])**2+(oz+t*d[2])**2<r0*r0:closest=t;n=np.array([0.,sign,0.]);mat=int(m)
   continue
  k=(r1-r0)/(y1-y0);r=r0+k*(o[1]-y0);rd=k*d[1];a=d[0]**2+d[2]**2-rd*rd;b=2*(ox*d[0]+oz*d[2]-r*rd);c=ox*ox+oz*oz-r*r
  disc=b*b-4*a*c
  if disc<0 or abs(a)<1e-10:continue
  t1=(-b-np.sqrt(disc))/(2*a);t2=(-b+np.sqrt(disc))/(2*a)
  for t in (t1,t2):
   y=o[1]+t*d[1]
   if t>1e-4 and t<closest and y>=y0 and y<=y1:
    rr=r0+k*(y-y0);n=norm(np.array([ox+t*d[0],-k*rr,oz+t*d[2]]))*sign;closest=t;mat=int(m)
 return closest,n,mat
@njit
def env(d):
 val=np.array([.30,.45,.35])*(.65+.35*max(0.,d[1]))
 val*=1-.68*max(0.,np.dot(d,norm(np.array([.92,.0,-.38]))))**8
 for axis,sharp,strength in ((np.array([-.66,.35,.65]),10.,2.6),(np.array([.77,.38,.47]),22.,2.),(np.array([.05,.98,-.13]),8.,1.1),(np.array([-.90,.07,-.43]),45.,1.3)):
  val+=max(0.,np.dot(d,norm(axis)))**sharp*strength*np.array([1.,1.,.98])
 return val
@njit
def trace(o,d,seg,layout):
 throughput=np.ones(3);col=np.zeros(3)
 for step in range(12):
  t,n,m=hit(o,d,seg)
  if m==0:
   # Seamless matte studio cyclorama for direct camera rays; reflections retain softboxes.
   col+=throughput*(np.array([.95,1.02,.94])*(.84+.14*max(0.,d[1])) if step==0 else env(d));break
  p=o+t*d
  if m==5:
   sh=1.
   for j in range(len(layout)):
    x,z,s=layout[j];dx=p[0]-x-.20*s;dz=p[2]-z+.14*s
    sh*=1-.42*np.exp(-(dx*dx/(.65*s)**2+dz*dz/(.64*s)**2))
   tone=.84+.13*np.exp(-((p[0]+1.)**2+(p[2]+2.)**2)/25.)
   col+=throughput*np.array([.95,1.02,.94])*sh*tone;break
  facing=np.dot(d,n)<0;nn=n if facing else -n;cosi=max(0.,-np.dot(d,nn));ref=d+2*cosi*nn
  if m==1:
   eta=1/1.46 if facing else 1.46;f=.065+.935*(1-cosi)**5;k=1-eta*eta*(1-cosi*cosi)
   if k<0:d=ref;o=p+nn*.0005
   else:
    col+=throughput*env(ref)*f;throughput*=np.array([.94,.99,.955])*(1-f);d=norm(eta*d+(eta*cosi-np.sqrt(k))*nn);o=p-nn*.0005
   continue
  if m==2:col+=throughput*env(ref)*np.array([.70,.76,.72])*(.89+.11*np.cos(math.atan2(n[2],n[0])*83));break
  if m==3:col+=throughput*(np.array([.005,.095,.024])*(.6+.6*cosi)+env(ref)*.045);break
  if m==4:col+=throughput*np.array([.92,.93,.83])*(.65+.35*cosi);break
 return col
@njit(parallel=True)
def render(w,h,seg,layout,cam,target,fov):
 out=np.zeros((h,w,3));forward=norm(target-cam);right=norm(np.cross(forward,np.array([0.,1.,0.])));up=np.cross(right,forward);scale=math.tan(fov*math.pi/360)
 for y in prange(h):
  for x in range(w):
   c=np.zeros(3)
   for sx,sy in ((.25,.25),(.75,.75),(.25,.75),(.75,.25)):
    u=(2*(x+sx)/w-1)*scale*w/h;v=(1-2*(y+sy)/h)*scale;d=norm(forward+u*right+v*up);c+=trace(cam,d,seg,layout)
   c=c/4;out[y,x]=np.minimum(1.,np.maximum(0.,c/(c+.48))**(1/2.2))
 return (out*255).astype(np.uint8)
def save(name,layout,cam,target,fov):
 layout=np.array(layout,np.float64);a=render(1050,700,scene(layout),layout,np.array(cam,float),np.array(target,float),fov);im=Image.fromarray(a).resize((1500,1000),Image.Resampling.LANCZOS)
 im=ImageEnhance.Contrast(im).enhance(1.12)
 for width in (480,960,1500):
  v=im if width==1500 else im.resize((width,round(1000*width/1500)),Image.Resampling.LANCZOS);v.save(OUT/(name+('' if width==1500 else '-'+str(width))+'.webp'),quality=88 if width==1500 else 83,method=5)
if __name__=='__main__':
 save('studio-glass',[(-1.2,.15,.77),(0.,-.15,1.16),(1.05,.35,.84)],[3.3,3.,8.4],[0,1.42,0],26)
 save('glass-detail',[(-.65,.1,1.14),(.68,-.5,.9)],[2.6,2.8,6.5],[0,1.65,0],27)
 im=Image.open(OUT/'studio-glass.webp').crop((150,0,1350,1000)).resize((720,600),Image.Resampling.LANCZOS)
 im.save(OUT/'studio-glass-mobile.webp',quality=87,method=5)
