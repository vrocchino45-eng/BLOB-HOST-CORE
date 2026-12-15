import * as T from 'three'
import {bed,places,colors,paths,v} from './anatomy.js'

export const tau=Math.PI*2
export const rgb=hex=>new T.Color(hex).convertLinearToSRGB()
export function randomStream(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}
export const uniforms={
  time:{value:0}, pressure:{value:0}, haze:{value:rgb(0x135067)},
  source:{value:v()}, range:{value:-20}, accent:{value:rgb(0x368091)},
  pix:{value:650}, nurserySource:{value:places.tender},front:{value:-30}
}
const chemistry=`
uniform vec3 nurserySource;
uniform float front;
float contraction(vec3 p){
  if(front<0.||front>11.)return 0.;
  float d=length(p-nurserySource);
  float x=(d-front)*1.76;
  return exp(-x*x)*(1.-smoothstep(7.,10.,d));
}
`
export const fm=chemistry+`
uniform float time,pressure,range;
uniform vec3 haze,source,accent;
varying vec3 P,N;
varying vec2 V;
vec3 mist(vec3 color){
 float dist=length(cameraPosition-P);
 float ring=abs(length(P-source)-range);
 float feed=contraction(P);
 color+=mix(vec3(1.,.42,.14),vec3(.15,.88,.8),smoothstep(1.,7.,front))*feed*.94;
 color+=vec3(.26,.9,.88)*exp(-5.*ring)*.72;
 vec3 veil=haze*(.49+.41*smoothstep(-3.,11.,P.y));
 return mix(color,veil,1.-exp(-.00172*max(0.,dist-3.)*max(0.,dist-3.)));
}
float hash21(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash21(a),hash21(a+vec2(1,0)),f.x),mix(hash21(a+vec2(0,1)),hash21(a+vec2(1)),f.x),f.y);
}
`
const vx=chemistry+`
uniform float time,pressure;
varying vec3 P,N;
varying vec2 V;
void main(){
 V=uv;N=normalize(mat3(modelMatrix)*normal);
 P=(modelMatrix*vec4(position,1.)).xyz;
 P+=(nurserySource-P)*.071*contraction(P)*smoothstep(.5,1.9,P.y);
 P.y+=.095*sin(time+P.x*.54+P.z*.38)*pressure;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`
const mat=(frag,vert=vx,extra={})=>new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:fm+frag,side:T.DoubleSide,...extra})
export function mesh(parent,geo,material){
  const m=new T.Mesh(geo,material);parent.add(m);return m
}
// Batch tapered, swept geometry into one indexed mesh per tissue type.
export class Fibers{
  vertices=[];normals=[];uv=[];faces=[];tints=[]
  add(points,radius,color,rings=22,sides=7){
    const curve=new T.CatmullRomCurve3(points), frames=curve.computeFrenetFrames(rings,false)
    const start=this.vertices.length/3, tint=rgb(color)
    for(let i=0;i<=rings;i++){
      const u=i/rings,mid=curve.getPointAt(u),r=typeof radius==='number'?radius:radius(u)
      for(let j=0;j<sides;j++){
        const angle=j*tau/sides
        const n=frames.normals[i].clone().multiplyScalar(Math.sin(angle)).addScaledVector(frames.binormals[i],Math.cos(angle))
        this.vertices.push(...mid.clone().addScaledVector(n,r).toArray())
        this.normals.push(n.x,n.y,n.z);this.uv.push(u,j/sides);this.tints.push(tint.r,tint.g,tint.b)
        if(i){
          const a=start+i*sides+j,b=start+i*sides+(j+1)%sides
          this.faces.push(a,b,b-sides,a,b-sides,a-sides)
        }
      }
    }
  }
  make(parent,flow=false){
    const geom=new T.BufferGeometry()
    for(const [name,array,k] of [['position',this.vertices,3],['normal',this.normals,3],['uv',this.uv,2],['tint',this.tints,3]]){
      geom.setAttribute(name,new T.Float32BufferAttribute(array,k))
    }
    geom.setIndex(this.faces)
    const m=mat(`
      varying vec3 C;
      void main(){
        vec3 n=normalize(N),eye=normalize(cameraPosition-P);
        float edge=pow(1.-abs(dot(n,eye)),2.);
        float light=.5+.5*dot(n,normalize(vec3(.4,.8,-.4)));
        float wave=sin(V.x*36.-time*2.8+sin(P.z));
        float strand=pow(abs(sin(V.y*18.85+V.x*5.+wave*.35)),9.);
        float glint=pow(max(dot(reflect(-eye,n),normalize(vec3(-.25,.9,-.36))),0.),25.);
        vec3 c=C*(.12+light*light*.61+edge*.72+strand*.19+wave*.06)+vec3(.51,.88,1.)*glint*.55;
        #ifdef FLOW
          c=C*(.56+.19*wave+1.5*pow(max(0.,sin(15.*V.x-2.7*time)),24.));
        #endif
        gl_FragColor=vec4(mist(c),1.);
      }`, 'attribute vec3 tint;varying vec3 C;'+vx.replace('V=uv;','V=uv; C=tint;'),{defines:flow?{FLOW:1}:{}})
    return mesh(parent,geom,m)
  }
}
// Soft halos and plankton share a single point buffer.
export class Spores{
  coords=[];pal=[];sizes=[]
  add(p,c,size,drift=0){this.coords.push(...p.toArray());this.pal.push(...rgb(c).toArray());this.sizes.push(size,drift)}
  make(parent){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.coords,3))
    g.setAttribute('tint',new T.Float32BufferAttribute(this.pal,3))
    g.setAttribute('size',new T.Float32BufferAttribute(this.sizes,2))
    const m=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`
      uniform float time,pix;attribute vec3 tint;attribute vec2 size;varying vec3 glow;
      void main(){
        vec3 p=position;
        float t=time*.54+p.z*4.+p.y;
        p+=vec3(.4*sin(t),.8*sin(t*.65),.52*cos(t*.73))*size.y;
        vec4 q=modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(pix*size.x/max(.1,-q.z),1.,128.);
        glow=tint*(.68+.29*sin(t*1.54))*(1.-smoothstep(11.,34.,-q.z))*smoothstep(.4,1.8,-q.z);
        gl_Position=projectionMatrix*q;
      }`,
      fragmentShader:`
      varying vec3 glow;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(glow,exp(-r*r*6.)*.48+exp(-r*r*68.)*1.04);
      }`})
    const points=new T.Points(g,m);parent.add(points);return points
  }
}
export function environment(scene){
  const rand=randomStream(510), fibers=new Fibers(), lights=new Fibers(),spores=new Spores()
  const sky=mesh(scene,new T.SphereGeometry(115,30,20),mat(`
    void main(){
      vec3 dir=normalize(P-cameraPosition);
      vec2 uv=dir.xy*2.7+dir.z*.56;
      float n=noise(uv*2.+time*.034)+.45*noise(uv*5.3-time*.027)+.15*noise(uv*13.);
      vec3 sun=normalize(vec3(.26,.37,-.88));
      float ray=max(0.,dot(dir,sun));
      float x=dir.x-dir.y*.38;
      float caustic=pow(noise(vec2(x*17.+time*.1,dir.y*.95)),2.)+.36*noise(vec2(x*53.,dir.y));
      vec3 c=mix(haze*.92,haze*1.26,smoothstep(.08,.6,dir.y));
      c+=accent*smoothstep(.025,.29,dir.y)*(.06+1.02*pow(ray,9.)+.35*pow(ray,39.))*(.5*n+.51*caustic);
      gl_FragColor=vec4(c,1.);
    }`,vx,{side:T.BackSide,depthWrite:false}))
  sky.renderOrder=-10
  const terrain=new T.PlaneGeometry(100,135,200,270)
  terrain.rotateX(-Math.PI/2);terrain.translate(0,0,-11)
  const attr=terrain.attributes.position
  for(let i=0;i<attr.count;i++)attr.setY(i,Math.min(12,bed(attr.getX(i),attr.getZ(i))))
  terrain.computeVertexNormals()
  mesh(scene,terrain,mat(`
    void main(){
      vec3 n=normalize(N);
      vec2 uv=P.xz*.66;
      float q=noise(uv*.65+time*.034);
      float nf=noise(uv*2.6+q*1.3)+.36*noise(uv*6.6);
      float veins=pow(1.-abs(sin(nf*3.4+q*3.2)),7.);
      float rolls=sin(6.*uv.x+4.*nf+3.*q+time*.26);
      float fres=pow(1.-abs(dot(n,normalize(cameraPosition-P))),3.);
      float spec=pow(max(dot(reflect(normalize(P-cameraPosition),n),normalize(vec3(.25,.95,-.3))),0.),13.);
      vec3 c=vec3(.009,.038,.085)+accent*(q*.17+nf*.058+rolls*.045+veins*.16+fres*.16);
      c+=accent*spec*(.2+nf*.25)+vec3(.07,.21,.19)*pow(max(0.,rolls),12.)*q;
      gl_FragColor=vec4(mist(c),1.);
    }`))
  // Encircling membrane ribs, branching tissue, and luminous lateral veins.
  function arch(x,z,w,h,tint,lean){
    for(let j=0;j<9;j++){
      const a=[]
      for(let k=0;k<=16;k++){
        const u=k*Math.PI/16, r=w*(1+.031*j)+Math.sin(4*u+z)*.26
        a.push(v(x+r*Math.cos(u)+lean*Math.sin(u),h*(1+.037*j)*Math.sin(u)-.6+.28*Math.sin(5*u+j*.56),z+Math.sin(u*2+j*.42)*1.55+j*.31))
      }
      const lit=j===1||j===5
      ;(lit?lights:fibers).add(a,lit?.032:t=>.09+(.75+.5*Math.sin(t*13+j))*w*(.067+.03*Math.cos(t*6)),lit?tint:(j%2?0x1f5262:0x205178),48,9)
      if(lit)for(const p of a)spores.add(p,tint,1.1)
    }
  }
  arch(.5,14.3,6.1,8.9,0x56e6d6,-1.2)
  arch(-.25,5.4,5.55,8,0xf98c72,1.24)
  arch(0,36,9.2,12,0x67deed,-1)
  arch(11,-38,7,9.4,0x98ffd7,1)
  arch(14,-49,10,13,0xe6be76,-1.6)
  for(let s of [-1,1]){
    for(let j=0;j<15;j++){
      const path=[]
      const z0=-57+rand()*5
      for(let i=0;i<19;i++){
        const z=z0+i*5.7, wid=8+Math.min(21,Math.max(0,19-z)*.94)
        const x=s*(wid+j*.46+2.2*Math.cos(z*.31+j*.15))
        path.push(v(x,1+j*.94+2*Math.sin(z*.24+j*.41),z))
      }
      fibers.add(path,t=>(1.04+.23*Math.cos(t*42+j*.54))*Math.min(1,.025+11*t,.025+11*(1-t)),j%4===0?0x296077:0x193657,100,8)
    }
  }
  // Fan-shaped colonies use one root, spreading fronds and a sensing tip per frond.
  for(let i=0;i<235;i++){
    const z=rand()*103-62
    const x=(rand()<.5?1:-1)*(z>3?3.6+rand()*5:rand()*33)
    const y=bed(x,z)
    if(y>8||Object.values(places).some(p=>Math.hypot(p.x-x,p.z-z)<2))continue
    const size=(.32+rand()**3*3.5)*(Math.abs(x)<5?.61:1)
    const ang=rand()*tau,choice=rand()
    const color=choice<.22?0xff9271:choice<.45?0x8681ff:0x43f5e3
    for(let k=-4;k<=4;k++){
      const a=ang+k*.41, radius=size*(.33+rand()*.54)
      const dx=Math.sin(a)*radius,dz=Math.cos(a)*radius,h=size*(.47+rand()*.6)
      const tip=v(x+dx,y+h,z+dz)
      const path=[v(x,y-.28,z),v(x+dx*.19,y+h*.4,z+dz*.2),v(x+dx*.82,y+h*.73,z+dz*.83),tip]
      fibers.add(path,u=>.016+size*.051*(1.-u*.86),choice<.22?0xa35057:choice<.45?0x554080:0x137075,7,4)
      spores.add(tip,color,.34+size*.12)
      if(k%3===0)lights.add([path[2],tip],u=>.008+size*.033*Math.sin(Math.PI*u),color,5,5)
    }
  }
  for(const line of paths)for(let i=1;i<line.length;i++){
    const a=places[line[i-1]],b=places[line[i]],c=colors[line[i]]
    for(let k=-2;k<=2;k++){
      const tube=[]
      for(let j=0;j<=24;j++){
        const u=j/24, p=a.clone().lerp(b,u)
        const off=.37*k+Math.sin(7*u+k*.43)*1.09
        const ang=Math.atan2(b.z-a.z,b.x-a.x)
        p.x-=off*Math.sin(ang);p.z+=off*Math.cos(ang)
        p.y=bed(p.x,p.z)+.16+.1*Math.sin(u*14+k)
        tube.push(p)
        if(k===0&&j%2===0)spores.add(p,c,.73)
      }
      fibers.add(tube,.11,0x39778b,36,6)
      if(k%2===0)lights.add(tube.map(p=>p.clone().add(v(0,.114,0))),.023,c,36,4)
    }
  }
  // Suspended coral fans over the open water beyond the Comb.
  for(let i=0;i<64;i++){
    const x=(rand()-.5)*44+10,z=-61+rand()*4.5
    const base=bed(x,z),c=i%3===0?0xffbc75:0x51eacd
    const height=2+7*rand()
    const line=[]
    for(let j=0;j<=12;j++){
      const a=j/12
      line.push(v(x+a*Math.cos(a*4+i)*2,base+height*a,z+Math.sin(a*6+i)))
    }
    fibers.add(line,u=>.14*(1-u)+.027,c,16,5)
    for(let j=6;j<=12;j+=2){
      const tip=line[j].clone().add(v(Math.sin(i+j)*1.2,1.3,.32))
      lights.add([line[j],tip],u=>.052+.062*Math.sin(u*Math.PI),c,6,5)
      spores.add(tip,c,.87)
    }
  }
  for(let i=0;i<8300;i++){
    const p=v((rand()-.5)*72,rand()**1.43*16,-67+rand()*114)
    spores.add(p,rand()<.16?0xffbc77:0x78faff,.03+rand()**3*.25,1)
  }
  fibers.make(scene);lights.make(scene,true);spores.make(scene)
  return sky
}
