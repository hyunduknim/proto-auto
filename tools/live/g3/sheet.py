import numpy as np,json,base64,io
from PIL import Image
# 24 frames of a ball rolling about the screen's x axis (tilted), 84 px each, 6x4
N=84;s=3;n=N*s;y,x=np.mgrid[0:n,0:n];X=(x-n/2)/(n/2-3);Y=(y-n/2)/(n/2-3);r2=X*X+Y*Y;Z=np.sqrt(np.clip(1-r2,0,1));V0=np.stack([X,Y,Z],-1)
def rot(a,b):
    c,q=np.cos(a),np.sin(a);R1=np.array([[c,0,q],[0,1,0],[-q,0,c]]);c,q=np.cos(b),np.sin(b);return R1@np.array([[1,0,0],[0,c,-q],[0,q,c]])
g=(1+5**.5)/2;V=np.array([(0,a,b*g) for a in(-1,1) for b in(-1,1)]);V=np.concatenate([V,V[:,[2,0,1]],V[:,[1,2,0]]]);V=V/np.linalg.norm(V[0])
L=np.array([-.4,-.7,.6]);L/=np.linalg.norm(L);H=L+[0,0,1];H/=np.linalg.norm(H);df=np.clip(V0@L,0,1);sp=np.clip(V0@H,0,1)**40;al=np.clip((1-np.sqrt(r2))*n/2/1.5,0,1)*255
rng=np.random.default_rng(1)
def col(k,p):
    if k=='b':
        c=np.ones((n,n,3))*[226,104,32];c*=(.93+.07*np.sin(p[...,0]*70)*np.sin(p[...,1]*70)*np.sin(p[...,2]*70))[...,None];t=.032;c[(abs(p[...,0])<t)|(abs(p[...,1])<t)|(abs(np.hypot(abs(p[...,0])-1.02,p[...,1])-.62)<t)]=[34,16,8]
    elif k=='s':
        d=np.sort(p@V.T,-1);c=np.ones((n,n,3))*[246,247,250];c[d[...,-1]>.94]=[20,22,28];c[(abs(d[...,-1]-d[...,-2])<.024)&(d[...,-1]<.94)]=[120,125,135]
    else:
        q=np.sort(abs(p),-1);w=np.argmax(abs(p),-1);c=np.ones((n,n,3))*[250,212,40];c[w==0]=[24,74,180];c[w==1]=[245,246,248];c[(q[...,2]-q[...,1])<.035]=[40,44,60]
    return c
A={}
for k in 'bsv':
    o=Image.new('RGBA',(N*6,N*4))
    for f in range(24):
        p=V0@rot(.35,2*np.pi*f/24)@rot(.5,.3).T if 0 else V0@(rot(.35,2*np.pi*f/24)@rot(.6,.2));c=col(k,p)*(.3+.85*df)[...,None]+sp[...,None]*140
        o.paste(Image.fromarray(np.dstack([c.clip(0,255),al]).astype('u1'),'RGBA').resize((N,N),Image.LANCZOS),(N*(f%6),N*(f//6)))
    B=io.BytesIO();o.save(B,'WEBP',quality=80,method=6);A['sheet_'+k]=B.getvalue();o.save('sheet_'+k+'.png');print(k,len(B.getvalue()))
json.dump({k:base64.b64encode(v).decode() for k,v in A.items()},open('sheets.json','w'))
