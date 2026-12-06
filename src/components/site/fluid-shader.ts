// Adapted from the user-provided uskel-kota-hero shader. Palette: Figma.
export const fluidShader = `
precision highp float;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uScroll;
uniform float uIntensity;
varying vec2 vUv;
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
float snoise(vec2 v){
 const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
 vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);
 vec2 i1=x0.x>x0.y?vec2(1.,0.):vec2(0.,1.);
 vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod289(i);
 vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
 vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
 vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;
 m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
 vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;
 return 130.*dot(m,g);
}
float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 uv=vUv;float aspect=uResolution.x/uResolution.y;
 float t=uTime*.13;
 vec2 p=vec2(uv.x*aspect,uv.y);
 vec2 mouse=vec2(uPointer.x*aspect,uPointer.y);
 float wake=exp(-length(p-mouse)*2.8);
 float warp=snoise(vec2(uv.y*1.9-t*.35,t*.35))*.075;
 warp+=snoise(vec2(uv.y*4.+t*.2,uv.x*.8-t*.25))*.019;
 float center=.33+uv.y*.43+sin(uv.y*5.2+t)*.075+warp;
 center+=sin(uScroll*.45)*.26+sin(t*.7)*.035;
 float d=uv.x-center;
 d+=wake*sin(length(p-mouse)*9.-uTime*.65)*.024;
 d+=(uPointer.x-.5)*.045;
 float width=.095+.045*sin(uv.y*3.1+t*.5);
 float haze=exp(-pow((d-.07)/.27,2.));
 vec3 color=vec3(.070588,.070588,.070588);
 float hazeMask=exp(-pow((d-.04)/.34,2.));
 color=mix(color,vec3(.843137,.258824,0.),hazeMask*.48);
 float orange=exp(-pow(d/(width*1.8),2.));
 color=mix(color,vec3(.996078,.329412,.035294),orange*.90);
 float light=exp(-pow((d-width*.9)/.13,2.));
 color=mix(color,vec3(.901961,.901961,.901961),light*.40);
 float fold=snoise(vec2(uv.y*2.7-t*.5,uv.x*2.+t*.2));
 color+=fold*.022*haze;
 color+=(grain(gl_FragCoord.xy)-.5)*.014;
 gl_FragColor=vec4(mix(vec3(.070588),color,uIntensity),1.);
}`
