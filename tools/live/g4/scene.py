# the arenas. python3 scene.py nba|soccer|nhl|vol W H samples [close|front]   (Blender as a module: pip install bpy)
import bpy,bmesh,sys,math,json,random,os
from mathutils import Vector,Matrix
SP,W,H,SMP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);MODE=sys.argv[5] if len(sys.argv)>5 else 'wide';C=MODE!='wide';random.seed(5);FLIP=os.environ.get('FLIP')=='1'
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;D=bpy.data;ft=.3048
def mat(n,c,r=.5,m=0,em=None,es=0,al=1,coat=0,cr=.05,tr=0):
    M=D.materials.new(n);M.use_nodes=True;b=M.node_tree.nodes['Principled BSDF'];I=b.inputs;I['Base Color'].default_value=(*c,1);I['Roughness'].default_value=r;I['Metallic'].default_value=m;I['Alpha'].default_value=al;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=cr;I['Transmission Weight'].default_value=tr
    if em:I['Emission Color'].default_value=(*em,1);I['Emission Strength'].default_value=es
    return M
def link(o,M=None):
    S.collection.objects.link(o)
    if M:o.data.materials.append(M)
    return o
def box(x,y,z,sx,sy,sz,M,rot=(0,0,0),bev=0):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Diagonal((sx,sy,sz,1)))
    if bev:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bev,segments=3,affect='EDGES',profile=.5)
    me=D.meshes.new('b');bm.to_mesh(me);bm.free();o=link(D.objects.new('b',me),M);o.location=(x,y,z);o.rotation_euler=rot;return o
def tube(P,r,M,cyc=False,res=4):
    c=D.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=res;s=c.splines.new('POLY');s.points.add(len(P)-1)
    for p,q in zip(s.points,P):p.co=(*q,1)
    s.use_cyclic_u=cyc;c.use_fill_caps=True;return link(D.objects.new('t',c),M)
def tex(M,img,sock='Base Color',strength=None,interp='Cubic'):
    n=M.node_tree;t=n.nodes.new('ShaderNodeTexImage');t.image=D.images.load(os.path.abspath(img));t.interpolation=interp;n.links.new(t.outputs[0],n.nodes['Principled BSDF'].inputs[sock]);return t
def floor(img,sx,sy,rough,coat,cr=.05,bump=None):
    me=D.meshes.new('f');me.from_pydata([(-sx/2,-sy/2,0),(sx/2,-sy/2,0),(sx/2,sy/2,0),(-sx/2,sy/2,0)],[],[(0,1,2,3)]);u=me.uv_layers.new()
    for i,q in enumerate(((0,0),(1,0),(1,1),(0,1))):u.data[i].uv=q
    M=mat('floor',(1,1,1),rough,coat=coat,cr=cr);t=tex(M,img);n=M.node_tree
    if C:
        # close up: finer grain than the picture holds
        q=n.nodes.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value={'soccer':26,'nhl':3}.get(SP,1);q.inputs['Detail'].default_value=6;q.inputs['Roughness'].default_value=.7;g=n.nodes.new('ShaderNodeNewGeometry');n.links.new(g.outputs['Position'],q.inputs['Vector']);mr=n.nodes.new('ShaderNodeMapRange');v={'soccer':.55,'nhl':.05}.get(SP,.03);mr.inputs['From Min'].default_value=.3;mr.inputs['From Max'].default_value=.7;mr.inputs['To Min'].default_value=1-v;mr.inputs['To Max'].default_value=1+v*.6;n.links.new(q.outputs[0],mr.inputs['Value']);mx=n.nodes.new('ShaderNodeVectorMath');mx.operation='SCALE';n.links.new(t.outputs[0],mx.inputs[0]);n.links.new(mr.outputs[0],mx.inputs['Scale']);n.links.new(mx.outputs[0],n.nodes['Principled BSDF'].inputs['Base Color'])
    if bump:
        b=n.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=bump[1];b.inputs['Distance'].default_value=bump[2]
        if bump[0]=='self':n.links.new(t.outputs[0],b.inputs['Height'])
        else:
            q=n.nodes.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=bump[0];q.inputs['Detail'].default_value=3;g=n.nodes.new('ShaderNodeNewGeometry');n.links.new(g.outputs['Position'],q.inputs['Vector']);n.links.new(q.outputs[0],b.inputs['Height'])
        n.links.new(b.outputs[0],n.nodes['Principled BSDF'].inputs['Normal'])
    o=link(D.objects.new('f',me),M);return o
def area(x,y,z,sx,sy,p,c=(1,1,1),to=(0,0,0),spread=180):
    l=D.lights.new('l','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=p;l.color=c;l.spread=math.radians(spread);o=link(D.objects.new('l',l));o.location=(x,y,z);o.rotation_euler=(Vector(to)-o.location).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;return o
def net(fn,nu,nv,r,M,cu=False):
    if C and SP!='vol':return
    for i in range(nu+(0 if cu else 1)):tube([fn(i/nu,j/12) for j in range(13)],r,M,res=1)
    for j in range(nv+1):tube([fn(i/24,j/nv) for i in range(24 if cu else 25)],r,M,cu,res=1)
# ---------- people in the seats: shirt, skin, hair and trousers pick a colour per person
def pmat(n,cols,mul,r):
    M=mat(n,(1,1,1),r);t=M.node_tree;o=t.nodes.new('ShaderNodeObjectInfo');m=t.nodes.new('ShaderNodeMath');m.operation='MULTIPLY';m.inputs[1].default_value=mul;f=t.nodes.new('ShaderNodeMath');f.operation='FRACT';k=t.nodes.new('ShaderNodeValToRGB');k.color_ramp.interpolation='CONSTANT';e=k.color_ramp.elements
    while len(e)<len(cols):e.new(1)
    for i,c in enumerate(cols):e[i].position=i/len(cols);e[i].color=(*c,1)
    t.links.new(o.outputs['Random'],m.inputs[0]);t.links.new(m.outputs[0],f.inputs[0]);t.links.new(f.outputs[0],k.inputs[0]);t.links.new(k.outputs[0],t.nodes['Principled BSDF'].inputs['Base Color']);return M
PHN={'wide':.05,'close':.045,'front':0}[MODE]*(.5 if SP=='soccer' else 1)
def lamps(L,r=.2,es=60,c=(1,.97,.92)):
    M=mat('lamp',(0,0,0),.5,em=c,es=es)
    for p in L:
        bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=10,v_segments=8,radius=r);me=D.meshes.new('lm');bm.to_mesh(me);bm.free();o=link(D.objects.new('lm',me),M);o.location=p;o.visible_diffuse=False;o.visible_glossy=False
PP=None
def people():
    global PP
    if PP:return PP
    sh=[(.012,.014,.02),(.02,.03,.06),(.05,.05,.055),(.45,.45,.44),(.015,.05,.14),(.01,.012,.016),(.16,.02,.025),(.11,.11,.12),(.3,.28,.25),(.03,.035,.05),(.02,.09,.085),(.22,.23,.25),(.05,.03,.02),(.55,.55,.56),(.015,.02,.045),(.09,.07,.05)]
    SH=pmat('shirt',sh,1,.85);SK=pmat('skin',[(.46,.27,.18),(.55,.34,.24),(.25,.13,.08),(.6,.4,.29),(.38,.21,.13)],7.31,.55);HR=pmat('hair',[(.012,.01,.009),(.03,.018,.01),(.008,.008,.008),(.09,.05,.02),(.015,.012,.01),(.2,.19,.18)],13.7,.6);TR=pmat('trs',[(.015,.02,.04),(.02,.02,.022),(.05,.05,.06),(.02,.035,.075)],23.1,.9);PH=mat('phone',(0,0,0),.3,em=(.75,.88,1),es=9)
    def cap(bm,a,b,r0,r1,mi,seg=8):
        a,b=Vector(a),Vector(b);d=b-a;q=d.to_track_quat('Z','Y').to_matrix().to_4x4();k=len(bm.faces);bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r0,radius2=r1,depth=d.length,matrix=Matrix.Translation((a+b)/2)@q)
        for p,r in((a,r0),(b,r1)):bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=5,radius=r,matrix=Matrix.Translation(p))
        for f in bm.faces[k:]:f.material_index=mi
    def ell(bm,p,s,mi,seg=12):
        k=len(bm.faces);bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=8,radius=1,matrix=Matrix.Translation(p)@Matrix.Diagonal((*s,1)))
        for f in bm.faces[k:]:f.material_index=mi
    out=[]
    # the person looks to -y, sits at z .45
    for ps in range(12):
        bm=bmesh.new();ln=[-.02,.05,-.05,.1][ps%4];hx=[0,.03,-.03][ps%3]
        ell(bm,(0,.02,.62),(.17,.125,.2),0);ell(bm,(0,.02-ln*.5,.82),(.2,.125,.18),0);ell(bm,(0,.03-ln*.7,.93),(.205,.1,.085),0)
        cap(bm,(hx*.5,.02-ln*.8,.98),(hx,.01-ln,1.08),.055,.05,1);hz=1.19;ell(bm,(hx,0-ln,hz),(.083,.098,.118),1);ell(bm,(hx,.018-ln,hz+.022),(.092,.1,.112),2)
        if ps in(3,8):ell(bm,(hx,.05-ln,hz-.05),(.1,.075,.14),2)
        for g in(-1,1):
            s=Vector((g*.215,.03-ln*.7,.92))
            if ps in(2,9):e=s+Vector((g*.1,-.12,.2));h=e+Vector((-g*.05,-.05,.25))      # arms up
            elif ps in(5,):e=s+Vector((g*.05,-.12,-.2));h=Vector((g*.03,-.36,.98))          # clapping
            elif ps==7 and g>0:e=s+Vector((.04,-.16,-.12));h=Vector((.07,-.34,1.12))       # holding a phone
            else:e=s+Vector((g*.05,-.06,-.27));h=Vector((g*.1,-.3,.6))
            cap(bm,s,e,.06,.05,0);cap(bm,e,h,.047,.038,0 if ps%2 else 1);ell(bm,h,(.045,.045,.05),1,8)
            cap(bm,(g*.09,.0,.5),(g*.12,-.42,.5),.085,.065,3);cap(bm,(g*.12,-.42,.5),(g*.12,-.4,.06),.06,.05,3)
        if ps==7:
            k=len(bm.faces);bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Translation((.05,-.37,1.16))@Matrix.Diagonal((.075,.012,.14,1)))
            for f in bm.faces[k:]:f.material_index=4
        for f in bm.faces:f.smooth=True
        me=D.meshes.new('p%d'%ps);bm.to_mesh(me);bm.free()
        for m in(SH,SK,HR,TR,PH):me.materials.append(m)
        out.append(me)
    seat=bmesh.new()
    for p,s in(((0,.2,.72),(.46,.05,.5)),((0,-.02,.43),(.46,.42,.05))):bmesh.ops.create_cube(seat,size=1,matrix=Matrix.Translation(p)@Matrix.Diagonal((*s,1)))
    bmesh.ops.bevel(seat,geom=seat.edges[:],offset=.018,segments=2,affect='EDGES');me=D.meshes.new('seat');seat.to_mesh(me);seat.free();me.materials.append(mat('seat',(.012,.022,.05),.45))
    PP=(out,me);return PP
def seats(fr,to,n,dr,dz,base,out,fill=.94,aisle=9,step=.55,skip=None):
    # rows from the line fr->to going up and away along the unit vector out
    P,SE=people();fr,to,out=Vector((*fr,0)),Vector((*to,0)),Vector((*out,0));L=(to-fr).length;d=(to-fr)/L;ang=math.atan2(-out.y,-out.x)+math.pi/2;con=mat('con',(.018,.022,.032),.9);edge=mat('edge',(.10,.13,.15),.7,em=(.12,.55,.45),es=.18)
    for k in range(n):
        z=base+k*dz;m=(fr+to)/2+out*(k*dr);box(m.x,m.y,z/2,L if abs(d.x)>.5 else dr,dr if abs(d.x)>.5 else L,z,con)
        t=step/2;i=0
        while t<L:
            i+=1
            if int(t/aisle)!=int((t-1.15)/aisle) and t>1.2:
                t+=step;continue
            p=fr+d*t+out*(k*dr+.05);o=D.objects.new('se',SE);S.collection.objects.link(o);o.location=(p.x,p.y,z);o.rotation_euler=(0,0,ang)
            if random.random()<fill:
                o=D.objects.new('p',P[7] if random.random()<PHN else random.choice(P[:7]+P[8:]));S.collection.objects.link(o);up=random.random()<.07;o.location=(p.x+random.uniform(-.04,.04),p.y+random.uniform(-.03,.03),z+(.22 if up else 0));o.scale=[random.uniform(.93,1.08)]*3;o.rotation_euler=(0,0,ang+random.uniform(-.25,.25))
            t+=step
        q=aisle
        while q<L:
            p=fr+d*(q+.05)+out*(k*dr-dr/2+.06);box(p.x,p.y,z+.012,1.0 if abs(d.x)>.5 else .05,.05 if abs(d.x)>.5 else 1.0,.02,edge);q+=aisle
LEDM={}
def led(x0,x1,y,z0,h,axis='x',face=-1,es=1.5,span=None,off=0,rep=1):
    # LED ribbon with the shared picture; face = direction it looks along the other axis
    L=x1-x0;sp=span or h*27.3;me=D.meshes.new('led');yy=y
    V=[(x0,yy,z0),(x1,yy,z0),(x1,yy,z0+h),(x0,yy,z0+h)] if axis=='x' else [(yy,x0,z0),(yy,x1,z0),(yy,x1,z0+h),(yy,x0,z0+h)]
    me.from_pydata(V,[],[(0,1,2,3)]);u=me.uv_layers.new();fl=((axis=='x' and face>0) or (axis=='y' and face<0))!=FLIP;U=[(0,0),(L/sp,0),(L/sp,1),(0,1)]
    for i,q in enumerate(U):u.data[i].uv=((L/sp-q[0] if fl else q[0])+off,q[1])
    if es not in LEDM:
        M=mat('led%s'%es,(0,0,0),.25,em=(1,1,1),es=es);tex(M,'led.png','Emission Color');LEDM[es]=M
    link(D.objects.new('led',me),LEDM[es]);dk=mat('ledb',(.01,.012,.018),.5)
    if axis=='x':box((x0+x1)/2,y-face*.09,z0+h/2,L,.16,h+.06,dk)
    else:box(y-face*.09,(x0+x1)/2,z0+h/2,.16,L,h+.06,dk)
white=mat('w',(.86,.87,.88),.28,coat=.4);rope=mat('rope',(.9,.92,.95),.7,em=(1,1,1),es=.12);steel=mat('st',(.5,.52,.56),.28,1);dark=mat('dk',(.008,.012,.022),.55);FRONT=[]
if SP=='nba':
    floor('bball.png',34,20.4,.32,.5,.10);box(0,0,-.1,70,60,.15,dark);KEEP=set(S.collection.objects)
    for g in(-1,1):
        hx=g*41.75*ft;bx=g*43*ft;gl=mat('gl%d'%g,(.55,.75,.9),.02,al=.07 if C else .13);box(bx,0,3.5,.03,1.83,1.07,gl)
        fr=mat('fr',(.8,.82,.85),.3,.6)
        for z in(3.5-.535,3.5+.535):box(bx,0,z,.05,1.88,.045,fr)
        for y in(-.915,.915):box(bx,y,3.5,.05,.045,1.07,fr)
        box(bx,0,2.955,.075,1.9,.07,mat('padb',(.01,.03,.07),.5),bev=.02)
        sq=mat('sq',(.95,.95,.95),.4,em=(1,1,1),es=.25)
        for z,w,h in((3.2,.59,.05),(3.65,.59,.05)):box(bx-g*.018,0,z,.006,w+.05,h,sq)
        for y in(-.295,.295):box(bx-g*.018,y,3.425,.006,.05,.45,sq)
        org=mat('rim%d'%g,(.95,.16,.015),.3,em=(1,.16,.01),es=.25,coat=.5);N=48
        front=lambda a:-math.cos(a)*g*.85-math.sin(a)*.53>0
        A=[(hx+.23*math.cos(t*2*math.pi/N),.23*math.sin(t*2*math.pi/N),3.05) for t in range(N)];tube(A,.0135,org,True)
        fa=[t for t in range(N) if front(t*2*math.pi/N)];i0=next(t for t in range(N) if front(t*2*math.pi/N) and not front((t-1)*2*math.pi/N));F=[A[(i0+j)%N] for j in range(len(fa))];q=tube(F,.0137,org);FRONT.append(q)
        box((hx+g*.23+bx)/2,0,3.04,abs(bx-hx)-.23+.02,.16,.03,org);box(bx-g*.03,0,3.0,.03,.2,.16,org)
        for k in range(12):
            a=k*math.pi/6
            if not C:
                for d in(-1,1):tube([(hx+(.23-.1*v/6)*math.cos((k+d*v*.33)*math.pi/6),(.23-.1*v/6)*math.sin((k+d*v*.33)*math.pi/6),3.04-.45*v/6) for v in range(7)],.0075,rope,res=1)
        sx=g*(47*ft+1.9);pd=mat('pad%d'%g,(.012,.05,.13),.42,coat=.3);box(sx,0,.5,1.7,1.05,1.0,pd,bev=.09);box(sx-g*.86,0,1.15,.22,.5,1.5,pd,bev=.08)
        blk=mat('blk',(.03,.035,.045),.35,.7)
        for y in(-.2,.2):tube([(sx-g*.1,y,.9),(sx-g*.7,y,2.6),(bx+g*.42,y,3.32),(bx+g*.04,y,3.45)],.055,blk);tube([(sx+g*.4,y,.9),(bx+g*.42,y,3.05),(bx+g*.04,y,3.1)],.04,blk)
        # shot clock box over the board (dark, no numbers)
        box(bx+g*.12,0,4.33,.12,.5,.36,blk,bev=.02);box(bx+g*.055,0,4.33,.01,.42,.28,mat('sc',(.02,.02,.02),.2,em=(1,.12,.03),es=.12))
        for y in(-.95,.95):box(bx-g*.005,y,3.5,.02,.03,1.05,mat('rl',(.3,.01,.01),.3,em=(1,.05,.03),es=.35))
    HOOP=[o for o in S.collection.objects if o not in KEEP]
    for o in HOOP:
        g=1 if (o.location.x if o.type!='CURVE' else o.data.splines[0].points[0].co.x)>0 else -1;K=1.35;px=g*47*ft;o.location=(px+(o.location.x-px)*K,o.location.y*K,o.location.z*K);o.scale=(K,K,K)
    # scorer's table and courtside seats on the far side
    led(-7,7,8.85,.06,.72,es=1.35);box(0,9.25,.42,14,.75,.84,dark,bev=.03);led(-15.2,-7.6,8.95,.06,.5,es=1.2,off=.3);led(7.6,15.2,8.95,.06,.5,es=1.2,off=.6)
    seats((-15.6,9.75),(15.6,9.75),1,.8,.0,.02,(0,1),.96,99,.6)
    seats((-19,11.1),(19,11.1),13,.84,.42,.55,(0,1),.95,7.3)
    led(-19,19,22.3,6.35,.8,es=1.8)
    for g in(-1,1):
        led(-7.6,7.6,g*18.2,.05,.72,'y',-g,es=1.25);seats((g*19.2,-11),(g*19.2,12),16 if C else 11,.84,.42,.3,(g,0),.95,6.4)
    for x in(-11,-3.7,3.7,11):
        for y in(-6,1,8):area(x,y,15.5,3.2,2.6,300,(1,.965,.91),(x*.96,y*.9,0),120).visible_glossy=C
    for x in(-15,-9,-3,3,9,15):area(x,24,17,6.3,1.3,150,(.8,.9,1),(x*.8,4,0),110)
    area(0,-24,15,30,6,330,(1,.95,.9),(0,4,0)).visible_glossy=C;area(0,16,14,40,3,170,(.42,.6,1),(0,17,2));area(-24,0,14,3,20,100,(.4,.6,1),(-22,0,3));area(24,0,14,3,20,100,(.4,.6,1),(22,0,3))
    CAM=((0,-29.6,26.6),(0,1.55,0),45.5)
if SP=='soccer':
    floor('t_soccer.png',140,96,.8,0,bump=(55,.35,.05));box(0,0,-.3,260,220,.4,dark);k=1.5
    for g in(-1,1):
        x=g*52.5;w=3.66*k;h=2.44*k
        for q in range(1 if C else 1):
            P=[(x,-w,0),(x,-w,h),(x,w,h),(x,w,0)];o=tube(P,.12 if C else .17,white,res=8);FRONT.append(o)
        gy=mat('gy',(.25,.27,.3),.4,.6)
        for y in(-w,w):tube([(x+g*.1,y,h),(x+g*2.6,y,h),(x+g*3.6,y,.05)],.05,gy)
        tube([(x+g*3.6,-w,.05),(x+g*3.6,w,.05)],.05,gy)
        net(lambda u,v:(x+g*(2.6*v),-w+2*w*u,h),18,4,.028,rope);net(lambda u,v:(x+g*(2.6+1.0*v),-w+2*w*u,h*(1-v)),18,7,.028,rope)
        for y in(-w,w):net(lambda u,v:(x+g*(2.6+1.0*v)*u,y,h*(1-v)),5,7,.028,rope)
        for y in(-34,34):tube([(x,y,0),(x,y,1.9)],.05,white);box(x-g*.45,y,1.65,.85,.04,.5,mat('fl',(1,.42,.02),.5,em=(1,.35,0),es=.5))
    led(-57,57,38.7,.05,1.5,es=1.45);seats((-62,43),(62,43),26,.85,.5,1.2,(0,1),.93,13)
    led(-62,62,65.8,14.4,1.5,es=2.0)
    for g in(-1,1):led(-36,36,g*58.6,.05,1.5,'y',-g,es=1.35);seats((g*63,-46),(g*63,44),26 if C else 17,.85,.5,1.2,(g,0),.93,13)
    for x,y in((-62,58),(62,58),(-62,-70),(62,-70)):area(x,y,46,10,6,17500,(.95,.98,1),(x*.12,0,0),100)
    for x in(-24,24):area(x,62,44,12,4,8600,(.95,.98,1),(x*.6,-4,0),110);area(x,-80,44,12,4,10000,(.95,.98,1),(x*.6,4,0),110)
    area(0,52,34,120,6,6500,(.45,.62,1),(0,56,4))
    CAM=((0,-117,105),(0,4.6,0),45.5)
if SP=='nhl':
    a,b=100*ft,42.5*ft;R=28*ft;f=floor('hockey.png',200*ft,85*ft,.2,.7,.075,bump=(1.1,.05,.02));P=[]
    for cx,cy,t0 in((a-R,b-R,0),(-(a-R),b-R,90),(-(a-R),-(b-R),180),(a-R,-(b-R),270)):
        for t in range(25):q=math.radians(t0+t*3.75);P.append((cx+R*math.cos(q),cy+R*math.sin(q)))
    def wall(z0,z1,M,o=0,flt=None,uv=None):
        n=len(P);Q=[(x*(1+o/a),y*(1+o/b)) for x,y in P];v=[(x,y,z) for z in(z0,z1) for x,y in Q];f=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n) if not flt or flt((P[i][1]+P[(i+1)%n][1])/2)];me=D.meshes.new('w');me.from_pydata(v,[],f);
        if uv:
            s=[0]
            for i in range(n):s.append(s[-1]+math.dist(P[i],P[(i+1)%n]))
            u=me.uv_layers.new();j=0
            for fc in f:
                i=fc[0]
                for q in((s[i],0),(s[i+1],0),(s[i+1],1),(s[i],1)):u.data[j].uv=((1 if FLIP else -1)*q[0]/uv,q[1]);j+=1
        link(D.objects.new('w',me),M)
    bb=lambda y:y>-b+.3
    adm=mat('ad',(1,1,1),.3,coat=.4);tex(adm,'boards.png')
    wall(.2,1.05,adm,flt=bb,uv=21);wall(0,.2,mat('kick',(.85,.62,.02),.35),flt=bb,o=-.01);wall(1.05,1.13,mat('rail',(.02,.1,.3),.35),flt=bb,o=-.02);wall(1.13,2.75,mat('glass',(.8,.93,1),.03,al=.07),flt=bb)
    pst=mat('pst',(.55,.58,.62),.3,.8);acc=0
    for i in range(len(P)):
        acc+=math.dist(P[i-1],P[i])
        if P[i][1]>-b+1:
            x0,y0=P[i-1];n=max(1,int(math.dist(P[i-1],P[i])/2.4))
            for j in range(n):
                if n>1 or i%3==0:q=(j+1)/n;box(x0+(P[i][0]-x0)*q,y0+(P[i][1]-y0)*q,1.94,.045,.045,1.62,pst)
    n=len(P);O=[(x*1.35,y*1.6) for x,y in P];me=D.meshes.new('o');me.from_pydata([(x,y,.03) for x,y in P]+[(x,y,.03) for x,y in O],[],[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]);link(D.objects.new('o',me),dark);box(0,0,-.2,150,110,.2,dark);red=mat('red',(.72,.012,.02),.25,coat=.6)
    for g in(-1,1):
        x=g*89*ft;k=1.35;h=1.22*k;w=.915*k;o=tube([(x,-w,0),(x,-w,h),(x,w,h),(x,w,0)],.042 if C else .06,red,res=8);FRONT.append(o);tube([(x,-w,.03),(x+g*1.3,-w*.8,.03),(x+g*1.3,w*.8,.03),(x,w,.03)],.04,mat('wb',(.8,.8,.82),.4));tube([(x+g*.55,-w*.9,h),(x+g*.55,w*.9,h)],.025,red)
        for y in(-w,w):tube([(x,y,h),(x+g*.55,y*.95,h),(x+g*1.3,y*.8,.05)],.025,red)
        net(lambda u,v:(x+g*(.55+.75*v),(-w+2*w*u)*(1-.2*v),h*(1-v)),14,9,.011,rope);net(lambda u,v:(x+g*.55*v,-w+2*w*u,h),14,3,.011,rope)
        for s in(-1,1):net(lambda u,v:(x+g*(.55+.75*v)*u,s*w*(1-.2*v*u),h*(1-v)),4,9,.011,rope)
    seats((-31,b+1.7),(31,b+1.7),15,.86,.45,.55,(0,1),.95,9);led(-32,32,b+15.4,7.6,1.0,es=1.9)
    for g in(-1,1):seats((g*(a+1.6),-13),(g*(a+1.6),16),16 if C else 11,.86,.45,.5,(g,0),.95,9)
    for x in(-24,-12,0,12,24):
        for y in(-9,0,9):area(x,y,17,3.4,2.4,560,(.93,.97,1),(x*.97,y*.95,0),120).visible_glossy=C
    for x in(-25,-15,-5,5,15,25):area(x,30,18,10.4,1.3,300,(.85,.93,1),(x*.8,4,0),110)
    area(0,-34,18,46,8,1000,(.94,.97,1),(0,0,0)).visible_glossy=C;area(0,20,15,60,3,430,(.42,.6,1),(0,20,3))
    CAM=((0,-54.5,50.5),(0,2.5,0),45)
if SP=='vol':
    floor('volley.png',28,17,.34,.4,.13);box(0,0,-.1,70,60,.15,dark);h=2.43;pd=mat('pd',(.01,.04,.13),.4,coat=.3)
    for y in(-5.3,5.3):tube([(0,y,0),(0,y,2.62)],.055,steel);box(0,y,.98,.27,.27,1.9,pd,bev=.05);tube([(0,y,2.45),(0,y+(.45 if y<0 else -.45),2.43)],.01,steel)
    nt=mat('nt',(.02,.02,.025),.8);net(lambda u,v:(0,-4.75+9.5*u,h-1.0*v),64,9,.007 if not C else .005,nt);box(0,0,h-.02,.035,9.6,.085,white);box(0,0,h-1,.03,9.6,.055,white)
    for y in(-4.5,4.5):
        for i in range(9):tube([(0,y,h-1+i*.2),(0,y,h-1+(i+1)*.2)],.014,mat('ant%d'%(i%2),(.85,.02,.03) if i%2 else (.95,.95,.95),.4))
        box(0,y,h-.5,.04,.06,1.0,white)
    # the referee's stand
    bl=mat('bl',(.03,.04,.06),.4,.5)
    for a1 in(-.35,.35):
        for b1 in(5.75,6.55):tube([(a1,b1,0),(a1*.8,b1,1.5)],.03,bl)
    box(0,6.15,1.5,.75,.9,.06,bl);box(0,6.15,.95,.72,.85,.5,pd,bev=.04)
    led(-13.4,13.4,7.75,.05,.72,es=1.4);seats((-15.6,8.8),(15.6,8.8),14,.84,.42,.35,(0,1),.95,7.3);led(-16,16,20.8,6.5,.8,es=1.8)
    for g in(-1,1):led(-6.9,6.9,g*14.1,.05,.72,'y',-g,es=1.25);seats((g*15.1,-8.4),(g*15.1,8.4),14 if C else 9,.84,.42,.35,(g,0),.95,6.4)
    for x in(-9,-3,3,9):
        for y in(-5,1,7):area(x,y,14,3,2.4,215,(1,.975,.94),(x*.96,y*.9,0),120).visible_glossy=C
    for x in(-13,-7,0,7,13):area(x,21,15,6.8,1.2,120,(.8,.9,1),(x*.8,4,0),110)
    area(0,-20,13,26,6,240,(1,.96,.92),(0,3,0)).visible_glossy=C;area(0,14,12,36,3,150,(.42,.6,1),(0,15,2))
    CAM=((-7.4,-21.6,16.4),(.1,.75,.1),41.5)
if C:CAM={'nba':((6.4,-3.9,2.55),(12.25,.12,4.02),37),'soccer':((36.5,-17.5,3.4),(53.2,1.0,2.35),36),'nhl':((19.9,-6.1,1.75),(27.6,.15,1.1),39),'vol':((-14.6,-7.2,1.55),(-4.6,-.6,1.5),52)}[SP]
if C and MODE=='close':
    # what the wide camera never sees: the upper deck, the roof lights
    tr=mat('truss',(.03,.035,.045),.6,.4)
    if SP=='nba':
        led(-26,26,35.3,7.3,1.0,'y',-1,es=1.6);seats((36,-27),(36,29),12,.86,.55,7.6,(1,0),.95,7.5);led(-24,24,23.6,7.0,.8,es=1.6)
        lamps([(x,y,z) for x,z in((40,17.4),(44,18.6),(48,19.8)) for y in range(-22,30,3)],.17,45);area(26,2,16,8,26,1500,(.7,.82,1),(34,2,5));area(20,-12,12,8,8,500,(1,.95,.9),(12,0,4))
        for y in range(-24,32,6):box(44,y,18.9,14,.18,.5,tr,(0,-.28,0))
    if SP=='vol':
        led(-24,24,31,6.4,.9,'y',-1,es=1.6);seats((31.6,-24),(31.6,24),11,.86,.55,6.7,(1,0),.95,7.5);seats((-24,23),(30,23),10,.86,.55,6.9,(0,1),.95,7.5)
        lamps([(x,y,z) for x,z in((14,12.6),(20,13.4),(26,14.2),(33,15.6)) for y in range(-18,22,4)],.15,40);area(18,0,13,8,26,900,(.7,.82,1),(28,0,4));area(0,16,13,30,5,700,(.7,.82,1),(0,22,5))
    if SP=='nhl':
        led(-24,24,48.5,8.4,1.1,'y',-1,es=1.6);seats((49.2,-24),(49.2,26),14,.86,.55,8.7,(1,0),.95,9);seats((8,b+16.2),(60,b+16.2),12,.86,.55,8.8,(0,1),.95,9)
        lamps([(x,y,z) for x,z in((44,15.4),(50,17),(56,18.5)) for y in range(-20,34,3)],.17,45);area(38,4,17,10,30,2600,(.75,.86,1),(44,6,5))
    if SP=='soccer':
        led(-46,46,86.5,15,1.6,'y',-1,es=1.8);seats((88,-46),(88,62),22,.86,.62,17,(1,0),.94,13)
        lamps([(100,y,z) for y in range(-40,70,3) for z in(37.5,39)],.42,60);area(74,0,40,14,60,26000,(.8,.9,1),(82,8,6))
c=D.cameras.new('c');c.sensor_width=36;c.lens=36/(2*math.tan(math.radians(CAM[2])/2));c.clip_end=600;o=link(D.objects.new('c',c));o.location=CAM[0];o.rotation_euler=(Vector(CAM[1])-o.location).to_track_quat('-Z','Y').to_euler();S.camera=o
if C:c.dof.use_dof=True;c.dof.focus_distance=(Vector(CAM[1])-o.location).length;c.dof.aperture_fstop={'nba':.32,'soccer':.075,'nhl':.17,'vol':.22}[SP];c.dof.aperture_blades=0
if MODE=='front':
    # only the parts that stand in front of the ball
    for q in S.collection.objects:
        if q.type in('MESH','CURVE') and q not in FRONT:q.visible_camera=False
    S.render.film_transparent=True;c.dof.use_dof=False
elif C and SP!='vol':
    for q in FRONT:
        if SP=='nba':q.hide_render=True
w=D.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.012,.022,.05,1);w.node_tree.nodes['Background'].inputs[1].default_value=.5
S.render.engine='CYCLES';S.cycles.samples=SMP;S.cycles.use_denoising=True;S.cycles.max_bounces=6;S.cycles.transparent_max_bounces=16;S.cycles.adaptive_threshold=.015;S.cycles.sample_clamp_indirect=6;S.cycles.blur_glossy=.3

if MODE=='wide':
    a0,b0={'nba':(90,750),'soccer':(30,720),'nhl':(50,650),'vol':(40,760)}[SP];S.render.use_border=True;S.render.border_min_x=0;S.render.border_max_x=1;S.render.border_min_y=1-(b0+4)/800;S.render.border_max_y=1-(a0-4)/800
S.render.resolution_x=W;S.render.resolution_y=H;S.view_settings.view_transform='AgX'
try:S.view_settings.look='AgX - Medium High Contrast'
except Exception as e:print(e)
S.view_settings.exposure={'nba':.25,'soccer':.1,'nhl':-.15,'vol':.2}[SP]+(-.4 if C and SP=='soccer' else -.1 if C and SP=='nhl' else .2 if C and SP=='nba' else 0)+(float(os.environ.get('EXP','0')))
bpy.context.view_layer.update();P=o.calc_matrix_camera(bpy.context.evaluated_depsgraph_get(),x=W,y=H)@o.matrix_world.inverted();n=SP+{'wide':'','close':'_c','front':'_f'}[MODE]+('m' if FLIP else '')
json.dump([[P[i][j] for j in range(4)] for i in(0,1,3)],open(n+'.json','w'));S.render.filepath=os.path.abspath(n+'.png');bpy.ops.render.render(write_still=True)
