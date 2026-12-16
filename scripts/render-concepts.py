"""Optional offline regeneration of original conceptual visual assets (VTK and Pillow)."""
import vtk, math, pathlib, io
import numpy as np
from vtk.util.numpy_support import numpy_to_vtk
from PIL import Image
OUT=pathlib.Path(__file__).resolve().parents[1]/'public/visuals'; OUT.mkdir(exist_ok=True)
GREEN=(.04,.34,.22); MINT=(.65,.82,.73); SILVER=(.65,.72,.69); WHITE=(.93,.96,.92); DARK=(.03,.13,.10)
def envmap():
 # Procedurally painted studio lighting, with diffuse sky and large strip softboxes.
 h,w=256,512; x,y=np.meshgrid(np.linspace(-math.pi,math.pi,w),np.linspace(-math.pi/2,math.pi/2,h)); rgb=np.ones((h,w,3),np.float32)*.15; rgb+=np.maximum(np.sin(y),0)[...,None]*np.array([.35,.40,.36]);
 for angle,lat,wx,wy,power,col in [(-1.0,.25,.23,.65,1.0,(1,.99,.90)),(1.0,.3,.18,.6,1.0,(.72,1,.82)),(2.8,.6,.55,.22,.8,(1,1,1)),(0,1.15,.85,.16,.9,(1,1,1))]:
  dist=np.angle(np.exp(1j*(x-angle))); a=np.exp(-((dist/wx)**8+((y-lat)/wy)**8)); rgb+=a[...,None]*power*np.array(col)
 im=vtk.vtkImageData(); im.SetDimensions(w,h,1); arr=numpy_to_vtk(np.clip(rgb*255,0,255).astype(np.uint8).reshape(-1,3),deep=True); arr.SetNumberOfComponents(3);im.GetPointData().SetScalars(arr);tex=vtk.vtkTexture();tex.SetInputData(im);tex.InterpolateOn();tex.MipmapOn();return tex
ENV=envmap()
def scene(bg,top):
 r=vtk.vtkRenderer(); r.SetBackground(*bg); r.SetBackground2(*top); r.GradientBackgroundOn(); r.SetUseDepthPeeling(True); r.SetMaximumNumberOfPeels(50); r.SetOcclusionRatio(.05)
 r.UseImageBasedLightingOn(); r.SetEnvironmentTexture(ENV,True);
 w=vtk.vtkRenderWindow(); w.SetOffScreenRendering(1); w.SetAlphaBitPlanes(1); w.SetMultiSamples(0); w.SetSize(1500,1000); w.AddRenderer(r)
 for pos,col,intensity in [((4,7,6),(1,.97,.86),1.05),((-5,3,2),(.64,1,.82),.8),((0,6,-5),(1,1,1),.85)]:
  l=vtk.vtkLight(); l.SetLightTypeToSceneLight(); l.SetPosition(*pos); l.SetFocalPoint(0,0,0); l.SetColor(*col); l.SetIntensity(intensity); r.AddLight(l)
 return r,w
def obj(r,src,pos=(0,0,0),color=WHITE,metal=0,rough=.35,opacity=1,scale=(1,1,1),rot=0):
 src.Update(); mapper=vtk.vtkPolyDataMapper(); mapper.SetInputConnection(src.GetOutputPort()); a=vtk.vtkActor(); a.SetMapper(mapper); a.SetPosition(*pos); a.SetScale(*scale); a.RotateZ(rot); p=a.GetProperty(); p.SetColor(*color); p.SetInterpolationToPBR(); p.SetMetallic(metal); p.SetRoughness(rough); p.SetOpacity(opacity); r.AddActor(a); return a
def cyl(r,pos,rad,h,col,metal=0,rough=.3,opacity=1,rot=0,openends=False):
 s=vtk.vtkCylinderSource(); s.SetResolution(80); s.SetRadius(rad); s.SetHeight(h); s.SetCapping(not openends); return obj(r,s,pos,col,metal,rough,opacity,rot=rot)
def cube(r,pos,scale,col,metal=0,rough=.45,opacity=1):
 s=vtk.vtkCubeSource(); return obj(r,s,pos,col,metal,rough,opacity,scale)
def sphere(r,pos,rad,col,metal=0,rough=.3,opacity=1):
 s=vtk.vtkSphereSource(); s.SetRadius(rad); s.SetThetaResolution(32); s.SetPhiResolution(32); return obj(r,s,pos,col,metal,rough,opacity)
def lathe(r,pos,profile,col,opacity=1,metal=0,rough=.25):
 pts=vtk.vtkPoints(); cells=vtk.vtkCellArray(); n=96
 for radius,y in profile:
  for i in range(n):
   a=i*2*math.pi/n;pts.InsertNextPoint(radius*math.cos(a),y,radius*math.sin(a))
 for j in range(len(profile)-1):
  for i in range(n):
   q=vtk.vtkQuad(); ids=[j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i]
   for k,id in enumerate(ids):q.GetPointIds().SetId(k,id)
   cells.InsertNextCell(q)
 poly=vtk.vtkPolyData();poly.SetPoints(pts);poly.SetPolys(cells);norm=vtk.vtkPolyDataNormals();norm.SetInputData(poly);norm.SplittingOff();norm.ConsistencyOn();norm.AutoOrientNormalsOn();return obj(r,norm,pos,col,metal,rough,opacity)
def vial(r,x,y,z,s=1,cap=GREEN):
 # Curved shoulder and thick heel, with open-sided label bands.
 profile=[(.02,.025),(.29,.025),(.34,.035),(.37,.065),(.38,.12),(.38,1.38),(.375,1.43),(.35,1.48),(.31,1.52),(.27,1.56),(.24,1.63),(.24,1.77),(.27,1.78),(.27,1.83),(.21,1.83)]
 lathe(r,(x,y,z),[(a*s,b*s) for a,b in profile],(.63,.81,.72),.49,.10,.13)
 cyl(r,(x,y+.14*s,z),.33*s,.17*s,WHITE,0,.78)
 cyl(r,(x,y+.91*s,z),.382*s,.70*s,WHITE,0,.53,openends=True)
 cyl(r,(x,y+.61*s,z),.384*s,.10*s,cap,.05,.37,openends=True)
 cyl(r,(x,y+1.83*s,z),.29*s,.21*s,SILVER,.72,.21)
 cyl(r,(x,y+1.96*s,z),.31*s,.12*s,cap,.15,.32)
def finish(r,w,name,cam,focus,zoom=1):
 c=r.GetActiveCamera(); c.SetPosition(*cam); c.SetFocalPoint(*focus); c.SetViewUp(0,1,0); c.SetViewAngle(36); c.Zoom(zoom); r.ResetCameraClippingRange(); w.Render(); f=vtk.vtkWindowToImageFilter(); f.SetInput(w); f.ReadFrontBufferOff(); f.Update(); p=vtk.vtkPNGWriter(); p.SetWriteToMemory(True); p.SetInputConnection(f.GetOutputPort()); p.Write(); im=Image.open(io.BytesIO(bytes(p.GetResult()))).convert('RGB'); im.save(OUT/(name+'.webp'),'WEBP',quality=88,method=6); w.Finalize()
r,w=scene((.025,.12,.085),(.22,.44,.32)); cube(r,(0,-.30,0),(35,.3,35),DARK,0,.30); cyl(r,(0,.04,0),1.55,.38,(.19,.38,.29),.45,.35); vial(r,-.55,.25,.12,1.32); vial(r,.57,.25,-.27,1.02, (.16,.43,.29)); vial(r,1.05,.25,.6,.72); 
for i in range(10):
 a=i*2.4; sphere(r,(math.cos(a)*2.1,1.5+math.sin(i*1.8)*1.1,math.sin(a)*.8-1),.065+(i%3)*.035,MINT,.45,.25)
finish(r,w,'vials',(4.8,3.3,7.6),(0,1.35,0),1.12)
r,w=scene((.58,.71,.65),(.9,.96,.92)); cube(r,(0,-.22,0),(35,.4,35),(.54,.64,.59),.25); cube(r,(0,.38,0),(7,.55,3),SILVER,.75,.25); cube(r,(0,.72,0),(7,.13,2.6),DARK,.2,.4)
for i in range(8):
 for j in range(3): vial(r,-2.8+i*.8,.8,-.8+j*.8,.62)
for x in [-3.3,3.3]:
 cube(r,(x,2.4,-1.5),(.24,3.4,.24),SILVER,.85); cube(r,(x,2.4,1.5),(.24,3.4,.24),SILVER,.85)
cube(r,(0,4,-.1),(7,.27,3.1),SILVER,.7); cube(r,(0,3.6,-.95),(5.4,.4,.5),GREEN,.2)
for x in [-2,-1,0,1,2]: cyl(r,(x,2.8,-.65),.08,1.4,SILVER,.85)
finish(r,w,'manufacturing',(7.5,5.4,8.7),(0,1.6,0),1.05)
r,w=scene((.65,.79,.69),(.94,.97,.91)); cube(r,(0,-.2,0),(35,.35,35),(.72,.83,.76),.05); cube(r,(-1.45,.1,0),(2.6,.45,2.1),WHITE,.1); cube(r,(-1.45,.65,-.4),(1.8,.65,1.15),DARK,.2); cyl(r,(-1.45,1.35,-.45),.44,1.35,SILVER,.6); cube(r,(-1.45,2.0,-.4),(1.1,.6,.8),WHITE,.1); cyl(r,(-1.45,2.45,-.4),.25,.45,GREEN,.2); cube(r,(.95,.23,0),(2.2,.45,1.4),SILVER,.5)
for i in range(5):
 for j in range(2):
  x=.18+i*.38; z=-.32+j*.64; cyl(r,(x,.91,z),.11,.94,(.5,.8,.67),0,.1,.5); cyl(r,(x,.64,z),.09,.31,(.19,.52,.31),0,.4,.8)
for i in range(3): vial(r,1.5+i*.48,-.01,1.35,.55)
finish(r,w,'laboratory',(5,4.2,6.5),(0,1,0),1.2)
r,w=scene((.08,.23,.16),(.42,.61,.43)); cube(r,(0,-.25,0),(35,.35,35),(.16,.31,.24),.15); cyl(r,(-.7,.04,0),1.5,.3, (.34,.50,.37),.4); vial(r,-1.2,.2,.15,1.15); vial(r,-.22,.2,-.4,.85, (.26,.44,.19)); cube(r,(1.1,.65,.15),(1.1,1.65,.62),WHITE,.05); cube(r,(1.1,.22,.47),(1.1,.24,.025),GREEN); cube(r,(2.03,.35,-.4),(.65,1.05,.68),(.77,.86,.72),.1); cube(r,(2.03,.17,-.05),(.65,.12,.025),GREEN)
finish(r,w,'portfolio',(4.7,3.7,7.2),(0,1.1,0),1.05)
