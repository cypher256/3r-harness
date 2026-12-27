// Draws the particles. Every particle has a place in all eight scenes, and scrolling blends one place into the next.
const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec4 aS;
uniform float uTime, uMix, uAspect, uPx, uProgA, uProgB, uTall;
uniform int uA, uB;
uniform vec4 uPlaceA, uPlaceB;
uniform vec2 uLook;
out vec3 vC;
out float vA;
const float TAU = 6.2831853;
const vec3 LEAD = vec3(.62,.40,1.), GREEN = vec3(.12,.86,.56), BLUE = vec3(.24,.56,1.);
const vec3 HUMAN = vec3(1.,.52,.16), RED = vec3(1.,.13,.2), WHITE = vec3(.86,.9,1.);

// pow() of a negative number is undefined and breaks the picture on some GPUs
float sq(float x){ return x*x; }
float pw(float x, float e){ return pow(max(0.,x), e); }
float h1(float n){ return fract(sin(n*127.1+3.7)*43758.5453); }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
vec3 ball(vec2 u){ float z=u.x*2.-1., a=u.y*TAU, r=sqrt(max(0.,1.-z*z)); return vec3(r*cos(a), z, r*sin(a)); }
vec3 dust(vec4 s, float t){ return vec3((s.x-.5)*15., (s.y-.5)*9., (s.z-.5)*9.-1.5) + .15*vec3(sin(t*.3+s.w*40.),cos(t*.25+s.x*40.),0.); }

// 0: the idea of 3R. A record of facts at the center, three AIs around it, and a ring that no human hand crosses
vec3 orbit(float k){ float an = k<1. ? 1.5708 : k<2. ? 3.6652 : 5.7596; return vec3(cos(an), sin(an), 0.)*1.27; }
void idea(vec4 s, float t, out vec3 p, out vec3 c, out float z, out float a){
  vec2 Y = uTall > .5 ? vec2(0.,-2.62) : vec2(-3.3,0.);   // where the person stands
  vec2 to = -normalize(Y);
  float w = s.w;
  if (w < .05) { float r = .30*pw(s.z,1.6); p = vec3(Y,0.) + ball(s.xy)*r; c = mix(HUMAN, vec3(1.,.93,.8), .6*(1.-s.z)); z = 1.05; a = .8; }
  else if (w < .10) {
    float u = fract(s.x + t*.11), L = length(Y)-.62;
    vec2 q = Y + to*(.18+L*u) + vec2(-to.y,to.x)*(.045*(s.y-.5)*(1.+.8*sin(u*9.-t*2.)));
    p = vec3(q, .04*(s.z-.5)); float pulse = exp(-sq((u-fract(t*.22))*7.));
    c = mix(HUMAN, vec3(1.,.9,.7), .7*pulse); z = .7+.9*pulse; a = .42+.7*pulse;
  } else if (w < .27) {
    float k = floor(s.x*3.), u = fract(s.y + t*(.03+.03*s.z));
    float r = .35+3.5*pw(1.-u,1.25), an = 2.2 - k*TAU/3. + u*u*3.6 + t*.04 + (.16+.5*(1.-u))*(fract(s.x*911.)-.5);
    p = vec3(cos(an)*r, sin(an)*r, -.5+.8*(s.z-.5)*(1.-u));
    c = k<1. ? HUMAN : k<2. ? LEAD : vec3(.16,.80,1.);
    c = mix(c, WHITE, .6*u); z = .7+.5*(1.-u); a = .30*smoothstep(0.,.25,u)*smoothstep(1.,.9,u);
  } else if (w < .41) {
    float row = floor(s.x*11.), len = row<1. ? .5 : .55+.45*h1(row*3.1);
    p = vec3(-.32+.64*len*s.y, .40-row*.08+(s.z-.5)*.022, 0.);
    if (s.z > .72) { float e = s.x*4., f = fract(e);
      p = e<1. ? vec3(-.42+.84*f,.52,0.) : e<2. ? vec3(.42,.52-1.04*f,0.) : e<3. ? vec3(.42-.84*f,-.52,0.) : vec3(-.42,-.52+1.04*f,0.); }
    p.xz = rot(.5*sin(t*.4))*p.xz;
    c = mix(WHITE, vec3(.55,.75,1.), .35); z = .72; a = .62;
  } else if (w < .77) {
    float k = w<.55 ? 0. : w<.66 ? 1. : 2., R = k<1. ? .42 : .32;
    vec3 d = ball(s.xy); d.xz = rot(t*(k<1.?.25:-.35)+k)*d.xz;
    float n = sin(d.x*5.+t*1.1+k)*sin(d.y*6.-t*.9)*sin(d.z*5.+t*.7);
    p = orbit(k) + d*R*((s.z<.72?1.:s.z*.85)+.10*n);
    float rim = 1.-abs(d.z); c = mix(k<1.?LEAD:k<2.?GREEN:BLUE, WHITE, .1+.3*max(0.,n)); z = .72; a = .22+.5*rim*rim;
  } else if (w < .87) {
    float side = s.x<.5 ? 1. : -1., back = s.y<.5 ? 0. : 1.;
    float u = fract(s.z + t*.12 + floor(w*400.)*.17), v = back<.5 ? u : 1.-u;
    float an = 1.5708 + side*2.0944*v, R = 1.27 + (back<.5 ? .07 : -.07) + .018*(fract(s.x*53.)-.5);
    p = vec3(cos(an)*R, sin(an)*R, 0.);
    float pulse = pw(.5+.5*sin((u*2.-t*.35+side)*TAU), 8.);
    c = mix(back<.5 ? LEAD : side>0. ? GREEN : BLUE, WHITE, .55*pulse); z = .66+.9*pulse; a = .42+.7*pulse;
  } else if (w < .90) {
    float k = floor(s.x*3.), u = s.y; p = mix(orbit(k)*.68, orbit(k)*.46, u) + .012*ball(s.yz);
    c = mix(k<1.?LEAD:k<2.?GREEN:BLUE, WHITE, u); z = .6; a = .5;
  } else if (w < .975 || uTall > .5) {
    float an = s.x*TAU, lane = s.y<.62 ? 0. : 1.;
    float R = lane<1. ? 2.0 : 2.09; if (lane > .5) an = (floor(s.x*120.)+.5*s.z)/120.*TAU + t*.03;
    p = vec3(cos(an)*R, sin(an)*R, .02*(s.z-.5));
    float gate = acos(clamp(dot(vec2(cos(an),sin(an)), -to), -1., 1.));
    float sweep = pw(.5+.5*cos(an+t*.5), 24.);
    c = mix(HUMAN, vec3(1.,.9,.72), .25+.6*sweep); z = .72+.6*sweep; a = (lane<1. ? .72 : .5)*smoothstep(.07,.10,gate)+.4*sweep*step(.1,gate);
  } else {
    float k = floor(s.x*3.), u = s.y;
    vec2 A = k<1. ? vec2(.50,.30) : k<2. ? vec2(1.36,.16) : vec2(1.93,-.86), M = k<1. ? vec2(1.12,1.32) : k<2. ? vec2(1.5,.16) : vec2(2.1,-1.0), B = vec2(2.42, k<1. ? 1.32 : k<2. ? .16 : -1.0);
    vec2 q = u<.4 ? mix(A,M,u/.4) : mix(M,B,(u-.4)/.6); if (s.z > .9) q = A + .035*vec2(cos(u*TAU),sin(u*TAU));
    p = vec3(q, .1); c = k<1. ? WHITE : k<2. ? GREEN : HUMAN; z = .5; a = .75;
  }
}
// 1: a whole world of knowledge, seen from above, pours into one record. Three kinds: what people know, what AI has learned, what is current
const vec3 WORLD = vec3(.16,.80,1.);
vec3 kind(vec2 q){
  vec2 d = q/max(length(q),.001);
  float a = pw(max(0.,.5+.5*dot(d,vec2(-.866,.5))),5.), b = pw(max(0.,.5+.5*dot(d,vec2(.866,.5))),5.), e = pw(max(0.,.5-.5*d.y),5.);
  return (a*HUMAN+b*LEAD+e*WORLD)/(a+b+e);
}
void facts(vec4 s, float t, out vec3 p, out vec3 c, out float z, out float a){
  const float R = 1.92; float w = s.w;
  if (w < .50) {
    vec3 d = ball(s.xy);
    float land = sin(d.x*4.2+1.)*sin(d.y*5.1+.6)*sin(d.z*4.6+2.) + .5*sin(d.x*9.+d.z*7.)*sin(d.y*11.);
    float city = smoothstep(.10,.42,land);
    d.xz = rot(t*.07)*d.xz; d.xy = rot(.36)*d.xy;
    float rim = pw(1.-abs(d.z),3.), front = smoothstep(-.35,.5,d.z);
    p = d*R*(1.+.006*(s.z-.5));
    c = mix(kind(p.xy), WHITE, .10+.35*city*step(.85,s.z)); z = .62+.75*city*step(.8,s.z);
    a = (.07+.62*city)*(.22+.78*front) + .42*rim;
  } else if (w < .62) {
    float n = floor(s.x*34.), u = s.y;
    vec3 A = ball(vec2(h1(n*1.3), h1(n*2.7+4.))), B = ball(vec2(h1(n*3.1+9.), h1(n*4.9+2.)));
    float far = length(A-B);
    vec3 d = normalize(mix(A,B,u)+.0001); d.xz = rot(t*.07)*d.xz; d.xy = rot(.36)*d.xy;
    p = d*R*(1.+.20*far*u*(1.-u)*2.);
    float pulse = exp(-sq((u-fract(t*.16+h1(n)))*9.));
    c = mix(kind(p.xy), WHITE, .7*pulse); z = .5+.9*pulse; a = (.20+.9*pulse)*smoothstep(-.5,.4,d.z)*step(far,1.75);
  } else if (w < .80) {
    float k = floor(s.x*3.), u = fract(s.y + t*(.05+.035*s.z)), b = k<1. ? 2.618 : k<2. ? .5236 : -1.5708;
    float r = mix(R*1.02, .50, pw(u,.85)), an = b + (1.-u)*(1.1*(fract(s.x*911.)+fract(s.z*57.)-1.)) + 1.15*u*u;
    p = vec3(cos(an)*r, sin(an)*r, sqrt(max(0.,1.-r*r/(R*R*1.08)))*R*.55*(1.-u)+.62);
    c = mix(k<1. ? HUMAN : k<2. ? LEAD : WORLD, WHITE, .75*u*u); z = .72+.5*u; a = .62*smoothstep(0.,.15,u)*smoothstep(1.,.92,u);
  } else {
    float row = floor(s.x*13.), len = row<1. ? .5 : .58+.42*h1(row*3.1);
    p = vec3(-.40+.80*len*s.y, .55-row*.09+(s.z-.5)*.026, .62);
    if (s.z > .78) { float e = s.x*4., f = fract(e);
      p = e<1. ? vec3(-.52+1.04*f,.70,.62) : e<2. ? vec3(.52,.70-1.40*f,.62) : e<3. ? vec3(.52-1.04*f,-.70,.62) : vec3(-.52,-.70+1.40*f,.62); }
    p.x += .10*sin(t*.4)*p.y; c = mix(WHITE, vec3(1.,.96,.85), .5); z = .95; a = .95;
  }
}
// 2: a lead agent and two reviewers from other providers
vec3 seat(float k){ return k<1. ? vec3(0.,.62,0.) : k<2. ? vec3(-1.62,-1.02,.2) : vec3(1.62,-1.02,.2); }
void trio(vec4 s, float t, out vec3 p, out vec3 c, out float z, out float a){
  float k = s.w<.36 ? 0. : s.w<.52 ? 1. : s.w<.68 ? 2. : 3.;
  if (k < 3.) {
    float R = k<1. ? 1.02 : .62;
    vec3 d = ball(s.xy);
    d.xz = rot(t*(k<1.?.22:-.32)+k)*d.xz;
    float w = sin(d.x*5.+t*1.1+k)*sin(d.y*6.-t*.9)*sin(d.z*5.+t*.7);
    float shell = s.z<.72 ? 1. : pw(s.z,1.5)*.9;
    p = seat(k) + d*R*(shell+.10*w);
    c = k<1. ? LEAD : k<2. ? GREEN : BLUE;
    float rim = 1.-abs(d.z);
    c = mix(c, WHITE, .35*max(0.,w)+.1); z = .8; a = .28+.55*rim*rim;
  } else {
    float side = s.x<.5 ? 1. : 2., back = s.y<.5 ? 0. : 1.;
    float u = fract(s.z + t*.16 + floor(s.w*300.)*.13), v = back<.5 ? u : 1.-u;
    vec3 A = seat(0.), B = seat(side), M = (A+B)*.5 + vec3((side<1.5?-1.:1.)*(back<.5?.95:-.10), (back<.5?.35:-.25), .3);
    p = mix(mix(A,M,v), mix(M,B,v), v) + .035*ball(vec2(fract(s.x*37.), fract(s.y*53.)));
    c = back<.5 ? LEAD : (side<1.5 ? GREEN : BLUE);
    float pulse = pw(.5+.5*sin((u*3.-t*.5+side)*TAU), 6.);
    c = mix(c, WHITE, .5*pulse); z = .75+.9*pulse; a = (.4+.8*pulse)*smoothstep(0.,.1,v)*smoothstep(1.,.9,v);
  }
}
// 3: three sets of blind spots slide apart, and the part they share shrinks
void blind(vec4 s, float t, float g, out vec3 p, out vec3 c, out float z, out float a){
  float R = 1.42, gap = mix(.10, 1.06, smoothstep(0.,1.,g));
  float k = floor(s.w*3.);
  float an = s.x*TAU, r = R*sqrt(s.y);
  if (s.z > .80) r = R*(1.+.012*(s.y-.5));
  vec2 C0 = gap*vec2(0.,1.), C1 = gap*vec2(-.866,-.5), C2 = gap*vec2(.866,-.5);
  vec2 q = (k<1.?C0:k<2.?C1:C2) + r*vec2(cos(an), sin(an));
  float in3 = step(distance(q,C0),R)*step(distance(q,C1),R)*step(distance(q,C2),R);
  c = k<1. ? LEAD : k<2. ? GREEN : BLUE;
  z = .72; a = s.z>.80 ? .75 : .20;
  if (in3 > .5) { float b = .75+.25*sin(t*3.+s.x*9.); c = mix(RED, vec3(1.,.5,.4), .25*s.y); a = .95*b; z = 1.05; }
  p = vec3(q, .05*sin(t+s.x*20.));
}
// 4: code, written by no human hand
void code(vec4 s, float t, out vec3 p, out vec3 c, out float z, out float a){
  float rows = 70., row = floor(s.x*rows), side = s.w<.5 ? -1. : 1.;
  float depth = fract(row/rows + t*.018);
  float id = row + side*100.;
  float indent = floor(h1(id)*5.)*2., len = 10.+floor(h1(id*1.7)*34.);
  float col = floor(s.y*len);
  float px = floor(s.z*3.), py = floor(fract(s.z*97.)*5.);
  float on = step(.42, h1(id*13.+col*7.+px*3.+py*11.));
  float token = floor(col/(3.+floor(h1(id*2.3)*5.)));
  p = vec3(-4.9 + (indent+col+px*.27)*.215, side*1.72, 5.2-depth*24.-py*.055);
  float hue = h1(id*5.1+token*2.9);
  c = hue<.42 ? LEAD : hue<.62 ? BLUE : hue<.80 ? GREEN : WHITE;
  float wave = exp(-sq((depth-fract(t*.12))*9.));
  c = mix(c, WHITE, .5*wave);
  z = 1.15; a = on*(1.0+.8*wave)*smoothstep(0.,.08,depth)*smoothstep(1.,.4,depth);
}
// 5: one person, a hundred teams of three
void hundred(vec4 s, float t, out vec3 p, out vec3 c, out float z, out float a){
  float n = floor(s.x*100.), rr = sqrt((n+1.4)/100.)*3.05, an = n*2.3999632 + t*.045;
  vec3 C = vec3(cos(an)*rr, .16*sin(rr*2.6-t*.9), sin(an)*rr);
  if (s.w < .07) { p = ball(s.xy)*.17*pw(s.z,.5); c = mix(HUMAN, vec3(1.,.9,.7), .4); z = 1.2; a = .9; }
  else if (s.w < .22) {
    float u = fract(s.y - t*.14);
    p = mix(vec3(0.), C, u); p.y += .55*sin(u*3.14159)*(.4+.3*rr);
    c = mix(HUMAN, LEAD, u); z = .55; a = .34;
  } else {
    float k = s.w<.56 ? 0. : s.w<.78 ? 1. : 2.;
    float o = t*.9 + n + k*TAU/3.;
    float R = k<1. ? .072 : .046;
    vec3 d = ball(vec2(s.y, s.z));
    p = C + (k<1. ? vec3(0.) : vec3(cos(o), .35*sin(o*1.3), sin(o))*.145) + d*R;
    float beat = pw(.5+.5*sin(t*1.1+n*1.7), 10.);
    c = k<1. ? LEAD : k<2. ? GREEN : BLUE; c = mix(c, WHITE, .55*beat);
    z = .68+.5*beat; a = .62+.4*beat;
  }
}
// 6: every failure that hits adds another ring of protection
void grow(vec4 s, float t, float g, out vec3 p, out vec3 c, out float z, out float a){
  if (s.w < .16) {
    vec3 d = ball(s.xy); float n = sin(d.x*7.+t)*sin(d.y*7.-t*1.2);
    p = d*(.52+.07*n)*(s.z<.6?1.:s.z); c = mix(LEAD, WHITE, .2+.3*n); z = .8; a = .7;
  } else if (s.w < .27) {
    float lane = floor(s.x*26.), cyc = t*.22 + h1(lane), u = fract(cyc);
    vec3 d = ball(vec2(h1(lane+floor(cyc)*31.), h1(lane*2.+floor(cyc)*17.)));
    d = normalize(d*vec3(1.,.8,.6));
    float hit = .62, r = u<hit ? mix(6.5, 2.12, pw(u/hit,1.3)) : 2.12;
    float e = clamp((u-hit)/(1.-hit),0.,1.);
    p = d*(r + (u<hit ? s.y*.75 : 0.)) + (u<hit ? .025 : 1.05*sqrt(e)*fract(s.y*37.))*ball(s.yz)*(u<hit?1.:.8);
    c = mix(RED, mix(GREEN,WHITE,.3), smoothstep(0.,.5,e)); z = 1.05; a = (u<hit ? .85*smoothstep(0.,.2,u) : (1.-e)*.9);
  } else {
    float n = floor(s.x*16.), shown = 2.5+g*13.5;
    float an = s.y*TAU, R = 1.0+n*.066;
    p = vec3(cos(an)*R, (s.z-.5)*.045, sin(an)*R);
    p.xy = rot(n*1.13+t*.10*(mod(n,2.)<1.?1.:-1.))*p.xy; p.yz = rot(n*.71+t*.13)*p.yz;
    float on = smoothstep(0.,1.,shown-n), fresh = on*(1.-smoothstep(1.,2.6,shown-n));
    p *= mix(1.7,1.,on);
    c = mix(n<5.?LEAD:n<11.?BLUE:GREEN, WHITE, .12+.6*fresh); z = .7+.5*fresh; a = on*(.42+.5*fresh);
  }
}
// 7: everything gathers back into one light
void turn(vec4 s, float t, out vec3 p, out vec3 c, out float z, out float a){
  if (s.w < .30) {
    p = ball(s.xy)*(.05+.40*pw(s.z,3.)); c = mix(HUMAN, vec3(1.,.93,.8), .65*(1.-s.z)); z = 1.1; a = .75;
  } else {
    float arm = floor(s.x*3.), r = .35+5.4*pw(s.y,1.5);
    float wide = (s.z+fract(s.z*57.)+fract(s.w*91.))/3.-.5;
    float an = arm*TAU/3. + r*1.05 - t*.09 + wide*(2.6/(.5+r*.30));
    p = vec3(cos(an)*r, (fract(s.z*71.)-.5)*.34/(.6+r*.4), sin(an)*r);
    c = arm<1. ? LEAD : arm<2. ? GREEN : BLUE; c = mix(HUMAN, c, smoothstep(.3,1.7,r)); c = mix(c, WHITE, .3*step(.93,s.w));
    z = .7+.9*step(.95,s.w); a = .52;
  }
}
void form(int k, float g, vec4 s, float t, vec4 pl, out vec3 p, out vec3 c, out float z, out float a){
  if (k==0) idea(s,t,p,c,z,a); else if (k==1) facts(s,t,p,c,z,a); else if (k==2) trio(s,t,p,c,z,a);
  else if (k==3) blind(s,t,g,p,c,z,a); else if (k==4) code(s,t,p,c,z,a); else if (k==5) hundred(s,t,p,c,z,a);
  else if (k==6) grow(s,t,g,p,c,z,a); else turn(s,t,p,c,z,a);
  float look = k==0 ? .10 : k==3 ? .12 : k==2 ? .16 : .34;
  p.xz = rot(uLook.x*look)*p.xz; p.yz = rot(pl.w + uLook.y*look*.7)*p.yz;
  p *= pl.z; p.xy += pl.xy;
}
void main(){
  vec3 pa, pb, ca, cb; float za, zb, aa, ab;
  form(uA, uProgA, aS, uTime, uPlaceA, pa, ca, za, aa);
  form(uB, uProgB, aS, uTime, uPlaceB, pb, cb, zb, ab);
  float lag = fract(aS.x*7.3+aS.y*3.1);
  float m = clamp(uMix*1.7-lag*.7, 0., 1.); m = m*m*(3.-2.*m);
  float mid = 4.*m*(1.-m);
  vec3 p = mix(pa, pb, m);
  vec3 w = vec3(sin(p.y*1.9+uTime*.5+aS.z*3.), sin(p.z*1.7+uTime*.4+aS.w*3.), cos(p.x*1.8-uTime*.45+aS.x*3.));
  p += w*mid*.75; p.xz = rot(mid*.35)*p.xz;
  vec3 c = mix(ca, cb, m);
  float a = mix(aa, ab, m)+mid*.10, z = mix(za, zb, m)+mid*.25;
  float d = 7.-p.z;
  float f = 2.747;
  gl_Position = vec4(p.x*f/uAspect, p.y*f, -(d-.1)*.02, d);
  float near = smoothstep(.6, 2.2, d);
  float size = uPx*z/max(d,.3);
  gl_PointSize = clamp(size, 1.2, uPx*.9);
  vC = c; vA = a*near*min(1., size*size/1.44);
  if (vA < .004 || d < .4) gl_Position = vec4(2.,2.,2.,1.);
}`;
const FRAG = `#version 300 es
precision highp float;
in vec3 vC; in float vA; out vec4 o;
void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r>1.) discard; float g = exp(-r*3.2); o = vec4(vC*g*vA, 1.); }`;
const QUAD = `#version 300 es
out vec2 v; void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); v = p; gl_Position = vec4(p*2.-1.,0.,1.); }`;
const DOWN = `#version 300 es
precision highp float; in vec2 v; uniform sampler2D uTex; uniform vec2 uTexel; out vec4 o;
void main(){ vec3 s = texture(uTex,v).rgb*4.; for(int i=0;i<4;i++){ vec2 d = vec2(i<2?-1.:1., i%2==0?-1.:1.); s += texture(uTex,v+d*uTexel).rgb; } o = vec4(s/8.,1.); }`;
const UP = `#version 300 es
precision highp float; in vec2 v; uniform sampler2D uTex; uniform vec2 uTexel; uniform float uGain; out vec4 o;
void main(){ vec3 s = vec3(0.); s += texture(uTex,v+vec2(-1.,0.)*uTexel).rgb+texture(uTex,v+vec2(1.,0.)*uTexel).rgb+texture(uTex,v+vec2(0.,1.)*uTexel).rgb+texture(uTex,v+vec2(0.,-1.)*uTexel).rgb;
 s += 2.*(texture(uTex,v+vec2(.5,.5)*uTexel).rgb+texture(uTex,v+vec2(-.5,.5)*uTexel).rgb+texture(uTex,v+vec2(.5,-.5)*uTexel).rgb+texture(uTex,v+vec2(-.5,-.5)*uTexel).rgb); o = vec4(s/12.*uGain,1.); }`;
const FINAL = `#version 300 es
precision highp float; in vec2 v; uniform sampler2D uTex, uGlow; uniform vec3 uTintA; uniform float uTime, uAspect, uExp; out vec4 o;
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); 
 #define H(q) fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453)
 return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec2 q = (v-.5)*vec2(uAspect,1.);
  float edge = dot(v-.5, v-.5);
  vec2 ca = (v-.5)*edge*.010;
  vec3 c = vec3(texture(uTex,v+ca).r, texture(uTex,v).g, texture(uTex,v-ca).b);
  c += texture(uGlow,v).rgb*.95;
  float f = n2(q*2.2+uTime*.02)*.55+n2(q*4.7-uTime*.03)*.3+n2(q*9.)*.15;
  vec3 bg = vec3(.010,.011,.026) + uTintA*.075*pow(f,2.2)*(1.-edge*1.2);
  c = bg + c*uExp;
  c = 1.-exp(-c*1.35);
  c *= 1.-edge*.75;
  c += (H(v*917.+fract(uTime)) - .5)*.012;
  o = vec4(pow(max(c,0.),vec3(.88)), 1.);
}`;

export function createScene(canvas, { count, maxDpr }) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const hdr = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  const build = (v, f) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
    return { p, u };
  };
  const points = build(VERT, FRAG), down = build(QUAD, DOWN), up = build(QUAD, UP), final = build(QUAD, FINAL);

  let x = 1234567;
  const rnd = () => ((x = Math.imul(x ^ (x >>> 15), 1 | x) + 0x6d2b79f5 | 0, ((x ^ (x >>> 14)) >>> 0) / 4294967296));
  const seeds = new Float32Array(count * 4).map(rnd);
  const vao = gl.createVertexArray(), seedBuf = gl.createBuffer(), empty = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf); gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);

  let W = 0, H = 0, targets = [], live = count;
  const target = (w, h) => {
    const tex = gl.createTexture(), fbo = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fbo, w, h };
  };
  const setSize = (w, h) => {
    if (w === W && h === H) return;
    W = canvas.width = w; H = canvas.height = h;
    for (const t of targets) { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fbo); }
    targets = [target(w, h)];
    for (let i = 1; i <= 5; i++) targets.push(target(Math.max(2, w >> i), Math.max(2, h >> i)));
  };
  const pass = (prog, from, to, gain) => {
    gl.useProgram(prog.p); gl.bindFramebuffer(gl.FRAMEBUFFER, to.fbo); gl.viewport(0, 0, to.w, to.h);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, from.tex); gl.uniform1i(prog.u.uTex, 0);
    gl.uniform2f(prog.u.uTexel, 1 / from.w, 1 / from.h);
    if (prog.u.uGain) gl.uniform1f(prog.u.uGain, gain);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    maxDpr,
    setSize,
    size: () => [W, H],
    fewer() { live = Math.max(8000, Math.floor(live * 0.7)); },
    draw({ time, a, b, mix, progA, progB, placeA, placeB, look, tint }) {
      const aspect = W / H, t0 = targets[0];
      gl.disable(gl.DEPTH_TEST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, t0.fbo); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(points.p); gl.bindVertexArray(vao); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      const u = points.u;
      gl.uniform1f(u.uTime, time); gl.uniform1f(u.uMix, mix); gl.uniform1f(u.uTall, aspect < 1 ? 1 : 0); gl.uniform1f(u.uAspect, aspect); gl.uniform1f(u.uPx, H * 0.0235);
      gl.uniform1i(u.uA, a); gl.uniform1i(u.uB, b); gl.uniform1f(u.uProgA, progA); gl.uniform1f(u.uProgB, progB);
      gl.uniform4fv(u.uPlaceA, placeA); gl.uniform4fv(u.uPlaceB, placeB); gl.uniform2fv(u.uLook, look);
      gl.drawArrays(gl.POINTS, 0, live);
      gl.bindVertexArray(empty); gl.disable(gl.BLEND);
      for (let i = 1; i < targets.length; i++) pass(down, targets[i - 1], targets[i]);
      gl.enable(gl.BLEND);
      for (let i = targets.length - 1; i > 1; i--) pass(up, targets[i], targets[i - 1], 0.85);
      gl.disable(gl.BLEND);
      gl.useProgram(final.p); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t0.tex); gl.uniform1i(final.u.uTex, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, targets[1].tex); gl.uniform1i(final.u.uGlow, 1);
      gl.uniform3fv(final.u.uTintA, tint); gl.uniform1f(final.u.uTime, time); gl.uniform1f(final.u.uAspect, aspect);
      gl.uniform1f(final.u.uExp, 1.0 * Math.min(1.6, Math.max(0.8, count / live)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
