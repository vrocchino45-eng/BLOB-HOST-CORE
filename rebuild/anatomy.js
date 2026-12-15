// World space is continuous in metres. Y is up. Moving forward initially decreases Z.
import {Vector3} from 'three'
export const v=(x=0,y=0,z=0)=>new Vector3(x,y,z)
export const sat=x=>Math.min(1,Math.max(0,x))
export const routes=['silt','vascular','grave']
export const roots=['grave','vascular','silt']
export const zones=['Deep core','Inner body','Membrane']
export const expressions=[
  ['Memory knot','Memory echo','Residue sense'],
  ['Cadence anchor','Circulation drive','Signal skin'],
  ['Ballast','Body brace','Adhesion skin']
]
export const cells={
  wake:['Surface Wake',0x65f7ed], scar:['Guide Threshold',0xff8664], hub:['The Hub',0xf1d79c],
  silt:['Silt',0xffbf69], vascular:['Vascular',0xff6b89], grave:['Grave',0xb3a0ff],
  comb:['Comb Threshold',0x97eeae], aperture:['Aperture Fields',0xf9dc98]
}
export const places={
  seed:v(-1.25,3.6,27.7), tender:v(1.65,3.2,21.8), fold:v(-.7,3.2,15.8),
  scar:v(0,3.75,8.3),guide:v(.7,4,1.4),hub:v(0,3.6,-8),
  silt:v(-23,3.4,-16), dense:v(-26,3.55,-14),
  vascular:v(15,3.6,-12),vein2:v(21,5,-15),vein3:v(24,4,-21),
  grave:v(-9,4.4,-33),comb:v(11,4.2,-35), aperture:v(15,6,-55)
}
export const labels={
  seed:'Seed',tender:'Tender',fold:'Listening Fold',scar:'Scar',guide:'Guide',hub:'Hub',
  silt:'Silt',dense:'Iron',vascular:'Vascular',vein2:'Vascular',vein3:'Vascular',grave:'Grave',comb:'Comb',aperture:'Aperture'
}
export const veins=['vascular','vein2','vein3']
export const colors={
  seed:0xffc774,tender:0xff9b76,fold:0x82fbea,scar:0xff8458,guide:0x8cfff1,hub:0xffedb3,
  silt:cells.silt[1],vascular:cells.vascular[1],vein2:0xff8197,vein3:0xff98a4,
  grave:cells.grave[1],comb:cells.comb[1],aperture:cells.aperture[1]
}
export const paths=[
  ['seed','tender','fold','scar','guide','hub'],['hub','silt'],['hub',...veins],
  ['hub','grave'],['hub','comb','aperture']
]
export const regionOf=p=>{
  if(p.z>12.6)return 'wake'
  if(p.z>-2.8&&Math.abs(p.x)<11)return 'scar'
  if(p.z< -44)return 'aperture'
  if(p.z< -25&&p.x>3)return 'comb'
  if(p.z< -23&&p.x<=3)return 'grave'
  if(p.x< -11)return 'silt'
  if(p.x>11)return 'vascular'
  return 'hub'
}
// The same surface function drives the membrane mesh and swimming contact.
export function bed(x,z) {
  const ridge=Math.max(0,Math.abs(x)-8-Math.max(0,16-z)*.48)
  const edge=Math.max(0,Math.abs(x)-31,z-40,-z-63)
  return .44*Math.sin(x*.45+z*.08)+.36*Math.sin(z*.65+x*.21)+
    .25*Math.cos(x*.94-z*.34)+Math.min(ridge*ridge*.135,12)+edge*edge*.19
}
export function profile(layout) {
  const count=[0,0,0]
  layout.forEach(i=>count[i]++)
  const [memory,flow,silt]=layout
  return {
    speed:4.3+count[2]*.48+flow*.29,
    recovery:.11+count[0]*.043+(flow===0?.04:0),
    drain:.105+count[2]*.049,
    hold:1.43-count[1]*.08+(silt===1?-.18:0),
    reach:7.1+memory*.57,
    traction:.74+silt*.1
  }
}
