import json,base64,io,numpy as np
from PIL import Image,ImageFilter
CR={'nba':(96,664),'soccer':(66,752),'nhl':(120,650),'vol':(4,760)};A={};M={}
for k,(a,b) in CR.items():
    im=Image.open(f'{k}_1240.png').convert('RGB').crop((0,a,1240,b));
    # soft vignette and a touch of sharpening
    w,h=im.size;y,x=np.mgrid[0:h,0:w];v=1-.32*np.clip((((x-w/2)/(w/2))**2*.55+((y-h*.55)/(h*.6))**2*.6)-.35,0,1);im=Image.fromarray((np.asarray(im).astype('f4')*v[...,None]).clip(0,255).astype('u1')).filter(ImageFilter.UnsharpMask(1.2,60,2))
    B=io.BytesIO();im.save(B,'WEBP',quality=82,method=6);A[k]=B.getvalue();P=json.load(open(k+'.json'));M[k]={'h':h,'m':[[round(620*(P[0][j]+P[2][j]),4) for j in range(4)],[round(380*(P[2][j]-P[1][j])-a*P[2][j],4) for j in range(4)],[round(v,6) for v in P[2]]]}
    print(k,im.size,len(A[k]))
def ball(k,N=132):
    s=3;n=N*s;y,x=np.mgrid[0:n,0:n];X=(x-n/2)/(n/2-3);Y=(y-n/2)/(n/2-3);r2=X*X+Y*Y;Z=np.sqrt(np.clip(1-r2,0,1));a=.5;R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])@np.array([[1,0,0],[0,np.cos(.45),-np.sin(.45)],[0,np.sin(.45),np.cos(.45)]]);p=np.stack([X,Y,Z],-1)@R
    if k=='b':
        c=np.ones((n,n,3))*[232,112,36];t=.035;e=(abs(p[...,0])<t)|(abs(p[...,1])<t)|(abs(np.hypot(p[...,0]*1.0-1.02*np.sign(p[...,0]),p[...,1])-.62)<t);c[e]=[36,18,10]
    elif k=='s':
        g=(1+5**.5)/2;V=np.array([(0,a,b*g) for a in(-1,1) for b in(-1,1)]);V=np.concatenate([V,V[:,[2,0,1]],V[:,[1,2,0]]]);V=V/np.linalg.norm(V[0]);d=np.sort(p@V.T,-1);c=np.ones((n,n,3))*[246,247,250];c[d[...,-1]>.945]=[22,24,30];c[(abs(d[...,-1]-d[...,-2])<.022)&(d[...,-1]<.945)]=[120,125,135]
    else:
        c=np.ones((n,n,3))*[250,214,40];w=np.argmax(abs(p),-1);c[w==0]=[24,74,180];c[w==1]=[245,246,248];q=np.sort(abs(p),-1);c[(q[...,2]-q[...,1])<.03]=[40,44,60]
    L=np.array([-.45,-.65,.62]);L/=np.linalg.norm(L);nn=np.stack([X,Y,Z],-1);df=np.clip(nn@L,0,1);sp=np.clip(nn@((L+[0,0,1])/np.linalg.norm(L+[0,0,1])),0,1)**38
    o=c*(.32+.82*df)[...,None]+sp[...,None]*150;al=np.clip((1-np.sqrt(r2))*n/2/1.5,0,1)*255;im=Image.fromarray(np.dstack([o.clip(0,255),al]).astype('u1'),'RGBA').resize((N,N),Image.LANCZOS);B=io.BytesIO();im.save(B,'WEBP',quality=86,method=6);A['ball_'+k]=B.getvalue()
for k in 'bsv':ball(k)
json.dump({'A':{k:base64.b64encode(v).decode() for k,v in A.items()},'M':M},open('assets.json','w'));print({k:len(v) for k,v in A.items()},json.dumps(M)[:400])
