# floor textures (numpy noise + PIL lines), 40 px per unit chosen per sport
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng=np.random.default_rng(7)
def noise(h,w,s):
    a=rng.random((max(2,h//s[0]+2),max(2,w//s[1]+2))).astype('f4');return np.asarray(Image.fromarray(a).resize((w,h),Image.BICUBIC))
def lines(W,H,f,ss=2):
    im=Image.new('RGBA',(W*ss,H*ss),(0,0,0,0));f(ImageDraw.Draw(im),ss);return im.resize((W,H),Image.LANCZOS)
def save(rgb,ov,n):
    im=Image.fromarray(np.clip(rgb,0,255).astype('u1')).convert('RGBA');im.alpha_composite(ov);im.convert('RGB').save(n)
def wood(H,W,pl,base):
    a=np.zeros((H,W,3),'f4');b=np.array(base,'f4')
    for i in range(0,H,pl):
        x=-int(rng.integers(0,500))
        while x<W:
            L=int(rng.integers(260,700));k=rng.normal(1,.075);a[i:i+pl,max(0,x):x+L]=b*k*np.array([1,1+rng.normal(0,.012),1+rng.normal(0,.03)]);a[i:i+pl,max(0,x+L-2):x+L]*=.72;x+=L
        a[i:i+1]*=.7
    g=noise(H,W,(3,160))*.5+noise(H,W,(7,60))*.5;return a*(.9+.2*g[...,None])
def bball():
    S=40;W,H=int(34*S),int(20.4*S);cx,cy=W/2,H/2;ft=.3048*S*1.0;S2=2
    W*=S2;H*=S2;ft*=S2;cx,cy=W/2,H/2
    a=wood(H,W,11,(206,150,92))
    def f(d,s):
        w=int(.17*ft*s*1.25);X=lambda v:(cx+v*ft)*s;Y=lambda v:(cy+v*ft)*s;c=(255,250,240,255)
        # apron
        for r in ((0,0,W*s,Y(-25)),(0,Y(25),W*s,H*s),(0,0,X(-47),H*s),(X(47),0,W*s,H*s)): d.rectangle(r,fill=(20,38,74,255))
        for g in(-1,1):
            x0,x1=sorted((X(g*47),X(g*28)));d.rectangle((x0,Y(-8),x1,Y(8)),fill=(30,44,96,255),outline=c,width=w)
            q=X(g*28);d.arc((q-6*ft*s,Y(-6),q+6*ft*s,Y(6)),0,360,fill=c,width=w)
            h=X(g*(47-5.25));R=23.75*ft*s;import math;t=math.degrees(math.asin(22/23.75))
            st,en=(180-t,180+t) if g>0 else (-t,t);d.arc((h-R,cy*s-R,h+R,cy*s+R),st,en,fill=c,width=w)
            for y in(-22,22): xa,xb=sorted((X(g*47),X(g*(47-14.2))));d.line((xa,Y(y),xb,Y(y)),fill=c,width=w)
            r=4*ft*s;d.arc((h-r,cy*s-r,h+r,cy*s+r),90 if g>0 else -90,270 if g>0 else 90,fill=c,width=w)
        d.ellipse((X(-6),Y(-6),X(6),Y(6)),fill=(20,38,74,255),outline=c,width=w);d.ellipse((X(-2),Y(-2),X(2),Y(2)),outline=c,width=w)
        d.line((X(0),Y(-25),X(0),Y(25)),fill=c,width=w);d.rectangle((X(-47),Y(-25),X(47),Y(25)),outline=c,width=w)
    save(a,lines(W,H,f),'bball.png')
def soccer():
    S=26;W,H=int(121*S),int(82*S);cx,cy=W/2,H/2
    n=noise(H,W,(2,2))*.5+noise(H,W,(5,5))*.3+noise(H,W,(60,60))*.2;x=(np.arange(W)-cx)/S;st=(np.floor((x+52.5)/5.25).astype(int)%2)
    a=np.array([62,138,44],'f4')*(.72+.5*n[...,None])*np.where(st,1.16,.92)[None,:,None]
    y=(np.arange(H)-cy)/S;a*=np.where((np.abs(y)[:,None]>37)|(np.abs(x)[None]>56),.82,1)[...,None]
    def f(d,s):
        w=int(.17*S*s);X=lambda v:(cx+v*S)*s;Y=lambda v:(cy+v*S)*s;c=(250,252,250,240)
        d.rectangle((X(-52.5),Y(-34),X(52.5),Y(34)),outline=c,width=w);d.line((X(0),Y(-34),X(0),Y(34)),fill=c,width=w)
        d.ellipse((X(-9.15),Y(-9.15),X(9.15),Y(9.15)),outline=c,width=w);d.ellipse((X(-.35),Y(-.35),X(.35),Y(.35)),fill=c)
        for g in(-1,1):
            for D,h in((16.5,20.16),(5.5,9.16)): x0,x1=sorted((X(g*52.5),X(g*(52.5-D))));d.rectangle((x0,Y(-h),x1,Y(h)),outline=c,width=w)
            p=X(g*41.5);d.ellipse((p-.3*S*s,Y(-.3),p+.3*S*s,Y(.3)),fill=c);r=9.15*S*s;d.arc((p-r,cy*s-r,p+r,cy*s+r),127 if g>0 else -53,233 if g>0 else 53,fill=c,width=w)
    save(a,lines(W,H,f),'soccer.png')
def hockey():
    S=44;W,H=int(200*.3048*S),int(85*.3048*S);cx,cy=W/2,H/2;ft=.3048*S
    n=noise(H,W,(90,90));sc=noise(H,W,(2,30))*.5+noise(H,W,(30,2))*.5;a=np.array([226,238,247],'f4')*(.95+.05*n[...,None])*(.965+.05*sc[...,None])
    def f(d,s):
        X=lambda v:(cx+v*ft)*s;Y=lambda v:(cy+v*ft)*s;R=(205,30,45,235);B=(25,80,190,235);w=int(.3*ft*s)
        d.rectangle((X(-.6),0,X(.6),H*s),fill=R)
        for g in(-1,1):
            d.rectangle((X(g*25)-.6*ft*s,0,X(g*25)+.6*ft*s,H*s),fill=B);d.rectangle((X(g*89)-w/2,0,X(g*89)+w/2,H*s),fill=R)
            r=6*ft*s;q=X(g*89);d.pieslice((q-r,Y(-6),q+r,Y(6)),90 if g>0 else -90,270 if g>0 else 90,fill=(120,190,235,220),outline=R,width=w)
            for y in(-22,22):
                q=X(g*69);d.ellipse((q-15*ft*s,Y(y-15),q+15*ft*s,Y(y+15)),outline=R,width=w);d.ellipse((q-ft*s,Y(y-1),q+ft*s,Y(y+1)),fill=R);q=X(g*20);d.ellipse((q-ft*s,Y(y-1),q+ft*s,Y(y+1)),fill=R)
        d.ellipse((X(-15),Y(-15),X(15),Y(15)),outline=B,width=w)
    save(a,lines(W,H,f),'hockey.png')
def volley():
    S=90;W,H=int(28*S),int(17*S);cx,cy=W/2,H/2;n=noise(H,W,(3,3))*.3+noise(H,W,(80,80))*.7;a=np.array([20,120,132],'f4')*(.93+.12*n[...,None]);x=(np.arange(W)-cx)/S;y=(np.arange(H)-cy)/S
    m=(np.abs(x)[None]<9)&(np.abs(y)[:,None]<4.5);a[m]=(np.array([222,112,48],'f4')*(.95+.09*n[...,None]))[m]
    def f(d,s):
        X=lambda v:(cx+v*S)*s;Y=lambda v:(cy+v*S)*s;c=(255,255,255,245);w=int(.075*S*s)
        d.rectangle((X(-9),Y(-4.5),X(9),Y(4.5)),outline=c,width=w)
        for v in(-3,0,3): d.line((X(v),Y(-4.5),X(v),Y(4.5)),fill=c,width=w)
    save(a,lines(W,H,f),'volley.png')
bball();soccer();hockey();volley()
