const common = `
precision highp float;
uniform vec2 u_res;     // canvas size in device px
uniform float u_time;   // seconds
uniform float u_dpr;    // device pixel ratio used for the canvas
uniform vec2 u_mouse;   // 0..1 within the canvas (y down), or -1 when away
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`;

/**
 * Hero: a dot matrix sitting on the page's 30px grid intersections.
 * A soft "signal" pulses out from behind the heading, random cells flicker
 * like an activity graph, and a spotlight follows the cursor.
 */
export const heroGridFrag = `${common}
void main(){
  vec2 px = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_dpr; // CSS px, y down
  vec2 size = u_res / u_dpr;
  float t = u_time;
  const float CELL = 30.;

  vec2 cell = floor((px + CELL * .5) / CELL);
  vec2 local = px - cell * CELL;                 // offset from nearest intersection
  float d = length(local);

  // focus area: an ellipse behind the heading
  vec2 focus = vec2(size.x * .38, size.y * .3);
  vec2 q = (cell * CELL - focus) / vec2(size.x * .55, size.y * .42);
  float area = exp(-dot(q, q) * 1.6);

  // outward signal rings
  float r = length(cell * CELL - focus);
  float ring = pow(.5 + .5 * sin(r * .018 - t * 1.4), 6.);

  // activity flicker
  float h = hash(cell);
  float blink = step(.93, h) * (.5 + .5 * sin(t * (1. + h * 3.) + h * 40.));

  // cursor spotlight
  float spot = 0.;
  if (u_mouse.x >= 0.) {
    vec2 m = u_mouse * size;
    spot = exp(-pow(length(cell * CELL - m) / 160., 2.));
  }

  float energy = area * (.18 + .55 * ring) + blink * area * .9 + spot * .9;
  float radius = .8 + 1.2 * clamp(energy, 0., 1.);
  float dotMask = smoothstep(radius + .8, radius - .4, d);

  // faint glow around bright dots
  float halo = exp(-d * d / 60.) * energy * .25;

  float a = clamp(dotMask * energy + halo, 0., 1.) * .75;
  vec3 col = vec3(.93, .95, 1.);                  // cool white, matches the mono UI
  gl_FragColor = vec4(col * a, a);                // premultiplied
}`;
