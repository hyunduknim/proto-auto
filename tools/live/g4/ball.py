# ball pictures: the skin only (no light), 36 steps of one turn, so the page can turn the ball the way it flies and keep the light still
import numpy as np,io,sys
from PIL import Image
N=128;s=3;n=N*s;y,x=np.mgrid[0:n,0:n];X=(x+.5-n/2)/(n/2-3);Y=(y+.5-n/2)/(n/2-3);r2=X*X+Y*Y;Z=np.sqrt(np.clip(1-r2,0,1));V0=np.stack([X,Y,Z],-1).astype('f4');al=np.clip((1-np.sqrt(r2))*n/2/1.5,0,1)*255
def rx(b):c,q=np.cos(b),np.sin(b);return np.array([[1,0,0],[0,c,-q],[0,q,c]])
def rz(a):c,q=np.cos(a),np.sin(a);return np.array([[c,-q,0],[q,c,0],[0,0,1]])
def ry(a):c,q=np.cos(a),np.sin(a);return np.array([[c,0,q],[0,1,0],[-q,0,c]])
g=(1+5**.5)/2;V=np.array([(0,a,b*g) for a in(-1,1) for b in(-1,1)]);V=np.concatenate([V,V[:,[2,0,1]],V[:,[1,2,0]]]);V=V/np.linalg.norm(V[0])
sm=lambda d,w,e:np.clip((w-d)/e+.5,0,1)[...,None]
L=np.array([-.4,-.55,.73]);L/=np.linalg.norm(L)
def col(k,p):
    if k=='b':
        u,v,w=p[...,0],p[...,1],p[...,2];f=62;h=np.sin(u*f)*np.sin(v*f)*np.sin(w*f);peb=.5+.5*np.clip(h*2.4,-1,1);c=np.ones((n,n,3))*[203,92,34]*(.9+.13*peb)[...,None]
        d=np.minimum(np.minimum(abs(u),abs(v)),abs(np.hypot(abs(u)-1.05,v)-.62));c=c*(1-.35*sm(d,.055,.03));m=sm(d,.026,.012);c=c*(1-m)+np.array([24,13,9])*m
    elif k=='s':
        q=np.sort(p@V.T,-1);c=np.ones((n,n,3))*[240,242,245];m=sm(-q[...,-1],-.937,.012);c=c*(1-m)+np.array([22,26,38])*m;e=abs(q[...,-1]-q[...,-2])/1.2;m2=sm(e,.014,.012)*(1-m);c=c*(1-m2*.55)
    else:
        a=abs(p);w=np.argmax(a,-1);q=np.sort(a,-1);C=np.array([[28,72,170],[238,240,244],[246,200,40]]);c=C[w].astype('f4');o=np.take_along_axis(p,((w+1)%3)[...,None],-1)[...,0]/np.maximum(np.take_along_axis(a,w[...,None],-1)[...,0],.01)
        e=np.minimum((q[...,2]-q[...,1])/1.4,abs(abs(o)-.36)*.72);c=c*(1-.18*sm(e,.05,.05));m=sm(e,.011,.012);c=c*(1-m*.62)
    return c
import os
os.makedirs('pub/g4',exist_ok=True)
for k in 'bsv':
    o=Image.new('RGBA',(N*6,N*6));T=rz(.5)@ry(.55)
    for f in range(36):
        p=(V0@rx(2*np.pi*f/36)@T).astype('f4');c=col(k,p);nd=.92+.08*np.clip(V0@L,0,1)[...,None];o.paste(Image.fromarray(np.dstack([(c*nd).clip(0,255),al]).astype('u1'),'RGBA').resize((N,N),Image.LANCZOS),(N*(f%6),N*(f//6)))
    o.save('pub/g4/ball36_%s.webp'%k,quality=58,alpha_quality=80,method=6,exact=False);b=Image.new('RGB',o.size,(60,80,70));b.paste(o,(0,0),o);b.crop((0,0,768,256)).save('b_%s.png'%k)
