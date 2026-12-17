import {
  c as Ia,
  N as yt,
  S as tn,
  V as dt,
  C as Oe,
  F as Vr,
  M as bt,
  a as Ie,
  R as ya,
  w as bn,
  W as Rt,
  b as nt,
  L as Xt,
  H as Nt,
  U as jt,
  D as xt,
  B as St,
  d as nn,
  t as Na,
  e as Oa,
  f as _t,
  p as Fa,
  g as Ba,
  E as Ga,
  h as je,
  P as dn,
  A as Ha,
  i as Hn,
  j as Ut,
  k as Un,
  l as gi,
  m as hn,
  n as mn,
  o as kr,
  q as Va,
  r as Qt,
  s as Dn,
  u as ka,
  v as za,
  x as ln,
  O as Wa,
  y as Xa,
  z as Ka,
  G as Ya,
  I as qa,
  J as ja,
  K as $a,
  Q as Za,
  T as Qa,
  X as Ja,
  Y as eo,
  Z as to,
  _ as no,
  $ as io,
  a0 as ro,
  a1 as zr,
  a2 as Wr,
  a3 as In,
  a4 as Cn,
  a5 as Dt,
  a6 as fn,
  a7 as Xr,
  a8 as qt,
  a9 as ao,
  aa as oo,
  ab as so,
  ac as lo,
  ad as Kr,
  ae as co,
  af as fo,
  ag as uo,
  ah as po,
  ai as Ge,
  aj as ho,
  ak as mo,
  al as _o,
  am as mt,
  an as En,
  ao as Ot,
  ap as At,
  aq as Yr,
  ar as Ft,
  as as Lt,
  at as yn,
  au as qr,
  av as jr,
  aw as Nn,
  ax as $r,
  ay as go,
  az as vo,
  aA as Eo,
  aB as Zr,
  aC as Kt,
  aD as So,
  aE as To,
  aF as Mo,
  aG as Qr,
  aH as xo,
  aI as Jr,
  aJ as ea,
  aK as Vn,
  aL as kn,
  aM as zn,
  aN as Wn,
  aO as qe,
  aP as Pi,
  aQ as Li,
  aR as wi,
  aS as Ui,
  aT as Di,
  aU as Ii,
  aV as yi,
  aW as Ni,
  aX as Oi,
  aY as Fi,
  aZ as Bi,
  a_ as Gi,
  a$ as Hi,
  b0 as Vi,
  b1 as ki,
  b2 as zi,
  b3 as Wi,
  b4 as Xi,
  b5 as Ki,
  b6 as Yi,
  b7 as qi,
  b8 as Xn,
  b9 as ji,
  ba as $i,
  bb as Ao,
  bc as Zi,
  bd as Qi,
  be as Ji,
  bf as ii,
  bg as ri,
  bh as ai,
  bi as oi,
  bj as si,
  bk as li,
  bl as ci,
  bm as Ro,
  bn as er,
  bo,
  bp as Pn,
  bq as Co,
  br as tr,
  bs as nr,
  bt as fi,
  bu as ui,
  bv as di,
  bw as Po,
  bx as ta,
  by as _n,
  bz as On,
  bA as Lo,
  bB as wo,
  bC as na,
  bD as ia,
  bE as ir,
  bF as ra,
  bG as rr,
  bH as aa,
  bI as gn,
  bJ as rn,
  bK as vi,
  bL as Yt,
  bM as Uo,
  bN as Do,
  bO as Io,
  bP as ar,
  bQ as ut,
  bR as yo,
  bS as No,
  bT as oa,
  bU as sa,
  bV as la,
  bW as ca,
  bX as fa,
  bY as ua,
  bZ as da,
  b_ as Oo,
  b$ as Fo,
  c0 as Bo,
  c1 as Go,
  c2 as Ho,
  c3 as Vo,
  c4 as ko,
  c5 as zo,
  c6 as or,
  c7 as Wo,
  c8 as Xo,
  c9 as Ko,
  ca as pi,
  cb as pa,
  cc as Yo,
  cd as pn,
  ce as ha,
  cf as Ct,
  cg as qo,
  ch as jo,
  ci as $o,
  cj as Zo,
  ck as ma,
  cl as Qo,
  cm as _a,
  cn as Jo,
  co as es,
  cp as ts,
  cq as ns,
  cr as Kn,
  cs as is,
  ct as ga,
  cu as rs,
  cv as as,
  cw as os,
  cx as ss,
  cy as ls,
  cz as cs,
  cA as Yn,
  cB as fs,
  cC as us,
  cD as ds,
  cE as ps,
  cF as hs,
  cG as va,
  cH as ms,
  cI as sr,
  cJ as lr,
  cK as cr,
  cL as _s,
  cM as gs,
  cN as vs,
} from "./math-and-geometry-D1TdBxTO.js";
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ function Ea() {
  let e = null,
    n = !1,
    t = null,
    i = null;
  function a(r, o) {
    (t(r, o), (i = e.requestAnimationFrame(a)));
  }
  return {
    start: function () {
      n !== !0 && t !== null && ((i = e.requestAnimationFrame(a)), (n = !0));
    },
    stop: function () {
      (e.cancelAnimationFrame(i), (n = !1));
    },
    setAnimationLoop: function (r) {
      t = r;
    },
    setContext: function (r) {
      e = r;
    },
  };
}
function Es(e) {
  const n = new WeakMap();
  function t(s, c) {
    const u = s.array,
      h = s.usage,
      d = u.byteLength,
      _ = e.createBuffer();
    (e.bindBuffer(c, _), e.bufferData(c, u, h), s.onUploadCallback());
    let v;
    if (u instanceof Float32Array) v = e.FLOAT;
    else if (typeof Float16Array < "u" && u instanceof Float16Array)
      v = e.HALF_FLOAT;
    else if (u instanceof Uint16Array)
      s.isFloat16BufferAttribute ? (v = e.HALF_FLOAT) : (v = e.UNSIGNED_SHORT);
    else if (u instanceof Int16Array) v = e.SHORT;
    else if (u instanceof Uint32Array) v = e.UNSIGNED_INT;
    else if (u instanceof Int32Array) v = e.INT;
    else if (u instanceof Int8Array) v = e.BYTE;
    else if (u instanceof Uint8Array) v = e.UNSIGNED_BYTE;
    else if (u instanceof Uint8ClampedArray) v = e.UNSIGNED_BYTE;
    else
      throw new Error(
        "THREE.WebGLAttributes: Unsupported buffer data format: " + u,
      );
    return {
      buffer: _,
      type: v,
      bytesPerElement: u.BYTES_PER_ELEMENT,
      version: s.version,
      size: d,
    };
  }
  function i(s, c, u) {
    const h = c.array,
      d = c.updateRanges;
    if ((e.bindBuffer(u, s), d.length === 0)) e.bufferSubData(u, 0, h);
    else {
      d.sort((v, b) => v.start - b.start);
      let _ = 0;
      for (let v = 1; v < d.length; v++) {
        const b = d[_],
          R = d[v];
        R.start <= b.start + b.count + 1
          ? (b.count = Math.max(b.count, R.start + R.count - b.start))
          : (++_, (d[_] = R));
      }
      d.length = _ + 1;
      for (let v = 0, b = d.length; v < b; v++) {
        const R = d[v];
        e.bufferSubData(u, R.start * h.BYTES_PER_ELEMENT, h, R.start, R.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function a(s) {
    return (s.isInterleavedBufferAttribute && (s = s.data), n.get(s));
  }
  function r(s) {
    s.isInterleavedBufferAttribute && (s = s.data);
    const c = n.get(s);
    c && (e.deleteBuffer(c.buffer), n.delete(s));
  }
  function o(s, c) {
    if (
      (s.isInterleavedBufferAttribute && (s = s.data), s.isGLBufferAttribute)
    ) {
      const h = n.get(s);
      (!h || h.version < s.version) &&
        n.set(s, {
          buffer: s.buffer,
          type: s.type,
          bytesPerElement: s.elementSize,
          version: s.version,
        });
      return;
    }
    const u = n.get(s);
    if (u === void 0) n.set(s, t(s, c));
    else if (u.version < s.version) {
      if (u.size !== s.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (i(u.buffer, s, c), (u.version = s.version));
    }
  }
  return { get: a, remove: r, update: o };
}
var Ss = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  Ts = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  Ms = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  xs = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  As = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  Rs = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  bs = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  Cs = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  Ps = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
  Ls = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  ws = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  Us = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  Ds = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  Is = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  ys = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  Ns = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  Os = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  Fs = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  Bs = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  Gs = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
  Hs = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
  Vs = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
  ks = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
  zs = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  Ws = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
  Xs = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
  Ks = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  Ys = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  qs = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  js = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  $s = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  Zs = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  Qs = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
  Js = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
  el = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  tl = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  nl = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  il = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  rl = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  al = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  ol = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  sl = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  ll = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  cl = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  fl = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  ul = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
  dl = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
  pl = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  hl = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  ml = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  _l = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  gl = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  vl = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  El = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
  Sl = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  Tl = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  Ml = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  xl = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  Al = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  Rl = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  bl = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  Cl = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  Pl = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  Ll = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  wl = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  Ul = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  Dl = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  Il = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  yl = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  Nl = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  Ol = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  Fl = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  Bl = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  Gl = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  Hl = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  Vl = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
  kl = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  zl = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  Wl = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  Xl = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  Kl = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  Yl = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  ql = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
  jl = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  $l = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  Zl = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  Ql = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  Jl = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  ec = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  tc = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
  nc = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  ic = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  rc = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  ac = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  oc = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  sc = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  lc = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  cc = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  fc = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  uc = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  dc = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  pc = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  hc = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  mc = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  _c = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  gc = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  vc = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Ec = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  Sc = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Tc = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  Mc = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  xc = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  Ac = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Rc = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  bc = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  Cc = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  Pc = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
  Lc = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  wc = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Uc = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  Dc = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  Ic = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  yc = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Nc = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Oc = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Fc = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  Bc = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Gc = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  Hc = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  Vc = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  kc = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  zc = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  Wc = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Xc = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Kc = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Yc = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  qc = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  jc = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  $c = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  Zc = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  Qc = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  Ue = {
    alphahash_fragment: Ss,
    alphahash_pars_fragment: Ts,
    alphamap_fragment: Ms,
    alphamap_pars_fragment: xs,
    alphatest_fragment: As,
    alphatest_pars_fragment: Rs,
    aomap_fragment: bs,
    aomap_pars_fragment: Cs,
    batching_pars_vertex: Ps,
    batching_vertex: Ls,
    begin_vertex: ws,
    beginnormal_vertex: Us,
    bsdfs: Ds,
    iridescence_fragment: Is,
    bumpmap_pars_fragment: ys,
    clipping_planes_fragment: Ns,
    clipping_planes_pars_fragment: Os,
    clipping_planes_pars_vertex: Fs,
    clipping_planes_vertex: Bs,
    color_fragment: Gs,
    color_pars_fragment: Hs,
    color_pars_vertex: Vs,
    color_vertex: ks,
    common: zs,
    cube_uv_reflection_fragment: Ws,
    defaultnormal_vertex: Xs,
    displacementmap_pars_vertex: Ks,
    displacementmap_vertex: Ys,
    emissivemap_fragment: qs,
    emissivemap_pars_fragment: js,
    colorspace_fragment: $s,
    colorspace_pars_fragment: Zs,
    envmap_fragment: Qs,
    envmap_common_pars_fragment: Js,
    envmap_pars_fragment: el,
    envmap_pars_vertex: tl,
    envmap_physical_pars_fragment: dl,
    envmap_vertex: nl,
    fog_vertex: il,
    fog_pars_vertex: rl,
    fog_fragment: al,
    fog_pars_fragment: ol,
    gradientmap_pars_fragment: sl,
    lightmap_pars_fragment: ll,
    lights_lambert_fragment: cl,
    lights_lambert_pars_fragment: fl,
    lights_pars_begin: ul,
    lights_toon_fragment: pl,
    lights_toon_pars_fragment: hl,
    lights_phong_fragment: ml,
    lights_phong_pars_fragment: _l,
    lights_physical_fragment: gl,
    lights_physical_pars_fragment: vl,
    lights_fragment_begin: El,
    lights_fragment_maps: Sl,
    lights_fragment_end: Tl,
    logdepthbuf_fragment: Ml,
    logdepthbuf_pars_fragment: xl,
    logdepthbuf_pars_vertex: Al,
    logdepthbuf_vertex: Rl,
    map_fragment: bl,
    map_pars_fragment: Cl,
    map_particle_fragment: Pl,
    map_particle_pars_fragment: Ll,
    metalnessmap_fragment: wl,
    metalnessmap_pars_fragment: Ul,
    morphinstance_vertex: Dl,
    morphcolor_vertex: Il,
    morphnormal_vertex: yl,
    morphtarget_pars_vertex: Nl,
    morphtarget_vertex: Ol,
    normal_fragment_begin: Fl,
    normal_fragment_maps: Bl,
    normal_pars_fragment: Gl,
    normal_pars_vertex: Hl,
    normal_vertex: Vl,
    normalmap_pars_fragment: kl,
    clearcoat_normal_fragment_begin: zl,
    clearcoat_normal_fragment_maps: Wl,
    clearcoat_pars_fragment: Xl,
    iridescence_pars_fragment: Kl,
    opaque_fragment: Yl,
    packing: ql,
    premultiplied_alpha_fragment: jl,
    project_vertex: $l,
    dithering_fragment: Zl,
    dithering_pars_fragment: Ql,
    roughnessmap_fragment: Jl,
    roughnessmap_pars_fragment: ec,
    shadowmap_pars_fragment: tc,
    shadowmap_pars_vertex: nc,
    shadowmap_vertex: ic,
    shadowmask_pars_fragment: rc,
    skinbase_vertex: ac,
    skinning_pars_vertex: oc,
    skinning_vertex: sc,
    skinnormal_vertex: lc,
    specularmap_fragment: cc,
    specularmap_pars_fragment: fc,
    tonemapping_fragment: uc,
    tonemapping_pars_fragment: dc,
    transmission_fragment: pc,
    transmission_pars_fragment: hc,
    uv_pars_fragment: mc,
    uv_pars_vertex: _c,
    uv_vertex: gc,
    worldpos_vertex: vc,
    background_vert: Ec,
    background_frag: Sc,
    backgroundCube_vert: Tc,
    backgroundCube_frag: Mc,
    cube_vert: xc,
    cube_frag: Ac,
    depth_vert: Rc,
    depth_frag: bc,
    distanceRGBA_vert: Cc,
    distanceRGBA_frag: Pc,
    equirect_vert: Lc,
    equirect_frag: wc,
    linedashed_vert: Uc,
    linedashed_frag: Dc,
    meshbasic_vert: Ic,
    meshbasic_frag: yc,
    meshlambert_vert: Nc,
    meshlambert_frag: Oc,
    meshmatcap_vert: Fc,
    meshmatcap_frag: Bc,
    meshnormal_vert: Gc,
    meshnormal_frag: Hc,
    meshphong_vert: Vc,
    meshphong_frag: kc,
    meshphysical_vert: zc,
    meshphysical_frag: Wc,
    meshtoon_vert: Xc,
    meshtoon_frag: Kc,
    points_vert: Yc,
    points_frag: qc,
    shadow_vert: jc,
    shadow_frag: $c,
    sprite_vert: Zc,
    sprite_frag: Qc,
  },
  ne = {
    common: {
      diffuse: { value: new Oe(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new Ge() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Ge() },
      alphaTest: { value: 0 },
    },
    specularmap: {
      specularMap: { value: null },
      specularMapTransform: { value: new Ge() },
    },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new Ge() },
      flipEnvMap: { value: -1 },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
    },
    aomap: {
      aoMap: { value: null },
      aoMapIntensity: { value: 1 },
      aoMapTransform: { value: new Ge() },
    },
    lightmap: {
      lightMap: { value: null },
      lightMapIntensity: { value: 1 },
      lightMapTransform: { value: new Ge() },
    },
    bumpmap: {
      bumpMap: { value: null },
      bumpMapTransform: { value: new Ge() },
      bumpScale: { value: 1 },
    },
    normalmap: {
      normalMap: { value: null },
      normalMapTransform: { value: new Ge() },
      normalScale: { value: new je(1, 1) },
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new Ge() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: {
      emissiveMap: { value: null },
      emissiveMapTransform: { value: new Ge() },
    },
    metalnessmap: {
      metalnessMap: { value: null },
      metalnessMapTransform: { value: new Ge() },
    },
    roughnessmap: {
      roughnessMap: { value: null },
      roughnessMapTransform: { value: new Ge() },
    },
    gradientmap: { gradientMap: { value: null } },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: new Oe(16777215) },
    },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      directionalLights: {
        value: [],
        properties: { direction: {}, color: {} },
      },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      directionalShadowMap: { value: [] },
      directionalShadowMatrix: { value: [] },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {},
        },
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      spotLightMap: { value: [] },
      spotShadowMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: {
        value: [],
        properties: { color: {}, position: {}, decay: {}, distance: {} },
      },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMap: { value: [] },
      pointShadowMatrix: { value: [] },
      hemisphereLights: {
        value: [],
        properties: { direction: {}, skyColor: {}, groundColor: {} },
      },
      rectAreaLights: {
        value: [],
        properties: { color: {}, position: {}, width: {}, height: {} },
      },
      ltc_1: { value: null },
      ltc_2: { value: null },
    },
    points: {
      diffuse: { value: new Oe(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Ge() },
      alphaTest: { value: 0 },
      uvTransform: { value: new Ge() },
    },
    sprite: {
      diffuse: { value: new Oe(16777215) },
      opacity: { value: 1 },
      center: { value: new je(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new Ge() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Ge() },
      alphaTest: { value: 0 },
    },
  },
  Mt = {
    basic: {
      uniforms: ut([
        ne.common,
        ne.specularmap,
        ne.envmap,
        ne.aomap,
        ne.lightmap,
        ne.fog,
      ]),
      vertexShader: Ue.meshbasic_vert,
      fragmentShader: Ue.meshbasic_frag,
    },
    lambert: {
      uniforms: ut([
        ne.common,
        ne.specularmap,
        ne.envmap,
        ne.aomap,
        ne.lightmap,
        ne.emissivemap,
        ne.bumpmap,
        ne.normalmap,
        ne.displacementmap,
        ne.fog,
        ne.lights,
        { emissive: { value: new Oe(0) } },
      ]),
      vertexShader: Ue.meshlambert_vert,
      fragmentShader: Ue.meshlambert_frag,
    },
    phong: {
      uniforms: ut([
        ne.common,
        ne.specularmap,
        ne.envmap,
        ne.aomap,
        ne.lightmap,
        ne.emissivemap,
        ne.bumpmap,
        ne.normalmap,
        ne.displacementmap,
        ne.fog,
        ne.lights,
        {
          emissive: { value: new Oe(0) },
          specular: { value: new Oe(1118481) },
          shininess: { value: 30 },
        },
      ]),
      vertexShader: Ue.meshphong_vert,
      fragmentShader: Ue.meshphong_frag,
    },
    standard: {
      uniforms: ut([
        ne.common,
        ne.envmap,
        ne.aomap,
        ne.lightmap,
        ne.emissivemap,
        ne.bumpmap,
        ne.normalmap,
        ne.displacementmap,
        ne.roughnessmap,
        ne.metalnessmap,
        ne.fog,
        ne.lights,
        {
          emissive: { value: new Oe(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: Ue.meshphysical_vert,
      fragmentShader: Ue.meshphysical_frag,
    },
    toon: {
      uniforms: ut([
        ne.common,
        ne.aomap,
        ne.lightmap,
        ne.emissivemap,
        ne.bumpmap,
        ne.normalmap,
        ne.displacementmap,
        ne.gradientmap,
        ne.fog,
        ne.lights,
        { emissive: { value: new Oe(0) } },
      ]),
      vertexShader: Ue.meshtoon_vert,
      fragmentShader: Ue.meshtoon_frag,
    },
    matcap: {
      uniforms: ut([
        ne.common,
        ne.bumpmap,
        ne.normalmap,
        ne.displacementmap,
        ne.fog,
        { matcap: { value: null } },
      ]),
      vertexShader: Ue.meshmatcap_vert,
      fragmentShader: Ue.meshmatcap_frag,
    },
    points: {
      uniforms: ut([ne.points, ne.fog]),
      vertexShader: Ue.points_vert,
      fragmentShader: Ue.points_frag,
    },
    dashed: {
      uniforms: ut([
        ne.common,
        ne.fog,
        {
          scale: { value: 1 },
          dashSize: { value: 1 },
          totalSize: { value: 2 },
        },
      ]),
      vertexShader: Ue.linedashed_vert,
      fragmentShader: Ue.linedashed_frag,
    },
    depth: {
      uniforms: ut([ne.common, ne.displacementmap]),
      vertexShader: Ue.depth_vert,
      fragmentShader: Ue.depth_frag,
    },
    normal: {
      uniforms: ut([
        ne.common,
        ne.bumpmap,
        ne.normalmap,
        ne.displacementmap,
        { opacity: { value: 1 } },
      ]),
      vertexShader: Ue.meshnormal_vert,
      fragmentShader: Ue.meshnormal_frag,
    },
    sprite: {
      uniforms: ut([ne.sprite, ne.fog]),
      vertexShader: Ue.sprite_vert,
      fragmentShader: Ue.sprite_frag,
    },
    background: {
      uniforms: {
        uvTransform: { value: new Ge() },
        t2D: { value: null },
        backgroundIntensity: { value: 1 },
      },
      vertexShader: Ue.background_vert,
      fragmentShader: Ue.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        flipEnvMap: { value: -1 },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new Ge() },
      },
      vertexShader: Ue.backgroundCube_vert,
      fragmentShader: Ue.backgroundCube_frag,
    },
    cube: {
      uniforms: {
        tCube: { value: null },
        tFlip: { value: -1 },
        opacity: { value: 1 },
      },
      vertexShader: Ue.cube_vert,
      fragmentShader: Ue.cube_frag,
    },
    equirect: {
      uniforms: { tEquirect: { value: null } },
      vertexShader: Ue.equirect_vert,
      fragmentShader: Ue.equirect_frag,
    },
    distanceRGBA: {
      uniforms: ut([
        ne.common,
        ne.displacementmap,
        {
          referencePosition: { value: new Ie() },
          nearDistance: { value: 1 },
          farDistance: { value: 1e3 },
        },
      ]),
      vertexShader: Ue.distanceRGBA_vert,
      fragmentShader: Ue.distanceRGBA_frag,
    },
    shadow: {
      uniforms: ut([
        ne.lights,
        ne.fog,
        { color: { value: new Oe(0) }, opacity: { value: 1 } },
      ]),
      vertexShader: Ue.shadow_vert,
      fragmentShader: Ue.shadow_frag,
    },
  };
Mt.physical = {
  uniforms: ut([
    Mt.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new Ge() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new Ge() },
      clearcoatNormalScale: { value: new je(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new Ge() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new Ge() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new Ge() },
      sheen: { value: 0 },
      sheenColor: { value: new Oe(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new Ge() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new Ge() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new Ge() },
      transmissionSamplerSize: { value: new je() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new Ge() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new Oe(0) },
      specularColor: { value: new Oe(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new Ge() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new Ge() },
      anisotropyVector: { value: new je() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new Ge() },
    },
  ]),
  vertexShader: Ue.meshphysical_vert,
  fragmentShader: Ue.meshphysical_frag,
};
const Mn = { r: 0, b: 0, g: 0 },
  Ht = new ra(),
  Jc = new bt();
function ef(e, n, t, i, a, r, o) {
  const s = new Oe(0);
  let c = r === !0 ? 0 : 1,
    u,
    h,
    d = null,
    _ = 0,
    v = null;
  function b(A) {
    let T = A.isScene === !0 ? A.background : null;
    return (
      T && T.isTexture && (T = (A.backgroundBlurriness > 0 ? t : n).get(T)),
      T
    );
  }
  function R(A) {
    let T = !1;
    const O = b(A);
    O === null ? l(s, c) : O && O.isColor && (l(O, 1), (T = !0));
    const U = e.xr.getEnvironmentBlendMode();
    (U === "additive"
      ? i.buffers.color.setClear(0, 0, 0, 1, o)
      : U === "alpha-blend" && i.buffers.color.setClear(0, 0, 0, 0, o),
      (e.autoClear || T) &&
        (i.buffers.depth.setTest(!0),
        i.buffers.depth.setMask(!0),
        i.buffers.color.setMask(!0),
        e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil)));
  }
  function p(A, T) {
    const O = b(T);
    O && (O.isCubeTexture || O.mapping === On)
      ? (h === void 0 &&
          ((h = new At(
            new ia(1, 1, 1),
            new mt({
              name: "BackgroundCubeMaterial",
              uniforms: ir(Mt.backgroundCube.uniforms),
              vertexShader: Mt.backgroundCube.vertexShader,
              fragmentShader: Mt.backgroundCube.fragmentShader,
              side: St,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          h.geometry.deleteAttribute("normal"),
          h.geometry.deleteAttribute("uv"),
          (h.onBeforeRender = function (U, I, B) {
            this.matrixWorld.copyPosition(B.matrixWorld);
          }),
          Object.defineProperty(h.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          a.update(h)),
        Ht.copy(T.backgroundRotation),
        (Ht.x *= -1),
        (Ht.y *= -1),
        (Ht.z *= -1),
        O.isCubeTexture &&
          O.isRenderTargetTexture === !1 &&
          ((Ht.y *= -1), (Ht.z *= -1)),
        (h.material.uniforms.envMap.value = O),
        (h.material.uniforms.flipEnvMap.value =
          O.isCubeTexture && O.isRenderTargetTexture === !1 ? -1 : 1),
        (h.material.uniforms.backgroundBlurriness.value =
          T.backgroundBlurriness),
        (h.material.uniforms.backgroundIntensity.value = T.backgroundIntensity),
        h.material.uniforms.backgroundRotation.value.setFromMatrix4(
          Jc.makeRotationFromEuler(Ht),
        ),
        (h.material.toneMapped = nt.getTransfer(O.colorSpace) !== qe),
        (d !== O || _ !== O.version || v !== e.toneMapping) &&
          ((h.material.needsUpdate = !0),
          (d = O),
          (_ = O.version),
          (v = e.toneMapping)),
        h.layers.enableAll(),
        A.unshift(h, h.geometry, h.material, 0, 0, null))
      : O &&
        O.isTexture &&
        (u === void 0 &&
          ((u = new At(
            new $r(2, 2),
            new mt({
              name: "BackgroundMaterial",
              uniforms: ir(Mt.background.uniforms),
              vertexShader: Mt.background.vertexShader,
              fragmentShader: Mt.background.fragmentShader,
              side: nn,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          u.geometry.deleteAttribute("normal"),
          Object.defineProperty(u.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          a.update(u)),
        (u.material.uniforms.t2D.value = O),
        (u.material.uniforms.backgroundIntensity.value = T.backgroundIntensity),
        (u.material.toneMapped = nt.getTransfer(O.colorSpace) !== qe),
        O.matrixAutoUpdate === !0 && O.updateMatrix(),
        u.material.uniforms.uvTransform.value.copy(O.matrix),
        (d !== O || _ !== O.version || v !== e.toneMapping) &&
          ((u.material.needsUpdate = !0),
          (d = O),
          (_ = O.version),
          (v = e.toneMapping)),
        u.layers.enableAll(),
        A.unshift(u, u.geometry, u.material, 0, 0, null));
  }
  function l(A, T) {
    (A.getRGB(Mn, na(e)), i.buffers.color.setClear(Mn.r, Mn.g, Mn.b, T, o));
  }
  function P() {
    (h !== void 0 && (h.geometry.dispose(), h.material.dispose(), (h = void 0)),
      u !== void 0 &&
        (u.geometry.dispose(), u.material.dispose(), (u = void 0)));
  }
  return {
    getClearColor: function () {
      return s;
    },
    setClearColor: function (A, T = 1) {
      (s.set(A), (c = T), l(s, c));
    },
    getClearAlpha: function () {
      return c;
    },
    setClearAlpha: function (A) {
      ((c = A), l(s, c));
    },
    render: R,
    addToRenderList: p,
    dispose: P,
  };
}
function tf(e, n) {
  const t = e.getParameter(e.MAX_VERTEX_ATTRIBS),
    i = {},
    a = _(null);
  let r = a,
    o = !1;
  function s(g, w, Y, V, K) {
    let Q = !1;
    const W = d(V, Y, w);
    (r !== W && ((r = W), u(r.object)),
      (Q = v(g, V, Y, K)),
      Q && b(g, V, Y, K),
      K !== null && n.update(K, e.ELEMENT_ARRAY_BUFFER),
      (Q || o) &&
        ((o = !1),
        T(g, w, Y, V),
        K !== null && e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, n.get(K).buffer)));
  }
  function c() {
    return e.createVertexArray();
  }
  function u(g) {
    return e.bindVertexArray(g);
  }
  function h(g) {
    return e.deleteVertexArray(g);
  }
  function d(g, w, Y) {
    const V = Y.wireframe === !0;
    let K = i[g.id];
    K === void 0 && ((K = {}), (i[g.id] = K));
    let Q = K[w.id];
    Q === void 0 && ((Q = {}), (K[w.id] = Q));
    let W = Q[V];
    return (W === void 0 && ((W = _(c())), (Q[V] = W)), W);
  }
  function _(g) {
    const w = [],
      Y = [],
      V = [];
    for (let K = 0; K < t; K++) ((w[K] = 0), (Y[K] = 0), (V[K] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: w,
      enabledAttributes: Y,
      attributeDivisors: V,
      object: g,
      attributes: {},
      index: null,
    };
  }
  function v(g, w, Y, V) {
    const K = r.attributes,
      Q = w.attributes;
    let W = 0;
    const ee = Y.getAttributes();
    for (const G in ee)
      if (ee[G].location >= 0) {
        const Ae = K[G];
        let De = Q[G];
        if (
          (De === void 0 &&
            (G === "instanceMatrix" &&
              g.instanceMatrix &&
              (De = g.instanceMatrix),
            G === "instanceColor" && g.instanceColor && (De = g.instanceColor)),
          Ae === void 0 || Ae.attribute !== De || (De && Ae.data !== De.data))
        )
          return !0;
        W++;
      }
    return r.attributesNum !== W || r.index !== V;
  }
  function b(g, w, Y, V) {
    const K = {},
      Q = w.attributes;
    let W = 0;
    const ee = Y.getAttributes();
    for (const G in ee)
      if (ee[G].location >= 0) {
        let Ae = Q[G];
        Ae === void 0 &&
          (G === "instanceMatrix" &&
            g.instanceMatrix &&
            (Ae = g.instanceMatrix),
          G === "instanceColor" && g.instanceColor && (Ae = g.instanceColor));
        const De = {};
        ((De.attribute = Ae),
          Ae && Ae.data && (De.data = Ae.data),
          (K[G] = De),
          W++);
      }
    ((r.attributes = K), (r.attributesNum = W), (r.index = V));
  }
  function R() {
    const g = r.newAttributes;
    for (let w = 0, Y = g.length; w < Y; w++) g[w] = 0;
  }
  function p(g) {
    l(g, 0);
  }
  function l(g, w) {
    const Y = r.newAttributes,
      V = r.enabledAttributes,
      K = r.attributeDivisors;
    ((Y[g] = 1),
      V[g] === 0 && (e.enableVertexAttribArray(g), (V[g] = 1)),
      K[g] !== w && (e.vertexAttribDivisor(g, w), (K[g] = w)));
  }
  function P() {
    const g = r.newAttributes,
      w = r.enabledAttributes;
    for (let Y = 0, V = w.length; Y < V; Y++)
      w[Y] !== g[Y] && (e.disableVertexAttribArray(Y), (w[Y] = 0));
  }
  function A(g, w, Y, V, K, Q, W) {
    W === !0
      ? e.vertexAttribIPointer(g, w, Y, K, Q)
      : e.vertexAttribPointer(g, w, Y, V, K, Q);
  }
  function T(g, w, Y, V) {
    R();
    const K = V.attributes,
      Q = Y.getAttributes(),
      W = w.defaultAttributeValues;
    for (const ee in Q) {
      const G = Q[ee];
      if (G.location >= 0) {
        let ve = K[ee];
        if (
          (ve === void 0 &&
            (ee === "instanceMatrix" &&
              g.instanceMatrix &&
              (ve = g.instanceMatrix),
            ee === "instanceColor" &&
              g.instanceColor &&
              (ve = g.instanceColor)),
          ve !== void 0)
        ) {
          const Ae = ve.normalized,
            De = ve.itemSize,
            ze = n.get(ve);
          if (ze === void 0) continue;
          const it = ze.buffer,
            k = ze.type,
            J = ze.bytesPerElement,
            _e = k === e.INT || k === e.UNSIGNED_INT || ve.gpuType === Zr;
          if (ve.isInterleavedBufferAttribute) {
            const oe = ve.data,
              ge = oe.stride,
              He = ve.offset;
            if (oe.isInstancedInterleavedBuffer) {
              for (let Re = 0; Re < G.locationSize; Re++)
                l(G.location + Re, oe.meshPerAttribute);
              g.isInstancedMesh !== !0 &&
                V._maxInstanceCount === void 0 &&
                (V._maxInstanceCount = oe.meshPerAttribute * oe.count);
            } else
              for (let Re = 0; Re < G.locationSize; Re++) p(G.location + Re);
            e.bindBuffer(e.ARRAY_BUFFER, it);
            for (let Re = 0; Re < G.locationSize; Re++)
              A(
                G.location + Re,
                De / G.locationSize,
                k,
                Ae,
                ge * J,
                (He + (De / G.locationSize) * Re) * J,
                _e,
              );
          } else {
            if (ve.isInstancedBufferAttribute) {
              for (let oe = 0; oe < G.locationSize; oe++)
                l(G.location + oe, ve.meshPerAttribute);
              g.isInstancedMesh !== !0 &&
                V._maxInstanceCount === void 0 &&
                (V._maxInstanceCount = ve.meshPerAttribute * ve.count);
            } else
              for (let oe = 0; oe < G.locationSize; oe++) p(G.location + oe);
            e.bindBuffer(e.ARRAY_BUFFER, it);
            for (let oe = 0; oe < G.locationSize; oe++)
              A(
                G.location + oe,
                De / G.locationSize,
                k,
                Ae,
                De * J,
                (De / G.locationSize) * oe * J,
                _e,
              );
          }
        } else if (W !== void 0) {
          const Ae = W[ee];
          if (Ae !== void 0)
            switch (Ae.length) {
              case 2:
                e.vertexAttrib2fv(G.location, Ae);
                break;
              case 3:
                e.vertexAttrib3fv(G.location, Ae);
                break;
              case 4:
                e.vertexAttrib4fv(G.location, Ae);
                break;
              default:
                e.vertexAttrib1fv(G.location, Ae);
            }
        }
      }
    }
    P();
  }
  function O() {
    B();
    for (const g in i) {
      const w = i[g];
      for (const Y in w) {
        const V = w[Y];
        for (const K in V) (h(V[K].object), delete V[K]);
        delete w[Y];
      }
      delete i[g];
    }
  }
  function U(g) {
    if (i[g.id] === void 0) return;
    const w = i[g.id];
    for (const Y in w) {
      const V = w[Y];
      for (const K in V) (h(V[K].object), delete V[K]);
      delete w[Y];
    }
    delete i[g.id];
  }
  function I(g) {
    for (const w in i) {
      const Y = i[w];
      if (Y[g.id] === void 0) continue;
      const V = Y[g.id];
      for (const K in V) (h(V[K].object), delete V[K]);
      delete Y[g.id];
    }
  }
  function B() {
    (E(), (o = !0), r !== a && ((r = a), u(r.object)));
  }
  function E() {
    ((a.geometry = null), (a.program = null), (a.wireframe = !1));
  }
  return {
    setup: s,
    reset: B,
    resetDefaultState: E,
    dispose: O,
    releaseStatesOfGeometry: U,
    releaseStatesOfProgram: I,
    initAttributes: R,
    enableAttribute: p,
    disableUnusedAttributes: P,
  };
}
function nf(e, n, t) {
  let i;
  function a(u) {
    i = u;
  }
  function r(u, h) {
    (e.drawArrays(i, u, h), t.update(h, i, 1));
  }
  function o(u, h, d) {
    d !== 0 && (e.drawArraysInstanced(i, u, h, d), t.update(h, i, d));
  }
  function s(u, h, d) {
    if (d === 0) return;
    n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, u, 0, h, 0, d);
    let v = 0;
    for (let b = 0; b < d; b++) v += h[b];
    t.update(v, i, 1);
  }
  function c(u, h, d, _) {
    if (d === 0) return;
    const v = n.get("WEBGL_multi_draw");
    if (v === null) for (let b = 0; b < u.length; b++) o(u[b], h[b], _[b]);
    else {
      v.multiDrawArraysInstancedWEBGL(i, u, 0, h, 0, _, 0, d);
      let b = 0;
      for (let R = 0; R < d; R++) b += h[R] * _[R];
      t.update(b, i, 1);
    }
  }
  ((this.setMode = a),
    (this.render = r),
    (this.renderInstances = o),
    (this.renderMultiDraw = s),
    (this.renderMultiDrawInstances = c));
}
function rf(e, n, t, i) {
  let a;
  function r() {
    if (a !== void 0) return a;
    if (n.has("EXT_texture_filter_anisotropic") === !0) {
      const I = n.get("EXT_texture_filter_anisotropic");
      a = e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else a = 0;
    return a;
  }
  function o(I) {
    return !(
      I !== Ut &&
      i.convert(I) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)
    );
  }
  function s(I) {
    const B =
      I === Nt &&
      (n.has("EXT_color_buffer_half_float") || n.has("EXT_color_buffer_float"));
    return !(
      I !== jt &&
      i.convert(I) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE) &&
      I !== Kt &&
      !B
    );
  }
  function c(I) {
    if (I === "highp") {
      if (
        e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.HIGH_FLOAT).precision >
          0 &&
        e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision >
          0
      )
        return "highp";
      I = "mediump";
    }
    return I === "mediump" &&
      e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.MEDIUM_FLOAT).precision >
        0 &&
      e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.MEDIUM_FLOAT).precision >
        0
      ? "mediump"
      : "lowp";
  }
  let u = t.precision !== void 0 ? t.precision : "highp";
  const h = c(u);
  h !== u &&
    (console.warn(
      "THREE.WebGLRenderer:",
      u,
      "not supported, using",
      h,
      "instead.",
    ),
    (u = h));
  const d = t.logarithmicDepthBuffer === !0,
    _ = t.reverseDepthBuffer === !0 && n.has("EXT_clip_control"),
    v = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),
    b = e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    R = e.getParameter(e.MAX_TEXTURE_SIZE),
    p = e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),
    l = e.getParameter(e.MAX_VERTEX_ATTRIBS),
    P = e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),
    A = e.getParameter(e.MAX_VARYING_VECTORS),
    T = e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),
    O = b > 0,
    U = e.getParameter(e.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: r,
    getMaxPrecision: c,
    textureFormatReadable: o,
    textureTypeReadable: s,
    precision: u,
    logarithmicDepthBuffer: d,
    reverseDepthBuffer: _,
    maxTextures: v,
    maxVertexTextures: b,
    maxTextureSize: R,
    maxCubemapSize: p,
    maxAttributes: l,
    maxVertexUniforms: P,
    maxVaryings: A,
    maxFragmentUniforms: T,
    vertexTextures: O,
    maxSamples: U,
  };
}
function af(e) {
  const n = this;
  let t = null,
    i = 0,
    a = !1,
    r = !1;
  const o = new po(),
    s = new Ge(),
    c = { value: null, needsUpdate: !1 };
  ((this.uniform = c),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (d, _) {
      const v = d.length !== 0 || _ || i !== 0 || a;
      return ((a = _), (i = d.length), v);
    }),
    (this.beginShadows = function () {
      ((r = !0), h(null));
    }),
    (this.endShadows = function () {
      r = !1;
    }),
    (this.setGlobalState = function (d, _) {
      t = h(d, _, 0);
    }),
    (this.setState = function (d, _, v) {
      const b = d.clippingPlanes,
        R = d.clipIntersection,
        p = d.clipShadows,
        l = e.get(d);
      if (!a || b === null || b.length === 0 || (r && !p)) r ? h(null) : u();
      else {
        const P = r ? 0 : i,
          A = P * 4;
        let T = l.clippingState || null;
        ((c.value = T), (T = h(b, _, A, v)));
        for (let O = 0; O !== A; ++O) T[O] = t[O];
        ((l.clippingState = T),
          (this.numIntersection = R ? this.numPlanes : 0),
          (this.numPlanes += P));
      }
    }));
  function u() {
    (c.value !== t && ((c.value = t), (c.needsUpdate = i > 0)),
      (n.numPlanes = i),
      (n.numIntersection = 0));
  }
  function h(d, _, v, b) {
    const R = d !== null ? d.length : 0;
    let p = null;
    if (R !== 0) {
      if (((p = c.value), b !== !0 || p === null)) {
        const l = v + R * 4,
          P = _.matrixWorldInverse;
        (s.getNormalMatrix(P),
          (p === null || p.length < l) && (p = new Float32Array(l)));
        for (let A = 0, T = v; A !== R; ++A, T += 4)
          (o.copy(d[A]).applyMatrix4(P, s),
            o.normal.toArray(p, T),
            (p[T + 3] = o.constant));
      }
      ((c.value = p), (c.needsUpdate = !0));
    }
    return ((n.numPlanes = R), (n.numIntersection = 0), p);
  }
}
function of(e) {
  let n = new WeakMap();
  function t(o, s) {
    return (s === ui ? (o.mapping = gn) : s === di && (o.mapping = rn), o);
  }
  function i(o) {
    if (o && o.isTexture) {
      const s = o.mapping;
      if (s === ui || s === di)
        if (n.has(o)) {
          const c = n.get(o).texture;
          return t(c, o.mapping);
        } else {
          const c = o.image;
          if (c && c.height > 0) {
            const u = new Po(c.height);
            return (
              u.fromEquirectangularTexture(e, o),
              n.set(o, u),
              o.addEventListener("dispose", a),
              t(u.texture, o.mapping)
            );
          } else return null;
        }
    }
    return o;
  }
  function a(o) {
    const s = o.target;
    s.removeEventListener("dispose", a);
    const c = n.get(s);
    c !== void 0 && (n.delete(s), c.dispose());
  }
  function r() {
    n = new WeakMap();
  }
  return { get: i, dispose: r };
}
const Jt = 4,
  fr = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
  Wt = 20,
  qn = new vi(),
  ur = new Oe();
let jn = null,
  $n = 0,
  Zn = 0,
  Qn = !1;
const zt = (1 + Math.sqrt(5)) / 2,
  Zt = 1 / zt,
  dr = [
    new Ie(-zt, Zt, 0),
    new Ie(zt, Zt, 0),
    new Ie(-Zt, 0, zt),
    new Ie(Zt, 0, zt),
    new Ie(0, zt, -Zt),
    new Ie(0, zt, Zt),
    new Ie(-1, 1, -1),
    new Ie(1, 1, -1),
    new Ie(-1, 1, 1),
    new Ie(1, 1, 1),
  ],
  sf = new Ie();
class pr {
  constructor(n) {
    ((this._renderer = n),
      (this._pingPongRenderTarget = null),
      (this._lodMax = 0),
      (this._cubeSize = 0),
      (this._lodPlanes = []),
      (this._sizeLods = []),
      (this._sigmas = []),
      (this._blurMaterial = null),
      (this._cubemapMaterial = null),
      (this._equirectMaterial = null),
      this._compileMaterial(this._blurMaterial));
  }
  fromScene(n, t = 0, i = 0.1, a = 100, r = {}) {
    const { size: o = 256, position: s = sf } = r;
    ((jn = this._renderer.getRenderTarget()),
      ($n = this._renderer.getActiveCubeFace()),
      (Zn = this._renderer.getActiveMipmapLevel()),
      (Qn = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1),
      this._setSize(o));
    const c = this._allocateTargets();
    return (
      (c.depthBuffer = !0),
      this._sceneToCubeUV(n, i, a, c, s),
      t > 0 && this._blur(c, 0, 0, t),
      this._applyPMREM(c),
      this._cleanup(c),
      c
    );
  }
  fromEquirectangular(n, t = null) {
    return this._fromTexture(n, t);
  }
  fromCubemap(n, t = null) {
    return this._fromTexture(n, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null &&
      ((this._cubemapMaterial = _r()),
      this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null &&
      ((this._equirectMaterial = mr()),
      this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    (this._dispose(),
      this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
      this._equirectMaterial !== null && this._equirectMaterial.dispose());
  }
  _setSize(n) {
    ((this._lodMax = Math.floor(Math.log2(n))),
      (this._cubeSize = Math.pow(2, this._lodMax)));
  }
  _dispose() {
    (this._blurMaterial !== null && this._blurMaterial.dispose(),
      this._pingPongRenderTarget !== null &&
        this._pingPongRenderTarget.dispose());
    for (let n = 0; n < this._lodPlanes.length; n++)
      this._lodPlanes[n].dispose();
  }
  _cleanup(n) {
    (this._renderer.setRenderTarget(jn, $n, Zn),
      (this._renderer.xr.enabled = Qn),
      (n.scissorTest = !1),
      xn(n, 0, 0, n.width, n.height));
  }
  _fromTexture(n, t) {
    (n.mapping === gn || n.mapping === rn
      ? this._setSize(
          n.image.length === 0
            ? 16
            : n.image[0].width || n.image[0].image.width,
        )
      : this._setSize(n.image.width / 4),
      (jn = this._renderer.getRenderTarget()),
      ($n = this._renderer.getActiveCubeFace()),
      (Zn = this._renderer.getActiveMipmapLevel()),
      (Qn = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1));
    const i = t || this._allocateTargets();
    return (
      this._textureToCubeUV(n, i),
      this._applyPMREM(i),
      this._cleanup(i),
      i
    );
  }
  _allocateTargets() {
    const n = 3 * Math.max(this._cubeSize, 112),
      t = 4 * this._cubeSize,
      i = {
        magFilter: Dt,
        minFilter: Dt,
        generateMipmaps: !1,
        type: Nt,
        format: Ut,
        colorSpace: _t,
        depthBuffer: !1,
      },
      a = hr(n, t, i);
    if (
      this._pingPongRenderTarget === null ||
      this._pingPongRenderTarget.width !== n ||
      this._pingPongRenderTarget.height !== t
    ) {
      (this._pingPongRenderTarget !== null && this._dispose(),
        (this._pingPongRenderTarget = hr(n, t, i)));
      const { _lodMax: r } = this;
      (({
        sizeLods: this._sizeLods,
        lodPlanes: this._lodPlanes,
        sigmas: this._sigmas,
      } = lf(r)),
        (this._blurMaterial = cf(r, n, t)));
    }
    return a;
  }
  _compileMaterial(n) {
    const t = new At(this._lodPlanes[0], n);
    this._renderer.compile(t, qn);
  }
  _sceneToCubeUV(n, t, i, a, r) {
    const c = new dn(90, 1, t, i),
      u = [1, -1, 1, 1, 1, 1],
      h = [1, 1, 1, -1, -1, -1],
      d = this._renderer,
      _ = d.autoClear,
      v = d.toneMapping;
    (d.getClearColor(ur), (d.toneMapping = yt), (d.autoClear = !1));
    const b = new Yt({
        name: "PMREM.Background",
        side: St,
        depthWrite: !1,
        depthTest: !1,
      }),
      R = new At(new ia(), b);
    let p = !1;
    const l = n.background;
    l
      ? l.isColor && (b.color.copy(l), (n.background = null), (p = !0))
      : (b.color.copy(ur), (p = !0));
    for (let P = 0; P < 6; P++) {
      const A = P % 3;
      A === 0
        ? (c.up.set(0, u[P], 0),
          c.position.set(r.x, r.y, r.z),
          c.lookAt(r.x + h[P], r.y, r.z))
        : A === 1
          ? (c.up.set(0, 0, u[P]),
            c.position.set(r.x, r.y, r.z),
            c.lookAt(r.x, r.y + h[P], r.z))
          : (c.up.set(0, u[P], 0),
            c.position.set(r.x, r.y, r.z),
            c.lookAt(r.x, r.y, r.z + h[P]));
      const T = this._cubeSize;
      (xn(a, A * T, P > 2 ? T : 0, T, T),
        d.setRenderTarget(a),
        p && d.render(R, c),
        d.render(n, c));
    }
    (R.geometry.dispose(),
      R.material.dispose(),
      (d.toneMapping = v),
      (d.autoClear = _),
      (n.background = l));
  }
  _textureToCubeUV(n, t) {
    const i = this._renderer,
      a = n.mapping === gn || n.mapping === rn;
    a
      ? (this._cubemapMaterial === null && (this._cubemapMaterial = _r()),
        (this._cubemapMaterial.uniforms.flipEnvMap.value =
          n.isRenderTargetTexture === !1 ? -1 : 1))
      : this._equirectMaterial === null && (this._equirectMaterial = mr());
    const r = a ? this._cubemapMaterial : this._equirectMaterial,
      o = new At(this._lodPlanes[0], r),
      s = r.uniforms;
    s.envMap.value = n;
    const c = this._cubeSize;
    (xn(t, 0, 0, 3 * c, 2 * c), i.setRenderTarget(t), i.render(o, qn));
  }
  _applyPMREM(n) {
    const t = this._renderer,
      i = t.autoClear;
    t.autoClear = !1;
    const a = this._lodPlanes.length;
    for (let r = 1; r < a; r++) {
      const o = Math.sqrt(
          this._sigmas[r] * this._sigmas[r] -
            this._sigmas[r - 1] * this._sigmas[r - 1],
        ),
        s = dr[(a - r - 1) % dr.length];
      this._blur(n, r - 1, r, o, s);
    }
    t.autoClear = i;
  }
  _blur(n, t, i, a, r) {
    const o = this._pingPongRenderTarget;
    (this._halfBlur(n, o, t, i, a, "latitudinal", r),
      this._halfBlur(o, n, i, i, a, "longitudinal", r));
  }
  _halfBlur(n, t, i, a, r, o, s) {
    const c = this._renderer,
      u = this._blurMaterial;
    o !== "latitudinal" &&
      o !== "longitudinal" &&
      console.error(
        "blur direction must be either latitudinal or longitudinal!",
      );
    const h = 3,
      d = new At(this._lodPlanes[a], u),
      _ = u.uniforms,
      v = this._sizeLods[i] - 1,
      b = isFinite(r) ? Math.PI / (2 * v) : (2 * Math.PI) / (2 * Wt - 1),
      R = r / b,
      p = isFinite(r) ? 1 + Math.floor(h * R) : Wt;
    p > Wt &&
      console.warn(
        `sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Wt}`,
      );
    const l = [];
    let P = 0;
    for (let I = 0; I < Wt; ++I) {
      const B = I / R,
        E = Math.exp((-B * B) / 2);
      (l.push(E), I === 0 ? (P += E) : I < p && (P += 2 * E));
    }
    for (let I = 0; I < l.length; I++) l[I] = l[I] / P;
    ((_.envMap.value = n.texture),
      (_.samples.value = p),
      (_.weights.value = l),
      (_.latitudinal.value = o === "latitudinal"),
      s && (_.poleAxis.value = s));
    const { _lodMax: A } = this;
    ((_.dTheta.value = b), (_.mipInt.value = A - i));
    const T = this._sizeLods[a],
      O = 3 * T * (a > A - Jt ? a - A + Jt : 0),
      U = 4 * (this._cubeSize - T);
    (xn(t, O, U, 3 * T, 2 * T), c.setRenderTarget(t), c.render(d, qn));
  }
}
function lf(e) {
  const n = [],
    t = [],
    i = [];
  let a = e;
  const r = e - Jt + 1 + fr.length;
  for (let o = 0; o < r; o++) {
    const s = Math.pow(2, a);
    t.push(s);
    let c = 1 / s;
    (o > e - Jt ? (c = fr[o - e + Jt - 1]) : o === 0 && (c = 0), i.push(c));
    const u = 1 / (s - 2),
      h = -u,
      d = 1 + u,
      _ = [h, h, d, h, d, d, h, h, d, d, h, d],
      v = 6,
      b = 6,
      R = 3,
      p = 2,
      l = 1,
      P = new Float32Array(R * b * v),
      A = new Float32Array(p * b * v),
      T = new Float32Array(l * b * v);
    for (let U = 0; U < v; U++) {
      const I = ((U % 3) * 2) / 3 - 1,
        B = U > 2 ? 0 : -1,
        E = [
          I,
          B,
          0,
          I + 2 / 3,
          B,
          0,
          I + 2 / 3,
          B + 1,
          0,
          I,
          B,
          0,
          I + 2 / 3,
          B + 1,
          0,
          I,
          B + 1,
          0,
        ];
      (P.set(E, R * b * U), A.set(_, p * b * U));
      const g = [U, U, U, U, U, U];
      T.set(g, l * b * U);
    }
    const O = new En();
    (O.setAttribute("position", new Ot(P, R)),
      O.setAttribute("uv", new Ot(A, p)),
      O.setAttribute("faceIndex", new Ot(T, l)),
      n.push(O),
      a > Jt && a--);
  }
  return { lodPlanes: n, sizeLods: t, sigmas: i };
}
function hr(e, n, t) {
  const i = new Rt(e, n, t);
  return (
    (i.texture.mapping = On),
    (i.texture.name = "PMREM.cubeUv"),
    (i.scissorTest = !0),
    i
  );
}
function xn(e, n, t, i, a) {
  (e.viewport.set(n, t, i, a), e.scissor.set(n, t, i, a));
}
function cf(e, n, t) {
  const i = new Float32Array(Wt),
    a = new Ie(0, 1, 0);
  return new mt({
    name: "SphericalGaussianBlur",
    defines: {
      n: Wt,
      CUBEUV_TEXEL_WIDTH: 1 / n,
      CUBEUV_TEXEL_HEIGHT: 1 / t,
      CUBEUV_MAX_MIP: `${e}.0`,
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: i },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: a },
    },
    vertexShader: Ei(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
    blending: Ft,
    depthTest: !1,
    depthWrite: !1,
  });
}
function mr() {
  return new mt({
    name: "EquirectangularToCubeUV",
    uniforms: { envMap: { value: null } },
    vertexShader: Ei(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
    blending: Ft,
    depthTest: !1,
    depthWrite: !1,
  });
}
function _r() {
  return new mt({
    name: "CubemapToCubeUV",
    uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
    vertexShader: Ei(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
    blending: Ft,
    depthTest: !1,
    depthWrite: !1,
  });
}
function Ei() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function ff(e) {
  let n = new WeakMap(),
    t = null;
  function i(s) {
    if (s && s.isTexture) {
      const c = s.mapping,
        u = c === ui || c === di,
        h = c === gn || c === rn;
      if (u || h) {
        let d = n.get(s);
        const _ = d !== void 0 ? d.texture.pmremVersion : 0;
        if (s.isRenderTargetTexture && s.pmremVersion !== _)
          return (
            t === null && (t = new pr(e)),
            (d = u ? t.fromEquirectangular(s, d) : t.fromCubemap(s, d)),
            (d.texture.pmremVersion = s.pmremVersion),
            n.set(s, d),
            d.texture
          );
        if (d !== void 0) return d.texture;
        {
          const v = s.image;
          return (u && v && v.height > 0) || (h && v && a(v))
            ? (t === null && (t = new pr(e)),
              (d = u ? t.fromEquirectangular(s) : t.fromCubemap(s)),
              (d.texture.pmremVersion = s.pmremVersion),
              n.set(s, d),
              s.addEventListener("dispose", r),
              d.texture)
            : null;
        }
      }
    }
    return s;
  }
  function a(s) {
    let c = 0;
    const u = 6;
    for (let h = 0; h < u; h++) s[h] !== void 0 && c++;
    return c === u;
  }
  function r(s) {
    const c = s.target;
    c.removeEventListener("dispose", r);
    const u = n.get(c);
    u !== void 0 && (n.delete(c), u.dispose());
  }
  function o() {
    ((n = new WeakMap()), t !== null && (t.dispose(), (t = null)));
  }
  return { get: i, dispose: o };
}
function uf(e) {
  const n = {};
  function t(i) {
    if (n[i] !== void 0) return n[i];
    let a;
    switch (i) {
      case "WEBGL_depth_texture":
        a =
          e.getExtension("WEBGL_depth_texture") ||
          e.getExtension("MOZ_WEBGL_depth_texture") ||
          e.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        a =
          e.getExtension("EXT_texture_filter_anisotropic") ||
          e.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
          e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        a =
          e.getExtension("WEBGL_compressed_texture_s3tc") ||
          e.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
          e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        a =
          e.getExtension("WEBGL_compressed_texture_pvrtc") ||
          e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        a = e.getExtension(i);
    }
    return ((n[i] = a), a);
  }
  return {
    has: function (i) {
      return t(i) !== null;
    },
    init: function () {
      (t("EXT_color_buffer_float"),
        t("WEBGL_clip_cull_distance"),
        t("OES_texture_float_linear"),
        t("EXT_color_buffer_half_float"),
        t("WEBGL_multisampled_render_to_texture"),
        t("WEBGL_render_shared_exponent"));
    },
    get: function (i) {
      const a = t(i);
      return (
        a === null &&
          bn("THREE.WebGLRenderer: " + i + " extension not supported."),
        a
      );
    },
  };
}
function df(e, n, t, i) {
  const a = {},
    r = new WeakMap();
  function o(d) {
    const _ = d.target;
    _.index !== null && n.remove(_.index);
    for (const b in _.attributes) n.remove(_.attributes[b]);
    (_.removeEventListener("dispose", o), delete a[_.id]);
    const v = r.get(_);
    (v && (n.remove(v), r.delete(_)),
      i.releaseStatesOfGeometry(_),
      _.isInstancedBufferGeometry === !0 && delete _._maxInstanceCount,
      t.memory.geometries--);
  }
  function s(d, _) {
    return (
      a[_.id] === !0 ||
        (_.addEventListener("dispose", o),
        (a[_.id] = !0),
        t.memory.geometries++),
      _
    );
  }
  function c(d) {
    const _ = d.attributes;
    for (const v in _) n.update(_[v], e.ARRAY_BUFFER);
  }
  function u(d) {
    const _ = [],
      v = d.index,
      b = d.attributes.position;
    let R = 0;
    if (v !== null) {
      const P = v.array;
      R = v.version;
      for (let A = 0, T = P.length; A < T; A += 3) {
        const O = P[A + 0],
          U = P[A + 1],
          I = P[A + 2];
        _.push(O, U, U, I, I, O);
      }
    } else if (b !== void 0) {
      const P = b.array;
      R = b.version;
      for (let A = 0, T = P.length / 3 - 1; A < T; A += 3) {
        const O = A + 0,
          U = A + 1,
          I = A + 2;
        _.push(O, U, U, I, I, O);
      }
    } else return;
    const p = new (Io(_) ? Uo : Do)(_, 1);
    p.version = R;
    const l = r.get(d);
    (l && n.remove(l), r.set(d, p));
  }
  function h(d) {
    const _ = r.get(d);
    if (_) {
      const v = d.index;
      v !== null && _.version < v.version && u(d);
    } else u(d);
    return r.get(d);
  }
  return { get: s, update: c, getWireframeAttribute: h };
}
function pf(e, n, t) {
  let i;
  function a(_) {
    i = _;
  }
  let r, o;
  function s(_) {
    ((r = _.type), (o = _.bytesPerElement));
  }
  function c(_, v) {
    (e.drawElements(i, v, r, _ * o), t.update(v, i, 1));
  }
  function u(_, v, b) {
    b !== 0 && (e.drawElementsInstanced(i, v, r, _ * o, b), t.update(v, i, b));
  }
  function h(_, v, b) {
    if (b === 0) return;
    n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, v, 0, r, _, 0, b);
    let p = 0;
    for (let l = 0; l < b; l++) p += v[l];
    t.update(p, i, 1);
  }
  function d(_, v, b, R) {
    if (b === 0) return;
    const p = n.get("WEBGL_multi_draw");
    if (p === null) for (let l = 0; l < _.length; l++) u(_[l] / o, v[l], R[l]);
    else {
      p.multiDrawElementsInstancedWEBGL(i, v, 0, r, _, 0, R, 0, b);
      let l = 0;
      for (let P = 0; P < b; P++) l += v[P] * R[P];
      t.update(l, i, 1);
    }
  }
  ((this.setMode = a),
    (this.setIndex = s),
    (this.render = c),
    (this.renderInstances = u),
    (this.renderMultiDraw = h),
    (this.renderMultiDrawInstances = d));
}
function hf(e) {
  const n = { geometries: 0, textures: 0 },
    t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function i(r, o, s) {
    switch ((t.calls++, o)) {
      case e.TRIANGLES:
        t.triangles += s * (r / 3);
        break;
      case e.LINES:
        t.lines += s * (r / 2);
        break;
      case e.LINE_STRIP:
        t.lines += s * (r - 1);
        break;
      case e.LINE_LOOP:
        t.lines += s * r;
        break;
      case e.POINTS:
        t.points += s * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function a() {
    ((t.calls = 0), (t.triangles = 0), (t.points = 0), (t.lines = 0));
  }
  return {
    memory: n,
    render: t,
    programs: null,
    autoReset: !0,
    reset: a,
    update: i,
  };
}
function mf(e, n, t) {
  const i = new WeakMap(),
    a = new dt();
  function r(o, s, c) {
    const u = o.morphTargetInfluences,
      h =
        s.morphAttributes.position ||
        s.morphAttributes.normal ||
        s.morphAttributes.color,
      d = h !== void 0 ? h.length : 0;
    let _ = i.get(s);
    if (_ === void 0 || _.count !== d) {
      let E = function () {
        (I.dispose(), i.delete(s), s.removeEventListener("dispose", E));
      };
      _ !== void 0 && _.texture.dispose();
      const v = s.morphAttributes.position !== void 0,
        b = s.morphAttributes.normal !== void 0,
        R = s.morphAttributes.color !== void 0,
        p = s.morphAttributes.position || [],
        l = s.morphAttributes.normal || [],
        P = s.morphAttributes.color || [];
      let A = 0;
      (v === !0 && (A = 1), b === !0 && (A = 2), R === !0 && (A = 3));
      let T = s.attributes.position.count * A,
        O = 1;
      T > n.maxTextureSize &&
        ((O = Math.ceil(T / n.maxTextureSize)), (T = n.maxTextureSize));
      const U = new Float32Array(T * O * 4 * d),
        I = new ta(U, T, O, d);
      ((I.type = Kt), (I.needsUpdate = !0));
      const B = A * 4;
      for (let g = 0; g < d; g++) {
        const w = p[g],
          Y = l[g],
          V = P[g],
          K = T * O * 4 * g;
        for (let Q = 0; Q < w.count; Q++) {
          const W = Q * B;
          (v === !0 &&
            (a.fromBufferAttribute(w, Q),
            (U[K + W + 0] = a.x),
            (U[K + W + 1] = a.y),
            (U[K + W + 2] = a.z),
            (U[K + W + 3] = 0)),
            b === !0 &&
              (a.fromBufferAttribute(Y, Q),
              (U[K + W + 4] = a.x),
              (U[K + W + 5] = a.y),
              (U[K + W + 6] = a.z),
              (U[K + W + 7] = 0)),
            R === !0 &&
              (a.fromBufferAttribute(V, Q),
              (U[K + W + 8] = a.x),
              (U[K + W + 9] = a.y),
              (U[K + W + 10] = a.z),
              (U[K + W + 11] = V.itemSize === 4 ? a.w : 1)));
        }
      }
      ((_ = { count: d, texture: I, size: new je(T, O) }),
        i.set(s, _),
        s.addEventListener("dispose", E));
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      c.getUniforms().setValue(e, "morphTexture", o.morphTexture, t);
    else {
      let v = 0;
      for (let R = 0; R < u.length; R++) v += u[R];
      const b = s.morphTargetsRelative ? 1 : 1 - v;
      (c.getUniforms().setValue(e, "morphTargetBaseInfluence", b),
        c.getUniforms().setValue(e, "morphTargetInfluences", u));
    }
    (c.getUniforms().setValue(e, "morphTargetsTexture", _.texture, t),
      c.getUniforms().setValue(e, "morphTargetsTextureSize", _.size));
  }
  return { update: r };
}
function _f(e, n, t, i) {
  let a = new WeakMap();
  function r(c) {
    const u = i.render.frame,
      h = c.geometry,
      d = n.get(c, h);
    if (
      (a.get(d) !== u && (n.update(d), a.set(d, u)),
      c.isInstancedMesh &&
        (c.hasEventListener("dispose", s) === !1 &&
          c.addEventListener("dispose", s),
        a.get(c) !== u &&
          (t.update(c.instanceMatrix, e.ARRAY_BUFFER),
          c.instanceColor !== null && t.update(c.instanceColor, e.ARRAY_BUFFER),
          a.set(c, u))),
      c.isSkinnedMesh)
    ) {
      const _ = c.skeleton;
      a.get(_) !== u && (_.update(), a.set(_, u));
    }
    return d;
  }
  function o() {
    a = new WeakMap();
  }
  function s(c) {
    const u = c.target;
    (u.removeEventListener("dispose", s),
      t.remove(u.instanceMatrix),
      u.instanceColor !== null && t.remove(u.instanceColor));
  }
  return { update: r, dispose: o };
}
const Sa = new Nn(),
  gr = new kr(1, 1),
  Ta = new ta(),
  Ma = new Fo(),
  xa = new Oo(),
  vr = [],
  Er = [],
  Sr = new Float32Array(16),
  Tr = new Float32Array(9),
  Mr = new Float32Array(4);
function an(e, n, t) {
  const i = e[0];
  if (i <= 0 || i > 0) return e;
  const a = n * t;
  let r = vr[a];
  if ((r === void 0 && ((r = new Float32Array(a)), (vr[a] = r)), n !== 0)) {
    i.toArray(r, 0);
    for (let o = 1, s = 0; o !== n; ++o) ((s += t), e[o].toArray(r, s));
  }
  return r;
}
function ot(e, n) {
  if (e.length !== n.length) return !1;
  for (let t = 0, i = e.length; t < i; t++) if (e[t] !== n[t]) return !1;
  return !0;
}
function st(e, n) {
  for (let t = 0, i = n.length; t < i; t++) e[t] = n[t];
}
function Fn(e, n) {
  let t = Er[n];
  t === void 0 && ((t = new Int32Array(n)), (Er[n] = t));
  for (let i = 0; i !== n; ++i) t[i] = e.allocateTextureUnit();
  return t;
}
function gf(e, n) {
  const t = this.cache;
  t[0] !== n && (e.uniform1f(this.addr, n), (t[0] = n));
}
function vf(e, n) {
  const t = this.cache;
  if (n.x !== void 0)
    (t[0] !== n.x || t[1] !== n.y) &&
      (e.uniform2f(this.addr, n.x, n.y), (t[0] = n.x), (t[1] = n.y));
  else {
    if (ot(t, n)) return;
    (e.uniform2fv(this.addr, n), st(t, n));
  }
}
function Ef(e, n) {
  const t = this.cache;
  if (n.x !== void 0)
    (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z) &&
      (e.uniform3f(this.addr, n.x, n.y, n.z),
      (t[0] = n.x),
      (t[1] = n.y),
      (t[2] = n.z));
  else if (n.r !== void 0)
    (t[0] !== n.r || t[1] !== n.g || t[2] !== n.b) &&
      (e.uniform3f(this.addr, n.r, n.g, n.b),
      (t[0] = n.r),
      (t[1] = n.g),
      (t[2] = n.b));
  else {
    if (ot(t, n)) return;
    (e.uniform3fv(this.addr, n), st(t, n));
  }
}
function Sf(e, n) {
  const t = this.cache;
  if (n.x !== void 0)
    (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z || t[3] !== n.w) &&
      (e.uniform4f(this.addr, n.x, n.y, n.z, n.w),
      (t[0] = n.x),
      (t[1] = n.y),
      (t[2] = n.z),
      (t[3] = n.w));
  else {
    if (ot(t, n)) return;
    (e.uniform4fv(this.addr, n), st(t, n));
  }
}
function Tf(e, n) {
  const t = this.cache,
    i = n.elements;
  if (i === void 0) {
    if (ot(t, n)) return;
    (e.uniformMatrix2fv(this.addr, !1, n), st(t, n));
  } else {
    if (ot(t, i)) return;
    (Mr.set(i), e.uniformMatrix2fv(this.addr, !1, Mr), st(t, i));
  }
}
function Mf(e, n) {
  const t = this.cache,
    i = n.elements;
  if (i === void 0) {
    if (ot(t, n)) return;
    (e.uniformMatrix3fv(this.addr, !1, n), st(t, n));
  } else {
    if (ot(t, i)) return;
    (Tr.set(i), e.uniformMatrix3fv(this.addr, !1, Tr), st(t, i));
  }
}
function xf(e, n) {
  const t = this.cache,
    i = n.elements;
  if (i === void 0) {
    if (ot(t, n)) return;
    (e.uniformMatrix4fv(this.addr, !1, n), st(t, n));
  } else {
    if (ot(t, i)) return;
    (Sr.set(i), e.uniformMatrix4fv(this.addr, !1, Sr), st(t, i));
  }
}
function Af(e, n) {
  const t = this.cache;
  t[0] !== n && (e.uniform1i(this.addr, n), (t[0] = n));
}
function Rf(e, n) {
  const t = this.cache;
  if (n.x !== void 0)
    (t[0] !== n.x || t[1] !== n.y) &&
      (e.uniform2i(this.addr, n.x, n.y), (t[0] = n.x), (t[1] = n.y));
  else {
    if (ot(t, n)) return;
    (e.uniform2iv(this.addr, n), st(t, n));
  }
}
function bf(e, n) {
  const t = this.cache;
  if (n.x !== void 0)
    (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z) &&
      (e.uniform3i(this.addr, n.x, n.y, n.z),
      (t[0] = n.x),
      (t[1] = n.y),
      (t[2] = n.z));
  else {
    if (ot(t, n)) return;
    (e.uniform3iv(this.addr, n), st(t, n));
  }
}
function Cf(e, n) {
  const t = this.cache;
  if (n.x !== void 0)
    (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z || t[3] !== n.w) &&
      (e.uniform4i(this.addr, n.x, n.y, n.z, n.w),
      (t[0] = n.x),
      (t[1] = n.y),
      (t[2] = n.z),
      (t[3] = n.w));
  else {
    if (ot(t, n)) return;
    (e.uniform4iv(this.addr, n), st(t, n));
  }
}
function Pf(e, n) {
  const t = this.cache;
  t[0] !== n && (e.uniform1ui(this.addr, n), (t[0] = n));
}
function Lf(e, n) {
  const t = this.cache;
  if (n.x !== void 0)
    (t[0] !== n.x || t[1] !== n.y) &&
      (e.uniform2ui(this.addr, n.x, n.y), (t[0] = n.x), (t[1] = n.y));
  else {
    if (ot(t, n)) return;
    (e.uniform2uiv(this.addr, n), st(t, n));
  }
}
function wf(e, n) {
  const t = this.cache;
  if (n.x !== void 0)
    (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z) &&
      (e.uniform3ui(this.addr, n.x, n.y, n.z),
      (t[0] = n.x),
      (t[1] = n.y),
      (t[2] = n.z));
  else {
    if (ot(t, n)) return;
    (e.uniform3uiv(this.addr, n), st(t, n));
  }
}
function Uf(e, n) {
  const t = this.cache;
  if (n.x !== void 0)
    (t[0] !== n.x || t[1] !== n.y || t[2] !== n.z || t[3] !== n.w) &&
      (e.uniform4ui(this.addr, n.x, n.y, n.z, n.w),
      (t[0] = n.x),
      (t[1] = n.y),
      (t[2] = n.z),
      (t[3] = n.w));
  else {
    if (ot(t, n)) return;
    (e.uniform4uiv(this.addr, n), st(t, n));
  }
}
function Df(e, n, t) {
  const i = this.cache,
    a = t.allocateTextureUnit();
  i[0] !== a && (e.uniform1i(this.addr, a), (i[0] = a));
  let r;
  (this.type === e.SAMPLER_2D_SHADOW
    ? ((gr.compareFunction = Kr), (r = gr))
    : (r = Sa),
    t.setTexture2D(n || r, a));
}
function If(e, n, t) {
  const i = this.cache,
    a = t.allocateTextureUnit();
  (i[0] !== a && (e.uniform1i(this.addr, a), (i[0] = a)),
    t.setTexture3D(n || Ma, a));
}
function yf(e, n, t) {
  const i = this.cache,
    a = t.allocateTextureUnit();
  (i[0] !== a && (e.uniform1i(this.addr, a), (i[0] = a)),
    t.setTextureCube(n || xa, a));
}
function Nf(e, n, t) {
  const i = this.cache,
    a = t.allocateTextureUnit();
  (i[0] !== a && (e.uniform1i(this.addr, a), (i[0] = a)),
    t.setTexture2DArray(n || Ta, a));
}
function Of(e) {
  switch (e) {
    case 5126:
      return gf;
    case 35664:
      return vf;
    case 35665:
      return Ef;
    case 35666:
      return Sf;
    case 35674:
      return Tf;
    case 35675:
      return Mf;
    case 35676:
      return xf;
    case 5124:
    case 35670:
      return Af;
    case 35667:
    case 35671:
      return Rf;
    case 35668:
    case 35672:
      return bf;
    case 35669:
    case 35673:
      return Cf;
    case 5125:
      return Pf;
    case 36294:
      return Lf;
    case 36295:
      return wf;
    case 36296:
      return Uf;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Df;
    case 35679:
    case 36299:
    case 36307:
      return If;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return yf;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Nf;
  }
}
function Ff(e, n) {
  e.uniform1fv(this.addr, n);
}
function Bf(e, n) {
  const t = an(n, this.size, 2);
  e.uniform2fv(this.addr, t);
}
function Gf(e, n) {
  const t = an(n, this.size, 3);
  e.uniform3fv(this.addr, t);
}
function Hf(e, n) {
  const t = an(n, this.size, 4);
  e.uniform4fv(this.addr, t);
}
function Vf(e, n) {
  const t = an(n, this.size, 4);
  e.uniformMatrix2fv(this.addr, !1, t);
}
function kf(e, n) {
  const t = an(n, this.size, 9);
  e.uniformMatrix3fv(this.addr, !1, t);
}
function zf(e, n) {
  const t = an(n, this.size, 16);
  e.uniformMatrix4fv(this.addr, !1, t);
}
function Wf(e, n) {
  e.uniform1iv(this.addr, n);
}
function Xf(e, n) {
  e.uniform2iv(this.addr, n);
}
function Kf(e, n) {
  e.uniform3iv(this.addr, n);
}
function Yf(e, n) {
  e.uniform4iv(this.addr, n);
}
function qf(e, n) {
  e.uniform1uiv(this.addr, n);
}
function jf(e, n) {
  e.uniform2uiv(this.addr, n);
}
function $f(e, n) {
  e.uniform3uiv(this.addr, n);
}
function Zf(e, n) {
  e.uniform4uiv(this.addr, n);
}
function Qf(e, n, t) {
  const i = this.cache,
    a = n.length,
    r = Fn(t, a);
  ot(i, r) || (e.uniform1iv(this.addr, r), st(i, r));
  for (let o = 0; o !== a; ++o) t.setTexture2D(n[o] || Sa, r[o]);
}
function Jf(e, n, t) {
  const i = this.cache,
    a = n.length,
    r = Fn(t, a);
  ot(i, r) || (e.uniform1iv(this.addr, r), st(i, r));
  for (let o = 0; o !== a; ++o) t.setTexture3D(n[o] || Ma, r[o]);
}
function eu(e, n, t) {
  const i = this.cache,
    a = n.length,
    r = Fn(t, a);
  ot(i, r) || (e.uniform1iv(this.addr, r), st(i, r));
  for (let o = 0; o !== a; ++o) t.setTextureCube(n[o] || xa, r[o]);
}
function tu(e, n, t) {
  const i = this.cache,
    a = n.length,
    r = Fn(t, a);
  ot(i, r) || (e.uniform1iv(this.addr, r), st(i, r));
  for (let o = 0; o !== a; ++o) t.setTexture2DArray(n[o] || Ta, r[o]);
}
function nu(e) {
  switch (e) {
    case 5126:
      return Ff;
    case 35664:
      return Bf;
    case 35665:
      return Gf;
    case 35666:
      return Hf;
    case 35674:
      return Vf;
    case 35675:
      return kf;
    case 35676:
      return zf;
    case 5124:
    case 35670:
      return Wf;
    case 35667:
    case 35671:
      return Xf;
    case 35668:
    case 35672:
      return Kf;
    case 35669:
    case 35673:
      return Yf;
    case 5125:
      return qf;
    case 36294:
      return jf;
    case 36295:
      return $f;
    case 36296:
      return Zf;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Qf;
    case 35679:
    case 36299:
    case 36307:
      return Jf;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return eu;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return tu;
  }
}
class iu {
  constructor(n, t, i) {
    ((this.id = n),
      (this.addr = i),
      (this.cache = []),
      (this.type = t.type),
      (this.setValue = Of(t.type)));
  }
}
class ru {
  constructor(n, t, i) {
    ((this.id = n),
      (this.addr = i),
      (this.cache = []),
      (this.type = t.type),
      (this.size = t.size),
      (this.setValue = nu(t.type)));
  }
}
class au {
  constructor(n) {
    ((this.id = n), (this.seq = []), (this.map = {}));
  }
  setValue(n, t, i) {
    const a = this.seq;
    for (let r = 0, o = a.length; r !== o; ++r) {
      const s = a[r];
      s.setValue(n, t[s.id], i);
    }
  }
}
const Jn = /(\w+)(\])?(\[|\.)?/g;
function xr(e, n) {
  (e.seq.push(n), (e.map[n.id] = n));
}
function ou(e, n, t) {
  const i = e.name,
    a = i.length;
  for (Jn.lastIndex = 0; ; ) {
    const r = Jn.exec(i),
      o = Jn.lastIndex;
    let s = r[1];
    const c = r[2] === "]",
      u = r[3];
    if ((c && (s = s | 0), u === void 0 || (u === "[" && o + 2 === a))) {
      xr(t, u === void 0 ? new iu(s, e, n) : new ru(s, e, n));
      break;
    } else {
      let d = t.map[s];
      (d === void 0 && ((d = new au(s)), xr(t, d)), (t = d));
    }
  }
}
class Ln {
  constructor(n, t) {
    ((this.seq = []), (this.map = {}));
    const i = n.getProgramParameter(t, n.ACTIVE_UNIFORMS);
    for (let a = 0; a < i; ++a) {
      const r = n.getActiveUniform(t, a),
        o = n.getUniformLocation(t, r.name);
      ou(r, o, this);
    }
  }
  setValue(n, t, i, a) {
    const r = this.map[t];
    r !== void 0 && r.setValue(n, i, a);
  }
  setOptional(n, t, i) {
    const a = t[i];
    a !== void 0 && this.setValue(n, i, a);
  }
  static upload(n, t, i, a) {
    for (let r = 0, o = t.length; r !== o; ++r) {
      const s = t[r],
        c = i[s.id];
      c.needsUpdate !== !1 && s.setValue(n, c.value, a);
    }
  }
  static seqWithValue(n, t) {
    const i = [];
    for (let a = 0, r = n.length; a !== r; ++a) {
      const o = n[a];
      o.id in t && i.push(o);
    }
    return i;
  }
}
function Ar(e, n, t) {
  const i = e.createShader(n);
  return (e.shaderSource(i, t), e.compileShader(i), i);
}
const su = 37297;
let lu = 0;
function cu(e, n) {
  const t = e.split(`
`),
    i = [],
    a = Math.max(n - 6, 0),
    r = Math.min(n + 6, t.length);
  for (let o = a; o < r; o++) {
    const s = o + 1;
    i.push(`${s === n ? ">" : " "} ${s}: ${t[o]}`);
  }
  return i.join(`
`);
}
const Rr = new Ge();
function fu(e) {
  nt._getMatrix(Rr, nt.workingColorSpace, e);
  const n = `mat3( ${Rr.elements.map((t) => t.toFixed(4))} )`;
  switch (nt.getTransfer(e)) {
    case aa:
      return [n, "LinearTransferOETF"];
    case qe:
      return [n, "sRGBTransferOETF"];
    default:
      return (
        console.warn("THREE.WebGLProgram: Unsupported color space: ", e),
        [n, "LinearTransferOETF"]
      );
  }
}
function br(e, n, t) {
  const i = e.getShaderParameter(n, e.COMPILE_STATUS),
    a = e.getShaderInfoLog(n).trim();
  if (i && a === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(a);
  if (r) {
    const o = parseInt(r[1]);
    return (
      t.toUpperCase() +
      `

` +
      a +
      `

` +
      cu(e.getShaderSource(n), o)
    );
  } else return a;
}
function uu(e, n) {
  const t = fu(n);
  return [
    `vec4 ${e}( vec4 value ) {`,
    `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,
    "}",
  ].join(`
`);
}
function du(e, n) {
  let t;
  switch (n) {
    case da:
      t = "Linear";
      break;
    case ua:
      t = "Reinhard";
      break;
    case fa:
      t = "Cineon";
      break;
    case ca:
      t = "ACESFilmic";
      break;
    case la:
      t = "AgX";
      break;
    case sa:
      t = "Neutral";
      break;
    case oa:
      t = "Custom";
      break;
    default:
      (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", n),
        (t = "Linear"));
  }
  return (
    "vec3 " + e + "( vec3 color ) { return " + t + "ToneMapping( color ); }"
  );
}
const An = new Ie();
function pu() {
  nt.getLuminanceCoefficients(An);
  const e = An.x.toFixed(4),
    n = An.y.toFixed(4),
    t = An.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}
function hu(e) {
  return [
    e.extensionClipCullDistance
      ? "#extension GL_ANGLE_clip_cull_distance : require"
      : "",
    e.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(un).join(`
`);
}
function mu(e) {
  const n = [];
  for (const t in e) {
    const i = e[t];
    i !== !1 && n.push("#define " + t + " " + i);
  }
  return n.join(`
`);
}
function _u(e, n) {
  const t = {},
    i = e.getProgramParameter(n, e.ACTIVE_ATTRIBUTES);
  for (let a = 0; a < i; a++) {
    const r = e.getActiveAttrib(n, a),
      o = r.name;
    let s = 1;
    (r.type === e.FLOAT_MAT2 && (s = 2),
      r.type === e.FLOAT_MAT3 && (s = 3),
      r.type === e.FLOAT_MAT4 && (s = 4),
      (t[o] = {
        type: r.type,
        location: e.getAttribLocation(n, o),
        locationSize: s,
      }));
  }
  return t;
}
function un(e) {
  return e !== "";
}
function Cr(e, n) {
  const t =
    n.numSpotLightShadows + n.numSpotLightMaps - n.numSpotLightShadowsWithMaps;
  return e
    .replace(/NUM_DIR_LIGHTS/g, n.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, n.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, n.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, t)
    .replace(/NUM_RECT_AREA_LIGHTS/g, n.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, n.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, n.numHemiLights)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, n.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, n.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, n.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, n.numPointLightShadows);
}
function Pr(e, n) {
  return e
    .replace(/NUM_CLIPPING_PLANES/g, n.numClippingPlanes)
    .replace(
      /UNION_CLIPPING_PLANES/g,
      n.numClippingPlanes - n.numClipIntersection,
    );
}
const gu = /^[ \t]*#include +<([\w\d./]+)>/gm;
function hi(e) {
  return e.replace(gu, Eu);
}
const vu = new Map();
function Eu(e, n) {
  let t = Ue[n];
  if (t === void 0) {
    const i = vu.get(n);
    if (i !== void 0)
      ((t = Ue[i]),
        console.warn(
          'THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',
          n,
          i,
        ));
    else throw new Error("Can not resolve #include <" + n + ">");
  }
  return hi(t);
}
const Su =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Lr(e) {
  return e.replace(Su, Tu);
}
function Tu(e, n, t, i) {
  let a = "";
  for (let r = parseInt(n); r < parseInt(t); r++)
    a += i
      .replace(/\[\s*i\s*\]/g, "[ " + r + " ]")
      .replace(/UNROLLED_LOOP_INDEX/g, r);
  return a;
}
function wr(e) {
  let n = `precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;
  return (
    e.precision === "highp"
      ? (n += `
#define HIGH_PRECISION`)
      : e.precision === "mediump"
        ? (n += `
#define MEDIUM_PRECISION`)
        : e.precision === "lowp" &&
          (n += `
#define LOW_PRECISION`),
    n
  );
}
function Mu(e) {
  let n = "SHADOWMAP_TYPE_BASIC";
  return (
    e.shadowMapType === Yr
      ? (n = "SHADOWMAP_TYPE_PCF")
      : e.shadowMapType === No
        ? (n = "SHADOWMAP_TYPE_PCF_SOFT")
        : e.shadowMapType === Lt && (n = "SHADOWMAP_TYPE_VSM"),
    n
  );
}
function xu(e) {
  let n = "ENVMAP_TYPE_CUBE";
  if (e.envMap)
    switch (e.envMapMode) {
      case gn:
      case rn:
        n = "ENVMAP_TYPE_CUBE";
        break;
      case On:
        n = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return n;
}
function Au(e) {
  let n = "ENVMAP_MODE_REFLECTION";
  if (e.envMap)
    switch (e.envMapMode) {
      case rn:
        n = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return n;
}
function Ru(e) {
  let n = "ENVMAP_BLENDING_NONE";
  if (e.envMap)
    switch (e.combine) {
      case Vo:
        n = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case Ho:
        n = "ENVMAP_BLENDING_MIX";
        break;
      case Go:
        n = "ENVMAP_BLENDING_ADD";
        break;
    }
  return n;
}
function bu(e) {
  const n = e.envMapCubeUVHeight;
  if (n === null) return null;
  const t = Math.log2(n) - 2,
    i = 1 / n;
  return {
    texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)),
    texelHeight: i,
    maxMip: t,
  };
}
function Cu(e, n, t, i) {
  const a = e.getContext(),
    r = t.defines;
  let o = t.vertexShader,
    s = t.fragmentShader;
  const c = Mu(t),
    u = xu(t),
    h = Au(t),
    d = Ru(t),
    _ = bu(t),
    v = hu(t),
    b = mu(r),
    R = a.createProgram();
  let p,
    l,
    P = t.glslVersion
      ? "#version " +
        t.glslVersion +
        `
`
      : "";
  (t.isRawShaderMaterial
    ? ((p = [
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        b,
      ].filter(un).join(`
`)),
      p.length > 0 &&
        (p += `
`),
      (l = [
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        b,
      ].filter(un).join(`
`)),
      l.length > 0 &&
        (l += `
`))
    : ((p = [
        wr(t),
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        b,
        t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        t.batching ? "#define USE_BATCHING" : "",
        t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        t.instancing ? "#define USE_INSTANCING" : "",
        t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        t.useFog && t.fog ? "#define USE_FOG" : "",
        t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
        t.map ? "#define USE_MAP" : "",
        t.envMap ? "#define USE_ENVMAP" : "",
        t.envMap ? "#define " + h : "",
        t.lightMap ? "#define USE_LIGHTMAP" : "",
        t.aoMap ? "#define USE_AOMAP" : "",
        t.bumpMap ? "#define USE_BUMPMAP" : "",
        t.normalMap ? "#define USE_NORMALMAP" : "",
        t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        t.anisotropy ? "#define USE_ANISOTROPY" : "",
        t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        t.specularMap ? "#define USE_SPECULARMAP" : "",
        t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        t.metalnessMap ? "#define USE_METALNESSMAP" : "",
        t.alphaMap ? "#define USE_ALPHAMAP" : "",
        t.alphaHash ? "#define USE_ALPHAHASH" : "",
        t.transmission ? "#define USE_TRANSMISSION" : "",
        t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        t.mapUv ? "#define MAP_UV " + t.mapUv : "",
        t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
        t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
        t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
        t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
        t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
        t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
        t.displacementMapUv
          ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv
          : "",
        t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
        t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
        t.anisotropyMapUv
          ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv
          : "",
        t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
        t.clearcoatNormalMapUv
          ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv
          : "",
        t.clearcoatRoughnessMapUv
          ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv
          : "",
        t.iridescenceMapUv
          ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv
          : "",
        t.iridescenceThicknessMapUv
          ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv
          : "",
        t.sheenColorMapUv
          ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv
          : "",
        t.sheenRoughnessMapUv
          ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv
          : "",
        t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
        t.specularColorMapUv
          ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv
          : "",
        t.specularIntensityMapUv
          ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv
          : "",
        t.transmissionMapUv
          ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv
          : "",
        t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
        t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
        t.vertexColors ? "#define USE_COLOR" : "",
        t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        t.vertexUv1s ? "#define USE_UV1" : "",
        t.vertexUv2s ? "#define USE_UV2" : "",
        t.vertexUv3s ? "#define USE_UV3" : "",
        t.pointsUvs ? "#define USE_POINTS_UV" : "",
        t.flatShading ? "#define FLAT_SHADED" : "",
        t.skinning ? "#define USE_SKINNING" : "",
        t.morphTargets ? "#define USE_MORPHTARGETS" : "",
        t.morphNormals && t.flatShading === !1
          ? "#define USE_MORPHNORMALS"
          : "",
        t.morphColors ? "#define USE_MORPHCOLORS" : "",
        t.morphTargetsCount > 0
          ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride
          : "",
        t.morphTargetsCount > 0
          ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount
          : "",
        t.doubleSided ? "#define DOUBLE_SIDED" : "",
        t.flipSided ? "#define FLIP_SIDED" : "",
        t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        t.shadowMapEnabled ? "#define " + c : "",
        t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(un).join(`
`)),
      (l = [
        wr(t),
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        b,
        t.useFog && t.fog ? "#define USE_FOG" : "",
        t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
        t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        t.map ? "#define USE_MAP" : "",
        t.matcap ? "#define USE_MATCAP" : "",
        t.envMap ? "#define USE_ENVMAP" : "",
        t.envMap ? "#define " + u : "",
        t.envMap ? "#define " + h : "",
        t.envMap ? "#define " + d : "",
        _ ? "#define CUBEUV_TEXEL_WIDTH " + _.texelWidth : "",
        _ ? "#define CUBEUV_TEXEL_HEIGHT " + _.texelHeight : "",
        _ ? "#define CUBEUV_MAX_MIP " + _.maxMip + ".0" : "",
        t.lightMap ? "#define USE_LIGHTMAP" : "",
        t.aoMap ? "#define USE_AOMAP" : "",
        t.bumpMap ? "#define USE_BUMPMAP" : "",
        t.normalMap ? "#define USE_NORMALMAP" : "",
        t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        t.anisotropy ? "#define USE_ANISOTROPY" : "",
        t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        t.clearcoat ? "#define USE_CLEARCOAT" : "",
        t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        t.dispersion ? "#define USE_DISPERSION" : "",
        t.iridescence ? "#define USE_IRIDESCENCE" : "",
        t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        t.specularMap ? "#define USE_SPECULARMAP" : "",
        t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        t.metalnessMap ? "#define USE_METALNESSMAP" : "",
        t.alphaMap ? "#define USE_ALPHAMAP" : "",
        t.alphaTest ? "#define USE_ALPHATEST" : "",
        t.alphaHash ? "#define USE_ALPHAHASH" : "",
        t.sheen ? "#define USE_SHEEN" : "",
        t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        t.transmission ? "#define USE_TRANSMISSION" : "",
        t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
        t.vertexColors || t.instancingColor || t.batchingColor
          ? "#define USE_COLOR"
          : "",
        t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        t.vertexUv1s ? "#define USE_UV1" : "",
        t.vertexUv2s ? "#define USE_UV2" : "",
        t.vertexUv3s ? "#define USE_UV3" : "",
        t.pointsUvs ? "#define USE_POINTS_UV" : "",
        t.gradientMap ? "#define USE_GRADIENTMAP" : "",
        t.flatShading ? "#define FLAT_SHADED" : "",
        t.doubleSided ? "#define DOUBLE_SIDED" : "",
        t.flipSided ? "#define FLIP_SIDED" : "",
        t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        t.shadowMapEnabled ? "#define " + c : "",
        t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        t.decodeVideoTextureEmissive
          ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE"
          : "",
        t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        t.toneMapping !== yt ? "#define TONE_MAPPING" : "",
        t.toneMapping !== yt ? Ue.tonemapping_pars_fragment : "",
        t.toneMapping !== yt ? du("toneMapping", t.toneMapping) : "",
        t.dithering ? "#define DITHERING" : "",
        t.opaque ? "#define OPAQUE" : "",
        Ue.colorspace_pars_fragment,
        uu("linearToOutputTexel", t.outputColorSpace),
        pu(),
        t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
        `
`,
      ].filter(un).join(`
`))),
    (o = hi(o)),
    (o = Cr(o, t)),
    (o = Pr(o, t)),
    (s = hi(s)),
    (s = Cr(s, t)),
    (s = Pr(s, t)),
    (o = Lr(o)),
    (s = Lr(s)),
    t.isRawShaderMaterial !== !0 &&
      ((P = `#version 300 es
`),
      (p =
        [
          v,
          "#define attribute in",
          "#define varying out",
          "#define texture2D texture",
        ].join(`
`) +
        `
` +
        p),
      (l =
        [
          "#define varying in",
          t.glslVersion === ar
            ? ""
            : "layout(location = 0) out highp vec4 pc_fragColor;",
          t.glslVersion === ar ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        l)));
  const A = P + p + o,
    T = P + l + s,
    O = Ar(a, a.VERTEX_SHADER, A),
    U = Ar(a, a.FRAGMENT_SHADER, T);
  (a.attachShader(R, O),
    a.attachShader(R, U),
    t.index0AttributeName !== void 0
      ? a.bindAttribLocation(R, 0, t.index0AttributeName)
      : t.morphTargets === !0 && a.bindAttribLocation(R, 0, "position"),
    a.linkProgram(R));
  function I(w) {
    if (e.debug.checkShaderErrors) {
      const Y = a.getProgramInfoLog(R).trim(),
        V = a.getShaderInfoLog(O).trim(),
        K = a.getShaderInfoLog(U).trim();
      let Q = !0,
        W = !0;
      if (a.getProgramParameter(R, a.LINK_STATUS) === !1)
        if (((Q = !1), typeof e.debug.onShaderError == "function"))
          e.debug.onShaderError(a, R, O, U);
        else {
          const ee = br(a, O, "vertex"),
            G = br(a, U, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " +
              a.getError() +
              " - VALIDATE_STATUS " +
              a.getProgramParameter(R, a.VALIDATE_STATUS) +
              `

Material Name: ` +
              w.name +
              `
Material Type: ` +
              w.type +
              `

Program Info Log: ` +
              Y +
              `
` +
              ee +
              `
` +
              G,
          );
        }
      else
        Y !== ""
          ? console.warn("THREE.WebGLProgram: Program Info Log:", Y)
          : (V === "" || K === "") && (W = !1);
      W &&
        (w.diagnostics = {
          runnable: Q,
          programLog: Y,
          vertexShader: { log: V, prefix: p },
          fragmentShader: { log: K, prefix: l },
        });
    }
    (a.deleteShader(O), a.deleteShader(U), (B = new Ln(a, R)), (E = _u(a, R)));
  }
  let B;
  this.getUniforms = function () {
    return (B === void 0 && I(this), B);
  };
  let E;
  this.getAttributes = function () {
    return (E === void 0 && I(this), E);
  };
  let g = t.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (g === !1 && (g = a.getProgramParameter(R, su)), g);
    }),
    (this.destroy = function () {
      (i.releaseStatesOfProgram(this),
        a.deleteProgram(R),
        (this.program = void 0));
    }),
    (this.type = t.shaderType),
    (this.name = t.shaderName),
    (this.id = lu++),
    (this.cacheKey = n),
    (this.usedTimes = 1),
    (this.program = R),
    (this.vertexShader = O),
    (this.fragmentShader = U),
    this
  );
}
let Pu = 0;
class Lu {
  constructor() {
    ((this.shaderCache = new Map()), (this.materialCache = new Map()));
  }
  update(n) {
    const t = n.vertexShader,
      i = n.fragmentShader,
      a = this._getShaderStage(t),
      r = this._getShaderStage(i),
      o = this._getShaderCacheForMaterial(n);
    return (
      o.has(a) === !1 && (o.add(a), a.usedTimes++),
      o.has(r) === !1 && (o.add(r), r.usedTimes++),
      this
    );
  }
  remove(n) {
    const t = this.materialCache.get(n);
    for (const i of t)
      (i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code));
    return (this.materialCache.delete(n), this);
  }
  getVertexShaderID(n) {
    return this._getShaderStage(n.vertexShader).id;
  }
  getFragmentShaderID(n) {
    return this._getShaderStage(n.fragmentShader).id;
  }
  dispose() {
    (this.shaderCache.clear(), this.materialCache.clear());
  }
  _getShaderCacheForMaterial(n) {
    const t = this.materialCache;
    let i = t.get(n);
    return (i === void 0 && ((i = new Set()), t.set(n, i)), i);
  }
  _getShaderStage(n) {
    const t = this.shaderCache;
    let i = t.get(n);
    return (i === void 0 && ((i = new wu(n)), t.set(n, i)), i);
  }
}
class wu {
  constructor(n) {
    ((this.id = Pu++), (this.code = n), (this.usedTimes = 0));
  }
}
function Uu(e, n, t, i, a, r, o) {
  const s = new yo(),
    c = new Lu(),
    u = new Set(),
    h = [],
    d = a.logarithmicDepthBuffer,
    _ = a.vertexTextures;
  let v = a.precision;
  const b = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite",
  };
  function R(E) {
    return (u.add(E), E === 0 ? "uv" : `uv${E}`);
  }
  function p(E, g, w, Y, V) {
    const K = Y.fog,
      Q = V.geometry,
      W = E.isMeshStandardMaterial ? Y.environment : null,
      ee = (E.isMeshStandardMaterial ? t : n).get(E.envMap || W),
      G = ee && ee.mapping === On ? ee.image.height : null,
      ve = b[E.type];
    E.precision !== null &&
      ((v = a.getMaxPrecision(E.precision)),
      v !== E.precision &&
        console.warn(
          "THREE.WebGLProgram.getParameters:",
          E.precision,
          "not supported, using",
          v,
          "instead.",
        ));
    const Ae =
        Q.morphAttributes.position ||
        Q.morphAttributes.normal ||
        Q.morphAttributes.color,
      De = Ae !== void 0 ? Ae.length : 0;
    let ze = 0;
    (Q.morphAttributes.position !== void 0 && (ze = 1),
      Q.morphAttributes.normal !== void 0 && (ze = 2),
      Q.morphAttributes.color !== void 0 && (ze = 3));
    let it, k, J, _e;
    if (ve) {
      const We = Mt[ve];
      ((it = We.vertexShader), (k = We.fragmentShader));
    } else
      ((it = E.vertexShader),
        (k = E.fragmentShader),
        c.update(E),
        (J = c.getVertexShaderID(E)),
        (_e = c.getFragmentShaderID(E)));
    const oe = e.getRenderTarget(),
      ge = e.state.buffers.depth.getReversed(),
      He = V.isInstancedMesh === !0,
      Re = V.isBatchedMesh === !0,
      Je = !!E.map,
      et = !!E.matcap,
      Ve = !!ee,
      M = !!E.aoMap,
      lt = !!E.lightMap,
      ke = !!E.bumpMap,
      Ye = !!E.normalMap,
      pe = !!E.displacementMap,
      Fe = !!E.emissiveMap,
      Se = !!E.metalnessMap,
      we = !!E.roughnessMap,
      at = E.anisotropy > 0,
      S = E.clearcoat > 0,
      f = E.dispersion > 0,
      D = E.iridescence > 0,
      H = E.sheen > 0,
      X = E.transmission > 0,
      F = at && !!E.anisotropyMap,
      he = S && !!E.clearcoatMap,
      ie = S && !!E.clearcoatNormalMap,
      de = S && !!E.clearcoatRoughnessMap,
      me = D && !!E.iridescenceMap,
      q = D && !!E.iridescenceThicknessMap,
      se = H && !!E.sheenColorMap,
      xe = H && !!E.sheenRoughnessMap,
      Me = !!E.specularMap,
      te = !!E.specularColorMap,
      Pe = !!E.specularIntensityMap,
      x = X && !!E.transmissionMap,
      re = X && !!E.thicknessMap,
      j = !!E.gradientMap,
      ce = !!E.alphaMap,
      $ = E.alphaTest > 0,
      z = !!E.alphaHash,
      fe = !!E.extensions;
    let Le = yt;
    E.toneMapped &&
      (oe === null || oe.isXRRenderTarget === !0) &&
      (Le = e.toneMapping);
    const $e = {
      shaderID: ve,
      shaderType: E.type,
      shaderName: E.name,
      vertexShader: it,
      fragmentShader: k,
      defines: E.defines,
      customVertexShaderID: J,
      customFragmentShaderID: _e,
      isRawShaderMaterial: E.isRawShaderMaterial === !0,
      glslVersion: E.glslVersion,
      precision: v,
      batching: Re,
      batchingColor: Re && V._colorsTexture !== null,
      instancing: He,
      instancingColor: He && V.instanceColor !== null,
      instancingMorph: He && V.morphTexture !== null,
      supportsVertexTextures: _,
      outputColorSpace:
        oe === null
          ? e.outputColorSpace
          : oe.isXRRenderTarget === !0
            ? oe.texture.colorSpace
            : _t,
      alphaToCoverage: !!E.alphaToCoverage,
      map: Je,
      matcap: et,
      envMap: Ve,
      envMapMode: Ve && ee.mapping,
      envMapCubeUVHeight: G,
      aoMap: M,
      lightMap: lt,
      bumpMap: ke,
      normalMap: Ye,
      displacementMap: _ && pe,
      emissiveMap: Fe,
      normalMapObjectSpace: Ye && E.normalMapType === wo,
      normalMapTangentSpace: Ye && E.normalMapType === Lo,
      metalnessMap: Se,
      roughnessMap: we,
      anisotropy: at,
      anisotropyMap: F,
      clearcoat: S,
      clearcoatMap: he,
      clearcoatNormalMap: ie,
      clearcoatRoughnessMap: de,
      dispersion: f,
      iridescence: D,
      iridescenceMap: me,
      iridescenceThicknessMap: q,
      sheen: H,
      sheenColorMap: se,
      sheenRoughnessMap: xe,
      specularMap: Me,
      specularColorMap: te,
      specularIntensityMap: Pe,
      transmission: X,
      transmissionMap: x,
      thicknessMap: re,
      gradientMap: j,
      opaque:
        E.transparent === !1 && E.blending === Pn && E.alphaToCoverage === !1,
      alphaMap: ce,
      alphaTest: $,
      alphaHash: z,
      combine: E.combine,
      mapUv: Je && R(E.map.channel),
      aoMapUv: M && R(E.aoMap.channel),
      lightMapUv: lt && R(E.lightMap.channel),
      bumpMapUv: ke && R(E.bumpMap.channel),
      normalMapUv: Ye && R(E.normalMap.channel),
      displacementMapUv: pe && R(E.displacementMap.channel),
      emissiveMapUv: Fe && R(E.emissiveMap.channel),
      metalnessMapUv: Se && R(E.metalnessMap.channel),
      roughnessMapUv: we && R(E.roughnessMap.channel),
      anisotropyMapUv: F && R(E.anisotropyMap.channel),
      clearcoatMapUv: he && R(E.clearcoatMap.channel),
      clearcoatNormalMapUv: ie && R(E.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: de && R(E.clearcoatRoughnessMap.channel),
      iridescenceMapUv: me && R(E.iridescenceMap.channel),
      iridescenceThicknessMapUv: q && R(E.iridescenceThicknessMap.channel),
      sheenColorMapUv: se && R(E.sheenColorMap.channel),
      sheenRoughnessMapUv: xe && R(E.sheenRoughnessMap.channel),
      specularMapUv: Me && R(E.specularMap.channel),
      specularColorMapUv: te && R(E.specularColorMap.channel),
      specularIntensityMapUv: Pe && R(E.specularIntensityMap.channel),
      transmissionMapUv: x && R(E.transmissionMap.channel),
      thicknessMapUv: re && R(E.thicknessMap.channel),
      alphaMapUv: ce && R(E.alphaMap.channel),
      vertexTangents: !!Q.attributes.tangent && (Ye || at),
      vertexColors: E.vertexColors,
      vertexAlphas:
        E.vertexColors === !0 &&
        !!Q.attributes.color &&
        Q.attributes.color.itemSize === 4,
      pointsUvs: V.isPoints === !0 && !!Q.attributes.uv && (Je || ce),
      fog: !!K,
      useFog: E.fog === !0,
      fogExp2: !!K && K.isFogExp2,
      flatShading: E.flatShading === !0 && E.wireframe === !1,
      sizeAttenuation: E.sizeAttenuation === !0,
      logarithmicDepthBuffer: d,
      reverseDepthBuffer: ge,
      skinning: V.isSkinnedMesh === !0,
      morphTargets: Q.morphAttributes.position !== void 0,
      morphNormals: Q.morphAttributes.normal !== void 0,
      morphColors: Q.morphAttributes.color !== void 0,
      morphTargetsCount: De,
      morphTextureStride: ze,
      numDirLights: g.directional.length,
      numPointLights: g.point.length,
      numSpotLights: g.spot.length,
      numSpotLightMaps: g.spotLightMap.length,
      numRectAreaLights: g.rectArea.length,
      numHemiLights: g.hemi.length,
      numDirLightShadows: g.directionalShadowMap.length,
      numPointLightShadows: g.pointShadowMap.length,
      numSpotLightShadows: g.spotShadowMap.length,
      numSpotLightShadowsWithMaps: g.numSpotLightShadowsWithMaps,
      numLightProbes: g.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: E.dithering,
      shadowMapEnabled: e.shadowMap.enabled && w.length > 0,
      shadowMapType: e.shadowMap.type,
      toneMapping: Le,
      decodeVideoTexture:
        Je &&
        E.map.isVideoTexture === !0 &&
        nt.getTransfer(E.map.colorSpace) === qe,
      decodeVideoTextureEmissive:
        Fe &&
        E.emissiveMap.isVideoTexture === !0 &&
        nt.getTransfer(E.emissiveMap.colorSpace) === qe,
      premultipliedAlpha: E.premultipliedAlpha,
      doubleSided: E.side === xt,
      flipSided: E.side === St,
      useDepthPacking: E.depthPacking >= 0,
      depthPacking: E.depthPacking || 0,
      index0AttributeName: E.index0AttributeName,
      extensionClipCullDistance:
        fe &&
        E.extensions.clipCullDistance === !0 &&
        i.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw:
        ((fe && E.extensions.multiDraw === !0) || Re) &&
        i.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: i.has(
        "KHR_parallel_shader_compile",
      ),
      customProgramCacheKey: E.customProgramCacheKey(),
    };
    return (
      ($e.vertexUv1s = u.has(1)),
      ($e.vertexUv2s = u.has(2)),
      ($e.vertexUv3s = u.has(3)),
      u.clear(),
      $e
    );
  }
  function l(E) {
    const g = [];
    if (
      (E.shaderID
        ? g.push(E.shaderID)
        : (g.push(E.customVertexShaderID), g.push(E.customFragmentShaderID)),
      E.defines !== void 0)
    )
      for (const w in E.defines) (g.push(w), g.push(E.defines[w]));
    return (
      E.isRawShaderMaterial === !1 &&
        (P(g, E), A(g, E), g.push(e.outputColorSpace)),
      g.push(E.customProgramCacheKey),
      g.join()
    );
  }
  function P(E, g) {
    (E.push(g.precision),
      E.push(g.outputColorSpace),
      E.push(g.envMapMode),
      E.push(g.envMapCubeUVHeight),
      E.push(g.mapUv),
      E.push(g.alphaMapUv),
      E.push(g.lightMapUv),
      E.push(g.aoMapUv),
      E.push(g.bumpMapUv),
      E.push(g.normalMapUv),
      E.push(g.displacementMapUv),
      E.push(g.emissiveMapUv),
      E.push(g.metalnessMapUv),
      E.push(g.roughnessMapUv),
      E.push(g.anisotropyMapUv),
      E.push(g.clearcoatMapUv),
      E.push(g.clearcoatNormalMapUv),
      E.push(g.clearcoatRoughnessMapUv),
      E.push(g.iridescenceMapUv),
      E.push(g.iridescenceThicknessMapUv),
      E.push(g.sheenColorMapUv),
      E.push(g.sheenRoughnessMapUv),
      E.push(g.specularMapUv),
      E.push(g.specularColorMapUv),
      E.push(g.specularIntensityMapUv),
      E.push(g.transmissionMapUv),
      E.push(g.thicknessMapUv),
      E.push(g.combine),
      E.push(g.fogExp2),
      E.push(g.sizeAttenuation),
      E.push(g.morphTargetsCount),
      E.push(g.morphAttributeCount),
      E.push(g.numDirLights),
      E.push(g.numPointLights),
      E.push(g.numSpotLights),
      E.push(g.numSpotLightMaps),
      E.push(g.numHemiLights),
      E.push(g.numRectAreaLights),
      E.push(g.numDirLightShadows),
      E.push(g.numPointLightShadows),
      E.push(g.numSpotLightShadows),
      E.push(g.numSpotLightShadowsWithMaps),
      E.push(g.numLightProbes),
      E.push(g.shadowMapType),
      E.push(g.toneMapping),
      E.push(g.numClippingPlanes),
      E.push(g.numClipIntersection),
      E.push(g.depthPacking));
  }
  function A(E, g) {
    (s.disableAll(),
      g.supportsVertexTextures && s.enable(0),
      g.instancing && s.enable(1),
      g.instancingColor && s.enable(2),
      g.instancingMorph && s.enable(3),
      g.matcap && s.enable(4),
      g.envMap && s.enable(5),
      g.normalMapObjectSpace && s.enable(6),
      g.normalMapTangentSpace && s.enable(7),
      g.clearcoat && s.enable(8),
      g.iridescence && s.enable(9),
      g.alphaTest && s.enable(10),
      g.vertexColors && s.enable(11),
      g.vertexAlphas && s.enable(12),
      g.vertexUv1s && s.enable(13),
      g.vertexUv2s && s.enable(14),
      g.vertexUv3s && s.enable(15),
      g.vertexTangents && s.enable(16),
      g.anisotropy && s.enable(17),
      g.alphaHash && s.enable(18),
      g.batching && s.enable(19),
      g.dispersion && s.enable(20),
      g.batchingColor && s.enable(21),
      g.gradientMap && s.enable(22),
      E.push(s.mask),
      s.disableAll(),
      g.fog && s.enable(0),
      g.useFog && s.enable(1),
      g.flatShading && s.enable(2),
      g.logarithmicDepthBuffer && s.enable(3),
      g.reverseDepthBuffer && s.enable(4),
      g.skinning && s.enable(5),
      g.morphTargets && s.enable(6),
      g.morphNormals && s.enable(7),
      g.morphColors && s.enable(8),
      g.premultipliedAlpha && s.enable(9),
      g.shadowMapEnabled && s.enable(10),
      g.doubleSided && s.enable(11),
      g.flipSided && s.enable(12),
      g.useDepthPacking && s.enable(13),
      g.dithering && s.enable(14),
      g.transmission && s.enable(15),
      g.sheen && s.enable(16),
      g.opaque && s.enable(17),
      g.pointsUvs && s.enable(18),
      g.decodeVideoTexture && s.enable(19),
      g.decodeVideoTextureEmissive && s.enable(20),
      g.alphaToCoverage && s.enable(21),
      E.push(s.mask));
  }
  function T(E) {
    const g = b[E.type];
    let w;
    if (g) {
      const Y = Mt[g];
      w = _n.clone(Y.uniforms);
    } else w = E.uniforms;
    return w;
  }
  function O(E, g) {
    let w;
    for (let Y = 0, V = h.length; Y < V; Y++) {
      const K = h[Y];
      if (K.cacheKey === g) {
        ((w = K), ++w.usedTimes);
        break;
      }
    }
    return (w === void 0 && ((w = new Cu(e, g, E, r)), h.push(w)), w);
  }
  function U(E) {
    if (--E.usedTimes === 0) {
      const g = h.indexOf(E);
      ((h[g] = h[h.length - 1]), h.pop(), E.destroy());
    }
  }
  function I(E) {
    c.remove(E);
  }
  function B() {
    c.dispose();
  }
  return {
    getParameters: p,
    getProgramCacheKey: l,
    getUniforms: T,
    acquireProgram: O,
    releaseProgram: U,
    releaseShaderCache: I,
    programs: h,
    dispose: B,
  };
}
function Du() {
  let e = new WeakMap();
  function n(o) {
    return e.has(o);
  }
  function t(o) {
    let s = e.get(o);
    return (s === void 0 && ((s = {}), e.set(o, s)), s);
  }
  function i(o) {
    e.delete(o);
  }
  function a(o, s, c) {
    e.get(o)[s] = c;
  }
  function r() {
    e = new WeakMap();
  }
  return { has: n, get: t, remove: i, update: a, dispose: r };
}
function Iu(e, n) {
  return e.groupOrder !== n.groupOrder
    ? e.groupOrder - n.groupOrder
    : e.renderOrder !== n.renderOrder
      ? e.renderOrder - n.renderOrder
      : e.material.id !== n.material.id
        ? e.material.id - n.material.id
        : e.z !== n.z
          ? e.z - n.z
          : e.id - n.id;
}
function Ur(e, n) {
  return e.groupOrder !== n.groupOrder
    ? e.groupOrder - n.groupOrder
    : e.renderOrder !== n.renderOrder
      ? e.renderOrder - n.renderOrder
      : e.z !== n.z
        ? n.z - e.z
        : e.id - n.id;
}
function Dr() {
  const e = [];
  let n = 0;
  const t = [],
    i = [],
    a = [];
  function r() {
    ((n = 0), (t.length = 0), (i.length = 0), (a.length = 0));
  }
  function o(d, _, v, b, R, p) {
    let l = e[n];
    return (
      l === void 0
        ? ((l = {
            id: d.id,
            object: d,
            geometry: _,
            material: v,
            groupOrder: b,
            renderOrder: d.renderOrder,
            z: R,
            group: p,
          }),
          (e[n] = l))
        : ((l.id = d.id),
          (l.object = d),
          (l.geometry = _),
          (l.material = v),
          (l.groupOrder = b),
          (l.renderOrder = d.renderOrder),
          (l.z = R),
          (l.group = p)),
      n++,
      l
    );
  }
  function s(d, _, v, b, R, p) {
    const l = o(d, _, v, b, R, p);
    v.transmission > 0
      ? i.push(l)
      : v.transparent === !0
        ? a.push(l)
        : t.push(l);
  }
  function c(d, _, v, b, R, p) {
    const l = o(d, _, v, b, R, p);
    v.transmission > 0
      ? i.unshift(l)
      : v.transparent === !0
        ? a.unshift(l)
        : t.unshift(l);
  }
  function u(d, _) {
    (t.length > 1 && t.sort(d || Iu),
      i.length > 1 && i.sort(_ || Ur),
      a.length > 1 && a.sort(_ || Ur));
  }
  function h() {
    for (let d = n, _ = e.length; d < _; d++) {
      const v = e[d];
      if (v.id === null) break;
      ((v.id = null),
        (v.object = null),
        (v.geometry = null),
        (v.material = null),
        (v.group = null));
    }
  }
  return {
    opaque: t,
    transmissive: i,
    transparent: a,
    init: r,
    push: s,
    unshift: c,
    finish: h,
    sort: u,
  };
}
function yu() {
  let e = new WeakMap();
  function n(i, a) {
    const r = e.get(i);
    let o;
    return (
      r === void 0
        ? ((o = new Dr()), e.set(i, [o]))
        : a >= r.length
          ? ((o = new Dr()), r.push(o))
          : (o = r[a]),
      o
    );
  }
  function t() {
    e = new WeakMap();
  }
  return { get: n, dispose: t };
}
function Nu() {
  const e = {};
  return {
    get: function (n) {
      if (e[n.id] !== void 0) return e[n.id];
      let t;
      switch (n.type) {
        case "DirectionalLight":
          t = { direction: new Ie(), color: new Oe() };
          break;
        case "SpotLight":
          t = {
            position: new Ie(),
            direction: new Ie(),
            color: new Oe(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          t = { position: new Ie(), color: new Oe(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          t = {
            direction: new Ie(),
            skyColor: new Oe(),
            groundColor: new Oe(),
          };
          break;
        case "RectAreaLight":
          t = {
            color: new Oe(),
            position: new Ie(),
            halfWidth: new Ie(),
            halfHeight: new Ie(),
          };
          break;
      }
      return ((e[n.id] = t), t);
    },
  };
}
function Ou() {
  const e = {};
  return {
    get: function (n) {
      if (e[n.id] !== void 0) return e[n.id];
      let t;
      switch (n.type) {
        case "DirectionalLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new je(),
          };
          break;
        case "SpotLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new je(),
          };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new je(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((e[n.id] = t), t);
    },
  };
}
let Fu = 0;
function Bu(e, n) {
  return (
    (n.castShadow ? 2 : 0) -
    (e.castShadow ? 2 : 0) +
    (n.map ? 1 : 0) -
    (e.map ? 1 : 0)
  );
}
function Gu(e) {
  const n = new Nu(),
    t = Ou(),
    i = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let u = 0; u < 9; u++) i.probe.push(new Ie());
  const a = new Ie(),
    r = new bt(),
    o = new bt();
  function s(u) {
    let h = 0,
      d = 0,
      _ = 0;
    for (let E = 0; E < 9; E++) i.probe[E].set(0, 0, 0);
    let v = 0,
      b = 0,
      R = 0,
      p = 0,
      l = 0,
      P = 0,
      A = 0,
      T = 0,
      O = 0,
      U = 0,
      I = 0;
    u.sort(Bu);
    for (let E = 0, g = u.length; E < g; E++) {
      const w = u[E],
        Y = w.color,
        V = w.intensity,
        K = w.distance,
        Q = w.shadow && w.shadow.map ? w.shadow.map.texture : null;
      if (w.isAmbientLight) ((h += Y.r * V), (d += Y.g * V), (_ += Y.b * V));
      else if (w.isLightProbe) {
        for (let W = 0; W < 9; W++)
          i.probe[W].addScaledVector(w.sh.coefficients[W], V);
        I++;
      } else if (w.isDirectionalLight) {
        const W = n.get(w);
        if ((W.color.copy(w.color).multiplyScalar(w.intensity), w.castShadow)) {
          const ee = w.shadow,
            G = t.get(w);
          ((G.shadowIntensity = ee.intensity),
            (G.shadowBias = ee.bias),
            (G.shadowNormalBias = ee.normalBias),
            (G.shadowRadius = ee.radius),
            (G.shadowMapSize = ee.mapSize),
            (i.directionalShadow[v] = G),
            (i.directionalShadowMap[v] = Q),
            (i.directionalShadowMatrix[v] = w.shadow.matrix),
            P++);
        }
        ((i.directional[v] = W), v++);
      } else if (w.isSpotLight) {
        const W = n.get(w);
        (W.position.setFromMatrixPosition(w.matrixWorld),
          W.color.copy(Y).multiplyScalar(V),
          (W.distance = K),
          (W.coneCos = Math.cos(w.angle)),
          (W.penumbraCos = Math.cos(w.angle * (1 - w.penumbra))),
          (W.decay = w.decay),
          (i.spot[R] = W));
        const ee = w.shadow;
        if (
          (w.map &&
            ((i.spotLightMap[O] = w.map),
            O++,
            ee.updateMatrices(w),
            w.castShadow && U++),
          (i.spotLightMatrix[R] = ee.matrix),
          w.castShadow)
        ) {
          const G = t.get(w);
          ((G.shadowIntensity = ee.intensity),
            (G.shadowBias = ee.bias),
            (G.shadowNormalBias = ee.normalBias),
            (G.shadowRadius = ee.radius),
            (G.shadowMapSize = ee.mapSize),
            (i.spotShadow[R] = G),
            (i.spotShadowMap[R] = Q),
            T++);
        }
        R++;
      } else if (w.isRectAreaLight) {
        const W = n.get(w);
        (W.color.copy(Y).multiplyScalar(V),
          W.halfWidth.set(w.width * 0.5, 0, 0),
          W.halfHeight.set(0, w.height * 0.5, 0),
          (i.rectArea[p] = W),
          p++);
      } else if (w.isPointLight) {
        const W = n.get(w);
        if (
          (W.color.copy(w.color).multiplyScalar(w.intensity),
          (W.distance = w.distance),
          (W.decay = w.decay),
          w.castShadow)
        ) {
          const ee = w.shadow,
            G = t.get(w);
          ((G.shadowIntensity = ee.intensity),
            (G.shadowBias = ee.bias),
            (G.shadowNormalBias = ee.normalBias),
            (G.shadowRadius = ee.radius),
            (G.shadowMapSize = ee.mapSize),
            (G.shadowCameraNear = ee.camera.near),
            (G.shadowCameraFar = ee.camera.far),
            (i.pointShadow[b] = G),
            (i.pointShadowMap[b] = Q),
            (i.pointShadowMatrix[b] = w.shadow.matrix),
            A++);
        }
        ((i.point[b] = W), b++);
      } else if (w.isHemisphereLight) {
        const W = n.get(w);
        (W.skyColor.copy(w.color).multiplyScalar(V),
          W.groundColor.copy(w.groundColor).multiplyScalar(V),
          (i.hemi[l] = W),
          l++);
      }
    }
    (p > 0 &&
      (e.has("OES_texture_float_linear") === !0
        ? ((i.rectAreaLTC1 = ne.LTC_FLOAT_1), (i.rectAreaLTC2 = ne.LTC_FLOAT_2))
        : ((i.rectAreaLTC1 = ne.LTC_HALF_1), (i.rectAreaLTC2 = ne.LTC_HALF_2))),
      (i.ambient[0] = h),
      (i.ambient[1] = d),
      (i.ambient[2] = _));
    const B = i.hash;
    (B.directionalLength !== v ||
      B.pointLength !== b ||
      B.spotLength !== R ||
      B.rectAreaLength !== p ||
      B.hemiLength !== l ||
      B.numDirectionalShadows !== P ||
      B.numPointShadows !== A ||
      B.numSpotShadows !== T ||
      B.numSpotMaps !== O ||
      B.numLightProbes !== I) &&
      ((i.directional.length = v),
      (i.spot.length = R),
      (i.rectArea.length = p),
      (i.point.length = b),
      (i.hemi.length = l),
      (i.directionalShadow.length = P),
      (i.directionalShadowMap.length = P),
      (i.pointShadow.length = A),
      (i.pointShadowMap.length = A),
      (i.spotShadow.length = T),
      (i.spotShadowMap.length = T),
      (i.directionalShadowMatrix.length = P),
      (i.pointShadowMatrix.length = A),
      (i.spotLightMatrix.length = T + O - U),
      (i.spotLightMap.length = O),
      (i.numSpotLightShadowsWithMaps = U),
      (i.numLightProbes = I),
      (B.directionalLength = v),
      (B.pointLength = b),
      (B.spotLength = R),
      (B.rectAreaLength = p),
      (B.hemiLength = l),
      (B.numDirectionalShadows = P),
      (B.numPointShadows = A),
      (B.numSpotShadows = T),
      (B.numSpotMaps = O),
      (B.numLightProbes = I),
      (i.version = Fu++));
  }
  function c(u, h) {
    let d = 0,
      _ = 0,
      v = 0,
      b = 0,
      R = 0;
    const p = h.matrixWorldInverse;
    for (let l = 0, P = u.length; l < P; l++) {
      const A = u[l];
      if (A.isDirectionalLight) {
        const T = i.directional[d];
        (T.direction.setFromMatrixPosition(A.matrixWorld),
          a.setFromMatrixPosition(A.target.matrixWorld),
          T.direction.sub(a),
          T.direction.transformDirection(p),
          d++);
      } else if (A.isSpotLight) {
        const T = i.spot[v];
        (T.position.setFromMatrixPosition(A.matrixWorld),
          T.position.applyMatrix4(p),
          T.direction.setFromMatrixPosition(A.matrixWorld),
          a.setFromMatrixPosition(A.target.matrixWorld),
          T.direction.sub(a),
          T.direction.transformDirection(p),
          v++);
      } else if (A.isRectAreaLight) {
        const T = i.rectArea[b];
        (T.position.setFromMatrixPosition(A.matrixWorld),
          T.position.applyMatrix4(p),
          o.identity(),
          r.copy(A.matrixWorld),
          r.premultiply(p),
          o.extractRotation(r),
          T.halfWidth.set(A.width * 0.5, 0, 0),
          T.halfHeight.set(0, A.height * 0.5, 0),
          T.halfWidth.applyMatrix4(o),
          T.halfHeight.applyMatrix4(o),
          b++);
      } else if (A.isPointLight) {
        const T = i.point[_];
        (T.position.setFromMatrixPosition(A.matrixWorld),
          T.position.applyMatrix4(p),
          _++);
      } else if (A.isHemisphereLight) {
        const T = i.hemi[R];
        (T.direction.setFromMatrixPosition(A.matrixWorld),
          T.direction.transformDirection(p),
          R++);
      }
    }
  }
  return { setup: s, setupView: c, state: i };
}
function Ir(e) {
  const n = new Gu(e),
    t = [],
    i = [];
  function a(h) {
    ((u.camera = h), (t.length = 0), (i.length = 0));
  }
  function r(h) {
    t.push(h);
  }
  function o(h) {
    i.push(h);
  }
  function s() {
    n.setup(t);
  }
  function c(h) {
    n.setupView(t, h);
  }
  const u = {
    lightsArray: t,
    shadowsArray: i,
    camera: null,
    lights: n,
    transmissionRenderTarget: {},
  };
  return {
    init: a,
    state: u,
    setupLights: s,
    setupLightsView: c,
    pushLight: r,
    pushShadow: o,
  };
}
function Hu(e) {
  let n = new WeakMap();
  function t(a, r = 0) {
    const o = n.get(a);
    let s;
    return (
      o === void 0
        ? ((s = new Ir(e)), n.set(a, [s]))
        : r >= o.length
          ? ((s = new Ir(e)), o.push(s))
          : (s = o[r]),
      s
    );
  }
  function i() {
    n = new WeakMap();
  }
  return { get: t, dispose: i };
}
const Vu = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  ku = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function zu(e, n, t) {
  let i = new Vr();
  const a = new je(),
    r = new je(),
    o = new dt(),
    s = new ho({ depthPacking: mo }),
    c = new _o(),
    u = {},
    h = t.maxTextureSize,
    d = { [nn]: St, [St]: nn, [xt]: xt },
    _ = new mt({
      defines: { VSM_SAMPLES: 8 },
      uniforms: {
        shadow_pass: { value: null },
        resolution: { value: new je() },
        radius: { value: 4 },
      },
      vertexShader: Vu,
      fragmentShader: ku,
    }),
    v = _.clone();
  v.defines.HORIZONTAL_PASS = 1;
  const b = new En();
  b.setAttribute(
    "position",
    new Ot(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3),
  );
  const R = new At(b, _),
    p = this;
  ((this.enabled = !1),
    (this.autoUpdate = !0),
    (this.needsUpdate = !1),
    (this.type = Yr));
  let l = this.type;
  this.render = function (U, I, B) {
    if (
      p.enabled === !1 ||
      (p.autoUpdate === !1 && p.needsUpdate === !1) ||
      U.length === 0
    )
      return;
    const E = e.getRenderTarget(),
      g = e.getActiveCubeFace(),
      w = e.getActiveMipmapLevel(),
      Y = e.state;
    (Y.setBlending(Ft),
      Y.buffers.color.setClear(1, 1, 1, 1),
      Y.buffers.depth.setTest(!0),
      Y.setScissorTest(!1));
    const V = l !== Lt && this.type === Lt,
      K = l === Lt && this.type !== Lt;
    for (let Q = 0, W = U.length; Q < W; Q++) {
      const ee = U[Q],
        G = ee.shadow;
      if (G === void 0) {
        console.warn("THREE.WebGLShadowMap:", ee, "has no shadow.");
        continue;
      }
      if (G.autoUpdate === !1 && G.needsUpdate === !1) continue;
      a.copy(G.mapSize);
      const ve = G.getFrameExtents();
      if (
        (a.multiply(ve),
        r.copy(G.mapSize),
        (a.x > h || a.y > h) &&
          (a.x > h &&
            ((r.x = Math.floor(h / ve.x)),
            (a.x = r.x * ve.x),
            (G.mapSize.x = r.x)),
          a.y > h &&
            ((r.y = Math.floor(h / ve.y)),
            (a.y = r.y * ve.y),
            (G.mapSize.y = r.y))),
        G.map === null || V === !0 || K === !0)
      ) {
        const De = this.type !== Lt ? { minFilter: qt, magFilter: qt } : {};
        (G.map !== null && G.map.dispose(),
          (G.map = new Rt(a.x, a.y, De)),
          (G.map.texture.name = ee.name + ".shadowMap"),
          G.camera.updateProjectionMatrix());
      }
      (e.setRenderTarget(G.map), e.clear());
      const Ae = G.getViewportCount();
      for (let De = 0; De < Ae; De++) {
        const ze = G.getViewport(De);
        (o.set(r.x * ze.x, r.y * ze.y, r.x * ze.z, r.y * ze.w),
          Y.viewport(o),
          G.updateMatrices(ee, De),
          (i = G.getFrustum()),
          T(I, B, G.camera, ee, this.type));
      }
      (G.isPointLightShadow !== !0 && this.type === Lt && P(G, B),
        (G.needsUpdate = !1));
    }
    ((l = this.type), (p.needsUpdate = !1), e.setRenderTarget(E, g, w));
  };
  function P(U, I) {
    const B = n.update(R);
    (_.defines.VSM_SAMPLES !== U.blurSamples &&
      ((_.defines.VSM_SAMPLES = U.blurSamples),
      (v.defines.VSM_SAMPLES = U.blurSamples),
      (_.needsUpdate = !0),
      (v.needsUpdate = !0)),
      U.mapPass === null && (U.mapPass = new Rt(a.x, a.y)),
      (_.uniforms.shadow_pass.value = U.map.texture),
      (_.uniforms.resolution.value = U.mapSize),
      (_.uniforms.radius.value = U.radius),
      e.setRenderTarget(U.mapPass),
      e.clear(),
      e.renderBufferDirect(I, null, B, _, R, null),
      (v.uniforms.shadow_pass.value = U.mapPass.texture),
      (v.uniforms.resolution.value = U.mapSize),
      (v.uniforms.radius.value = U.radius),
      e.setRenderTarget(U.map),
      e.clear(),
      e.renderBufferDirect(I, null, B, v, R, null));
  }
  function A(U, I, B, E) {
    let g = null;
    const w =
      B.isPointLight === !0 ? U.customDistanceMaterial : U.customDepthMaterial;
    if (w !== void 0) g = w;
    else if (
      ((g = B.isPointLight === !0 ? c : s),
      (e.localClippingEnabled &&
        I.clipShadows === !0 &&
        Array.isArray(I.clippingPlanes) &&
        I.clippingPlanes.length !== 0) ||
        (I.displacementMap && I.displacementScale !== 0) ||
        (I.alphaMap && I.alphaTest > 0) ||
        (I.map && I.alphaTest > 0) ||
        I.alphaToCoverage === !0)
    ) {
      const Y = g.uuid,
        V = I.uuid;
      let K = u[Y];
      K === void 0 && ((K = {}), (u[Y] = K));
      let Q = K[V];
      (Q === void 0 &&
        ((Q = g.clone()), (K[V] = Q), I.addEventListener("dispose", O)),
        (g = Q));
    }
    if (
      ((g.visible = I.visible),
      (g.wireframe = I.wireframe),
      E === Lt
        ? (g.side = I.shadowSide !== null ? I.shadowSide : I.side)
        : (g.side = I.shadowSide !== null ? I.shadowSide : d[I.side]),
      (g.alphaMap = I.alphaMap),
      (g.alphaTest = I.alphaToCoverage === !0 ? 0.5 : I.alphaTest),
      (g.map = I.map),
      (g.clipShadows = I.clipShadows),
      (g.clippingPlanes = I.clippingPlanes),
      (g.clipIntersection = I.clipIntersection),
      (g.displacementMap = I.displacementMap),
      (g.displacementScale = I.displacementScale),
      (g.displacementBias = I.displacementBias),
      (g.wireframeLinewidth = I.wireframeLinewidth),
      (g.linewidth = I.linewidth),
      B.isPointLight === !0 && g.isMeshDistanceMaterial === !0)
    ) {
      const Y = e.properties.get(g);
      Y.light = B;
    }
    return g;
  }
  function T(U, I, B, E, g) {
    if (U.visible === !1) return;
    if (
      U.layers.test(I.layers) &&
      (U.isMesh || U.isLine || U.isPoints) &&
      (U.castShadow || (U.receiveShadow && g === Lt)) &&
      (!U.frustumCulled || i.intersectsObject(U))
    ) {
      U.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse, U.matrixWorld);
      const V = n.update(U),
        K = U.material;
      if (Array.isArray(K)) {
        const Q = V.groups;
        for (let W = 0, ee = Q.length; W < ee; W++) {
          const G = Q[W],
            ve = K[G.materialIndex];
          if (ve && ve.visible) {
            const Ae = A(U, ve, E, g);
            (U.onBeforeShadow(e, U, I, B, V, Ae, G),
              e.renderBufferDirect(B, null, V, Ae, U, G),
              U.onAfterShadow(e, U, I, B, V, Ae, G));
          }
        }
      } else if (K.visible) {
        const Q = A(U, K, E, g);
        (U.onBeforeShadow(e, U, I, B, V, Q, null),
          e.renderBufferDirect(B, null, V, Q, U, null),
          U.onAfterShadow(e, U, I, B, V, Q, null));
      }
    }
    const Y = U.children;
    for (let V = 0, K = Y.length; V < K; V++) T(Y[V], I, B, E, g);
  }
  function O(U) {
    U.target.removeEventListener("dispose", O);
    for (const B in u) {
      const E = u[B],
        g = U.target.uuid;
      g in E && (E[g].dispose(), delete E[g]);
    }
  }
}
const Wu = {
  [ci]: li,
  [si]: ri,
  [oi]: ii,
  [Dn]: ai,
  [li]: ci,
  [ri]: si,
  [ii]: oi,
  [ai]: Dn,
};
function Xu(e, n) {
  function t() {
    let x = !1;
    const re = new dt();
    let j = null;
    const ce = new dt(0, 0, 0, 0);
    return {
      setMask: function ($) {
        j !== $ && !x && (e.colorMask($, $, $, $), (j = $));
      },
      setLocked: function ($) {
        x = $;
      },
      setClear: function ($, z, fe, Le, $e) {
        ($e === !0 && (($ *= Le), (z *= Le), (fe *= Le)),
          re.set($, z, fe, Le),
          ce.equals(re) === !1 && (e.clearColor($, z, fe, Le), ce.copy(re)));
      },
      reset: function () {
        ((x = !1), (j = null), ce.set(-1, 0, 0, 0));
      },
    };
  }
  function i() {
    let x = !1,
      re = !1,
      j = null,
      ce = null,
      $ = null;
    return {
      setReversed: function (z) {
        if (re !== z) {
          const fe = n.get("EXT_clip_control");
          (z
            ? fe.clipControlEXT(fe.LOWER_LEFT_EXT, fe.ZERO_TO_ONE_EXT)
            : fe.clipControlEXT(fe.LOWER_LEFT_EXT, fe.NEGATIVE_ONE_TO_ONE_EXT),
            (re = z));
          const Le = $;
          (($ = null), this.setClear(Le));
        }
      },
      getReversed: function () {
        return re;
      },
      setTest: function (z) {
        z ? oe(e.DEPTH_TEST) : ge(e.DEPTH_TEST);
      },
      setMask: function (z) {
        j !== z && !x && (e.depthMask(z), (j = z));
      },
      setFunc: function (z) {
        if ((re && (z = Wu[z]), ce !== z)) {
          switch (z) {
            case ci:
              e.depthFunc(e.NEVER);
              break;
            case li:
              e.depthFunc(e.ALWAYS);
              break;
            case si:
              e.depthFunc(e.LESS);
              break;
            case Dn:
              e.depthFunc(e.LEQUAL);
              break;
            case oi:
              e.depthFunc(e.EQUAL);
              break;
            case ai:
              e.depthFunc(e.GEQUAL);
              break;
            case ri:
              e.depthFunc(e.GREATER);
              break;
            case ii:
              e.depthFunc(e.NOTEQUAL);
              break;
            default:
              e.depthFunc(e.LEQUAL);
          }
          ce = z;
        }
      },
      setLocked: function (z) {
        x = z;
      },
      setClear: function (z) {
        $ !== z && (re && (z = 1 - z), e.clearDepth(z), ($ = z));
      },
      reset: function () {
        ((x = !1), (j = null), (ce = null), ($ = null), (re = !1));
      },
    };
  }
  function a() {
    let x = !1,
      re = null,
      j = null,
      ce = null,
      $ = null,
      z = null,
      fe = null,
      Le = null,
      $e = null;
    return {
      setTest: function (We) {
        x || (We ? oe(e.STENCIL_TEST) : ge(e.STENCIL_TEST));
      },
      setMask: function (We) {
        re !== We && !x && (e.stencilMask(We), (re = We));
      },
      setFunc: function (We, Tt, Pt) {
        (j !== We || ce !== Tt || $ !== Pt) &&
          (e.stencilFunc(We, Tt, Pt), (j = We), (ce = Tt), ($ = Pt));
      },
      setOp: function (We, Tt, Pt) {
        (z !== We || fe !== Tt || Le !== Pt) &&
          (e.stencilOp(We, Tt, Pt), (z = We), (fe = Tt), (Le = Pt));
      },
      setLocked: function (We) {
        x = We;
      },
      setClear: function (We) {
        $e !== We && (e.clearStencil(We), ($e = We));
      },
      reset: function () {
        ((x = !1),
          (re = null),
          (j = null),
          (ce = null),
          ($ = null),
          (z = null),
          (fe = null),
          (Le = null),
          ($e = null));
      },
    };
  }
  const r = new t(),
    o = new i(),
    s = new a(),
    c = new WeakMap(),
    u = new WeakMap();
  let h = {},
    d = {},
    _ = new WeakMap(),
    v = [],
    b = null,
    R = !1,
    p = null,
    l = null,
    P = null,
    A = null,
    T = null,
    O = null,
    U = null,
    I = new Oe(0, 0, 0),
    B = 0,
    E = !1,
    g = null,
    w = null,
    Y = null,
    V = null,
    K = null;
  const Q = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let W = !1,
    ee = 0;
  const G = e.getParameter(e.VERSION);
  G.indexOf("WebGL") !== -1
    ? ((ee = parseFloat(/^WebGL (\d)/.exec(G)[1])), (W = ee >= 1))
    : G.indexOf("OpenGL ES") !== -1 &&
      ((ee = parseFloat(/^OpenGL ES (\d)/.exec(G)[1])), (W = ee >= 2));
  let ve = null,
    Ae = {};
  const De = e.getParameter(e.SCISSOR_BOX),
    ze = e.getParameter(e.VIEWPORT),
    it = new dt().fromArray(De),
    k = new dt().fromArray(ze);
  function J(x, re, j, ce) {
    const $ = new Uint8Array(4),
      z = e.createTexture();
    (e.bindTexture(x, z),
      e.texParameteri(x, e.TEXTURE_MIN_FILTER, e.NEAREST),
      e.texParameteri(x, e.TEXTURE_MAG_FILTER, e.NEAREST));
    for (let fe = 0; fe < j; fe++)
      x === e.TEXTURE_3D || x === e.TEXTURE_2D_ARRAY
        ? e.texImage3D(re, 0, e.RGBA, 1, 1, ce, 0, e.RGBA, e.UNSIGNED_BYTE, $)
        : e.texImage2D(re + fe, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, $);
    return z;
  }
  const _e = {};
  ((_e[e.TEXTURE_2D] = J(e.TEXTURE_2D, e.TEXTURE_2D, 1)),
    (_e[e.TEXTURE_CUBE_MAP] = J(
      e.TEXTURE_CUBE_MAP,
      e.TEXTURE_CUBE_MAP_POSITIVE_X,
      6,
    )),
    (_e[e.TEXTURE_2D_ARRAY] = J(e.TEXTURE_2D_ARRAY, e.TEXTURE_2D_ARRAY, 1, 1)),
    (_e[e.TEXTURE_3D] = J(e.TEXTURE_3D, e.TEXTURE_3D, 1, 1)),
    r.setClear(0, 0, 0, 1),
    o.setClear(1),
    s.setClear(0),
    oe(e.DEPTH_TEST),
    o.setFunc(Dn),
    ke(!1),
    Ye(er),
    oe(e.CULL_FACE),
    M(Ft));
  function oe(x) {
    h[x] !== !0 && (e.enable(x), (h[x] = !0));
  }
  function ge(x) {
    h[x] !== !1 && (e.disable(x), (h[x] = !1));
  }
  function He(x, re) {
    return d[x] !== re
      ? (e.bindFramebuffer(x, re),
        (d[x] = re),
        x === e.DRAW_FRAMEBUFFER && (d[e.FRAMEBUFFER] = re),
        x === e.FRAMEBUFFER && (d[e.DRAW_FRAMEBUFFER] = re),
        !0)
      : !1;
  }
  function Re(x, re) {
    let j = v,
      ce = !1;
    if (x) {
      ((j = _.get(re)), j === void 0 && ((j = []), _.set(re, j)));
      const $ = x.textures;
      if (j.length !== $.length || j[0] !== e.COLOR_ATTACHMENT0) {
        for (let z = 0, fe = $.length; z < fe; z++)
          j[z] = e.COLOR_ATTACHMENT0 + z;
        ((j.length = $.length), (ce = !0));
      }
    } else j[0] !== e.BACK && ((j[0] = e.BACK), (ce = !0));
    ce && e.drawBuffers(j);
  }
  function Je(x) {
    return b !== x ? (e.useProgram(x), (b = x), !0) : !1;
  }
  const et = {
    [ln]: e.FUNC_ADD,
    [za]: e.FUNC_SUBTRACT,
    [ka]: e.FUNC_REVERSE_SUBTRACT,
  };
  ((et[ko] = e.MIN), (et[zo] = e.MAX));
  const Ve = {
    [ro]: e.ZERO,
    [io]: e.ONE,
    [no]: e.SRC_COLOR,
    [to]: e.SRC_ALPHA,
    [eo]: e.SRC_ALPHA_SATURATE,
    [Ja]: e.DST_COLOR,
    [Qa]: e.DST_ALPHA,
    [Za]: e.ONE_MINUS_SRC_COLOR,
    [$a]: e.ONE_MINUS_SRC_ALPHA,
    [ja]: e.ONE_MINUS_DST_COLOR,
    [qa]: e.ONE_MINUS_DST_ALPHA,
    [Ya]: e.CONSTANT_COLOR,
    [Ka]: e.ONE_MINUS_CONSTANT_COLOR,
    [Xa]: e.CONSTANT_ALPHA,
    [Wa]: e.ONE_MINUS_CONSTANT_ALPHA,
  };
  function M(x, re, j, ce, $, z, fe, Le, $e, We) {
    if (x === Ft) {
      R === !0 && (ge(e.BLEND), (R = !1));
      return;
    }
    if ((R === !1 && (oe(e.BLEND), (R = !0)), x !== Co)) {
      if (x !== p || We !== E) {
        if (
          ((l !== ln || T !== ln) &&
            (e.blendEquation(e.FUNC_ADD), (l = ln), (T = ln)),
          We)
        )
          switch (x) {
            case Pn:
              e.blendFuncSeparate(
                e.ONE,
                e.ONE_MINUS_SRC_ALPHA,
                e.ONE,
                e.ONE_MINUS_SRC_ALPHA,
              );
              break;
            case fi:
              e.blendFunc(e.ONE, e.ONE);
              break;
            case nr:
              e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
              break;
            case tr:
              e.blendFuncSeparate(
                e.DST_COLOR,
                e.ONE_MINUS_SRC_ALPHA,
                e.ZERO,
                e.ONE,
              );
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", x);
              break;
          }
        else
          switch (x) {
            case Pn:
              e.blendFuncSeparate(
                e.SRC_ALPHA,
                e.ONE_MINUS_SRC_ALPHA,
                e.ONE,
                e.ONE_MINUS_SRC_ALPHA,
              );
              break;
            case fi:
              e.blendFuncSeparate(e.SRC_ALPHA, e.ONE, e.ONE, e.ONE);
              break;
            case nr:
              console.error(
                "THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true",
              );
              break;
            case tr:
              console.error(
                "THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true",
              );
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", x);
              break;
          }
        ((P = null),
          (A = null),
          (O = null),
          (U = null),
          I.set(0, 0, 0),
          (B = 0),
          (p = x),
          (E = We));
      }
      return;
    }
    (($ = $ || re),
      (z = z || j),
      (fe = fe || ce),
      (re !== l || $ !== T) &&
        (e.blendEquationSeparate(et[re], et[$]), (l = re), (T = $)),
      (j !== P || ce !== A || z !== O || fe !== U) &&
        (e.blendFuncSeparate(Ve[j], Ve[ce], Ve[z], Ve[fe]),
        (P = j),
        (A = ce),
        (O = z),
        (U = fe)),
      (Le.equals(I) === !1 || $e !== B) &&
        (e.blendColor(Le.r, Le.g, Le.b, $e), I.copy(Le), (B = $e)),
      (p = x),
      (E = !1));
  }
  function lt(x, re) {
    x.side === xt ? ge(e.CULL_FACE) : oe(e.CULL_FACE);
    let j = x.side === St;
    (re && (j = !j),
      ke(j),
      x.blending === Pn && x.transparent === !1
        ? M(Ft)
        : M(
            x.blending,
            x.blendEquation,
            x.blendSrc,
            x.blendDst,
            x.blendEquationAlpha,
            x.blendSrcAlpha,
            x.blendDstAlpha,
            x.blendColor,
            x.blendAlpha,
            x.premultipliedAlpha,
          ),
      o.setFunc(x.depthFunc),
      o.setTest(x.depthTest),
      o.setMask(x.depthWrite),
      r.setMask(x.colorWrite));
    const ce = x.stencilWrite;
    (s.setTest(ce),
      ce &&
        (s.setMask(x.stencilWriteMask),
        s.setFunc(x.stencilFunc, x.stencilRef, x.stencilFuncMask),
        s.setOp(x.stencilFail, x.stencilZFail, x.stencilZPass)),
      Fe(x.polygonOffset, x.polygonOffsetFactor, x.polygonOffsetUnits),
      x.alphaToCoverage === !0
        ? oe(e.SAMPLE_ALPHA_TO_COVERAGE)
        : ge(e.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function ke(x) {
    g !== x && (x ? e.frontFace(e.CW) : e.frontFace(e.CCW), (g = x));
  }
  function Ye(x) {
    (x !== Ro
      ? (oe(e.CULL_FACE),
        x !== w &&
          (x === er
            ? e.cullFace(e.BACK)
            : x === bo
              ? e.cullFace(e.FRONT)
              : e.cullFace(e.FRONT_AND_BACK)))
      : ge(e.CULL_FACE),
      (w = x));
  }
  function pe(x) {
    x !== Y && (W && e.lineWidth(x), (Y = x));
  }
  function Fe(x, re, j) {
    x
      ? (oe(e.POLYGON_OFFSET_FILL),
        (V !== re || K !== j) && (e.polygonOffset(re, j), (V = re), (K = j)))
      : ge(e.POLYGON_OFFSET_FILL);
  }
  function Se(x) {
    x ? oe(e.SCISSOR_TEST) : ge(e.SCISSOR_TEST);
  }
  function we(x) {
    (x === void 0 && (x = e.TEXTURE0 + Q - 1),
      ve !== x && (e.activeTexture(x), (ve = x)));
  }
  function at(x, re, j) {
    j === void 0 && (ve === null ? (j = e.TEXTURE0 + Q - 1) : (j = ve));
    let ce = Ae[j];
    (ce === void 0 && ((ce = { type: void 0, texture: void 0 }), (Ae[j] = ce)),
      (ce.type !== x || ce.texture !== re) &&
        (ve !== j && (e.activeTexture(j), (ve = j)),
        e.bindTexture(x, re || _e[x]),
        (ce.type = x),
        (ce.texture = re)));
  }
  function S() {
    const x = Ae[ve];
    x !== void 0 &&
      x.type !== void 0 &&
      (e.bindTexture(x.type, null), (x.type = void 0), (x.texture = void 0));
  }
  function f() {
    try {
      e.compressedTexImage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function D() {
    try {
      e.compressedTexImage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function H() {
    try {
      e.texSubImage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function X() {
    try {
      e.texSubImage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function F() {
    try {
      e.compressedTexSubImage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function he() {
    try {
      e.compressedTexSubImage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function ie() {
    try {
      e.texStorage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function de() {
    try {
      e.texStorage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function me() {
    try {
      e.texImage2D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function q() {
    try {
      e.texImage3D(...arguments);
    } catch (x) {
      console.error("THREE.WebGLState:", x);
    }
  }
  function se(x) {
    it.equals(x) === !1 && (e.scissor(x.x, x.y, x.z, x.w), it.copy(x));
  }
  function xe(x) {
    k.equals(x) === !1 && (e.viewport(x.x, x.y, x.z, x.w), k.copy(x));
  }
  function Me(x, re) {
    let j = u.get(re);
    j === void 0 && ((j = new WeakMap()), u.set(re, j));
    let ce = j.get(x);
    ce === void 0 && ((ce = e.getUniformBlockIndex(re, x.name)), j.set(x, ce));
  }
  function te(x, re) {
    const ce = u.get(re).get(x);
    c.get(re) !== ce &&
      (e.uniformBlockBinding(re, ce, x.__bindingPointIndex), c.set(re, ce));
  }
  function Pe() {
    (e.disable(e.BLEND),
      e.disable(e.CULL_FACE),
      e.disable(e.DEPTH_TEST),
      e.disable(e.POLYGON_OFFSET_FILL),
      e.disable(e.SCISSOR_TEST),
      e.disable(e.STENCIL_TEST),
      e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),
      e.blendEquation(e.FUNC_ADD),
      e.blendFunc(e.ONE, e.ZERO),
      e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO),
      e.blendColor(0, 0, 0, 0),
      e.colorMask(!0, !0, !0, !0),
      e.clearColor(0, 0, 0, 0),
      e.depthMask(!0),
      e.depthFunc(e.LESS),
      o.setReversed(!1),
      e.clearDepth(1),
      e.stencilMask(4294967295),
      e.stencilFunc(e.ALWAYS, 0, 4294967295),
      e.stencilOp(e.KEEP, e.KEEP, e.KEEP),
      e.clearStencil(0),
      e.cullFace(e.BACK),
      e.frontFace(e.CCW),
      e.polygonOffset(0, 0),
      e.activeTexture(e.TEXTURE0),
      e.bindFramebuffer(e.FRAMEBUFFER, null),
      e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null),
      e.bindFramebuffer(e.READ_FRAMEBUFFER, null),
      e.useProgram(null),
      e.lineWidth(1),
      e.scissor(0, 0, e.canvas.width, e.canvas.height),
      e.viewport(0, 0, e.canvas.width, e.canvas.height),
      (h = {}),
      (ve = null),
      (Ae = {}),
      (d = {}),
      (_ = new WeakMap()),
      (v = []),
      (b = null),
      (R = !1),
      (p = null),
      (l = null),
      (P = null),
      (A = null),
      (T = null),
      (O = null),
      (U = null),
      (I = new Oe(0, 0, 0)),
      (B = 0),
      (E = !1),
      (g = null),
      (w = null),
      (Y = null),
      (V = null),
      (K = null),
      it.set(0, 0, e.canvas.width, e.canvas.height),
      k.set(0, 0, e.canvas.width, e.canvas.height),
      r.reset(),
      o.reset(),
      s.reset());
  }
  return {
    buffers: { color: r, depth: o, stencil: s },
    enable: oe,
    disable: ge,
    bindFramebuffer: He,
    drawBuffers: Re,
    useProgram: Je,
    setBlending: M,
    setMaterial: lt,
    setFlipSided: ke,
    setCullFace: Ye,
    setLineWidth: pe,
    setPolygonOffset: Fe,
    setScissorTest: Se,
    activeTexture: we,
    bindTexture: at,
    unbindTexture: S,
    compressedTexImage2D: f,
    compressedTexImage3D: D,
    texImage2D: me,
    texImage3D: q,
    updateUBOMapping: Me,
    uniformBlockBinding: te,
    texStorage2D: ie,
    texStorage3D: de,
    texSubImage2D: H,
    texSubImage3D: X,
    compressedTexSubImage2D: F,
    compressedTexSubImage3D: he,
    scissor: se,
    viewport: xe,
    reset: Pe,
  };
}
function Ku(e, n, t, i, a, r, o) {
  const s = n.has("WEBGL_multisampled_render_to_texture")
      ? n.get("WEBGL_multisampled_render_to_texture")
      : null,
    c =
      typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    u = new je(),
    h = new WeakMap();
  let d;
  const _ = new WeakMap();
  let v = !1;
  try {
    v =
      typeof OffscreenCanvas < "u" &&
      new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function b(S, f) {
    return v ? new OffscreenCanvas(S, f) : Bo("canvas");
  }
  function R(S, f, D) {
    let H = 1;
    const X = at(S);
    if (
      ((X.width > D || X.height > D) && (H = D / Math.max(X.width, X.height)),
      H < 1)
    )
      if (
        (typeof HTMLImageElement < "u" && S instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && S instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && S instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && S instanceof VideoFrame)
      ) {
        const F = Math.floor(H * X.width),
          he = Math.floor(H * X.height);
        d === void 0 && (d = b(F, he));
        const ie = f ? b(F, he) : d;
        return (
          (ie.width = F),
          (ie.height = he),
          ie.getContext("2d").drawImage(S, 0, 0, F, he),
          console.warn(
            "THREE.WebGLRenderer: Texture has been resized from (" +
              X.width +
              "x" +
              X.height +
              ") to (" +
              F +
              "x" +
              he +
              ").",
          ),
          ie
        );
      } else
        return (
          "data" in S &&
            console.warn(
              "THREE.WebGLRenderer: Image in DataTexture is too big (" +
                X.width +
                "x" +
                X.height +
                ").",
            ),
          S
        );
    return S;
  }
  function p(S) {
    return S.generateMipmaps;
  }
  function l(S) {
    e.generateMipmap(S);
  }
  function P(S) {
    return S.isWebGLCubeRenderTarget
      ? e.TEXTURE_CUBE_MAP
      : S.isWebGL3DRenderTarget
        ? e.TEXTURE_3D
        : S.isWebGLArrayRenderTarget || S.isCompressedArrayTexture
          ? e.TEXTURE_2D_ARRAY
          : e.TEXTURE_2D;
  }
  function A(S, f, D, H, X = !1) {
    if (S !== null) {
      if (e[S] !== void 0) return e[S];
      console.warn(
        "THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" +
          S +
          "'",
      );
    }
    let F = f;
    if (
      (f === e.RED &&
        (D === e.FLOAT && (F = e.R32F),
        D === e.HALF_FLOAT && (F = e.R16F),
        D === e.UNSIGNED_BYTE && (F = e.R8)),
      f === e.RED_INTEGER &&
        (D === e.UNSIGNED_BYTE && (F = e.R8UI),
        D === e.UNSIGNED_SHORT && (F = e.R16UI),
        D === e.UNSIGNED_INT && (F = e.R32UI),
        D === e.BYTE && (F = e.R8I),
        D === e.SHORT && (F = e.R16I),
        D === e.INT && (F = e.R32I)),
      f === e.RG &&
        (D === e.FLOAT && (F = e.RG32F),
        D === e.HALF_FLOAT && (F = e.RG16F),
        D === e.UNSIGNED_BYTE && (F = e.RG8)),
      f === e.RG_INTEGER &&
        (D === e.UNSIGNED_BYTE && (F = e.RG8UI),
        D === e.UNSIGNED_SHORT && (F = e.RG16UI),
        D === e.UNSIGNED_INT && (F = e.RG32UI),
        D === e.BYTE && (F = e.RG8I),
        D === e.SHORT && (F = e.RG16I),
        D === e.INT && (F = e.RG32I)),
      f === e.RGB_INTEGER &&
        (D === e.UNSIGNED_BYTE && (F = e.RGB8UI),
        D === e.UNSIGNED_SHORT && (F = e.RGB16UI),
        D === e.UNSIGNED_INT && (F = e.RGB32UI),
        D === e.BYTE && (F = e.RGB8I),
        D === e.SHORT && (F = e.RGB16I),
        D === e.INT && (F = e.RGB32I)),
      f === e.RGBA_INTEGER &&
        (D === e.UNSIGNED_BYTE && (F = e.RGBA8UI),
        D === e.UNSIGNED_SHORT && (F = e.RGBA16UI),
        D === e.UNSIGNED_INT && (F = e.RGBA32UI),
        D === e.BYTE && (F = e.RGBA8I),
        D === e.SHORT && (F = e.RGBA16I),
        D === e.INT && (F = e.RGBA32I)),
      f === e.RGB && D === e.UNSIGNED_INT_5_9_9_9_REV && (F = e.RGB9_E5),
      f === e.RGBA)
    ) {
      const he = X ? aa : nt.getTransfer(H);
      (D === e.FLOAT && (F = e.RGBA32F),
        D === e.HALF_FLOAT && (F = e.RGBA16F),
        D === e.UNSIGNED_BYTE && (F = he === qe ? e.SRGB8_ALPHA8 : e.RGBA8),
        D === e.UNSIGNED_SHORT_4_4_4_4 && (F = e.RGBA4),
        D === e.UNSIGNED_SHORT_5_5_5_1 && (F = e.RGB5_A1));
    }
    return (
      (F === e.R16F ||
        F === e.R32F ||
        F === e.RG16F ||
        F === e.RG32F ||
        F === e.RGBA16F ||
        F === e.RGBA32F) &&
        n.get("EXT_color_buffer_float"),
      F
    );
  }
  function T(S, f) {
    let D;
    return (
      S
        ? f === null || f === mn || f === hn
          ? (D = e.DEPTH24_STENCIL8)
          : f === Kt
            ? (D = e.DEPTH32F_STENCIL8)
            : f === yn &&
              ((D = e.DEPTH24_STENCIL8),
              console.warn(
                "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
              ))
        : f === null || f === mn || f === hn
          ? (D = e.DEPTH_COMPONENT24)
          : f === Kt
            ? (D = e.DEPTH_COMPONENT32F)
            : f === yn && (D = e.DEPTH_COMPONENT16),
      D
    );
  }
  function O(S, f) {
    return p(S) === !0 ||
      (S.isFramebufferTexture && S.minFilter !== qt && S.minFilter !== Dt)
      ? Math.log2(Math.max(f.width, f.height)) + 1
      : S.mipmaps !== void 0 && S.mipmaps.length > 0
        ? S.mipmaps.length
        : S.isCompressedTexture && Array.isArray(S.image)
          ? f.mipmaps.length
          : 1;
  }
  function U(S) {
    const f = S.target;
    (f.removeEventListener("dispose", U),
      B(f),
      f.isVideoTexture && h.delete(f));
  }
  function I(S) {
    const f = S.target;
    (f.removeEventListener("dispose", I), g(f));
  }
  function B(S) {
    const f = i.get(S);
    if (f.__webglInit === void 0) return;
    const D = S.source,
      H = _.get(D);
    if (H) {
      const X = H[f.__cacheKey];
      (X.usedTimes--,
        X.usedTimes === 0 && E(S),
        Object.keys(H).length === 0 && _.delete(D));
    }
    i.remove(S);
  }
  function E(S) {
    const f = i.get(S);
    e.deleteTexture(f.__webglTexture);
    const D = S.source,
      H = _.get(D);
    (delete H[f.__cacheKey], o.memory.textures--);
  }
  function g(S) {
    const f = i.get(S);
    if (
      (S.depthTexture && (S.depthTexture.dispose(), i.remove(S.depthTexture)),
      S.isWebGLCubeRenderTarget)
    )
      for (let H = 0; H < 6; H++) {
        if (Array.isArray(f.__webglFramebuffer[H]))
          for (let X = 0; X < f.__webglFramebuffer[H].length; X++)
            e.deleteFramebuffer(f.__webglFramebuffer[H][X]);
        else e.deleteFramebuffer(f.__webglFramebuffer[H]);
        f.__webglDepthbuffer && e.deleteRenderbuffer(f.__webglDepthbuffer[H]);
      }
    else {
      if (Array.isArray(f.__webglFramebuffer))
        for (let H = 0; H < f.__webglFramebuffer.length; H++)
          e.deleteFramebuffer(f.__webglFramebuffer[H]);
      else e.deleteFramebuffer(f.__webglFramebuffer);
      if (
        (f.__webglDepthbuffer && e.deleteRenderbuffer(f.__webglDepthbuffer),
        f.__webglMultisampledFramebuffer &&
          e.deleteFramebuffer(f.__webglMultisampledFramebuffer),
        f.__webglColorRenderbuffer)
      )
        for (let H = 0; H < f.__webglColorRenderbuffer.length; H++)
          f.__webglColorRenderbuffer[H] &&
            e.deleteRenderbuffer(f.__webglColorRenderbuffer[H]);
      f.__webglDepthRenderbuffer &&
        e.deleteRenderbuffer(f.__webglDepthRenderbuffer);
    }
    const D = S.textures;
    for (let H = 0, X = D.length; H < X; H++) {
      const F = i.get(D[H]);
      (F.__webglTexture &&
        (e.deleteTexture(F.__webglTexture), o.memory.textures--),
        i.remove(D[H]));
    }
    i.remove(S);
  }
  let w = 0;
  function Y() {
    w = 0;
  }
  function V() {
    const S = w;
    return (
      S >= a.maxTextures &&
        console.warn(
          "THREE.WebGLTextures: Trying to use " +
            S +
            " texture units while this GPU supports only " +
            a.maxTextures,
        ),
      (w += 1),
      S
    );
  }
  function K(S) {
    const f = [];
    return (
      f.push(S.wrapS),
      f.push(S.wrapT),
      f.push(S.wrapR || 0),
      f.push(S.magFilter),
      f.push(S.minFilter),
      f.push(S.anisotropy),
      f.push(S.internalFormat),
      f.push(S.format),
      f.push(S.type),
      f.push(S.generateMipmaps),
      f.push(S.premultiplyAlpha),
      f.push(S.flipY),
      f.push(S.unpackAlignment),
      f.push(S.colorSpace),
      f.join()
    );
  }
  function Q(S, f) {
    const D = i.get(S);
    if (
      (S.isVideoTexture && Se(S),
      S.isRenderTargetTexture === !1 &&
        S.version > 0 &&
        D.__version !== S.version)
    ) {
      const H = S.image;
      if (H === null)
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but no image data found.",
        );
      else if (H.complete === !1)
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but image is incomplete",
        );
      else {
        _e(D, S, f);
        return;
      }
    }
    t.bindTexture(e.TEXTURE_2D, D.__webglTexture, e.TEXTURE0 + f);
  }
  function W(S, f) {
    const D = i.get(S);
    if (S.version > 0 && D.__version !== S.version) {
      _e(D, S, f);
      return;
    }
    t.bindTexture(e.TEXTURE_2D_ARRAY, D.__webglTexture, e.TEXTURE0 + f);
  }
  function ee(S, f) {
    const D = i.get(S);
    if (S.version > 0 && D.__version !== S.version) {
      _e(D, S, f);
      return;
    }
    t.bindTexture(e.TEXTURE_3D, D.__webglTexture, e.TEXTURE0 + f);
  }
  function G(S, f) {
    const D = i.get(S);
    if (S.version > 0 && D.__version !== S.version) {
      oe(D, S, f);
      return;
    }
    t.bindTexture(e.TEXTURE_CUBE_MAP, D.__webglTexture, e.TEXTURE0 + f);
  }
  const ve = { [In]: e.REPEAT, [Wr]: e.CLAMP_TO_EDGE, [zr]: e.MIRRORED_REPEAT },
    Ae = {
      [qt]: e.NEAREST,
      [Xr]: e.NEAREST_MIPMAP_NEAREST,
      [fn]: e.NEAREST_MIPMAP_LINEAR,
      [Dt]: e.LINEAR,
      [Cn]: e.LINEAR_MIPMAP_NEAREST,
      [Xt]: e.LINEAR_MIPMAP_LINEAR,
    },
    De = {
      [uo]: e.NEVER,
      [fo]: e.ALWAYS,
      [co]: e.LESS,
      [Kr]: e.LEQUAL,
      [lo]: e.EQUAL,
      [so]: e.GEQUAL,
      [oo]: e.GREATER,
      [ao]: e.NOTEQUAL,
    };
  function ze(S, f) {
    if (
      (f.type === Kt &&
        n.has("OES_texture_float_linear") === !1 &&
        (f.magFilter === Dt ||
          f.magFilter === Cn ||
          f.magFilter === fn ||
          f.magFilter === Xt ||
          f.minFilter === Dt ||
          f.minFilter === Cn ||
          f.minFilter === fn ||
          f.minFilter === Xt) &&
        console.warn(
          "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
        ),
      e.texParameteri(S, e.TEXTURE_WRAP_S, ve[f.wrapS]),
      e.texParameteri(S, e.TEXTURE_WRAP_T, ve[f.wrapT]),
      (S === e.TEXTURE_3D || S === e.TEXTURE_2D_ARRAY) &&
        e.texParameteri(S, e.TEXTURE_WRAP_R, ve[f.wrapR]),
      e.texParameteri(S, e.TEXTURE_MAG_FILTER, Ae[f.magFilter]),
      e.texParameteri(S, e.TEXTURE_MIN_FILTER, Ae[f.minFilter]),
      f.compareFunction &&
        (e.texParameteri(S, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE),
        e.texParameteri(S, e.TEXTURE_COMPARE_FUNC, De[f.compareFunction])),
      n.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        f.magFilter === qt ||
        (f.minFilter !== fn && f.minFilter !== Xt) ||
        (f.type === Kt && n.has("OES_texture_float_linear") === !1)
      )
        return;
      if (f.anisotropy > 1 || i.get(f).__currentAnisotropy) {
        const D = n.get("EXT_texture_filter_anisotropic");
        (e.texParameterf(
          S,
          D.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(f.anisotropy, a.getMaxAnisotropy()),
        ),
          (i.get(f).__currentAnisotropy = f.anisotropy));
      }
    }
  }
  function it(S, f) {
    let D = !1;
    S.__webglInit === void 0 &&
      ((S.__webglInit = !0), f.addEventListener("dispose", U));
    const H = f.source;
    let X = _.get(H);
    X === void 0 && ((X = {}), _.set(H, X));
    const F = K(f);
    if (F !== S.__cacheKey) {
      (X[F] === void 0 &&
        ((X[F] = { texture: e.createTexture(), usedTimes: 0 }),
        o.memory.textures++,
        (D = !0)),
        X[F].usedTimes++);
      const he = X[S.__cacheKey];
      (he !== void 0 &&
        (X[S.__cacheKey].usedTimes--, he.usedTimes === 0 && E(f)),
        (S.__cacheKey = F),
        (S.__webglTexture = X[F].texture));
    }
    return D;
  }
  function k(S, f, D) {
    return Math.floor(Math.floor(S / D) / f);
  }
  function J(S, f, D, H) {
    const F = S.updateRanges;
    if (F.length === 0)
      t.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, f.width, f.height, D, H, f.data);
    else {
      F.sort((q, se) => q.start - se.start);
      let he = 0;
      for (let q = 1; q < F.length; q++) {
        const se = F[he],
          xe = F[q],
          Me = se.start + se.count,
          te = k(xe.start, f.width, 4),
          Pe = k(se.start, f.width, 4);
        xe.start <= Me + 1 &&
        te === Pe &&
        k(xe.start + xe.count - 1, f.width, 4) === te
          ? (se.count = Math.max(se.count, xe.start + xe.count - se.start))
          : (++he, (F[he] = xe));
      }
      F.length = he + 1;
      const ie = e.getParameter(e.UNPACK_ROW_LENGTH),
        de = e.getParameter(e.UNPACK_SKIP_PIXELS),
        me = e.getParameter(e.UNPACK_SKIP_ROWS);
      e.pixelStorei(e.UNPACK_ROW_LENGTH, f.width);
      for (let q = 0, se = F.length; q < se; q++) {
        const xe = F[q],
          Me = Math.floor(xe.start / 4),
          te = Math.ceil(xe.count / 4),
          Pe = Me % f.width,
          x = Math.floor(Me / f.width),
          re = te,
          j = 1;
        (e.pixelStorei(e.UNPACK_SKIP_PIXELS, Pe),
          e.pixelStorei(e.UNPACK_SKIP_ROWS, x),
          t.texSubImage2D(e.TEXTURE_2D, 0, Pe, x, re, j, D, H, f.data));
      }
      (S.clearUpdateRanges(),
        e.pixelStorei(e.UNPACK_ROW_LENGTH, ie),
        e.pixelStorei(e.UNPACK_SKIP_PIXELS, de),
        e.pixelStorei(e.UNPACK_SKIP_ROWS, me));
    }
  }
  function _e(S, f, D) {
    let H = e.TEXTURE_2D;
    ((f.isDataArrayTexture || f.isCompressedArrayTexture) &&
      (H = e.TEXTURE_2D_ARRAY),
      f.isData3DTexture && (H = e.TEXTURE_3D));
    const X = it(S, f),
      F = f.source;
    t.bindTexture(H, S.__webglTexture, e.TEXTURE0 + D);
    const he = i.get(F);
    if (F.version !== he.__version || X === !0) {
      t.activeTexture(e.TEXTURE0 + D);
      const ie = nt.getPrimaries(nt.workingColorSpace),
        de = f.colorSpace === Qt ? null : nt.getPrimaries(f.colorSpace),
        me =
          f.colorSpace === Qt || ie === de ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
      (e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, f.flipY),
        e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, f.premultiplyAlpha),
        e.pixelStorei(e.UNPACK_ALIGNMENT, f.unpackAlignment),
        e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, me));
      let q = R(f.image, !1, a.maxTextureSize);
      q = we(f, q);
      const se = r.convert(f.format, f.colorSpace),
        xe = r.convert(f.type);
      let Me = A(f.internalFormat, se, xe, f.colorSpace, f.isVideoTexture);
      ze(H, f);
      let te;
      const Pe = f.mipmaps,
        x = f.isVideoTexture !== !0,
        re = he.__version === void 0 || X === !0,
        j = F.dataReady,
        ce = O(f, q);
      if (f.isDepthTexture)
        ((Me = T(f.format === Un, f.type)),
          re &&
            (x
              ? t.texStorage2D(e.TEXTURE_2D, 1, Me, q.width, q.height)
              : t.texImage2D(
                  e.TEXTURE_2D,
                  0,
                  Me,
                  q.width,
                  q.height,
                  0,
                  se,
                  xe,
                  null,
                )));
      else if (f.isDataTexture)
        if (Pe.length > 0) {
          x &&
            re &&
            t.texStorage2D(e.TEXTURE_2D, ce, Me, Pe[0].width, Pe[0].height);
          for (let $ = 0, z = Pe.length; $ < z; $++)
            ((te = Pe[$]),
              x
                ? j &&
                  t.texSubImage2D(
                    e.TEXTURE_2D,
                    $,
                    0,
                    0,
                    te.width,
                    te.height,
                    se,
                    xe,
                    te.data,
                  )
                : t.texImage2D(
                    e.TEXTURE_2D,
                    $,
                    Me,
                    te.width,
                    te.height,
                    0,
                    se,
                    xe,
                    te.data,
                  ));
          f.generateMipmaps = !1;
        } else
          x
            ? (re && t.texStorage2D(e.TEXTURE_2D, ce, Me, q.width, q.height),
              j && J(f, q, se, xe))
            : t.texImage2D(
                e.TEXTURE_2D,
                0,
                Me,
                q.width,
                q.height,
                0,
                se,
                xe,
                q.data,
              );
      else if (f.isCompressedTexture)
        if (f.isCompressedArrayTexture) {
          x &&
            re &&
            t.texStorage3D(
              e.TEXTURE_2D_ARRAY,
              ce,
              Me,
              Pe[0].width,
              Pe[0].height,
              q.depth,
            );
          for (let $ = 0, z = Pe.length; $ < z; $++)
            if (((te = Pe[$]), f.format !== Ut))
              if (se !== null)
                if (x) {
                  if (j)
                    if (f.layerUpdates.size > 0) {
                      const fe = rr(te.width, te.height, f.format, f.type);
                      for (const Le of f.layerUpdates) {
                        const $e = te.data.subarray(
                          (Le * fe) / te.data.BYTES_PER_ELEMENT,
                          ((Le + 1) * fe) / te.data.BYTES_PER_ELEMENT,
                        );
                        t.compressedTexSubImage3D(
                          e.TEXTURE_2D_ARRAY,
                          $,
                          0,
                          0,
                          Le,
                          te.width,
                          te.height,
                          1,
                          se,
                          $e,
                        );
                      }
                      f.clearLayerUpdates();
                    } else
                      t.compressedTexSubImage3D(
                        e.TEXTURE_2D_ARRAY,
                        $,
                        0,
                        0,
                        0,
                        te.width,
                        te.height,
                        q.depth,
                        se,
                        te.data,
                      );
                } else
                  t.compressedTexImage3D(
                    e.TEXTURE_2D_ARRAY,
                    $,
                    Me,
                    te.width,
                    te.height,
                    q.depth,
                    0,
                    te.data,
                    0,
                    0,
                  );
              else
                console.warn(
                  "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
            else
              x
                ? j &&
                  t.texSubImage3D(
                    e.TEXTURE_2D_ARRAY,
                    $,
                    0,
                    0,
                    0,
                    te.width,
                    te.height,
                    q.depth,
                    se,
                    xe,
                    te.data,
                  )
                : t.texImage3D(
                    e.TEXTURE_2D_ARRAY,
                    $,
                    Me,
                    te.width,
                    te.height,
                    q.depth,
                    0,
                    se,
                    xe,
                    te.data,
                  );
        } else {
          x &&
            re &&
            t.texStorage2D(e.TEXTURE_2D, ce, Me, Pe[0].width, Pe[0].height);
          for (let $ = 0, z = Pe.length; $ < z; $++)
            ((te = Pe[$]),
              f.format !== Ut
                ? se !== null
                  ? x
                    ? j &&
                      t.compressedTexSubImage2D(
                        e.TEXTURE_2D,
                        $,
                        0,
                        0,
                        te.width,
                        te.height,
                        se,
                        te.data,
                      )
                    : t.compressedTexImage2D(
                        e.TEXTURE_2D,
                        $,
                        Me,
                        te.width,
                        te.height,
                        0,
                        te.data,
                      )
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                    )
                : x
                  ? j &&
                    t.texSubImage2D(
                      e.TEXTURE_2D,
                      $,
                      0,
                      0,
                      te.width,
                      te.height,
                      se,
                      xe,
                      te.data,
                    )
                  : t.texImage2D(
                      e.TEXTURE_2D,
                      $,
                      Me,
                      te.width,
                      te.height,
                      0,
                      se,
                      xe,
                      te.data,
                    ));
        }
      else if (f.isDataArrayTexture)
        if (x) {
          if (
            (re &&
              t.texStorage3D(
                e.TEXTURE_2D_ARRAY,
                ce,
                Me,
                q.width,
                q.height,
                q.depth,
              ),
            j)
          )
            if (f.layerUpdates.size > 0) {
              const $ = rr(q.width, q.height, f.format, f.type);
              for (const z of f.layerUpdates) {
                const fe = q.data.subarray(
                  (z * $) / q.data.BYTES_PER_ELEMENT,
                  ((z + 1) * $) / q.data.BYTES_PER_ELEMENT,
                );
                t.texSubImage3D(
                  e.TEXTURE_2D_ARRAY,
                  0,
                  0,
                  0,
                  z,
                  q.width,
                  q.height,
                  1,
                  se,
                  xe,
                  fe,
                );
              }
              f.clearLayerUpdates();
            } else
              t.texSubImage3D(
                e.TEXTURE_2D_ARRAY,
                0,
                0,
                0,
                0,
                q.width,
                q.height,
                q.depth,
                se,
                xe,
                q.data,
              );
        } else
          t.texImage3D(
            e.TEXTURE_2D_ARRAY,
            0,
            Me,
            q.width,
            q.height,
            q.depth,
            0,
            se,
            xe,
            q.data,
          );
      else if (f.isData3DTexture)
        x
          ? (re &&
              t.texStorage3D(e.TEXTURE_3D, ce, Me, q.width, q.height, q.depth),
            j &&
              t.texSubImage3D(
                e.TEXTURE_3D,
                0,
                0,
                0,
                0,
                q.width,
                q.height,
                q.depth,
                se,
                xe,
                q.data,
              ))
          : t.texImage3D(
              e.TEXTURE_3D,
              0,
              Me,
              q.width,
              q.height,
              q.depth,
              0,
              se,
              xe,
              q.data,
            );
      else if (f.isFramebufferTexture) {
        if (re)
          if (x) t.texStorage2D(e.TEXTURE_2D, ce, Me, q.width, q.height);
          else {
            let $ = q.width,
              z = q.height;
            for (let fe = 0; fe < ce; fe++)
              (t.texImage2D(e.TEXTURE_2D, fe, Me, $, z, 0, se, xe, null),
                ($ >>= 1),
                (z >>= 1));
          }
      } else if (Pe.length > 0) {
        if (x && re) {
          const $ = at(Pe[0]);
          t.texStorage2D(e.TEXTURE_2D, ce, Me, $.width, $.height);
        }
        for (let $ = 0, z = Pe.length; $ < z; $++)
          ((te = Pe[$]),
            x
              ? j && t.texSubImage2D(e.TEXTURE_2D, $, 0, 0, se, xe, te)
              : t.texImage2D(e.TEXTURE_2D, $, Me, se, xe, te));
        f.generateMipmaps = !1;
      } else if (x) {
        if (re) {
          const $ = at(q);
          t.texStorage2D(e.TEXTURE_2D, ce, Me, $.width, $.height);
        }
        j && t.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, se, xe, q);
      } else t.texImage2D(e.TEXTURE_2D, 0, Me, se, xe, q);
      (p(f) && l(H), (he.__version = F.version), f.onUpdate && f.onUpdate(f));
    }
    S.__version = f.version;
  }
  function oe(S, f, D) {
    if (f.image.length !== 6) return;
    const H = it(S, f),
      X = f.source;
    t.bindTexture(e.TEXTURE_CUBE_MAP, S.__webglTexture, e.TEXTURE0 + D);
    const F = i.get(X);
    if (X.version !== F.__version || H === !0) {
      t.activeTexture(e.TEXTURE0 + D);
      const he = nt.getPrimaries(nt.workingColorSpace),
        ie = f.colorSpace === Qt ? null : nt.getPrimaries(f.colorSpace),
        de =
          f.colorSpace === Qt || he === ie ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
      (e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, f.flipY),
        e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, f.premultiplyAlpha),
        e.pixelStorei(e.UNPACK_ALIGNMENT, f.unpackAlignment),
        e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, de));
      const me = f.isCompressedTexture || f.image[0].isCompressedTexture,
        q = f.image[0] && f.image[0].isDataTexture,
        se = [];
      for (let z = 0; z < 6; z++)
        (!me && !q
          ? (se[z] = R(f.image[z], !0, a.maxCubemapSize))
          : (se[z] = q ? f.image[z].image : f.image[z]),
          (se[z] = we(f, se[z])));
      const xe = se[0],
        Me = r.convert(f.format, f.colorSpace),
        te = r.convert(f.type),
        Pe = A(f.internalFormat, Me, te, f.colorSpace),
        x = f.isVideoTexture !== !0,
        re = F.__version === void 0 || H === !0,
        j = X.dataReady;
      let ce = O(f, xe);
      ze(e.TEXTURE_CUBE_MAP, f);
      let $;
      if (me) {
        x &&
          re &&
          t.texStorage2D(e.TEXTURE_CUBE_MAP, ce, Pe, xe.width, xe.height);
        for (let z = 0; z < 6; z++) {
          $ = se[z].mipmaps;
          for (let fe = 0; fe < $.length; fe++) {
            const Le = $[fe];
            f.format !== Ut
              ? Me !== null
                ? x
                  ? j &&
                    t.compressedTexSubImage2D(
                      e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                      fe,
                      0,
                      0,
                      Le.width,
                      Le.height,
                      Me,
                      Le.data,
                    )
                  : t.compressedTexImage2D(
                      e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                      fe,
                      Pe,
                      Le.width,
                      Le.height,
                      0,
                      Le.data,
                    )
                : console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                  )
              : x
                ? j &&
                  t.texSubImage2D(
                    e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                    fe,
                    0,
                    0,
                    Le.width,
                    Le.height,
                    Me,
                    te,
                    Le.data,
                  )
                : t.texImage2D(
                    e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                    fe,
                    Pe,
                    Le.width,
                    Le.height,
                    0,
                    Me,
                    te,
                    Le.data,
                  );
          }
        }
      } else {
        if ((($ = f.mipmaps), x && re)) {
          $.length > 0 && ce++;
          const z = at(se[0]);
          t.texStorage2D(e.TEXTURE_CUBE_MAP, ce, Pe, z.width, z.height);
        }
        for (let z = 0; z < 6; z++)
          if (q) {
            x
              ? j &&
                t.texSubImage2D(
                  e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                  0,
                  0,
                  0,
                  se[z].width,
                  se[z].height,
                  Me,
                  te,
                  se[z].data,
                )
              : t.texImage2D(
                  e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                  0,
                  Pe,
                  se[z].width,
                  se[z].height,
                  0,
                  Me,
                  te,
                  se[z].data,
                );
            for (let fe = 0; fe < $.length; fe++) {
              const $e = $[fe].image[z].image;
              x
                ? j &&
                  t.texSubImage2D(
                    e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                    fe + 1,
                    0,
                    0,
                    $e.width,
                    $e.height,
                    Me,
                    te,
                    $e.data,
                  )
                : t.texImage2D(
                    e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                    fe + 1,
                    Pe,
                    $e.width,
                    $e.height,
                    0,
                    Me,
                    te,
                    $e.data,
                  );
            }
          } else {
            x
              ? j &&
                t.texSubImage2D(
                  e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                  0,
                  0,
                  0,
                  Me,
                  te,
                  se[z],
                )
              : t.texImage2D(
                  e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                  0,
                  Pe,
                  Me,
                  te,
                  se[z],
                );
            for (let fe = 0; fe < $.length; fe++) {
              const Le = $[fe];
              x
                ? j &&
                  t.texSubImage2D(
                    e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                    fe + 1,
                    0,
                    0,
                    Me,
                    te,
                    Le.image[z],
                  )
                : t.texImage2D(
                    e.TEXTURE_CUBE_MAP_POSITIVE_X + z,
                    fe + 1,
                    Pe,
                    Me,
                    te,
                    Le.image[z],
                  );
            }
          }
      }
      (p(f) && l(e.TEXTURE_CUBE_MAP),
        (F.__version = X.version),
        f.onUpdate && f.onUpdate(f));
    }
    S.__version = f.version;
  }
  function ge(S, f, D, H, X, F) {
    const he = r.convert(D.format, D.colorSpace),
      ie = r.convert(D.type),
      de = A(D.internalFormat, he, ie, D.colorSpace),
      me = i.get(f),
      q = i.get(D);
    if (((q.__renderTarget = f), !me.__hasExternalTextures)) {
      const se = Math.max(1, f.width >> F),
        xe = Math.max(1, f.height >> F);
      X === e.TEXTURE_3D || X === e.TEXTURE_2D_ARRAY
        ? t.texImage3D(X, F, de, se, xe, f.depth, 0, he, ie, null)
        : t.texImage2D(X, F, de, se, xe, 0, he, ie, null);
    }
    (t.bindFramebuffer(e.FRAMEBUFFER, S),
      Fe(f)
        ? s.framebufferTexture2DMultisampleEXT(
            e.FRAMEBUFFER,
            H,
            X,
            q.__webglTexture,
            0,
            pe(f),
          )
        : (X === e.TEXTURE_2D ||
            (X >= e.TEXTURE_CUBE_MAP_POSITIVE_X &&
              X <= e.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          e.framebufferTexture2D(e.FRAMEBUFFER, H, X, q.__webglTexture, F),
      t.bindFramebuffer(e.FRAMEBUFFER, null));
  }
  function He(S, f, D) {
    if ((e.bindRenderbuffer(e.RENDERBUFFER, S), f.depthBuffer)) {
      const H = f.depthTexture,
        X = H && H.isDepthTexture ? H.type : null,
        F = T(f.stencilBuffer, X),
        he = f.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT,
        ie = pe(f);
      (Fe(f)
        ? s.renderbufferStorageMultisampleEXT(
            e.RENDERBUFFER,
            ie,
            F,
            f.width,
            f.height,
          )
        : D
          ? e.renderbufferStorageMultisample(
              e.RENDERBUFFER,
              ie,
              F,
              f.width,
              f.height,
            )
          : e.renderbufferStorage(e.RENDERBUFFER, F, f.width, f.height),
        e.framebufferRenderbuffer(e.FRAMEBUFFER, he, e.RENDERBUFFER, S));
    } else {
      const H = f.textures;
      for (let X = 0; X < H.length; X++) {
        const F = H[X],
          he = r.convert(F.format, F.colorSpace),
          ie = r.convert(F.type),
          de = A(F.internalFormat, he, ie, F.colorSpace),
          me = pe(f);
        D && Fe(f) === !1
          ? e.renderbufferStorageMultisample(
              e.RENDERBUFFER,
              me,
              de,
              f.width,
              f.height,
            )
          : Fe(f)
            ? s.renderbufferStorageMultisampleEXT(
                e.RENDERBUFFER,
                me,
                de,
                f.width,
                f.height,
              )
            : e.renderbufferStorage(e.RENDERBUFFER, de, f.width, f.height);
      }
    }
    e.bindRenderbuffer(e.RENDERBUFFER, null);
  }
  function Re(S, f) {
    if (f && f.isWebGLCubeRenderTarget)
      throw new Error(
        "Depth Texture with cube render targets is not supported",
      );
    if (
      (t.bindFramebuffer(e.FRAMEBUFFER, S),
      !(f.depthTexture && f.depthTexture.isDepthTexture))
    )
      throw new Error(
        "renderTarget.depthTexture must be an instance of THREE.DepthTexture",
      );
    const H = i.get(f.depthTexture);
    ((H.__renderTarget = f),
      (!H.__webglTexture ||
        f.depthTexture.image.width !== f.width ||
        f.depthTexture.image.height !== f.height) &&
        ((f.depthTexture.image.width = f.width),
        (f.depthTexture.image.height = f.height),
        (f.depthTexture.needsUpdate = !0)),
      Q(f.depthTexture, 0));
    const X = H.__webglTexture,
      F = pe(f);
    if (f.depthTexture.format === gi)
      Fe(f)
        ? s.framebufferTexture2DMultisampleEXT(
            e.FRAMEBUFFER,
            e.DEPTH_ATTACHMENT,
            e.TEXTURE_2D,
            X,
            0,
            F,
          )
        : e.framebufferTexture2D(
            e.FRAMEBUFFER,
            e.DEPTH_ATTACHMENT,
            e.TEXTURE_2D,
            X,
            0,
          );
    else if (f.depthTexture.format === Un)
      Fe(f)
        ? s.framebufferTexture2DMultisampleEXT(
            e.FRAMEBUFFER,
            e.DEPTH_STENCIL_ATTACHMENT,
            e.TEXTURE_2D,
            X,
            0,
            F,
          )
        : e.framebufferTexture2D(
            e.FRAMEBUFFER,
            e.DEPTH_STENCIL_ATTACHMENT,
            e.TEXTURE_2D,
            X,
            0,
          );
    else throw new Error("Unknown depthTexture format");
  }
  function Je(S) {
    const f = i.get(S),
      D = S.isWebGLCubeRenderTarget === !0;
    if (f.__boundDepthTexture !== S.depthTexture) {
      const H = S.depthTexture;
      if ((f.__depthDisposeCallback && f.__depthDisposeCallback(), H)) {
        const X = () => {
          (delete f.__boundDepthTexture,
            delete f.__depthDisposeCallback,
            H.removeEventListener("dispose", X));
        };
        (H.addEventListener("dispose", X), (f.__depthDisposeCallback = X));
      }
      f.__boundDepthTexture = H;
    }
    if (S.depthTexture && !f.__autoAllocateDepthBuffer) {
      if (D)
        throw new Error(
          "target.depthTexture not supported in Cube render targets",
        );
      const H = S.texture.mipmaps;
      H && H.length > 0
        ? Re(f.__webglFramebuffer[0], S)
        : Re(f.__webglFramebuffer, S);
    } else if (D) {
      f.__webglDepthbuffer = [];
      for (let H = 0; H < 6; H++)
        if (
          (t.bindFramebuffer(e.FRAMEBUFFER, f.__webglFramebuffer[H]),
          f.__webglDepthbuffer[H] === void 0)
        )
          ((f.__webglDepthbuffer[H] = e.createRenderbuffer()),
            He(f.__webglDepthbuffer[H], S, !1));
        else {
          const X = S.stencilBuffer
              ? e.DEPTH_STENCIL_ATTACHMENT
              : e.DEPTH_ATTACHMENT,
            F = f.__webglDepthbuffer[H];
          (e.bindRenderbuffer(e.RENDERBUFFER, F),
            e.framebufferRenderbuffer(e.FRAMEBUFFER, X, e.RENDERBUFFER, F));
        }
    } else {
      const H = S.texture.mipmaps;
      if (
        (H && H.length > 0
          ? t.bindFramebuffer(e.FRAMEBUFFER, f.__webglFramebuffer[0])
          : t.bindFramebuffer(e.FRAMEBUFFER, f.__webglFramebuffer),
        f.__webglDepthbuffer === void 0)
      )
        ((f.__webglDepthbuffer = e.createRenderbuffer()),
          He(f.__webglDepthbuffer, S, !1));
      else {
        const X = S.stencilBuffer
            ? e.DEPTH_STENCIL_ATTACHMENT
            : e.DEPTH_ATTACHMENT,
          F = f.__webglDepthbuffer;
        (e.bindRenderbuffer(e.RENDERBUFFER, F),
          e.framebufferRenderbuffer(e.FRAMEBUFFER, X, e.RENDERBUFFER, F));
      }
    }
    t.bindFramebuffer(e.FRAMEBUFFER, null);
  }
  function et(S, f, D) {
    const H = i.get(S);
    (f !== void 0 &&
      ge(
        H.__webglFramebuffer,
        S,
        S.texture,
        e.COLOR_ATTACHMENT0,
        e.TEXTURE_2D,
        0,
      ),
      D !== void 0 && Je(S));
  }
  function Ve(S) {
    const f = S.texture,
      D = i.get(S),
      H = i.get(f);
    S.addEventListener("dispose", I);
    const X = S.textures,
      F = S.isWebGLCubeRenderTarget === !0,
      he = X.length > 1;
    if (
      (he ||
        (H.__webglTexture === void 0 && (H.__webglTexture = e.createTexture()),
        (H.__version = f.version),
        o.memory.textures++),
      F)
    ) {
      D.__webglFramebuffer = [];
      for (let ie = 0; ie < 6; ie++)
        if (f.mipmaps && f.mipmaps.length > 0) {
          D.__webglFramebuffer[ie] = [];
          for (let de = 0; de < f.mipmaps.length; de++)
            D.__webglFramebuffer[ie][de] = e.createFramebuffer();
        } else D.__webglFramebuffer[ie] = e.createFramebuffer();
    } else {
      if (f.mipmaps && f.mipmaps.length > 0) {
        D.__webglFramebuffer = [];
        for (let ie = 0; ie < f.mipmaps.length; ie++)
          D.__webglFramebuffer[ie] = e.createFramebuffer();
      } else D.__webglFramebuffer = e.createFramebuffer();
      if (he)
        for (let ie = 0, de = X.length; ie < de; ie++) {
          const me = i.get(X[ie]);
          me.__webglTexture === void 0 &&
            ((me.__webglTexture = e.createTexture()), o.memory.textures++);
        }
      if (S.samples > 0 && Fe(S) === !1) {
        ((D.__webglMultisampledFramebuffer = e.createFramebuffer()),
          (D.__webglColorRenderbuffer = []),
          t.bindFramebuffer(e.FRAMEBUFFER, D.__webglMultisampledFramebuffer));
        for (let ie = 0; ie < X.length; ie++) {
          const de = X[ie];
          ((D.__webglColorRenderbuffer[ie] = e.createRenderbuffer()),
            e.bindRenderbuffer(e.RENDERBUFFER, D.__webglColorRenderbuffer[ie]));
          const me = r.convert(de.format, de.colorSpace),
            q = r.convert(de.type),
            se = A(
              de.internalFormat,
              me,
              q,
              de.colorSpace,
              S.isXRRenderTarget === !0,
            ),
            xe = pe(S);
          (e.renderbufferStorageMultisample(
            e.RENDERBUFFER,
            xe,
            se,
            S.width,
            S.height,
          ),
            e.framebufferRenderbuffer(
              e.FRAMEBUFFER,
              e.COLOR_ATTACHMENT0 + ie,
              e.RENDERBUFFER,
              D.__webglColorRenderbuffer[ie],
            ));
        }
        (e.bindRenderbuffer(e.RENDERBUFFER, null),
          S.depthBuffer &&
            ((D.__webglDepthRenderbuffer = e.createRenderbuffer()),
            He(D.__webglDepthRenderbuffer, S, !0)),
          t.bindFramebuffer(e.FRAMEBUFFER, null));
      }
    }
    if (F) {
      (t.bindTexture(e.TEXTURE_CUBE_MAP, H.__webglTexture),
        ze(e.TEXTURE_CUBE_MAP, f));
      for (let ie = 0; ie < 6; ie++)
        if (f.mipmaps && f.mipmaps.length > 0)
          for (let de = 0; de < f.mipmaps.length; de++)
            ge(
              D.__webglFramebuffer[ie][de],
              S,
              f,
              e.COLOR_ATTACHMENT0,
              e.TEXTURE_CUBE_MAP_POSITIVE_X + ie,
              de,
            );
        else
          ge(
            D.__webglFramebuffer[ie],
            S,
            f,
            e.COLOR_ATTACHMENT0,
            e.TEXTURE_CUBE_MAP_POSITIVE_X + ie,
            0,
          );
      (p(f) && l(e.TEXTURE_CUBE_MAP), t.unbindTexture());
    } else if (he) {
      for (let ie = 0, de = X.length; ie < de; ie++) {
        const me = X[ie],
          q = i.get(me);
        (t.bindTexture(e.TEXTURE_2D, q.__webglTexture),
          ze(e.TEXTURE_2D, me),
          ge(
            D.__webglFramebuffer,
            S,
            me,
            e.COLOR_ATTACHMENT0 + ie,
            e.TEXTURE_2D,
            0,
          ),
          p(me) && l(e.TEXTURE_2D));
      }
      t.unbindTexture();
    } else {
      let ie = e.TEXTURE_2D;
      if (
        ((S.isWebGL3DRenderTarget || S.isWebGLArrayRenderTarget) &&
          (ie = S.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY),
        t.bindTexture(ie, H.__webglTexture),
        ze(ie, f),
        f.mipmaps && f.mipmaps.length > 0)
      )
        for (let de = 0; de < f.mipmaps.length; de++)
          ge(D.__webglFramebuffer[de], S, f, e.COLOR_ATTACHMENT0, ie, de);
      else ge(D.__webglFramebuffer, S, f, e.COLOR_ATTACHMENT0, ie, 0);
      (p(f) && l(ie), t.unbindTexture());
    }
    S.depthBuffer && Je(S);
  }
  function M(S) {
    const f = S.textures;
    for (let D = 0, H = f.length; D < H; D++) {
      const X = f[D];
      if (p(X)) {
        const F = P(S),
          he = i.get(X).__webglTexture;
        (t.bindTexture(F, he), l(F), t.unbindTexture());
      }
    }
  }
  const lt = [],
    ke = [];
  function Ye(S) {
    if (S.samples > 0) {
      if (Fe(S) === !1) {
        const f = S.textures,
          D = S.width,
          H = S.height;
        let X = e.COLOR_BUFFER_BIT;
        const F = S.stencilBuffer
            ? e.DEPTH_STENCIL_ATTACHMENT
            : e.DEPTH_ATTACHMENT,
          he = i.get(S),
          ie = f.length > 1;
        if (ie)
          for (let me = 0; me < f.length; me++)
            (t.bindFramebuffer(
              e.FRAMEBUFFER,
              he.__webglMultisampledFramebuffer,
            ),
              e.framebufferRenderbuffer(
                e.FRAMEBUFFER,
                e.COLOR_ATTACHMENT0 + me,
                e.RENDERBUFFER,
                null,
              ),
              t.bindFramebuffer(e.FRAMEBUFFER, he.__webglFramebuffer),
              e.framebufferTexture2D(
                e.DRAW_FRAMEBUFFER,
                e.COLOR_ATTACHMENT0 + me,
                e.TEXTURE_2D,
                null,
                0,
              ));
        t.bindFramebuffer(
          e.READ_FRAMEBUFFER,
          he.__webglMultisampledFramebuffer,
        );
        const de = S.texture.mipmaps;
        de && de.length > 0
          ? t.bindFramebuffer(e.DRAW_FRAMEBUFFER, he.__webglFramebuffer[0])
          : t.bindFramebuffer(e.DRAW_FRAMEBUFFER, he.__webglFramebuffer);
        for (let me = 0; me < f.length; me++) {
          if (
            (S.resolveDepthBuffer &&
              (S.depthBuffer && (X |= e.DEPTH_BUFFER_BIT),
              S.stencilBuffer &&
                S.resolveStencilBuffer &&
                (X |= e.STENCIL_BUFFER_BIT)),
            ie)
          ) {
            e.framebufferRenderbuffer(
              e.READ_FRAMEBUFFER,
              e.COLOR_ATTACHMENT0,
              e.RENDERBUFFER,
              he.__webglColorRenderbuffer[me],
            );
            const q = i.get(f[me]).__webglTexture;
            e.framebufferTexture2D(
              e.DRAW_FRAMEBUFFER,
              e.COLOR_ATTACHMENT0,
              e.TEXTURE_2D,
              q,
              0,
            );
          }
          (e.blitFramebuffer(0, 0, D, H, 0, 0, D, H, X, e.NEAREST),
            c === !0 &&
              ((lt.length = 0),
              (ke.length = 0),
              lt.push(e.COLOR_ATTACHMENT0 + me),
              S.depthBuffer &&
                S.resolveDepthBuffer === !1 &&
                (lt.push(F),
                ke.push(F),
                e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, ke)),
              e.invalidateFramebuffer(e.READ_FRAMEBUFFER, lt)));
        }
        if (
          (t.bindFramebuffer(e.READ_FRAMEBUFFER, null),
          t.bindFramebuffer(e.DRAW_FRAMEBUFFER, null),
          ie)
        )
          for (let me = 0; me < f.length; me++) {
            (t.bindFramebuffer(
              e.FRAMEBUFFER,
              he.__webglMultisampledFramebuffer,
            ),
              e.framebufferRenderbuffer(
                e.FRAMEBUFFER,
                e.COLOR_ATTACHMENT0 + me,
                e.RENDERBUFFER,
                he.__webglColorRenderbuffer[me],
              ));
            const q = i.get(f[me]).__webglTexture;
            (t.bindFramebuffer(e.FRAMEBUFFER, he.__webglFramebuffer),
              e.framebufferTexture2D(
                e.DRAW_FRAMEBUFFER,
                e.COLOR_ATTACHMENT0 + me,
                e.TEXTURE_2D,
                q,
                0,
              ));
          }
        t.bindFramebuffer(
          e.DRAW_FRAMEBUFFER,
          he.__webglMultisampledFramebuffer,
        );
      } else if (S.depthBuffer && S.resolveDepthBuffer === !1 && c) {
        const f = S.stencilBuffer
          ? e.DEPTH_STENCIL_ATTACHMENT
          : e.DEPTH_ATTACHMENT;
        e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, [f]);
      }
    }
  }
  function pe(S) {
    return Math.min(a.maxSamples, S.samples);
  }
  function Fe(S) {
    const f = i.get(S);
    return (
      S.samples > 0 &&
      n.has("WEBGL_multisampled_render_to_texture") === !0 &&
      f.__useRenderToTexture !== !1
    );
  }
  function Se(S) {
    const f = o.render.frame;
    h.get(S) !== f && (h.set(S, f), S.update());
  }
  function we(S, f) {
    const D = S.colorSpace,
      H = S.format,
      X = S.type;
    return (
      S.isCompressedTexture === !0 ||
        S.isVideoTexture === !0 ||
        (D !== _t &&
          D !== Qt &&
          (nt.getTransfer(D) === qe
            ? (H !== Ut || X !== jt) &&
              console.warn(
                "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
              )
            : console.error(
                "THREE.WebGLTextures: Unsupported texture color space:",
                D,
              ))),
      f
    );
  }
  function at(S) {
    return (
      typeof HTMLImageElement < "u" && S instanceof HTMLImageElement
        ? ((u.width = S.naturalWidth || S.width),
          (u.height = S.naturalHeight || S.height))
        : typeof VideoFrame < "u" && S instanceof VideoFrame
          ? ((u.width = S.displayWidth), (u.height = S.displayHeight))
          : ((u.width = S.width), (u.height = S.height)),
      u
    );
  }
  ((this.allocateTextureUnit = V),
    (this.resetTextureUnits = Y),
    (this.setTexture2D = Q),
    (this.setTexture2DArray = W),
    (this.setTexture3D = ee),
    (this.setTextureCube = G),
    (this.rebindTextures = et),
    (this.setupRenderTarget = Ve),
    (this.updateRenderTargetMipmap = M),
    (this.updateMultisampleRenderTarget = Ye),
    (this.setupDepthRenderbuffer = Je),
    (this.setupFrameBufferTexture = ge),
    (this.useMultisampledRTT = Fe));
}
function Yu(e, n) {
  function t(i, a = Qt) {
    let r;
    const o = nt.getTransfer(a);
    if (i === jt) return e.UNSIGNED_BYTE;
    if (i === qr) return e.UNSIGNED_SHORT_4_4_4_4;
    if (i === jr) return e.UNSIGNED_SHORT_5_5_5_1;
    if (i === go) return e.UNSIGNED_INT_5_9_9_9_REV;
    if (i === vo) return e.BYTE;
    if (i === Eo) return e.SHORT;
    if (i === yn) return e.UNSIGNED_SHORT;
    if (i === Zr) return e.INT;
    if (i === mn) return e.UNSIGNED_INT;
    if (i === Kt) return e.FLOAT;
    if (i === Nt) return e.HALF_FLOAT;
    if (i === So) return e.ALPHA;
    if (i === To) return e.RGB;
    if (i === Ut) return e.RGBA;
    if (i === gi) return e.DEPTH_COMPONENT;
    if (i === Un) return e.DEPTH_STENCIL;
    if (i === Mo) return e.RED;
    if (i === Qr) return e.RED_INTEGER;
    if (i === xo) return e.RG;
    if (i === Jr) return e.RG_INTEGER;
    if (i === ea) return e.RGBA_INTEGER;
    if (i === Vn || i === kn || i === zn || i === Wn)
      if (o === qe)
        if (((r = n.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
          if (i === Vn) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (i === kn) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (i === zn) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (i === Wn) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((r = n.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
        if (i === Vn) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (i === kn) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (i === zn) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (i === Wn) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (i === Pi || i === Li || i === wi || i === Ui)
      if (((r = n.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
        if (i === Pi) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (i === Li) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (i === wi) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (i === Ui) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (i === Di || i === Ii || i === yi)
      if (((r = n.get("WEBGL_compressed_texture_etc")), r !== null)) {
        if (i === Di || i === Ii)
          return o === qe ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (i === yi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC
            : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
    if (
      i === Ni ||
      i === Oi ||
      i === Fi ||
      i === Bi ||
      i === Gi ||
      i === Hi ||
      i === Vi ||
      i === ki ||
      i === zi ||
      i === Wi ||
      i === Xi ||
      i === Ki ||
      i === Yi ||
      i === qi
    )
      if (((r = n.get("WEBGL_compressed_texture_astc")), r !== null)) {
        if (i === Ni)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR
            : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (i === Oi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR
            : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (i === Fi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR
            : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (i === Bi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR
            : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (i === Gi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR
            : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (i === Hi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR
            : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (i === Vi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR
            : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (i === ki)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR
            : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (i === zi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
            : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (i === Wi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
            : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (i === Xi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
            : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (i === Ki)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
            : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (i === Yi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
            : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (i === qi)
          return o === qe
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
            : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (i === Xn || i === ji || i === $i)
      if (((r = n.get("EXT_texture_compression_bptc")), r !== null)) {
        if (i === Xn)
          return o === qe
            ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
            : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (i === ji) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (i === $i) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (i === Ao || i === Zi || i === Qi || i === Ji)
      if (((r = n.get("EXT_texture_compression_rgtc")), r !== null)) {
        if (i === Xn) return r.COMPRESSED_RED_RGTC1_EXT;
        if (i === Zi) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (i === Qi) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (i === Ji) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return i === hn ? e.UNSIGNED_INT_24_8 : e[i] !== void 0 ? e[i] : null;
  }
  return { convert: t };
}
const qu = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  ju = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class $u {
  constructor() {
    ((this.texture = null),
      (this.mesh = null),
      (this.depthNear = 0),
      (this.depthFar = 0));
  }
  init(n, t, i) {
    if (this.texture === null) {
      const a = new Nn(),
        r = n.properties.get(a);
      ((r.__webglTexture = t.texture),
        (t.depthNear !== i.depthNear || t.depthFar !== i.depthFar) &&
          ((this.depthNear = t.depthNear), (this.depthFar = t.depthFar)),
        (this.texture = a));
    }
  }
  getMesh(n) {
    if (this.texture !== null && this.mesh === null) {
      const t = n.cameras[0].viewport,
        i = new mt({
          vertexShader: qu,
          fragmentShader: ju,
          uniforms: {
            depthColor: { value: this.texture },
            depthWidth: { value: t.z },
            depthHeight: { value: t.w },
          },
        });
      this.mesh = new At(new $r(20, 20), i);
    }
    return this.mesh;
  }
  reset() {
    ((this.texture = null), (this.mesh = null));
  }
  getDepthTexture() {
    return this.texture;
  }
}
class Zu extends Ga {
  constructor(n, t) {
    super();
    const i = this;
    let a = null,
      r = 1,
      o = null,
      s = "local-floor",
      c = 1,
      u = null,
      h = null,
      d = null,
      _ = null,
      v = null,
      b = null;
    const R = new $u(),
      p = t.getContextAttributes();
    let l = null,
      P = null;
    const A = [],
      T = [],
      O = new je();
    let U = null;
    const I = new dn();
    I.viewport = new dt();
    const B = new dn();
    B.viewport = new dt();
    const E = [I, B],
      g = new Ha();
    let w = null,
      Y = null;
    ((this.cameraAutoUpdate = !0),
      (this.enabled = !1),
      (this.isPresenting = !1),
      (this.getController = function (k) {
        let J = A[k];
        return (
          J === void 0 && ((J = new Hn()), (A[k] = J)),
          J.getTargetRaySpace()
        );
      }),
      (this.getControllerGrip = function (k) {
        let J = A[k];
        return (J === void 0 && ((J = new Hn()), (A[k] = J)), J.getGripSpace());
      }),
      (this.getHand = function (k) {
        let J = A[k];
        return (J === void 0 && ((J = new Hn()), (A[k] = J)), J.getHandSpace());
      }));
    function V(k) {
      const J = T.indexOf(k.inputSource);
      if (J === -1) return;
      const _e = A[J];
      _e !== void 0 &&
        (_e.update(k.inputSource, k.frame, u || o),
        _e.dispatchEvent({ type: k.type, data: k.inputSource }));
    }
    function K() {
      (a.removeEventListener("select", V),
        a.removeEventListener("selectstart", V),
        a.removeEventListener("selectend", V),
        a.removeEventListener("squeeze", V),
        a.removeEventListener("squeezestart", V),
        a.removeEventListener("squeezeend", V),
        a.removeEventListener("end", K),
        a.removeEventListener("inputsourceschange", Q));
      for (let k = 0; k < A.length; k++) {
        const J = T[k];
        J !== null && ((T[k] = null), A[k].disconnect(J));
      }
      ((w = null),
        (Y = null),
        R.reset(),
        n.setRenderTarget(l),
        (v = null),
        (_ = null),
        (d = null),
        (a = null),
        (P = null),
        it.stop(),
        (i.isPresenting = !1),
        n.setPixelRatio(U),
        n.setSize(O.width, O.height, !1),
        i.dispatchEvent({ type: "sessionend" }));
    }
    ((this.setFramebufferScaleFactor = function (k) {
      ((r = k),
        i.isPresenting === !0 &&
          console.warn(
            "THREE.WebXRManager: Cannot change framebuffer scale while presenting.",
          ));
    }),
      (this.setReferenceSpaceType = function (k) {
        ((s = k),
          i.isPresenting === !0 &&
            console.warn(
              "THREE.WebXRManager: Cannot change reference space type while presenting.",
            ));
      }),
      (this.getReferenceSpace = function () {
        return u || o;
      }),
      (this.setReferenceSpace = function (k) {
        u = k;
      }),
      (this.getBaseLayer = function () {
        return _ !== null ? _ : v;
      }),
      (this.getBinding = function () {
        return d;
      }),
      (this.getFrame = function () {
        return b;
      }),
      (this.getSession = function () {
        return a;
      }),
      (this.setSession = async function (k) {
        if (((a = k), a !== null)) {
          if (
            ((l = n.getRenderTarget()),
            a.addEventListener("select", V),
            a.addEventListener("selectstart", V),
            a.addEventListener("selectend", V),
            a.addEventListener("squeeze", V),
            a.addEventListener("squeezestart", V),
            a.addEventListener("squeezeend", V),
            a.addEventListener("end", K),
            a.addEventListener("inputsourceschange", Q),
            p.xrCompatible !== !0 && (await t.makeXRCompatible()),
            (U = n.getPixelRatio()),
            n.getSize(O),
            typeof XRWebGLBinding < "u" &&
              "createProjectionLayer" in XRWebGLBinding.prototype)
          ) {
            let _e = null,
              oe = null,
              ge = null;
            p.depth &&
              ((ge = p.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24),
              (_e = p.stencil ? Un : gi),
              (oe = p.stencil ? hn : mn));
            const He = {
              colorFormat: t.RGBA8,
              depthFormat: ge,
              scaleFactor: r,
            };
            ((d = new XRWebGLBinding(a, t)),
              (_ = d.createProjectionLayer(He)),
              a.updateRenderState({ layers: [_] }),
              n.setPixelRatio(1),
              n.setSize(_.textureWidth, _.textureHeight, !1),
              (P = new Rt(_.textureWidth, _.textureHeight, {
                format: Ut,
                type: jt,
                depthTexture: new kr(
                  _.textureWidth,
                  _.textureHeight,
                  oe,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  _e,
                ),
                stencilBuffer: p.stencil,
                colorSpace: n.outputColorSpace,
                samples: p.antialias ? 4 : 0,
                resolveDepthBuffer: _.ignoreDepthValues === !1,
                resolveStencilBuffer: _.ignoreDepthValues === !1,
              })));
          } else {
            const _e = {
              antialias: p.antialias,
              alpha: !0,
              depth: p.depth,
              stencil: p.stencil,
              framebufferScaleFactor: r,
            };
            ((v = new XRWebGLLayer(a, t, _e)),
              a.updateRenderState({ baseLayer: v }),
              n.setPixelRatio(1),
              n.setSize(v.framebufferWidth, v.framebufferHeight, !1),
              (P = new Rt(v.framebufferWidth, v.framebufferHeight, {
                format: Ut,
                type: jt,
                colorSpace: n.outputColorSpace,
                stencilBuffer: p.stencil,
                resolveDepthBuffer: v.ignoreDepthValues === !1,
                resolveStencilBuffer: v.ignoreDepthValues === !1,
              })));
          }
          ((P.isXRRenderTarget = !0),
            this.setFoveation(c),
            (u = null),
            (o = await a.requestReferenceSpace(s)),
            it.setContext(a),
            it.start(),
            (i.isPresenting = !0),
            i.dispatchEvent({ type: "sessionstart" }));
        }
      }),
      (this.getEnvironmentBlendMode = function () {
        if (a !== null) return a.environmentBlendMode;
      }),
      (this.getDepthTexture = function () {
        return R.getDepthTexture();
      }));
    function Q(k) {
      for (let J = 0; J < k.removed.length; J++) {
        const _e = k.removed[J],
          oe = T.indexOf(_e);
        oe >= 0 && ((T[oe] = null), A[oe].disconnect(_e));
      }
      for (let J = 0; J < k.added.length; J++) {
        const _e = k.added[J];
        let oe = T.indexOf(_e);
        if (oe === -1) {
          for (let He = 0; He < A.length; He++)
            if (He >= T.length) {
              (T.push(_e), (oe = He));
              break;
            } else if (T[He] === null) {
              ((T[He] = _e), (oe = He));
              break;
            }
          if (oe === -1) break;
        }
        const ge = A[oe];
        ge && ge.connect(_e);
      }
    }
    const W = new Ie(),
      ee = new Ie();
    function G(k, J, _e) {
      (W.setFromMatrixPosition(J.matrixWorld),
        ee.setFromMatrixPosition(_e.matrixWorld));
      const oe = W.distanceTo(ee),
        ge = J.projectionMatrix.elements,
        He = _e.projectionMatrix.elements,
        Re = ge[14] / (ge[10] - 1),
        Je = ge[14] / (ge[10] + 1),
        et = (ge[9] + 1) / ge[5],
        Ve = (ge[9] - 1) / ge[5],
        M = (ge[8] - 1) / ge[0],
        lt = (He[8] + 1) / He[0],
        ke = Re * M,
        Ye = Re * lt,
        pe = oe / (-M + lt),
        Fe = pe * -M;
      if (
        (J.matrixWorld.decompose(k.position, k.quaternion, k.scale),
        k.translateX(Fe),
        k.translateZ(pe),
        k.matrixWorld.compose(k.position, k.quaternion, k.scale),
        k.matrixWorldInverse.copy(k.matrixWorld).invert(),
        ge[10] === -1)
      )
        (k.projectionMatrix.copy(J.projectionMatrix),
          k.projectionMatrixInverse.copy(J.projectionMatrixInverse));
      else {
        const Se = Re + pe,
          we = Je + pe,
          at = ke - Fe,
          S = Ye + (oe - Fe),
          f = ((et * Je) / we) * Se,
          D = ((Ve * Je) / we) * Se;
        (k.projectionMatrix.makePerspective(at, S, f, D, Se, we),
          k.projectionMatrixInverse.copy(k.projectionMatrix).invert());
      }
    }
    function ve(k, J) {
      (J === null
        ? k.matrixWorld.copy(k.matrix)
        : k.matrixWorld.multiplyMatrices(J.matrixWorld, k.matrix),
        k.matrixWorldInverse.copy(k.matrixWorld).invert());
    }
    this.updateCamera = function (k) {
      if (a === null) return;
      let J = k.near,
        _e = k.far;
      (R.texture !== null &&
        (R.depthNear > 0 && (J = R.depthNear),
        R.depthFar > 0 && (_e = R.depthFar)),
        (g.near = B.near = I.near = J),
        (g.far = B.far = I.far = _e),
        (w !== g.near || Y !== g.far) &&
          (a.updateRenderState({ depthNear: g.near, depthFar: g.far }),
          (w = g.near),
          (Y = g.far)),
        (I.layers.mask = k.layers.mask | 2),
        (B.layers.mask = k.layers.mask | 4),
        (g.layers.mask = I.layers.mask | B.layers.mask));
      const oe = k.parent,
        ge = g.cameras;
      ve(g, oe);
      for (let He = 0; He < ge.length; He++) ve(ge[He], oe);
      (ge.length === 2
        ? G(g, I, B)
        : g.projectionMatrix.copy(I.projectionMatrix),
        Ae(k, g, oe));
    };
    function Ae(k, J, _e) {
      (_e === null
        ? k.matrix.copy(J.matrixWorld)
        : (k.matrix.copy(_e.matrixWorld),
          k.matrix.invert(),
          k.matrix.multiply(J.matrixWorld)),
        k.matrix.decompose(k.position, k.quaternion, k.scale),
        k.updateMatrixWorld(!0),
        k.projectionMatrix.copy(J.projectionMatrix),
        k.projectionMatrixInverse.copy(J.projectionMatrixInverse),
        k.isPerspectiveCamera &&
          ((k.fov = Va * 2 * Math.atan(1 / k.projectionMatrix.elements[5])),
          (k.zoom = 1)));
    }
    ((this.getCamera = function () {
      return g;
    }),
      (this.getFoveation = function () {
        if (!(_ === null && v === null)) return c;
      }),
      (this.setFoveation = function (k) {
        ((c = k),
          _ !== null && (_.fixedFoveation = k),
          v !== null && v.fixedFoveation !== void 0 && (v.fixedFoveation = k));
      }),
      (this.hasDepthSensing = function () {
        return R.texture !== null;
      }),
      (this.getDepthSensingMesh = function () {
        return R.getMesh(g);
      }));
    let De = null;
    function ze(k, J) {
      if (((h = J.getViewerPose(u || o)), (b = J), h !== null)) {
        const _e = h.views;
        v !== null &&
          (n.setRenderTargetFramebuffer(P, v.framebuffer),
          n.setRenderTarget(P));
        let oe = !1;
        _e.length !== g.cameras.length && ((g.cameras.length = 0), (oe = !0));
        for (let Re = 0; Re < _e.length; Re++) {
          const Je = _e[Re];
          let et = null;
          if (v !== null) et = v.getViewport(Je);
          else {
            const M = d.getViewSubImage(_, Je);
            ((et = M.viewport),
              Re === 0 &&
                (n.setRenderTargetTextures(
                  P,
                  M.colorTexture,
                  M.depthStencilTexture,
                ),
                n.setRenderTarget(P)));
          }
          let Ve = E[Re];
          (Ve === void 0 &&
            ((Ve = new dn()),
            Ve.layers.enable(Re),
            (Ve.viewport = new dt()),
            (E[Re] = Ve)),
            Ve.matrix.fromArray(Je.transform.matrix),
            Ve.matrix.decompose(Ve.position, Ve.quaternion, Ve.scale),
            Ve.projectionMatrix.fromArray(Je.projectionMatrix),
            Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),
            Ve.viewport.set(et.x, et.y, et.width, et.height),
            Re === 0 &&
              (g.matrix.copy(Ve.matrix),
              g.matrix.decompose(g.position, g.quaternion, g.scale)),
            oe === !0 && g.cameras.push(Ve));
        }
        const ge = a.enabledFeatures;
        if (
          ge &&
          ge.includes("depth-sensing") &&
          a.depthUsage == "gpu-optimized" &&
          d
        ) {
          const Re = d.getDepthInformation(_e[0]);
          Re && Re.isValid && Re.texture && R.init(n, Re, a.renderState);
        }
      }
      for (let _e = 0; _e < A.length; _e++) {
        const oe = T[_e],
          ge = A[_e];
        oe !== null && ge !== void 0 && ge.update(oe, J, u || o);
      }
      (De && De(k, J),
        J.detectedPlanes &&
          i.dispatchEvent({ type: "planesdetected", data: J }),
        (b = null));
    }
    const it = new Ea();
    (it.setAnimationLoop(ze),
      (this.setAnimationLoop = function (k) {
        De = k;
      }),
      (this.dispose = function () {}));
  }
}
const Vt = new ra(),
  Qu = new bt();
function Ju(e, n) {
  function t(p, l) {
    (p.matrixAutoUpdate === !0 && p.updateMatrix(), l.value.copy(p.matrix));
  }
  function i(p, l) {
    (l.color.getRGB(p.fogColor.value, na(e)),
      l.isFog
        ? ((p.fogNear.value = l.near), (p.fogFar.value = l.far))
        : l.isFogExp2 && (p.fogDensity.value = l.density));
  }
  function a(p, l, P, A, T) {
    l.isMeshBasicMaterial || l.isMeshLambertMaterial
      ? r(p, l)
      : l.isMeshToonMaterial
        ? (r(p, l), d(p, l))
        : l.isMeshPhongMaterial
          ? (r(p, l), h(p, l))
          : l.isMeshStandardMaterial
            ? (r(p, l), _(p, l), l.isMeshPhysicalMaterial && v(p, l, T))
            : l.isMeshMatcapMaterial
              ? (r(p, l), b(p, l))
              : l.isMeshDepthMaterial
                ? r(p, l)
                : l.isMeshDistanceMaterial
                  ? (r(p, l), R(p, l))
                  : l.isMeshNormalMaterial
                    ? r(p, l)
                    : l.isLineBasicMaterial
                      ? (o(p, l), l.isLineDashedMaterial && s(p, l))
                      : l.isPointsMaterial
                        ? c(p, l, P, A)
                        : l.isSpriteMaterial
                          ? u(p, l)
                          : l.isShadowMaterial
                            ? (p.color.value.copy(l.color),
                              (p.opacity.value = l.opacity))
                            : l.isShaderMaterial && (l.uniformsNeedUpdate = !1);
  }
  function r(p, l) {
    ((p.opacity.value = l.opacity),
      l.color && p.diffuse.value.copy(l.color),
      l.emissive &&
        p.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),
      l.map && ((p.map.value = l.map), t(l.map, p.mapTransform)),
      l.alphaMap &&
        ((p.alphaMap.value = l.alphaMap), t(l.alphaMap, p.alphaMapTransform)),
      l.bumpMap &&
        ((p.bumpMap.value = l.bumpMap),
        t(l.bumpMap, p.bumpMapTransform),
        (p.bumpScale.value = l.bumpScale),
        l.side === St && (p.bumpScale.value *= -1)),
      l.normalMap &&
        ((p.normalMap.value = l.normalMap),
        t(l.normalMap, p.normalMapTransform),
        p.normalScale.value.copy(l.normalScale),
        l.side === St && p.normalScale.value.negate()),
      l.displacementMap &&
        ((p.displacementMap.value = l.displacementMap),
        t(l.displacementMap, p.displacementMapTransform),
        (p.displacementScale.value = l.displacementScale),
        (p.displacementBias.value = l.displacementBias)),
      l.emissiveMap &&
        ((p.emissiveMap.value = l.emissiveMap),
        t(l.emissiveMap, p.emissiveMapTransform)),
      l.specularMap &&
        ((p.specularMap.value = l.specularMap),
        t(l.specularMap, p.specularMapTransform)),
      l.alphaTest > 0 && (p.alphaTest.value = l.alphaTest));
    const P = n.get(l),
      A = P.envMap,
      T = P.envMapRotation;
    (A &&
      ((p.envMap.value = A),
      Vt.copy(T),
      (Vt.x *= -1),
      (Vt.y *= -1),
      (Vt.z *= -1),
      A.isCubeTexture &&
        A.isRenderTargetTexture === !1 &&
        ((Vt.y *= -1), (Vt.z *= -1)),
      p.envMapRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(Vt)),
      (p.flipEnvMap.value =
        A.isCubeTexture && A.isRenderTargetTexture === !1 ? -1 : 1),
      (p.reflectivity.value = l.reflectivity),
      (p.ior.value = l.ior),
      (p.refractionRatio.value = l.refractionRatio)),
      l.lightMap &&
        ((p.lightMap.value = l.lightMap),
        (p.lightMapIntensity.value = l.lightMapIntensity),
        t(l.lightMap, p.lightMapTransform)),
      l.aoMap &&
        ((p.aoMap.value = l.aoMap),
        (p.aoMapIntensity.value = l.aoMapIntensity),
        t(l.aoMap, p.aoMapTransform)));
  }
  function o(p, l) {
    (p.diffuse.value.copy(l.color),
      (p.opacity.value = l.opacity),
      l.map && ((p.map.value = l.map), t(l.map, p.mapTransform)));
  }
  function s(p, l) {
    ((p.dashSize.value = l.dashSize),
      (p.totalSize.value = l.dashSize + l.gapSize),
      (p.scale.value = l.scale));
  }
  function c(p, l, P, A) {
    (p.diffuse.value.copy(l.color),
      (p.opacity.value = l.opacity),
      (p.size.value = l.size * P),
      (p.scale.value = A * 0.5),
      l.map && ((p.map.value = l.map), t(l.map, p.uvTransform)),
      l.alphaMap &&
        ((p.alphaMap.value = l.alphaMap), t(l.alphaMap, p.alphaMapTransform)),
      l.alphaTest > 0 && (p.alphaTest.value = l.alphaTest));
  }
  function u(p, l) {
    (p.diffuse.value.copy(l.color),
      (p.opacity.value = l.opacity),
      (p.rotation.value = l.rotation),
      l.map && ((p.map.value = l.map), t(l.map, p.mapTransform)),
      l.alphaMap &&
        ((p.alphaMap.value = l.alphaMap), t(l.alphaMap, p.alphaMapTransform)),
      l.alphaTest > 0 && (p.alphaTest.value = l.alphaTest));
  }
  function h(p, l) {
    (p.specular.value.copy(l.specular),
      (p.shininess.value = Math.max(l.shininess, 1e-4)));
  }
  function d(p, l) {
    l.gradientMap && (p.gradientMap.value = l.gradientMap);
  }
  function _(p, l) {
    ((p.metalness.value = l.metalness),
      l.metalnessMap &&
        ((p.metalnessMap.value = l.metalnessMap),
        t(l.metalnessMap, p.metalnessMapTransform)),
      (p.roughness.value = l.roughness),
      l.roughnessMap &&
        ((p.roughnessMap.value = l.roughnessMap),
        t(l.roughnessMap, p.roughnessMapTransform)),
      l.envMap && (p.envMapIntensity.value = l.envMapIntensity));
  }
  function v(p, l, P) {
    ((p.ior.value = l.ior),
      l.sheen > 0 &&
        (p.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),
        (p.sheenRoughness.value = l.sheenRoughness),
        l.sheenColorMap &&
          ((p.sheenColorMap.value = l.sheenColorMap),
          t(l.sheenColorMap, p.sheenColorMapTransform)),
        l.sheenRoughnessMap &&
          ((p.sheenRoughnessMap.value = l.sheenRoughnessMap),
          t(l.sheenRoughnessMap, p.sheenRoughnessMapTransform))),
      l.clearcoat > 0 &&
        ((p.clearcoat.value = l.clearcoat),
        (p.clearcoatRoughness.value = l.clearcoatRoughness),
        l.clearcoatMap &&
          ((p.clearcoatMap.value = l.clearcoatMap),
          t(l.clearcoatMap, p.clearcoatMapTransform)),
        l.clearcoatRoughnessMap &&
          ((p.clearcoatRoughnessMap.value = l.clearcoatRoughnessMap),
          t(l.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)),
        l.clearcoatNormalMap &&
          ((p.clearcoatNormalMap.value = l.clearcoatNormalMap),
          t(l.clearcoatNormalMap, p.clearcoatNormalMapTransform),
          p.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),
          l.side === St && p.clearcoatNormalScale.value.negate())),
      l.dispersion > 0 && (p.dispersion.value = l.dispersion),
      l.iridescence > 0 &&
        ((p.iridescence.value = l.iridescence),
        (p.iridescenceIOR.value = l.iridescenceIOR),
        (p.iridescenceThicknessMinimum.value = l.iridescenceThicknessRange[0]),
        (p.iridescenceThicknessMaximum.value = l.iridescenceThicknessRange[1]),
        l.iridescenceMap &&
          ((p.iridescenceMap.value = l.iridescenceMap),
          t(l.iridescenceMap, p.iridescenceMapTransform)),
        l.iridescenceThicknessMap &&
          ((p.iridescenceThicknessMap.value = l.iridescenceThicknessMap),
          t(l.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))),
      l.transmission > 0 &&
        ((p.transmission.value = l.transmission),
        (p.transmissionSamplerMap.value = P.texture),
        p.transmissionSamplerSize.value.set(P.width, P.height),
        l.transmissionMap &&
          ((p.transmissionMap.value = l.transmissionMap),
          t(l.transmissionMap, p.transmissionMapTransform)),
        (p.thickness.value = l.thickness),
        l.thicknessMap &&
          ((p.thicknessMap.value = l.thicknessMap),
          t(l.thicknessMap, p.thicknessMapTransform)),
        (p.attenuationDistance.value = l.attenuationDistance),
        p.attenuationColor.value.copy(l.attenuationColor)),
      l.anisotropy > 0 &&
        (p.anisotropyVector.value.set(
          l.anisotropy * Math.cos(l.anisotropyRotation),
          l.anisotropy * Math.sin(l.anisotropyRotation),
        ),
        l.anisotropyMap &&
          ((p.anisotropyMap.value = l.anisotropyMap),
          t(l.anisotropyMap, p.anisotropyMapTransform))),
      (p.specularIntensity.value = l.specularIntensity),
      p.specularColor.value.copy(l.specularColor),
      l.specularColorMap &&
        ((p.specularColorMap.value = l.specularColorMap),
        t(l.specularColorMap, p.specularColorMapTransform)),
      l.specularIntensityMap &&
        ((p.specularIntensityMap.value = l.specularIntensityMap),
        t(l.specularIntensityMap, p.specularIntensityMapTransform)));
  }
  function b(p, l) {
    l.matcap && (p.matcap.value = l.matcap);
  }
  function R(p, l) {
    const P = n.get(l).light;
    (p.referencePosition.value.setFromMatrixPosition(P.matrixWorld),
      (p.nearDistance.value = P.shadow.camera.near),
      (p.farDistance.value = P.shadow.camera.far));
  }
  return { refreshFogUniforms: i, refreshMaterialUniforms: a };
}
function ed(e, n, t, i) {
  let a = {},
    r = {},
    o = [];
  const s = e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(P, A) {
    const T = A.program;
    i.uniformBlockBinding(P, T);
  }
  function u(P, A) {
    let T = a[P.id];
    T === void 0 &&
      (b(P), (T = h(P)), (a[P.id] = T), P.addEventListener("dispose", p));
    const O = A.program;
    i.updateUBOMapping(P, O);
    const U = n.render.frame;
    r[P.id] !== U && (_(P), (r[P.id] = U));
  }
  function h(P) {
    const A = d();
    P.__bindingPointIndex = A;
    const T = e.createBuffer(),
      O = P.__size,
      U = P.usage;
    return (
      e.bindBuffer(e.UNIFORM_BUFFER, T),
      e.bufferData(e.UNIFORM_BUFFER, O, U),
      e.bindBuffer(e.UNIFORM_BUFFER, null),
      e.bindBufferBase(e.UNIFORM_BUFFER, A, T),
      T
    );
  }
  function d() {
    for (let P = 0; P < s; P++) if (o.indexOf(P) === -1) return (o.push(P), P);
    return (
      console.error(
        "THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.",
      ),
      0
    );
  }
  function _(P) {
    const A = a[P.id],
      T = P.uniforms,
      O = P.__cache;
    e.bindBuffer(e.UNIFORM_BUFFER, A);
    for (let U = 0, I = T.length; U < I; U++) {
      const B = Array.isArray(T[U]) ? T[U] : [T[U]];
      for (let E = 0, g = B.length; E < g; E++) {
        const w = B[E];
        if (v(w, U, E, O) === !0) {
          const Y = w.__offset,
            V = Array.isArray(w.value) ? w.value : [w.value];
          let K = 0;
          for (let Q = 0; Q < V.length; Q++) {
            const W = V[Q],
              ee = R(W);
            typeof W == "number" || typeof W == "boolean"
              ? ((w.__data[0] = W),
                e.bufferSubData(e.UNIFORM_BUFFER, Y + K, w.__data))
              : W.isMatrix3
                ? ((w.__data[0] = W.elements[0]),
                  (w.__data[1] = W.elements[1]),
                  (w.__data[2] = W.elements[2]),
                  (w.__data[3] = 0),
                  (w.__data[4] = W.elements[3]),
                  (w.__data[5] = W.elements[4]),
                  (w.__data[6] = W.elements[5]),
                  (w.__data[7] = 0),
                  (w.__data[8] = W.elements[6]),
                  (w.__data[9] = W.elements[7]),
                  (w.__data[10] = W.elements[8]),
                  (w.__data[11] = 0))
                : (W.toArray(w.__data, K),
                  (K += ee.storage / Float32Array.BYTES_PER_ELEMENT));
          }
          e.bufferSubData(e.UNIFORM_BUFFER, Y, w.__data);
        }
      }
    }
    e.bindBuffer(e.UNIFORM_BUFFER, null);
  }
  function v(P, A, T, O) {
    const U = P.value,
      I = A + "_" + T;
    if (O[I] === void 0)
      return (
        typeof U == "number" || typeof U == "boolean"
          ? (O[I] = U)
          : (O[I] = U.clone()),
        !0
      );
    {
      const B = O[I];
      if (typeof U == "number" || typeof U == "boolean") {
        if (B !== U) return ((O[I] = U), !0);
      } else if (B.equals(U) === !1) return (B.copy(U), !0);
    }
    return !1;
  }
  function b(P) {
    const A = P.uniforms;
    let T = 0;
    const O = 16;
    for (let I = 0, B = A.length; I < B; I++) {
      const E = Array.isArray(A[I]) ? A[I] : [A[I]];
      for (let g = 0, w = E.length; g < w; g++) {
        const Y = E[g],
          V = Array.isArray(Y.value) ? Y.value : [Y.value];
        for (let K = 0, Q = V.length; K < Q; K++) {
          const W = V[K],
            ee = R(W),
            G = T % O,
            ve = G % ee.boundary,
            Ae = G + ve;
          ((T += ve),
            Ae !== 0 && O - Ae < ee.storage && (T += O - Ae),
            (Y.__data = new Float32Array(
              ee.storage / Float32Array.BYTES_PER_ELEMENT,
            )),
            (Y.__offset = T),
            (T += ee.storage));
        }
      }
    }
    const U = T % O;
    return (U > 0 && (T += O - U), (P.__size = T), (P.__cache = {}), this);
  }
  function R(P) {
    const A = { boundary: 0, storage: 0 };
    return (
      typeof P == "number" || typeof P == "boolean"
        ? ((A.boundary = 4), (A.storage = 4))
        : P.isVector2
          ? ((A.boundary = 8), (A.storage = 8))
          : P.isVector3 || P.isColor
            ? ((A.boundary = 16), (A.storage = 12))
            : P.isVector4
              ? ((A.boundary = 16), (A.storage = 16))
              : P.isMatrix3
                ? ((A.boundary = 48), (A.storage = 48))
                : P.isMatrix4
                  ? ((A.boundary = 64), (A.storage = 64))
                  : P.isTexture
                    ? console.warn(
                        "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.",
                      )
                    : console.warn(
                        "THREE.WebGLRenderer: Unsupported uniform value type.",
                        P,
                      ),
      A
    );
  }
  function p(P) {
    const A = P.target;
    A.removeEventListener("dispose", p);
    const T = o.indexOf(A.__bindingPointIndex);
    (o.splice(T, 1), e.deleteBuffer(a[A.id]), delete a[A.id], delete r[A.id]);
  }
  function l() {
    for (const P in a) e.deleteBuffer(a[P]);
    ((o = []), (a = {}), (r = {}));
  }
  return { bind: c, update: u, dispose: l };
}
class kd {
  constructor(n = {}) {
    const {
      canvas: t = Ia(),
      context: i = null,
      depth: a = !0,
      stencil: r = !1,
      alpha: o = !1,
      antialias: s = !1,
      premultipliedAlpha: c = !0,
      preserveDrawingBuffer: u = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: d = !1,
      reverseDepthBuffer: _ = !1,
    } = n;
    this.isWebGLRenderer = !0;
    let v;
    if (i !== null) {
      if (
        typeof WebGLRenderingContext < "u" &&
        i instanceof WebGLRenderingContext
      )
        throw new Error(
          "THREE.WebGLRenderer: WebGL 1 is not supported since r163.",
        );
      v = i.getContextAttributes().alpha;
    } else v = o;
    const b = new Uint32Array(4),
      R = new Int32Array(4);
    let p = null,
      l = null;
    const P = [],
      A = [];
    ((this.domElement = t),
      (this.debug = { checkShaderErrors: !0, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this.toneMapping = yt),
      (this.toneMappingExposure = 1),
      (this.transmissionResolutionScale = 1));
    const T = this;
    let O = !1;
    this._outputColorSpace = tn;
    let U = 0,
      I = 0,
      B = null,
      E = -1,
      g = null;
    const w = new dt(),
      Y = new dt();
    let V = null;
    const K = new Oe(0);
    let Q = 0,
      W = t.width,
      ee = t.height,
      G = 1,
      ve = null,
      Ae = null;
    const De = new dt(0, 0, W, ee),
      ze = new dt(0, 0, W, ee);
    let it = !1;
    const k = new Vr();
    let J = !1,
      _e = !1;
    const oe = new bt(),
      ge = new bt(),
      He = new Ie(),
      Re = new dt(),
      Je = {
        background: null,
        fog: null,
        environment: null,
        overrideMaterial: null,
        isScene: !0,
      };
    let et = !1;
    function Ve() {
      return B === null ? G : 1;
    }
    let M = i;
    function lt(m, C) {
      return t.getContext(m, C);
    }
    try {
      const m = {
        alpha: !0,
        depth: a,
        stencil: r,
        antialias: s,
        premultipliedAlpha: c,
        preserveDrawingBuffer: u,
        powerPreference: h,
        failIfMajorPerformanceCaveat: d,
      };
      if (
        ("setAttribute" in t &&
          t.setAttribute("data-engine", `three.js r${ya}`),
        t.addEventListener("webglcontextlost", ce, !1),
        t.addEventListener("webglcontextrestored", $, !1),
        t.addEventListener("webglcontextcreationerror", z, !1),
        M === null)
      ) {
        const C = "webgl2";
        if (((M = lt(C, m)), M === null))
          throw lt(C)
            ? new Error(
                "Error creating WebGL context with your selected attributes.",
              )
            : new Error("Error creating WebGL context.");
      }
    } catch (m) {
      throw (console.error("THREE.WebGLRenderer: " + m.message), m);
    }
    let ke,
      Ye,
      pe,
      Fe,
      Se,
      we,
      at,
      S,
      f,
      D,
      H,
      X,
      F,
      he,
      ie,
      de,
      me,
      q,
      se,
      xe,
      Me,
      te,
      Pe,
      x;
    function re() {
      ((ke = new uf(M)),
        ke.init(),
        (te = new Yu(M, ke)),
        (Ye = new rf(M, ke, n, te)),
        (pe = new Xu(M, ke)),
        Ye.reverseDepthBuffer && _ && pe.buffers.depth.setReversed(!0),
        (Fe = new hf(M)),
        (Se = new Du()),
        (we = new Ku(M, ke, pe, Se, Ye, te, Fe)),
        (at = new of(T)),
        (S = new ff(T)),
        (f = new Es(M)),
        (Pe = new tf(M, f)),
        (D = new df(M, f, Fe, Pe)),
        (H = new _f(M, D, f, Fe)),
        (se = new mf(M, Ye, we)),
        (de = new af(Se)),
        (X = new Uu(T, at, S, ke, Ye, Pe, de)),
        (F = new Ju(T, Se)),
        (he = new yu()),
        (ie = new Hu(ke)),
        (q = new ef(T, at, S, pe, H, v, c)),
        (me = new zu(T, H, Ye)),
        (x = new ed(M, Fe, Ye, pe)),
        (xe = new nf(M, ke, Fe)),
        (Me = new pf(M, ke, Fe)),
        (Fe.programs = X.programs),
        (T.capabilities = Ye),
        (T.extensions = ke),
        (T.properties = Se),
        (T.renderLists = he),
        (T.shadowMap = me),
        (T.state = pe),
        (T.info = Fe));
    }
    re();
    const j = new Zu(T, M);
    ((this.xr = j),
      (this.getContext = function () {
        return M;
      }),
      (this.getContextAttributes = function () {
        return M.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        const m = ke.get("WEBGL_lose_context");
        m && m.loseContext();
      }),
      (this.forceContextRestore = function () {
        const m = ke.get("WEBGL_lose_context");
        m && m.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return G;
      }),
      (this.setPixelRatio = function (m) {
        m !== void 0 && ((G = m), this.setSize(W, ee, !1));
      }),
      (this.getSize = function (m) {
        return m.set(W, ee);
      }),
      (this.setSize = function (m, C, y = !0) {
        if (j.isPresenting) {
          console.warn(
            "THREE.WebGLRenderer: Can't change size while VR device is presenting.",
          );
          return;
        }
        ((W = m),
          (ee = C),
          (t.width = Math.floor(m * G)),
          (t.height = Math.floor(C * G)),
          y === !0 && ((t.style.width = m + "px"), (t.style.height = C + "px")),
          this.setViewport(0, 0, m, C));
      }),
      (this.getDrawingBufferSize = function (m) {
        return m.set(W * G, ee * G).floor();
      }),
      (this.setDrawingBufferSize = function (m, C, y) {
        ((W = m),
          (ee = C),
          (G = y),
          (t.width = Math.floor(m * y)),
          (t.height = Math.floor(C * y)),
          this.setViewport(0, 0, m, C));
      }),
      (this.getCurrentViewport = function (m) {
        return m.copy(w);
      }),
      (this.getViewport = function (m) {
        return m.copy(De);
      }),
      (this.setViewport = function (m, C, y, N) {
        (m.isVector4 ? De.set(m.x, m.y, m.z, m.w) : De.set(m, C, y, N),
          pe.viewport(w.copy(De).multiplyScalar(G).round()));
      }),
      (this.getScissor = function (m) {
        return m.copy(ze);
      }),
      (this.setScissor = function (m, C, y, N) {
        (m.isVector4 ? ze.set(m.x, m.y, m.z, m.w) : ze.set(m, C, y, N),
          pe.scissor(Y.copy(ze).multiplyScalar(G).round()));
      }),
      (this.getScissorTest = function () {
        return it;
      }),
      (this.setScissorTest = function (m) {
        pe.setScissorTest((it = m));
      }),
      (this.setOpaqueSort = function (m) {
        ve = m;
      }),
      (this.setTransparentSort = function (m) {
        Ae = m;
      }),
      (this.getClearColor = function (m) {
        return m.copy(q.getClearColor());
      }),
      (this.setClearColor = function () {
        q.setClearColor(...arguments);
      }),
      (this.getClearAlpha = function () {
        return q.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        q.setClearAlpha(...arguments);
      }),
      (this.clear = function (m = !0, C = !0, y = !0) {
        let N = 0;
        if (m) {
          let L = !1;
          if (B !== null) {
            const Z = B.texture.format;
            L = Z === ea || Z === Jr || Z === Qr;
          }
          if (L) {
            const Z = B.texture.type,
              ae =
                Z === jt ||
                Z === mn ||
                Z === yn ||
                Z === hn ||
                Z === qr ||
                Z === jr,
              ue = q.getClearColor(),
              le = q.getClearAlpha(),
              be = ue.r,
              Ce = ue.g,
              Ee = ue.b;
            ae
              ? ((b[0] = be),
                (b[1] = Ce),
                (b[2] = Ee),
                (b[3] = le),
                M.clearBufferuiv(M.COLOR, 0, b))
              : ((R[0] = be),
                (R[1] = Ce),
                (R[2] = Ee),
                (R[3] = le),
                M.clearBufferiv(M.COLOR, 0, R));
          } else N |= M.COLOR_BUFFER_BIT;
        }
        (C && (N |= M.DEPTH_BUFFER_BIT),
          y &&
            ((N |= M.STENCIL_BUFFER_BIT),
            this.state.buffers.stencil.setMask(4294967295)),
          M.clear(N));
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.dispose = function () {
        (t.removeEventListener("webglcontextlost", ce, !1),
          t.removeEventListener("webglcontextrestored", $, !1),
          t.removeEventListener("webglcontextcreationerror", z, !1),
          q.dispose(),
          he.dispose(),
          ie.dispose(),
          Se.dispose(),
          at.dispose(),
          S.dispose(),
          H.dispose(),
          Pe.dispose(),
          x.dispose(),
          X.dispose(),
          j.dispose(),
          j.removeEventListener("sessionstart", Ti),
          j.removeEventListener("sessionend", Mi),
          Bt.stop());
      }));
    function ce(m) {
      (m.preventDefault(),
        console.log("THREE.WebGLRenderer: Context Lost."),
        (O = !0));
    }
    function $() {
      (console.log("THREE.WebGLRenderer: Context Restored."), (O = !1));
      const m = Fe.autoReset,
        C = me.enabled,
        y = me.autoUpdate,
        N = me.needsUpdate,
        L = me.type;
      (re(),
        (Fe.autoReset = m),
        (me.enabled = C),
        (me.autoUpdate = y),
        (me.needsUpdate = N),
        (me.type = L));
    }
    function z(m) {
      console.error(
        "THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",
        m.statusMessage,
      );
    }
    function fe(m) {
      const C = m.target;
      (C.removeEventListener("dispose", fe), Le(C));
    }
    function Le(m) {
      ($e(m), Se.remove(m));
    }
    function $e(m) {
      const C = Se.get(m).programs;
      C !== void 0 &&
        (C.forEach(function (y) {
          X.releaseProgram(y);
        }),
        m.isShaderMaterial && X.releaseShaderCache(m));
    }
    this.renderBufferDirect = function (m, C, y, N, L, Z) {
      C === null && (C = Je);
      const ae = L.isMesh && L.matrixWorld.determinant() < 0,
        ue = Ca(m, C, y, N, L);
      pe.setMaterial(N, ae);
      let le = y.index,
        be = 1;
      if (N.wireframe === !0) {
        if (((le = D.getWireframeAttribute(y)), le === void 0)) return;
        be = 2;
      }
      const Ce = y.drawRange,
        Ee = y.attributes.position;
      let Ne = Ce.start * be,
        Xe = (Ce.start + Ce.count) * be;
      (Z !== null &&
        ((Ne = Math.max(Ne, Z.start * be)),
        (Xe = Math.min(Xe, (Z.start + Z.count) * be))),
        le !== null
          ? ((Ne = Math.max(Ne, 0)), (Xe = Math.min(Xe, le.count)))
          : Ee != null &&
            ((Ne = Math.max(Ne, 0)), (Xe = Math.min(Xe, Ee.count))));
      const rt = Xe - Ne;
      if (rt < 0 || rt === 1 / 0) return;
      Pe.setup(L, N, ue, y, le);
      let Ze,
        Ke = xe;
      if (
        (le !== null && ((Ze = f.get(le)), (Ke = Me), Ke.setIndex(Ze)),
        L.isMesh)
      )
        N.wireframe === !0
          ? (pe.setLineWidth(N.wireframeLinewidth * Ve()), Ke.setMode(M.LINES))
          : Ke.setMode(M.TRIANGLES);
      else if (L.isLine) {
        let Te = N.linewidth;
        (Te === void 0 && (Te = 1),
          pe.setLineWidth(Te * Ve()),
          L.isLineSegments
            ? Ke.setMode(M.LINES)
            : L.isLineLoop
              ? Ke.setMode(M.LINE_LOOP)
              : Ke.setMode(M.LINE_STRIP));
      } else
        L.isPoints
          ? Ke.setMode(M.POINTS)
          : L.isSprite && Ke.setMode(M.TRIANGLES);
      if (L.isBatchedMesh)
        if (L._multiDrawInstances !== null)
          (bn(
            "THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.",
          ),
            Ke.renderMultiDrawInstances(
              L._multiDrawStarts,
              L._multiDrawCounts,
              L._multiDrawCount,
              L._multiDrawInstances,
            ));
        else if (ke.get("WEBGL_multi_draw"))
          Ke.renderMultiDraw(
            L._multiDrawStarts,
            L._multiDrawCounts,
            L._multiDrawCount,
          );
        else {
          const Te = L._multiDrawStarts,
            tt = L._multiDrawCounts,
            Be = L._multiDrawCount,
            pt = le ? f.get(le).bytesPerElement : 1,
            $t = Se.get(N).currentProgram.getUniforms();
          for (let ht = 0; ht < Be; ht++)
            ($t.setValue(M, "_gl_DrawID", ht), Ke.render(Te[ht] / pt, tt[ht]));
        }
      else if (L.isInstancedMesh) Ke.renderInstances(Ne, rt, L.count);
      else if (y.isInstancedBufferGeometry) {
        const Te = y._maxInstanceCount !== void 0 ? y._maxInstanceCount : 1 / 0,
          tt = Math.min(y.instanceCount, Te);
        Ke.renderInstances(Ne, rt, tt);
      } else Ke.render(Ne, rt);
    };
    function We(m, C, y) {
      m.transparent === !0 && m.side === xt && m.forceSinglePass === !1
        ? ((m.side = St),
          (m.needsUpdate = !0),
          Tn(m, C, y),
          (m.side = nn),
          (m.needsUpdate = !0),
          Tn(m, C, y),
          (m.side = xt))
        : Tn(m, C, y);
    }
    ((this.compile = function (m, C, y = null) {
      (y === null && (y = m),
        (l = ie.get(y)),
        l.init(C),
        A.push(l),
        y.traverseVisible(function (L) {
          L.isLight &&
            L.layers.test(C.layers) &&
            (l.pushLight(L), L.castShadow && l.pushShadow(L));
        }),
        m !== y &&
          m.traverseVisible(function (L) {
            L.isLight &&
              L.layers.test(C.layers) &&
              (l.pushLight(L), L.castShadow && l.pushShadow(L));
          }),
        l.setupLights());
      const N = new Set();
      return (
        m.traverse(function (L) {
          if (!(L.isMesh || L.isPoints || L.isLine || L.isSprite)) return;
          const Z = L.material;
          if (Z)
            if (Array.isArray(Z))
              for (let ae = 0; ae < Z.length; ae++) {
                const ue = Z[ae];
                (We(ue, y, L), N.add(ue));
              }
            else (We(Z, y, L), N.add(Z));
        }),
        (l = A.pop()),
        N
      );
    }),
      (this.compileAsync = function (m, C, y = null) {
        const N = this.compile(m, C, y);
        return new Promise((L) => {
          function Z() {
            if (
              (N.forEach(function (ae) {
                Se.get(ae).currentProgram.isReady() && N.delete(ae);
              }),
              N.size === 0)
            ) {
              L(m);
              return;
            }
            setTimeout(Z, 10);
          }
          ke.get("KHR_parallel_shader_compile") !== null
            ? Z()
            : setTimeout(Z, 10);
        });
      }));
    let Tt = null;
    function Pt(m) {
      Tt && Tt(m);
    }
    function Ti() {
      Bt.stop();
    }
    function Mi() {
      Bt.start();
    }
    const Bt = new Ea();
    (Bt.setAnimationLoop(Pt),
      typeof self < "u" && Bt.setContext(self),
      (this.setAnimationLoop = function (m) {
        ((Tt = m), j.setAnimationLoop(m), m === null ? Bt.stop() : Bt.start());
      }),
      j.addEventListener("sessionstart", Ti),
      j.addEventListener("sessionend", Mi),
      (this.render = function (m, C) {
        if (C !== void 0 && C.isCamera !== !0) {
          console.error(
            "THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.",
          );
          return;
        }
        if (O === !0) return;
        if (
          (m.matrixWorldAutoUpdate === !0 && m.updateMatrixWorld(),
          C.parent === null &&
            C.matrixWorldAutoUpdate === !0 &&
            C.updateMatrixWorld(),
          j.enabled === !0 &&
            j.isPresenting === !0 &&
            (j.cameraAutoUpdate === !0 && j.updateCamera(C),
            (C = j.getCamera())),
          m.isScene === !0 && m.onBeforeRender(T, m, C, B),
          (l = ie.get(m, A.length)),
          l.init(C),
          A.push(l),
          ge.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse),
          k.setFromProjectionMatrix(ge),
          (_e = this.localClippingEnabled),
          (J = de.init(this.clippingPlanes, _e)),
          (p = he.get(m, P.length)),
          p.init(),
          P.push(p),
          j.enabled === !0 && j.isPresenting === !0)
        ) {
          const Z = T.xr.getDepthSensingMesh();
          Z !== null && Bn(Z, C, -1 / 0, T.sortObjects);
        }
        (Bn(m, C, 0, T.sortObjects),
          p.finish(),
          T.sortObjects === !0 && p.sort(ve, Ae),
          (et =
            j.enabled === !1 ||
            j.isPresenting === !1 ||
            j.hasDepthSensing() === !1),
          et && q.addToRenderList(p, m),
          this.info.render.frame++,
          J === !0 && de.beginShadows());
        const y = l.state.shadowsArray;
        (me.render(y, m, C),
          J === !0 && de.endShadows(),
          this.info.autoReset === !0 && this.info.reset());
        const N = p.opaque,
          L = p.transmissive;
        if ((l.setupLights(), C.isArrayCamera)) {
          const Z = C.cameras;
          if (L.length > 0)
            for (let ae = 0, ue = Z.length; ae < ue; ae++) {
              const le = Z[ae];
              Ai(N, L, m, le);
            }
          et && q.render(m);
          for (let ae = 0, ue = Z.length; ae < ue; ae++) {
            const le = Z[ae];
            xi(p, m, le, le.viewport);
          }
        } else (L.length > 0 && Ai(N, L, m, C), et && q.render(m), xi(p, m, C));
        (B !== null &&
          I === 0 &&
          (we.updateMultisampleRenderTarget(B), we.updateRenderTargetMipmap(B)),
          m.isScene === !0 && m.onAfterRender(T, m, C),
          Pe.resetDefaultState(),
          (E = -1),
          (g = null),
          A.pop(),
          A.length > 0
            ? ((l = A[A.length - 1]),
              J === !0 && de.setGlobalState(T.clippingPlanes, l.state.camera))
            : (l = null),
          P.pop(),
          P.length > 0 ? (p = P[P.length - 1]) : (p = null));
      }));
    function Bn(m, C, y, N) {
      if (m.visible === !1) return;
      if (m.layers.test(C.layers)) {
        if (m.isGroup) y = m.renderOrder;
        else if (m.isLOD) m.autoUpdate === !0 && m.update(C);
        else if (m.isLight) (l.pushLight(m), m.castShadow && l.pushShadow(m));
        else if (m.isSprite) {
          if (!m.frustumCulled || k.intersectsSprite(m)) {
            N && Re.setFromMatrixPosition(m.matrixWorld).applyMatrix4(ge);
            const ae = H.update(m),
              ue = m.material;
            ue.visible && p.push(m, ae, ue, y, Re.z, null);
          }
        } else if (
          (m.isMesh || m.isLine || m.isPoints) &&
          (!m.frustumCulled || k.intersectsObject(m))
        ) {
          const ae = H.update(m),
            ue = m.material;
          if (
            (N &&
              (m.boundingSphere !== void 0
                ? (m.boundingSphere === null && m.computeBoundingSphere(),
                  Re.copy(m.boundingSphere.center))
                : (ae.boundingSphere === null && ae.computeBoundingSphere(),
                  Re.copy(ae.boundingSphere.center)),
              Re.applyMatrix4(m.matrixWorld).applyMatrix4(ge)),
            Array.isArray(ue))
          ) {
            const le = ae.groups;
            for (let be = 0, Ce = le.length; be < Ce; be++) {
              const Ee = le[be],
                Ne = ue[Ee.materialIndex];
              Ne && Ne.visible && p.push(m, ae, Ne, y, Re.z, Ee);
            }
          } else ue.visible && p.push(m, ae, ue, y, Re.z, null);
        }
      }
      const Z = m.children;
      for (let ae = 0, ue = Z.length; ae < ue; ae++) Bn(Z[ae], C, y, N);
    }
    function xi(m, C, y, N) {
      const L = m.opaque,
        Z = m.transmissive,
        ae = m.transparent;
      (l.setupLightsView(y),
        J === !0 && de.setGlobalState(T.clippingPlanes, y),
        N && pe.viewport(w.copy(N)),
        L.length > 0 && Sn(L, C, y),
        Z.length > 0 && Sn(Z, C, y),
        ae.length > 0 && Sn(ae, C, y),
        pe.buffers.depth.setTest(!0),
        pe.buffers.depth.setMask(!0),
        pe.buffers.color.setMask(!0),
        pe.setPolygonOffset(!1));
    }
    function Ai(m, C, y, N) {
      if ((y.isScene === !0 ? y.overrideMaterial : null) !== null) return;
      l.state.transmissionRenderTarget[N.id] === void 0 &&
        (l.state.transmissionRenderTarget[N.id] = new Rt(1, 1, {
          generateMipmaps: !0,
          type:
            ke.has("EXT_color_buffer_half_float") ||
            ke.has("EXT_color_buffer_float")
              ? Nt
              : jt,
          minFilter: Xt,
          samples: 4,
          stencilBuffer: r,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          colorSpace: nt.workingColorSpace,
        }));
      const Z = l.state.transmissionRenderTarget[N.id],
        ae = N.viewport || w;
      Z.setSize(
        ae.z * T.transmissionResolutionScale,
        ae.w * T.transmissionResolutionScale,
      );
      const ue = T.getRenderTarget(),
        le = T.getActiveCubeFace(),
        be = T.getActiveMipmapLevel();
      (T.setRenderTarget(Z),
        T.getClearColor(K),
        (Q = T.getClearAlpha()),
        Q < 1 && T.setClearColor(16777215, 0.5),
        T.clear(),
        et && q.render(y));
      const Ce = T.toneMapping;
      T.toneMapping = yt;
      const Ee = N.viewport;
      if (
        (N.viewport !== void 0 && (N.viewport = void 0),
        l.setupLightsView(N),
        J === !0 && de.setGlobalState(T.clippingPlanes, N),
        Sn(m, y, N),
        we.updateMultisampleRenderTarget(Z),
        we.updateRenderTargetMipmap(Z),
        ke.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let Ne = !1;
        for (let Xe = 0, rt = C.length; Xe < rt; Xe++) {
          const Ze = C[Xe],
            Ke = Ze.object,
            Te = Ze.geometry,
            tt = Ze.material,
            Be = Ze.group;
          if (tt.side === xt && Ke.layers.test(N.layers)) {
            const pt = tt.side;
            ((tt.side = St),
              (tt.needsUpdate = !0),
              Ri(Ke, y, N, Te, tt, Be),
              (tt.side = pt),
              (tt.needsUpdate = !0),
              (Ne = !0));
          }
        }
        Ne === !0 &&
          (we.updateMultisampleRenderTarget(Z), we.updateRenderTargetMipmap(Z));
      }
      (T.setRenderTarget(ue, le, be),
        T.setClearColor(K, Q),
        Ee !== void 0 && (N.viewport = Ee),
        (T.toneMapping = Ce));
    }
    function Sn(m, C, y) {
      const N = C.isScene === !0 ? C.overrideMaterial : null;
      for (let L = 0, Z = m.length; L < Z; L++) {
        const ae = m[L],
          ue = ae.object,
          le = ae.geometry,
          be = ae.group;
        let Ce = ae.material;
        (Ce.allowOverride === !0 && N !== null && (Ce = N),
          ue.layers.test(y.layers) && Ri(ue, C, y, le, Ce, be));
      }
    }
    function Ri(m, C, y, N, L, Z) {
      (m.onBeforeRender(T, C, y, N, L, Z),
        m.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse, m.matrixWorld),
        m.normalMatrix.getNormalMatrix(m.modelViewMatrix),
        L.onBeforeRender(T, C, y, N, m, Z),
        L.transparent === !0 && L.side === xt && L.forceSinglePass === !1
          ? ((L.side = St),
            (L.needsUpdate = !0),
            T.renderBufferDirect(y, C, N, L, m, Z),
            (L.side = nn),
            (L.needsUpdate = !0),
            T.renderBufferDirect(y, C, N, L, m, Z),
            (L.side = xt))
          : T.renderBufferDirect(y, C, N, L, m, Z),
        m.onAfterRender(T, C, y, N, L, Z));
    }
    function Tn(m, C, y) {
      C.isScene !== !0 && (C = Je);
      const N = Se.get(m),
        L = l.state.lights,
        Z = l.state.shadowsArray,
        ae = L.state.version,
        ue = X.getParameters(m, L.state, Z, C, y),
        le = X.getProgramCacheKey(ue);
      let be = N.programs;
      ((N.environment = m.isMeshStandardMaterial ? C.environment : null),
        (N.fog = C.fog),
        (N.envMap = (m.isMeshStandardMaterial ? S : at).get(
          m.envMap || N.environment,
        )),
        (N.envMapRotation =
          N.environment !== null && m.envMap === null
            ? C.environmentRotation
            : m.envMapRotation),
        be === void 0 &&
          (m.addEventListener("dispose", fe),
          (be = new Map()),
          (N.programs = be)));
      let Ce = be.get(le);
      if (Ce !== void 0) {
        if (N.currentProgram === Ce && N.lightsStateVersion === ae)
          return (Ci(m, ue), Ce);
      } else
        ((ue.uniforms = X.getUniforms(m)),
          m.onBeforeCompile(ue, T),
          (Ce = X.acquireProgram(ue, le)),
          be.set(le, Ce),
          (N.uniforms = ue.uniforms));
      const Ee = N.uniforms;
      return (
        ((!m.isShaderMaterial && !m.isRawShaderMaterial) ||
          m.clipping === !0) &&
          (Ee.clippingPlanes = de.uniform),
        Ci(m, ue),
        (N.needsLights = La(m)),
        (N.lightsStateVersion = ae),
        N.needsLights &&
          ((Ee.ambientLightColor.value = L.state.ambient),
          (Ee.lightProbe.value = L.state.probe),
          (Ee.directionalLights.value = L.state.directional),
          (Ee.directionalLightShadows.value = L.state.directionalShadow),
          (Ee.spotLights.value = L.state.spot),
          (Ee.spotLightShadows.value = L.state.spotShadow),
          (Ee.rectAreaLights.value = L.state.rectArea),
          (Ee.ltc_1.value = L.state.rectAreaLTC1),
          (Ee.ltc_2.value = L.state.rectAreaLTC2),
          (Ee.pointLights.value = L.state.point),
          (Ee.pointLightShadows.value = L.state.pointShadow),
          (Ee.hemisphereLights.value = L.state.hemi),
          (Ee.directionalShadowMap.value = L.state.directionalShadowMap),
          (Ee.directionalShadowMatrix.value = L.state.directionalShadowMatrix),
          (Ee.spotShadowMap.value = L.state.spotShadowMap),
          (Ee.spotLightMatrix.value = L.state.spotLightMatrix),
          (Ee.spotLightMap.value = L.state.spotLightMap),
          (Ee.pointShadowMap.value = L.state.pointShadowMap),
          (Ee.pointShadowMatrix.value = L.state.pointShadowMatrix)),
        (N.currentProgram = Ce),
        (N.uniformsList = null),
        Ce
      );
    }
    function bi(m) {
      if (m.uniformsList === null) {
        const C = m.currentProgram.getUniforms();
        m.uniformsList = Ln.seqWithValue(C.seq, m.uniforms);
      }
      return m.uniformsList;
    }
    function Ci(m, C) {
      const y = Se.get(m);
      ((y.outputColorSpace = C.outputColorSpace),
        (y.batching = C.batching),
        (y.batchingColor = C.batchingColor),
        (y.instancing = C.instancing),
        (y.instancingColor = C.instancingColor),
        (y.instancingMorph = C.instancingMorph),
        (y.skinning = C.skinning),
        (y.morphTargets = C.morphTargets),
        (y.morphNormals = C.morphNormals),
        (y.morphColors = C.morphColors),
        (y.morphTargetsCount = C.morphTargetsCount),
        (y.numClippingPlanes = C.numClippingPlanes),
        (y.numIntersection = C.numClipIntersection),
        (y.vertexAlphas = C.vertexAlphas),
        (y.vertexTangents = C.vertexTangents),
        (y.toneMapping = C.toneMapping));
    }
    function Ca(m, C, y, N, L) {
      (C.isScene !== !0 && (C = Je), we.resetTextureUnits());
      const Z = C.fog,
        ae = N.isMeshStandardMaterial ? C.environment : null,
        ue =
          B === null
            ? T.outputColorSpace
            : B.isXRRenderTarget === !0
              ? B.texture.colorSpace
              : _t,
        le = (N.isMeshStandardMaterial ? S : at).get(N.envMap || ae),
        be =
          N.vertexColors === !0 &&
          !!y.attributes.color &&
          y.attributes.color.itemSize === 4,
        Ce = !!y.attributes.tangent && (!!N.normalMap || N.anisotropy > 0),
        Ee = !!y.morphAttributes.position,
        Ne = !!y.morphAttributes.normal,
        Xe = !!y.morphAttributes.color;
      let rt = yt;
      N.toneMapped &&
        (B === null || B.isXRRenderTarget === !0) &&
        (rt = T.toneMapping);
      const Ze =
          y.morphAttributes.position ||
          y.morphAttributes.normal ||
          y.morphAttributes.color,
        Ke = Ze !== void 0 ? Ze.length : 0,
        Te = Se.get(N),
        tt = l.state.lights;
      if (J === !0 && (_e === !0 || m !== g)) {
        const ct = m === g && N.id === E;
        de.setState(N, m, ct);
      }
      let Be = !1;
      N.version === Te.__version
        ? ((Te.needsLights && Te.lightsStateVersion !== tt.state.version) ||
            Te.outputColorSpace !== ue ||
            (L.isBatchedMesh && Te.batching === !1) ||
            (!L.isBatchedMesh && Te.batching === !0) ||
            (L.isBatchedMesh &&
              Te.batchingColor === !0 &&
              L.colorTexture === null) ||
            (L.isBatchedMesh &&
              Te.batchingColor === !1 &&
              L.colorTexture !== null) ||
            (L.isInstancedMesh && Te.instancing === !1) ||
            (!L.isInstancedMesh && Te.instancing === !0) ||
            (L.isSkinnedMesh && Te.skinning === !1) ||
            (!L.isSkinnedMesh && Te.skinning === !0) ||
            (L.isInstancedMesh &&
              Te.instancingColor === !0 &&
              L.instanceColor === null) ||
            (L.isInstancedMesh &&
              Te.instancingColor === !1 &&
              L.instanceColor !== null) ||
            (L.isInstancedMesh &&
              Te.instancingMorph === !0 &&
              L.morphTexture === null) ||
            (L.isInstancedMesh &&
              Te.instancingMorph === !1 &&
              L.morphTexture !== null) ||
            Te.envMap !== le ||
            (N.fog === !0 && Te.fog !== Z) ||
            (Te.numClippingPlanes !== void 0 &&
              (Te.numClippingPlanes !== de.numPlanes ||
                Te.numIntersection !== de.numIntersection)) ||
            Te.vertexAlphas !== be ||
            Te.vertexTangents !== Ce ||
            Te.morphTargets !== Ee ||
            Te.morphNormals !== Ne ||
            Te.morphColors !== Xe ||
            Te.toneMapping !== rt ||
            Te.morphTargetsCount !== Ke) &&
          (Be = !0)
        : ((Be = !0), (Te.__version = N.version));
      let pt = Te.currentProgram;
      Be === !0 && (pt = Tn(N, C, L));
      let $t = !1,
        ht = !1,
        sn = !1;
      const Qe = pt.getUniforms(),
        gt = Te.uniforms;
      if (
        (pe.useProgram(pt.program) && (($t = !0), (ht = !0), (sn = !0)),
        N.id !== E && ((E = N.id), (ht = !0)),
        $t || g !== m)
      ) {
        (pe.buffers.depth.getReversed()
          ? (oe.copy(m.projectionMatrix),
            Na(oe),
            Oa(oe),
            Qe.setValue(M, "projectionMatrix", oe))
          : Qe.setValue(M, "projectionMatrix", m.projectionMatrix),
          Qe.setValue(M, "viewMatrix", m.matrixWorldInverse));
        const ft = Qe.map.cameraPosition;
        (ft !== void 0 &&
          ft.setValue(M, He.setFromMatrixPosition(m.matrixWorld)),
          Ye.logarithmicDepthBuffer &&
            Qe.setValue(
              M,
              "logDepthBufFC",
              2 / (Math.log(m.far + 1) / Math.LN2),
            ),
          (N.isMeshPhongMaterial ||
            N.isMeshToonMaterial ||
            N.isMeshLambertMaterial ||
            N.isMeshBasicMaterial ||
            N.isMeshStandardMaterial ||
            N.isShaderMaterial) &&
            Qe.setValue(M, "isOrthographic", m.isOrthographicCamera === !0),
          g !== m && ((g = m), (ht = !0), (sn = !0)));
      }
      if (L.isSkinnedMesh) {
        (Qe.setOptional(M, L, "bindMatrix"),
          Qe.setOptional(M, L, "bindMatrixInverse"));
        const ct = L.skeleton;
        ct &&
          (ct.boneTexture === null && ct.computeBoneTexture(),
          Qe.setValue(M, "boneTexture", ct.boneTexture, we));
      }
      L.isBatchedMesh &&
        (Qe.setOptional(M, L, "batchingTexture"),
        Qe.setValue(M, "batchingTexture", L._matricesTexture, we),
        Qe.setOptional(M, L, "batchingIdTexture"),
        Qe.setValue(M, "batchingIdTexture", L._indirectTexture, we),
        Qe.setOptional(M, L, "batchingColorTexture"),
        L._colorsTexture !== null &&
          Qe.setValue(M, "batchingColorTexture", L._colorsTexture, we));
      const vt = y.morphAttributes;
      if (
        ((vt.position !== void 0 ||
          vt.normal !== void 0 ||
          vt.color !== void 0) &&
          se.update(L, y, pt),
        (ht || Te.receiveShadow !== L.receiveShadow) &&
          ((Te.receiveShadow = L.receiveShadow),
          Qe.setValue(M, "receiveShadow", L.receiveShadow)),
        N.isMeshGouraudMaterial &&
          N.envMap !== null &&
          ((gt.envMap.value = le),
          (gt.flipEnvMap.value =
            le.isCubeTexture && le.isRenderTargetTexture === !1 ? -1 : 1)),
        N.isMeshStandardMaterial &&
          N.envMap === null &&
          C.environment !== null &&
          (gt.envMapIntensity.value = C.environmentIntensity),
        ht &&
          (Qe.setValue(M, "toneMappingExposure", T.toneMappingExposure),
          Te.needsLights && Pa(gt, sn),
          Z && N.fog === !0 && F.refreshFogUniforms(gt, Z),
          F.refreshMaterialUniforms(
            gt,
            N,
            G,
            ee,
            l.state.transmissionRenderTarget[m.id],
          ),
          Ln.upload(M, bi(Te), gt, we)),
        N.isShaderMaterial &&
          N.uniformsNeedUpdate === !0 &&
          (Ln.upload(M, bi(Te), gt, we), (N.uniformsNeedUpdate = !1)),
        N.isSpriteMaterial && Qe.setValue(M, "center", L.center),
        Qe.setValue(M, "modelViewMatrix", L.modelViewMatrix),
        Qe.setValue(M, "normalMatrix", L.normalMatrix),
        Qe.setValue(M, "modelMatrix", L.matrixWorld),
        N.isShaderMaterial || N.isRawShaderMaterial)
      ) {
        const ct = N.uniformsGroups;
        for (let ft = 0, Gn = ct.length; ft < Gn; ft++) {
          const Gt = ct[ft];
          (x.update(Gt, pt), x.bind(Gt, pt));
        }
      }
      return pt;
    }
    function Pa(m, C) {
      ((m.ambientLightColor.needsUpdate = C),
        (m.lightProbe.needsUpdate = C),
        (m.directionalLights.needsUpdate = C),
        (m.directionalLightShadows.needsUpdate = C),
        (m.pointLights.needsUpdate = C),
        (m.pointLightShadows.needsUpdate = C),
        (m.spotLights.needsUpdate = C),
        (m.spotLightShadows.needsUpdate = C),
        (m.rectAreaLights.needsUpdate = C),
        (m.hemisphereLights.needsUpdate = C));
    }
    function La(m) {
      return (
        m.isMeshLambertMaterial ||
        m.isMeshToonMaterial ||
        m.isMeshPhongMaterial ||
        m.isMeshStandardMaterial ||
        m.isShadowMaterial ||
        (m.isShaderMaterial && m.lights === !0)
      );
    }
    ((this.getActiveCubeFace = function () {
      return U;
    }),
      (this.getActiveMipmapLevel = function () {
        return I;
      }),
      (this.getRenderTarget = function () {
        return B;
      }),
      (this.setRenderTargetTextures = function (m, C, y) {
        const N = Se.get(m);
        ((N.__autoAllocateDepthBuffer = m.resolveDepthBuffer === !1),
          N.__autoAllocateDepthBuffer === !1 && (N.__useRenderToTexture = !1),
          (Se.get(m.texture).__webglTexture = C),
          (Se.get(m.depthTexture).__webglTexture = N.__autoAllocateDepthBuffer
            ? void 0
            : y),
          (N.__hasExternalTextures = !0));
      }),
      (this.setRenderTargetFramebuffer = function (m, C) {
        const y = Se.get(m);
        ((y.__webglFramebuffer = C),
          (y.__useDefaultFramebuffer = C === void 0));
      }));
    const wa = M.createFramebuffer();
    ((this.setRenderTarget = function (m, C = 0, y = 0) {
      ((B = m), (U = C), (I = y));
      let N = !0,
        L = null,
        Z = !1,
        ae = !1;
      if (m) {
        const le = Se.get(m);
        if (le.__useDefaultFramebuffer !== void 0)
          (pe.bindFramebuffer(M.FRAMEBUFFER, null), (N = !1));
        else if (le.__webglFramebuffer === void 0) we.setupRenderTarget(m);
        else if (le.__hasExternalTextures)
          we.rebindTextures(
            m,
            Se.get(m.texture).__webglTexture,
            Se.get(m.depthTexture).__webglTexture,
          );
        else if (m.depthBuffer) {
          const Ee = m.depthTexture;
          if (le.__boundDepthTexture !== Ee) {
            if (
              Ee !== null &&
              Se.has(Ee) &&
              (m.width !== Ee.image.width || m.height !== Ee.image.height)
            )
              throw new Error(
                "WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.",
              );
            we.setupDepthRenderbuffer(m);
          }
        }
        const be = m.texture;
        (be.isData3DTexture ||
          be.isDataArrayTexture ||
          be.isCompressedArrayTexture) &&
          (ae = !0);
        const Ce = Se.get(m).__webglFramebuffer;
        (m.isWebGLCubeRenderTarget
          ? (Array.isArray(Ce[C]) ? (L = Ce[C][y]) : (L = Ce[C]), (Z = !0))
          : m.samples > 0 && we.useMultisampledRTT(m) === !1
            ? (L = Se.get(m).__webglMultisampledFramebuffer)
            : Array.isArray(Ce)
              ? (L = Ce[y])
              : (L = Ce),
          w.copy(m.viewport),
          Y.copy(m.scissor),
          (V = m.scissorTest));
      } else
        (w.copy(De).multiplyScalar(G).floor(),
          Y.copy(ze).multiplyScalar(G).floor(),
          (V = it));
      if (
        (y !== 0 && (L = wa),
        pe.bindFramebuffer(M.FRAMEBUFFER, L) && N && pe.drawBuffers(m, L),
        pe.viewport(w),
        pe.scissor(Y),
        pe.setScissorTest(V),
        Z)
      ) {
        const le = Se.get(m.texture);
        M.framebufferTexture2D(
          M.FRAMEBUFFER,
          M.COLOR_ATTACHMENT0,
          M.TEXTURE_CUBE_MAP_POSITIVE_X + C,
          le.__webglTexture,
          y,
        );
      } else if (ae) {
        const le = Se.get(m.texture),
          be = C;
        M.framebufferTextureLayer(
          M.FRAMEBUFFER,
          M.COLOR_ATTACHMENT0,
          le.__webglTexture,
          y,
          be,
        );
      } else if (m !== null && y !== 0) {
        const le = Se.get(m.texture);
        M.framebufferTexture2D(
          M.FRAMEBUFFER,
          M.COLOR_ATTACHMENT0,
          M.TEXTURE_2D,
          le.__webglTexture,
          y,
        );
      }
      E = -1;
    }),
      (this.readRenderTargetPixels = function (m, C, y, N, L, Z, ae, ue = 0) {
        if (!(m && m.isWebGLRenderTarget)) {
          console.error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
          return;
        }
        let le = Se.get(m).__webglFramebuffer;
        if ((m.isWebGLCubeRenderTarget && ae !== void 0 && (le = le[ae]), le)) {
          pe.bindFramebuffer(M.FRAMEBUFFER, le);
          try {
            const be = m.textures[ue],
              Ce = be.format,
              Ee = be.type;
            if (!Ye.textureFormatReadable(Ce)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
              );
              return;
            }
            if (!Ye.textureTypeReadable(Ee)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
              return;
            }
            C >= 0 &&
              C <= m.width - N &&
              y >= 0 &&
              y <= m.height - L &&
              (m.textures.length > 1 && M.readBuffer(M.COLOR_ATTACHMENT0 + ue),
              M.readPixels(C, y, N, L, te.convert(Ce), te.convert(Ee), Z));
          } finally {
            const be = B !== null ? Se.get(B).__webglFramebuffer : null;
            pe.bindFramebuffer(M.FRAMEBUFFER, be);
          }
        }
      }),
      (this.readRenderTargetPixelsAsync = async function (
        m,
        C,
        y,
        N,
        L,
        Z,
        ae,
        ue = 0,
      ) {
        if (!(m && m.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
        let le = Se.get(m).__webglFramebuffer;
        if ((m.isWebGLCubeRenderTarget && ae !== void 0 && (le = le[ae]), le))
          if (C >= 0 && C <= m.width - N && y >= 0 && y <= m.height - L) {
            pe.bindFramebuffer(M.FRAMEBUFFER, le);
            const be = m.textures[ue],
              Ce = be.format,
              Ee = be.type;
            if (!Ye.textureFormatReadable(Ce))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
              );
            if (!Ye.textureTypeReadable(Ee))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
            const Ne = M.createBuffer();
            (M.bindBuffer(M.PIXEL_PACK_BUFFER, Ne),
              M.bufferData(M.PIXEL_PACK_BUFFER, Z.byteLength, M.STREAM_READ),
              m.textures.length > 1 && M.readBuffer(M.COLOR_ATTACHMENT0 + ue),
              M.readPixels(C, y, N, L, te.convert(Ce), te.convert(Ee), 0));
            const Xe = B !== null ? Se.get(B).__webglFramebuffer : null;
            pe.bindFramebuffer(M.FRAMEBUFFER, Xe);
            const rt = M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              M.flush(),
              await Fa(M, rt, 4),
              M.bindBuffer(M.PIXEL_PACK_BUFFER, Ne),
              M.getBufferSubData(M.PIXEL_PACK_BUFFER, 0, Z),
              M.deleteBuffer(Ne),
              M.deleteSync(rt),
              Z
            );
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
            );
      }),
      (this.copyFramebufferToTexture = function (m, C = null, y = 0) {
        const N = Math.pow(2, -y),
          L = Math.floor(m.image.width * N),
          Z = Math.floor(m.image.height * N),
          ae = C !== null ? C.x : 0,
          ue = C !== null ? C.y : 0;
        (we.setTexture2D(m, 0),
          M.copyTexSubImage2D(M.TEXTURE_2D, y, 0, 0, ae, ue, L, Z),
          pe.unbindTexture());
      }));
    const Ua = M.createFramebuffer(),
      Da = M.createFramebuffer();
    ((this.copyTextureToTexture = function (
      m,
      C,
      y = null,
      N = null,
      L = 0,
      Z = null,
    ) {
      Z === null &&
        (L !== 0
          ? (bn(
              "WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.",
            ),
            (Z = L),
            (L = 0))
          : (Z = 0));
      let ae, ue, le, be, Ce, Ee, Ne, Xe, rt;
      const Ze = m.isCompressedTexture ? m.mipmaps[Z] : m.image;
      if (y !== null)
        ((ae = y.max.x - y.min.x),
          (ue = y.max.y - y.min.y),
          (le = y.isBox3 ? y.max.z - y.min.z : 1),
          (be = y.min.x),
          (Ce = y.min.y),
          (Ee = y.isBox3 ? y.min.z : 0));
      else {
        const vt = Math.pow(2, -L);
        ((ae = Math.floor(Ze.width * vt)),
          (ue = Math.floor(Ze.height * vt)),
          m.isDataArrayTexture
            ? (le = Ze.depth)
            : m.isData3DTexture
              ? (le = Math.floor(Ze.depth * vt))
              : (le = 1),
          (be = 0),
          (Ce = 0),
          (Ee = 0));
      }
      N !== null
        ? ((Ne = N.x), (Xe = N.y), (rt = N.z))
        : ((Ne = 0), (Xe = 0), (rt = 0));
      const Ke = te.convert(C.format),
        Te = te.convert(C.type);
      let tt;
      (C.isData3DTexture
        ? (we.setTexture3D(C, 0), (tt = M.TEXTURE_3D))
        : C.isDataArrayTexture || C.isCompressedArrayTexture
          ? (we.setTexture2DArray(C, 0), (tt = M.TEXTURE_2D_ARRAY))
          : (we.setTexture2D(C, 0), (tt = M.TEXTURE_2D)),
        M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL, C.flipY),
        M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL, C.premultiplyAlpha),
        M.pixelStorei(M.UNPACK_ALIGNMENT, C.unpackAlignment));
      const Be = M.getParameter(M.UNPACK_ROW_LENGTH),
        pt = M.getParameter(M.UNPACK_IMAGE_HEIGHT),
        $t = M.getParameter(M.UNPACK_SKIP_PIXELS),
        ht = M.getParameter(M.UNPACK_SKIP_ROWS),
        sn = M.getParameter(M.UNPACK_SKIP_IMAGES);
      (M.pixelStorei(M.UNPACK_ROW_LENGTH, Ze.width),
        M.pixelStorei(M.UNPACK_IMAGE_HEIGHT, Ze.height),
        M.pixelStorei(M.UNPACK_SKIP_PIXELS, be),
        M.pixelStorei(M.UNPACK_SKIP_ROWS, Ce),
        M.pixelStorei(M.UNPACK_SKIP_IMAGES, Ee));
      const Qe = m.isDataArrayTexture || m.isData3DTexture,
        gt = C.isDataArrayTexture || C.isData3DTexture;
      if (m.isDepthTexture) {
        const vt = Se.get(m),
          ct = Se.get(C),
          ft = Se.get(vt.__renderTarget),
          Gn = Se.get(ct.__renderTarget);
        (pe.bindFramebuffer(M.READ_FRAMEBUFFER, ft.__webglFramebuffer),
          pe.bindFramebuffer(M.DRAW_FRAMEBUFFER, Gn.__webglFramebuffer));
        for (let Gt = 0; Gt < le; Gt++)
          (Qe &&
            (M.framebufferTextureLayer(
              M.READ_FRAMEBUFFER,
              M.COLOR_ATTACHMENT0,
              Se.get(m).__webglTexture,
              L,
              Ee + Gt,
            ),
            M.framebufferTextureLayer(
              M.DRAW_FRAMEBUFFER,
              M.COLOR_ATTACHMENT0,
              Se.get(C).__webglTexture,
              Z,
              rt + Gt,
            )),
            M.blitFramebuffer(
              be,
              Ce,
              ae,
              ue,
              Ne,
              Xe,
              ae,
              ue,
              M.DEPTH_BUFFER_BIT,
              M.NEAREST,
            ));
        (pe.bindFramebuffer(M.READ_FRAMEBUFFER, null),
          pe.bindFramebuffer(M.DRAW_FRAMEBUFFER, null));
      } else if (L !== 0 || m.isRenderTargetTexture || Se.has(m)) {
        const vt = Se.get(m),
          ct = Se.get(C);
        (pe.bindFramebuffer(M.READ_FRAMEBUFFER, Ua),
          pe.bindFramebuffer(M.DRAW_FRAMEBUFFER, Da));
        for (let ft = 0; ft < le; ft++)
          (Qe
            ? M.framebufferTextureLayer(
                M.READ_FRAMEBUFFER,
                M.COLOR_ATTACHMENT0,
                vt.__webglTexture,
                L,
                Ee + ft,
              )
            : M.framebufferTexture2D(
                M.READ_FRAMEBUFFER,
                M.COLOR_ATTACHMENT0,
                M.TEXTURE_2D,
                vt.__webglTexture,
                L,
              ),
            gt
              ? M.framebufferTextureLayer(
                  M.DRAW_FRAMEBUFFER,
                  M.COLOR_ATTACHMENT0,
                  ct.__webglTexture,
                  Z,
                  rt + ft,
                )
              : M.framebufferTexture2D(
                  M.DRAW_FRAMEBUFFER,
                  M.COLOR_ATTACHMENT0,
                  M.TEXTURE_2D,
                  ct.__webglTexture,
                  Z,
                ),
            L !== 0
              ? M.blitFramebuffer(
                  be,
                  Ce,
                  ae,
                  ue,
                  Ne,
                  Xe,
                  ae,
                  ue,
                  M.COLOR_BUFFER_BIT,
                  M.NEAREST,
                )
              : gt
                ? M.copyTexSubImage3D(tt, Z, Ne, Xe, rt + ft, be, Ce, ae, ue)
                : M.copyTexSubImage2D(tt, Z, Ne, Xe, be, Ce, ae, ue));
        (pe.bindFramebuffer(M.READ_FRAMEBUFFER, null),
          pe.bindFramebuffer(M.DRAW_FRAMEBUFFER, null));
      } else
        gt
          ? m.isDataTexture || m.isData3DTexture
            ? M.texSubImage3D(tt, Z, Ne, Xe, rt, ae, ue, le, Ke, Te, Ze.data)
            : C.isCompressedArrayTexture
              ? M.compressedTexSubImage3D(
                  tt,
                  Z,
                  Ne,
                  Xe,
                  rt,
                  ae,
                  ue,
                  le,
                  Ke,
                  Ze.data,
                )
              : M.texSubImage3D(tt, Z, Ne, Xe, rt, ae, ue, le, Ke, Te, Ze)
          : m.isDataTexture
            ? M.texSubImage2D(M.TEXTURE_2D, Z, Ne, Xe, ae, ue, Ke, Te, Ze.data)
            : m.isCompressedTexture
              ? M.compressedTexSubImage2D(
                  M.TEXTURE_2D,
                  Z,
                  Ne,
                  Xe,
                  Ze.width,
                  Ze.height,
                  Ke,
                  Ze.data,
                )
              : M.texSubImage2D(M.TEXTURE_2D, Z, Ne, Xe, ae, ue, Ke, Te, Ze);
      (M.pixelStorei(M.UNPACK_ROW_LENGTH, Be),
        M.pixelStorei(M.UNPACK_IMAGE_HEIGHT, pt),
        M.pixelStorei(M.UNPACK_SKIP_PIXELS, $t),
        M.pixelStorei(M.UNPACK_SKIP_ROWS, ht),
        M.pixelStorei(M.UNPACK_SKIP_IMAGES, sn),
        Z === 0 && C.generateMipmaps && M.generateMipmap(tt),
        pe.unbindTexture());
    }),
      (this.copyTextureToTexture3D = function (
        m,
        C,
        y = null,
        N = null,
        L = 0,
      ) {
        return (
          bn(
            'WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.',
          ),
          this.copyTextureToTexture(m, C, y, N, L)
        );
      }),
      (this.initRenderTarget = function (m) {
        Se.get(m).__webglFramebuffer === void 0 && we.setupRenderTarget(m);
      }),
      (this.initTexture = function (m) {
        (m.isCubeTexture
          ? we.setTextureCube(m, 0)
          : m.isData3DTexture
            ? we.setTexture3D(m, 0)
            : m.isDataArrayTexture || m.isCompressedArrayTexture
              ? we.setTexture2DArray(m, 0)
              : we.setTexture2D(m, 0),
          pe.unbindTexture());
      }),
      (this.resetState = function () {
        ((U = 0), (I = 0), (B = null), pe.reset(), Pe.reset());
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(
          new CustomEvent("observe", { detail: this }),
        ));
  }
  get coordinateSystem() {
    return Ba;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(n) {
    this._outputColorSpace = n;
    const t = this.getContext();
    ((t.drawingBufferColorSpace = nt._getDrawingBufferColorSpace(n)),
      (t.unpackColorSpace = nt._getUnpackColorSpace()));
  }
}
const wn = {
  name: "CopyShader",
  uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`,
};
class on {
  constructor() {
    ((this.isPass = !0),
      (this.enabled = !0),
      (this.needsSwap = !0),
      (this.clear = !1),
      (this.renderToScreen = !1));
  }
  setSize() {}
  render() {
    console.error("THREE.Pass: .render() must be implemented in derived pass.");
  }
  dispose() {}
}
const td = new vi(-1, 1, 1, -1, 0, 1);
class nd extends En {
  constructor() {
    (super(),
      this.setAttribute("position", new or([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
      this.setAttribute("uv", new or([0, 2, 0, 0, 2, 0], 2)));
  }
}
const id = new nd();
class Si {
  constructor(n) {
    this._mesh = new At(id, n);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(n) {
    n.render(this._mesh, td);
  }
  get material() {
    return this._mesh.material;
  }
  set material(n) {
    this._mesh.material = n;
  }
}
class rd extends on {
  constructor(n, t = "tDiffuse") {
    (super(),
      (this.textureID = t),
      (this.uniforms = null),
      (this.material = null),
      n instanceof mt
        ? ((this.uniforms = n.uniforms), (this.material = n))
        : n &&
          ((this.uniforms = _n.clone(n.uniforms)),
          (this.material = new mt({
            name: n.name !== void 0 ? n.name : "unspecified",
            defines: Object.assign({}, n.defines),
            uniforms: this.uniforms,
            vertexShader: n.vertexShader,
            fragmentShader: n.fragmentShader,
          }))),
      (this._fsQuad = new Si(this.material)));
  }
  render(n, t, i) {
    (this.uniforms[this.textureID] &&
      (this.uniforms[this.textureID].value = i.texture),
      (this._fsQuad.material = this.material),
      this.renderToScreen
        ? (n.setRenderTarget(null), this._fsQuad.render(n))
        : (n.setRenderTarget(t),
          this.clear &&
            n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil),
          this._fsQuad.render(n)));
  }
  dispose() {
    (this.material.dispose(), this._fsQuad.dispose());
  }
}
class yr extends on {
  constructor(n, t) {
    (super(),
      (this.scene = n),
      (this.camera = t),
      (this.clear = !0),
      (this.needsSwap = !1),
      (this.inverse = !1));
  }
  render(n, t, i) {
    const a = n.getContext(),
      r = n.state;
    (r.buffers.color.setMask(!1),
      r.buffers.depth.setMask(!1),
      r.buffers.color.setLocked(!0),
      r.buffers.depth.setLocked(!0));
    let o, s;
    (this.inverse ? ((o = 0), (s = 1)) : ((o = 1), (s = 0)),
      r.buffers.stencil.setTest(!0),
      r.buffers.stencil.setOp(a.REPLACE, a.REPLACE, a.REPLACE),
      r.buffers.stencil.setFunc(a.ALWAYS, o, 4294967295),
      r.buffers.stencil.setClear(s),
      r.buffers.stencil.setLocked(!0),
      n.setRenderTarget(i),
      this.clear && n.clear(),
      n.render(this.scene, this.camera),
      n.setRenderTarget(t),
      this.clear && n.clear(),
      n.render(this.scene, this.camera),
      r.buffers.color.setLocked(!1),
      r.buffers.depth.setLocked(!1),
      r.buffers.color.setMask(!0),
      r.buffers.depth.setMask(!0),
      r.buffers.stencil.setLocked(!1),
      r.buffers.stencil.setFunc(a.EQUAL, 1, 4294967295),
      r.buffers.stencil.setOp(a.KEEP, a.KEEP, a.KEEP),
      r.buffers.stencil.setLocked(!0));
  }
}
class ad extends on {
  constructor() {
    (super(), (this.needsSwap = !1));
  }
  render(n) {
    (n.state.buffers.stencil.setLocked(!1),
      n.state.buffers.stencil.setTest(!1));
  }
}
class zd {
  constructor(n, t) {
    if (
      ((this.renderer = n),
      (this._pixelRatio = n.getPixelRatio()),
      t === void 0)
    ) {
      const i = n.getSize(new je());
      ((this._width = i.width),
        (this._height = i.height),
        (t = new Rt(
          this._width * this._pixelRatio,
          this._height * this._pixelRatio,
          { type: Nt },
        )),
        (t.texture.name = "EffectComposer.rt1"));
    } else ((this._width = t.width), (this._height = t.height));
    ((this.renderTarget1 = t),
      (this.renderTarget2 = t.clone()),
      (this.renderTarget2.texture.name = "EffectComposer.rt2"),
      (this.writeBuffer = this.renderTarget1),
      (this.readBuffer = this.renderTarget2),
      (this.renderToScreen = !0),
      (this.passes = []),
      (this.copyPass = new rd(wn)),
      (this.copyPass.material.blending = Ft),
      (this.clock = new Wo()));
  }
  swapBuffers() {
    const n = this.readBuffer;
    ((this.readBuffer = this.writeBuffer), (this.writeBuffer = n));
  }
  addPass(n) {
    (this.passes.push(n),
      n.setSize(
        this._width * this._pixelRatio,
        this._height * this._pixelRatio,
      ));
  }
  insertPass(n, t) {
    (this.passes.splice(t, 0, n),
      n.setSize(
        this._width * this._pixelRatio,
        this._height * this._pixelRatio,
      ));
  }
  removePass(n) {
    const t = this.passes.indexOf(n);
    t !== -1 && this.passes.splice(t, 1);
  }
  isLastEnabledPass(n) {
    for (let t = n + 1; t < this.passes.length; t++)
      if (this.passes[t].enabled) return !1;
    return !0;
  }
  render(n) {
    n === void 0 && (n = this.clock.getDelta());
    const t = this.renderer.getRenderTarget();
    let i = !1;
    for (let a = 0, r = this.passes.length; a < r; a++) {
      const o = this.passes[a];
      if (o.enabled !== !1) {
        if (
          ((o.renderToScreen =
            this.renderToScreen && this.isLastEnabledPass(a)),
          o.render(this.renderer, this.writeBuffer, this.readBuffer, n, i),
          o.needsSwap)
        ) {
          if (i) {
            const s = this.renderer.getContext(),
              c = this.renderer.state.buffers.stencil;
            (c.setFunc(s.NOTEQUAL, 1, 4294967295),
              this.copyPass.render(
                this.renderer,
                this.writeBuffer,
                this.readBuffer,
                n,
              ),
              c.setFunc(s.EQUAL, 1, 4294967295));
          }
          this.swapBuffers();
        }
        yr !== void 0 &&
          (o instanceof yr ? (i = !0) : o instanceof ad && (i = !1));
      }
    }
    this.renderer.setRenderTarget(t);
  }
  reset(n) {
    if (n === void 0) {
      const t = this.renderer.getSize(new je());
      ((this._pixelRatio = this.renderer.getPixelRatio()),
        (this._width = t.width),
        (this._height = t.height),
        (n = this.renderTarget1.clone()),
        n.setSize(
          this._width * this._pixelRatio,
          this._height * this._pixelRatio,
        ));
    }
    (this.renderTarget1.dispose(),
      this.renderTarget2.dispose(),
      (this.renderTarget1 = n),
      (this.renderTarget2 = n.clone()),
      (this.writeBuffer = this.renderTarget1),
      (this.readBuffer = this.renderTarget2));
  }
  setSize(n, t) {
    ((this._width = n), (this._height = t));
    const i = this._width * this._pixelRatio,
      a = this._height * this._pixelRatio;
    (this.renderTarget1.setSize(i, a), this.renderTarget2.setSize(i, a));
    for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(i, a);
  }
  setPixelRatio(n) {
    ((this._pixelRatio = n), this.setSize(this._width, this._height));
  }
  dispose() {
    (this.renderTarget1.dispose(),
      this.renderTarget2.dispose(),
      this.copyPass.dispose());
  }
}
class Wd extends on {
  constructor(n, t, i = null, a = null, r = null) {
    (super(),
      (this.scene = n),
      (this.camera = t),
      (this.overrideMaterial = i),
      (this.clearColor = a),
      (this.clearAlpha = r),
      (this.clear = !0),
      (this.clearDepth = !1),
      (this.needsSwap = !1),
      (this._oldClearColor = new Oe()));
  }
  render(n, t, i) {
    const a = n.autoClear;
    n.autoClear = !1;
    let r, o;
    (this.overrideMaterial !== null &&
      ((o = this.scene.overrideMaterial),
      (this.scene.overrideMaterial = this.overrideMaterial)),
      this.clearColor !== null &&
        (n.getClearColor(this._oldClearColor),
        n.setClearColor(this.clearColor, n.getClearAlpha())),
      this.clearAlpha !== null &&
        ((r = n.getClearAlpha()), n.setClearAlpha(this.clearAlpha)),
      this.clearDepth == !0 && n.clearDepth(),
      n.setRenderTarget(this.renderToScreen ? null : i),
      this.clear === !0 &&
        n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil),
      n.render(this.scene, this.camera),
      this.clearColor !== null && n.setClearColor(this._oldClearColor),
      this.clearAlpha !== null && n.setClearAlpha(r),
      this.overrideMaterial !== null && (this.scene.overrideMaterial = o),
      (n.autoClear = a));
  }
}
const od = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new Oe(0) },
    defaultOpacity: { value: 0 },
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`,
};
class vn extends on {
  constructor(n, t = 1, i, a) {
    (super(),
      (this.strength = t),
      (this.radius = i),
      (this.threshold = a),
      (this.resolution = n !== void 0 ? new je(n.x, n.y) : new je(256, 256)),
      (this.clearColor = new Oe(0, 0, 0)),
      (this.needsSwap = !1),
      (this.renderTargetsHorizontal = []),
      (this.renderTargetsVertical = []),
      (this.nMips = 5));
    let r = Math.round(this.resolution.x / 2),
      o = Math.round(this.resolution.y / 2);
    ((this.renderTargetBright = new Rt(r, o, { type: Nt })),
      (this.renderTargetBright.texture.name = "UnrealBloomPass.bright"),
      (this.renderTargetBright.texture.generateMipmaps = !1));
    for (let h = 0; h < this.nMips; h++) {
      const d = new Rt(r, o, { type: Nt });
      ((d.texture.name = "UnrealBloomPass.h" + h),
        (d.texture.generateMipmaps = !1),
        this.renderTargetsHorizontal.push(d));
      const _ = new Rt(r, o, { type: Nt });
      ((_.texture.name = "UnrealBloomPass.v" + h),
        (_.texture.generateMipmaps = !1),
        this.renderTargetsVertical.push(_),
        (r = Math.round(r / 2)),
        (o = Math.round(o / 2)));
    }
    const s = od;
    ((this.highPassUniforms = _n.clone(s.uniforms)),
      (this.highPassUniforms.luminosityThreshold.value = a),
      (this.highPassUniforms.smoothWidth.value = 0.01),
      (this.materialHighPassFilter = new mt({
        uniforms: this.highPassUniforms,
        vertexShader: s.vertexShader,
        fragmentShader: s.fragmentShader,
      })),
      (this.separableBlurMaterials = []));
    const c = [3, 5, 7, 9, 11];
    ((r = Math.round(this.resolution.x / 2)),
      (o = Math.round(this.resolution.y / 2)));
    for (let h = 0; h < this.nMips; h++)
      (this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),
        (this.separableBlurMaterials[h].uniforms.invSize.value = new je(
          1 / r,
          1 / o,
        )),
        (r = Math.round(r / 2)),
        (o = Math.round(o / 2)));
    ((this.compositeMaterial = this._getCompositeMaterial(this.nMips)),
      (this.compositeMaterial.uniforms.blurTexture1.value =
        this.renderTargetsVertical[0].texture),
      (this.compositeMaterial.uniforms.blurTexture2.value =
        this.renderTargetsVertical[1].texture),
      (this.compositeMaterial.uniforms.blurTexture3.value =
        this.renderTargetsVertical[2].texture),
      (this.compositeMaterial.uniforms.blurTexture4.value =
        this.renderTargetsVertical[3].texture),
      (this.compositeMaterial.uniforms.blurTexture5.value =
        this.renderTargetsVertical[4].texture),
      (this.compositeMaterial.uniforms.bloomStrength.value = t),
      (this.compositeMaterial.uniforms.bloomRadius.value = 0.1));
    const u = [1, 0.8, 0.6, 0.4, 0.2];
    ((this.compositeMaterial.uniforms.bloomFactors.value = u),
      (this.bloomTintColors = [
        new Ie(1, 1, 1),
        new Ie(1, 1, 1),
        new Ie(1, 1, 1),
        new Ie(1, 1, 1),
        new Ie(1, 1, 1),
      ]),
      (this.compositeMaterial.uniforms.bloomTintColors.value =
        this.bloomTintColors),
      (this.copyUniforms = _n.clone(wn.uniforms)),
      (this.blendMaterial = new mt({
        uniforms: this.copyUniforms,
        vertexShader: wn.vertexShader,
        fragmentShader: wn.fragmentShader,
        blending: fi,
        depthTest: !1,
        depthWrite: !1,
        transparent: !0,
      })),
      (this._oldClearColor = new Oe()),
      (this._oldClearAlpha = 1),
      (this._basic = new Yt()),
      (this._fsQuad = new Si(null)));
  }
  dispose() {
    for (let n = 0; n < this.renderTargetsHorizontal.length; n++)
      this.renderTargetsHorizontal[n].dispose();
    for (let n = 0; n < this.renderTargetsVertical.length; n++)
      this.renderTargetsVertical[n].dispose();
    this.renderTargetBright.dispose();
    for (let n = 0; n < this.separableBlurMaterials.length; n++)
      this.separableBlurMaterials[n].dispose();
    (this.compositeMaterial.dispose(),
      this.blendMaterial.dispose(),
      this._basic.dispose(),
      this._fsQuad.dispose());
  }
  setSize(n, t) {
    let i = Math.round(n / 2),
      a = Math.round(t / 2);
    this.renderTargetBright.setSize(i, a);
    for (let r = 0; r < this.nMips; r++)
      (this.renderTargetsHorizontal[r].setSize(i, a),
        this.renderTargetsVertical[r].setSize(i, a),
        (this.separableBlurMaterials[r].uniforms.invSize.value = new je(
          1 / i,
          1 / a,
        )),
        (i = Math.round(i / 2)),
        (a = Math.round(a / 2)));
  }
  render(n, t, i, a, r) {
    (n.getClearColor(this._oldClearColor),
      (this._oldClearAlpha = n.getClearAlpha()));
    const o = n.autoClear;
    ((n.autoClear = !1),
      n.setClearColor(this.clearColor, 0),
      r && n.state.buffers.stencil.setTest(!1),
      this.renderToScreen &&
        ((this._fsQuad.material = this._basic),
        (this._basic.map = i.texture),
        n.setRenderTarget(null),
        n.clear(),
        this._fsQuad.render(n)),
      (this.highPassUniforms.tDiffuse.value = i.texture),
      (this.highPassUniforms.luminosityThreshold.value = this.threshold),
      (this._fsQuad.material = this.materialHighPassFilter),
      n.setRenderTarget(this.renderTargetBright),
      n.clear(),
      this._fsQuad.render(n));
    let s = this.renderTargetBright;
    for (let c = 0; c < this.nMips; c++)
      ((this._fsQuad.material = this.separableBlurMaterials[c]),
        (this.separableBlurMaterials[c].uniforms.colorTexture.value =
          s.texture),
        (this.separableBlurMaterials[c].uniforms.direction.value =
          vn.BlurDirectionX),
        n.setRenderTarget(this.renderTargetsHorizontal[c]),
        n.clear(),
        this._fsQuad.render(n),
        (this.separableBlurMaterials[c].uniforms.colorTexture.value =
          this.renderTargetsHorizontal[c].texture),
        (this.separableBlurMaterials[c].uniforms.direction.value =
          vn.BlurDirectionY),
        n.setRenderTarget(this.renderTargetsVertical[c]),
        n.clear(),
        this._fsQuad.render(n),
        (s = this.renderTargetsVertical[c]));
    ((this._fsQuad.material = this.compositeMaterial),
      (this.compositeMaterial.uniforms.bloomStrength.value = this.strength),
      (this.compositeMaterial.uniforms.bloomRadius.value = this.radius),
      (this.compositeMaterial.uniforms.bloomTintColors.value =
        this.bloomTintColors),
      n.setRenderTarget(this.renderTargetsHorizontal[0]),
      n.clear(),
      this._fsQuad.render(n),
      (this._fsQuad.material = this.blendMaterial),
      (this.copyUniforms.tDiffuse.value =
        this.renderTargetsHorizontal[0].texture),
      r && n.state.buffers.stencil.setTest(!0),
      this.renderToScreen
        ? (n.setRenderTarget(null), this._fsQuad.render(n))
        : (n.setRenderTarget(i), this._fsQuad.render(n)),
      n.setClearColor(this._oldClearColor, this._oldClearAlpha),
      (n.autoClear = o));
  }
  _getSeparableBlurMaterial(n) {
    const t = [];
    for (let i = 0; i < n; i++)
      t.push((0.39894 * Math.exp((-0.5 * i * i) / (n * n))) / n);
    return new mt({
      defines: { KERNEL_RADIUS: n },
      uniforms: {
        colorTexture: { value: null },
        invSize: { value: new je(0.5, 0.5) },
        direction: { value: new je(0.5, 0.5) },
        gaussianCoefficients: { value: t },
      },
      vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
      fragmentShader: `#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`,
    });
  }
  _getCompositeMaterial(n) {
    return new mt({
      defines: { NUM_MIPS: n },
      uniforms: {
        blurTexture1: { value: null },
        blurTexture2: { value: null },
        blurTexture3: { value: null },
        blurTexture4: { value: null },
        blurTexture5: { value: null },
        bloomStrength: { value: 1 },
        bloomFactors: { value: null },
        bloomTintColors: { value: null },
        bloomRadius: { value: 0 },
      },
      vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
      fragmentShader: `varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`,
    });
  }
}
vn.BlurDirectionX = new je(1, 0);
vn.BlurDirectionY = new je(0, 1);
const Rn = {
  name: "OutputShader",
  uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 } },
  vertexShader: `
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`,
};
class Xd extends on {
  constructor() {
    (super(),
      (this.uniforms = _n.clone(Rn.uniforms)),
      (this.material = new Xo({
        name: Rn.name,
        uniforms: this.uniforms,
        vertexShader: Rn.vertexShader,
        fragmentShader: Rn.fragmentShader,
      })),
      (this._fsQuad = new Si(this.material)),
      (this._outputColorSpace = null),
      (this._toneMapping = null));
  }
  render(n, t, i) {
    ((this.uniforms.tDiffuse.value = i.texture),
      (this.uniforms.toneMappingExposure.value = n.toneMappingExposure),
      (this._outputColorSpace !== n.outputColorSpace ||
        this._toneMapping !== n.toneMapping) &&
        ((this._outputColorSpace = n.outputColorSpace),
        (this._toneMapping = n.toneMapping),
        (this.material.defines = {}),
        nt.getTransfer(this._outputColorSpace) === qe &&
          (this.material.defines.SRGB_TRANSFER = ""),
        this._toneMapping === da
          ? (this.material.defines.LINEAR_TONE_MAPPING = "")
          : this._toneMapping === ua
            ? (this.material.defines.REINHARD_TONE_MAPPING = "")
            : this._toneMapping === fa
              ? (this.material.defines.CINEON_TONE_MAPPING = "")
              : this._toneMapping === ca
                ? (this.material.defines.ACES_FILMIC_TONE_MAPPING = "")
                : this._toneMapping === la
                  ? (this.material.defines.AGX_TONE_MAPPING = "")
                  : this._toneMapping === sa
                    ? (this.material.defines.NEUTRAL_TONE_MAPPING = "")
                    : this._toneMapping === oa &&
                      (this.material.defines.CUSTOM_TONE_MAPPING = ""),
        (this.material.needsUpdate = !0)),
      this.renderToScreen === !0
        ? (n.setRenderTarget(null), this._fsQuad.render(n))
        : (n.setRenderTarget(t),
          this.clear &&
            n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil),
          this._fsQuad.render(n)));
  }
  dispose() {
    (this.material.dispose(), this._fsQuad.dispose());
  }
}
function Kd(e, n = !1) {
  const t = e[0].index !== null,
    i = new Set(Object.keys(e[0].attributes)),
    a = new Set(Object.keys(e[0].morphAttributes)),
    r = {},
    o = {},
    s = e[0].morphTargetsRelative,
    c = new En();
  let u = 0;
  for (let h = 0; h < e.length; ++h) {
    const d = e[h];
    let _ = 0;
    if (t !== (d.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      );
    for (const v in d.attributes) {
      if (!i.has(v))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              '. All geometries must have compatible attributes; make sure "' +
              v +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (r[v] === void 0 && (r[v] = []), r[v].push(d.attributes[v]), _++);
    }
    if (_ !== i.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      );
    if (s !== d.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      );
    for (const v in d.morphAttributes) {
      if (!a.has(v))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        );
      (o[v] === void 0 && (o[v] = []), o[v].push(d.morphAttributes[v]));
    }
    if (n) {
      let v;
      if (t) v = d.index.count;
      else if (d.attributes.position !== void 0)
        v = d.attributes.position.count;
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        );
      (c.addGroup(u, v, h), (u += v));
    }
  }
  if (t) {
    let h = 0;
    const d = [];
    for (let _ = 0; _ < e.length; ++_) {
      const v = e[_].index;
      for (let b = 0; b < v.count; ++b) d.push(v.getX(b) + h);
      h += e[_].attributes.position.count;
    }
    c.setIndex(d);
  }
  for (const h in r) {
    const d = Nr(r[h]);
    if (!d)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
            h +
            " attribute.",
        ),
        null
      );
    c.setAttribute(h, d);
  }
  for (const h in o) {
    const d = o[h][0].length;
    if (d === 0) break;
    ((c.morphAttributes = c.morphAttributes || {}),
      (c.morphAttributes[h] = []));
    for (let _ = 0; _ < d; ++_) {
      const v = [];
      for (let R = 0; R < o[h].length; ++R) v.push(o[h][R][_]);
      const b = Nr(v);
      if (!b)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
              h +
              " morphAttribute.",
          ),
          null
        );
      c.morphAttributes[h].push(b);
    }
  }
  return c;
}
function Nr(e) {
  let n,
    t,
    i,
    a = -1,
    r = 0;
  for (let u = 0; u < e.length; ++u) {
    const h = e[u];
    if ((n === void 0 && (n = h.array.constructor), n !== h.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      );
    if ((t === void 0 && (t = h.itemSize), t !== h.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      );
    if ((i === void 0 && (i = h.normalized), i !== h.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      );
    if ((a === -1 && (a = h.gpuType), a !== h.gpuType))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
        ),
        null
      );
    r += h.count * t;
  }
  const o = new n(r),
    s = new Ot(o, t, i);
  let c = 0;
  for (let u = 0; u < e.length; ++u) {
    const h = e[u];
    if (h.isInterleavedBufferAttribute) {
      const d = c / t;
      for (let _ = 0, v = h.count; _ < v; _++)
        for (let b = 0; b < t; b++) {
          const R = h.getComponent(_, b);
          s.setComponent(_ + d, b, R);
        }
    } else o.set(h.array, c);
    c += h.count * t;
  }
  return (a !== void 0 && (s.gpuType = a), s);
}
function Or(e, n) {
  if (n === Ko)
    return (
      console.warn(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.",
      ),
      e
    );
  if (n === pi || n === pa) {
    let t = e.getIndex();
    if (t === null) {
      const o = [],
        s = e.getAttribute("position");
      if (s !== void 0) {
        for (let c = 0; c < s.count; c++) o.push(c);
        (e.setIndex(o), (t = e.getIndex()));
      } else
        return (
          console.error(
            "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.",
          ),
          e
        );
    }
    const i = t.count - 2,
      a = [];
    if (n === pi)
      for (let o = 1; o <= i; o++)
        (a.push(t.getX(0)), a.push(t.getX(o)), a.push(t.getX(o + 1)));
    else
      for (let o = 0; o < i; o++)
        o % 2 === 0
          ? (a.push(t.getX(o)), a.push(t.getX(o + 1)), a.push(t.getX(o + 2)))
          : (a.push(t.getX(o + 2)), a.push(t.getX(o + 1)), a.push(t.getX(o)));
    a.length / 3 !== i &&
      console.error(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.",
      );
    const r = e.clone();
    return (r.setIndex(a), r.clearGroups(), r);
  } else
    return (
      console.error(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",
        n,
      ),
      e
    );
}
class Yd extends Yo {
  constructor(n) {
    (super(n),
      (this.dracoLoader = null),
      (this.ktx2Loader = null),
      (this.meshoptDecoder = null),
      (this.pluginCallbacks = []),
      this.register(function (t) {
        return new ud(t);
      }),
      this.register(function (t) {
        return new dd(t);
      }),
      this.register(function (t) {
        return new Td(t);
      }),
      this.register(function (t) {
        return new Md(t);
      }),
      this.register(function (t) {
        return new xd(t);
      }),
      this.register(function (t) {
        return new hd(t);
      }),
      this.register(function (t) {
        return new md(t);
      }),
      this.register(function (t) {
        return new _d(t);
      }),
      this.register(function (t) {
        return new gd(t);
      }),
      this.register(function (t) {
        return new fd(t);
      }),
      this.register(function (t) {
        return new vd(t);
      }),
      this.register(function (t) {
        return new pd(t);
      }),
      this.register(function (t) {
        return new Sd(t);
      }),
      this.register(function (t) {
        return new Ed(t);
      }),
      this.register(function (t) {
        return new ld(t);
      }),
      this.register(function (t) {
        return new Ad(t);
      }),
      this.register(function (t) {
        return new Rd(t);
      }));
  }
  load(n, t, i, a) {
    const r = this;
    let o;
    if (this.resourcePath !== "") o = this.resourcePath;
    else if (this.path !== "") {
      const u = pn.extractUrlBase(n);
      o = pn.resolveURL(u, this.path);
    } else o = pn.extractUrlBase(n);
    this.manager.itemStart(n);
    const s = function (u) {
        (a ? a(u) : console.error(u),
          r.manager.itemError(n),
          r.manager.itemEnd(n));
      },
      c = new ha(this.manager);
    (c.setPath(this.path),
      c.setResponseType("arraybuffer"),
      c.setRequestHeader(this.requestHeader),
      c.setWithCredentials(this.withCredentials),
      c.load(
        n,
        function (u) {
          try {
            r.parse(
              u,
              o,
              function (h) {
                (t(h), r.manager.itemEnd(n));
              },
              s,
            );
          } catch (h) {
            s(h);
          }
        },
        i,
        s,
      ));
  }
  setDRACOLoader(n) {
    return ((this.dracoLoader = n), this);
  }
  setKTX2Loader(n) {
    return ((this.ktx2Loader = n), this);
  }
  setMeshoptDecoder(n) {
    return ((this.meshoptDecoder = n), this);
  }
  register(n) {
    return (
      this.pluginCallbacks.indexOf(n) === -1 && this.pluginCallbacks.push(n),
      this
    );
  }
  unregister(n) {
    return (
      this.pluginCallbacks.indexOf(n) !== -1 &&
        this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n), 1),
      this
    );
  }
  parse(n, t, i, a) {
    let r;
    const o = {},
      s = {},
      c = new TextDecoder();
    if (typeof n == "string") r = JSON.parse(n);
    else if (n instanceof ArrayBuffer)
      if (c.decode(new Uint8Array(n, 0, 4)) === Aa) {
        try {
          o[ye.KHR_BINARY_GLTF] = new bd(n);
        } catch (d) {
          a && a(d);
          return;
        }
        r = JSON.parse(o[ye.KHR_BINARY_GLTF].content);
      } else r = JSON.parse(c.decode(n));
    else r = n;
    if (r.asset === void 0 || r.asset.version[0] < 2) {
      a &&
        a(
          new Error(
            "THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.",
          ),
        );
      return;
    }
    const u = new Gd(r, {
      path: t || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder,
    });
    u.fileLoader.setRequestHeader(this.requestHeader);
    for (let h = 0; h < this.pluginCallbacks.length; h++) {
      const d = this.pluginCallbacks[h](u);
      (d.name ||
        console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),
        (s[d.name] = d),
        (o[d.name] = !0));
    }
    if (r.extensionsUsed)
      for (let h = 0; h < r.extensionsUsed.length; ++h) {
        const d = r.extensionsUsed[h],
          _ = r.extensionsRequired || [];
        switch (d) {
          case ye.KHR_MATERIALS_UNLIT:
            o[d] = new cd();
            break;
          case ye.KHR_DRACO_MESH_COMPRESSION:
            o[d] = new Cd(r, this.dracoLoader);
            break;
          case ye.KHR_TEXTURE_TRANSFORM:
            o[d] = new Pd();
            break;
          case ye.KHR_MESH_QUANTIZATION:
            o[d] = new Ld();
            break;
          default:
            _.indexOf(d) >= 0 &&
              s[d] === void 0 &&
              console.warn('THREE.GLTFLoader: Unknown extension "' + d + '".');
        }
      }
    (u.setExtensions(o), u.setPlugins(s), u.parse(i, a));
  }
  parseAsync(n, t) {
    const i = this;
    return new Promise(function (a, r) {
      i.parse(n, t, a, r);
    });
  }
}
function sd() {
  let e = {};
  return {
    get: function (n) {
      return e[n];
    },
    add: function (n, t) {
      e[n] = t;
    },
    remove: function (n) {
      delete e[n];
    },
    removeAll: function () {
      e = {};
    },
  };
}
const ye = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_MATERIALS_BUMP: "EXT_materials_bump",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing",
};
class ld {
  constructor(n) {
    ((this.parser = n),
      (this.name = ye.KHR_LIGHTS_PUNCTUAL),
      (this.cache = { refs: {}, uses: {} }));
  }
  _markDefs() {
    const n = this.parser,
      t = this.parser.json.nodes || [];
    for (let i = 0, a = t.length; i < a; i++) {
      const r = t[i];
      r.extensions &&
        r.extensions[this.name] &&
        r.extensions[this.name].light !== void 0 &&
        n._addNodeRef(this.cache, r.extensions[this.name].light);
    }
  }
  _loadLight(n) {
    const t = this.parser,
      i = "light:" + n;
    let a = t.cache.get(i);
    if (a) return a;
    const r = t.json,
      c = (((r.extensions && r.extensions[this.name]) || {}).lights || [])[n];
    let u;
    const h = new Oe(16777215);
    c.color !== void 0 && h.setRGB(c.color[0], c.color[1], c.color[2], _t);
    const d = c.range !== void 0 ? c.range : 0;
    switch (c.type) {
      case "directional":
        ((u = new $o(h)), u.target.position.set(0, 0, -1), u.add(u.target));
        break;
      case "point":
        ((u = new jo(h)), (u.distance = d));
        break;
      case "spot":
        ((u = new qo(h)),
          (u.distance = d),
          (c.spot = c.spot || {}),
          (c.spot.innerConeAngle =
            c.spot.innerConeAngle !== void 0 ? c.spot.innerConeAngle : 0),
          (c.spot.outerConeAngle =
            c.spot.outerConeAngle !== void 0
              ? c.spot.outerConeAngle
              : Math.PI / 4),
          (u.angle = c.spot.outerConeAngle),
          (u.penumbra = 1 - c.spot.innerConeAngle / c.spot.outerConeAngle),
          u.target.position.set(0, 0, -1),
          u.add(u.target));
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + c.type);
    }
    return (
      u.position.set(0, 0, 0),
      wt(u, c),
      c.intensity !== void 0 && (u.intensity = c.intensity),
      (u.name = t.createUniqueName(c.name || "light_" + n)),
      (a = Promise.resolve(u)),
      t.cache.add(i, a),
      a
    );
  }
  getDependency(n, t) {
    if (n === "light") return this._loadLight(t);
  }
  createNodeAttachment(n) {
    const t = this,
      i = this.parser,
      r = i.json.nodes[n],
      s = ((r.extensions && r.extensions[this.name]) || {}).light;
    return s === void 0
      ? null
      : this._loadLight(s).then(function (c) {
          return i._getNodeRef(t.cache, s, c);
        });
  }
}
class cd {
  constructor() {
    this.name = ye.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return Yt;
  }
  extendParams(n, t, i) {
    const a = [];
    ((n.color = new Oe(1, 1, 1)), (n.opacity = 1));
    const r = t.pbrMetallicRoughness;
    if (r) {
      if (Array.isArray(r.baseColorFactor)) {
        const o = r.baseColorFactor;
        (n.color.setRGB(o[0], o[1], o[2], _t), (n.opacity = o[3]));
      }
      r.baseColorTexture !== void 0 &&
        a.push(i.assignTexture(n, "map", r.baseColorTexture, tn));
    }
    return Promise.all(a);
  }
}
class fd {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_EMISSIVE_STRENGTH));
  }
  extendMaterialParams(n, t) {
    const a = this.parser.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = a.extensions[this.name].emissiveStrength;
    return (r !== void 0 && (t.emissiveIntensity = r), Promise.resolve());
  }
}
class ud {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_CLEARCOAT));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const i = this.parser,
      a = i.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = [],
      o = a.extensions[this.name];
    if (
      (o.clearcoatFactor !== void 0 && (t.clearcoat = o.clearcoatFactor),
      o.clearcoatTexture !== void 0 &&
        r.push(i.assignTexture(t, "clearcoatMap", o.clearcoatTexture)),
      o.clearcoatRoughnessFactor !== void 0 &&
        (t.clearcoatRoughness = o.clearcoatRoughnessFactor),
      o.clearcoatRoughnessTexture !== void 0 &&
        r.push(
          i.assignTexture(
            t,
            "clearcoatRoughnessMap",
            o.clearcoatRoughnessTexture,
          ),
        ),
      o.clearcoatNormalTexture !== void 0 &&
        (r.push(
          i.assignTexture(t, "clearcoatNormalMap", o.clearcoatNormalTexture),
        ),
        o.clearcoatNormalTexture.scale !== void 0))
    ) {
      const s = o.clearcoatNormalTexture.scale;
      t.clearcoatNormalScale = new je(s, s);
    }
    return Promise.all(r);
  }
}
class dd {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_DISPERSION));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const a = this.parser.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = a.extensions[this.name];
    return (
      (t.dispersion = r.dispersion !== void 0 ? r.dispersion : 0),
      Promise.resolve()
    );
  }
}
class pd {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_IRIDESCENCE));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const i = this.parser,
      a = i.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = [],
      o = a.extensions[this.name];
    return (
      o.iridescenceFactor !== void 0 && (t.iridescence = o.iridescenceFactor),
      o.iridescenceTexture !== void 0 &&
        r.push(i.assignTexture(t, "iridescenceMap", o.iridescenceTexture)),
      o.iridescenceIor !== void 0 && (t.iridescenceIOR = o.iridescenceIor),
      t.iridescenceThicknessRange === void 0 &&
        (t.iridescenceThicknessRange = [100, 400]),
      o.iridescenceThicknessMinimum !== void 0 &&
        (t.iridescenceThicknessRange[0] = o.iridescenceThicknessMinimum),
      o.iridescenceThicknessMaximum !== void 0 &&
        (t.iridescenceThicknessRange[1] = o.iridescenceThicknessMaximum),
      o.iridescenceThicknessTexture !== void 0 &&
        r.push(
          i.assignTexture(
            t,
            "iridescenceThicknessMap",
            o.iridescenceThicknessTexture,
          ),
        ),
      Promise.all(r)
    );
  }
}
class hd {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_SHEEN));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const i = this.parser,
      a = i.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = [];
    ((t.sheenColor = new Oe(0, 0, 0)), (t.sheenRoughness = 0), (t.sheen = 1));
    const o = a.extensions[this.name];
    if (o.sheenColorFactor !== void 0) {
      const s = o.sheenColorFactor;
      t.sheenColor.setRGB(s[0], s[1], s[2], _t);
    }
    return (
      o.sheenRoughnessFactor !== void 0 &&
        (t.sheenRoughness = o.sheenRoughnessFactor),
      o.sheenColorTexture !== void 0 &&
        r.push(i.assignTexture(t, "sheenColorMap", o.sheenColorTexture, tn)),
      o.sheenRoughnessTexture !== void 0 &&
        r.push(
          i.assignTexture(t, "sheenRoughnessMap", o.sheenRoughnessTexture),
        ),
      Promise.all(r)
    );
  }
}
class md {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_TRANSMISSION));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const i = this.parser,
      a = i.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = [],
      o = a.extensions[this.name];
    return (
      o.transmissionFactor !== void 0 &&
        (t.transmission = o.transmissionFactor),
      o.transmissionTexture !== void 0 &&
        r.push(i.assignTexture(t, "transmissionMap", o.transmissionTexture)),
      Promise.all(r)
    );
  }
}
class _d {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_VOLUME));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const i = this.parser,
      a = i.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = [],
      o = a.extensions[this.name];
    ((t.thickness = o.thicknessFactor !== void 0 ? o.thicknessFactor : 0),
      o.thicknessTexture !== void 0 &&
        r.push(i.assignTexture(t, "thicknessMap", o.thicknessTexture)),
      (t.attenuationDistance = o.attenuationDistance || 1 / 0));
    const s = o.attenuationColor || [1, 1, 1];
    return (
      (t.attenuationColor = new Oe().setRGB(s[0], s[1], s[2], _t)),
      Promise.all(r)
    );
  }
}
class gd {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_IOR));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const a = this.parser.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = a.extensions[this.name];
    return ((t.ior = r.ior !== void 0 ? r.ior : 1.5), Promise.resolve());
  }
}
class vd {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_SPECULAR));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const i = this.parser,
      a = i.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = [],
      o = a.extensions[this.name];
    ((t.specularIntensity = o.specularFactor !== void 0 ? o.specularFactor : 1),
      o.specularTexture !== void 0 &&
        r.push(i.assignTexture(t, "specularIntensityMap", o.specularTexture)));
    const s = o.specularColorFactor || [1, 1, 1];
    return (
      (t.specularColor = new Oe().setRGB(s[0], s[1], s[2], _t)),
      o.specularColorTexture !== void 0 &&
        r.push(
          i.assignTexture(t, "specularColorMap", o.specularColorTexture, tn),
        ),
      Promise.all(r)
    );
  }
}
class Ed {
  constructor(n) {
    ((this.parser = n), (this.name = ye.EXT_MATERIALS_BUMP));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const i = this.parser,
      a = i.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = [],
      o = a.extensions[this.name];
    return (
      (t.bumpScale = o.bumpFactor !== void 0 ? o.bumpFactor : 1),
      o.bumpTexture !== void 0 &&
        r.push(i.assignTexture(t, "bumpMap", o.bumpTexture)),
      Promise.all(r)
    );
  }
}
class Sd {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_MATERIALS_ANISOTROPY));
  }
  getMaterialType(n) {
    const i = this.parser.json.materials[n];
    return !i.extensions || !i.extensions[this.name] ? null : Ct;
  }
  extendMaterialParams(n, t) {
    const i = this.parser,
      a = i.json.materials[n];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const r = [],
      o = a.extensions[this.name];
    return (
      o.anisotropyStrength !== void 0 && (t.anisotropy = o.anisotropyStrength),
      o.anisotropyRotation !== void 0 &&
        (t.anisotropyRotation = o.anisotropyRotation),
      o.anisotropyTexture !== void 0 &&
        r.push(i.assignTexture(t, "anisotropyMap", o.anisotropyTexture)),
      Promise.all(r)
    );
  }
}
class Td {
  constructor(n) {
    ((this.parser = n), (this.name = ye.KHR_TEXTURE_BASISU));
  }
  loadTexture(n) {
    const t = this.parser,
      i = t.json,
      a = i.textures[n];
    if (!a.extensions || !a.extensions[this.name]) return null;
    const r = a.extensions[this.name],
      o = t.options.ktx2Loader;
    if (!o) {
      if (i.extensionsRequired && i.extensionsRequired.indexOf(this.name) >= 0)
        throw new Error(
          "THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures",
        );
      return null;
    }
    return t.loadTextureImage(n, r.source, o);
  }
}
class Md {
  constructor(n) {
    ((this.parser = n), (this.name = ye.EXT_TEXTURE_WEBP));
  }
  loadTexture(n) {
    const t = this.name,
      i = this.parser,
      a = i.json,
      r = a.textures[n];
    if (!r.extensions || !r.extensions[t]) return null;
    const o = r.extensions[t],
      s = a.images[o.source];
    let c = i.textureLoader;
    if (s.uri) {
      const u = i.options.manager.getHandler(s.uri);
      u !== null && (c = u);
    }
    return i.loadTextureImage(n, o.source, c);
  }
}
class xd {
  constructor(n) {
    ((this.parser = n), (this.name = ye.EXT_TEXTURE_AVIF));
  }
  loadTexture(n) {
    const t = this.name,
      i = this.parser,
      a = i.json,
      r = a.textures[n];
    if (!r.extensions || !r.extensions[t]) return null;
    const o = r.extensions[t],
      s = a.images[o.source];
    let c = i.textureLoader;
    if (s.uri) {
      const u = i.options.manager.getHandler(s.uri);
      u !== null && (c = u);
    }
    return i.loadTextureImage(n, o.source, c);
  }
}
class Ad {
  constructor(n) {
    ((this.name = ye.EXT_MESHOPT_COMPRESSION), (this.parser = n));
  }
  loadBufferView(n) {
    const t = this.parser.json,
      i = t.bufferViews[n];
    if (i.extensions && i.extensions[this.name]) {
      const a = i.extensions[this.name],
        r = this.parser.getDependency("buffer", a.buffer),
        o = this.parser.options.meshoptDecoder;
      if (!o || !o.supported) {
        if (
          t.extensionsRequired &&
          t.extensionsRequired.indexOf(this.name) >= 0
        )
          throw new Error(
            "THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files",
          );
        return null;
      }
      return r.then(function (s) {
        const c = a.byteOffset || 0,
          u = a.byteLength || 0,
          h = a.count,
          d = a.byteStride,
          _ = new Uint8Array(s, c, u);
        return o.decodeGltfBufferAsync
          ? o
              .decodeGltfBufferAsync(h, d, _, a.mode, a.filter)
              .then(function (v) {
                return v.buffer;
              })
          : o.ready.then(function () {
              const v = new ArrayBuffer(h * d);
              return (
                o.decodeGltfBuffer(
                  new Uint8Array(v),
                  h,
                  d,
                  _,
                  a.mode,
                  a.filter,
                ),
                v
              );
            });
      });
    } else return null;
  }
}
class Rd {
  constructor(n) {
    ((this.name = ye.EXT_MESH_GPU_INSTANCING), (this.parser = n));
  }
  createNodeMesh(n) {
    const t = this.parser.json,
      i = t.nodes[n];
    if (!i.extensions || !i.extensions[this.name] || i.mesh === void 0)
      return null;
    const a = t.meshes[i.mesh];
    for (const u of a.primitives)
      if (
        u.mode !== Et.TRIANGLES &&
        u.mode !== Et.TRIANGLE_STRIP &&
        u.mode !== Et.TRIANGLE_FAN &&
        u.mode !== void 0
      )
        return null;
    const o = i.extensions[this.name].attributes,
      s = [],
      c = {};
    for (const u in o)
      s.push(
        this.parser
          .getDependency("accessor", o[u])
          .then((h) => ((c[u] = h), c[u])),
      );
    return s.length < 1
      ? null
      : (s.push(this.parser.createNodeMesh(n)),
        Promise.all(s).then((u) => {
          const h = u.pop(),
            d = h.isGroup ? h.children : [h],
            _ = u[0].count,
            v = [];
          for (const b of d) {
            const R = new bt(),
              p = new Ie(),
              l = new ma(),
              P = new Ie(1, 1, 1),
              A = new Zo(b.geometry, b.material, _);
            for (let T = 0; T < _; T++)
              (c.TRANSLATION && p.fromBufferAttribute(c.TRANSLATION, T),
                c.ROTATION && l.fromBufferAttribute(c.ROTATION, T),
                c.SCALE && P.fromBufferAttribute(c.SCALE, T),
                A.setMatrixAt(T, R.compose(p, l, P)));
            for (const T in c)
              if (T === "_COLOR_0") {
                const O = c[T];
                A.instanceColor = new Qo(O.array, O.itemSize, O.normalized);
              } else
                T !== "TRANSLATION" &&
                  T !== "ROTATION" &&
                  T !== "SCALE" &&
                  b.geometry.setAttribute(T, c[T]);
            (_a.prototype.copy.call(A, b),
              this.parser.assignFinalMaterial(A),
              v.push(A));
          }
          return h.isGroup ? (h.clear(), h.add(...v), h) : v[0];
        }));
  }
}
const Aa = "glTF",
  cn = 12,
  Fr = { JSON: 1313821514, BIN: 5130562 };
class bd {
  constructor(n) {
    ((this.name = ye.KHR_BINARY_GLTF),
      (this.content = null),
      (this.body = null));
    const t = new DataView(n, 0, cn),
      i = new TextDecoder();
    if (
      ((this.header = {
        magic: i.decode(new Uint8Array(n.slice(0, 4))),
        version: t.getUint32(4, !0),
        length: t.getUint32(8, !0),
      }),
      this.header.magic !== Aa)
    )
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2)
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    const a = this.header.length - cn,
      r = new DataView(n, cn);
    let o = 0;
    for (; o < a; ) {
      const s = r.getUint32(o, !0);
      o += 4;
      const c = r.getUint32(o, !0);
      if (((o += 4), c === Fr.JSON)) {
        const u = new Uint8Array(n, cn + o, s);
        this.content = i.decode(u);
      } else if (c === Fr.BIN) {
        const u = cn + o;
        this.body = n.slice(u, u + s);
      }
      o += s;
    }
    if (this.content === null)
      throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}
class Cd {
  constructor(n, t) {
    if (!t)
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    ((this.name = ye.KHR_DRACO_MESH_COMPRESSION),
      (this.json = n),
      (this.dracoLoader = t),
      this.dracoLoader.preload());
  }
  decodePrimitive(n, t) {
    const i = this.json,
      a = this.dracoLoader,
      r = n.extensions[this.name].bufferView,
      o = n.extensions[this.name].attributes,
      s = {},
      c = {},
      u = {};
    for (const h in o) {
      const d = mi[h] || h.toLowerCase();
      s[d] = o[h];
    }
    for (const h in n.attributes) {
      const d = mi[h] || h.toLowerCase();
      if (o[h] !== void 0) {
        const _ = i.accessors[n.attributes[h]],
          v = en[_.componentType];
        ((u[d] = v.name), (c[d] = _.normalized === !0));
      }
    }
    return t.getDependency("bufferView", r).then(function (h) {
      return new Promise(function (d, _) {
        a.decodeDracoFile(
          h,
          function (v) {
            for (const b in v.attributes) {
              const R = v.attributes[b],
                p = c[b];
              p !== void 0 && (R.normalized = p);
            }
            d(v);
          },
          s,
          u,
          _t,
          _,
        );
      });
    });
  }
}
class Pd {
  constructor() {
    this.name = ye.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(n, t) {
    return (
      ((t.texCoord === void 0 || t.texCoord === n.channel) &&
        t.offset === void 0 &&
        t.rotation === void 0 &&
        t.scale === void 0) ||
        ((n = n.clone()),
        t.texCoord !== void 0 && (n.channel = t.texCoord),
        t.offset !== void 0 && n.offset.fromArray(t.offset),
        t.rotation !== void 0 && (n.rotation = t.rotation),
        t.scale !== void 0 && n.repeat.fromArray(t.scale),
        (n.needsUpdate = !0)),
      n
    );
  }
}
class Ld {
  constructor() {
    this.name = ye.KHR_MESH_QUANTIZATION;
  }
}
class Ra extends _s {
  constructor(n, t, i, a) {
    super(n, t, i, a);
  }
  copySampleValue_(n) {
    const t = this.resultBuffer,
      i = this.sampleValues,
      a = this.valueSize,
      r = n * a * 3 + a;
    for (let o = 0; o !== a; o++) t[o] = i[r + o];
    return t;
  }
  interpolate_(n, t, i, a) {
    const r = this.resultBuffer,
      o = this.sampleValues,
      s = this.valueSize,
      c = s * 2,
      u = s * 3,
      h = a - t,
      d = (i - t) / h,
      _ = d * d,
      v = _ * d,
      b = n * u,
      R = b - u,
      p = -2 * v + 3 * _,
      l = v - _,
      P = 1 - p,
      A = l - _ + d;
    for (let T = 0; T !== s; T++) {
      const O = o[R + T + s],
        U = o[R + T + c] * h,
        I = o[b + T + s],
        B = o[b + T] * h;
      r[T] = P * O + A * U + p * I + l * B;
    }
    return r;
  }
}
const wd = new ma();
class Ud extends Ra {
  interpolate_(n, t, i, a) {
    const r = super.interpolate_(n, t, i, a);
    return (wd.fromArray(r).normalize().toArray(r), r);
  }
}
const Et = {
    POINTS: 0,
    LINES: 1,
    LINE_LOOP: 2,
    LINE_STRIP: 3,
    TRIANGLES: 4,
    TRIANGLE_STRIP: 5,
    TRIANGLE_FAN: 6,
  },
  en = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array,
  },
  Br = { 9728: qt, 9729: Dt, 9984: Xr, 9985: Cn, 9986: fn, 9987: Xt },
  Gr = { 33071: Wr, 33648: zr, 10497: In },
  ei = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 },
  mi = {
    POSITION: "position",
    NORMAL: "normal",
    TANGENT: "tangent",
    TEXCOORD_0: "uv",
    TEXCOORD_1: "uv1",
    TEXCOORD_2: "uv2",
    TEXCOORD_3: "uv3",
    COLOR_0: "color",
    WEIGHTS_0: "skinWeight",
    JOINTS_0: "skinIndex",
  },
  It = {
    scale: "scale",
    translation: "position",
    rotation: "quaternion",
    weights: "morphTargetInfluences",
  },
  Dd = { CUBICSPLINE: void 0, LINEAR: va, STEP: hs },
  ti = { OPAQUE: "OPAQUE", MASK: "MASK", BLEND: "BLEND" };
function Id(e) {
  return (
    e.DefaultMaterial === void 0 &&
      (e.DefaultMaterial = new ga({
        color: 16777215,
        emissive: 0,
        metalness: 1,
        roughness: 1,
        transparent: !1,
        depthTest: !0,
        side: nn,
      })),
    e.DefaultMaterial
  );
}
function kt(e, n, t) {
  for (const i in t.extensions)
    e[i] === void 0 &&
      ((n.userData.gltfExtensions = n.userData.gltfExtensions || {}),
      (n.userData.gltfExtensions[i] = t.extensions[i]));
}
function wt(e, n) {
  n.extras !== void 0 &&
    (typeof n.extras == "object"
      ? Object.assign(e.userData, n.extras)
      : console.warn(
          "THREE.GLTFLoader: Ignoring primitive type .extras, " + n.extras,
        ));
}
function yd(e, n, t) {
  let i = !1,
    a = !1,
    r = !1;
  for (let u = 0, h = n.length; u < h; u++) {
    const d = n[u];
    if (
      (d.POSITION !== void 0 && (i = !0),
      d.NORMAL !== void 0 && (a = !0),
      d.COLOR_0 !== void 0 && (r = !0),
      i && a && r)
    )
      break;
  }
  if (!i && !a && !r) return Promise.resolve(e);
  const o = [],
    s = [],
    c = [];
  for (let u = 0, h = n.length; u < h; u++) {
    const d = n[u];
    if (i) {
      const _ =
        d.POSITION !== void 0
          ? t.getDependency("accessor", d.POSITION)
          : e.attributes.position;
      o.push(_);
    }
    if (a) {
      const _ =
        d.NORMAL !== void 0
          ? t.getDependency("accessor", d.NORMAL)
          : e.attributes.normal;
      s.push(_);
    }
    if (r) {
      const _ =
        d.COLOR_0 !== void 0
          ? t.getDependency("accessor", d.COLOR_0)
          : e.attributes.color;
      c.push(_);
    }
  }
  return Promise.all([Promise.all(o), Promise.all(s), Promise.all(c)]).then(
    function (u) {
      const h = u[0],
        d = u[1],
        _ = u[2];
      return (
        i && (e.morphAttributes.position = h),
        a && (e.morphAttributes.normal = d),
        r && (e.morphAttributes.color = _),
        (e.morphTargetsRelative = !0),
        e
      );
    },
  );
}
function Nd(e, n) {
  if ((e.updateMorphTargets(), n.weights !== void 0))
    for (let t = 0, i = n.weights.length; t < i; t++)
      e.morphTargetInfluences[t] = n.weights[t];
  if (n.extras && Array.isArray(n.extras.targetNames)) {
    const t = n.extras.targetNames;
    if (e.morphTargetInfluences.length === t.length) {
      e.morphTargetDictionary = {};
      for (let i = 0, a = t.length; i < a; i++)
        e.morphTargetDictionary[t[i]] = i;
    } else
      console.warn(
        "THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.",
      );
  }
}
function Od(e) {
  let n;
  const t = e.extensions && e.extensions[ye.KHR_DRACO_MESH_COMPRESSION];
  if (
    (t
      ? (n = "draco:" + t.bufferView + ":" + t.indices + ":" + ni(t.attributes))
      : (n = e.indices + ":" + ni(e.attributes) + ":" + e.mode),
    e.targets !== void 0)
  )
    for (let i = 0, a = e.targets.length; i < a; i++)
      n += ":" + ni(e.targets[i]);
  return n;
}
function ni(e) {
  let n = "";
  const t = Object.keys(e).sort();
  for (let i = 0, a = t.length; i < a; i++) n += t[i] + ":" + e[t[i]] + ";";
  return n;
}
function _i(e) {
  switch (e) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error(
        "THREE.GLTFLoader: Unsupported normalized accessor component type.",
      );
  }
}
function Fd(e) {
  return e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0
    ? "image/jpeg"
    : e.search(/\.webp($|\?)/i) > 0 || e.search(/^data\:image\/webp/) === 0
      ? "image/webp"
      : e.search(/\.ktx2($|\?)/i) > 0 || e.search(/^data\:image\/ktx2/) === 0
        ? "image/ktx2"
        : "image/png";
}
const Bd = new bt();
class Gd {
  constructor(n = {}, t = {}) {
    ((this.json = n),
      (this.extensions = {}),
      (this.plugins = {}),
      (this.options = t),
      (this.cache = new sd()),
      (this.associations = new Map()),
      (this.primitiveCache = {}),
      (this.nodeCache = {}),
      (this.meshCache = { refs: {}, uses: {} }),
      (this.cameraCache = { refs: {}, uses: {} }),
      (this.lightCache = { refs: {}, uses: {} }),
      (this.sourceCache = {}),
      (this.textureCache = {}),
      (this.nodeNamesUsed = {}));
    let i = !1,
      a = -1,
      r = !1,
      o = -1;
    if (typeof navigator < "u") {
      const s = navigator.userAgent;
      i = /^((?!chrome|android).)*safari/i.test(s) === !0;
      const c = s.match(/Version\/(\d+)/);
      ((a = i && c ? parseInt(c[1], 10) : -1),
        (r = s.indexOf("Firefox") > -1),
        (o = r ? s.match(/Firefox\/([0-9]+)\./)[1] : -1));
    }
    (typeof createImageBitmap > "u" || (i && a < 17) || (r && o < 98)
      ? (this.textureLoader = new Jo(this.options.manager))
      : (this.textureLoader = new es(this.options.manager)),
      this.textureLoader.setCrossOrigin(this.options.crossOrigin),
      this.textureLoader.setRequestHeader(this.options.requestHeader),
      (this.fileLoader = new ha(this.options.manager)),
      this.fileLoader.setResponseType("arraybuffer"),
      this.options.crossOrigin === "use-credentials" &&
        this.fileLoader.setWithCredentials(!0));
  }
  setExtensions(n) {
    this.extensions = n;
  }
  setPlugins(n) {
    this.plugins = n;
  }
  parse(n, t) {
    const i = this,
      a = this.json,
      r = this.extensions;
    (this.cache.removeAll(),
      (this.nodeCache = {}),
      this._invokeAll(function (o) {
        return o._markDefs && o._markDefs();
      }),
      Promise.all(
        this._invokeAll(function (o) {
          return o.beforeRoot && o.beforeRoot();
        }),
      )
        .then(function () {
          return Promise.all([
            i.getDependencies("scene"),
            i.getDependencies("animation"),
            i.getDependencies("camera"),
          ]);
        })
        .then(function (o) {
          const s = {
            scene: o[0][a.scene || 0],
            scenes: o[0],
            animations: o[1],
            cameras: o[2],
            asset: a.asset,
            parser: i,
            userData: {},
          };
          return (
            kt(r, s, a),
            wt(s, a),
            Promise.all(
              i._invokeAll(function (c) {
                return c.afterRoot && c.afterRoot(s);
              }),
            ).then(function () {
              for (const c of s.scenes) c.updateMatrixWorld();
              n(s);
            })
          );
        })
        .catch(t));
  }
  _markDefs() {
    const n = this.json.nodes || [],
      t = this.json.skins || [],
      i = this.json.meshes || [];
    for (let a = 0, r = t.length; a < r; a++) {
      const o = t[a].joints;
      for (let s = 0, c = o.length; s < c; s++) n[o[s]].isBone = !0;
    }
    for (let a = 0, r = n.length; a < r; a++) {
      const o = n[a];
      (o.mesh !== void 0 &&
        (this._addNodeRef(this.meshCache, o.mesh),
        o.skin !== void 0 && (i[o.mesh].isSkinnedMesh = !0)),
        o.camera !== void 0 && this._addNodeRef(this.cameraCache, o.camera));
    }
  }
  _addNodeRef(n, t) {
    t !== void 0 &&
      (n.refs[t] === void 0 && (n.refs[t] = n.uses[t] = 0), n.refs[t]++);
  }
  _getNodeRef(n, t, i) {
    if (n.refs[t] <= 1) return i;
    const a = i.clone(),
      r = (o, s) => {
        const c = this.associations.get(o);
        c != null && this.associations.set(s, c);
        for (const [u, h] of o.children.entries()) r(h, s.children[u]);
      };
    return (r(i, a), (a.name += "_instance_" + n.uses[t]++), a);
  }
  _invokeOne(n) {
    const t = Object.values(this.plugins);
    t.push(this);
    for (let i = 0; i < t.length; i++) {
      const a = n(t[i]);
      if (a) return a;
    }
    return null;
  }
  _invokeAll(n) {
    const t = Object.values(this.plugins);
    t.unshift(this);
    const i = [];
    for (let a = 0; a < t.length; a++) {
      const r = n(t[a]);
      r && i.push(r);
    }
    return i;
  }
  getDependency(n, t) {
    const i = n + ":" + t;
    let a = this.cache.get(i);
    if (!a) {
      switch (n) {
        case "scene":
          a = this.loadScene(t);
          break;
        case "node":
          a = this._invokeOne(function (r) {
            return r.loadNode && r.loadNode(t);
          });
          break;
        case "mesh":
          a = this._invokeOne(function (r) {
            return r.loadMesh && r.loadMesh(t);
          });
          break;
        case "accessor":
          a = this.loadAccessor(t);
          break;
        case "bufferView":
          a = this._invokeOne(function (r) {
            return r.loadBufferView && r.loadBufferView(t);
          });
          break;
        case "buffer":
          a = this.loadBuffer(t);
          break;
        case "material":
          a = this._invokeOne(function (r) {
            return r.loadMaterial && r.loadMaterial(t);
          });
          break;
        case "texture":
          a = this._invokeOne(function (r) {
            return r.loadTexture && r.loadTexture(t);
          });
          break;
        case "skin":
          a = this.loadSkin(t);
          break;
        case "animation":
          a = this._invokeOne(function (r) {
            return r.loadAnimation && r.loadAnimation(t);
          });
          break;
        case "camera":
          a = this.loadCamera(t);
          break;
        default:
          if (
            ((a = this._invokeOne(function (r) {
              return r != this && r.getDependency && r.getDependency(n, t);
            })),
            !a)
          )
            throw new Error("Unknown type: " + n);
          break;
      }
      this.cache.add(i, a);
    }
    return a;
  }
  getDependencies(n) {
    let t = this.cache.get(n);
    if (!t) {
      const i = this,
        a = this.json[n + (n === "mesh" ? "es" : "s")] || [];
      ((t = Promise.all(
        a.map(function (r, o) {
          return i.getDependency(n, o);
        }),
      )),
        this.cache.add(n, t));
    }
    return t;
  }
  loadBuffer(n) {
    const t = this.json.buffers[n],
      i = this.fileLoader;
    if (t.type && t.type !== "arraybuffer")
      throw new Error(
        "THREE.GLTFLoader: " + t.type + " buffer type is not supported.",
      );
    if (t.uri === void 0 && n === 0)
      return Promise.resolve(this.extensions[ye.KHR_BINARY_GLTF].body);
    const a = this.options;
    return new Promise(function (r, o) {
      i.load(pn.resolveURL(t.uri, a.path), r, void 0, function () {
        o(
          new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'),
        );
      });
    });
  }
  loadBufferView(n) {
    const t = this.json.bufferViews[n];
    return this.getDependency("buffer", t.buffer).then(function (i) {
      const a = t.byteLength || 0,
        r = t.byteOffset || 0;
      return i.slice(r, r + a);
    });
  }
  loadAccessor(n) {
    const t = this,
      i = this.json,
      a = this.json.accessors[n];
    if (a.bufferView === void 0 && a.sparse === void 0) {
      const o = ei[a.type],
        s = en[a.componentType],
        c = a.normalized === !0,
        u = new s(a.count * o);
      return Promise.resolve(new Ot(u, o, c));
    }
    const r = [];
    return (
      a.bufferView !== void 0
        ? r.push(this.getDependency("bufferView", a.bufferView))
        : r.push(null),
      a.sparse !== void 0 &&
        (r.push(this.getDependency("bufferView", a.sparse.indices.bufferView)),
        r.push(this.getDependency("bufferView", a.sparse.values.bufferView))),
      Promise.all(r).then(function (o) {
        const s = o[0],
          c = ei[a.type],
          u = en[a.componentType],
          h = u.BYTES_PER_ELEMENT,
          d = h * c,
          _ = a.byteOffset || 0,
          v =
            a.bufferView !== void 0
              ? i.bufferViews[a.bufferView].byteStride
              : void 0,
          b = a.normalized === !0;
        let R, p;
        if (v && v !== d) {
          const l = Math.floor(_ / v),
            P =
              "InterleavedBuffer:" +
              a.bufferView +
              ":" +
              a.componentType +
              ":" +
              l +
              ":" +
              a.count;
          let A = t.cache.get(P);
          (A ||
            ((R = new u(s, l * v, (a.count * v) / h)),
            (A = new ts(R, v / h)),
            t.cache.add(P, A)),
            (p = new ms(A, c, (_ % v) / h, b)));
        } else
          (s === null
            ? (R = new u(a.count * c))
            : (R = new u(s, _, a.count * c)),
            (p = new Ot(R, c, b)));
        if (a.sparse !== void 0) {
          const l = ei.SCALAR,
            P = en[a.sparse.indices.componentType],
            A = a.sparse.indices.byteOffset || 0,
            T = a.sparse.values.byteOffset || 0,
            O = new P(o[1], A, a.sparse.count * l),
            U = new u(o[2], T, a.sparse.count * c);
          (s !== null &&
            (p = new Ot(p.array.slice(), p.itemSize, p.normalized)),
            (p.normalized = !1));
          for (let I = 0, B = O.length; I < B; I++) {
            const E = O[I];
            if (
              (p.setX(E, U[I * c]),
              c >= 2 && p.setY(E, U[I * c + 1]),
              c >= 3 && p.setZ(E, U[I * c + 2]),
              c >= 4 && p.setW(E, U[I * c + 3]),
              c >= 5)
            )
              throw new Error(
                "THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.",
              );
          }
          p.normalized = b;
        }
        return p;
      })
    );
  }
  loadTexture(n) {
    const t = this.json,
      i = this.options,
      r = t.textures[n].source,
      o = t.images[r];
    let s = this.textureLoader;
    if (o.uri) {
      const c = i.manager.getHandler(o.uri);
      c !== null && (s = c);
    }
    return this.loadTextureImage(n, r, s);
  }
  loadTextureImage(n, t, i) {
    const a = this,
      r = this.json,
      o = r.textures[n],
      s = r.images[t],
      c = (s.uri || s.bufferView) + ":" + o.sampler;
    if (this.textureCache[c]) return this.textureCache[c];
    const u = this.loadImageSource(t, i)
      .then(function (h) {
        ((h.flipY = !1),
          (h.name = o.name || s.name || ""),
          h.name === "" &&
            typeof s.uri == "string" &&
            s.uri.startsWith("data:image/") === !1 &&
            (h.name = s.uri));
        const _ = (r.samplers || {})[o.sampler] || {};
        return (
          (h.magFilter = Br[_.magFilter] || Dt),
          (h.minFilter = Br[_.minFilter] || Xt),
          (h.wrapS = Gr[_.wrapS] || In),
          (h.wrapT = Gr[_.wrapT] || In),
          (h.generateMipmaps =
            !h.isCompressedTexture && h.minFilter !== qt && h.minFilter !== Dt),
          a.associations.set(h, { textures: n }),
          h
        );
      })
      .catch(function () {
        return null;
      });
    return ((this.textureCache[c] = u), u);
  }
  loadImageSource(n, t) {
    const i = this,
      a = this.json,
      r = this.options;
    if (this.sourceCache[n] !== void 0)
      return this.sourceCache[n].then((d) => d.clone());
    const o = a.images[n],
      s = self.URL || self.webkitURL;
    let c = o.uri || "",
      u = !1;
    if (o.bufferView !== void 0)
      c = i.getDependency("bufferView", o.bufferView).then(function (d) {
        u = !0;
        const _ = new Blob([d], { type: o.mimeType });
        return ((c = s.createObjectURL(_)), c);
      });
    else if (o.uri === void 0)
      throw new Error(
        "THREE.GLTFLoader: Image " + n + " is missing URI and bufferView",
      );
    const h = Promise.resolve(c)
      .then(function (d) {
        return new Promise(function (_, v) {
          let b = _;
          (t.isImageBitmapLoader === !0 &&
            (b = function (R) {
              const p = new Nn(R);
              ((p.needsUpdate = !0), _(p));
            }),
            t.load(pn.resolveURL(d, r.path), b, void 0, v));
        });
      })
      .then(function (d) {
        return (
          u === !0 && s.revokeObjectURL(c),
          wt(d, o),
          (d.userData.mimeType = o.mimeType || Fd(o.uri)),
          d
        );
      })
      .catch(function (d) {
        throw (console.error("THREE.GLTFLoader: Couldn't load texture", c), d);
      });
    return ((this.sourceCache[n] = h), h);
  }
  assignTexture(n, t, i, a) {
    const r = this;
    return this.getDependency("texture", i.index).then(function (o) {
      if (!o) return null;
      if (
        (i.texCoord !== void 0 &&
          i.texCoord > 0 &&
          ((o = o.clone()), (o.channel = i.texCoord)),
        r.extensions[ye.KHR_TEXTURE_TRANSFORM])
      ) {
        const s =
          i.extensions !== void 0
            ? i.extensions[ye.KHR_TEXTURE_TRANSFORM]
            : void 0;
        if (s) {
          const c = r.associations.get(o);
          ((o = r.extensions[ye.KHR_TEXTURE_TRANSFORM].extendTexture(o, s)),
            r.associations.set(o, c));
        }
      }
      return (a !== void 0 && (o.colorSpace = a), (n[t] = o), o);
    });
  }
  assignFinalMaterial(n) {
    const t = n.geometry;
    let i = n.material;
    const a = t.attributes.tangent === void 0,
      r = t.attributes.color !== void 0,
      o = t.attributes.normal === void 0;
    if (n.isPoints) {
      const s = "PointsMaterial:" + i.uuid;
      let c = this.cache.get(s);
      (c ||
        ((c = new ns()),
        Kn.prototype.copy.call(c, i),
        c.color.copy(i.color),
        (c.map = i.map),
        (c.sizeAttenuation = !1),
        this.cache.add(s, c)),
        (i = c));
    } else if (n.isLine) {
      const s = "LineBasicMaterial:" + i.uuid;
      let c = this.cache.get(s);
      (c ||
        ((c = new is()),
        Kn.prototype.copy.call(c, i),
        c.color.copy(i.color),
        (c.map = i.map),
        this.cache.add(s, c)),
        (i = c));
    }
    if (a || r || o) {
      let s = "ClonedMaterial:" + i.uuid + ":";
      (a && (s += "derivative-tangents:"),
        r && (s += "vertex-colors:"),
        o && (s += "flat-shading:"));
      let c = this.cache.get(s);
      (c ||
        ((c = i.clone()),
        r && (c.vertexColors = !0),
        o && (c.flatShading = !0),
        a &&
          (c.normalScale && (c.normalScale.y *= -1),
          c.clearcoatNormalScale && (c.clearcoatNormalScale.y *= -1)),
        this.cache.add(s, c),
        this.associations.set(c, this.associations.get(i))),
        (i = c));
    }
    n.material = i;
  }
  getMaterialType() {
    return ga;
  }
  loadMaterial(n) {
    const t = this,
      i = this.json,
      a = this.extensions,
      r = i.materials[n];
    let o;
    const s = {},
      c = r.extensions || {},
      u = [];
    if (c[ye.KHR_MATERIALS_UNLIT]) {
      const d = a[ye.KHR_MATERIALS_UNLIT];
      ((o = d.getMaterialType()), u.push(d.extendParams(s, r, t)));
    } else {
      const d = r.pbrMetallicRoughness || {};
      if (
        ((s.color = new Oe(1, 1, 1)),
        (s.opacity = 1),
        Array.isArray(d.baseColorFactor))
      ) {
        const _ = d.baseColorFactor;
        (s.color.setRGB(_[0], _[1], _[2], _t), (s.opacity = _[3]));
      }
      (d.baseColorTexture !== void 0 &&
        u.push(t.assignTexture(s, "map", d.baseColorTexture, tn)),
        (s.metalness = d.metallicFactor !== void 0 ? d.metallicFactor : 1),
        (s.roughness = d.roughnessFactor !== void 0 ? d.roughnessFactor : 1),
        d.metallicRoughnessTexture !== void 0 &&
          (u.push(
            t.assignTexture(s, "metalnessMap", d.metallicRoughnessTexture),
          ),
          u.push(
            t.assignTexture(s, "roughnessMap", d.metallicRoughnessTexture),
          )),
        (o = this._invokeOne(function (_) {
          return _.getMaterialType && _.getMaterialType(n);
        })),
        u.push(
          Promise.all(
            this._invokeAll(function (_) {
              return _.extendMaterialParams && _.extendMaterialParams(n, s);
            }),
          ),
        ));
    }
    r.doubleSided === !0 && (s.side = xt);
    const h = r.alphaMode || ti.OPAQUE;
    if (
      (h === ti.BLEND
        ? ((s.transparent = !0), (s.depthWrite = !1))
        : ((s.transparent = !1),
          h === ti.MASK &&
            (s.alphaTest = r.alphaCutoff !== void 0 ? r.alphaCutoff : 0.5)),
      r.normalTexture !== void 0 &&
        o !== Yt &&
        (u.push(t.assignTexture(s, "normalMap", r.normalTexture)),
        (s.normalScale = new je(1, 1)),
        r.normalTexture.scale !== void 0))
    ) {
      const d = r.normalTexture.scale;
      s.normalScale.set(d, d);
    }
    if (
      (r.occlusionTexture !== void 0 &&
        o !== Yt &&
        (u.push(t.assignTexture(s, "aoMap", r.occlusionTexture)),
        r.occlusionTexture.strength !== void 0 &&
          (s.aoMapIntensity = r.occlusionTexture.strength)),
      r.emissiveFactor !== void 0 && o !== Yt)
    ) {
      const d = r.emissiveFactor;
      s.emissive = new Oe().setRGB(d[0], d[1], d[2], _t);
    }
    return (
      r.emissiveTexture !== void 0 &&
        o !== Yt &&
        u.push(t.assignTexture(s, "emissiveMap", r.emissiveTexture, tn)),
      Promise.all(u).then(function () {
        const d = new o(s);
        return (
          r.name && (d.name = r.name),
          wt(d, r),
          t.associations.set(d, { materials: n }),
          r.extensions && kt(a, d, r),
          d
        );
      })
    );
  }
  createUniqueName(n) {
    const t = rs.sanitizeNodeName(n || "");
    return t in this.nodeNamesUsed
      ? t + "_" + ++this.nodeNamesUsed[t]
      : ((this.nodeNamesUsed[t] = 0), t);
  }
  loadGeometries(n) {
    const t = this,
      i = this.extensions,
      a = this.primitiveCache;
    function r(s) {
      return i[ye.KHR_DRACO_MESH_COMPRESSION]
        .decodePrimitive(s, t)
        .then(function (c) {
          return Hr(c, s, t);
        });
    }
    const o = [];
    for (let s = 0, c = n.length; s < c; s++) {
      const u = n[s],
        h = Od(u),
        d = a[h];
      if (d) o.push(d.promise);
      else {
        let _;
        (u.extensions && u.extensions[ye.KHR_DRACO_MESH_COMPRESSION]
          ? (_ = r(u))
          : (_ = Hr(new En(), u, t)),
          (a[h] = { primitive: u, promise: _ }),
          o.push(_));
      }
    }
    return Promise.all(o);
  }
  loadMesh(n) {
    const t = this,
      i = this.json,
      a = this.extensions,
      r = i.meshes[n],
      o = r.primitives,
      s = [];
    for (let c = 0, u = o.length; c < u; c++) {
      const h =
        o[c].material === void 0
          ? Id(this.cache)
          : this.getDependency("material", o[c].material);
      s.push(h);
    }
    return (
      s.push(t.loadGeometries(o)),
      Promise.all(s).then(function (c) {
        const u = c.slice(0, c.length - 1),
          h = c[c.length - 1],
          d = [];
        for (let v = 0, b = h.length; v < b; v++) {
          const R = h[v],
            p = o[v];
          let l;
          const P = u[v];
          if (
            p.mode === Et.TRIANGLES ||
            p.mode === Et.TRIANGLE_STRIP ||
            p.mode === Et.TRIANGLE_FAN ||
            p.mode === void 0
          )
            ((l = r.isSkinnedMesh === !0 ? new as(R, P) : new At(R, P)),
              l.isSkinnedMesh === !0 && l.normalizeSkinWeights(),
              p.mode === Et.TRIANGLE_STRIP
                ? (l.geometry = Or(l.geometry, pa))
                : p.mode === Et.TRIANGLE_FAN &&
                  (l.geometry = Or(l.geometry, pi)));
          else if (p.mode === Et.LINES) l = new os(R, P);
          else if (p.mode === Et.LINE_STRIP) l = new ss(R, P);
          else if (p.mode === Et.LINE_LOOP) l = new ls(R, P);
          else if (p.mode === Et.POINTS) l = new cs(R, P);
          else
            throw new Error(
              "THREE.GLTFLoader: Primitive mode unsupported: " + p.mode,
            );
          (Object.keys(l.geometry.morphAttributes).length > 0 && Nd(l, r),
            (l.name = t.createUniqueName(r.name || "mesh_" + n)),
            wt(l, r),
            p.extensions && kt(a, l, p),
            t.assignFinalMaterial(l),
            d.push(l));
        }
        for (let v = 0, b = d.length; v < b; v++)
          t.associations.set(d[v], { meshes: n, primitives: v });
        if (d.length === 1) return (r.extensions && kt(a, d[0], r), d[0]);
        const _ = new Yn();
        (r.extensions && kt(a, _, r), t.associations.set(_, { meshes: n }));
        for (let v = 0, b = d.length; v < b; v++) _.add(d[v]);
        return _;
      })
    );
  }
  loadCamera(n) {
    let t;
    const i = this.json.cameras[n],
      a = i[i.type];
    if (!a) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return (
      i.type === "perspective"
        ? (t = new dn(
            fs.radToDeg(a.yfov),
            a.aspectRatio || 1,
            a.znear || 1,
            a.zfar || 2e6,
          ))
        : i.type === "orthographic" &&
          (t = new vi(-a.xmag, a.xmag, a.ymag, -a.ymag, a.znear, a.zfar)),
      i.name && (t.name = this.createUniqueName(i.name)),
      wt(t, i),
      Promise.resolve(t)
    );
  }
  loadSkin(n) {
    const t = this.json.skins[n],
      i = [];
    for (let a = 0, r = t.joints.length; a < r; a++)
      i.push(this._loadNodeShallow(t.joints[a]));
    return (
      t.inverseBindMatrices !== void 0
        ? i.push(this.getDependency("accessor", t.inverseBindMatrices))
        : i.push(null),
      Promise.all(i).then(function (a) {
        const r = a.pop(),
          o = a,
          s = [],
          c = [];
        for (let u = 0, h = o.length; u < h; u++) {
          const d = o[u];
          if (d) {
            s.push(d);
            const _ = new bt();
            (r !== null && _.fromArray(r.array, u * 16), c.push(_));
          } else
            console.warn(
              'THREE.GLTFLoader: Joint "%s" could not be found.',
              t.joints[u],
            );
        }
        return new us(s, c);
      })
    );
  }
  loadAnimation(n) {
    const t = this.json,
      i = this,
      a = t.animations[n],
      r = a.name ? a.name : "animation_" + n,
      o = [],
      s = [],
      c = [],
      u = [],
      h = [];
    for (let d = 0, _ = a.channels.length; d < _; d++) {
      const v = a.channels[d],
        b = a.samplers[v.sampler],
        R = v.target,
        p = R.node,
        l = a.parameters !== void 0 ? a.parameters[b.input] : b.input,
        P = a.parameters !== void 0 ? a.parameters[b.output] : b.output;
      R.node !== void 0 &&
        (o.push(this.getDependency("node", p)),
        s.push(this.getDependency("accessor", l)),
        c.push(this.getDependency("accessor", P)),
        u.push(b),
        h.push(R));
    }
    return Promise.all([
      Promise.all(o),
      Promise.all(s),
      Promise.all(c),
      Promise.all(u),
      Promise.all(h),
    ]).then(function (d) {
      const _ = d[0],
        v = d[1],
        b = d[2],
        R = d[3],
        p = d[4],
        l = [];
      for (let P = 0, A = _.length; P < A; P++) {
        const T = _[P],
          O = v[P],
          U = b[P],
          I = R[P],
          B = p[P];
        if (T === void 0) continue;
        T.updateMatrix && T.updateMatrix();
        const E = i._createAnimationTracks(T, O, U, I, B);
        if (E) for (let g = 0; g < E.length; g++) l.push(E[g]);
      }
      return new ds(r, void 0, l);
    });
  }
  createNodeMesh(n) {
    const t = this.json,
      i = this,
      a = t.nodes[n];
    return a.mesh === void 0
      ? null
      : i.getDependency("mesh", a.mesh).then(function (r) {
          const o = i._getNodeRef(i.meshCache, a.mesh, r);
          return (
            a.weights !== void 0 &&
              o.traverse(function (s) {
                if (s.isMesh)
                  for (let c = 0, u = a.weights.length; c < u; c++)
                    s.morphTargetInfluences[c] = a.weights[c];
              }),
            o
          );
        });
  }
  loadNode(n) {
    const t = this.json,
      i = this,
      a = t.nodes[n],
      r = i._loadNodeShallow(n),
      o = [],
      s = a.children || [];
    for (let u = 0, h = s.length; u < h; u++)
      o.push(i.getDependency("node", s[u]));
    const c =
      a.skin === void 0
        ? Promise.resolve(null)
        : i.getDependency("skin", a.skin);
    return Promise.all([r, Promise.all(o), c]).then(function (u) {
      const h = u[0],
        d = u[1],
        _ = u[2];
      _ !== null &&
        h.traverse(function (v) {
          v.isSkinnedMesh && v.bind(_, Bd);
        });
      for (let v = 0, b = d.length; v < b; v++) h.add(d[v]);
      return h;
    });
  }
  _loadNodeShallow(n) {
    const t = this.json,
      i = this.extensions,
      a = this;
    if (this.nodeCache[n] !== void 0) return this.nodeCache[n];
    const r = t.nodes[n],
      o = r.name ? a.createUniqueName(r.name) : "",
      s = [],
      c = a._invokeOne(function (u) {
        return u.createNodeMesh && u.createNodeMesh(n);
      });
    return (
      c && s.push(c),
      r.camera !== void 0 &&
        s.push(
          a.getDependency("camera", r.camera).then(function (u) {
            return a._getNodeRef(a.cameraCache, r.camera, u);
          }),
        ),
      a
        ._invokeAll(function (u) {
          return u.createNodeAttachment && u.createNodeAttachment(n);
        })
        .forEach(function (u) {
          s.push(u);
        }),
      (this.nodeCache[n] = Promise.all(s).then(function (u) {
        let h;
        if (
          (r.isBone === !0
            ? (h = new ps())
            : u.length > 1
              ? (h = new Yn())
              : u.length === 1
                ? (h = u[0])
                : (h = new _a()),
          h !== u[0])
        )
          for (let d = 0, _ = u.length; d < _; d++) h.add(u[d]);
        if (
          (r.name && ((h.userData.name = r.name), (h.name = o)),
          wt(h, r),
          r.extensions && kt(i, h, r),
          r.matrix !== void 0)
        ) {
          const d = new bt();
          (d.fromArray(r.matrix), h.applyMatrix4(d));
        } else
          (r.translation !== void 0 && h.position.fromArray(r.translation),
            r.rotation !== void 0 && h.quaternion.fromArray(r.rotation),
            r.scale !== void 0 && h.scale.fromArray(r.scale));
        if (!a.associations.has(h)) a.associations.set(h, {});
        else if (r.mesh !== void 0 && a.meshCache.refs[r.mesh] > 1) {
          const d = a.associations.get(h);
          a.associations.set(h, { ...d });
        }
        return ((a.associations.get(h).nodes = n), h);
      })),
      this.nodeCache[n]
    );
  }
  loadScene(n) {
    const t = this.extensions,
      i = this.json.scenes[n],
      a = this,
      r = new Yn();
    (i.name && (r.name = a.createUniqueName(i.name)),
      wt(r, i),
      i.extensions && kt(t, r, i));
    const o = i.nodes || [],
      s = [];
    for (let c = 0, u = o.length; c < u; c++)
      s.push(a.getDependency("node", o[c]));
    return Promise.all(s).then(function (c) {
      for (let h = 0, d = c.length; h < d; h++) r.add(c[h]);
      const u = (h) => {
        const d = new Map();
        for (const [_, v] of a.associations)
          (_ instanceof Kn || _ instanceof Nn) && d.set(_, v);
        return (
          h.traverse((_) => {
            const v = a.associations.get(_);
            v != null && d.set(_, v);
          }),
          d
        );
      };
      return ((a.associations = u(r)), r);
    });
  }
  _createAnimationTracks(n, t, i, a, r) {
    const o = [],
      s = n.name ? n.name : n.uuid,
      c = [];
    It[r.path] === It.weights
      ? n.traverse(function (_) {
          _.morphTargetInfluences && c.push(_.name ? _.name : _.uuid);
        })
      : c.push(s);
    let u;
    switch (It[r.path]) {
      case It.weights:
        u = lr;
        break;
      case It.rotation:
        u = cr;
        break;
      case It.translation:
      case It.scale:
        u = sr;
        break;
      default:
        switch (i.itemSize) {
          case 1:
            u = lr;
            break;
          case 2:
          case 3:
          default:
            u = sr;
            break;
        }
        break;
    }
    const h = a.interpolation !== void 0 ? Dd[a.interpolation] : va,
      d = this._getArrayFromAccessor(i);
    for (let _ = 0, v = c.length; _ < v; _++) {
      const b = new u(c[_] + "." + It[r.path], t.array, d, h);
      (a.interpolation === "CUBICSPLINE" &&
        this._createCubicSplineTrackInterpolant(b),
        o.push(b));
    }
    return o;
  }
  _getArrayFromAccessor(n) {
    let t = n.array;
    if (n.normalized) {
      const i = _i(t.constructor),
        a = new Float32Array(t.length);
      for (let r = 0, o = t.length; r < o; r++) a[r] = t[r] * i;
      t = a;
    }
    return t;
  }
  _createCubicSplineTrackInterpolant(n) {
    ((n.createInterpolant = function (i) {
      const a = this instanceof cr ? Ud : Ra;
      return new a(this.times, this.values, this.getValueSize() / 3, i);
    }),
      (n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0));
  }
}
function Hd(e, n, t) {
  const i = n.attributes,
    a = new gs();
  if (i.POSITION !== void 0) {
    const s = t.json.accessors[i.POSITION],
      c = s.min,
      u = s.max;
    if (c !== void 0 && u !== void 0) {
      if (
        (a.set(new Ie(c[0], c[1], c[2]), new Ie(u[0], u[1], u[2])),
        s.normalized)
      ) {
        const h = _i(en[s.componentType]);
        (a.min.multiplyScalar(h), a.max.multiplyScalar(h));
      }
    } else {
      console.warn(
        "THREE.GLTFLoader: Missing min/max properties for accessor POSITION.",
      );
      return;
    }
  } else return;
  const r = n.targets;
  if (r !== void 0) {
    const s = new Ie(),
      c = new Ie();
    for (let u = 0, h = r.length; u < h; u++) {
      const d = r[u];
      if (d.POSITION !== void 0) {
        const _ = t.json.accessors[d.POSITION],
          v = _.min,
          b = _.max;
        if (v !== void 0 && b !== void 0) {
          if (
            (c.setX(Math.max(Math.abs(v[0]), Math.abs(b[0]))),
            c.setY(Math.max(Math.abs(v[1]), Math.abs(b[1]))),
            c.setZ(Math.max(Math.abs(v[2]), Math.abs(b[2]))),
            _.normalized)
          ) {
            const R = _i(en[_.componentType]);
            c.multiplyScalar(R);
          }
          s.max(c);
        } else
          console.warn(
            "THREE.GLTFLoader: Missing min/max properties for accessor POSITION.",
          );
      }
    }
    a.expandByVector(s);
  }
  e.boundingBox = a;
  const o = new vs();
  (a.getCenter(o.center),
    (o.radius = a.min.distanceTo(a.max) / 2),
    (e.boundingSphere = o));
}
function Hr(e, n, t) {
  const i = n.attributes,
    a = [];
  function r(o, s) {
    return t.getDependency("accessor", o).then(function (c) {
      e.setAttribute(s, c);
    });
  }
  for (const o in i) {
    const s = mi[o] || o.toLowerCase();
    s in e.attributes || a.push(r(i[o], s));
  }
  if (n.indices !== void 0 && !e.index) {
    const o = t.getDependency("accessor", n.indices).then(function (s) {
      e.setIndex(s);
    });
    a.push(o);
  }
  return (
    nt.workingColorSpace !== _t &&
      "COLOR_0" in i &&
      console.warn(
        `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`,
      ),
    wt(e, n),
    Hd(e, n, t),
    Promise.all(a).then(function () {
      return n.targets !== void 0 ? yd(e, n.targets, t) : e;
    })
  );
}
function qd(e) {
  const n = new Map(),
    t = new Map(),
    i = e.clone();
  return (
    ba(e, i, function (a, r) {
      (n.set(r, a), t.set(a, r));
    }),
    i.traverse(function (a) {
      if (!a.isSkinnedMesh) return;
      const r = a,
        o = n.get(a),
        s = o.skeleton.bones;
      ((r.skeleton = o.skeleton.clone()),
        r.bindMatrix.copy(o.bindMatrix),
        (r.skeleton.bones = s.map(function (c) {
          return t.get(c);
        })),
        r.bind(r.skeleton, r.bindMatrix));
    }),
    i
  );
}
function ba(e, n, t) {
  t(e, n);
  for (let i = 0; i < e.children.length; i++)
    ba(e.children[i], n.children[i], t);
}
export {
  zd as E,
  Yd as G,
  Xd as O,
  Wd as R,
  vn as U,
  kd as W,
  qd as c,
  Kd as m,
};
