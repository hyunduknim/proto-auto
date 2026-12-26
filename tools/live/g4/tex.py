# floor and board textures. python3 tex2.py
import numpy as np,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
rng=np.random.default_rng(11);FT='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
def font(s):return ImageFont.truetype(FT,int(s),index=1)
def noise(h,w,s):
    a=rng.random((max(2,h//s[0]+2),max(2,w//s[1]+2))).astype('f4');return np.asarray(Image.fromarray(a).resize((w,h),Image.BICUBIC))
def over(rgb,f,n,ss=2,soft=0):
    H,W=rgb.shape[:2];o=Image.new('RGBA',(W*ss,H*ss),(0,0,0,0));f(ImageDraw.Draw(o),ss,o);o=o.resize((W,H),Image.LANCZOS)
    if soft:o=o.filter(ImageFilter.GaussianBlur(soft))
    a=np.asarray(o).astype('f4');al=a[...,3:]/255
    # paint keeps a little of what is under it, so it sits in the floor
    lum=rgb.mean(-1,keepdims=True)/max(1,rgb.mean());r=rgb*(1-al)+a[...,:3]*(.82+.18*lum)*al;Image.fromarray(r.clip(0,255).astype('u1')).save(n);return r
def emblem(d,c,r,s,fg,bg,ball='b'):
    x,y=c;d.ellipse((x-r,y-r,x+r,y+r),fill=bg,outline=fg,width=int(r*.045));d.ellipse((x-r*.86,y-r*.86,x+r*.86,y+r*.86),outline=fg,width=max(1,int(r*.02)))
def bball():
    S=100;W,H=int(34*S),int(20.4*S);cx,cy=W/2,H/2;ft=.3048*S
    a=np.zeros((H,W,3),'f4');pl=7;b=np.array((214,166,112),'f4')
    for i in range(0,H,pl):
        x=-int(rng.integers(0,300))
        while x<W:
            L=int(rng.integers(70,240));k=rng.normal(1,.05);a[i:i+pl,max(0,x):x+L]=b*k*np.array([1,1+rng.normal(0,.01),1+rng.normal(0,.03)]);a[i:i+pl,max(0,x+L-1):x+L]*=.86;x+=L
        a[i:i+1]*=.88
    g=noise(H,W,(2,90))*.6+noise(H,W,(5,40))*.4;a*=(.93+.14*g[...,None]);a*=(.95+.1*noise(H,W,(500,500)))[...,None]
    # the wood inside the three point lines is stained a shade deeper
    X,Y=np.meshgrid((np.arange(W)-cx)/ft,(np.arange(H)-cy)/ft);h=41.75;in3=((np.hypot(np.abs(X)-h,Y)<23.75)&(np.abs(Y)<22))|((np.abs(X)>47-14.2)&(np.abs(Y)<22));a[in3&(np.abs(X)<47)]*=np.array([.86,.80,.74])
    navy=(16,30,58,255);mint=(70,214,170,255);c=(252,250,244,255)
    def f(d,s,o):
        w=int(.17*ft*s*1.2);X=lambda v:(cx+v*ft)*s;Y=lambda v:(cy+v*ft)*s
        for r in ((0,0,W*s,Y(-25)),(0,Y(25),W*s,H*s),(0,0,X(-47),H*s),(X(47),0,W*s,H*s)): d.rectangle(r,fill=navy)
        for g in(-1,1):
            x0,x1=sorted((X(g*47),X(g*28)));d.rectangle((x0,Y(-8),x1,Y(8)),fill=navy,outline=c,width=w)
            q=X(g*28);d.arc((q-6*ft*s,Y(-6),q+6*ft*s,Y(6)),0,360,fill=c,width=w)
            h=X(g*41.75);R=23.75*ft*s;t=math.degrees(math.asin(22/23.75));st,en=(180-t,180+t) if g>0 else (-t,t);d.arc((h-R,cy*s-R,h+R,cy*s+R),st,en,fill=c,width=w)
            for y in(-22,22): xa,xb=sorted((X(g*47),X(g*(47-14.2))));d.line((xa,Y(y),xb,Y(y)),fill=c,width=w)
            r=4*ft*s;d.arc((h-r,cy*s-r,h+r,cy*s+r),90 if g>0 else -90,270 if g>0 else 90,fill=c,width=w)
            for y in (-8.6,8.6):
                for v in (7,8,11,14): d.rectangle((X(g*(47-v))-w/2,Y(y)-.55*ft*s*.7,X(g*(47-v))+w/2,Y(y)+.55*ft*s*.7),fill=c)
        d.line((X(0),Y(-25),X(0),Y(25)),fill=c,width=w)
        # centre: a painted ball in a ring
        r=6*ft*s;x,y=X(0),Y(0);d.ellipse((x-r,y-r,x+r,y+r),fill=navy,outline=c,width=w);q=r*.8;d.ellipse((x-q,y-q,x+q,y+q),outline=mint,width=int(w*1.3))
        for g in(-1,1):d.arc((x+g*q*1.28-q*.9,y-q*.9,x+g*q*1.28+q*.9,y+q*.9),90+(0 if g>0 else 180)+39,270+(0 if g>0 else 180)-39,fill=mint,width=int(w*1.1))
        d.line((x-q,y,x+q,y),fill=mint,width=int(w*1.1));d.line((x,y-q,x,y+q),fill=mint,width=int(w*1.1))
        d.rectangle((X(-47),Y(-25),X(47),Y(25)),outline=c,width=w)
        F=font(1.75*ft*s)
        for g in (-1,1):d.text((X(g*23.5),Y(27.4)),'PROTO LIVE',font=F,fill=(255,255,255,215),anchor='mm')
    over(a,f,'bball.png',2)
def soccer():
    S=34;W,H=int(140*S),int(96*S);cx,cy=W/2,H/2
    n=noise(H,W,(1,1))*.30+noise(H,W,(3,2))*.30+noise(H,W,(9,7))*.2+noise(H,W,(80,80))*.2;x=(np.arange(W)-cx)/S;y=(np.arange(H)-cy)/S
    st=np.where(np.floor((x+52.5)/5.25).astype(int)%2,1.13,.93)[None]*np.where(np.floor((y+34)/6.8).astype(int)%2,1.02,.985)[:,None]
    a=np.array([58,124,38],'f4')*(.70+.6*n[...,None])*st[...,None];a*=np.array([1,1,1])+(.16*(noise(H,W,(220,220))-.5))[...,None]*np.array([1.6,.5,.3])
    XX,YY=np.meshgrid(x,y);wear=np.exp(-((np.abs(XX)-51)/2.2)**2-(YY/3.6)**2)*.35+np.exp(-((np.abs(XX)-41.5)/.8)**2-(YY/.8)**2)*.3;wear=(wear*(.5+noise(H,W,(8,8))))[...,None];a=a*(1-wear)+np.array([120,112,62])*wear
    out=((np.abs(YY)>38)|(np.abs(XX)>57))[...,None];a=np.where(out,np.array([26,34,44])*(.8+.4*n[...,None]),a)
    def f(d,s,o):
        w=int(.17*S*s);X=lambda v:(cx+v*S)*s;Y=lambda v:(cy+v*S)*s;c=(248,252,248,235)
        d.rectangle((X(-52.5),Y(-34),X(52.5),Y(34)),outline=c,width=w);d.line((X(0),Y(-34),X(0),Y(34)),fill=c,width=w)
        d.ellipse((X(-9.15),Y(-9.15),X(9.15),Y(9.15)),outline=c,width=w);d.ellipse((X(-.4),Y(-.4),X(.4),Y(.4)),fill=c)
        for g in(-1,1):
            for D,h in((16.5,20.16),(5.5,9.16)): x0,x1=sorted((X(g*52.5),X(g*(52.5-D))));d.rectangle((x0,Y(-h),x1,Y(h)),outline=c,width=w)
            p=X(g*41.5);d.ellipse((p-.35*S*s,Y(-.35),p+.35*S*s,Y(.35)),fill=c);r=9.15*S*s;d.arc((p-r,cy*s-r,p+r,cy*s+r),127 if g>0 else -53,233 if g>0 else 53,fill=c,width=w)
            for y in (-34,34):q=X(g*52.5);r=1*S*s;t={(1,-34):(90,180),(1,34):(180,270),(-1,-34):(0,90),(-1,34):(270,360)}[(g,y)];d.arc((q-r,Y(y)-r,q+r,Y(y)+r),*t,fill=c,width=w)
    over(a,f,'t_soccer.png',2)
def hockey():
    S=62;W,H=int(200*.3048*S),int(85*.3048*S);cx,cy=W/2,H/2;ft=.3048*S
    n=noise(H,W,(160,160));a=np.array([222,234,243],'f4')*(.955+.045*n[...,None])
    sc=Image.new('L',(W,H),0);d=ImageDraw.Draw(sc)
    for _ in range(2600):
        x,y=rng.random()*W,rng.random()*H;r=rng.uniform(60,700);t=rng.uniform(0,360);d.arc((x-r,y-r,x+r,y+r),t,t+rng.uniform(4,26),fill=int(rng.uniform(40,150)),width=1)
    sc=np.asarray(sc.filter(ImageFilter.GaussianBlur(.6))).astype('f4')/255;Image.fromarray((sc*255).astype('u1')).save('ice_scratch.png')
    def f(d,s,o):
        X=lambda v:(cx+v*ft)*s;Y=lambda v:(cy+v*ft)*s;R=(196,30,48,225);B=(28,84,186,225);w=int(.32*ft*s)
        for i in range(-22,23): 
            pass
        d.rectangle((X(-.5),0,X(.5),H*s),fill=R)
        for i in range(-21,22):d.rectangle((X(-.22),Y(i*2-.5),X(.22),Y(i*2+.5)),fill=(240,240,245,200))
        for g in(-1,1):
            d.rectangle((X(g*25)-.5*ft*s,0,X(g*25)+.5*ft*s,H*s),fill=B);d.rectangle((X(g*89)-w/2,0,X(g*89)+w/2,H*s),fill=R)
            r=6*ft*s;q=X(g*89);d.pieslice((q-r,Y(-6),q+r,Y(6)),90 if g>0 else -90,270 if g>0 else 90,fill=(118,186,228,215),outline=R,width=int(w*.8))
            for y in(-22,22):
                q=X(g*69);d.ellipse((q-15*ft*s,Y(y-15),q+15*ft*s,Y(y+15)),outline=R,width=w);d.ellipse((q-ft*s,Y(y-1),q+ft*s,Y(y+1)),fill=R)
                for a1 in(-1,1):
                    for b1 in(-1,1):
                        d.line((q+a1*2*ft*s,Y(y+b1*.8),q+a1*6*ft*s,Y(y+b1*.8)),fill=R,width=int(w*.6));d.line((q+a1*2*ft*s,Y(y+b1*.8),q+a1*2*ft*s,Y(y+b1*3.6)),fill=R,width=int(w*.6))
                    d.line((q+a1*2.8*ft*s,Y(y-17),q+a1*2.8*ft*s,Y(y-15)),fill=R,width=int(w*.7));d.line((q+a1*2.8*ft*s,Y(y+15),q+a1*2.8*ft*s,Y(y+17)),fill=R,width=int(w*.7))
                q=X(g*20);d.ellipse((q-ft*s,Y(y-1),q+ft*s,Y(y+1)),fill=R)
        r=15*ft*s;x,y=X(0),Y(0);d.ellipse((x-r,y-r,x+r,y+r),outline=B,width=w);r=10.5*ft*s;d.ellipse((x-r,y-r,x+r,y+r),fill=(16,30,58,235),outline=(70,214,170,235),width=int(w*1.6));d.text((x,y-1.5*ft*s),'PROTO',font=font(5*ft*s),fill=(255,255,255,235),anchor='mm');d.text((x,y+3.4*ft*s),'LIVE',font=font(3.6*ft*s),fill=(70,214,170,240),anchor='mm')
    r=over(a,f,'x.png',2,soft=.7);r=r*(1-.10*sc[...,None])+255*.10*sc[...,None]*1;Image.fromarray(r.clip(0,255).astype('u1')).save('hockey.png')
def volley():
    S=130;W,H=int(28*S),int(17*S);cx,cy=W/2,H/2;n=noise(H,W,(2,2))*.4+noise(H,W,(130,130))*.6;a=np.array([22,98,112],'f4')*(.94+.12*n[...,None]);x=(np.arange(W)-cx)/S;y=(np.arange(H)-cy)/S
    m=(np.abs(x)[None]<9)&(np.abs(y)[:,None]<4.5);a[m]=(np.array([214,110,56],'f4')*(.95+.09*n[...,None]))[m];m3=m&(np.abs(x)[None]<3);a[m3]*=np.array([.88,.84,.8])
    def f(d,s,o):
        X=lambda v:(cx+v*S)*s;Y=lambda v:(cy+v*S)*s;c=(255,255,255,245);w=int(.06*S*s)
        d.rectangle((X(-9),Y(-4.5),X(9),Y(4.5)),outline=c,width=w)
        for v in(-3,0,3): d.line((X(v),Y(-4.5),X(v),Y(4.5)),fill=c,width=w)
        for g in(-1,1):
            for q in range(5):
                for y in(-4.5,4.5):v=g*3;d.line((X(v)-w/2,Y(y+(1 if y>0 else -1)*(.2+q*.35)),X(v)+w/2,Y(y+(1 if y>0 else -1)*(.2+q*.35))),fill=c,width=int(w*2.4))
            d.text((X(g*6.3),Y(6.1)),'PROTO LIVE',font=font(.95*S*s),fill=(255,255,255,190),anchor='mm')
    over(a,f,'volley.png',2)
def board(n,W=4096,H=150):
    # one LED ribbon: dark, a slanted light pattern, the site's name
    x=np.arange(W)[None];y=np.arange(H)[:,None];t=((x+y*.9)%1024)/1024;k=np.clip(1-np.abs(t-.5)*4.2,0,1)[...,None]
    a=np.array([4,14,34],'f4')*(1+.5*np.sin(x/90.)[...,None]*0+0)+k*np.array([6,64,86]);s2=(((x-y*1.0)%64)<26)[...,None];a=a+s2*k*np.array([0,34,36]);a=np.broadcast_to(a,(H,W,3)).copy();a[:5]=a[-5:]=(58,214,170)
    im=Image.fromarray(a.clip(0,255).astype('u1'));d=ImageDraw.Draw(im)
    for i in range(8):
        X=i*512+256
        if i%2==0:d.text((X,H/2-4),'PROTO LIVE',font=font(H*.56),fill=(255,255,255),anchor='mm')
        else:
            d.text((X+18,H/2-4),'실시간 중계',font=font(H*.52),fill=(108,240,200),anchor='mm');d.ellipse((X-196,H/2-11,X-174,H/2+11),fill=(255,60,70))
    im.save(n)
if __name__=='__main__':
    import sys
    from concurrent.futures import ProcessPoolExecutor as P
    with P(4) as p:
        for q in [p.submit(bball),p.submit(soccer),p.submit(hockey),p.submit(volley),p.submit(board,'led.png')]:q.result()
def boards(W=4096,H=170):
    # hockey dasher boards: white with the site's name
    a=np.full((H,W,3),(232,236,240),'f4');im=Image.fromarray(a.astype('u1'));d=ImageDraw.Draw(im)
    for i in range(6):
        x0=i*W/6;c=[(16,30,58),None,(20,120,96),None,(16,30,58),None][i];cx=x0+W/12
        if c:d.rectangle((x0+20,18,x0+W/6-20,H-18),fill=c)
        t,fc=[('PROTO LIVE',(255,255,255)),('실시간 중계',(16,30,58)),('PROTO LIVE',(255,255,255)),('자동마킹',(16,30,58)),('실시간 중계',(108,240,200)),('PROTO LIVE',(190,30,45))][i];d.text((cx,H/2-6),t,font=font(H*.5),fill=fc,anchor='mm')
    im.save('boards.png')
if __name__=='__main__':boards()
