import bpy,sys,math,json,random
from mathutils import Vector
SP,W,H,SMP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);C=len(sys.argv)>5;random.seed(3)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;D=bpy.data
def mat(n,c,r=.5,m=0,em=None,es=0,al=1,coat=0):
    M=D.materials.new(n);M.use_nodes=True;b=M.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m;b.inputs['Alpha'].default_value=al;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.08
    if em: b.inputs['Emission Color'].default_value=(*em,1);b.inputs['Emission Strength'].default_value=es
    return M
def link(o,M=None):
    S.collection.objects.link(o)
    if M: o.data.materials.append(M)
    return o
def box(x,y,z,sx,sy,sz,M,rot=(0,0,0)):
    me=D.meshes.new('b');v=[(a*sx/2,b*sy/2,c*sz/2) for a in(-1,1) for b in(-1,1) for c in(-1,1)];me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]);o=link(D.objects.new('b',me),M);o.location=(x,y,z);o.rotation_euler=rot;return o
def tube(P,r,M,cyc=False):
    c=D.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=4;s=c.splines.new('POLY');s.points.add(len(P)-1)
    for p,q in zip(s.points,P): p.co=(*q,1)
    s.use_cyclic_u=cyc;return link(D.objects.new('t',c),M)
def floor(img,sx,sy,rough,coat,bump=0):
    me=D.meshes.new('f');me.from_pydata([(-sx/2,-sy/2,0),(sx/2,-sy/2,0),(sx/2,sy/2,0),(-sx/2,sy/2,0)],[],[(0,1,2,3)]);u=me.uv_layers.new()
    for i,q in enumerate(((0,0),(1,0),(1,1),(0,1))): u.data[i].uv=q
    M=mat('floor',(1,1,1),rough,coat=coat);n=M.node_tree;t=n.nodes.new('ShaderNodeTexImage');t.image=D.images.load(__import__('os').path.abspath(img));n.links.new(t.outputs[0],n.nodes['Principled BSDF'].inputs['Base Color']);link(D.objects.new('f',me),M)
def area(x,y,z,sx,sy,p,c=(1,1,1),to=(0,0,0)):
    l=D.lights.new('l','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=p*.5;l.color=c;o=link(D.objects.new('l',l));o.location=(x,y,z);o.rotation_euler=(Vector(to)-o.location).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;return o
def net(fn,nu,nv,r,M,cu=False):
    if C and SP!='vol': return
    # rope net over a surface fn(u,v)
    for i in range(nu+(0 if cu else 1)): tube([fn(i/nu,j/12) for j in range(13)],r,M)
    for j in range(nv+1): tube([fn(i/24,j/nv) for i in range(24 if cu else 25)],r,M,cu)
# --- crowd: seated people as small instanced meshes on raked stands
def person():
    out=[]
    cols=[(.75,.08,.09),(.05,.18,.5),(.8,.8,.8),(.05,.05,.06),(.9,.62,.1),(.1,.38,.2),(.35,.36,.4),(.55,.1,.3),(.1,.45,.6)]
    sk=[(.75,.5,.36),(.45,.27,.17),(.86,.65,.5)]
    for i,c in enumerate(cols):
        bm=__import__('bmesh').new();import bmesh
        bmesh.ops.create_uvsphere(bm,u_segments=8,v_segments=6,radius=.26,matrix=__import__('mathutils').Matrix.Translation((0,0,.38))@__import__('mathutils').Matrix.Diagonal((1,.7,1.45,1)))
        k=len(bm.faces);bmesh.ops.create_uvsphere(bm,u_segments=8,v_segments=6,radius=.135,matrix=__import__('mathutils').Matrix.Translation((0,0,.9)))
        bm.faces.ensure_lookup_table()
        for f in bm.faces: f.smooth=True;f.material_index=0 if f.index<k and f.index>=0 else 1
        for q,f in enumerate(bm.faces): f.material_index=0 if q<k else 1
        me=D.meshes.new('p');bm.to_mesh(me);bm.free();me.materials.append(mat('c%d'%i,[v*.6+.02 for v in c],.85));me.materials.append(mat('s%d'%i,[v*.75 for v in sk[i%3]],.7));out.append(me)
    return out
PP=None
def stand(x0,x1,y,z,n,dr,dz,face,scale=1,fill=.93,axis='x'):
    global PP
    PP=PP or person();c=mat('conc',(.045,.05,.065),.9)
    for k in range(n):
        yy=y+face*k*dr;zz=z+k*dz;L=x1-x0;m=(x0+x1)/2
        if axis=='x': box(m,yy,zz/2,L,dr,max(zz,.05),c)
        else: box(yy,m,zz/2,dr,L,max(zz,.05),c)
        t=x0+.3*scale
        while t<x1:
            if random.random()<fill and (int((t-x0)/(8*scale))!=int((t-x0-.9*scale)/(8*scale)))==False:
                o=D.objects.new('p',random.choice(PP));S.collection.objects.link(o);j=random.uniform(-.06,.06);o.location=(t+j,yy,zz+.02) if axis=='x' else (yy,t+j,zz+.02);o.scale=[scale*random.uniform(.92,1.1)]*3
                o.rotation_euler=(0,0,(0 if axis=='x' else math.pi/2)+random.uniform(-.3,.3))
            t+=.58*scale
def boards(x0,x1,y,h,axis='x',flip=1,txt='PROTO  LIVE',ts=.62):
    L=x1-x0;m=(x0+x1)/2;K=[(.02,.22,.9),(.9,.06,.1),(.02,.22,.9),(.95,.55,.02)];n=max(2,int(L/(h*7)))
    for i in range(n):
        q=x0+L*(i+.5)/n;M=mat('led%d'%i,(0,0,0),.4,em=K[i%4],es=.75)
        if axis=='x': box(q,y,h/2,L/n-.03,.08,h,M)
        else: box(y,q,h/2,.08,L/n-.03,h,M)
        if C: continue
        c=D.curves.new('tx','FONT');c.body=txt;c.size=h*ts;c.align_x='CENTER';c.align_y='CENTER';c.extrude=.002;o=link(D.objects.new('tx',c),mat('tw%d'%i,(1,1,1),.4,em=(1,1,1),es=2.6))
        if axis=='x': o.location=(q,y-.05*flip,h/2);o.rotation_euler=(math.pi/2,0,0)
        else: o.location=(y-.05*flip,q,h/2);o.rotation_euler=(math.pi/2,0,-math.pi/2 if flip>0 else math.pi/2)
white=mat('w',(.92,.92,.92),.35);rope=mat('rope',(.95,.95,.95),.7,em=(1,1,1),es=.15);steel=mat('st',(.55,.57,.6),.3,1);dark=mat('dk',(.02,.025,.04),.6)
ft=.3048
if SP=='nba':
    floor('bball.png',34,20.4,.32,.55);box(0,0,-.1,60,50,.15,dark);KEEP=set(S.collection.objects)
    for g in(-1,1):
        hx=g*41.75*ft;bx=g*43*ft
        gl=mat('gl%d'%g,(.75,.88,1),.05,al=.22);box(bx,0,3.5,.04,1.83,1.07,gl)
        for a,b in((3.5-.535,3.5-.535),(3.5+.535,3.5+.535)): tube([(bx,-.915,a),(bx,.915,b)],.03,white)
        for y in(-.915,.915): tube([(bx,y,2.965),(bx,y,4.035)],.03,white)
        P=[(bx-g*.03,-.3,3.2),(bx-g*.03,.3,3.2),(bx-g*.03,.3,3.65),(bx-g*.03,-.3,3.65)];tube(P,.022,white,True)
        org=mat('rim%d'%g,(1,.2,.02),.35,em=(1,.18,.01),es=.7);tube([(hx+.23*math.cos(t*math.pi/16),.23*math.sin(t*math.pi/16),3.05) for t in range(32)],.022,org,True);tube([(hx+g*.23,0,3.05),(bx,0,3.05)],.03,org)
        for k in range(0 if C else 12):
            for d in(-1,1): tube([(hx+(.23-.1*v/6)*math.cos((k+d*v*.33)*math.pi/6),(.23-.1*v/6)*math.sin((k+d*v*.33)*math.pi/6),3.04-.45*v/6) for v in range(7)],.008,rope)
        sx=g*(47*ft+1.25);box(sx,0,.45,1.3,.9,.9,mat('pad%d'%g,(.02,.08,.3),.5));tube([(sx,0,.8),(sx-g*.25,0,3.1),(bx+g*.05,0,3.5)],.09,steel);tube([(sx+g*.3,0,.8),(bx+g*.05,0,3.15)],.05,steel)
    # hoops drawn a third larger than life
    HOOP=[o for o in S.collection.objects if o.type in('CURVE','MESH') and o.name.split('.')[0] in('t','b') and o not in KEEP]
    for o in HOOP:
        g=1 if (o.location.x or (o.data.splines[0].points[0].co.x if o.type=='CURVE' else 0))>0 else -1;K=1.35;px=g*47*ft
        o.location=(px+(o.location.x-px)*K,o.location.y*K,o.location.z*K);o.scale=(K,K,K)
    boards(-14.5,14.5,8.9,.75);stand(-17.5,17.5,9.9,.12,13,.86,.42,1);
    for g in(-1,1): boards(-7.5,7.5,g*17.1,.75,'y',g);stand(-9,9,g*18.1,.12,16 if C else 9,.86,.42,g,axis='y')
    for x in(-10,0,10): area(x,-1,15,6,6,1500,(1,.96,.9),(x*.9,0,0))
    area(0,16,13,40,3,260,(.55,.65,1),(0,16,3));area(0,-20,12,30,6,900,(1,.95,.9),(0,2,0))
    CAM=((0,-28.2,28.4),(0,1.25,0),45.5)
if SP=='soccer':
    floor('soccer.png',121,82,.85,0);box(0,0,-.3,220,180,.4,dark)
    k=1.5
    for g in(-1,1):
        x=g*52.5;tube([(x,-3.66*k,0),(x,-3.66*k,2.44*k),(x,3.66*k,2.44*k),(x,3.66*k,0)],.17,white)
        b=x+g*3.2
        net(lambda u,v:(x+g*3.2*v,-3.66*k+7.32*k*u,2.44*k*(1-.25*v)),16,4,.03,rope);net(lambda u,v:(b+g*.4*v,-3.66*k+7.32*k*u,2.44*k*.75*(1-v)),16,6,.03,rope)
        for y in(-3.66*k,3.66*k): net(lambda u,v:(x+g*3.2*u,y,2.44*k*(1-.25*u)*(1-v)),5,6,.03,rope)
        for y in(-34,34): tube([(x,y,0),(x,y,2.4)],.07,white);box(x-g*.55,y,2.1,1.1,.05,.6,mat('fl',(1,.55,.02),.5,em=(1,.4,0),es=.6))
    boards(-54,54,39,2.0);stand(-62,62,43.5,.5,17,2.05,1.15,1,2.3)
    for g in(-1,1): boards(-37,37,g*59.3,2.0,'y',g);stand(-40,40,g*63.5,.5,18 if C else 10,2.05,1.1,g,2.3,axis='y')
    for x in(-55,-18,18,55): area(x,50,55,14,8,42000,(.96,.98,1),(x*.5,-5,0));area(x,-75,55,14,8,42000,(.96,.98,1),(x*.5,10,0))
    CAM=((0,-113,112),(0,3.6,0),45.5)
if SP=='nhl':
    a,b=100*ft,42.5*ft;R=28*ft;floor('hockey.png',200*ft,85*ft,.22,.7)
    P=[]
    for cx,cy,t0 in((a-R,b-R,0),(-(a-R),b-R,90),(-(a-R),-(b-R),180),(a-R,-(b-R),270)):
        for t in range(13): q=math.radians(t0+t*7.5);P.append((cx+R*math.cos(q),cy+R*math.sin(q)))
    def wall(z0,z1,M,o=0,flt=None):
        n=len(P);v=[(x,y,z) for z in(z0,z1) for x,y in P];f=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n) if not flt or flt((P[i][1]+P[(i+1)%n][1])/2)];me=D.meshes.new('w');me.from_pydata(v,[],f);link(D.objects.new('w',me),M)
    bb=lambda y:y>-b+.3
    wall(.22,1.1,mat('bd',(.93,.94,.96),.35),flt=bb);wall(0.0,.22,mat('kick',(.95,.75,.03),.4),flt=bb);wall(1.1,1.2,mat('rail',(.75,.05,.08),.4),flt=bb);wall(1.2,2.7,mat('glass',(.7,.85,1),.05,al=.1),flt=bb)
    # corners outside the ice are covered
    n=len(P);O=[]
    for x,y in P: m=1.35;O.append((x*1.12,y*m))
    me=D.meshes.new('o');me.from_pydata([(x,y,.03) for x,y in P]+[(x,y,.03) for x,y in O],[],[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]);link(D.objects.new('o',me),dark);box(0,0,-.2,130,90,.2,dark)
    red=mat('red',(.85,.02,.03),.35)
    for g in(-1,1):
        x=g*89*ft;k=1.35;h=1.22*k;w=.915*k;tube([(x,-w,0),(x,-w,h),(x,w,h),(x,w,0)],.07,red);tube([(x,-w,.04),(x+g*1.3,-w*.8,.04),(x+g*1.3,w*.8,.04),(x,w,.04)],.05,red)
        net(lambda u,v:(x+g*(.6+.7*v)*1,(-w+2*w*u)*(1-.2*v),h*(1-v)),12,8,.013,rope);net(lambda u,v:(x+g*.6*v,-w+2*w*u,h),12,3,.013,rope)
        for s in(-1,1): net(lambda u,v:(x+g*(.6+.7*v)*u,s*w*(1-.2*v*u),h*(1-v)),4,8,.013,rope)
    stand(-31,31,b+2.0,.9,13,.95,.55,1,1.15)
    for g in(-1,1): stand(-12,12,g*(a+2),.9,16 if C else 9,.95,.55,g,1.15,axis='y')
    for x in(-24,-8,8,24): area(x,0,20,8,8,4300,(.94,.97,1),(x*.9,0,0))
    area(0,-32,18,50,6,3800,(.94,.97,1),(0,0,0));area(0,22,16,60,3,500,(.5,.62,1),(0,20,3))
    CAM=((0,-52,55),(0,2.0,0),45)
if SP=='vol':
    floor('volley.png',28,17,.35,.35);box(0,0,-.1,60,50,.15,dark);h=2.43
    for y in(-5.2,5.2): tube([(0,y,0),(0,y,2.6)],.07,steel);box(0,y,.75,.3,.3,1.5,mat('pd',(.02,.1,.45),.5))
    net(lambda u,v:(0,-5+10*u,h-1.0*v),60,10,.008,rope);box(0,0,h,.03,10,.08,white);box(0,0,h-1,.03,10,.06,white)
    for y in(-4.5,4.5): tube([(0,y,h-1),(0,y,h+.8)],.018,mat('ant',(.95,.05,.05),.4))
    boards(-13,13,7.7,.7);stand(-15,15,8.7,.12,12,.86,.42,1)
    for g in(-1,1): boards(-6.5,6.5,g*14,.7,'y',g);stand(-8,8,g*15,.12,8,.86,.42,g,axis='y')
    for x in(-8,0,8): area(x,-1,14,6,6,1250,(1,.97,.93),(x*.9,0,0))
    area(0,15,13,36,3,240,(.55,.65,1),(0,15,3));area(0,-18,12,26,6,800,(1,.97,.93),(0,2,0))
    CAM=((-7,-20.5,17.5),(.15,.55,0),41.5)
if C: CAM={'nba':((5.3,-3.0,3.7),(12.3,.1,3.95),42),'soccer':((35.5,-15.5,5.6),(53.2,1.2,2.2),36),'nhl':((20.2,-5.4,2.9),(27.6,.2,1.12),41)}[SP]
c=D.cameras.new('c');c.sensor_width=36;c.lens=36/(2*math.tan(math.radians(CAM[2])/2));o=link(D.objects.new('c',c));o.location=CAM[0];o.rotation_euler=(Vector(CAM[1])-o.location).to_track_quat('-Z','Y').to_euler();S.camera=o
if C: c.dof.use_dof=True;c.dof.focus_distance=(Vector(CAM[1])-o.location).length;c.dof.aperture_fstop={'nba':.35,'soccer':.12,'nhl':.35}[SP]
w=D.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.03,.06,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7
S.render.engine='CYCLES';S.cycles.samples=SMP;S.cycles.use_denoising=True;S.cycles.max_bounces=5;S.cycles.transparent_max_bounces=12;S.cycles.adaptive_threshold=.02
S.render.resolution_x=W;S.render.resolution_y=H;S.render.resolution_percentage=100;S.view_settings.view_transform='AgX'
try:S.view_settings.look='AgX - Medium High Contrast'
except Exception as e:print(e)
S.view_settings.exposure={'nba':.35,'soccer':-.05,'nhl':.0,'vol':.15}[SP]
bpy.context.view_layer.update()
P=o.calc_matrix_camera(bpy.context.evaluated_depsgraph_get(),x=W,y=H)@o.matrix_world.inverted()
json.dump([[P[i][j] for j in range(4)] for i in(0,1,3)],open(SP+('_c' if C else '')+'.json','w'))
S.render.filepath=__import__('os').path.abspath(f'{SP}{"_c" if C else ""}_{W}.png');bpy.ops.render.render(write_still=True)
