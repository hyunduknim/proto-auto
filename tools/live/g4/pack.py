# finished renders -> public/g3 pictures + the camera numbers the page needs. python3 pack.py
import json,os,numpy as np,sys
from PIL import Image,ImageFilter
CR={'nba':(90,750),'soccer':(30,720),'nhl':(50,650),'vol':(40,760)};G={'nba':(1.05,1.06),'soccer':(1.03,1.08),'nhl':(1.0,1.06),'vol':(1.05,1.06)};M={};os.makedirs('pub/g4',exist_ok=True)
def grade(im,sat,con,vig=.26):
    a=np.asarray(im.convert('RGB')).astype('f4')/255;h,w=a.shape[:2];s=w/1240
    br=np.clip(a-.72,0,1)*2.2;bl=np.asarray(Image.fromarray((br.clip(0,1)*255).astype('u1')).filter(ImageFilter.GaussianBlur(9*s))).astype('f4')/255;b2=np.asarray(Image.fromarray((br.clip(0,1)*255).astype('u1')).filter(ImageFilter.GaussianBlur(28*s))).astype('f4')/255;a=1-(1-a)*(1-.22*bl)*(1-.16*b2)
    g=a.mean(-1,keepdims=True);a=g+(a-g)*sat;a=(a-.45)*con+.45;y,x=np.mgrid[0:h,0:w];v=1-vig*np.clip((((x-w/2)/(w/2))**2*.6+((y-h*.55)/(h*.62))**2*.6)-.35,0,1);a*=v[...,None];return Image.fromarray((a.clip(0,1)*255).astype('u1')).filter(ImageFilter.UnsharpMask(1.1,55,2))
def cam(P,w,h,a=0):return [[round(w/2*(P[0][j]+P[2][j]),4) for j in range(4)],[round(h/2*(P[2][j]-P[1][j])-a*P[2][j],4) for j in range(4)],[round(v,6) for v in P[2]]]
for k,(a,b) in CR.items():
    im=Image.open(k+'.png');s=im.width/1240;im=im.crop((0,round(a*s),im.width,round(b*s)));im=grade(im,*G[k])
    if im.width>1860:im=im.resize((1860,round(im.height*1860/im.width)),1)
    im.save('pub/g4/%s.webp'%k,quality=80 if k!='soccer' else 74,method=6);H=b-a;M[k]={'h':H,'m':cam(json.load(open(k+'.json')),1240,800,a)}
    for q in('_c','_cm'):
        f=k+q+'.png'
        if not os.path.exists(f):print('missing',f);f=k+'_c.png'
        c=grade(Image.open(f),G[k][0],G[k][1],.34)
        if q=='_cm':c=c.transpose(Image.FLIP_LEFT_RIGHT)
        c.save('pub/g4/%s%s.webp'%(k,q),quality=80,method=6)
    M[k+'_c']={'h':H,'m':cam(json.load(open(k+'_c.json')),1240,H)}
    if k!='vol':Image.open(k+'_f.png').convert('RGBA').save('pub/g4/%s_f.webp'%k,quality=88,method=6)
json.dump(M,open('M.json','w'))
for f in sorted(os.listdir('pub/g4')):print(f,os.path.getsize('pub/g4/'+f)//1024,'KB')
