"""CPU rasterization of a decorative geographic globe (not a WebGL screenshot)."""
from pathlib import Path
import numpy as np
from PIL import Image
root=Path(__file__).resolve().parents[1];tex=np.asarray(Image.open(root/'public/3d/earth-land.webp').convert('RGB'))/255
w,h=1200,900;y,x=np.mgrid[0:h,0:w];r=340.;nx=(x-w/2)/r;ny=(h/2-y)/r;s=nx*nx+ny*ny;mask=s<=1;nz=np.sqrt(np.clip(1-s,0,1));a=np.deg2rad(77);lat=np.arcsin(np.clip(ny,-1,1));lon=a+np.arctan2(nx,nz);lon=(lon+np.pi)%(2*np.pi)-np.pi;u=(np.pi-lon)/(2*np.pi);v=(np.pi/2-lat)/np.pi;rgb=tex[np.clip((v*(tex.shape[0]-1)).astype(int),0,tex.shape[0]-1),np.clip((u*(tex.shape[1]-1)).astype(int),0,tex.shape[1]-1)];light=np.clip(.53+.47*(-nx*.45+ny*.55+nz*.72),.35,1);rgb=rgb*light[...,None]+(1-nz)[...,None]*np.array([.08,.17,.11]);base=np.zeros((h,w,3))+np.array([.063,.176,.133]);halo=np.exp(-np.maximum(np.sqrt(s)-1,0)*15)*.06;base+=halo[...,None]*np.array([.5,1,.6]);base[mask]=rgb[mask];im=Image.fromarray(np.uint8(np.clip(base,0,1)*255));im.save(root/'public/3d/globe-poster.webp','WEBP',quality=88)
