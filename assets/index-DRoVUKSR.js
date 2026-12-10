(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();function xp(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ro={exports:{}},Ca={},Oo={exports:{}},F={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Er=Symbol.for("react.element"),Sp=Symbol.for("react.portal"),Ep=Symbol.for("react.fragment"),Tp=Symbol.for("react.strict_mode"),Np=Symbol.for("react.profiler"),jp=Symbol.for("react.provider"),Pp=Symbol.for("react.context"),Lp=Symbol.for("react.forward_ref"),Cp=Symbol.for("react.suspense"),Ip=Symbol.for("react.memo"),Ap=Symbol.for("react.lazy"),vl=Symbol.iterator;function Rp(e){return e===null||typeof e!="object"?null:(e=vl&&e[vl]||e["@@iterator"],typeof e=="function"?e:null)}var Mo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Bo=Object.assign,Fo={};function It(e,n,t){this.props=e,this.context=n,this.refs=Fo,this.updater=t||Mo}It.prototype.isReactComponent={};It.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};It.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Do(){}Do.prototype=It.prototype;function ys(e,n,t){this.props=e,this.context=n,this.refs=Fo,this.updater=t||Mo}var _s=ys.prototype=new Do;_s.constructor=ys;Bo(_s,It.prototype);_s.isPureReactComponent=!0;var xl=Array.isArray,Uo=Object.prototype.hasOwnProperty,ws={current:null},Wo={key:!0,ref:!0,__self:!0,__source:!0};function Ho(e,n,t){var r,a={},i=null,s=null;if(n!=null)for(r in n.ref!==void 0&&(s=n.ref),n.key!==void 0&&(i=""+n.key),n)Uo.call(n,r)&&!Wo.hasOwnProperty(r)&&(a[r]=n[r]);var o=arguments.length-2;if(o===1)a.children=t;else if(1<o){for(var u=Array(o),d=0;d<o;d++)u[d]=arguments[d+2];a.children=u}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)a[r]===void 0&&(a[r]=o[r]);return{$$typeof:Er,type:e,key:i,ref:s,props:a,_owner:ws.current}}function Op(e,n){return{$$typeof:Er,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function vs(e){return typeof e=="object"&&e!==null&&e.$$typeof===Er}function Mp(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Sl=/\/+/g;function Ja(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Mp(""+e.key):n.toString(36)}function Vr(e,n,t,r,a){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Er:case Sp:s=!0}}if(s)return s=e,a=a(s),e=r===""?"."+Ja(s,0):r,xl(a)?(t="",e!=null&&(t=e.replace(Sl,"$&/")+"/"),Vr(a,n,t,"",function(d){return d})):a!=null&&(vs(a)&&(a=Op(a,t+(!a.key||s&&s.key===a.key?"":(""+a.key).replace(Sl,"$&/")+"/")+e)),n.push(a)),1;if(s=0,r=r===""?".":r+":",xl(e))for(var o=0;o<e.length;o++){i=e[o];var u=r+Ja(i,o);s+=Vr(i,n,t,u,a)}else if(u=Rp(e),typeof u=="function")for(e=u.call(e),o=0;!(i=e.next()).done;)i=i.value,u=r+Ja(i,o++),s+=Vr(i,n,t,u,a);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return s}function Lr(e,n,t){if(e==null)return e;var r=[],a=0;return Vr(e,r,"","",function(i){return n.call(t,i,a++)}),r}function Bp(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var _e={current:null},$r={transition:null},Fp={ReactCurrentDispatcher:_e,ReactCurrentBatchConfig:$r,ReactCurrentOwner:ws};function zo(){throw Error("act(...) is not supported in production builds of React.")}F.Children={map:Lr,forEach:function(e,n,t){Lr(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Lr(e,function(){n++}),n},toArray:function(e){return Lr(e,function(n){return n})||[]},only:function(e){if(!vs(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};F.Component=It;F.Fragment=Ep;F.Profiler=Np;F.PureComponent=ys;F.StrictMode=Tp;F.Suspense=Cp;F.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fp;F.act=zo;F.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Bo({},e.props),a=e.key,i=e.ref,s=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,s=ws.current),n.key!==void 0&&(a=""+n.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(u in n)Uo.call(n,u)&&!Wo.hasOwnProperty(u)&&(r[u]=n[u]===void 0&&o!==void 0?o[u]:n[u])}var u=arguments.length-2;if(u===1)r.children=t;else if(1<u){o=Array(u);for(var d=0;d<u;d++)o[d]=arguments[d+2];r.children=o}return{$$typeof:Er,type:e.type,key:a,ref:i,props:r,_owner:s}};F.createContext=function(e){return e={$$typeof:Pp,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:jp,_context:e},e.Consumer=e};F.createElement=Ho;F.createFactory=function(e){var n=Ho.bind(null,e);return n.type=e,n};F.createRef=function(){return{current:null}};F.forwardRef=function(e){return{$$typeof:Lp,render:e}};F.isValidElement=vs;F.lazy=function(e){return{$$typeof:Ap,_payload:{_status:-1,_result:e},_init:Bp}};F.memo=function(e,n){return{$$typeof:Ip,type:e,compare:n===void 0?null:n}};F.startTransition=function(e){var n=$r.transition;$r.transition={};try{e()}finally{$r.transition=n}};F.unstable_act=zo;F.useCallback=function(e,n){return _e.current.useCallback(e,n)};F.useContext=function(e){return _e.current.useContext(e)};F.useDebugValue=function(){};F.useDeferredValue=function(e){return _e.current.useDeferredValue(e)};F.useEffect=function(e,n){return _e.current.useEffect(e,n)};F.useId=function(){return _e.current.useId()};F.useImperativeHandle=function(e,n,t){return _e.current.useImperativeHandle(e,n,t)};F.useInsertionEffect=function(e,n){return _e.current.useInsertionEffect(e,n)};F.useLayoutEffect=function(e,n){return _e.current.useLayoutEffect(e,n)};F.useMemo=function(e,n){return _e.current.useMemo(e,n)};F.useReducer=function(e,n,t){return _e.current.useReducer(e,n,t)};F.useRef=function(e){return _e.current.useRef(e)};F.useState=function(e){return _e.current.useState(e)};F.useSyncExternalStore=function(e,n,t){return _e.current.useSyncExternalStore(e,n,t)};F.useTransition=function(){return _e.current.useTransition()};F.version="18.3.1";Oo.exports=F;var D=Oo.exports;const qo=xp(D);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dp=D,Up=Symbol.for("react.element"),Wp=Symbol.for("react.fragment"),Hp=Object.prototype.hasOwnProperty,zp=Dp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,qp={key:!0,ref:!0,__self:!0,__source:!0};function Ko(e,n,t){var r,a={},i=null,s=null;t!==void 0&&(i=""+t),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(s=n.ref);for(r in n)Hp.call(n,r)&&!qp.hasOwnProperty(r)&&(a[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)a[r]===void 0&&(a[r]=n[r]);return{$$typeof:Up,type:e,key:i,ref:s,props:a,_owner:zp.current}}Ca.Fragment=Wp;Ca.jsx=Ko;Ca.jsxs=Ko;Ro.exports=Ca;var l=Ro.exports,Go={exports:{}},Re={},Qo={exports:{}},Vo={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(N,R){var O=N.length;N.push(R);e:for(;0<O;){var $=O-1>>>1,ee=N[$];if(0<a(ee,R))N[$]=R,N[O]=ee,O=$;else break e}}function t(N){return N.length===0?null:N[0]}function r(N){if(N.length===0)return null;var R=N[0],O=N.pop();if(O!==R){N[0]=O;e:for(var $=0,ee=N.length,Ze=ee>>>1;$<Ze;){var He=2*($+1)-1,at=N[He],ln=He+1,Y=N[ln];if(0>a(at,O))ln<ee&&0>a(Y,at)?(N[$]=Y,N[ln]=O,$=ln):(N[$]=at,N[He]=O,$=He);else if(ln<ee&&0>a(Y,O))N[$]=Y,N[ln]=O,$=ln;else break e}}return R}function a(N,R){var O=N.sortIndex-R.sortIndex;return O!==0?O:N.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var u=[],d=[],k=1,h=null,c=3,y=!1,w=!1,E=!1,H=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(N){for(var R=t(d);R!==null;){if(R.callback===null)r(d);else if(R.startTime<=N)r(d),R.sortIndex=R.expirationTime,n(u,R);else break;R=t(d)}}function _(N){if(E=!1,g(N),!w)if(t(u)!==null)w=!0,Mt(T);else{var R=t(d);R!==null&&Bt(_,R.startTime-N)}}function T(N,R){w=!1,E&&(E=!1,f(I),I=-1),y=!0;var O=c;try{for(g(R),h=t(u);h!==null&&(!(h.expirationTime>R)||N&&!A());){var $=h.callback;if(typeof $=="function"){h.callback=null,c=h.priorityLevel;var ee=$(h.expirationTime<=R);R=e.unstable_now(),typeof ee=="function"?h.callback=ee:h===t(u)&&r(u),g(R)}else r(u);h=t(u)}if(h!==null)var Ze=!0;else{var He=t(d);He!==null&&Bt(_,He.startTime-R),Ze=!1}return Ze}finally{h=null,c=O,y=!1}}var C=!1,L=null,I=-1,P=5,B=-1;function A(){return!(e.unstable_now()-B<P)}function bn(){if(L!==null){var N=e.unstable_now();B=N;var R=!0;try{R=L(!0,N)}finally{R?je():(C=!1,L=null)}}else C=!1}var je;if(typeof p=="function")je=function(){p(bn)};else if(typeof MessageChannel<"u"){var Ot=new MessageChannel,rt=Ot.port2;Ot.port1.onmessage=bn,je=function(){rt.postMessage(null)}}else je=function(){H(bn,0)};function Mt(N){L=N,C||(C=!0,je())}function Bt(N,R){I=H(function(){N(e.unstable_now())},R)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(N){N.callback=null},e.unstable_continueExecution=function(){w||y||(w=!0,Mt(T))},e.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<N?Math.floor(1e3/N):5},e.unstable_getCurrentPriorityLevel=function(){return c},e.unstable_getFirstCallbackNode=function(){return t(u)},e.unstable_next=function(N){switch(c){case 1:case 2:case 3:var R=3;break;default:R=c}var O=c;c=R;try{return N()}finally{c=O}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(N,R){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var O=c;c=N;try{return R()}finally{c=O}},e.unstable_scheduleCallback=function(N,R,O){var $=e.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?$+O:$):O=$,N){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=O+ee,N={id:k++,callback:R,priorityLevel:N,startTime:O,expirationTime:ee,sortIndex:-1},O>$?(N.sortIndex=O,n(d,N),t(u)===null&&N===t(d)&&(E?(f(I),I=-1):E=!0,Bt(_,O-$))):(N.sortIndex=ee,n(u,N),w||y||(w=!0,Mt(T))),N},e.unstable_shouldYield=A,e.unstable_wrapCallback=function(N){var R=c;return function(){var O=c;c=R;try{return N.apply(this,arguments)}finally{c=O}}}})(Vo);Qo.exports=Vo;var Kp=Qo.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gp=D,Ae=Kp;function v(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var $o=new Set,or={};function nt(e,n){Et(e,n),Et(e+"Capture",n)}function Et(e,n){for(or[e]=n,e=0;e<n.length;e++)$o.add(n[e])}var mn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ti=Object.prototype.hasOwnProperty,Qp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,El={},Tl={};function Vp(e){return Ti.call(Tl,e)?!0:Ti.call(El,e)?!1:Qp.test(e)?Tl[e]=!0:(El[e]=!0,!1)}function $p(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Yp(e,n,t,r){if(n===null||typeof n>"u"||$p(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function we(e,n,t,r,a,i,s){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=s}var pe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){pe[e]=new we(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];pe[n]=new we(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){pe[e]=new we(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){pe[e]=new we(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){pe[e]=new we(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){pe[e]=new we(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){pe[e]=new we(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){pe[e]=new we(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){pe[e]=new we(e,5,!1,e.toLowerCase(),null,!1,!1)});var xs=/[\-:]([a-z])/g;function Ss(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(xs,Ss);pe[n]=new we(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(xs,Ss);pe[n]=new we(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(xs,Ss);pe[n]=new we(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){pe[e]=new we(e,1,!1,e.toLowerCase(),null,!1,!1)});pe.xlinkHref=new we("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){pe[e]=new we(e,1,!1,e.toLowerCase(),null,!0,!0)});function Es(e,n,t,r){var a=pe.hasOwnProperty(n)?pe[n]:null;(a!==null?a.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Yp(n,t,a,r)&&(t=null),r||a===null?Vp(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):a.mustUseProperty?e[a.propertyName]=t===null?a.type===3?!1:"":t:(n=a.attributeName,r=a.attributeNamespace,t===null?e.removeAttribute(n):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var kn=Gp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Cr=Symbol.for("react.element"),lt=Symbol.for("react.portal"),ot=Symbol.for("react.fragment"),Ts=Symbol.for("react.strict_mode"),Ni=Symbol.for("react.profiler"),Yo=Symbol.for("react.provider"),Xo=Symbol.for("react.context"),Ns=Symbol.for("react.forward_ref"),ji=Symbol.for("react.suspense"),Pi=Symbol.for("react.suspense_list"),js=Symbol.for("react.memo"),_n=Symbol.for("react.lazy"),Jo=Symbol.for("react.offscreen"),Nl=Symbol.iterator;function Dt(e){return e===null||typeof e!="object"?null:(e=Nl&&e[Nl]||e["@@iterator"],typeof e=="function"?e:null)}var Z=Object.assign,Za;function Vt(e){if(Za===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Za=n&&n[1]||""}return`
`+Za+e}var ei=!1;function ni(e,n){if(!e||ei)return"";ei=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(d){var r=d}Reflect.construct(e,[],n)}else{try{n.call()}catch(d){r=d}e.call(n.prototype)}else{try{throw Error()}catch(d){r=d}e()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var a=d.stack.split(`
`),i=r.stack.split(`
`),s=a.length-1,o=i.length-1;1<=s&&0<=o&&a[s]!==i[o];)o--;for(;1<=s&&0<=o;s--,o--)if(a[s]!==i[o]){if(s!==1||o!==1)do if(s--,o--,0>o||a[s]!==i[o]){var u=`
`+a[s].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=s&&0<=o);break}}}finally{ei=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Vt(e):""}function Xp(e){switch(e.tag){case 5:return Vt(e.type);case 16:return Vt("Lazy");case 13:return Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 2:case 15:return e=ni(e.type,!1),e;case 11:return e=ni(e.type.render,!1),e;case 1:return e=ni(e.type,!0),e;default:return""}}function Li(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ot:return"Fragment";case lt:return"Portal";case Ni:return"Profiler";case Ts:return"StrictMode";case ji:return"Suspense";case Pi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Xo:return(e.displayName||"Context")+".Consumer";case Yo:return(e._context.displayName||"Context")+".Provider";case Ns:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case js:return n=e.displayName||null,n!==null?n:Li(e.type)||"Memo";case _n:n=e._payload,e=e._init;try{return Li(e(n))}catch{}}return null}function Jp(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Li(n);case 8:return n===Ts?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Rn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Zo(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Zp(e){var n=Zo(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return a.call(this)},set:function(s){r=""+s,i.call(this,s)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ir(e){e._valueTracker||(e._valueTracker=Zp(e))}function eu(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=Zo(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function sa(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ci(e,n){var t=n.checked;return Z({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function jl(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Rn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function nu(e,n){n=n.checked,n!=null&&Es(e,"checked",n,!1)}function Ii(e,n){nu(e,n);var t=Rn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Ai(e,n.type,t):n.hasOwnProperty("defaultValue")&&Ai(e,n.type,Rn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Pl(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Ai(e,n,t){(n!=="number"||sa(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var $t=Array.isArray;function yt(e,n,t,r){if(e=e.options,n){n={};for(var a=0;a<t.length;a++)n["$"+t[a]]=!0;for(t=0;t<e.length;t++)a=n.hasOwnProperty("$"+e[t].value),e[t].selected!==a&&(e[t].selected=a),a&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Rn(t),n=null,a=0;a<e.length;a++){if(e[a].value===t){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}n!==null||e[a].disabled||(n=e[a])}n!==null&&(n.selected=!0)}}function Ri(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(v(91));return Z({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ll(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(v(92));if($t(t)){if(1<t.length)throw Error(v(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Rn(t)}}function tu(e,n){var t=Rn(n.value),r=Rn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Cl(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function ru(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Oi(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?ru(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ar,au=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,a){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,a)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Ar=Ar||document.createElement("div"),Ar.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Ar.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function ur(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Jt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ec=["Webkit","ms","Moz","O"];Object.keys(Jt).forEach(function(e){ec.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Jt[n]=Jt[e]})});function iu(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Jt.hasOwnProperty(e)&&Jt[e]?(""+n).trim():n+"px"}function su(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,a=iu(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,a):e[t]=a}}var nc=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Mi(e,n){if(n){if(nc[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(v(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(v(61))}if(n.style!=null&&typeof n.style!="object")throw Error(v(62))}}function Bi(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fi=null;function Ps(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Di=null,_t=null,wt=null;function Il(e){if(e=jr(e)){if(typeof Di!="function")throw Error(v(280));var n=e.stateNode;n&&(n=Ma(n),Di(e.stateNode,e.type,n))}}function lu(e){_t?wt?wt.push(e):wt=[e]:_t=e}function ou(){if(_t){var e=_t,n=wt;if(wt=_t=null,Il(e),n)for(e=0;e<n.length;e++)Il(n[e])}}function uu(e,n){return e(n)}function du(){}var ti=!1;function pu(e,n,t){if(ti)return e(n,t);ti=!0;try{return uu(e,n,t)}finally{ti=!1,(_t!==null||wt!==null)&&(du(),ou())}}function dr(e,n){var t=e.stateNode;if(t===null)return null;var r=Ma(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(v(231,n,typeof t));return t}var Ui=!1;if(mn)try{var Ut={};Object.defineProperty(Ut,"passive",{get:function(){Ui=!0}}),window.addEventListener("test",Ut,Ut),window.removeEventListener("test",Ut,Ut)}catch{Ui=!1}function tc(e,n,t,r,a,i,s,o,u){var d=Array.prototype.slice.call(arguments,3);try{n.apply(t,d)}catch(k){this.onError(k)}}var Zt=!1,la=null,oa=!1,Wi=null,rc={onError:function(e){Zt=!0,la=e}};function ac(e,n,t,r,a,i,s,o,u){Zt=!1,la=null,tc.apply(rc,arguments)}function ic(e,n,t,r,a,i,s,o,u){if(ac.apply(this,arguments),Zt){if(Zt){var d=la;Zt=!1,la=null}else throw Error(v(198));oa||(oa=!0,Wi=d)}}function tt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function cu(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Al(e){if(tt(e)!==e)throw Error(v(188))}function sc(e){var n=e.alternate;if(!n){if(n=tt(e),n===null)throw Error(v(188));return n!==e?null:e}for(var t=e,r=n;;){var a=t.return;if(a===null)break;var i=a.alternate;if(i===null){if(r=a.return,r!==null){t=r;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===t)return Al(a),e;if(i===r)return Al(a),n;i=i.sibling}throw Error(v(188))}if(t.return!==r.return)t=a,r=i;else{for(var s=!1,o=a.child;o;){if(o===t){s=!0,t=a,r=i;break}if(o===r){s=!0,r=a,t=i;break}o=o.sibling}if(!s){for(o=i.child;o;){if(o===t){s=!0,t=i,r=a;break}if(o===r){s=!0,r=i,t=a;break}o=o.sibling}if(!s)throw Error(v(189))}}if(t.alternate!==r)throw Error(v(190))}if(t.tag!==3)throw Error(v(188));return t.stateNode.current===t?e:n}function mu(e){return e=sc(e),e!==null?fu(e):null}function fu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=fu(e);if(n!==null)return n;e=e.sibling}return null}var gu=Ae.unstable_scheduleCallback,Rl=Ae.unstable_cancelCallback,lc=Ae.unstable_shouldYield,oc=Ae.unstable_requestPaint,te=Ae.unstable_now,uc=Ae.unstable_getCurrentPriorityLevel,Ls=Ae.unstable_ImmediatePriority,hu=Ae.unstable_UserBlockingPriority,ua=Ae.unstable_NormalPriority,dc=Ae.unstable_LowPriority,ku=Ae.unstable_IdlePriority,Ia=null,an=null;function pc(e){if(an&&typeof an.onCommitFiberRoot=="function")try{an.onCommitFiberRoot(Ia,e,void 0,(e.current.flags&128)===128)}catch{}}var Ye=Math.clz32?Math.clz32:fc,cc=Math.log,mc=Math.LN2;function fc(e){return e>>>=0,e===0?32:31-(cc(e)/mc|0)|0}var Rr=64,Or=4194304;function Yt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function da(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,a=e.suspendedLanes,i=e.pingedLanes,s=t&268435455;if(s!==0){var o=s&~a;o!==0?r=Yt(o):(i&=s,i!==0&&(r=Yt(i)))}else s=t&~a,s!==0?r=Yt(s):i!==0&&(r=Yt(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&a)&&(a=r&-r,i=n&-n,a>=i||a===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Ye(n),a=1<<t,r|=e[t],n&=~a;return r}function gc(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hc(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-Ye(i),o=1<<s,u=a[s];u===-1?(!(o&t)||o&r)&&(a[s]=gc(o,n)):u<=n&&(e.expiredLanes|=o),i&=~o}}function Hi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function bu(){var e=Rr;return Rr<<=1,!(Rr&4194240)&&(Rr=64),e}function ri(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Tr(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Ye(n),e[n]=t}function kc(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var a=31-Ye(t),i=1<<a;n[a]=0,r[a]=-1,e[a]=-1,t&=~i}}function Cs(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Ye(t),a=1<<r;a&n|e[r]&n&&(e[r]|=n),t&=~a}}var W=0;function yu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var _u,Is,wu,vu,xu,zi=!1,Mr=[],Tn=null,Nn=null,jn=null,pr=new Map,cr=new Map,vn=[],bc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ol(e,n){switch(e){case"focusin":case"focusout":Tn=null;break;case"dragenter":case"dragleave":Nn=null;break;case"mouseover":case"mouseout":jn=null;break;case"pointerover":case"pointerout":pr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cr.delete(n.pointerId)}}function Wt(e,n,t,r,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[a]},n!==null&&(n=jr(n),n!==null&&Is(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,a!==null&&n.indexOf(a)===-1&&n.push(a),e)}function yc(e,n,t,r,a){switch(n){case"focusin":return Tn=Wt(Tn,e,n,t,r,a),!0;case"dragenter":return Nn=Wt(Nn,e,n,t,r,a),!0;case"mouseover":return jn=Wt(jn,e,n,t,r,a),!0;case"pointerover":var i=a.pointerId;return pr.set(i,Wt(pr.get(i)||null,e,n,t,r,a)),!0;case"gotpointercapture":return i=a.pointerId,cr.set(i,Wt(cr.get(i)||null,e,n,t,r,a)),!0}return!1}function Su(e){var n=qn(e.target);if(n!==null){var t=tt(n);if(t!==null){if(n=t.tag,n===13){if(n=cu(t),n!==null){e.blockedOn=n,xu(e.priority,function(){wu(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=qi(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Fi=r,t.target.dispatchEvent(r),Fi=null}else return n=jr(t),n!==null&&Is(n),e.blockedOn=t,!1;n.shift()}return!0}function Ml(e,n,t){Yr(e)&&t.delete(n)}function _c(){zi=!1,Tn!==null&&Yr(Tn)&&(Tn=null),Nn!==null&&Yr(Nn)&&(Nn=null),jn!==null&&Yr(jn)&&(jn=null),pr.forEach(Ml),cr.forEach(Ml)}function Ht(e,n){e.blockedOn===n&&(e.blockedOn=null,zi||(zi=!0,Ae.unstable_scheduleCallback(Ae.unstable_NormalPriority,_c)))}function mr(e){function n(a){return Ht(a,e)}if(0<Mr.length){Ht(Mr[0],e);for(var t=1;t<Mr.length;t++){var r=Mr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Tn!==null&&Ht(Tn,e),Nn!==null&&Ht(Nn,e),jn!==null&&Ht(jn,e),pr.forEach(n),cr.forEach(n),t=0;t<vn.length;t++)r=vn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<vn.length&&(t=vn[0],t.blockedOn===null);)Su(t),t.blockedOn===null&&vn.shift()}var vt=kn.ReactCurrentBatchConfig,pa=!0;function wc(e,n,t,r){var a=W,i=vt.transition;vt.transition=null;try{W=1,As(e,n,t,r)}finally{W=a,vt.transition=i}}function vc(e,n,t,r){var a=W,i=vt.transition;vt.transition=null;try{W=4,As(e,n,t,r)}finally{W=a,vt.transition=i}}function As(e,n,t,r){if(pa){var a=qi(e,n,t,r);if(a===null)mi(e,n,r,ca,t),Ol(e,r);else if(yc(a,e,n,t,r))r.stopPropagation();else if(Ol(e,r),n&4&&-1<bc.indexOf(e)){for(;a!==null;){var i=jr(a);if(i!==null&&_u(i),i=qi(e,n,t,r),i===null&&mi(e,n,r,ca,t),i===a)break;a=i}a!==null&&r.stopPropagation()}else mi(e,n,r,null,t)}}var ca=null;function qi(e,n,t,r){if(ca=null,e=Ps(r),e=qn(e),e!==null)if(n=tt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=cu(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return ca=e,null}function Eu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uc()){case Ls:return 1;case hu:return 4;case ua:case dc:return 16;case ku:return 536870912;default:return 16}default:return 16}}var Sn=null,Rs=null,Xr=null;function Tu(){if(Xr)return Xr;var e,n=Rs,t=n.length,r,a="value"in Sn?Sn.value:Sn.textContent,i=a.length;for(e=0;e<t&&n[e]===a[e];e++);var s=t-e;for(r=1;r<=s&&n[t-r]===a[i-r];r++);return Xr=a.slice(e,1<r?1-r:void 0)}function Jr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Br(){return!0}function Bl(){return!1}function Oe(e){function n(t,r,a,i,s){this._reactName=t,this._targetInst=a,this.type=r,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Br:Bl,this.isPropagationStopped=Bl,this}return Z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Br)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Br)},persist:function(){},isPersistent:Br}),n}var At={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Os=Oe(At),Nr=Z({},At,{view:0,detail:0}),xc=Oe(Nr),ai,ii,zt,Aa=Z({},Nr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ms,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zt&&(zt&&e.type==="mousemove"?(ai=e.screenX-zt.screenX,ii=e.screenY-zt.screenY):ii=ai=0,zt=e),ai)},movementY:function(e){return"movementY"in e?e.movementY:ii}}),Fl=Oe(Aa),Sc=Z({},Aa,{dataTransfer:0}),Ec=Oe(Sc),Tc=Z({},Nr,{relatedTarget:0}),si=Oe(Tc),Nc=Z({},At,{animationName:0,elapsedTime:0,pseudoElement:0}),jc=Oe(Nc),Pc=Z({},At,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Lc=Oe(Pc),Cc=Z({},At,{data:0}),Dl=Oe(Cc),Ic={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ac={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Rc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Oc(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Rc[e])?!!n[e]:!1}function Ms(){return Oc}var Mc=Z({},Nr,{key:function(e){if(e.key){var n=Ic[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Jr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ac[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ms,charCode:function(e){return e.type==="keypress"?Jr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Jr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Bc=Oe(Mc),Fc=Z({},Aa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ul=Oe(Fc),Dc=Z({},Nr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ms}),Uc=Oe(Dc),Wc=Z({},At,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hc=Oe(Wc),zc=Z({},Aa,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),qc=Oe(zc),Kc=[9,13,27,32],Bs=mn&&"CompositionEvent"in window,er=null;mn&&"documentMode"in document&&(er=document.documentMode);var Gc=mn&&"TextEvent"in window&&!er,Nu=mn&&(!Bs||er&&8<er&&11>=er),Wl=" ",Hl=!1;function ju(e,n){switch(e){case"keyup":return Kc.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ut=!1;function Qc(e,n){switch(e){case"compositionend":return Pu(n);case"keypress":return n.which!==32?null:(Hl=!0,Wl);case"textInput":return e=n.data,e===Wl&&Hl?null:e;default:return null}}function Vc(e,n){if(ut)return e==="compositionend"||!Bs&&ju(e,n)?(e=Tu(),Xr=Rs=Sn=null,ut=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Nu&&n.locale!=="ko"?null:n.data;default:return null}}var $c={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!$c[e.type]:n==="textarea"}function Lu(e,n,t,r){lu(r),n=ma(n,"onChange"),0<n.length&&(t=new Os("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var nr=null,fr=null;function Yc(e){Wu(e,0)}function Ra(e){var n=ct(e);if(eu(n))return e}function Xc(e,n){if(e==="change")return n}var Cu=!1;if(mn){var li;if(mn){var oi="oninput"in document;if(!oi){var ql=document.createElement("div");ql.setAttribute("oninput","return;"),oi=typeof ql.oninput=="function"}li=oi}else li=!1;Cu=li&&(!document.documentMode||9<document.documentMode)}function Kl(){nr&&(nr.detachEvent("onpropertychange",Iu),fr=nr=null)}function Iu(e){if(e.propertyName==="value"&&Ra(fr)){var n=[];Lu(n,fr,e,Ps(e)),pu(Yc,n)}}function Jc(e,n,t){e==="focusin"?(Kl(),nr=n,fr=t,nr.attachEvent("onpropertychange",Iu)):e==="focusout"&&Kl()}function Zc(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ra(fr)}function em(e,n){if(e==="click")return Ra(n)}function nm(e,n){if(e==="input"||e==="change")return Ra(n)}function tm(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Je=typeof Object.is=="function"?Object.is:tm;function gr(e,n){if(Je(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var a=t[r];if(!Ti.call(n,a)||!Je(e[a],n[a]))return!1}return!0}function Gl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ql(e,n){var t=Gl(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Gl(t)}}function Au(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Au(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Ru(){for(var e=window,n=sa();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=sa(e.document)}return n}function Fs(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function rm(e){var n=Ru(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Au(t.ownerDocument.documentElement,t)){if(r!==null&&Fs(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var a=t.textContent.length,i=Math.min(r.start,a);r=r.end===void 0?i:Math.min(r.end,a),!e.extend&&i>r&&(a=r,r=i,i=a),a=Ql(t,i);var s=Ql(t,r);a&&s&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(n=n.createRange(),n.setStart(a.node,a.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(s.node,s.offset)):(n.setEnd(s.node,s.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var am=mn&&"documentMode"in document&&11>=document.documentMode,dt=null,Ki=null,tr=null,Gi=!1;function Vl(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Gi||dt==null||dt!==sa(r)||(r=dt,"selectionStart"in r&&Fs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),tr&&gr(tr,r)||(tr=r,r=ma(Ki,"onSelect"),0<r.length&&(n=new Os("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=dt)))}function Fr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var pt={animationend:Fr("Animation","AnimationEnd"),animationiteration:Fr("Animation","AnimationIteration"),animationstart:Fr("Animation","AnimationStart"),transitionend:Fr("Transition","TransitionEnd")},ui={},Ou={};mn&&(Ou=document.createElement("div").style,"AnimationEvent"in window||(delete pt.animationend.animation,delete pt.animationiteration.animation,delete pt.animationstart.animation),"TransitionEvent"in window||delete pt.transitionend.transition);function Oa(e){if(ui[e])return ui[e];if(!pt[e])return e;var n=pt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Ou)return ui[e]=n[t];return e}var Mu=Oa("animationend"),Bu=Oa("animationiteration"),Fu=Oa("animationstart"),Du=Oa("transitionend"),Uu=new Map,$l="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Mn(e,n){Uu.set(e,n),nt(n,[e])}for(var di=0;di<$l.length;di++){var pi=$l[di],im=pi.toLowerCase(),sm=pi[0].toUpperCase()+pi.slice(1);Mn(im,"on"+sm)}Mn(Mu,"onAnimationEnd");Mn(Bu,"onAnimationIteration");Mn(Fu,"onAnimationStart");Mn("dblclick","onDoubleClick");Mn("focusin","onFocus");Mn("focusout","onBlur");Mn(Du,"onTransitionEnd");Et("onMouseEnter",["mouseout","mouseover"]);Et("onMouseLeave",["mouseout","mouseover"]);Et("onPointerEnter",["pointerout","pointerover"]);Et("onPointerLeave",["pointerout","pointerover"]);nt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));nt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));nt("onBeforeInput",["compositionend","keypress","textInput","paste"]);nt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));nt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));nt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lm=new Set("cancel close invalid load scroll toggle".split(" ").concat(Xt));function Yl(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,ic(r,n,void 0,e),e.currentTarget=null}function Wu(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],a=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var s=r.length-1;0<=s;s--){var o=r[s],u=o.instance,d=o.currentTarget;if(o=o.listener,u!==i&&a.isPropagationStopped())break e;Yl(a,o,d),i=u}else for(s=0;s<r.length;s++){if(o=r[s],u=o.instance,d=o.currentTarget,o=o.listener,u!==i&&a.isPropagationStopped())break e;Yl(a,o,d),i=u}}}if(oa)throw e=Wi,oa=!1,Wi=null,e}function G(e,n){var t=n[Xi];t===void 0&&(t=n[Xi]=new Set);var r=e+"__bubble";t.has(r)||(Hu(n,e,2,!1),t.add(r))}function ci(e,n,t){var r=0;n&&(r|=4),Hu(t,e,r,n)}var Dr="_reactListening"+Math.random().toString(36).slice(2);function hr(e){if(!e[Dr]){e[Dr]=!0,$o.forEach(function(t){t!=="selectionchange"&&(lm.has(t)||ci(t,!1,e),ci(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Dr]||(n[Dr]=!0,ci("selectionchange",!1,n))}}function Hu(e,n,t,r){switch(Eu(n)){case 1:var a=wc;break;case 4:a=vc;break;default:a=As}t=a.bind(null,n,t,e),a=void 0,!Ui||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(n,t,{capture:!0,passive:a}):e.addEventListener(n,t,!0):a!==void 0?e.addEventListener(n,t,{passive:a}):e.addEventListener(n,t,!1)}function mi(e,n,t,r,a){var i=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var o=r.stateNode.containerInfo;if(o===a||o.nodeType===8&&o.parentNode===a)break;if(s===4)for(s=r.return;s!==null;){var u=s.tag;if((u===3||u===4)&&(u=s.stateNode.containerInfo,u===a||u.nodeType===8&&u.parentNode===a))return;s=s.return}for(;o!==null;){if(s=qn(o),s===null)return;if(u=s.tag,u===5||u===6){r=i=s;continue e}o=o.parentNode}}r=r.return}pu(function(){var d=i,k=Ps(t),h=[];e:{var c=Uu.get(e);if(c!==void 0){var y=Os,w=e;switch(e){case"keypress":if(Jr(t)===0)break e;case"keydown":case"keyup":y=Bc;break;case"focusin":w="focus",y=si;break;case"focusout":w="blur",y=si;break;case"beforeblur":case"afterblur":y=si;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Fl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Ec;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Uc;break;case Mu:case Bu:case Fu:y=jc;break;case Du:y=Hc;break;case"scroll":y=xc;break;case"wheel":y=qc;break;case"copy":case"cut":case"paste":y=Lc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Ul}var E=(n&4)!==0,H=!E&&e==="scroll",f=E?c!==null?c+"Capture":null:c;E=[];for(var p=d,g;p!==null;){g=p;var _=g.stateNode;if(g.tag===5&&_!==null&&(g=_,f!==null&&(_=dr(p,f),_!=null&&E.push(kr(p,_,g)))),H)break;p=p.return}0<E.length&&(c=new y(c,w,null,t,k),h.push({event:c,listeners:E}))}}if(!(n&7)){e:{if(c=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",c&&t!==Fi&&(w=t.relatedTarget||t.fromElement)&&(qn(w)||w[fn]))break e;if((y||c)&&(c=k.window===k?k:(c=k.ownerDocument)?c.defaultView||c.parentWindow:window,y?(w=t.relatedTarget||t.toElement,y=d,w=w?qn(w):null,w!==null&&(H=tt(w),w!==H||w.tag!==5&&w.tag!==6)&&(w=null)):(y=null,w=d),y!==w)){if(E=Fl,_="onMouseLeave",f="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(E=Ul,_="onPointerLeave",f="onPointerEnter",p="pointer"),H=y==null?c:ct(y),g=w==null?c:ct(w),c=new E(_,p+"leave",y,t,k),c.target=H,c.relatedTarget=g,_=null,qn(k)===d&&(E=new E(f,p+"enter",w,t,k),E.target=g,E.relatedTarget=H,_=E),H=_,y&&w)n:{for(E=y,f=w,p=0,g=E;g;g=st(g))p++;for(g=0,_=f;_;_=st(_))g++;for(;0<p-g;)E=st(E),p--;for(;0<g-p;)f=st(f),g--;for(;p--;){if(E===f||f!==null&&E===f.alternate)break n;E=st(E),f=st(f)}E=null}else E=null;y!==null&&Xl(h,c,y,E,!1),w!==null&&H!==null&&Xl(h,H,w,E,!0)}}e:{if(c=d?ct(d):window,y=c.nodeName&&c.nodeName.toLowerCase(),y==="select"||y==="input"&&c.type==="file")var T=Xc;else if(zl(c))if(Cu)T=nm;else{T=Zc;var C=Jc}else(y=c.nodeName)&&y.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(T=em);if(T&&(T=T(e,d))){Lu(h,T,t,k);break e}C&&C(e,c,d),e==="focusout"&&(C=c._wrapperState)&&C.controlled&&c.type==="number"&&Ai(c,"number",c.value)}switch(C=d?ct(d):window,e){case"focusin":(zl(C)||C.contentEditable==="true")&&(dt=C,Ki=d,tr=null);break;case"focusout":tr=Ki=dt=null;break;case"mousedown":Gi=!0;break;case"contextmenu":case"mouseup":case"dragend":Gi=!1,Vl(h,t,k);break;case"selectionchange":if(am)break;case"keydown":case"keyup":Vl(h,t,k)}var L;if(Bs)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else ut?ju(e,t)&&(I="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(I="onCompositionStart");I&&(Nu&&t.locale!=="ko"&&(ut||I!=="onCompositionStart"?I==="onCompositionEnd"&&ut&&(L=Tu()):(Sn=k,Rs="value"in Sn?Sn.value:Sn.textContent,ut=!0)),C=ma(d,I),0<C.length&&(I=new Dl(I,e,null,t,k),h.push({event:I,listeners:C}),L?I.data=L:(L=Pu(t),L!==null&&(I.data=L)))),(L=Gc?Qc(e,t):Vc(e,t))&&(d=ma(d,"onBeforeInput"),0<d.length&&(k=new Dl("onBeforeInput","beforeinput",null,t,k),h.push({event:k,listeners:d}),k.data=L))}Wu(h,n)})}function kr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function ma(e,n){for(var t=n+"Capture",r=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=dr(e,t),i!=null&&r.unshift(kr(e,i,a)),i=dr(e,n),i!=null&&r.push(kr(e,i,a))),e=e.return}return r}function st(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Xl(e,n,t,r,a){for(var i=n._reactName,s=[];t!==null&&t!==r;){var o=t,u=o.alternate,d=o.stateNode;if(u!==null&&u===r)break;o.tag===5&&d!==null&&(o=d,a?(u=dr(t,i),u!=null&&s.unshift(kr(t,u,o))):a||(u=dr(t,i),u!=null&&s.push(kr(t,u,o)))),t=t.return}s.length!==0&&e.push({event:n,listeners:s})}var om=/\r\n?/g,um=/\u0000|\uFFFD/g;function Jl(e){return(typeof e=="string"?e:""+e).replace(om,`
`).replace(um,"")}function Ur(e,n,t){if(n=Jl(n),Jl(e)!==n&&t)throw Error(v(425))}function fa(){}var Qi=null,Vi=null;function $i(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yi=typeof setTimeout=="function"?setTimeout:void 0,dm=typeof clearTimeout=="function"?clearTimeout:void 0,Zl=typeof Promise=="function"?Promise:void 0,pm=typeof queueMicrotask=="function"?queueMicrotask:typeof Zl<"u"?function(e){return Zl.resolve(null).then(e).catch(cm)}:Yi;function cm(e){setTimeout(function(){throw e})}function fi(e,n){var t=n,r=0;do{var a=t.nextSibling;if(e.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(r===0){e.removeChild(a),mr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=a}while(t);mr(n)}function Pn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function eo(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var Rt=Math.random().toString(36).slice(2),rn="__reactFiber$"+Rt,br="__reactProps$"+Rt,fn="__reactContainer$"+Rt,Xi="__reactEvents$"+Rt,mm="__reactListeners$"+Rt,fm="__reactHandles$"+Rt;function qn(e){var n=e[rn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[fn]||t[rn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=eo(e);e!==null;){if(t=e[rn])return t;e=eo(e)}return n}e=t,t=e.parentNode}return null}function jr(e){return e=e[rn]||e[fn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function ct(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function Ma(e){return e[br]||null}var Ji=[],mt=-1;function Bn(e){return{current:e}}function Q(e){0>mt||(e.current=Ji[mt],Ji[mt]=null,mt--)}function K(e,n){mt++,Ji[mt]=e.current,e.current=n}var On={},he=Bn(On),Ee=Bn(!1),Yn=On;function Tt(e,n){var t=e.type.contextTypes;if(!t)return On;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in t)a[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=a),a}function Te(e){return e=e.childContextTypes,e!=null}function ga(){Q(Ee),Q(he)}function no(e,n,t){if(he.current!==On)throw Error(v(168));K(he,n),K(Ee,t)}function zu(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var a in r)if(!(a in n))throw Error(v(108,Jp(e)||"Unknown",a));return Z({},t,r)}function ha(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||On,Yn=he.current,K(he,e),K(Ee,Ee.current),!0}function to(e,n,t){var r=e.stateNode;if(!r)throw Error(v(169));t?(e=zu(e,n,Yn),r.__reactInternalMemoizedMergedChildContext=e,Q(Ee),Q(he),K(he,e)):Q(Ee),K(Ee,t)}var un=null,Ba=!1,gi=!1;function qu(e){un===null?un=[e]:un.push(e)}function gm(e){Ba=!0,qu(e)}function Fn(){if(!gi&&un!==null){gi=!0;var e=0,n=W;try{var t=un;for(W=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}un=null,Ba=!1}catch(a){throw un!==null&&(un=un.slice(e+1)),gu(Ls,Fn),a}finally{W=n,gi=!1}}return null}var ft=[],gt=0,ka=null,ba=0,Me=[],Be=0,Xn=null,dn=1,pn="";function Hn(e,n){ft[gt++]=ba,ft[gt++]=ka,ka=e,ba=n}function Ku(e,n,t){Me[Be++]=dn,Me[Be++]=pn,Me[Be++]=Xn,Xn=e;var r=dn;e=pn;var a=32-Ye(r)-1;r&=~(1<<a),t+=1;var i=32-Ye(n)+a;if(30<i){var s=a-a%5;i=(r&(1<<s)-1).toString(32),r>>=s,a-=s,dn=1<<32-Ye(n)+a|t<<a|r,pn=i+e}else dn=1<<i|t<<a|r,pn=e}function Ds(e){e.return!==null&&(Hn(e,1),Ku(e,1,0))}function Us(e){for(;e===ka;)ka=ft[--gt],ft[gt]=null,ba=ft[--gt],ft[gt]=null;for(;e===Xn;)Xn=Me[--Be],Me[Be]=null,pn=Me[--Be],Me[Be]=null,dn=Me[--Be],Me[Be]=null}var Ie=null,Ce=null,V=!1,$e=null;function Gu(e,n){var t=Fe(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function ro(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Ie=e,Ce=Pn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Ie=e,Ce=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=Xn!==null?{id:dn,overflow:pn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Fe(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Ie=e,Ce=null,!0):!1;default:return!1}}function Zi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function es(e){if(V){var n=Ce;if(n){var t=n;if(!ro(e,n)){if(Zi(e))throw Error(v(418));n=Pn(t.nextSibling);var r=Ie;n&&ro(e,n)?Gu(r,t):(e.flags=e.flags&-4097|2,V=!1,Ie=e)}}else{if(Zi(e))throw Error(v(418));e.flags=e.flags&-4097|2,V=!1,Ie=e}}}function ao(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ie=e}function Wr(e){if(e!==Ie)return!1;if(!V)return ao(e),V=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!$i(e.type,e.memoizedProps)),n&&(n=Ce)){if(Zi(e))throw Qu(),Error(v(418));for(;n;)Gu(e,n),n=Pn(n.nextSibling)}if(ao(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Ce=Pn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Ce=null}}else Ce=Ie?Pn(e.stateNode.nextSibling):null;return!0}function Qu(){for(var e=Ce;e;)e=Pn(e.nextSibling)}function Nt(){Ce=Ie=null,V=!1}function Ws(e){$e===null?$e=[e]:$e.push(e)}var hm=kn.ReactCurrentBatchConfig;function qt(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(v(309));var r=t.stateNode}if(!r)throw Error(v(147,e));var a=r,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(s){var o=a.refs;s===null?delete o[i]:o[i]=s},n._stringRef=i,n)}if(typeof e!="string")throw Error(v(284));if(!t._owner)throw Error(v(290,e))}return e}function Hr(e,n){throw e=Object.prototype.toString.call(n),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function io(e){var n=e._init;return n(e._payload)}function Vu(e){function n(f,p){if(e){var g=f.deletions;g===null?(f.deletions=[p],f.flags|=16):g.push(p)}}function t(f,p){if(!e)return null;for(;p!==null;)n(f,p),p=p.sibling;return null}function r(f,p){for(f=new Map;p!==null;)p.key!==null?f.set(p.key,p):f.set(p.index,p),p=p.sibling;return f}function a(f,p){return f=An(f,p),f.index=0,f.sibling=null,f}function i(f,p,g){return f.index=g,e?(g=f.alternate,g!==null?(g=g.index,g<p?(f.flags|=2,p):g):(f.flags|=2,p)):(f.flags|=1048576,p)}function s(f){return e&&f.alternate===null&&(f.flags|=2),f}function o(f,p,g,_){return p===null||p.tag!==6?(p=vi(g,f.mode,_),p.return=f,p):(p=a(p,g),p.return=f,p)}function u(f,p,g,_){var T=g.type;return T===ot?k(f,p,g.props.children,_,g.key):p!==null&&(p.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===_n&&io(T)===p.type)?(_=a(p,g.props),_.ref=qt(f,p,g),_.return=f,_):(_=ia(g.type,g.key,g.props,null,f.mode,_),_.ref=qt(f,p,g),_.return=f,_)}function d(f,p,g,_){return p===null||p.tag!==4||p.stateNode.containerInfo!==g.containerInfo||p.stateNode.implementation!==g.implementation?(p=xi(g,f.mode,_),p.return=f,p):(p=a(p,g.children||[]),p.return=f,p)}function k(f,p,g,_,T){return p===null||p.tag!==7?(p=$n(g,f.mode,_,T),p.return=f,p):(p=a(p,g),p.return=f,p)}function h(f,p,g){if(typeof p=="string"&&p!==""||typeof p=="number")return p=vi(""+p,f.mode,g),p.return=f,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Cr:return g=ia(p.type,p.key,p.props,null,f.mode,g),g.ref=qt(f,null,p),g.return=f,g;case lt:return p=xi(p,f.mode,g),p.return=f,p;case _n:var _=p._init;return h(f,_(p._payload),g)}if($t(p)||Dt(p))return p=$n(p,f.mode,g,null),p.return=f,p;Hr(f,p)}return null}function c(f,p,g,_){var T=p!==null?p.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return T!==null?null:o(f,p,""+g,_);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Cr:return g.key===T?u(f,p,g,_):null;case lt:return g.key===T?d(f,p,g,_):null;case _n:return T=g._init,c(f,p,T(g._payload),_)}if($t(g)||Dt(g))return T!==null?null:k(f,p,g,_,null);Hr(f,g)}return null}function y(f,p,g,_,T){if(typeof _=="string"&&_!==""||typeof _=="number")return f=f.get(g)||null,o(p,f,""+_,T);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Cr:return f=f.get(_.key===null?g:_.key)||null,u(p,f,_,T);case lt:return f=f.get(_.key===null?g:_.key)||null,d(p,f,_,T);case _n:var C=_._init;return y(f,p,g,C(_._payload),T)}if($t(_)||Dt(_))return f=f.get(g)||null,k(p,f,_,T,null);Hr(p,_)}return null}function w(f,p,g,_){for(var T=null,C=null,L=p,I=p=0,P=null;L!==null&&I<g.length;I++){L.index>I?(P=L,L=null):P=L.sibling;var B=c(f,L,g[I],_);if(B===null){L===null&&(L=P);break}e&&L&&B.alternate===null&&n(f,L),p=i(B,p,I),C===null?T=B:C.sibling=B,C=B,L=P}if(I===g.length)return t(f,L),V&&Hn(f,I),T;if(L===null){for(;I<g.length;I++)L=h(f,g[I],_),L!==null&&(p=i(L,p,I),C===null?T=L:C.sibling=L,C=L);return V&&Hn(f,I),T}for(L=r(f,L);I<g.length;I++)P=y(L,f,I,g[I],_),P!==null&&(e&&P.alternate!==null&&L.delete(P.key===null?I:P.key),p=i(P,p,I),C===null?T=P:C.sibling=P,C=P);return e&&L.forEach(function(A){return n(f,A)}),V&&Hn(f,I),T}function E(f,p,g,_){var T=Dt(g);if(typeof T!="function")throw Error(v(150));if(g=T.call(g),g==null)throw Error(v(151));for(var C=T=null,L=p,I=p=0,P=null,B=g.next();L!==null&&!B.done;I++,B=g.next()){L.index>I?(P=L,L=null):P=L.sibling;var A=c(f,L,B.value,_);if(A===null){L===null&&(L=P);break}e&&L&&A.alternate===null&&n(f,L),p=i(A,p,I),C===null?T=A:C.sibling=A,C=A,L=P}if(B.done)return t(f,L),V&&Hn(f,I),T;if(L===null){for(;!B.done;I++,B=g.next())B=h(f,B.value,_),B!==null&&(p=i(B,p,I),C===null?T=B:C.sibling=B,C=B);return V&&Hn(f,I),T}for(L=r(f,L);!B.done;I++,B=g.next())B=y(L,f,I,B.value,_),B!==null&&(e&&B.alternate!==null&&L.delete(B.key===null?I:B.key),p=i(B,p,I),C===null?T=B:C.sibling=B,C=B);return e&&L.forEach(function(bn){return n(f,bn)}),V&&Hn(f,I),T}function H(f,p,g,_){if(typeof g=="object"&&g!==null&&g.type===ot&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Cr:e:{for(var T=g.key,C=p;C!==null;){if(C.key===T){if(T=g.type,T===ot){if(C.tag===7){t(f,C.sibling),p=a(C,g.props.children),p.return=f,f=p;break e}}else if(C.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===_n&&io(T)===C.type){t(f,C.sibling),p=a(C,g.props),p.ref=qt(f,C,g),p.return=f,f=p;break e}t(f,C);break}else n(f,C);C=C.sibling}g.type===ot?(p=$n(g.props.children,f.mode,_,g.key),p.return=f,f=p):(_=ia(g.type,g.key,g.props,null,f.mode,_),_.ref=qt(f,p,g),_.return=f,f=_)}return s(f);case lt:e:{for(C=g.key;p!==null;){if(p.key===C)if(p.tag===4&&p.stateNode.containerInfo===g.containerInfo&&p.stateNode.implementation===g.implementation){t(f,p.sibling),p=a(p,g.children||[]),p.return=f,f=p;break e}else{t(f,p);break}else n(f,p);p=p.sibling}p=xi(g,f.mode,_),p.return=f,f=p}return s(f);case _n:return C=g._init,H(f,p,C(g._payload),_)}if($t(g))return w(f,p,g,_);if(Dt(g))return E(f,p,g,_);Hr(f,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,p!==null&&p.tag===6?(t(f,p.sibling),p=a(p,g),p.return=f,f=p):(t(f,p),p=vi(g,f.mode,_),p.return=f,f=p),s(f)):t(f,p)}return H}var jt=Vu(!0),$u=Vu(!1),ya=Bn(null),_a=null,ht=null,Hs=null;function zs(){Hs=ht=_a=null}function qs(e){var n=ya.current;Q(ya),e._currentValue=n}function ns(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function xt(e,n){_a=e,Hs=ht=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(Se=!0),e.firstContext=null)}function Ue(e){var n=e._currentValue;if(Hs!==e)if(e={context:e,memoizedValue:n,next:null},ht===null){if(_a===null)throw Error(v(308));ht=e,_a.dependencies={lanes:0,firstContext:e}}else ht=ht.next=e;return n}var Kn=null;function Ks(e){Kn===null?Kn=[e]:Kn.push(e)}function Yu(e,n,t,r){var a=n.interleaved;return a===null?(t.next=t,Ks(n)):(t.next=a.next,a.next=t),n.interleaved=t,gn(e,r)}function gn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var wn=!1;function Gs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Xu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function cn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Ln(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,U&2){var a=r.pending;return a===null?n.next=n:(n.next=a.next,a.next=n),r.pending=n,gn(e,t)}return a=r.interleaved,a===null?(n.next=n,Ks(r)):(n.next=a.next,a.next=n),r.interleaved=n,gn(e,t)}function Zr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Cs(e,t)}}function so(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var a=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var s={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?a=i=s:i=i.next=s,t=t.next}while(t!==null);i===null?a=i=n:i=i.next=n}else a=i=n;t={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function wa(e,n,t,r){var a=e.updateQueue;wn=!1;var i=a.firstBaseUpdate,s=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var u=o,d=u.next;u.next=null,s===null?i=d:s.next=d,s=u;var k=e.alternate;k!==null&&(k=k.updateQueue,o=k.lastBaseUpdate,o!==s&&(o===null?k.firstBaseUpdate=d:o.next=d,k.lastBaseUpdate=u))}if(i!==null){var h=a.baseState;s=0,k=d=u=null,o=i;do{var c=o.lane,y=o.eventTime;if((r&c)===c){k!==null&&(k=k.next={eventTime:y,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var w=e,E=o;switch(c=n,y=t,E.tag){case 1:if(w=E.payload,typeof w=="function"){h=w.call(y,h,c);break e}h=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=E.payload,c=typeof w=="function"?w.call(y,h,c):w,c==null)break e;h=Z({},h,c);break e;case 2:wn=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,c=a.effects,c===null?a.effects=[o]:c.push(o))}else y={eventTime:y,lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},k===null?(d=k=y,u=h):k=k.next=y,s|=c;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;c=o,o=c.next,c.next=null,a.lastBaseUpdate=c,a.shared.pending=null}}while(!0);if(k===null&&(u=h),a.baseState=u,a.firstBaseUpdate=d,a.lastBaseUpdate=k,n=a.shared.interleaved,n!==null){a=n;do s|=a.lane,a=a.next;while(a!==n)}else i===null&&(a.shared.lanes=0);Zn|=s,e.lanes=s,e.memoizedState=h}}function lo(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],a=r.callback;if(a!==null){if(r.callback=null,r=t,typeof a!="function")throw Error(v(191,a));a.call(r)}}}var Pr={},sn=Bn(Pr),yr=Bn(Pr),_r=Bn(Pr);function Gn(e){if(e===Pr)throw Error(v(174));return e}function Qs(e,n){switch(K(_r,n),K(yr,e),K(sn,Pr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Oi(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Oi(n,e)}Q(sn),K(sn,n)}function Pt(){Q(sn),Q(yr),Q(_r)}function Ju(e){Gn(_r.current);var n=Gn(sn.current),t=Oi(n,e.type);n!==t&&(K(yr,e),K(sn,t))}function Vs(e){yr.current===e&&(Q(sn),Q(yr))}var X=Bn(0);function va(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var hi=[];function $s(){for(var e=0;e<hi.length;e++)hi[e]._workInProgressVersionPrimary=null;hi.length=0}var ea=kn.ReactCurrentDispatcher,ki=kn.ReactCurrentBatchConfig,Jn=0,J=null,ae=null,le=null,xa=!1,rr=!1,wr=0,km=0;function me(){throw Error(v(321))}function Ys(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Je(e[t],n[t]))return!1;return!0}function Xs(e,n,t,r,a,i){if(Jn=i,J=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ea.current=e===null||e.memoizedState===null?wm:vm,e=t(r,a),rr){i=0;do{if(rr=!1,wr=0,25<=i)throw Error(v(301));i+=1,le=ae=null,n.updateQueue=null,ea.current=xm,e=t(r,a)}while(rr)}if(ea.current=Sa,n=ae!==null&&ae.next!==null,Jn=0,le=ae=J=null,xa=!1,n)throw Error(v(300));return e}function Js(){var e=wr!==0;return wr=0,e}function nn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return le===null?J.memoizedState=le=e:le=le.next=e,le}function We(){if(ae===null){var e=J.alternate;e=e!==null?e.memoizedState:null}else e=ae.next;var n=le===null?J.memoizedState:le.next;if(n!==null)le=n,ae=e;else{if(e===null)throw Error(v(310));ae=e,e={memoizedState:ae.memoizedState,baseState:ae.baseState,baseQueue:ae.baseQueue,queue:ae.queue,next:null},le===null?J.memoizedState=le=e:le=le.next=e}return le}function vr(e,n){return typeof n=="function"?n(e):n}function bi(e){var n=We(),t=n.queue;if(t===null)throw Error(v(311));t.lastRenderedReducer=e;var r=ae,a=r.baseQueue,i=t.pending;if(i!==null){if(a!==null){var s=a.next;a.next=i.next,i.next=s}r.baseQueue=a=i,t.pending=null}if(a!==null){i=a.next,r=r.baseState;var o=s=null,u=null,d=i;do{var k=d.lane;if((Jn&k)===k)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var h={lane:k,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(o=u=h,s=r):u=u.next=h,J.lanes|=k,Zn|=k}d=d.next}while(d!==null&&d!==i);u===null?s=r:u.next=o,Je(r,n.memoizedState)||(Se=!0),n.memoizedState=r,n.baseState=s,n.baseQueue=u,t.lastRenderedState=r}if(e=t.interleaved,e!==null){a=e;do i=a.lane,J.lanes|=i,Zn|=i,a=a.next;while(a!==e)}else a===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function yi(e){var n=We(),t=n.queue;if(t===null)throw Error(v(311));t.lastRenderedReducer=e;var r=t.dispatch,a=t.pending,i=n.memoizedState;if(a!==null){t.pending=null;var s=a=a.next;do i=e(i,s.action),s=s.next;while(s!==a);Je(i,n.memoizedState)||(Se=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function Zu(){}function ed(e,n){var t=J,r=We(),a=n(),i=!Je(r.memoizedState,a);if(i&&(r.memoizedState=a,Se=!0),r=r.queue,Zs(rd.bind(null,t,r,e),[e]),r.getSnapshot!==n||i||le!==null&&le.memoizedState.tag&1){if(t.flags|=2048,xr(9,td.bind(null,t,r,a,n),void 0,null),oe===null)throw Error(v(349));Jn&30||nd(t,n,a)}return a}function nd(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=J.updateQueue,n===null?(n={lastEffect:null,stores:null},J.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function td(e,n,t,r){n.value=t,n.getSnapshot=r,ad(n)&&id(e)}function rd(e,n,t){return t(function(){ad(n)&&id(e)})}function ad(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Je(e,t)}catch{return!0}}function id(e){var n=gn(e,1);n!==null&&Xe(n,e,1,-1)}function oo(e){var n=nn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:vr,lastRenderedState:e},n.queue=e,e=e.dispatch=_m.bind(null,J,e),[n.memoizedState,e]}function xr(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=J.updateQueue,n===null?(n={lastEffect:null,stores:null},J.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function sd(){return We().memoizedState}function na(e,n,t,r){var a=nn();J.flags|=e,a.memoizedState=xr(1|n,t,void 0,r===void 0?null:r)}function Fa(e,n,t,r){var a=We();r=r===void 0?null:r;var i=void 0;if(ae!==null){var s=ae.memoizedState;if(i=s.destroy,r!==null&&Ys(r,s.deps)){a.memoizedState=xr(n,t,i,r);return}}J.flags|=e,a.memoizedState=xr(1|n,t,i,r)}function uo(e,n){return na(8390656,8,e,n)}function Zs(e,n){return Fa(2048,8,e,n)}function ld(e,n){return Fa(4,2,e,n)}function od(e,n){return Fa(4,4,e,n)}function ud(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function dd(e,n,t){return t=t!=null?t.concat([e]):null,Fa(4,4,ud.bind(null,n,e),t)}function el(){}function pd(e,n){var t=We();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ys(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function cd(e,n){var t=We();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ys(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function md(e,n,t){return Jn&21?(Je(t,n)||(t=bu(),J.lanes|=t,Zn|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,Se=!0),e.memoizedState=t)}function bm(e,n){var t=W;W=t!==0&&4>t?t:4,e(!0);var r=ki.transition;ki.transition={};try{e(!1),n()}finally{W=t,ki.transition=r}}function fd(){return We().memoizedState}function ym(e,n,t){var r=In(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},gd(e))hd(n,t);else if(t=Yu(e,n,t,r),t!==null){var a=ye();Xe(t,e,r,a),kd(t,n,r)}}function _m(e,n,t){var r=In(e),a={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(gd(e))hd(n,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var s=n.lastRenderedState,o=i(s,t);if(a.hasEagerState=!0,a.eagerState=o,Je(o,s)){var u=n.interleaved;u===null?(a.next=a,Ks(n)):(a.next=u.next,u.next=a),n.interleaved=a;return}}catch{}finally{}t=Yu(e,n,a,r),t!==null&&(a=ye(),Xe(t,e,r,a),kd(t,n,r))}}function gd(e){var n=e.alternate;return e===J||n!==null&&n===J}function hd(e,n){rr=xa=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function kd(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Cs(e,t)}}var Sa={readContext:Ue,useCallback:me,useContext:me,useEffect:me,useImperativeHandle:me,useInsertionEffect:me,useLayoutEffect:me,useMemo:me,useReducer:me,useRef:me,useState:me,useDebugValue:me,useDeferredValue:me,useTransition:me,useMutableSource:me,useSyncExternalStore:me,useId:me,unstable_isNewReconciler:!1},wm={readContext:Ue,useCallback:function(e,n){return nn().memoizedState=[e,n===void 0?null:n],e},useContext:Ue,useEffect:uo,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,na(4194308,4,ud.bind(null,n,e),t)},useLayoutEffect:function(e,n){return na(4194308,4,e,n)},useInsertionEffect:function(e,n){return na(4,2,e,n)},useMemo:function(e,n){var t=nn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=nn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=ym.bind(null,J,e),[r.memoizedState,e]},useRef:function(e){var n=nn();return e={current:e},n.memoizedState=e},useState:oo,useDebugValue:el,useDeferredValue:function(e){return nn().memoizedState=e},useTransition:function(){var e=oo(!1),n=e[0];return e=bm.bind(null,e[1]),nn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=J,a=nn();if(V){if(t===void 0)throw Error(v(407));t=t()}else{if(t=n(),oe===null)throw Error(v(349));Jn&30||nd(r,n,t)}a.memoizedState=t;var i={value:t,getSnapshot:n};return a.queue=i,uo(rd.bind(null,r,i,e),[e]),r.flags|=2048,xr(9,td.bind(null,r,i,t,n),void 0,null),t},useId:function(){var e=nn(),n=oe.identifierPrefix;if(V){var t=pn,r=dn;t=(r&~(1<<32-Ye(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=wr++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=km++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},vm={readContext:Ue,useCallback:pd,useContext:Ue,useEffect:Zs,useImperativeHandle:dd,useInsertionEffect:ld,useLayoutEffect:od,useMemo:cd,useReducer:bi,useRef:sd,useState:function(){return bi(vr)},useDebugValue:el,useDeferredValue:function(e){var n=We();return md(n,ae.memoizedState,e)},useTransition:function(){var e=bi(vr)[0],n=We().memoizedState;return[e,n]},useMutableSource:Zu,useSyncExternalStore:ed,useId:fd,unstable_isNewReconciler:!1},xm={readContext:Ue,useCallback:pd,useContext:Ue,useEffect:Zs,useImperativeHandle:dd,useInsertionEffect:ld,useLayoutEffect:od,useMemo:cd,useReducer:yi,useRef:sd,useState:function(){return yi(vr)},useDebugValue:el,useDeferredValue:function(e){var n=We();return ae===null?n.memoizedState=e:md(n,ae.memoizedState,e)},useTransition:function(){var e=yi(vr)[0],n=We().memoizedState;return[e,n]},useMutableSource:Zu,useSyncExternalStore:ed,useId:fd,unstable_isNewReconciler:!1};function Ge(e,n){if(e&&e.defaultProps){n=Z({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function ts(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:Z({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Da={isMounted:function(e){return(e=e._reactInternals)?tt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=ye(),a=In(e),i=cn(r,a);i.payload=n,t!=null&&(i.callback=t),n=Ln(e,i,a),n!==null&&(Xe(n,e,a,r),Zr(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=ye(),a=In(e),i=cn(r,a);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=Ln(e,i,a),n!==null&&(Xe(n,e,a,r),Zr(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ye(),r=In(e),a=cn(t,r);a.tag=2,n!=null&&(a.callback=n),n=Ln(e,a,r),n!==null&&(Xe(n,e,r,t),Zr(n,e,r))}};function po(e,n,t,r,a,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,s):n.prototype&&n.prototype.isPureReactComponent?!gr(t,r)||!gr(a,i):!0}function bd(e,n,t){var r=!1,a=On,i=n.contextType;return typeof i=="object"&&i!==null?i=Ue(i):(a=Te(n)?Yn:he.current,r=n.contextTypes,i=(r=r!=null)?Tt(e,a):On),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Da,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),n}function co(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Da.enqueueReplaceState(n,n.state,null)}function rs(e,n,t,r){var a=e.stateNode;a.props=t,a.state=e.memoizedState,a.refs={},Gs(e);var i=n.contextType;typeof i=="object"&&i!==null?a.context=Ue(i):(i=Te(n)?Yn:he.current,a.context=Tt(e,i)),a.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(ts(e,n,i,t),a.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(n=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),n!==a.state&&Da.enqueueReplaceState(a,a.state,null),wa(e,t,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Lt(e,n){try{var t="",r=n;do t+=Xp(r),r=r.return;while(r);var a=t}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:a,digest:null}}function _i(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function as(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Sm=typeof WeakMap=="function"?WeakMap:Map;function yd(e,n,t){t=cn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Ta||(Ta=!0,fs=r),as(e,n)},t}function _d(e,n,t){t=cn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=n.value;t.payload=function(){return r(a)},t.callback=function(){as(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){as(e,n),typeof r!="function"&&(Cn===null?Cn=new Set([this]):Cn.add(this));var s=n.stack;this.componentDidCatch(n.value,{componentStack:s!==null?s:""})}),t}function mo(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Sm;var a=new Set;r.set(n,a)}else a=r.get(n),a===void 0&&(a=new Set,r.set(n,a));a.has(t)||(a.add(t),e=Fm.bind(null,e,n,t),n.then(e,e))}function fo(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function go(e,n,t,r,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=cn(-1,1),n.tag=2,Ln(t,n,1))),t.lanes|=1),e)}var Em=kn.ReactCurrentOwner,Se=!1;function be(e,n,t,r){n.child=e===null?$u(n,null,t,r):jt(n,e.child,t,r)}function ho(e,n,t,r,a){t=t.render;var i=n.ref;return xt(n,a),r=Xs(e,n,t,r,i,a),t=Js(),e!==null&&!Se?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,hn(e,n,a)):(V&&t&&Ds(n),n.flags|=1,be(e,n,r,a),n.child)}function ko(e,n,t,r,a){if(e===null){var i=t.type;return typeof i=="function"&&!ol(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,wd(e,n,i,r,a)):(e=ia(t.type,null,r,n,n.mode,a),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&a)){var s=i.memoizedProps;if(t=t.compare,t=t!==null?t:gr,t(s,r)&&e.ref===n.ref)return hn(e,n,a)}return n.flags|=1,e=An(i,r),e.ref=n.ref,e.return=n,n.child=e}function wd(e,n,t,r,a){if(e!==null){var i=e.memoizedProps;if(gr(i,r)&&e.ref===n.ref)if(Se=!1,n.pendingProps=r=i,(e.lanes&a)!==0)e.flags&131072&&(Se=!0);else return n.lanes=e.lanes,hn(e,n,a)}return is(e,n,t,r,a)}function vd(e,n,t){var r=n.pendingProps,a=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},K(bt,Le),Le|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,K(bt,Le),Le|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:t,K(bt,Le),Le|=r}else i!==null?(r=i.baseLanes|t,n.memoizedState=null):r=t,K(bt,Le),Le|=r;return be(e,n,a,t),n.child}function xd(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function is(e,n,t,r,a){var i=Te(t)?Yn:he.current;return i=Tt(n,i),xt(n,a),t=Xs(e,n,t,r,i,a),r=Js(),e!==null&&!Se?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,hn(e,n,a)):(V&&r&&Ds(n),n.flags|=1,be(e,n,t,a),n.child)}function bo(e,n,t,r,a){if(Te(t)){var i=!0;ha(n)}else i=!1;if(xt(n,a),n.stateNode===null)ta(e,n),bd(n,t,r),rs(n,t,r,a),r=!0;else if(e===null){var s=n.stateNode,o=n.memoizedProps;s.props=o;var u=s.context,d=t.contextType;typeof d=="object"&&d!==null?d=Ue(d):(d=Te(t)?Yn:he.current,d=Tt(n,d));var k=t.getDerivedStateFromProps,h=typeof k=="function"||typeof s.getSnapshotBeforeUpdate=="function";h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==r||u!==d)&&co(n,s,r,d),wn=!1;var c=n.memoizedState;s.state=c,wa(n,r,s,a),u=n.memoizedState,o!==r||c!==u||Ee.current||wn?(typeof k=="function"&&(ts(n,t,k,r),u=n.memoizedState),(o=wn||po(n,t,o,r,c,u,d))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(n.flags|=4194308)):(typeof s.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=u),s.props=r,s.state=u,s.context=d,r=o):(typeof s.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{s=n.stateNode,Xu(e,n),o=n.memoizedProps,d=n.type===n.elementType?o:Ge(n.type,o),s.props=d,h=n.pendingProps,c=s.context,u=t.contextType,typeof u=="object"&&u!==null?u=Ue(u):(u=Te(t)?Yn:he.current,u=Tt(n,u));var y=t.getDerivedStateFromProps;(k=typeof y=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==h||c!==u)&&co(n,s,r,u),wn=!1,c=n.memoizedState,s.state=c,wa(n,r,s,a);var w=n.memoizedState;o!==h||c!==w||Ee.current||wn?(typeof y=="function"&&(ts(n,t,y,r),w=n.memoizedState),(d=wn||po(n,t,d,r,c,w,u)||!1)?(k||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,w,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,w,u)),typeof s.componentDidUpdate=="function"&&(n.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&c===e.memoizedState||(n.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&c===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=w),s.props=r,s.state=w,s.context=u,r=d):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&c===e.memoizedState||(n.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&c===e.memoizedState||(n.flags|=1024),r=!1)}return ss(e,n,t,r,i,a)}function ss(e,n,t,r,a,i){xd(e,n);var s=(n.flags&128)!==0;if(!r&&!s)return a&&to(n,t,!1),hn(e,n,i);r=n.stateNode,Em.current=n;var o=s&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&s?(n.child=jt(n,e.child,null,i),n.child=jt(n,null,o,i)):be(e,n,o,i),n.memoizedState=r.state,a&&to(n,t,!0),n.child}function Sd(e){var n=e.stateNode;n.pendingContext?no(e,n.pendingContext,n.pendingContext!==n.context):n.context&&no(e,n.context,!1),Qs(e,n.containerInfo)}function yo(e,n,t,r,a){return Nt(),Ws(a),n.flags|=256,be(e,n,t,r),n.child}var ls={dehydrated:null,treeContext:null,retryLane:0};function os(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ed(e,n,t){var r=n.pendingProps,a=X.current,i=!1,s=(n.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(a&2)!==0),o?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),K(X,a&1),e===null)return es(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(s=r.children,e=r.fallback,i?(r=n.mode,i=n.child,s={mode:"hidden",children:s},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=s):i=Ha(s,r,0,null),e=$n(e,r,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=os(t),n.memoizedState=ls,e):nl(n,s));if(a=e.memoizedState,a!==null&&(o=a.dehydrated,o!==null))return Tm(e,n,s,r,o,a,t);if(i){i=r.fallback,s=n.mode,a=e.child,o=a.sibling;var u={mode:"hidden",children:r.children};return!(s&1)&&n.child!==a?(r=n.child,r.childLanes=0,r.pendingProps=u,n.deletions=null):(r=An(a,u),r.subtreeFlags=a.subtreeFlags&14680064),o!==null?i=An(o,i):(i=$n(i,s,t,null),i.flags|=2),i.return=n,r.return=n,r.sibling=i,n.child=r,r=i,i=n.child,s=e.child.memoizedState,s=s===null?os(t):{baseLanes:s.baseLanes|t,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~t,n.memoizedState=ls,r}return i=e.child,e=i.sibling,r=An(i,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function nl(e,n){return n=Ha({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function zr(e,n,t,r){return r!==null&&Ws(r),jt(n,e.child,null,t),e=nl(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Tm(e,n,t,r,a,i,s){if(t)return n.flags&256?(n.flags&=-257,r=_i(Error(v(422))),zr(e,n,s,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=r.fallback,a=n.mode,r=Ha({mode:"visible",children:r.children},a,0,null),i=$n(i,a,s,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,n.mode&1&&jt(n,e.child,null,s),n.child.memoizedState=os(s),n.memoizedState=ls,i);if(!(n.mode&1))return zr(e,n,s,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var o=r.dgst;return r=o,i=Error(v(419)),r=_i(i,r,void 0),zr(e,n,s,r)}if(o=(s&e.childLanes)!==0,Se||o){if(r=oe,r!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(r.suspendedLanes|s)?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,gn(e,a),Xe(r,e,a,-1))}return ll(),r=_i(Error(v(421))),zr(e,n,s,r)}return a.data==="$?"?(n.flags|=128,n.child=e.child,n=Dm.bind(null,e),a._reactRetry=n,null):(e=i.treeContext,Ce=Pn(a.nextSibling),Ie=n,V=!0,$e=null,e!==null&&(Me[Be++]=dn,Me[Be++]=pn,Me[Be++]=Xn,dn=e.id,pn=e.overflow,Xn=n),n=nl(n,r.children),n.flags|=4096,n)}function _o(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),ns(e.return,n,t)}function wi(e,n,t,r,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:a}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=a)}function Td(e,n,t){var r=n.pendingProps,a=r.revealOrder,i=r.tail;if(be(e,n,r.children,t),r=X.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_o(e,t,n);else if(e.tag===19)_o(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(K(X,r),!(n.mode&1))n.memoizedState=null;else switch(a){case"forwards":for(t=n.child,a=null;t!==null;)e=t.alternate,e!==null&&va(e)===null&&(a=t),t=t.sibling;t=a,t===null?(a=n.child,n.child=null):(a=t.sibling,t.sibling=null),wi(n,!1,a,t,i);break;case"backwards":for(t=null,a=n.child,n.child=null;a!==null;){if(e=a.alternate,e!==null&&va(e)===null){n.child=a;break}e=a.sibling,a.sibling=t,t=a,a=e}wi(n,!0,t,null,i);break;case"together":wi(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ta(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function hn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Zn|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(v(153));if(n.child!==null){for(e=n.child,t=An(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=An(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Nm(e,n,t){switch(n.tag){case 3:Sd(n),Nt();break;case 5:Ju(n);break;case 1:Te(n.type)&&ha(n);break;case 4:Qs(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,a=n.memoizedProps.value;K(ya,r._currentValue),r._currentValue=a;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(K(X,X.current&1),n.flags|=128,null):t&n.child.childLanes?Ed(e,n,t):(K(X,X.current&1),e=hn(e,n,t),e!==null?e.sibling:null);K(X,X.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Td(e,n,t);n.flags|=128}if(a=n.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),K(X,X.current),r)break;return null;case 22:case 23:return n.lanes=0,vd(e,n,t)}return hn(e,n,t)}var Nd,us,jd,Pd;Nd=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};us=function(){};jd=function(e,n,t,r){var a=e.memoizedProps;if(a!==r){e=n.stateNode,Gn(sn.current);var i=null;switch(t){case"input":a=Ci(e,a),r=Ci(e,r),i=[];break;case"select":a=Z({},a,{value:void 0}),r=Z({},r,{value:void 0}),i=[];break;case"textarea":a=Ri(e,a),r=Ri(e,r),i=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=fa)}Mi(t,r);var s;t=null;for(d in a)if(!r.hasOwnProperty(d)&&a.hasOwnProperty(d)&&a[d]!=null)if(d==="style"){var o=a[d];for(s in o)o.hasOwnProperty(s)&&(t||(t={}),t[s]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(or.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var u=r[d];if(o=a?.[d],r.hasOwnProperty(d)&&u!==o&&(u!=null||o!=null))if(d==="style")if(o){for(s in o)!o.hasOwnProperty(s)||u&&u.hasOwnProperty(s)||(t||(t={}),t[s]="");for(s in u)u.hasOwnProperty(s)&&o[s]!==u[s]&&(t||(t={}),t[s]=u[s])}else t||(i||(i=[]),i.push(d,t)),t=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,o=o?o.__html:void 0,u!=null&&o!==u&&(i=i||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(or.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&G("scroll",e),i||o===u||(i=[])):(i=i||[]).push(d,u))}t&&(i=i||[]).push("style",t);var d=i;(n.updateQueue=d)&&(n.flags|=4)}};Pd=function(e,n,t,r){t!==r&&(n.flags|=4)};function Kt(e,n){if(!V)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function fe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function jm(e,n,t){var r=n.pendingProps;switch(Us(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fe(n),null;case 1:return Te(n.type)&&ga(),fe(n),null;case 3:return r=n.stateNode,Pt(),Q(Ee),Q(he),$s(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Wr(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,$e!==null&&(ks($e),$e=null))),us(e,n),fe(n),null;case 5:Vs(n);var a=Gn(_r.current);if(t=n.type,e!==null&&n.stateNode!=null)jd(e,n,t,r,a),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(v(166));return fe(n),null}if(e=Gn(sn.current),Wr(n)){r=n.stateNode,t=n.type;var i=n.memoizedProps;switch(r[rn]=n,r[br]=i,e=(n.mode&1)!==0,t){case"dialog":G("cancel",r),G("close",r);break;case"iframe":case"object":case"embed":G("load",r);break;case"video":case"audio":for(a=0;a<Xt.length;a++)G(Xt[a],r);break;case"source":G("error",r);break;case"img":case"image":case"link":G("error",r),G("load",r);break;case"details":G("toggle",r);break;case"input":jl(r,i),G("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},G("invalid",r);break;case"textarea":Ll(r,i),G("invalid",r)}Mi(t,i),a=null;for(var s in i)if(i.hasOwnProperty(s)){var o=i[s];s==="children"?typeof o=="string"?r.textContent!==o&&(i.suppressHydrationWarning!==!0&&Ur(r.textContent,o,e),a=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(i.suppressHydrationWarning!==!0&&Ur(r.textContent,o,e),a=["children",""+o]):or.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&G("scroll",r)}switch(t){case"input":Ir(r),Pl(r,i,!0);break;case"textarea":Ir(r),Cl(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=fa)}r=a,n.updateQueue=r,r!==null&&(n.flags|=4)}else{s=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ru(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(t,{is:r.is}):(e=s.createElement(t),t==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,t),e[rn]=n,e[br]=r,Nd(e,n,!1,!1),n.stateNode=e;e:{switch(s=Bi(t,r),t){case"dialog":G("cancel",e),G("close",e),a=r;break;case"iframe":case"object":case"embed":G("load",e),a=r;break;case"video":case"audio":for(a=0;a<Xt.length;a++)G(Xt[a],e);a=r;break;case"source":G("error",e),a=r;break;case"img":case"image":case"link":G("error",e),G("load",e),a=r;break;case"details":G("toggle",e),a=r;break;case"input":jl(e,r),a=Ci(e,r),G("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=Z({},r,{value:void 0}),G("invalid",e);break;case"textarea":Ll(e,r),a=Ri(e,r),G("invalid",e);break;default:a=r}Mi(t,a),o=a;for(i in o)if(o.hasOwnProperty(i)){var u=o[i];i==="style"?su(e,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&au(e,u)):i==="children"?typeof u=="string"?(t!=="textarea"||u!=="")&&ur(e,u):typeof u=="number"&&ur(e,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(or.hasOwnProperty(i)?u!=null&&i==="onScroll"&&G("scroll",e):u!=null&&Es(e,i,u,s))}switch(t){case"input":Ir(e),Pl(e,r,!1);break;case"textarea":Ir(e),Cl(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Rn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?yt(e,!!r.multiple,i,!1):r.defaultValue!=null&&yt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=fa)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return fe(n),null;case 6:if(e&&n.stateNode!=null)Pd(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(v(166));if(t=Gn(_r.current),Gn(sn.current),Wr(n)){if(r=n.stateNode,t=n.memoizedProps,r[rn]=n,(i=r.nodeValue!==t)&&(e=Ie,e!==null))switch(e.tag){case 3:Ur(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ur(r.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[rn]=n,n.stateNode=r}return fe(n),null;case 13:if(Q(X),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(V&&Ce!==null&&n.mode&1&&!(n.flags&128))Qu(),Nt(),n.flags|=98560,i=!1;else if(i=Wr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(v(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(v(317));i[rn]=n}else Nt(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;fe(n),i=!1}else $e!==null&&(ks($e),$e=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||X.current&1?ie===0&&(ie=3):ll())),n.updateQueue!==null&&(n.flags|=4),fe(n),null);case 4:return Pt(),us(e,n),e===null&&hr(n.stateNode.containerInfo),fe(n),null;case 10:return qs(n.type._context),fe(n),null;case 17:return Te(n.type)&&ga(),fe(n),null;case 19:if(Q(X),i=n.memoizedState,i===null)return fe(n),null;if(r=(n.flags&128)!==0,s=i.rendering,s===null)if(r)Kt(i,!1);else{if(ie!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(s=va(e),s!==null){for(n.flags|=128,Kt(i,!1),r=s.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)i=t,e=r,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return K(X,X.current&1|2),n.child}e=e.sibling}i.tail!==null&&te()>Ct&&(n.flags|=128,r=!0,Kt(i,!1),n.lanes=4194304)}else{if(!r)if(e=va(s),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Kt(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!V)return fe(n),null}else 2*te()-i.renderingStartTime>Ct&&t!==1073741824&&(n.flags|=128,r=!0,Kt(i,!1),n.lanes=4194304);i.isBackwards?(s.sibling=n.child,n.child=s):(t=i.last,t!==null?t.sibling=s:n.child=s,i.last=s)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=te(),n.sibling=null,t=X.current,K(X,r?t&1|2:t&1),n):(fe(n),null);case 22:case 23:return sl(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?Le&1073741824&&(fe(n),n.subtreeFlags&6&&(n.flags|=8192)):fe(n),null;case 24:return null;case 25:return null}throw Error(v(156,n.tag))}function Pm(e,n){switch(Us(n),n.tag){case 1:return Te(n.type)&&ga(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Pt(),Q(Ee),Q(he),$s(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Vs(n),null;case 13:if(Q(X),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(v(340));Nt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Q(X),null;case 4:return Pt(),null;case 10:return qs(n.type._context),null;case 22:case 23:return sl(),null;case 24:return null;default:return null}}var qr=!1,ge=!1,Lm=typeof WeakSet=="function"?WeakSet:Set,j=null;function kt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){ne(e,n,r)}else t.current=null}function ds(e,n,t){try{t()}catch(r){ne(e,n,r)}}var wo=!1;function Cm(e,n){if(Qi=pa,e=Ru(),Fs(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var a=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var s=0,o=-1,u=-1,d=0,k=0,h=e,c=null;n:for(;;){for(var y;h!==t||a!==0&&h.nodeType!==3||(o=s+a),h!==i||r!==0&&h.nodeType!==3||(u=s+r),h.nodeType===3&&(s+=h.nodeValue.length),(y=h.firstChild)!==null;)c=h,h=y;for(;;){if(h===e)break n;if(c===t&&++d===a&&(o=s),c===i&&++k===r&&(u=s),(y=h.nextSibling)!==null)break;h=c,c=h.parentNode}h=y}t=o===-1||u===-1?null:{start:o,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;for(Vi={focusedElem:e,selectionRange:t},pa=!1,j=n;j!==null;)if(n=j,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,j=e;else for(;j!==null;){n=j;try{var w=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var E=w.memoizedProps,H=w.memoizedState,f=n.stateNode,p=f.getSnapshotBeforeUpdate(n.elementType===n.type?E:Ge(n.type,E),H);f.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var g=n.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(_){ne(n,n.return,_)}if(e=n.sibling,e!==null){e.return=n.return,j=e;break}j=n.return}return w=wo,wo=!1,w}function ar(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&ds(n,t,i)}a=a.next}while(a!==r)}}function Ua(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function ps(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Ld(e){var n=e.alternate;n!==null&&(e.alternate=null,Ld(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[rn],delete n[br],delete n[Xi],delete n[mm],delete n[fm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Cd(e){return e.tag===5||e.tag===3||e.tag===4}function vo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Cd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function cs(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=fa));else if(r!==4&&(e=e.child,e!==null))for(cs(e,n,t),e=e.sibling;e!==null;)cs(e,n,t),e=e.sibling}function ms(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ms(e,n,t),e=e.sibling;e!==null;)ms(e,n,t),e=e.sibling}var ue=null,Qe=!1;function yn(e,n,t){for(t=t.child;t!==null;)Id(e,n,t),t=t.sibling}function Id(e,n,t){if(an&&typeof an.onCommitFiberUnmount=="function")try{an.onCommitFiberUnmount(Ia,t)}catch{}switch(t.tag){case 5:ge||kt(t,n);case 6:var r=ue,a=Qe;ue=null,yn(e,n,t),ue=r,Qe=a,ue!==null&&(Qe?(e=ue,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):ue.removeChild(t.stateNode));break;case 18:ue!==null&&(Qe?(e=ue,t=t.stateNode,e.nodeType===8?fi(e.parentNode,t):e.nodeType===1&&fi(e,t),mr(e)):fi(ue,t.stateNode));break;case 4:r=ue,a=Qe,ue=t.stateNode.containerInfo,Qe=!0,yn(e,n,t),ue=r,Qe=a;break;case 0:case 11:case 14:case 15:if(!ge&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var i=a,s=i.destroy;i=i.tag,s!==void 0&&(i&2||i&4)&&ds(t,n,s),a=a.next}while(a!==r)}yn(e,n,t);break;case 1:if(!ge&&(kt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(o){ne(t,n,o)}yn(e,n,t);break;case 21:yn(e,n,t);break;case 22:t.mode&1?(ge=(r=ge)||t.memoizedState!==null,yn(e,n,t),ge=r):yn(e,n,t);break;default:yn(e,n,t)}}function xo(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Lm),n.forEach(function(r){var a=Um.bind(null,e,r);t.has(r)||(t.add(r),r.then(a,a))})}}function ze(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var a=t[r];try{var i=e,s=n,o=s;e:for(;o!==null;){switch(o.tag){case 5:ue=o.stateNode,Qe=!1;break e;case 3:ue=o.stateNode.containerInfo,Qe=!0;break e;case 4:ue=o.stateNode.containerInfo,Qe=!0;break e}o=o.return}if(ue===null)throw Error(v(160));Id(i,s,a),ue=null,Qe=!1;var u=a.alternate;u!==null&&(u.return=null),a.return=null}catch(d){ne(a,n,d)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Ad(n,e),n=n.sibling}function Ad(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ze(n,e),en(e),r&4){try{ar(3,e,e.return),Ua(3,e)}catch(E){ne(e,e.return,E)}try{ar(5,e,e.return)}catch(E){ne(e,e.return,E)}}break;case 1:ze(n,e),en(e),r&512&&t!==null&&kt(t,t.return);break;case 5:if(ze(n,e),en(e),r&512&&t!==null&&kt(t,t.return),e.flags&32){var a=e.stateNode;try{ur(a,"")}catch(E){ne(e,e.return,E)}}if(r&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,s=t!==null?t.memoizedProps:i,o=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{o==="input"&&i.type==="radio"&&i.name!=null&&nu(a,i),Bi(o,s);var d=Bi(o,i);for(s=0;s<u.length;s+=2){var k=u[s],h=u[s+1];k==="style"?su(a,h):k==="dangerouslySetInnerHTML"?au(a,h):k==="children"?ur(a,h):Es(a,k,h,d)}switch(o){case"input":Ii(a,i);break;case"textarea":tu(a,i);break;case"select":var c=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?yt(a,!!i.multiple,y,!1):c!==!!i.multiple&&(i.defaultValue!=null?yt(a,!!i.multiple,i.defaultValue,!0):yt(a,!!i.multiple,i.multiple?[]:"",!1))}a[br]=i}catch(E){ne(e,e.return,E)}}break;case 6:if(ze(n,e),en(e),r&4){if(e.stateNode===null)throw Error(v(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(E){ne(e,e.return,E)}}break;case 3:if(ze(n,e),en(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{mr(n.containerInfo)}catch(E){ne(e,e.return,E)}break;case 4:ze(n,e),en(e);break;case 13:ze(n,e),en(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(al=te())),r&4&&xo(e);break;case 22:if(k=t!==null&&t.memoizedState!==null,e.mode&1?(ge=(d=ge)||k,ze(n,e),ge=d):ze(n,e),en(e),r&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!k&&e.mode&1)for(j=e,k=e.child;k!==null;){for(h=j=k;j!==null;){switch(c=j,y=c.child,c.tag){case 0:case 11:case 14:case 15:ar(4,c,c.return);break;case 1:kt(c,c.return);var w=c.stateNode;if(typeof w.componentWillUnmount=="function"){r=c,t=c.return;try{n=r,w.props=n.memoizedProps,w.state=n.memoizedState,w.componentWillUnmount()}catch(E){ne(r,t,E)}}break;case 5:kt(c,c.return);break;case 22:if(c.memoizedState!==null){Eo(h);continue}}y!==null?(y.return=c,j=y):Eo(h)}k=k.sibling}e:for(k=null,h=e;;){if(h.tag===5){if(k===null){k=h;try{a=h.stateNode,d?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(o=h.stateNode,u=h.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null,o.style.display=iu("display",s))}catch(E){ne(e,e.return,E)}}}else if(h.tag===6){if(k===null)try{h.stateNode.nodeValue=d?"":h.memoizedProps}catch(E){ne(e,e.return,E)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;k===h&&(k=null),h=h.return}k===h&&(k=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:ze(n,e),en(e),r&4&&xo(e);break;case 21:break;default:ze(n,e),en(e)}}function en(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Cd(t)){var r=t;break e}t=t.return}throw Error(v(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(ur(a,""),r.flags&=-33);var i=vo(e);ms(e,i,a);break;case 3:case 4:var s=r.stateNode.containerInfo,o=vo(e);cs(e,o,s);break;default:throw Error(v(161))}}catch(u){ne(e,e.return,u)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Im(e,n,t){j=e,Rd(e)}function Rd(e,n,t){for(var r=(e.mode&1)!==0;j!==null;){var a=j,i=a.child;if(a.tag===22&&r){var s=a.memoizedState!==null||qr;if(!s){var o=a.alternate,u=o!==null&&o.memoizedState!==null||ge;o=qr;var d=ge;if(qr=s,(ge=u)&&!d)for(j=a;j!==null;)s=j,u=s.child,s.tag===22&&s.memoizedState!==null?To(a):u!==null?(u.return=s,j=u):To(a);for(;i!==null;)j=i,Rd(i),i=i.sibling;j=a,qr=o,ge=d}So(e)}else a.subtreeFlags&8772&&i!==null?(i.return=a,j=i):So(e)}}function So(e){for(;j!==null;){var n=j;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:ge||Ua(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!ge)if(t===null)r.componentDidMount();else{var a=n.elementType===n.type?t.memoizedProps:Ge(n.type,t.memoizedProps);r.componentDidUpdate(a,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&lo(n,i,r);break;case 3:var s=n.updateQueue;if(s!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}lo(n,s,t)}break;case 5:var o=n.stateNode;if(t===null&&n.flags&4){t=o;var u=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&t.focus();break;case"img":u.src&&(t.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var d=n.alternate;if(d!==null){var k=d.memoizedState;if(k!==null){var h=k.dehydrated;h!==null&&mr(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}ge||n.flags&512&&ps(n)}catch(c){ne(n,n.return,c)}}if(n===e){j=null;break}if(t=n.sibling,t!==null){t.return=n.return,j=t;break}j=n.return}}function Eo(e){for(;j!==null;){var n=j;if(n===e){j=null;break}var t=n.sibling;if(t!==null){t.return=n.return,j=t;break}j=n.return}}function To(e){for(;j!==null;){var n=j;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Ua(4,n)}catch(u){ne(n,t,u)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var a=n.return;try{r.componentDidMount()}catch(u){ne(n,a,u)}}var i=n.return;try{ps(n)}catch(u){ne(n,i,u)}break;case 5:var s=n.return;try{ps(n)}catch(u){ne(n,s,u)}}}catch(u){ne(n,n.return,u)}if(n===e){j=null;break}var o=n.sibling;if(o!==null){o.return=n.return,j=o;break}j=n.return}}var Am=Math.ceil,Ea=kn.ReactCurrentDispatcher,tl=kn.ReactCurrentOwner,De=kn.ReactCurrentBatchConfig,U=0,oe=null,re=null,de=0,Le=0,bt=Bn(0),ie=0,Sr=null,Zn=0,Wa=0,rl=0,ir=null,xe=null,al=0,Ct=1/0,on=null,Ta=!1,fs=null,Cn=null,Kr=!1,En=null,Na=0,sr=0,gs=null,ra=-1,aa=0;function ye(){return U&6?te():ra!==-1?ra:ra=te()}function In(e){return e.mode&1?U&2&&de!==0?de&-de:hm.transition!==null?(aa===0&&(aa=bu()),aa):(e=W,e!==0||(e=window.event,e=e===void 0?16:Eu(e.type)),e):1}function Xe(e,n,t,r){if(50<sr)throw sr=0,gs=null,Error(v(185));Tr(e,t,r),(!(U&2)||e!==oe)&&(e===oe&&(!(U&2)&&(Wa|=t),ie===4&&xn(e,de)),Ne(e,r),t===1&&U===0&&!(n.mode&1)&&(Ct=te()+500,Ba&&Fn()))}function Ne(e,n){var t=e.callbackNode;hc(e,n);var r=da(e,e===oe?de:0);if(r===0)t!==null&&Rl(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Rl(t),n===1)e.tag===0?gm(No.bind(null,e)):qu(No.bind(null,e)),pm(function(){!(U&6)&&Fn()}),t=null;else{switch(yu(r)){case 1:t=Ls;break;case 4:t=hu;break;case 16:t=ua;break;case 536870912:t=ku;break;default:t=ua}t=Hd(t,Od.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Od(e,n){if(ra=-1,aa=0,U&6)throw Error(v(327));var t=e.callbackNode;if(St()&&e.callbackNode!==t)return null;var r=da(e,e===oe?de:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=ja(e,r);else{n=r;var a=U;U|=2;var i=Bd();(oe!==e||de!==n)&&(on=null,Ct=te()+500,Vn(e,n));do try{Mm();break}catch(o){Md(e,o)}while(!0);zs(),Ea.current=i,U=a,re!==null?n=0:(oe=null,de=0,n=ie)}if(n!==0){if(n===2&&(a=Hi(e),a!==0&&(r=a,n=hs(e,a))),n===1)throw t=Sr,Vn(e,0),xn(e,r),Ne(e,te()),t;if(n===6)xn(e,r);else{if(a=e.current.alternate,!(r&30)&&!Rm(a)&&(n=ja(e,r),n===2&&(i=Hi(e),i!==0&&(r=i,n=hs(e,i))),n===1))throw t=Sr,Vn(e,0),xn(e,r),Ne(e,te()),t;switch(e.finishedWork=a,e.finishedLanes=r,n){case 0:case 1:throw Error(v(345));case 2:zn(e,xe,on);break;case 3:if(xn(e,r),(r&130023424)===r&&(n=al+500-te(),10<n)){if(da(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){ye(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Yi(zn.bind(null,e,xe,on),n);break}zn(e,xe,on);break;case 4:if(xn(e,r),(r&4194240)===r)break;for(n=e.eventTimes,a=-1;0<r;){var s=31-Ye(r);i=1<<s,s=n[s],s>a&&(a=s),r&=~i}if(r=a,r=te()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Am(r/1960))-r,10<r){e.timeoutHandle=Yi(zn.bind(null,e,xe,on),r);break}zn(e,xe,on);break;case 5:zn(e,xe,on);break;default:throw Error(v(329))}}}return Ne(e,te()),e.callbackNode===t?Od.bind(null,e):null}function hs(e,n){var t=ir;return e.current.memoizedState.isDehydrated&&(Vn(e,n).flags|=256),e=ja(e,n),e!==2&&(n=xe,xe=t,n!==null&&ks(n)),e}function ks(e){xe===null?xe=e:xe.push.apply(xe,e)}function Rm(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var a=t[r],i=a.getSnapshot;a=a.value;try{if(!Je(i(),a))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function xn(e,n){for(n&=~rl,n&=~Wa,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Ye(n),r=1<<t;e[t]=-1,n&=~r}}function No(e){if(U&6)throw Error(v(327));St();var n=da(e,0);if(!(n&1))return Ne(e,te()),null;var t=ja(e,n);if(e.tag!==0&&t===2){var r=Hi(e);r!==0&&(n=r,t=hs(e,r))}if(t===1)throw t=Sr,Vn(e,0),xn(e,n),Ne(e,te()),t;if(t===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,zn(e,xe,on),Ne(e,te()),null}function il(e,n){var t=U;U|=1;try{return e(n)}finally{U=t,U===0&&(Ct=te()+500,Ba&&Fn())}}function et(e){En!==null&&En.tag===0&&!(U&6)&&St();var n=U;U|=1;var t=De.transition,r=W;try{if(De.transition=null,W=1,e)return e()}finally{W=r,De.transition=t,U=n,!(U&6)&&Fn()}}function sl(){Le=bt.current,Q(bt)}function Vn(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,dm(t)),re!==null)for(t=re.return;t!==null;){var r=t;switch(Us(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ga();break;case 3:Pt(),Q(Ee),Q(he),$s();break;case 5:Vs(r);break;case 4:Pt();break;case 13:Q(X);break;case 19:Q(X);break;case 10:qs(r.type._context);break;case 22:case 23:sl()}t=t.return}if(oe=e,re=e=An(e.current,null),de=Le=n,ie=0,Sr=null,rl=Wa=Zn=0,xe=ir=null,Kn!==null){for(n=0;n<Kn.length;n++)if(t=Kn[n],r=t.interleaved,r!==null){t.interleaved=null;var a=r.next,i=t.pending;if(i!==null){var s=i.next;i.next=a,r.next=s}t.pending=r}Kn=null}return e}function Md(e,n){do{var t=re;try{if(zs(),ea.current=Sa,xa){for(var r=J.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}xa=!1}if(Jn=0,le=ae=J=null,rr=!1,wr=0,tl.current=null,t===null||t.return===null){ie=1,Sr=n,re=null;break}e:{var i=e,s=t.return,o=t,u=n;if(n=de,o.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,k=o,h=k.tag;if(!(k.mode&1)&&(h===0||h===11||h===15)){var c=k.alternate;c?(k.updateQueue=c.updateQueue,k.memoizedState=c.memoizedState,k.lanes=c.lanes):(k.updateQueue=null,k.memoizedState=null)}var y=fo(s);if(y!==null){y.flags&=-257,go(y,s,o,i,n),y.mode&1&&mo(i,d,n),n=y,u=d;var w=n.updateQueue;if(w===null){var E=new Set;E.add(u),n.updateQueue=E}else w.add(u);break e}else{if(!(n&1)){mo(i,d,n),ll();break e}u=Error(v(426))}}else if(V&&o.mode&1){var H=fo(s);if(H!==null){!(H.flags&65536)&&(H.flags|=256),go(H,s,o,i,n),Ws(Lt(u,o));break e}}i=u=Lt(u,o),ie!==4&&(ie=2),ir===null?ir=[i]:ir.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var f=yd(i,u,n);so(i,f);break e;case 1:o=u;var p=i.type,g=i.stateNode;if(!(i.flags&128)&&(typeof p.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Cn===null||!Cn.has(g)))){i.flags|=65536,n&=-n,i.lanes|=n;var _=_d(i,o,n);so(i,_);break e}}i=i.return}while(i!==null)}Dd(t)}catch(T){n=T,re===t&&t!==null&&(re=t=t.return);continue}break}while(!0)}function Bd(){var e=Ea.current;return Ea.current=Sa,e===null?Sa:e}function ll(){(ie===0||ie===3||ie===2)&&(ie=4),oe===null||!(Zn&268435455)&&!(Wa&268435455)||xn(oe,de)}function ja(e,n){var t=U;U|=2;var r=Bd();(oe!==e||de!==n)&&(on=null,Vn(e,n));do try{Om();break}catch(a){Md(e,a)}while(!0);if(zs(),U=t,Ea.current=r,re!==null)throw Error(v(261));return oe=null,de=0,ie}function Om(){for(;re!==null;)Fd(re)}function Mm(){for(;re!==null&&!lc();)Fd(re)}function Fd(e){var n=Wd(e.alternate,e,Le);e.memoizedProps=e.pendingProps,n===null?Dd(e):re=n,tl.current=null}function Dd(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=Pm(t,n),t!==null){t.flags&=32767,re=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ie=6,re=null;return}}else if(t=jm(t,n,Le),t!==null){re=t;return}if(n=n.sibling,n!==null){re=n;return}re=n=e}while(n!==null);ie===0&&(ie=5)}function zn(e,n,t){var r=W,a=De.transition;try{De.transition=null,W=1,Bm(e,n,t,r)}finally{De.transition=a,W=r}return null}function Bm(e,n,t,r){do St();while(En!==null);if(U&6)throw Error(v(327));t=e.finishedWork;var a=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(kc(e,i),e===oe&&(re=oe=null,de=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Kr||(Kr=!0,Hd(ua,function(){return St(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=De.transition,De.transition=null;var s=W;W=1;var o=U;U|=4,tl.current=null,Cm(e,t),Ad(t,e),rm(Vi),pa=!!Qi,Vi=Qi=null,e.current=t,Im(t),oc(),U=o,W=s,De.transition=i}else e.current=t;if(Kr&&(Kr=!1,En=e,Na=a),i=e.pendingLanes,i===0&&(Cn=null),pc(t.stateNode),Ne(e,te()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)a=n[t],r(a.value,{componentStack:a.stack,digest:a.digest});if(Ta)throw Ta=!1,e=fs,fs=null,e;return Na&1&&e.tag!==0&&St(),i=e.pendingLanes,i&1?e===gs?sr++:(sr=0,gs=e):sr=0,Fn(),null}function St(){if(En!==null){var e=yu(Na),n=De.transition,t=W;try{if(De.transition=null,W=16>e?16:e,En===null)var r=!1;else{if(e=En,En=null,Na=0,U&6)throw Error(v(331));var a=U;for(U|=4,j=e.current;j!==null;){var i=j,s=i.child;if(j.flags&16){var o=i.deletions;if(o!==null){for(var u=0;u<o.length;u++){var d=o[u];for(j=d;j!==null;){var k=j;switch(k.tag){case 0:case 11:case 15:ar(8,k,i)}var h=k.child;if(h!==null)h.return=k,j=h;else for(;j!==null;){k=j;var c=k.sibling,y=k.return;if(Ld(k),k===d){j=null;break}if(c!==null){c.return=y,j=c;break}j=y}}}var w=i.alternate;if(w!==null){var E=w.child;if(E!==null){w.child=null;do{var H=E.sibling;E.sibling=null,E=H}while(E!==null)}}j=i}}if(i.subtreeFlags&2064&&s!==null)s.return=i,j=s;else e:for(;j!==null;){if(i=j,i.flags&2048)switch(i.tag){case 0:case 11:case 15:ar(9,i,i.return)}var f=i.sibling;if(f!==null){f.return=i.return,j=f;break e}j=i.return}}var p=e.current;for(j=p;j!==null;){s=j;var g=s.child;if(s.subtreeFlags&2064&&g!==null)g.return=s,j=g;else e:for(s=p;j!==null;){if(o=j,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ua(9,o)}}catch(T){ne(o,o.return,T)}if(o===s){j=null;break e}var _=o.sibling;if(_!==null){_.return=o.return,j=_;break e}j=o.return}}if(U=a,Fn(),an&&typeof an.onPostCommitFiberRoot=="function")try{an.onPostCommitFiberRoot(Ia,e)}catch{}r=!0}return r}finally{W=t,De.transition=n}}return!1}function jo(e,n,t){n=Lt(t,n),n=yd(e,n,1),e=Ln(e,n,1),n=ye(),e!==null&&(Tr(e,1,n),Ne(e,n))}function ne(e,n,t){if(e.tag===3)jo(e,e,t);else for(;n!==null;){if(n.tag===3){jo(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Cn===null||!Cn.has(r))){e=Lt(t,e),e=_d(n,e,1),n=Ln(n,e,1),e=ye(),n!==null&&(Tr(n,1,e),Ne(n,e));break}}n=n.return}}function Fm(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=ye(),e.pingedLanes|=e.suspendedLanes&t,oe===e&&(de&t)===t&&(ie===4||ie===3&&(de&130023424)===de&&500>te()-al?Vn(e,0):rl|=t),Ne(e,n)}function Ud(e,n){n===0&&(e.mode&1?(n=Or,Or<<=1,!(Or&130023424)&&(Or=4194304)):n=1);var t=ye();e=gn(e,n),e!==null&&(Tr(e,n,t),Ne(e,t))}function Dm(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Ud(e,t)}function Um(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(t=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(v(314))}r!==null&&r.delete(n),Ud(e,t)}var Wd;Wd=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Ee.current)Se=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return Se=!1,Nm(e,n,t);Se=!!(e.flags&131072)}else Se=!1,V&&n.flags&1048576&&Ku(n,ba,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;ta(e,n),e=n.pendingProps;var a=Tt(n,he.current);xt(n,t),a=Xs(null,n,r,e,a,t);var i=Js();return n.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Te(r)?(i=!0,ha(n)):i=!1,n.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Gs(n),a.updater=Da,n.stateNode=a,a._reactInternals=n,rs(n,r,e,t),n=ss(null,n,r,!0,i,t)):(n.tag=0,V&&i&&Ds(n),be(null,n,a,t),n=n.child),n;case 16:r=n.elementType;e:{switch(ta(e,n),e=n.pendingProps,a=r._init,r=a(r._payload),n.type=r,a=n.tag=Hm(r),e=Ge(r,e),a){case 0:n=is(null,n,r,e,t);break e;case 1:n=bo(null,n,r,e,t);break e;case 11:n=ho(null,n,r,e,t);break e;case 14:n=ko(null,n,r,Ge(r.type,e),t);break e}throw Error(v(306,r,""))}return n;case 0:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Ge(r,a),is(e,n,r,a,t);case 1:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Ge(r,a),bo(e,n,r,a,t);case 3:e:{if(Sd(n),e===null)throw Error(v(387));r=n.pendingProps,i=n.memoizedState,a=i.element,Xu(e,n),wa(n,r,null,t);var s=n.memoizedState;if(r=s.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){a=Lt(Error(v(423)),n),n=yo(e,n,r,t,a);break e}else if(r!==a){a=Lt(Error(v(424)),n),n=yo(e,n,r,t,a);break e}else for(Ce=Pn(n.stateNode.containerInfo.firstChild),Ie=n,V=!0,$e=null,t=$u(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Nt(),r===a){n=hn(e,n,t);break e}be(e,n,r,t)}n=n.child}return n;case 5:return Ju(n),e===null&&es(n),r=n.type,a=n.pendingProps,i=e!==null?e.memoizedProps:null,s=a.children,$i(r,a)?s=null:i!==null&&$i(r,i)&&(n.flags|=32),xd(e,n),be(e,n,s,t),n.child;case 6:return e===null&&es(n),null;case 13:return Ed(e,n,t);case 4:return Qs(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=jt(n,null,r,t):be(e,n,r,t),n.child;case 11:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Ge(r,a),ho(e,n,r,a,t);case 7:return be(e,n,n.pendingProps,t),n.child;case 8:return be(e,n,n.pendingProps.children,t),n.child;case 12:return be(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,a=n.pendingProps,i=n.memoizedProps,s=a.value,K(ya,r._currentValue),r._currentValue=s,i!==null)if(Je(i.value,s)){if(i.children===a.children&&!Ee.current){n=hn(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var o=i.dependencies;if(o!==null){s=i.child;for(var u=o.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=cn(-1,t&-t),u.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var k=d.pending;k===null?u.next=u:(u.next=k.next,k.next=u),d.pending=u}}i.lanes|=t,u=i.alternate,u!==null&&(u.lanes|=t),ns(i.return,t,n),o.lanes|=t;break}u=u.next}}else if(i.tag===10)s=i.type===n.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(v(341));s.lanes|=t,o=s.alternate,o!==null&&(o.lanes|=t),ns(s,t,n),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===n){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}be(e,n,a.children,t),n=n.child}return n;case 9:return a=n.type,r=n.pendingProps.children,xt(n,t),a=Ue(a),r=r(a),n.flags|=1,be(e,n,r,t),n.child;case 14:return r=n.type,a=Ge(r,n.pendingProps),a=Ge(r.type,a),ko(e,n,r,a,t);case 15:return wd(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Ge(r,a),ta(e,n),n.tag=1,Te(r)?(e=!0,ha(n)):e=!1,xt(n,t),bd(n,r,a),rs(n,r,a,t),ss(null,n,r,!0,e,t);case 19:return Td(e,n,t);case 22:return vd(e,n,t)}throw Error(v(156,n.tag))};function Hd(e,n){return gu(e,n)}function Wm(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fe(e,n,t,r){return new Wm(e,n,t,r)}function ol(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hm(e){if(typeof e=="function")return ol(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ns)return 11;if(e===js)return 14}return 2}function An(e,n){var t=e.alternate;return t===null?(t=Fe(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function ia(e,n,t,r,a,i){var s=2;if(r=e,typeof e=="function")ol(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case ot:return $n(t.children,a,i,n);case Ts:s=8,a|=8;break;case Ni:return e=Fe(12,t,n,a|2),e.elementType=Ni,e.lanes=i,e;case ji:return e=Fe(13,t,n,a),e.elementType=ji,e.lanes=i,e;case Pi:return e=Fe(19,t,n,a),e.elementType=Pi,e.lanes=i,e;case Jo:return Ha(t,a,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Yo:s=10;break e;case Xo:s=9;break e;case Ns:s=11;break e;case js:s=14;break e;case _n:s=16,r=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return n=Fe(s,t,n,a),n.elementType=e,n.type=r,n.lanes=i,n}function $n(e,n,t,r){return e=Fe(7,e,r,n),e.lanes=t,e}function Ha(e,n,t,r){return e=Fe(22,e,r,n),e.elementType=Jo,e.lanes=t,e.stateNode={isHidden:!1},e}function vi(e,n,t){return e=Fe(6,e,null,n),e.lanes=t,e}function xi(e,n,t){return n=Fe(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function zm(e,n,t,r,a){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ri(0),this.expirationTimes=ri(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ri(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function ul(e,n,t,r,a,i,s,o,u){return e=new zm(e,n,t,o,u),n===1?(n=1,i===!0&&(n|=8)):n=0,i=Fe(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gs(i),e}function qm(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:lt,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function zd(e){if(!e)return On;e=e._reactInternals;e:{if(tt(e)!==e||e.tag!==1)throw Error(v(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Te(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(v(171))}if(e.tag===1){var t=e.type;if(Te(t))return zu(e,t,n)}return n}function qd(e,n,t,r,a,i,s,o,u){return e=ul(t,r,!0,e,a,i,s,o,u),e.context=zd(null),t=e.current,r=ye(),a=In(t),i=cn(r,a),i.callback=n??null,Ln(t,i,a),e.current.lanes=a,Tr(e,a,r),Ne(e,r),e}function za(e,n,t,r){var a=n.current,i=ye(),s=In(a);return t=zd(t),n.context===null?n.context=t:n.pendingContext=t,n=cn(i,s),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Ln(a,n,s),e!==null&&(Xe(e,a,s,i),Zr(e,a,s)),s}function Pa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Po(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function dl(e,n){Po(e,n),(e=e.alternate)&&Po(e,n)}function Km(){return null}var Kd=typeof reportError=="function"?reportError:function(e){console.error(e)};function pl(e){this._internalRoot=e}qa.prototype.render=pl.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(v(409));za(e,n,null,null)};qa.prototype.unmount=pl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;et(function(){za(null,e,null,null)}),n[fn]=null}};function qa(e){this._internalRoot=e}qa.prototype.unstable_scheduleHydration=function(e){if(e){var n=vu();e={blockedOn:null,target:e,priority:n};for(var t=0;t<vn.length&&n!==0&&n<vn[t].priority;t++);vn.splice(t,0,e),t===0&&Su(e)}};function cl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ka(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Lo(){}function Gm(e,n,t,r,a){if(a){if(typeof r=="function"){var i=r;r=function(){var d=Pa(s);i.call(d)}}var s=qd(n,r,e,0,null,!1,!1,"",Lo);return e._reactRootContainer=s,e[fn]=s.current,hr(e.nodeType===8?e.parentNode:e),et(),s}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var o=r;r=function(){var d=Pa(u);o.call(d)}}var u=ul(e,0,!1,null,null,!1,!1,"",Lo);return e._reactRootContainer=u,e[fn]=u.current,hr(e.nodeType===8?e.parentNode:e),et(function(){za(n,u,t,r)}),u}function Ga(e,n,t,r,a){var i=t._reactRootContainer;if(i){var s=i;if(typeof a=="function"){var o=a;a=function(){var u=Pa(s);o.call(u)}}za(n,s,e,a)}else s=Gm(t,n,e,a,r);return Pa(s)}_u=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Yt(n.pendingLanes);t!==0&&(Cs(n,t|1),Ne(n,te()),!(U&6)&&(Ct=te()+500,Fn()))}break;case 13:et(function(){var r=gn(e,1);if(r!==null){var a=ye();Xe(r,e,1,a)}}),dl(e,1)}};Is=function(e){if(e.tag===13){var n=gn(e,134217728);if(n!==null){var t=ye();Xe(n,e,134217728,t)}dl(e,134217728)}};wu=function(e){if(e.tag===13){var n=In(e),t=gn(e,n);if(t!==null){var r=ye();Xe(t,e,n,r)}dl(e,n)}};vu=function(){return W};xu=function(e,n){var t=W;try{return W=e,n()}finally{W=t}};Di=function(e,n,t){switch(n){case"input":if(Ii(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var a=Ma(r);if(!a)throw Error(v(90));eu(r),Ii(r,a)}}}break;case"textarea":tu(e,t);break;case"select":n=t.value,n!=null&&yt(e,!!t.multiple,n,!1)}};uu=il;du=et;var Qm={usingClientEntryPoint:!1,Events:[jr,ct,Ma,lu,ou,il]},Gt={findFiberByHostInstance:qn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Vm={bundleType:Gt.bundleType,version:Gt.version,rendererPackageName:Gt.rendererPackageName,rendererConfig:Gt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:kn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=mu(e),e===null?null:e.stateNode},findFiberByHostInstance:Gt.findFiberByHostInstance||Km,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gr.isDisabled&&Gr.supportsFiber)try{Ia=Gr.inject(Vm),an=Gr}catch{}}Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Qm;Re.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!cl(n))throw Error(v(200));return qm(e,n,null,t)};Re.createRoot=function(e,n){if(!cl(e))throw Error(v(299));var t=!1,r="",a=Kd;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),n=ul(e,1,!1,null,null,t,!1,r,a),e[fn]=n.current,hr(e.nodeType===8?e.parentNode:e),new pl(n)};Re.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=mu(n),e=e===null?null:e.stateNode,e};Re.flushSync=function(e){return et(e)};Re.hydrate=function(e,n,t){if(!Ka(n))throw Error(v(200));return Ga(null,e,n,!0,t)};Re.hydrateRoot=function(e,n,t){if(!cl(e))throw Error(v(405));var r=t!=null&&t.hydratedSources||null,a=!1,i="",s=Kd;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),n=qd(n,null,e,1,t??null,a,!1,i,s),e[fn]=n.current,hr(e),r)for(e=0;e<r.length;e++)t=r[e],a=t._getVersion,a=a(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,a]:n.mutableSourceEagerHydrationData.push(t,a);return new qa(n)};Re.render=function(e,n,t){if(!Ka(n))throw Error(v(200));return Ga(null,e,n,!1,t)};Re.unmountComponentAtNode=function(e){if(!Ka(e))throw Error(v(40));return e._reactRootContainer?(et(function(){Ga(null,null,e,!1,function(){e._reactRootContainer=null,e[fn]=null})}),!0):!1};Re.unstable_batchedUpdates=il;Re.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!Ka(t))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return Ga(e,n,t,!1,r)};Re.version="18.3.1-next-f1338f8080-20240426";function Gd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gd)}catch(e){console.error(e)}}Gd(),Go.exports=Re;var $m=Go.exports,Qd,Co=$m;Qd=Co.createRoot,Co.hydrateRoot;const Si=8e3,La="whw.sv.n",lr="whw.sv.";function Ym(){try{const e=parseInt(localStorage.getItem(La)||"0",10)||0;if(e>0){let n="";for(let t=0;t<e;t++)n+=localStorage.getItem(lr+t)||"";return n}return(localStorage.getItem("whw.sv0.v1")||"")+(localStorage.getItem("whw.sv1.v1")||"")}catch{return""}}function Xm(e){try{const n=Math.max(1,Math.ceil(e.length/Si));let t=0;for(;t<n;t++)localStorage.setItem(lr+t,e.slice(t*Si,(t+1)*Si));for(;t<n+64&&localStorage.getItem(lr+t)!=null;t++)localStorage.removeItem(lr+t);return localStorage.setItem(La,String(n)),!0}catch{return!1}}function Jm(){try{const e=parseInt(localStorage.getItem(La)||"0",10)||0;for(let n=0;n<e+64;n++)localStorage.removeItem(lr+n);localStorage.removeItem(La),localStorage.removeItem("whw.sv0.v1"),localStorage.removeItem("whw.sv1.v1")}catch{}}const Ke={BADGES:["First Catch","Dex 10","Dex 25","Dex 52","Element Master","Shiny Hunter","Legendary Tamer","Home Sweet Home","Breeder","Max Tamer","Max Wisp"],BADGE_DISPLAY:{"First Catch":["🔮","Berhasil menangkap Wisp liar untuk pertama kalinya."],"Dex 10":["📖","Mencatat 10 spesies Wisp berbeda di Dex."],"Dex 25":["📖","Mencatat 25 spesies Wisp berbeda di Dex."],"Dex 52":["📖","Mencatat 52 spesies Wisp berbeda di Dex."],"Element Master":["✨","Melengkapi semua spesies Wisp dari salah satu elemen."],"Shiny Hunter":["✨","Memiliki satu Wisp shiny."],"Legendary Tamer":["🟡","Mencatat satu spesies Wisp Legendary di Dex."],"Home Sweet Home":["🏠","Menaikkan Rumah ke Lv5."],"Max Tamer":["👤","Mencapai Tamer Lv30."],"Max Wisp":["🐾","Memiliki Wisp Lv50."],Breeder:["🥚","Berhasil menetaskan Link Egg."]},BASE_STATS:{common:[30,6],rare:[40,8],epic:[55,11],legendary:[75,15]},BAZAAR_EXCLUSIVE:{feast:100,riftcompass:800,oldmap:400,lantern:300,woodbundle:90,stonebundle:120,herbbundle:85,essencepack:270},BAZAAR_LIMIT:{common:10,uncommon:6,rare:3,epic:2,legendary:1},BAZAAR_SPECIAL_PRICE:{clayorb:45,silverorb:150,goldorb:525,emberorb:225,tideorb:225,bloomorb:225,duskorb:225,dawnorb:225},BREED_INHERIT:[.15,.3],BREED_TIME:{common:1800,rare:7200,epic:21600,legendary:43200},BUNDLES:{woodbundle:["Wood Bundle",90,"kayu",5],stonebundle:["Stone Bundle",120,"batu",5],herbbundle:["Herb Bundle",85,"herbal",5],essencepack:["Essence Pack",270,"essence",3]},CARE:{wicker:["Wicker",150],plush:["Plush",100],mooncomb:["Moon Comb",400]},CATCH_BASE:{common:.55,rare:.35,epic:.18,legendary:.08},ELEM_EMOJI:{ember:"🔥",tide:"💧",bloom:"🌿",dusk:"🌙",dawn:"☀️"},EQUIPMENT:{woolcollar:["Wool Collar","collar","bloom"],thorncollar:["Thorn Collar","collar","ember"],mooncollar:["Moon Collar","collar","dusk"],frostcollar:["Frost Collar","collar","tide"],heartcollar:["Heart Collar","collar","dawn"],reedanklet:["Reed Anklet","anklet","bloom"],dewanklet:["Dew Anklet","anklet","tide"],springanklet:["Spring Anklet","anklet","dawn"],dashanklet:["Dash Anklet","anklet","ember"],anchoranklet:["Anchor Anklet","anklet","dusk"],sigil:["Glyph","sigil",null],dewdroptrinket:["Dewdrop Trinket","trinket","tide"],petaltrinket:["Petal Trinket","trinket","bloom"],ribbontrinket:["Ribbon Trinket","trinket","ember"],suntrinket:["Sun Trinket","trinket","dawn"],dreamtrinket:["Dream Trinket","trinket","dusk"],pebblefang:["Pebble Fang","fang","bloom"],sparkfang:["Spark Fang","fang","dawn"],venomfang:["Venom Fang","fang","dusk"],emberfang:["Ember Fang","fang","ember"],glassfang:["Glass Fang","fang","tide"]},EQUIP_ALL:{woolcollar:["Wool Collar","collar","bloom"],thorncollar:["Thorn Collar","collar","ember"],mooncollar:["Moon Collar","collar","dusk"],frostcollar:["Frost Collar","collar","tide"],heartcollar:["Heart Collar","collar","dawn"],reedanklet:["Reed Anklet","anklet","bloom"],dewanklet:["Dew Anklet","anklet","tide"],springanklet:["Spring Anklet","anklet","dawn"],dashanklet:["Dash Anklet","anklet","ember"],anchoranklet:["Anchor Anklet","anklet","dusk"],sigil:["Glyph","sigil",null],dewdroptrinket:["Dewdrop Trinket","trinket","tide"],petaltrinket:["Petal Trinket","trinket","bloom"],ribbontrinket:["Ribbon Trinket","trinket","ember"],suntrinket:["Sun Trinket","trinket","dawn"],dreamtrinket:["Dream Trinket","trinket","dusk"],pebblefang:["Pebble Fang","fang","bloom"],sparkfang:["Spark Fang","fang","dawn"],venomfang:["Venom Fang","fang","dusk"],emberfang:["Ember Fang","fang","ember"],glassfang:["Glass Fang","fang","tide"],inferno:["Inferno","sigil","ember"],maelstrom:["Maelstrom","sigil","tide"],kyorileaf:["Kyori Leaf","sigil","bloom"],umbra:["Umbra","sigil","dusk"],solarcrown:["Solar Crown","sigil","dawn"],heartstringanklet:["Heartstring Anklet","anklet","dawn"],promisecollar:["Promise Collar","collar","bloom"],moonlighttrinket:["Moonlight Trinket","trinket","dusk"]},EQUIP_MULT:{common:1,uncommon:2,rare:3,epic:5,legendary:8,excl:1},EQUIP_PRICE:{common:300,uncommon:600,rare:1200},EQUIP_SLOTS:["collar","anklet","sigil","trinket","fang"],EXCLUSIVE:{heartstringanklet:["Heartstring Anklet","anklet","dawn","💞","Benang kecil yang mengikat dua hati. Ke mana pun melangkah, selalu pulang padamu."],promisecollar:["Promise Collar","collar","bloom","💍","Janji yang dipakai di leher Wisp. Hangat, sederhana, tidak pernah lepas."],moonlighttrinket:["Moonlight Trinket","trinket","dusk","🌙","Cahaya bulan yang dititipkan untuk orang tersayang. Terang saat malam paling gelap."]},EXPLORE_BTN:{meadow:"🌾 meadow",ember:"🔥 ember",forest:"🌲 forest",shore:"🌊 shore",cave:"🕳️ cave",ridge:"⛰️ ridge",ruins:"🏛️ ruins"},EXPLORE_DELAY:[3,5],EXPLORE_WAIT:{meadow:["<i>🌾 Kamu berjalan, menikmati padang rumput yang luas dan angin yang sejuk, tunggu sebentar...</i>","<i>👣 Kamu menyusuri setapak di antara ilalang tinggi, tunggu sebentar...</i>","<i>🌼 Kamu melangkah pelan melewati bunga liar yang bermekaran, tunggu sebentar...</i>","<i>🐾 Kamu mengikuti jejak kecil di tanah basah sambil mengawasi semak, tunggu sebentar...</i>","<i>✨ Kamu berjalan ke arah lampu-lampu kecil yang melayang di atas rumput, tunggu sebentar...</i>"],ember:["<i>🔥 Kamu menuruni lereng kawah yang hangat, tunggu sebentar...</i>","<i>♨️ Kamu melangkah di antara batu retak yang mengepulkan asap, tunggu sebentar...</i>","<i>🌋 Kamu menyusuri tepi aliran lava kecil dengan hati-hati, tunggu sebentar...</i>","<i>💨 Kamu menerobos hembusan angin panas kawah, tunggu sebentar...</i>","<i>🟠 Kamu mengintip celah bebatuan yang bercahaya oranye, tunggu sebentar...</i>"],forest:["<i>🌲 Kamu menyusuri hutan di bawah kanopi yang rapat, tunggu sebentar...</i>","<i>🌿 Kamu melangkah di atas hamparan lumut yang empuk, tunggu sebentar...</i>","<i>🍃 Kamu mengikuti bisikan angin di antara pohon-pohon tua, tunggu sebentar...</i>","<i>🌳 Kamu menyibak semak yang menutupi setapak, tunggu sebentar...</i>","<i>🌫️ Kamu berjalan menembus kabut rendah di antara akar, tunggu sebentar...</i>"],shore:["<i>🌊 Kamu berjalan di pasir basah ditemani deburan ombak, tunggu sebentar...</i>","<i>🏖️ Kamu menyusuri garis pantai yang berkilau, tunggu sebentar...</i>","<i>🐚 Kamu melompati kolam pasang di antara karang, tunggu sebentar...</i>","<i>💨 Kamu melawan angin laut yang asin di tepi tebing, tunggu sebentar...</i>","<i>🌀 Kamu mengikuti riak kecil yang bergerak melawan arus, tunggu sebentar...</i>"],cave:["<i>🕳️ Kamu melangkah ke dalam gua yang gelap dan bergema, tunggu sebentar...</i>","<i>💧 Kamu menyusuri lorong batu ditemani denting tetes air, tunggu sebentar...</i>","<i>🪨 Kamu merambat di antara stalaktit yang menggantung, tunggu sebentar...</i>","<i>🔦 Kamu mengikuti gema langkahmu ke lorong yang lebih dalam, tunggu sebentar...</i>","<i>🦇 Kamu menyipitkan mata melihat kilau batu di kegelapan, tunggu sebentar...</i>"],ridge:["<i>🌄 Kamu mendaki punggung bukit di bawah langit keemasan, tunggu sebentar...</i>","<i>💨 Kamu melawan angin dingin di jalur menanjak, tunggu sebentar...</i>","<i>⛰️ Kamu berjalan di tepi jurang dengan kabut lembah di bawah, tunggu sebentar...</i>","<i>🪨 Kamu menaiki batu-batu besar yang berserak di tebing, tunggu sebentar...</i>","<i>🕊️ Kamu mengikuti bayangan bersayap yang melintas di antara awan, tunggu sebentar...</i>"],ruins:["<i>🏛️ Kamu melangkah masuk di antara pilar-pilar retak, tunggu sebentar...</i>","<i>🕸️ Kamu menyusuri aula berdebu yang lama terkunci, tunggu sebentar...</i>","<i>🪜 Kamu menuruni tangga berlumut ke ruang bawah, tunggu sebentar...</i>","<i>🔮 Kamu mengamati ukiran tua yang bersinar samar, tunggu sebentar...</i>","<i>🗿 Kamu berjalan pelan mengikuti gema di lorong batu, tunggu sebentar...</i>"]},FURNITURE:{bed:["Bed",200],bowl:["Bowl",130],rug:["Rug",160],toybox:["Toybox",230]},GOLD_EXPLORE:[20,80],HOUSE_UP:{2:[1200,900,{kayu:5,batu:3}],3:[3200,3600,{kayu:10,batu:6}],4:[6500,10800,{kayu:15,batu:10}],5:[13e3,21600,{kayu:20,batu:15,essence:5}]},KHAS:{sunpetal:["Sunpetal","🌼","uncommon",60],luckleaf:["Luckleaf","🍀","rare",180],cindershard:["Cinder Shard","🔶","uncommon",70],magmacore:["Magma Core","🌋","rare",220],glowcap:["Glowcap","🍄","uncommon",65],eldersap:["Elder Sap","🌳","rare",200],pearlshell:["Pearlshell","🐚","uncommon",70],tideglass:["Tideglass","🌊","rare",210],echocrystal:["Echo Crystal","💎","uncommon",80],duskstone:["Duskstone","🌑","rare",240],skyfeather:["Skyfeather","🪶","uncommon",90],dawnprism:["Dawnprism","🌅","rare",260],relicshard:["Relic Shard","🗿","rare",250],ancienttablet:["Ancient Tablet","🏺","epic",600]},KHAS_LOC:{meadow:[["sunpetal",.25,1,2],["luckleaf",.1,1,1]],ember:[["cindershard",.25,1,2],["magmacore",.1,1,1]],forest:[["glowcap",.25,1,2],["eldersap",.1,1,1]],shore:[["pearlshell",.25,1,2],["tideglass",.1,1,1]],cave:[["echocrystal",.25,1,2],["duskstone",.1,1,1]],ridge:[["skyfeather",.25,1,2],["dawnprism",.1,1,1]],ruins:[["relicshard",.2,1,2],["ancienttablet",.06,1,1]]},LEGACY_TONIC_LABELS:{cleardew:["Clear Dew","💧"]},LEG_NAMES:{woolcollar:"Everbloom",thorncollar:"Briar",mooncollar:"Eclipse",frostcollar:"Glacier",heartcollar:"Daybreak",reedanklet:"Glade",dewanklet:"Downpour",springanklet:"Zephyr",dashanklet:"Wildfire",anchoranklet:"Gloaming",dewdroptrinket:"Abyss",petaltrinket:"Blossom",ribbontrinket:"Cinder",suntrinket:"Aurora",dreamtrinket:"Reverie",pebblefang:"Colossus",sparkfang:"Tempest",venomfang:"Nightshade",emberfang:"Magma",glassfang:"Shard",inferno:"Inferno",maelstrom:"Maelstrom",kyorileaf:"Kyori Leaf",umbra:"Umbra",solarcrown:"Solar Crown"},LEG_SIGIL:{inferno:["Inferno","sigil","ember","emberorb"],maelstrom:["Maelstrom","sigil","tide","tideorb"],kyorileaf:["Kyori Leaf","sigil","bloom","bloomorb"],umbra:["Umbra","sigil","dusk","duskorb"],solarcrown:["Solar Crown","sigil","dawn","dawnorb"]},LEG_SIGIL_OF_ORB:{emberorb:"inferno",tideorb:"maelstrom",bloomorb:"kyorileaf",duskorb:"umbra",dawnorb:"solarcrown"},LEG_WILD:{42:["forest",10,"night",.15],43:["cave",15,"any",.03],8:["ember",10,"day",.05],21:["shore",10,"night",.04],51:["ridge",10,"day",.08],52:["ridge",10,"night",.04]},LOCATIONS:{meadow:["Meadow Path",1],ember:["Ember Crater",5],forest:["Whisper Forest",5],shore:["Tide Shore",5],cave:["Echo Cave",8],ridge:["Dawn Ridge",12],ruins:["Forgotten Ruins",15]},LOCATION_ICONS:{meadow:"🌾",ember:"🌋",forest:"🌲",shore:"🌊",cave:"🦇",ridge:"⛰️",ruins:"🏛️"},LOC_ORB:{ember:["emberorb"],forest:["bloomorb"],shore:["tideorb"],cave:["duskorb","emberorb"],ridge:["dawnorb"],ruins:["emberorb","tideorb","bloomorb","duskorb","dawnorb"]},MATERIALS:{kayu:["Kayu",30,15],herbal:["Herbal",25,15],bahanmentah:["Wildhide",25,12],batu:["Batu",12,20],essence:["Essence",8,30]},MAT_QTY:[1,5],MAT_QTY_RUINS:[2,7],NEST_BUILD:{1:[1500,1800,{kayu:35,batu:18}],2:[3e3,7200,{kayu:50,batu:25,essence:6}],3:[6e3,14400,{kayu:65,batu:45,essence:12,starflare:2}]},NEST_HP_BONUS:{1:.1,2:.15,3:.2},NEST_HP_CHANCE:{1:.05,2:.1,3:.2},NEST_SECOND_ELEM:{1:.1,2:.15,3:.2},NEST_SPEED:{1:0,2:.15,3:.3},OLD_SIGIL_LEG:{embersigil:"inferno",tidesigil:"maelstrom",bloomsigil:"kyorileaf",dusksigil:"umbra",dawnsigil:"solarcrown"},ORBS:{clayorb:["Clay Orb",60,1,null],silverorb:["Silver Orb",200,1.5,null],goldorb:["Gold Orb",700,2.5,null],emberorb:["Ember Orb",300,2,"ember"],tideorb:["Tide Orb",300,2,"tide"],bloomorb:["Bloom Orb",300,2,"bloom"],duskorb:["Dusk Orb",300,2,"dusk"],dawnorb:["Dawn Orb",300,2,"dawn"]},PLAYER_FOOD:{zest:["Zest",100,20,"🍚"],riceroll:["Rice Roll",30,3,"🍙"],gingertea:["Ginger Tea",45,5,"🍵"]},PLAY_CD:{1:300,2:240,3:180,4:120,5:60},PURE_NAMES:{purewood:"Pure Wood",pureherb:"Pure Herb",pureraw:"Pure Hide",purestone:"Pure Stone",pureessence:"Pure Essence"},PURE_OF:{kayu:"purewood",herbal:"pureherb",bahanmentah:"pureraw",batu:"purestone",essence:"pureessence"},QUEST_TYPES:["explore","win","catch","feed","gather"],RARITY_LABEL:{common:"⚪ Common",uncommon:"🟢 Uncommon",rare:"🔵 Rare",epic:"🟣 Epic",legendary:"🟡 Legendary",excl:"💞 Eksklusif"},RARITY_UP:{common:"rare",rare:"epic",epic:"legendary"},REST_RATE:{1:2,2:2.5,3:3.3333333333333335,4:5,5:10},RUNES:{might:["Might","+10% ATK"],swift:["Swift","serang duluan"],lucky:["Lucky","kritis +10%"],heal:["Heal","pulih 3% HP tiap ronde"],ember:["Ember Rune","+20% ATK"],tide:["Tide Rune","+20% HP"],bloom:["Bloom Rune","pulih 4% HP tiap ronde"],dusk:["Dusk Rune","kritis +15%"],dawn:["Dawn Rune","damage diterima -15%"]},RUNE_EMOJI:{might:"💪",swift:"💨",lucky:"🍀",heal:"💚",ember:"🔥",tide:"💧",bloom:"🌿",dusk:"🌙",dawn:"☀️"},SELL_BASE:{common:100,rare:300,epic:800,legendary:2e3},SHOPS:{hearth:["Hearth","makanan Wisp","🍲",[0,24]],tavern:["Tavern","makanan Tamer","🍚",[0,24]],brew:["Brew","Tonic Wisp","⚗️",[6,22]],forge:["Forge","Orb, perabot, Pack, Workbench","🔨",[8,20]],armory:["Armory","equipment","🛡️",[9,18]],bazaar:["Bazaar","hanya saat Wanderer datang","🎪",null]},SLOT_EMOJI:{collar:"🧣",anklet:"👣",sigil:"🔮",trinket:"🎀",fang:"🦷"},SPECIAL:{lantern:["Lantern",300],oldmap:["Old Map",400],riftcompass:["Rift Compass",800]},SPECIES:{1:["Flintquill","🦔","ember","common"],2:["Kindlet","🐿️","ember","common"],3:["Coalbeet","🪲","ember","common"],4:["Ashpup","🐺","ember","rare"],5:["Cinderwyrm","🐉","ember","epic"],6:["Flarepelt","🐯","ember","epic"],7:["Magmaw","🦖","ember","epic"],8:["Solmane","🦁","ember","legendary"],9:["Pondling","🐸","tide","common"],10:["Dewshell","🐌","tide","common"],11:["Quackle","🦆","tide","common"],12:["Rosewing","🦩","tide","common"],13:["Jetfin","🐬","tide","common"],14:["Pinchet","🦐","tide","common"],15:["Shellward","🐢","tide","rare"],16:["Razorfin","🦈","tide","rare"],17:["Inkwell","🐙","tide","rare"],18:["Claspell","🦀","tide","rare"],19:["Marshjaw","🐊","tide","rare"],20:["Steamkit","♨️","tide","epic"],21:["Abyssong","🐋","tide","legendary"],22:["Fledge","🐥","bloom","common"],23:["Whiskit","🐱","bloom","common"],24:["Vinekin","🐵","bloom","common"],25:["Nibblet","🐭","bloom","common"],26:["Hoplet","🐰","bloom","common"],27:["Crumbit","🐜","bloom","common"],28:["Fluttle","🦋","bloom","common"],29:["Buzzle","🐝","bloom","common"],30:["Inchling","🐛","bloom","common"],31:["Hornbit","🐐","bloom","common"],32:["Cloverhoof","🐄","bloom","common"],33:["Fernox","🦊","bloom","rare"],34:["Brindle","🦡","bloom","rare"],35:["Bramble","🐻","bloom","rare"],36:["Shoot","🐼","bloom","rare"],37:["Gumleaf","🐨","bloom","rare"],38:["Coilthorn","🪱","bloom","rare"],39:["Mossback","🦎","bloom","rare"],40:["Mossgard","🗿","bloom","epic"],41:["Mammoss","🐘","bloom","epic"],42:["Antlerith","🦌","bloom","legendary"],43:["Jormuvine","🐍","bloom","legendary"],44:["Maskit","🦝","dusk","rare"],45:["Gloomhoot","🦉","dusk","rare"],46:["Wraithel","👻","dusk","epic"],47:["Umbrasting","🦂","dusk","epic"],48:["Penumbris","🌗","dusk","legendary"],49:["Voltwing","🦅","dawn","epic"],50:["Prismcrest","🦚","dawn","epic"],51:["Aurorn","🦄","dawn","legendary"],52:["Skyhalo","🐲","dawn","legendary"]},STARTERS:{9:"pondling",22:"fledge",2:"kindlet"},TONICS:{tonic:["Tonic",65,10,"🌿","ATK +10%"],grandtonic:["Guard Tonic",80,10,"🛡️","Damage Reduction +10%"],focustonic:["Focus Tonic",85,10,"🎯","Crit Chance +10 poin persentase"]},WISP_FOOD:{bite:["Bite",25,"🍖"],honeystew:["Honey Stew",40,"🍯"],emberloaf:["Ember Loaf",60,"🍞"],favoritedish:["Moonberry Pie",70,"🥧"],feast:["Feast",100,"🍽️"]},WISP_FOOD_EFFECT:{bite:[20,3],honeystew:[35,4],emberloaf:[50,5],favoritedish:[65,7],feast:[100,10]},WORKBENCH_MATS:{kayu:20,batu:10},LOCATION_TABLE:{meadow:[["common",90,[9,11,10,22,23,25]],["rare",10,[33,34]]],ember:[["common",55,[1,2,3]],["rare",35,[4]],["epic",10,[5,6,7]]],forest:[["common",55,[22,23,24,25,26,27,28,29,30,31,32]],["rare",35,[33,34,35,36,37,38,39]],["epic",10,[40,41]]],shore:[["common",60,[9,10,11,12,13,14]],["rare",40,[15,16,17,18,19]]],cave:[["rare",60,[44,45,4]],["epic",40,[46,47,5,6,7]]],ridge:[["epic",100,[49,50]]],ruins:[["rare",60,[4,15,16,17,18,19,33,34,35,36,37,38,39,44,45]],["epic",40,[5,6,7,40,41,46,47,49,50]]]},SHOP_STOCK:{hearth:[["bite",25,"Pulihkan 20% HP maks"],["honeystew",40,"Pulihkan 35% HP maks"],["emberloaf",60,"Pulihkan 50% HP maks"],["favoritedish",70,"Pulihkan 65% HP maks"]],tavern:[["zest",100,"+20 stamina"],["riceroll",30,"+3 stamina"],["gingertea",45,"+5 stamina"]],brew:[["tonic",65,"ATK +10%"],["grandtonic",80,"Damage Reduction +10%"],["focustonic",85,"Crit Chance +10 poin persentase"]],forge:[["clayorb",60,"tangkap x1,0"],["silverorb",200,"tangkap x1,5"],["goldorb",700,"tangkap x2,5"],["emberorb",300,"tangkap x2,0 elemen sama"],["tideorb",300,"tangkap x2,0 elemen sama"],["bloomorb",300,"tangkap x2,0 elemen sama"],["duskorb",300,"tangkap x2,0 elemen sama"],["dawnorb",300,"tangkap x2,0 elemen sama"],["wicker",150,"+5-15 aff, +12 mood"],["plush",100,"+15 mood"],["mooncomb",400,"+5 aff, +4 mood, sekali pakai"],["bed",200,"istirahat pulih HP +25%"],["bowl",130,"mood dari makanan +20%"],["rug",160,"mood turun 15% lebih lambat"],["toybox",230,"affection Play +15%"],["packslot2",800,"buka slot Pack ke-2"],["packslot3",2e3,"buka slot Pack ke-3"],["workbench",2500,"meja craft di Rumah"]]},BREEDING_ONLY:[20,48],SYN_TXT:{ember:["Ember","ATK +%d%%",8,16],tide:["Tide","HP maks +%d%%",8,16],bloom:["Bloom","pulih %d%% HP tiap ronde",2,4],dusk:["Dusk","Kritis +%d%%",5,10],dawn:["Dawn","Damage diterima -%d%%",5,10]},SYN_EMOJI:{ember:"🔥",tide:"🌊",bloom:"💚",dusk:"🌙",dawn:"☀️"},MAT_EMOJI:{kayu:"🪵",batu:"🪨",essence:"✨",herbal:"🌿",bahanmentah:"🥩"}},Io={"cmds_badge.py":`"""Telegram views and actions for the player's single cosmetic badge slot."""
from engine import (
    BADGE_DISPLAY, active_badge_name, badge_name, blk, blocks, frame,
    html_escape, owned_badges, rej, reply,
)


def badge_code(name):
    return "".join(c for c in name.casefold() if c.isalnum())


def badge_from_code(st, code):
    # Canonical names take precedence. Preserve access to any known-to-player
    # older badge that does not yet have a stock description.
    for name in (*BADGE_DISPLAY, *owned_badges(st)):
        if badge_code(name) == code:
            return name
    return None


def badge_reply(body, tips=None):
    return [reply(frame("Badge", body, tips, icon="🏅"))]


def cmd_badge(st, args, tg):
    active = active_badge_name(st)
    inventory = [name for name in owned_badges(st) if name != active]
    entries = [
        (badge_name(name), [BADGE_DISPLAY.get(name, ("🏅", "Badge koleksi WispHaven."))[1]])
        for name in inventory
    ]
    body = blocks(
        blk("📌", "Badge aktif", [badge_name(active) if active else "Belum ada badge dipakai."]),
        blk("🏅", "Badge di inventori", entries or [
            "Tidak ada badge di inventori." if active else "Belum ada badge dimiliki."
        ]),
    )
    example = next((name for name in inventory if badge_code(name)
                    and badge_from_code(st, badge_code(name)) == name), None)
    tips = ("💡 Tips: pakai badge dengan <b>use %s</b>." % html_escape(badge_code(example))) if example else None
    return badge_reply(body, tips)


def use_badge(st, name, args):
    if len(args) != 1:
        return [reply(rej("Format: use <badge>", tips="💡 Tips: tulis nama badge tanpa spasi."))]
    if name not in owned_badges(st):
        return badge_reply(blk("⚠️", "Badge belum dimiliki", [badge_name(name)]),
                           "💡 Tips: lihat inventori dengan <b>badge</b>.")
    active = active_badge_name(st)
    if active:
        return badge_reply(blk("⚠️", "Masih ada badge aktif", ["%s masih dipakai." % badge_name(active)]),
                           "💡 Tips: lepas dulu dengan <b>revoke %s</b>." % html_escape(badge_code(active)))
    # The award list is the ownership ledger. Moving the item into the active
    # slot only changes its visibility in inventory, not the award history.
    st["active_badge"] = name
    return badge_reply(blk("✅", "Badge dipakai", [badge_name(name)]),
                       "💡 Tips: lihat badge yang kamu pakai dengan <b>profile</b>.")


def cmd_revoke(st, args, tg):
    if len(args) != 1:
        return [reply(rej("Format: revoke <badge>", tips="💡 Tips: tulis nama badge tanpa spasi."))]
    active = active_badge_name(st)
    if not active:
        return badge_reply(blk("⚠️", "Belum ada badge aktif"),
                           "💡 Tips: lihat inventori dengan <b>badge</b>.")
    if badge_from_code(st, args[0]) != active:
        return badge_reply(blk("⚠️", "Badge itu tidak sedang dipakai", ["%s masih dipakai." % badge_name(active)]),
                           "💡 Tips: lepas badge aktif dengan <b>revoke %s</b>." % html_escape(badge_code(active)))
    st["active_badge"] = None
    return badge_reply(blk("✅", "Badge dilepas", ["%s kembali ke inventori badge." % badge_name(active)]),
                       "💡 Tips: lihat badge yang bisa dipakai dengan <b>badge</b>.")
`,"cmds_basic.py":`# Basic commands: start/name/starter/help/profile/menu/bag/pack/team/wisp/release/daily/quest  (v1.12: template baku)
import random
from engine import *
from gamedata import *

def cmd_start(st, args, tg_name):
    if not st.get("started"):
        st["started"] = True
        story = ("<i>Kabut tipis turun di lembah. Lentera tua berkedip, "
                 "dan dari balik semak seekor Wisp kecil mengintip.</i>")
        tam = blk("👤", "Tamer", [
            "👤 <b>%s</b> · %s" % (html_escape(st["name"]), html_escape(st["id_tamer"])),
            "⭐ Lv1 · 💰 300 G · ⚡ Stamina 20/20",
            ("🎒 <b>Bekal awal</b>", ["%s ×5 · %s ×2" % (game_item("clayorb"), game_item("tonic")),
                                     "%s ×3" % game_item("bite")])])
        picks = ["🎁 Gratis · Lv3 · Affection 20 · Mood 60"]
        kb = []
        for i, (dex, key) in enumerate(STARTERS.items(), 1):
            name, emoji, el, rarity = SPECIES[dex]
            picks.append("<b>[ %d ]</b> %s · %s · %s" % (i, entity_name(emoji, name), rarity_icon(rarity), element_name(el)))
            kb.append(("%s %s" % (emoji, name), "cmd:starter " + key))
        return [reply(frame("Misty Haven Valley", blocks(story, tam, blk("🐾", "Pilih Wisp pertamamu", picks)),
                            "💡 Tips: pilih starter, misalnya dengan <b>starter pondling</b>.", icon="📍"), [kb])]
    body = blk("👋", "Selamat datang kembali", ["👤 <b>%s</b>" % html_escape(st["name"])])
    return [reply(frame("Misty Haven Valley", body, "💡 Tips: buka menu utama dengan <b>menu</b>.",
                        icon="📍"), main_menu_kb())]

def clean_name(raw):
    return raw.replace("<", "").replace(">", "").strip()[:24]

def cmd_name(st, args, tg):
    nm_ = clean_name(" ".join(args)) if args else ""
    if not nm_:
        return [reply(rej("Nama tidak boleh kosong", tips="💡 Tips: ketik misalnya <b>name Makio</b>."))]
    st["name"] = nm_
    return [reply(frame("Tamer", blk("✅", "Nama tercatat", ["👤 Nama: <b>%s</b>" % html_escape(st["name"])]),
                        "💡 Tips: lihat profilmu dengan <b>profile</b>.", icon="👤"))]

def cmd_starter(st, args, tg):
    if st.get("starter_chosen", bool(st.get("dex"))) or st["team"][0]:
        return [reply(rej("Kamu sudah punya starter", tips="💡 Tips: cari Wisp liar dengan <b>explore meadow</b>."))]
    pick = {"pondling": 9, "fledge": 22, "kindlet": 2, "1": 9, "2": 22, "3": 2}.get(args[0] if args else "")
    if not pick:
        return [reply(rej("Pilihan tidak dikenal",
                          tips="💡 Tips: pilih <b>starter pondling</b>, <b>starter fledge</b>, atau <b>starter kindlet</b>."))]
    if wisp_capacity_full(st):
        return [reply(wisp_capacity_rejection(st))]
    w = wisp_new(st, pick, 3, aff=20, mood=60)
    st["starter_chosen"] = True
    st["team"][0] = w["id"]
    if pick not in st["dex"]:
        st["dex"].append(pick)
    _, _, element, rar = dex_of(w)
    body = blk("🐾", "%s melompat ke bahumu!" % wisp_name(w),
               ["%s · %s · Lv%d" % (element_name(element), rarity_icon(rar), w["lv"]),
                "⚔️ Masuk slot 1 sebagai Wisp aktif"], styled_title=True)
    tips = "💡 Tips: mulai jelajah dengan <b>explore meadow</b>."

    body = join_msgs(body, check_badges(st))
    return [reply(frame("Misty Haven Valley", body, tips, icon="📍"))]

def cmd_help(st, args, tg):
    rows = [
        ("👤", "Tamer", [
            ("profile", "lihat profil"), ("bag", "lihat tas", [("bag 1 sampai bag 4", "buka isi per kategori")]),
            ("name <nama>", "ganti nama"), ("daily / quest", "hadiah dan tugas harian"),
            ("badge", "lihat badge yang dimiliki", [("use <badge>", "pakai badge"),
                                                   ("revoke <badge>", "kembalikan badge aktif ke inventori")])]),
        ("🗺️", "Petualangan", [
            ("explore <lokasi>", "jelajah"), ("battle / rune <nomor>", "bertarung dan pilih Rune"),
            ("orb clay / orb silver / orb gold / orb aura", "tangkap Wisp"), ("flee", "tinggalkan pertemuan")]),
        ("🐾", "Wisp & Rumah", [
            ("wisp / wisp <halaman>", "daftar Wisp"), ("wispinfo <id>", "detail Wisp"), ("team <slot> <id> / team <slot> off", "isi atau kosongkan slot"),
            ("rumah / play / rest", "aktivitas Rumah"), ("give <id> <item>", "beri makanan atau Tonic"), ("release <id>", "lepas Wisp")]),
        ("🛒", "Toko & Pack", [
            ("toko / <nama toko>", "daftar atau buka toko", [("<toko> buy <item> <jumlah>", "beli item")]),
            ("notif <on/off> bazaar", "atur notifikasi Wanderer"),
            ("sell <bahan> <jumlah>", "jual bahan"), ("pack", "lihat isi Pack", [
                ("pack add <item> <jumlah>", "simpan item"), ("pack take <slot> <jumlah>", "ambil item"),
                ("pack auto <slot>", "atur Auto makanan")])]),
        ("⚒️", "Equipment, Nest & Craft", [
            ("equipment <slot>", "cek equipment dan efeknya"),
            ("equip <id> <item> / unequip <id> <slot>", "pasang atau lepas equipment"),
            ("nest / nest build / nest upgrade", "kelola Nest"), ("breed <id1> <id2>", "mulai breeding"),
            ("workbench / mix <bahan...>", "crafting"), ("use <item>", "pakai item Tamer atau item eksplorasi"),
            ("menu", "buka menu utama")]),
    ]
    def line(command, description):
        return "<b>%s</b> · %s" % (html_escape(command), description)
    body = blocks(*(blk(icon, html_escape(title), [
        (line(*r[:2]), [line(*x) for x in r[2]]) if len(r) == 3 else line(*r)
        for r in entries]) for icon, title, entries in rows))
    return [reply(frame("Help", body, icon="📖"))]


def cmd_menu(st, args, tg):
    body = blocks(
        blk("🗺️", "Petualangan", ["🗺️ <b>Explore</b> · jelajah dan cari Wisp liar"]),
        blk("🐾", "Wisp &amp; Rumah", ["🐾 <b>Wisp</b> · daftar dan detail Wisp", "🏠 <b>Rumah</b> · istirahat dan upgrade", "🥚 <b>Nest</b> · breed dan telur"]),
        blk("🛒", "Toko &amp; Tas", ["🛒 <b>Toko</b> · beli dan jual", "🎒 <b>Pack</b> · simpan makanan dan Tonic", "⚒️ <b>Workbench</b> · gabung bahan"]),
        blk("👤", "Tamer", ["👤 <b>Profil</b> · data dan badge Tamer", "📋 <b>Quest</b> · tugas harian"]))
    return [reply(frame("Menu", body, "💡 Tips: semua perintah juga bisa diketik, misalnya <b>explore meadow</b>.", icon="🧭"),
                  main_menu_kb())]

def cmd_profile(st, args, tg):
    return [reply(profile_view(st))]

BAG_ICONS = {1: ("⚔️", "Battle"), 2: ("🐾", "Wisp"), 3: ("🧑", "Player"), 4: ("🪵", "Bahan")}  # v1.11: Bag 5 dihapus, diganti perintah equipment
BAG4_FIXED = [("🪵", "Kayu", "kayu"), ("🌿", "Herbal", "herbal"), ("🥩", "Wildhide", "bahanmentah"),
              ("🪨", "Batu", "batu"), ("✨", "Essence", "essence"), ("🔥", "Starflare", "starflare")]

def cmd_bag(st, args, tg):
    TIPS_ALL = ("💡 Tips: lihat isi dengan <b>bag 1</b>, lihat equipment dengan <b>equipment</b>, "
                "simpan makanan Wisp dan Tonic ke Pack dengan <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>.")
    if not args:
        counts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
        for k, n in st["bag"].items():
            counts[bag_cat(k)] += n
        rows = []
        for i in range(1, 5):
            ic, nm_ = BAG_ICONS[i]
            val = ("%d item" % counts[i]) if counts[i] > 0 else "kosong"
            rows.append("%s Bag %d · %s: %s" % (ic, i, nm_, val))
        return [reply(frame("Bag", blk("🎒", "Isi tas", rows), TIPS_ALL, icon="🎒"))]
    try:
        n = int(args[0])
    except ValueError:
        n = -1
    if n not in BAG_ICONS:
        return [reply(rej("Nomor bag tidak dikenal", tips="💡 Tips: pilih bag 1 sampai 4, misal <b>bag 1</b>."))]
    title = "Bag %d %s" % (n, BAG_ICONS[n][1])
    group = {1: "Orb &amp; Tonic", 2: "Makanan &amp; Perawatan", 3: "Bekal &amp; Perlengkapan", 4: "Bahan"}[n]
    ic = BAG_ICONS[n][0]
    items = [(k, v) for k, v in st["bag"].items() if bag_cat(k) == n and v > 0]
    if n == 4:
        bag = st["bag"]
        rows = ["%s ×%d" % (entity_name(i_, nm_), bag.get(k, 0)) for i_, nm_, k in BAG4_FIXED if bag.get(k, 0) > 0]
        for kk, (kn, ke, kr, kp) in KHAS.items():
            if bag.get(kk, 0) > 0:
                rows.append("%s ×%d" % (entity_name(ke, kn), bag[kk]))
        pure = sum(bag.get(k, 0) for k in PURE_NAMES)
        if pure > 0:
            rows.append("💠 Pure: %d" % pure)
        extra = [(k, v) for k, v in items if k in BUNDLES]
        rows += ["📦 <b>%s</b>: %d" % (item_label(k), v) for k, v in sorted(extra)]
        tips = "💡 Tips: cari bahan lewat <b>explore &lt;lokasi&gt;</b>, lalu cek lagi dengan <b>bag</b>."
    else:
        rows = ["%s ×%d" % (entity_name(bag_icon(k), item_label(k)), v) for k, v in sorted(items, key=lambda kv: bag_order(kv[0]))]
        tips = {1: "💡 Tips: simpan makanan pemulih ke Pack dengan <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>.",
                2: "💡 Tips: simpan makanan Wisp ke Pack dengan <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>, atau beri ke Wisp dengan <b>give &lt;id&gt; &lt;item&gt;</b>.",
                3: "💡 Tips: pakai item dengan <b>use &lt;item&gt;</b>."}[n]
    if not rows:
        rows = ["Masih kosong."]
        if n == 4:
            pass
    return [reply(frame(title, blk(ic, group, rows), tips, icon=ic))]

def bag_icon(k):
    if k in ORBS:
        return "🔮"
    if k in TONICS:
        return TONICS[k][3]
    if k in LEGACY_TONIC_LABELS:
        return LEGACY_TONIC_LABELS[k][1]
    if k in WISP_FOOD:
        return WISP_FOOD[k][2]
    if k in CARE:
        return "🧸"
    if k in PLAYER_FOOD:
        return PLAYER_FOOD[k][3]
    if k in SPECIAL:
        return "🧭"
    if k in FURNITURE:
        return "🪑"
    if k.startswith("huedrop"):
        return "💧"
    if k.split(":")[0] in EQUIP_ALL:
        return "🛡️"
    return "🎒"

def bag_order(k):
    # urutan tetap: sesuai urutan tabel di gamedata, sisanya urut nama
    for gi, table in enumerate((ORBS, TONICS, WISP_FOOD, CARE, PLAYER_FOOD, SPECIAL, FURNITURE, EQUIPMENT)):
        keys = list(table.keys())
        base = k.split(":")[0]
        if base in keys:
            return (gi, keys.index(base), k)
    return (99, 0, k)

def bag_cat(k):
    if k in ORBS or k in TONICS or k in LEGACY_TONIC_LABELS:
        return 1
    if k in WISP_FOOD or k in CARE:
        return 2
    if k in PLAYER_FOOD or k in SPECIAL:
        return 3
    if k in MATERIALS or k in KHAS or k in PURE_NAMES or k in ("starflare",) or k in BUNDLES:
        return 4
    return 5


PACK_TIP = "💡 Tips: lihat isi Pack dengan <b>pack</b>."

def cmd_pack(st, args, tg):
    P = st["pack"]
    if not args:
        rows = []
        for i in range(3):
            if i < P["slots"]:
                it = P["items"][i]
                auto = "⚙️ Auto: nyala ✅" if P["auto"][i] else "⚙️ Auto: mati ❌"
                if it:
                    status = auto if it[0] in WISP_FOOD else "⚙️ Auto tidak berlaku untuk Tonic"
                    rows.append(("<b>[ %d ]</b> %s ×%d" % (i + 1, consumable_name(it[0]), it[1]), [status]))
                else:
                    rows.append(("<b>[ %d ]</b> 📭 Kosong" % (i + 1), [auto]))
            else:
                rows.append("<b>[ %d ]</b> 🔒 Terkunci" % (i + 1))
        return [reply(frame("Pack", blk("🎒", "Isi Pack", rows),
                            "💡 Tips: atur Auto dengan <b>pack auto &lt;slot&gt;</b>, atau ambil item dengan <b>pack take &lt;slot&gt; &lt;jumlah&gt;</b>.", icon="🎒"))]
    sub = args[0]
    if sub == "add" and len(args) >= 2:
        item = item_key(args[1])
        qty = int(args[2]) if len(args) > 2 and args[2].isdigit() else 1
        qty = min(20, qty)
        if item in MATERIALS or item in KHAS or item in PURE_NAMES or item == "starflare" or item in BUNDLES:
            return [reply(rej("Bahan tidak bisa masuk Pack", ["💰 Jual dengan <b>sell &lt;bahan&gt; &lt;jumlah&gt;</b>"],
                              "💡 Tips: Pack hanya untuk makanan Wisp dan Tonic."))]
        if item not in WISP_FOOD and item not in TONICS:
            return [reply(rej("Item ini tidak bisa masuk Pack", ["🍖 Hanya makanan Wisp dan Tonic"],
                              "💡 Tips: contoh <b>pack add bite 2</b>."))]
        have = st["bag"].get(item, 0)
        if have <= 0:
            return [reply(reject_styled("%s tidak ada di tas" % consumable_name(item),
                                        tips="💡 Tips: cek isi tas dengan <b>bag</b>."))]
        qty = min(qty, have)
        left = qty
        for i in range(P["slots"]):
            it = P["items"][i]
            if it and it[0] == item and it[1] < 20 and left > 0:
                add = min(20 - it[1], left)
                P["items"][i] = (item, it[1] + add)
                left -= add
        for i in range(P["slots"]):
            if P["items"][i] is None and left > 0:
                add = min(20, left)
                P["items"][i] = (item, add)
                left -= add
        moved = qty - left
        bag_take(st, item, moved)
        rows = ["%s ×%d" % (consumable_name(item), moved)]
        if left:
            rows.append(("🎒 Sisa di Bag:", ["🧪 x%d (Pack penuh)" % left]))
        return [reply(frame("Pack", blk("✅", "Masuk Pack", rows), PACK_TIP, icon="🎒"))]
    if sub == "take" and len(args) >= 2:
        slot = int(args[1]) if args[1].isdigit() else 0
        qty = int(args[2]) if len(args) > 2 and args[2].isdigit() else 999
        if not (1 <= slot <= P["slots"]):
            return [reply(rej("Slot Pack tidak ada", tips="💡 Tips: slot Pack 1 sampai 3, lihat dengan <b>pack</b>."))]
        it = P["items"][slot - 1]
        if not it:
            return [reply(rej("Slot itu kosong", tips="💡 Tips: isi dulu dengan <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>."))]
        take = min(qty, it[1])
        if take >= it[1]:
            P["items"][slot - 1] = None
        else:
            P["items"][slot - 1] = (it[0], it[1] - take)
        bag_add(st, it[0], take)
        return [reply(frame("Pack", blk("✅", "Kembali ke Bag", ["%s ×%d" % (consumable_name(it[0]), take)]), PACK_TIP, icon="🎒"))]
    if sub == "auto" and len(args) >= 2 and args[1].isdigit():
        slot = int(args[1])
        if 1 <= slot <= P["slots"]:
            item = P["items"][slot - 1]
            if item and item[0] not in WISP_FOOD:
                return [reply(reject_styled("Auto Pack hanya untuk makanan pemulih HP",
                                            tips="💡 Tips: ambil Tonic dengan <b>pack take %d 1</b>." % slot,
                                            rows=["%s tetap di Pack." % consumable_name(item[0])]))]
            P["auto"][slot - 1] = not P["auto"][slot - 1]
            onoff = "nyala ✅" if P["auto"][slot - 1] else "mati ❌"
            return [reply(frame("Pack", blk("✅", "Auto-pakai diatur", ["<b>[ %d ]</b> ⚙️ Auto: %s" % (slot, onoff)]), PACK_TIP, icon="🎒"))]
    return [reply(rej("Format Pack tidak dikenal", ["➕ <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>", "➖ <b>pack take &lt;slot&gt; &lt;jumlah&gt;</b>"], PACK_TIP))]

WISP_PAGE_SIZE = 10


def cmd_wisp(st, args, tg):
    collection = sorted(st["wisps"].values(), key=lambda w: w["id"])
    pages = max(1, (len(collection) + WISP_PAGE_SIZE - 1) // WISP_PAGE_SIZE)
    page = 1
    if args:
        if len(args) != 1 or not args[0].isascii() or not args[0].isdecimal():
            return [reply(rej("Format: wisp <halaman>", tips="💡 Tips: contoh <b>wisp 1</b>."))]
        try:
            page = int(args[0])
        except ValueError:
            page = 0
    if not 1 <= page <= pages:
        return [reply(rej("Halaman Wisp tidak tersedia", ["📄 Halaman: 1–%d" % pages],
                          "💡 Tips: buka halaman pertama dengan <b>wisp 1</b>."))]
    start = (page - 1) * WISP_PAGE_SIZE
    rows = []
    for w in collection[start:start + WISP_PAGE_SIZE]:
        _, _, _, rar = dex_of(w)
        slot = "Tim: slot %d" % (st["team"].index(w["id"]) + 1) if w["id"] in st["team"] else "-"
        shiny = " ✨" if w.get("shiny") else ""
        elems = " / ".join(element_name(e) for e in wisp_base_elems(w))
        rows.append(("%s · %s%s · <b>#%d</b>" % (wisp_name(w), rarity_icon(rar), shiny, w["id"]),
                     ["Lv%d · %s · %s" % (w["lv"], elems, slot)]))
    nav = []
    if page > 1:
        nav.append(("‹ Sebelumnya", "cmd:wisp %d" % (page - 1)))
    if page < pages:
        nav.append(("Berikutnya ›", "cmd:wisp %d" % (page + 1)))
    rows = rows or ["Belum ada Wisp."]
    body = blk("🐾", "Daftar Wisp", [
        "📄 Halaman %d/%d · %d/%d Wisp" % (page, pages, len(collection), MAX_WISPS),
        *rows,
    ])
    tips = ("💡 Tips: lihat detail dengan <b>wispinfo &lt;id&gt;</b>." if collection else
            "💡 Tips: pilih starter dulu, atau <b>explore meadow</b>.")
    return [reply(frame("Wisp", body, tips, icon="🐾"), [nav] if nav else None)]


def cmd_wispinfo(st, args, tg):
    if len(args) != 1 or not args[0].isascii() or not args[0].isdecimal():
        return [reply(rej("Format: wispinfo <id>", tips="💡 Tips: lihat ID di daftar <b>wisp</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    _, _, _, rar = dex_of(w)
    hpmax = wisp_maxhp(w)
    atk = wisp_atk(w)
    need = 25 * w["lv"]
    elems = " / ".join(entity_name(ELEM_EMOJI[e], e.capitalize()) for e in wisp_base_elems(w))
    hue = wisp_hue_elem(w)
    if hue:
        elems += " + %s (sementara)" % entity_name(ELEM_EMOJI[hue], hue.capitalize())
    top = [L1 + "%s · %s%s" % (wisp_name(w), RARITY_LABEL[rar].split()[0], " ✨" if w.get("shiny") else ""),
           L2 + "Elemen: %s" % elems,
           L2 + "⭐ Level: %d" % w["lv"],
           L2 + "✨ EXP: %d/%d" % (w["exp"], need),
           L2 + "❤️ HP: %d/%d" % (w["hp"], hpmax),
           L2 + "😊 Mood: %d" % w["mood"],
           L2 + "💞 Affection: %d" % w["aff"]]
    stats = blk("⚔️", "Battle Stats", ["⚔️ ATK: %d" % atk, "💥 Crit: 10%"])
    equips = [(slot, w.get("equip", {}).get(slot)) for slot in EQUIP_SLOTS]
    erows = []
    for slot, item in equips:
        icon = SLOT_EMOJI[slot]
        label = "Glyph" if slot == "sigil" else slot.capitalize()
        if item:
            k, rarity = item["item"], item["rarity"]
            display = LEG_NAMES.get(k, EQUIP_ALL[k][0]) if rarity == "legendary" else EQUIP_ALL[k][0]
            item_icon = "🧶" if k == "woolcollar" else icon
            value = "%s · %s" % (entity_name(item_icon, display), RARITY_LABEL[rarity].split()[0])
        else:
            value = "Kosong"
        erows.append("%s %s: %s" % (icon, label, value))
    tips = ("💡 Tips: lepas equipment dengan <b>unequip %d &lt;slot&gt;</b>." if any(e for _, e in equips)
            else "💡 Tips: beri makan dengan <b>give %d bite</b>.") % w["id"]
    blocks = ["\\n".join(top), stats, blk("🛡️", "Equipment", erows if any(e for _, e in equips) else ["Tidak ada equipment."])]
    tonic = active_tonic(w)
    if tonic:
        blocks.append(blk("🧪", "Tonic Aktif", [
            (consumable_name(tonic["item"]), [TONICS[tonic["item"]][4], "⚔️ Sisa: %d battle" % tonic["battles"]])]))
    else:
        blocks.append(blk("🧪", "Tonic Aktif", ["Tidak ada tonic."]))
    return [reply(frame("Wisp #%d" % w["id"], "\\n\\n".join(blocks), tips, icon="🐾"))]


SYN_TXT = {"ember": ("Ember", "ATK +%d%%", 8, 16), "tide": ("Tide", "HP maks +%d%%", 8, 16),
           "bloom": ("Bloom", "pulih %d%% HP tiap ronde", 2, 4), "dusk": ("Dusk", "Kritis +%d%%", 5, 10),
           "dawn": ("Dawn", "Damage diterima -%d%%", 5, 10)}
SYN_EMOJI = {"ember": "🔥", "tide": "🌊", "bloom": "💚", "dusk": "🌙", "dawn": "☀️"}

def team_synergy_rows(st):
    counts = {}
    for wid in st["team"]:
        w = wisp_of(st, wid) if wid else None
        if w:
            for el in wisp_elem(w):
                counts[el] = counts.get(el, 0) + 1
    out = []
    for el in ("ember", "tide", "bloom", "dusk", "dawn"):
        c = counts.get(el, 0)
        if c >= 2:
            nm_, txt, small, big = SYN_TXT[el]
            tier = 2 if c >= 3 else 1
            out.append((element_name(el),
                        ["%s %s" % (SYN_EMOJI[el], (txt % (big if tier == 2 else small))[0].upper() + (txt % (big if tier == 2 else small))[1:])]))
    return out

def cmd_team(st, args, tg):
    if not args:
        rows = []
        for i in range(3):
            w = wisp_of(st, st["team"][i]) if st["team"][i] else None
            if w:
                line = "<b>[ %d ]</b> %s · Lv%d" % (i + 1, nm_id(w), w["lv"])
                rows.append((line, ["⚔️ Wisp aktif"]) if i == 0 else line)
            else:
                rows.append("<b>[ %d ]</b> ➖ Kosong" % (i + 1))
        body = blk("👥", "Tim Wisp", rows)
        syn = team_synergy_rows(st)
        if syn:
            body = blocks(body, blk("✨", "Sinergi aktif", syn))
        return [reply(frame("Tim", body,
                            "💡 Tips: isi slot dengan <b>team 1 12</b> atau kosongkan dengan <b>team 1 off</b>.",
                            icon="👥"))]
    tips = "💡 Tips: gunakan <b>team &lt;slot&gt; &lt;id&gt;</b> atau <b>team &lt;slot&gt; off</b> (slot 1–3)."
    if len(args) != 2 or args[0] not in ("1", "2", "3"):
        return [reply(rej("Format tim tidak valid", tips=tips))]
    slot = int(args[0])
    team = st["team"]
    w = None if args[1] == "off" else wisp_of(st, args[1])
    if w is None and args[1] != "off":
        return [reply(rej("ID Wisp tidak valid", tips=tips))]
    wid = w["id"] if w else 0
    if w and breeding_parent(st, wid):
        return [reply(reject_styled("%s sedang breeding" % wisp_name(w), tips="💡 Tips: cek penetasan telur dengan <b>nest</b>.", rows=["Wisp ini belum bisa dimasukkan ke tim."]))]
    # A valid assignment can recover a legacy rune menu with no active Wisp.
    if battle_active(st) and active_wisp(st) is None:
        st["pending"]["runes"] = None
        st["pending"]["rune"] = None
        st["pending"]["rerolled"] = False
    if battle_active(st) and ((slot == 1 and wid != team[0])
                              or (slot != 1 and wid and wid == team[0])):
        return [reply(rej("Wisp aktif sedang battle", ["Wisp aktif tidak bisa dipindah atau diganti selama Battle."], "💡 Tips: selesaikan Battle atau pilih <b>flee</b> dulu."))]
    if w:
        for i in range(3):
            if team[i] == wid:
                team[i] = 0
    team[slot - 1] = wid
    if w is None:
        return [reply(frame("Tim", blk("✅", "Slot %d dikosongkan" % slot), tips, icon="👥"))]
    return [reply(frame("Tim", blk("✅", "Slot tim diatur", [(nm_id(w), ["📍 Slot %d" % slot])]),
                        "💡 Tips: lihat seluruh tim dengan <b>team</b>.", icon="👥"))]

def release_block(st, w):
    if breeding_parent(st, w["id"]):
        return rej("Wisp sedang breeding", tips="💡 Tips: tunggu Link Egg menetas sebelum melepas induknya.")
    if w["id"] in st["team"]:
        slot = st["team"].index(w["id"]) + 1
        return rej("Wisp di tim harus dikeluarkan dulu", tips="💡 Tips: gunakan <b>team %d off</b>." % slot)
    return None

def cmd_release(st, args, tg):
    if not args:
        return [reply(rej("Format: release <id>", tips="💡 Tips: contoh <b>release 3</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    reason = release_block(st, w)
    if reason:
        return [reply(reason)]
    _n, _e, _el, rar = dex_of(w)
    price = int(SELL_BASE[rar] * mult(w["lv"]) * (3 if w.get("shiny") else 1) * 0.5)
    pending = confirm_action(st, ["release", str(w["id"])], [w["id"], w["lv"], price],
                             "Release", "👋", "pelepasan Wisp ini",
                             ["%s Lv%d" % (nm_id(w), w["lv"]), ("💰 Kamu dapat:", ["💰 %d G" % price])])
    if pending is not None:
        return pending
    add_gold(st, price)
    label = nm_id(w)
    del st["wisps"][str(w["id"])]
    return [reply(frame("Release", blk("👋", "Wisp dilepas", [label, "💰 Hadiah: +%d G" % price]),
                        "💡 Tips: lihat sisa Wisp dengan <b>wisp</b>.", icon="👋"))]


def cmd_daily(st, args, tg):
    t = now()
    wait = st.get("daily_ts", 0) + 20 * 3600 - t
    if wait > 0:
        h = int(wait // 3600)
        m = int((wait % 3600) // 60)
        return [reply(frame("Daily", blk("⏳", "Daily belum siap", ["🕐 Bisa diklaim lagi dalam %d jam %d menit" % (h, m)]),
                            "💡 Tips: sambil menunggu, cek quest dengan <b>quest</b>.", icon="🎁"))]
    st["daily_ts"] = t
    add_gold(st, 150)
    return [reply(frame("Daily", blk("🎁", "Hadiah harian diklaim", ["💰 +150 G", "⏳ Klaim berikutnya: 20 jam lagi"]),
                        "💡 Tips: cek quest harian dengan <b>quest</b>.", icon="🎁"))]

QUEST_DESC = {"explore": "Jelajah %d kali", "win": "Menang battle %d kali", "catch": "Tangkap %d Wisp",
              "feed": "Beri makan Wisp %d kali", "gather": "Kumpulkan %d bahan"}

def cmd_quest(st, args, tg):
    if not st["quests"]:
        return [reply(frame("Quest Harian", blk("📋", "Belum ada quest hari ini"), icon="📋"))]
    rows = []
    for q in st["quests"]:
        mark = "✅" if q["done"] else "▫️"
        rows.append(("%s %s" % (mark, QUEST_DESC[q["type"]] % q["need"]),
                     ["📊 Progres: %d/%d" % (min(q["have"], q["need"]), q["need"])]))
    body = blk("📋", "Quest hari ini", rows)
    if st["quests_done"] == len(st["quests"]):
        body = blocks(body, blk("🎉", "Semua quest selesai", ["💰 Bonus +100 G sudah diterima"]))
    return [reply(frame("Quest Harian", body, "💡 Tips: quest direset pukul 00:00 WIB.", icon="📋"))]
`,"cmds_home.py":`# Home commands: rumah/play/rest/furnish/nest/breed/workbench/mix  (v1.12: template baku)
from engine import *
from gamedata import *

def _mins(ts):
    return max(1, int((ts - now()) / 60))

def cmd_rumah(st, args, tg):
    if args and args[0] == "upgrade":
        h = st["house"]
        if h["lv"] >= 5:
            return [reply(rej("Rumah sudah Lv5 (maks)", tips="💡 Tips: lihat rumahmu dengan <b>rumah</b>."))]
        if h.get("upgrading"):
            return [reply(rej("Upgrade sedang berjalan", ["⏱️ Sisa: %d menit" % _mins(h["done_ts"])],
                              "💡 Tips: lihat rumahmu dengan <b>rumah</b>."))]
        price, dur, mats = HOUSE_UP[h["lv"] + 1]
        if st["gold"] < price:
            return [reply(rej("Gold kurang", money_rows(price, st["gold"]),
                              "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."))]
        for m, n in mats.items():
            if st["bag"].get(m, 0) < n:
                return [reply(rej("Bahan kurang", ["📦 Butuh: %d %s" % (n, item_label(m))],
                                  "💡 Tips: cari bahan lewat <b>explore &lt;lokasi&gt;</b>, cek dengan <b>bag 4</b>."))]
        level = h["lv"] + 1
        pending = confirm_action(
            st, ["rumah", "upgrade"], [level, price, dur, mats], "Rumah", "🏠",
            "upgrade Rumah ke Lv%d" % level, _build_cost_rows(price, dur, mats, cost_label="Biaya"),
        )
        if pending is not None:
            return pending
        add_gold(st, -price)
        for m, n in mats.items():
            bag_take(st, m, n)
        h["upgrading"] = level
        h["done_ts"] = now() + dur
        return [reply(frame("Rumah", blk("🔨", "Upgrade dimulai", ["⬆️ Naik ke Lv%d" % h["upgrading"], "⏱️ Selesai dalam: %d menit" % int(dur / 60)]),
                            "💡 Tips: lihat kemajuannya dengan <b>rumah</b>.", icon="🏠"))]
    if args:
        w = wisp_of(st, args[0])
        if not w:
            return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
        if st["team"][0] != w["id"]:
            return [reply(rej("Wisp %s bukan Wisp aktif" % args[0],
                              tips="💡 Tips: jadikan aktif dulu dengan <b>team 1 %s</b>." % args[0]))]
    h = st["house"]
    w = active_wisp(st)
    furn = h.get("furniture", [])
    r1 = []
    if w:
        r1.append("🐾 Wisp aktif: %s #%d" % (wisp_name(w), w["id"]))
    r1.append(("🪑 Perabot: %d/4" % len(furn), [game_item(f) for f in furn] if furn else ["Belum ada perabot."]))
    out = [blk("🏠", "Rumah Lv%d" % h["lv"], r1)]
    eff = {2: "💤 Istirahat pulih HP lebih cepat", 3: "💗 Mood turun lebih lambat",
           4: "💞 Affection +10% dari Play", 5: "🌙 Pulih HP saat offline"}
    aktif = [eff[l] for l in sorted(eff) if h["lv"] >= l]
    if aktif:
        out.append(blk("✨", "Efek aktif", aktif))
    if h.get("upgrading"):
        out.append(blk("🔨", "Upgrade berjalan", ["⬆️ Naik ke Lv%d" % h["upgrading"], "⏱️ Sisa: %d menit" % _mins(h["done_ts"])]))
    elif h["lv"] < 5:
        price, dur, mats = HOUSE_UP[h["lv"] + 1]
        rows = ["💰 Harga: %d G" % price, "⏱️ Waktu: %d menit" % int(dur / 60)]
        if mats:
            rows.append(("📦 Bahan:", matlines(mats)))
        out.append(blk("⬆️", "Upgrade Lv%d" % (h["lv"] + 1), rows))
    else:
        out.append(blk("🏆", "Rumah sudah Lv5 (maks)"))
    return [reply(frame("Rumah", blocks(*out),
                        "💡 Tips: naikkan level dengan <b>rumah upgrade</b>.",
                        icon="🏠"))]

def cmd_play(st, args, tg):
    w = active_wisp(st)
    if not w:
        return [reply(rej("Tidak ada Wisp aktif", tips="💡 Tips: pilih Wisp dengan <b>team 1 &lt;id&gt;</b>."))]
    cd_s = PLAY_CD.get(st["house"]["lv"], 300)
    wait = st.get("play_ts", 0) + cd_s - now()
    if wait > 0:
        return [reply(frame("Play", blk("😴", "Wisp masih capek", [("⏳ Main lagi dalam:", ["⏱️ %d menit" % max(1, int(wait / 60))])]),
                            "💡 Tips: istirahatkan Wisp dengan <b>rest</b> biar HP pulih.", icon="🎾"))]
    st["play_ts"] = now()
    aff = 5
    if "toybox" in st["house"]["furniture"]:
        aff = int(aff * 1.15)
    before_aff, before_mood = w["aff"], w["mood"]
    gain_aff(st, w, aff)
    w["mood"] = min(100, w["mood"] + 5)
    body = blk("🎾", "<b>Kamu bermain dengan</b> %s" % wisp_name(w), [
        ("✨ <b>Hasil</b>", ["💞 Affection +%d" % (w["aff"] - before_aff), "😊 Mood +%d" % (w["mood"] - before_mood)]),
        "⏳ Bisa main lagi dalam %d menit" % (cd_s // 60)], styled_title=True)
    return [reply(frame("Play", body, icon="🎾"))]

def cmd_rest(st, args, tg):
    w = active_wisp(st)
    if not w:
        return [reply(rej("Tidak ada Wisp aktif", tips="💡 Tips: pilih Wisp dengan <b>team 1 &lt;id&gt;</b>."))]
    if w.get("resting"):
        w["resting"] = False
        body = blk("☀️", "%s bangun" % wisp_name(w), ["✅ Siap beraktivitas"], styled_title=True)
        return [reply(frame("Rest", body, icon="💤"))]
    w["resting"] = True
    w["rest_ts"] = now()
    body = blk("😴", "%s beristirahat" % wisp_name(w), ["❤️ HP pulih selama istirahat"], styled_title=True)
    return [reply(frame("Rest", body, "💡 Tips: bangunkan Wisp dengan <b>rest</b>.", icon="💤"))]

def cmd_furnish(st, args, tg):
    return [reply(frame("Rumah", blk("🪑", "Perabot dipasang otomatis", ["🛒 Beli di 🔨 <b>Forge</b>", "📦 Maksimal 4 slot, satu per jenis"]),
                        "💡 Tips: perabot dipasang otomatis saat dibeli di <b>forge</b>, satu per jenis, 4 slot.", icon="🏠"))]

def _build_cost_rows(price, dur, mats, *, cost_label="Harga"):
    return ["💰 %s: %d G" % (cost_label, price), "⏱️ Waktu: %d menit" % int(dur / 60), ("📦 Bahan:", matlines(mats))]

def _nest_work_rejection(n):
    if n.get("upgrading"):
        return rej("Pembangunan Nest sedang berjalan", ["⏱️ Sisa: %d menit" % _mins(n["done_ts"])],
                   "💡 Tips: lihat Nest dengan <b>nest</b>.")
    return None


def cmd_nest(st, args, tg):
    n = st["nest"]
    if args and args[0] == "build":
        return nest_build(st, 1)
    if args and args[0] == "upgrade":
        busy = _nest_work_rejection(n)
        if busy:
            return [reply(busy)]
        if n["lv"] <= 0:
            return [reply(rej("Nest belum dibangun", tips="💡 Tips: bangun dengan <b>nest build</b>."))]
        if n["lv"] >= 3:
            return [reply(rej("Nest sudah Lv3 (maks)", tips="💡 Tips: lihat Nest dengan <b>nest</b>."))]
        return nest_build(st, n["lv"] + 1)
    if n["lv"] <= 0 and not n.get("upgrading"):
        price, dur, mats = NEST_BUILD[1]
        return [reply(frame("Nest", blk("🥚", "Nest belum dibangun", _build_cost_rows(price, dur, mats)),
                            "💡 Tips: bangun dengan <b>nest build</b>.", icon="🥚"))]
    if n.get("upgrading"):
        work = "Pembangunan" if n["lv"] <= 0 else "Upgrade"
        sl = "Belum bisa dipakai. %s Nest selesai dalam %d menit." % (work, _mins(n["done_ts"]))
    elif n.get("breed"):
        if now() >= n["breed"]["hatch_ts"] and wisp_capacity_full(st):
            sl = "🥚 Link Egg siap menetas. Kosongkan satu tempat Wisp dulu."
        else:
            sl = "🥚 Link Egg sedang dierami, menetas dalam %d menit" % _mins(n["breed"]["hatch_ts"])
    else:
        cd = n.get("cooldown_ts", 0) - now()
        sl = ("⏳ Cooldown %d menit" % max(1, int(cd / 60))) if cd > 0 else "🐣 Kosong, siap breed"
    out = [blk("🥚", "Nest Lv%d" % n["lv"], [("🐣 Slot breed:", [sl])])]
    if n.get("upgrading"):
        out.append(blk("🔨", "Upgrade berjalan", ["⬆️ Naik ke Lv%d" % n["upgrading"], "⏱️ Sisa: %d menit" % _mins(n["done_ts"])]))
    elif n["lv"] < 3:
        price, dur, mats = NEST_BUILD[n["lv"] + 1]
        out.append(blk("⬆️", "Upgrade Lv%d" % (n["lv"] + 1), _build_cost_rows(price, dur, mats)))
    else:
        out.append(blk("🏆", "Nest sudah Lv3 (maks)"))
    return [reply(frame("Nest", blocks(*out),
                        "💡 Tips: kawinkan Wisp dengan <b>breed &lt;id1&gt; &lt;id2&gt;</b> (di luar tim, min Lv5, mood di atas 40, 200 G).", icon="🥚"))]

def nest_build(st, lvl):
    n = st["nest"]
    busy = _nest_work_rejection(n)
    if busy:
        return [reply(busy)]
    if lvl == 1 and n["lv"] > 0:
        tip = "💡 Tips: naikkan level dengan <b>nest upgrade</b>." if n["lv"] < 3 else "💡 Tips: lihat Nest dengan <b>nest</b>."
        return [reply(rej("Nest sudah dibangun", tips=tip))]
    if lvl not in NEST_BUILD or lvl != n["lv"] + 1:
        return [reply(rej("Level Nest tidak valid", tips="💡 Tips: lihat Nest dengan <b>nest</b>."))]
    if egg := n.get("breed"):
        return [reply(rej("Nest sedang dipakai untuk breeding", ["⏱️ Menetas dalam: %d menit" % _mins(egg["hatch_ts"])],
                          "💡 Tips: tunggu Link Egg menetas sebelum meng-upgrade Nest."))]
    price, dur, mats = NEST_BUILD[lvl]
    if st["gold"] < price:
        return [reply(rej("Gold kurang", money_rows(price, st["gold"]),
                          "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."))]
    for m, x in mats.items():
        if st["bag"].get(m, 0) < x:
            return [reply(rej("Bahan kurang", ["📦 Butuh: %d %s" % (x, item_label(m))],
                              "💡 Tips: cari bahan lewat <b>explore &lt;lokasi&gt;</b>, cek dengan <b>bag 4</b>."))]
    verb = "build" if lvl == 1 else "upgrade"
    action_label = "pembangunan Nest Lv1" if lvl == 1 else "upgrade Nest ke Lv%d" % lvl
    pending = confirm_action(
        st, ["nest", verb], [lvl, price, dur, mats], "Nest", "🥚",
        action_label, _build_cost_rows(price, dur, mats, cost_label="Biaya"),
    )
    if pending is not None:
        return pending
    add_gold(st, -price)
    for m, x in mats.items():
        bag_take(st, m, x)
    n["upgrading"] = lvl
    n["done_ts"] = now() + dur
    return [reply(frame("Nest", blk("🔨", "Pembangunan Nest dimulai" if n["lv"] <= 0 else "Upgrade Nest dimulai", ["🥚 Nest Lv%d" % lvl, "⏱️ Selesai dalam %d menit" % int(dur / 60)]),
                        "💡 Tips: lihat kemajuannya dengan <b>nest</b>.", icon="🥚"))]

def cmd_breed(st, args, tg):
    if wisp_capacity_full(st):
        return [reply(wisp_capacity_rejection(st))]
    n = st["nest"]
    tn = "💡 Tips: lihat Nest dengan <b>nest</b>."
    busy = _nest_work_rejection(n)
    if busy:
        return [reply(busy)]
    if n["lv"] <= 0:
        return [reply(rej("Nest belum siap", tips="💡 Tips: bangun dengan <b>nest build</b>."))]
    if n.get("breed"):
        return [reply(rej("Masih ada Link Egg yang dierami", tips=tn))]
    cd = n.get("cooldown_ts", 0) - now()
    if cd > 0:
        return [reply(rej("Nest cooldown", ["⏳ Sisa: %d menit" % max(1, int(cd / 60))], tn))]
    if len(args) < 2:
        return [reply(rej("Format: breed <id1> <id2>", tips="💡 Tips: contoh <b>breed 3 7</b>."))]
    a = wisp_of(st, args[0]); b = wisp_of(st, args[1])
    if not a or not b or a["id"] == b["id"]:
        return [reply(rej("Dua Wisp berbeda diperlukan", tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    for w in (a, b):
        if w["id"] in st["team"]:
            slot = st["team"].index(w["id"]) + 1
            return [reply(reject_styled("%s masih di tim" % wisp_name(w),
                              tips="💡 Tips: keluarkan dulu dengan <b>team %d off</b>." % slot))]
        if w["lv"] < 5:
            return [reply(reject_styled("%s harus minimal Lv5" % wisp_name(w), tips=tn))]
        if w["mood"] <= 40:
            return [reply(reject_styled("Mood %s harus di atas 40" % wisp_name(w), tips="💡 Tips: beri makan dengan <b>give &lt;id&gt; &lt;item&gt;</b>."))]
    if st["gold"] < 200:
        return [reply(rej("Gold kurang", money_rows(200, st["gold"]),
                          "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."))]
    rar = max(dex_of(a)[3], dex_of(b)[3], key=lambda r: list(BREED_TIME).index(r))
    dur = int(BREED_TIME[rar] * (1 - NEST_SPEED[n["lv"]]))
    pending = confirm_action(
        st, ["breed", str(a["id"]), str(b["id"])], [a["id"], b["id"], n["lv"], 200, dur],
        "Nest", "🥚", "breeding kedua Wisp ini", [
            ("🐾 <b>Induk</b>", [nm_id(a), nm_id(b)]),
            "🥚 <b>Link Egg</b> · menetas dalam %d menit" % int(dur / 60),
            "💰 Biaya: 200 G",
        ],
    )
    if pending is not None:
        return pending
    add_gold(st, -200)
    n["breed"] = {"p1": a["id"], "p2": b["id"], "hatch_ts": now() + dur, "nest_lv": n["lv"],
                  "ph": (wisp_maxhp(a) + wisp_maxhp(b)) / 2.0, "pa": (wisp_atk(a) + wisp_atk(b)) / 2.0}
    return [reply(frame("Nest", blk("🥚", "Breeding dimulai", [
        ("🐾 <b>Induk</b>", [nm_id(a), nm_id(b)]),
        "🥚 <b>Link Egg</b> · menetas dalam %d menit" % int(dur / 60), "💰 Biaya: 200 G"]),
        "💡 Tips: cek penetasan dengan <b>nest</b>.", icon="🥚"))]

def cmd_workbench(st, args, tg):
    if not st["workbench"]:
        return [reply(frame("Workbench", blk("⚒️", "Workbench belum dimiliki", ["💰 Harga: %d G" % WORKBENCH_COST, ("📦 Bahan:", matlines(WORKBENCH_MATS))]),
                            "💡 Tips: beli dengan <b>forge buy workbench</b>.", icon="⚒️"))]
    if st["recipes"]:
        sub = ["🧪 " + r for r in st["recipes"]]
        tips = "💡 Tips: eksperimen dengan <b>mix &lt;bahan1&gt; &lt;bahan2&gt; ...</b>, kalau gagal bahan dan gold kembali."
    else:
        sub = ["Belum ada resep ditemukan"]
        tips = "💡 Tips: gabungkan bahan dengan <b>mix &lt;bahan1&gt; &lt;bahan2&gt; ...</b> untuk menemukan resep."
    return [reply(frame("Workbench", blk("⚒️", "Workbench siap dipakai", [("📖 <b>Buku Resep</b>", sub)]),
                        tips, icon="⚒️"))]

MIXTIP = "💡 Tips: gabungkan bahan dengan <b>mix &lt;bahan1&gt; &lt;bahan2&gt; ...</b>."
def _gold_rej(need, st):
    return [reply(rej("Gold kurang", money_rows(need, st["gold"]),
                      "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."))]

def _confirm_craft(st, items, target, price, inputs):
    rarity = target.split(":")[-1]
    return confirm_action(
        st, ["mix", *items], [target, price, inputs], "Workbench", "⚒️",
        "crafting equipment %s" % rarity.capitalize(), [
            "✨ Hasil: %s" % game_item(target),
            "💰 Biaya: %d G" % price,
            ("📦 Bahan:", matlines(inputs)),
        ],
    )

def cmd_mix(st, args, tg):
    if not st["workbench"]:
        return [reply(rej("Kamu belum punya Workbench", tips="💡 Tips: beli dengan <b>forge buy workbench</b>."))]
    if not args:
        return [reply(rej("Format: mix <bahan1> <bahan2> ...", tips="💡 Tips: contoh <b>mix kayu kayu kayu</b>."))]
    items = sorted(args)
    def has(k, n):
        return st["bag"].get(k, 0) >= n
    def take(k, n):
        bag_take(st, k, n)
    if len(items) == 3 and items[0] == items[1] == items[2] and items[0] in PURE_OF:
        if not has(items[0], 3):
            return mix_fail(st)
        take(items[0], 3)
        out = PURE_OF[items[0]]
        bag_add(st, out, 1)
        return mix_ok(st, "Bahan Murni", "✨", "%s ×3 menjadi %s ×1" % (game_item(items[0]), game_item(out)), styled=True)
    if items == sorted(["pureessence", "pureessence", "purestone"]):
        if not (has("pureessence", 2) and has("purestone", 1)):
            return mix_fail(st)
        if st["gold"] < 300:
            return _gold_rej(300, st)
        take("pureessence", 2); take("purestone", 1); add_gold(st, -300)
        bag_add(st, "starflare", 1)
        return mix_ok(st, "Starflare", "🌟", "Cahaya kecil mengkristal jadi Starflare")
    eq = next((a for a in args if a in EQUIPMENT), None)
    if eq:
        rare_key = eq + ":rare"; epic_key = eq + ":epic"
        others = sorted(a for a in args if a != eq)
        if others == sorted(["pureessence", "pureessence", "purestone"]):
            if not (has(rare_key, 1) and has("pureessence", 2) and has("purestone", 1)):
                return mix_fail(st)
            if st["gold"] < 500:
                return _gold_rej(500, st)
            pending = _confirm_craft(
                st, items, epic_key, 500, {rare_key: 1, "pureessence": 2, "purestone": 1},
            )
            if pending is not None:
                return pending
            take(rare_key, 1); take("pureessence", 2); take("purestone", 1); add_gold(st, -500)
            bag_add(st, eq + ":epic", 1)
            return mix_ok(st, "Craft Epic", "🟣", "%s naik ke 🟣 Epic" % item_label(eq + ":epic"))
        if eq == "sigil":
            orbs = [a for a in others if a in LEG_SIGIL_OF_ORB]
            if len(orbs) == 1 and sorted(a for a in others if a != orbs[0]) == sorted(["pureessence"] * 3 + ["starflare"] * 2):
                if not (has(epic_key, 1) and has("pureessence", 3) and has("starflare", 2) and has(orbs[0], 1)):
                    return mix_fail(st)
                if st["gold"] < 2000:
                    return _gold_rej(2000, st)
                lk = LEG_SIGIL_OF_ORB[orbs[0]]
                pending = _confirm_craft(
                    st, items, lk + ":legendary", 2000,
                    {epic_key: 1, "pureessence": 3, "starflare": 2, orbs[0]: 1},
                )
                if pending is not None:
                    return pending
                take(epic_key, 1); take("pureessence", 3); take("starflare", 2); take(orbs[0], 1); add_gold(st, -2000)
                bag_add(st, lk + ":legendary", 1)
                return mix_ok(st, "Craft Legendary", "🟡", "%s lahir dari Glyph Epic dan %s" % (item_label(lk + ":legendary"), item_label(orbs[0])))
            return mix_fail(st)
        if others == sorted(["pureessence", "pureessence", "pureessence", "starflare", "starflare"]):
            if not (has(epic_key, 1) and has("pureessence", 3) and has("starflare", 2)):
                return mix_fail(st)
            if st["gold"] < 2000:
                return _gold_rej(2000, st)
            pending = _confirm_craft(
                st, items, eq + ":legendary", 2000,
                {epic_key: 1, "pureessence": 3, "starflare": 2},
            )
            if pending is not None:
                return pending
            take(epic_key, 1); take("pureessence", 3); take("starflare", 2); add_gold(st, -2000)
            bag_add(st, eq + ":legendary", 1)
            return mix_ok(st, "Craft Legendary", "🟡", "%s naik ke 🟡 Legendary" % item_label(eq + ":legendary"))
        return mix_fail(st)
    orb = next((a for a in args if a in ("emberorb", "tideorb", "bloomorb", "duskorb", "dawnorb")), None)
    if orb:
        others = sorted(a for a in args if a != orb)
        if others == ["pureherb"]:
            if not (has(orb, 1) and has("pureherb", 1)):
                return mix_fail(st)
            if st["gold"] < 400:
                return _gold_rej(400, st)
            take(orb, 1); take("pureherb", 1); add_gold(st, -400)
            el = orb.replace("orb", "")
            bag_add(st, "huedrop_" + el, 1)
            return mix_ok(st, "Hue Drop", "🌈", "Tercipta Hue Drop (%s)" % el.capitalize(),
                          "💡 Tips: beri ke Wisp dengan <b>give &lt;id&gt; huedrop_%s</b>." % el)
        return mix_fail(st)
    return mix_fail(st)

def mix_fail(st):
    return [reply(frame("Workbench", blk("⚠️", "Tidak ada reaksi", ["♻️ Bahan dan gold tidak terpakai."]),
                        "💡 Tips: coba kombinasi lain, resep yang berhasil tercatat di Buku Resep.", icon="⚒️"))]

def mix_ok(st, recipe, emoji, text, tips=None, *, styled=False):
    if recipe not in st["recipes"]:
        st["recipes"].append(recipe)
    return [reply(frame("Workbench", blk("✅", "Crafting berhasil", [text if styled else html_escape(text), "📖 Resep tercatat: " + recipe]),
                        tips or "💡 Tips: lihat Buku Resep dengan <b>workbench</b>.", icon="⚒️"))]
`,"cmds_town.py":`# Town commands: toko/shops/buy/bazaar/sell/equip/unequip/use/give
import random
from engine import *
from gamedata import *

def shop_open(shop):
    hours = SHOPS[shop][3]
    if hours is None:
        return False
    h = wib().tm_hour
    if hours == (0, 24):
        return True
    return hours[0] <= h < hours[1]

def _hours(k):
    h = SHOPS[k][3]
    if h is None:
        return "Hanya saat Wanderer datang"
    if h == (0, 24):
        return "Buka 24 jam"
    return "%02d:00-%02d:00 WIB" % (h[0], h[1])

def gold_block(st):
    return blk("💰", "Gold", ["%d G" % st["gold"]])

def cmd_toko(st, args, tg):
    rows = []
    for key, (name, kind, icon, hours) in SHOPS.items():
        availability = _hours(key)
        if hours not in (None, (0, 24)):
            availability = ("Buka " if shop_open(key) else "Tutup · Buka ") + availability
        rows.append((entity_name(icon, name), ["%s · %s" % (kind.capitalize() if not kind.startswith("Orb") else kind, availability)]))
    return [reply(frame("Toko", blocks(gold_block(st), blk("🛒", "Daftar toko", rows)),
                        "💡 Tips: lihat katalog dengan <b>hearth</b>.", icon="🛒"))]

# ---------- Katalog dan equipment ----------
SLOT_ORDER = ["collar", "anklet", "sigil", "trinket", "fang"]
SLOT_TITLE = {"collar": "Collar", "anklet": "Anklet", "sigil": "Glyph", "trinket": "Trinket", "fang": "Fang"}
SLOT_ALIAS = {"collar": "collar", "anklet": "anklet", "glyph": "sigil", "sigil": "sigil", "trinket": "trinket", "fang": "fang"}

def shop_icon(key):
    """Ikon katalog mengikuti jenis item."""
    if key == "woolcollar":
        return "🧶"
    if key in WISP_FOOD:
        return WISP_FOOD[key][2]
    if key in PLAYER_FOOD:
        return PLAYER_FOOD[key][3]
    if key in ORBS:
        return "\\U0001F52E"
    if key in TONICS:
        return TONICS[key][3]
    if key in LEGACY_TONIC_LABELS:
        return LEGACY_TONIC_LABELS[key][1]
    if key in CARE:
        return "\\U0001F9F8"
    if key in FURNITURE:
        return "\\U0001FA91"
    if key in ("packslot2", "packslot3"):
        return "\\U0001F392"
    if key == "workbench":
        return "\\u2692\\ufe0f"
    if key in SPECIAL:
        return "\\U0001F9ED"
    if key in EQUIPMENT:
        return SLOT_EMOJI.get(EQUIPMENT[key][1], "\\U0001F6E1\\ufe0f")
    for ic, nm, kk in [("\\U0001FAB5", "", "kayu"), ("\\U0001F33F", "", "herbal"), ("\\U0001F969", "", "bahanmentah"),
                       ("\\U0001FAA8", "", "batu"), ("\\u2728", "", "essence")]:
        if key == kk:
            return ic
    if key in BUNDLES:
        return "\\U0001F4E6"
    return "\\u2022"

def closed_view(shop):
    name, _, emoji, hours = SHOPS[shop]
    body = blk("⚠️", "Toko tutup", ["🕐 Buka: %02d:00–%02d:00 WIB" % (hours[0], hours[1])])
    return reply(frame(name, body, icon=emoji))

def equip_effect(key):
    """Teks efek Common, dihitung dari equip_bonuses (nilai di kode, tidak ditulis ulang)."""
    import cmds_world
    slot = EQUIP_ALL[key][1]
    rar = "excl" if key in EXCLUSIVE else ("legendary" if key in LEG_SIGIL else "common")
    w = {"dex": 2, "lv": 1, "equip": {slot: {"item": key, "rarity": rar}}, "elem2": ""}
    def n(x):
        return ("%g" % abs(x))
    order = [("hp_pct", "HP"), ("atk_pct", "ATK"), ("crit_pct", "kritis"), ("regen_pct", "pulih")]
    if key == "moonlighttrinket":
        order = [("crit_pct", "kritis"), ("hp_pct", "HP"), ("atk_pct", "ATK"), ("regen_pct", "pulih")]
    def fmt(b):
        parts = []
        for k, label in order:
            if b[k]:
                if k == "crit_pct":
                    parts.append("Crit +%s poin persentase" % n(b[k]))
                elif k == "regen_pct":
                    parts.append("Pulih %s%% HP tiap ronde" % n(b[k]))
                else:
                    parts.append("%s %s%s%%" % ("HP maks" if k == "hp_pct" else label, "+" if b[k] > 0 else "-", n(b[k])))
        if b["dr_pct"]:
            parts.append("Damage Reduction +%s%%" % n(b["dr_pct"]))
        if b["first"]:
            parts.append("menyerang lebih dulu")
        return ", ".join(parts)
    orig = cmds_world.wisp_elem
    try:
        cmds_world.wisp_elem = lambda ww: []
        b0 = cmds_world.equip_bonuses(w)
        if key in LEG_SIGIL:
            el = LEG_SIGIL[key][2]
            cmds_world.wisp_elem = lambda ww: [el]
            b1 = cmds_world.equip_bonuses(w)
    finally:
        cmds_world.wisp_elem = orig
    if key in LEG_SIGIL:
        return "%s (%s bila Wisp elemen %s)" % (fmt(b0), fmt(b1), el.capitalize())
    if key == "emberfang":
        return "ATK +2% (+4% bila Wisp elemen Ember)"
    return fmt(b0) or "tidak ada efek sendiri (hanya bonus set elemen)"

# ---------- v1.11: equipment eksklusif + perintah equipment ----------
RAR_ORDER = ("common", "uncommon", "rare", "epic", "legendary", "excl")

def equipment_name(base, rarity=None):
    name = LEG_NAMES.get(base, EQUIP_ALL[base][0]) if rarity == "legendary" else EQUIP_ALL[base][0]
    icon = "🧶" if base == "woolcollar" else (EXCLUSIVE[base][3] if base in EXCLUSIVE else ELEM_EMOJI.get(EQUIP_ALL[base][2], SLOT_EMOJI[EQUIP_ALL[base][1]]))
    return entity_name(icon, name)

def owned_equip(st, slot=None):
    """{base: {rarity: jumlah}} dari Bag (hanya yang belum dipasang)."""
    out = {}
    for k, n in st["bag"].items():
        if ":" not in k or n <= 0:
            continue
        base, rar = k.split(":", 1)
        if base in EQUIP_ALL and (slot is None or EQUIP_ALL[base][1] == slot):
            out.setdefault(base, {})[rar] = n
    return out

def wearers_of(st, key):
    slot = EQUIP_ALL[key][1]
    return sorted(int(w["id"]) for w in st["wisps"].values()
                  if (w.get("equip") or {}).get(slot) and w["equip"][slot].get("item") == key)

def owned_label(rars):
    return " · ".join("%s ×%d" % (rarity_icon(r), rars[r]) for r in RAR_ORDER if rars and r in rars)

def equipment_summary(st):
    own = owned_equip(st)
    groups = []
    slots = []
    for slot in SLOT_ORDER:
        rows = []
        for key, (_, item_slot, _) in EQUIP_ALL.items():
            if item_slot == slot and key in own:
                for r in RAR_ORDER:
                    if r in own[key]:
                        rows.append("%s · %s ×%d" % (equipment_name(key, r), rarity_icon(r), own[key][r]))
        if rows:
            slots.append(slot)
            groups.append(blk(SLOT_EMOJI[slot], SLOT_TITLE[slot], rows))
    if not groups:
        return reply(frame("Equipment", blk("🛡️", "Tidak ada equipment di Bag."),
                           "💡 Tips: lihat katalog dengan <b>armory</b>.", icon="🛡️"))
    slot = "glyph" if slots[0] == "sigil" else slots[0]
    return reply(frame("Equipment", blocks(*groups),
                       "💡 Tips: lihat detail dengan <b>equipment %s</b>." % slot, icon="🛡️"))

def equipment_slot_view(st, slot):
    own = owned_equip(st, slot)
    keys = [k for k in EQUIP_ALL if EQUIP_ALL[k][1] == slot and (k in own or wearers_of(st, k))]
    title = "Equipment: %s" % SLOT_TITLE[slot]
    if not keys:
        return reply(frame(title, blk("🛡️", "Belum ada equipment di slot ini"),
                           "💡 Tips: lihat katalog dengan <b>armory %s</b>." % SLOT_TITLE[slot].lower(), icon="🛡️"))
    out = []
    for key in keys:
        _, _, el = EQUIP_ALL[key]
        label = equipment_name(key)
        if el:
            label += " · " + element_name(el)
        worn = [wisp_of(st, wid) for wid in wearers_of(st, key)]
        rows = ["✨ Efek%s: %s" % ("" if key in EXCLUSIVE or key in LEG_SIGIL else " ⚪", equip_effect(key)),
                "🎒 Di Bag: %s" % (owned_label(own.get(key)) or "-")]
        rows.append(("🐾 Terpasang", [nm_id(w) for w in worn if w]) if worn else "🐾 Belum terpasang")
        if key in EXCLUSIVE:
            rows.append("💞 " + html_escape(EXCLUSIVE[key][4]))
        out.append(blk(None, label, rows, styled_title=True))
    pick = next((key for key in keys if key in own), None)
    tips = "💡 Tips: pasang dengan <b>equip &lt;id&gt; %s</b>." % pick if pick else None
    return reply(frame(title, blocks(*out), tips, icon="🛡️"))

def cmd_equipment(st, args, tg):
    if not args:
        return [equipment_summary(st)]
    slot = SLOT_ALIAS.get(args[0])
    if slot is None:
        return [reply(rej("Slot tidak dikenal", tips="\\U0001F4A1 Tips: pilih <b>collar</b>, <b>anklet</b>, <b>glyph</b>, <b>trinket</b>, atau <b>fang</b>."))]
    return [equipment_slot_view(st, slot)]

def armory_prices():
    return blk("🏷️", "Harga per kelangkaan", [
        " · ".join("%s %d G" % (rarity_icon(r), price) for r, price in EQUIP_PRICE.items())])

def armory_main(st):
    body = blocks(gold_block(st), armory_prices(), blk("🛡️", "Pilih slot equipment", [
        entity_name(SLOT_EMOJI[slot], SLOT_TITLE[slot]) for slot in SLOT_ORDER]))
    return reply(frame("Armory", body, "💡 Tips: lihat katalog Collar dengan <b>armory collar</b>.", icon="🛡️"))

def armory_slot_view(st, slot):
    own = owned_equip(st, slot)
    entries, exclusive = [], []
    for key, (_, item_slot, el) in EQUIP_ALL.items():
        if item_slot != slot:
            continue
        wearers = wearers_of(st, key)
        if key not in EQUIPMENT and (key not in EXCLUSIVE or not (key in own or wearers)):
            continue
        label = equipment_name(key) + (" · " + element_name(el) if el else "")
        detail = [equip_effect(key)]
        if key in own:
            detail.append("🎒 Di Bag: " + owned_label(own[key]))
        if wearers:
            detail.append("🐾 Terpasang: " + ", ".join("#%d" % wid for wid in wearers))
        if key in EXCLUSIVE:
            detail.append("💞 Eksklusif, tidak dijual")
            exclusive.append((label, detail))
        else:
            entries.append((label, detail))
    body = blocks(gold_block(st), armory_prices(), blk(SLOT_EMOJI[slot], SLOT_TITLE[slot], entries),
                  blk("💞", "Eksklusif", exclusive) if exclusive else None,
                  blk("✨", "Catatan efek", ["Angka di atas untuk ⚪. Efek meningkat sesuai kelangkaan."]))
    key = next(key for key, (_, sl, _) in EQUIPMENT.items() if sl == slot)
    return reply(frame("Armory: %s" % SLOT_TITLE[slot], body,
                       "💡 Tips: contoh beli dengan <b>armory buy %s rare</b>." % typed_name(key), icon="🛡️"))

def forge_body(st):
    stock = shop_stock("forge")
    desc = {k: d for k, p, d in stock}
    price = {k: p for k, p, d in stock}
    groups = [("\\U0001F52E", "Orb", [k for k, p, d in stock if k in ORBS]),
              ("\\U0001F9F8", "Perawatan", [k for k, p, d in stock if k in CARE]),
              ("\\U0001FA91", "Perabot", [k for k, p, d in stock if k in FURNITURE]),
              ("\\u2699\\ufe0f", "Upgrade", [k for k, p, d in stock if k not in ORBS and k not in CARE and k not in FURNITURE])]
    out = [gold_block(st)]
    for gem, gname, keys in groups:
        rows = []
        if gname == "Orb":
            elem = [k for k in keys if ORBS[k][3]]
            same = len(elem) > 1 and len({(price[k], desc[k]) for k in elem}) == 1
            for k in keys:
                if same and k in elem:
                    continue
                rows.append(("%s · %d G" % (game_item(k, shop_icon(k)), price[k]), ["\\u2728 " + desc[k]]))
            if same:
                names = " / ".join("%s <b>%s</b>" % (ELEM_EMOJI[ORBS[k][3]], ORBS[k][3].capitalize()) for k in elem)
                rows.append(("\\U0001F52E Orb elemen (%s): %d G" % (names, price[elem[0]]), ["\\u2728 " + desc[elem[0]]]))
        else:
            for k in keys:
                details = ["\\u2728 " + desc[k]]
                if k == "workbench":
                    details.extend(matlines(WORKBENCH_MATS))
                rows.append(("%s · %d G" % (game_item(k, shop_icon(k)), price[k]), details))
        out.append(blk(gem, gname, rows))
    return blocks(*out)

def shop_view(st, shop):
    name, desc, emoji, hours = SHOPS[shop]
    if shop == "bazaar":
        return bazaar_view(st)
    if not shop_open(shop):
        return closed_view(shop)
    if shop == "armory":
        return armory_main(st)
    if shop == "forge":
        tips = ("\\U0001F4A1 Tips: beli dengan <b>forge buy clayorb 1</b>, slot Pack dan Workbench dengan <b>forge buy packslot2</b> "
                "atau <b>forge buy workbench</b>, maksimal 20 sekali beli.")
        return reply(frame(name, forge_body(st), tips, icon=emoji))
    stock = shop_stock(shop)
    rows = [("%s · %d G" % (game_item(key, shop_icon(key)), price),
             ["+%d%% HP" % WISP_FOOD_EFFECT[key][0] if shop == "hearth"
              else "⚡ Stamina +%d" % PLAYER_FOOD[key][2] if shop == "tavern" else d])
            for key, price, d in stock]
    if shop == "brew":
        rows.append("⏳ Berlaku untuk %d battle berikutnya. Satu efek aktif per Wisp." % TONIC_BATTLES)
    body = blocks(gold_block(st), blk(emoji, desc[0].upper() + desc[1:], rows))
    sample = "guardtonic" if shop == "brew" else typed_name(stock[0][0])
    tips = ("💡 Tips: beli satu <b>Bite</b> dengan <b>hearth buy bite 1</b>." if shop == "hearth"
            else "💡 Tips: beli dengan <b>%s buy %s 1</b>." % (shop, sample))
    return reply(frame(name, body, tips, icon=emoji))

def cmd_shop(st, args, tg, shop):
    if args and args[0] == "buy":
        return do_buy(st, shop, args[1:])
    if shop == "armory" and args and args[0] == "repair":
        return do_repair(st, args[1:])
    if shop == "armory" and args:
        slot = SLOT_ALIAS.get(args[0])
        if slot is None:
            return [reply(rej("Slot tidak dikenal", tips="\\U0001F4A1 Tips: pilih <b>collar</b>, <b>anklet</b>, <b>glyph</b>, <b>trinket</b>, atau <b>fang</b>."))]
        if not shop_open("armory"):
            return [closed_view("armory")]
        return [armory_slot_view(st, slot)]
    return [shop_view(st, shop)]

GT = "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."

def _buy_ok(name, emoji, item_row, total, tips):
    return [reply(frame(name, blk("✅", "Pembelian berhasil", [item_row, "💰 Total: %d G" % total]), tips, icon=emoji))]

def do_buy(st, shop, args):
    if shop == "bazaar":
        return bazaar_buy(st, args)
    name, _d, emoji, hours = SHOPS[shop]
    if not shop_open(shop):
        return [reply(rej("Toko tutup", ["🕐 Buka: %02d:00–%02d:00 WIB" % (hours[0], hours[1])],
                          "💡 Tips: coba lagi saat toko buka."))]
    if not args:
        ex = "woolcollar" if shop == "armory" else typed_name(shop_stock(shop)[0][0])
        return [reply(rej("Format: %s buy <item> <jumlah>" % shop, tips="💡 Tips: contoh <b>%s buy %s 3</b>." % (shop, ex)))]
    item = item_key(args[0])
    qty = int(args[1]) if len(args) > 1 and args[1].isdigit() else 1
    rarity = args[1] if len(args) > 1 and args[1] in EQUIP_PRICE else (args[2] if len(args) > 2 and args[2] in EQUIP_PRICE else "common")
    qty = max(1, min(20, qty))
    if shop == "forge" and item in ("packslot2", "packslot3"):
        slotn = 2 if item == "packslot2" else 3
        if st["pack"]["slots"] >= slotn:
            return [reply(rej("Slot itu sudah terbuka", tips="💡 Tips: lihat Pack dengan <b>pack</b>."))]
        price = 800 if slotn == 2 else 2000
        if st["gold"] < price:
            return [reply(rej("Gold kurang", money_rows(price, st["gold"]), GT))]
        pending = confirm_action(
            st, ["forge", "buy", item], [st["pack"]["slots"], slotn, price],
            "Forge", "🔨", "pembukaan slot Pack ke-%d" % slotn,
            [game_item(item, shop_icon(item)), "💰 Biaya: %d G" % price],
        )
        if pending is not None:
            return pending
        add_gold(st, -price)
        st["pack"]["slots"] = slotn
        return [reply(frame("Forge", blk("✅", "Slot Pack ke-%d terbuka" % slotn, ["💰 Total: %d G" % price]),
                            "💡 Tips: lihat Pack dengan <b>pack</b>.", icon="🔨"))]
    if shop == "forge" and item == "workbench":
        if st["workbench"]:
            return [reply(rej("Kamu sudah punya Workbench", tips="💡 Tips: coba <b>workbench</b>."))]
        if st["gold"] < WORKBENCH_COST:
            return [reply(rej("Gold kurang", money_rows(WORKBENCH_COST, st["gold"]), GT))]
        missing = {m: n - st["bag"].get(m, 0) for m, n in WORKBENCH_MATS.items() if st["bag"].get(m, 0) < n}
        if missing:
            return [reply(rej("Bahan kurang", [("📦 Masih kurang:", matlines(missing))],
                              "💡 Tips: cari bahan lewat <b>explore &lt;lokasi&gt;</b>."))]
        pending = confirm_action(
            st, ["forge", "buy", item], [WORKBENCH_COST, WORKBENCH_MATS],
            "Forge", "🔨", "pembuatan Workbench",
            [game_item(item, shop_icon(item)), "💰 Biaya: %d G" % WORKBENCH_COST,
             ("📦 Bahan:", matlines(WORKBENCH_MATS))],
        )
        if pending is not None:
            return pending
        add_gold(st, -WORKBENCH_COST)
        for m, n in WORKBENCH_MATS.items():
            bag_take(st, m, n)
        st["workbench"] = True
        return [reply(frame("Forge", blk("✅", "Workbench terpasang", ["💰 Total: %d G" % WORKBENCH_COST, ("📦 Bahan terpakai:", matlines(WORKBENCH_MATS))]),
                            "💡 Tips: gabungkan bahan dengan <b>mix &lt;bahan1&gt; &lt;bahan2&gt; ...</b>.", icon="🔨"))]
    stock = {k: p for k, p, _d in shop_stock(shop)} if shop != "armory" else None
    if shop == "armory":
        if item not in EQUIPMENT:
            return [reply(rej("%s tidak dijual di Armory" % item, tips="💡 Tips: lihat item dengan <b>armory</b>."))]
        price = EQUIP_PRICE[rarity] * qty
    else:
        if item not in stock:
            return [reply(reject_styled("Item tidak dijual di %s" % entity_name(emoji, name),
                                        tips="💡 Tips: lihat item toko dengan <b>%s</b>." % shop))]
        price = stock[item] * qty
    if item in FURNITURE:
        if item in st["house"]["furniture"]:
            return [reply(rej("Perabot sudah ada di rumahmu", ["🪑 Satu per jenis"], "💡 Tips: lihat perabot dengan <b>rumah</b>."))]
        if qty != 1:
            return [reply(rej("Perabot hanya bisa dibeli satu per jenis", tips="💡 Tips: beli dengan <b>%s buy %s 1</b>." % (shop, item)))]
    if st["gold"] < price:
        return [reply(rej("Gold kurang", money_rows(price, st["gold"]), GT))]
    add_gold(st, -price)
    if shop == "armory":
        bag_add(st, item + ":" + rarity, qty)
        return _buy_ok(name, emoji, "%s · %s ×%d" % (equipment_name(item, rarity), rarity_icon(rarity), qty), price,
                       "💡 Tips: pasang dengan <b>equip &lt;id&gt; %s</b>." % item)
    if item in FURNITURE:
        st["house"]["furniture"].append(item)
        return [reply(frame(name, blk("✅", "Perabot terpasang", ["🪑 <b>%s</b>" % item_label(item), "💰 Total: %d G" % price]),
                            "💡 Tips: lihat perabot rumah dengan <b>rumah</b>.", icon=emoji))]
    bag_add(st, item, qty)
    return _buy_ok(name, emoji, "%s ×%d" % (consumable_name(item, shop_icon(item)), qty), price,
                   "💡 Tips: lihat isi tas dengan <b>bag</b>.")

def do_repair(st, args):
    # This version has no repairable crafting tools. Legacy commands never charge gold.
    return [reply(rej("Tidak ada alat crafting yang bisa di-repair",
                      ["🛠️ Repair hanya untuk alat crafting.",
                       "🛡️ Equipment Wisp tidak bisa rusak atau di-repair."]))]

def cmd_notif(st, args, tg):
    if len(args) != 2 or args[0] not in ("on", "off") or args[1] != "bazaar":
        return [reply(rej("Format: notif <on/off> bazaar", tips="💡 Tips: contoh <b>notif on bazaar</b>."))]
    st["wanderer_notify"] = args[0] == "on"
    status = "Aktif" if st.get("wanderer_notify") else "Nonaktif"
    body = blk("🔔", "Notifikasi Wanderer", ["Status: %s" % status])
    tip = ("💡 Tips: matikan dengan <b>notif off bazaar</b>." if st.get("wanderer_notify")
           else "💡 Tips: aktifkan dengan <b>notif on bazaar</b>.")
    return [reply(frame("Bazaar", body, tip, icon="🎪"))]


def bazaar_view(st):
    stock = bazaar_stock(st)
    if stock is None:
        body = blk("⛔", "Wanderer belum datang", [("🎪 Jadwal:", ["🕐 Muncul 5-8 kali sehari", "⏱️ Tiap kedatangan hanya 5 menit"])])
        return reply(frame("Bazaar", body, "💡 Tips: aktifkan kabar kedatangan dengan <b>notif on bazaar</b>.", icon="🎪"))
    rows = []
    for sx in stock:
        item = sx["item"]
        price = bazaar_price(item)
        bought = st["bazaar_limits"].get(item, 0)
        limit = BAZAAR_LIMIT[sx["stock_rarity"]]
        lbl = item_label(item + ":rare") if item in EQUIPMENT else item_label(item)
        detail = ["🛒 Sisa beli hari ini: %d/%d" % (max(0, limit - bought), limit)]
        if item in WISP_FOOD:
            detail.insert(0, "✨ Pulihkan %d%% HP maks" % WISP_FOOD_EFFECT[item][0])
        elif item in TONICS:
            detail.insert(0, "✨ %s · %d battle" % (TONICS[item][4], TONIC_BATTLES))
        rows.append(("%s · %d G" % (entity_name(shop_icon(item), lbl), price), detail))
    body = blocks(gold_block(st), blk("🎪", "Stok Wanderer", rows))
    tips = "💡 Tips: beli dengan <b>bazaar buy %s 2</b>, batas beli reset 00:00 WIB." % typed_name(stock[0]["item"])
    return reply(frame("Bazaar", body, tips, icon="🎪"))

def bazaar_buy(st, args):
    BT = "💡 Tips: lihat stok dengan <b>bazaar</b>."
    stock = bazaar_stock(st)
    if stock is None:
        return [reply(frame("Bazaar", blk("⚠️", "Wanderer belum datang", ["🎪 Stok hanya tersedia saat Wanderer hadir."]), icon="🎪"))]
    if not args:
        return [reply(rej("Format: bazaar buy <item> <jumlah>", tips="💡 Tips: contoh <b>bazaar buy bite 2</b>."))]
    item = item_key(args[0])
    qty = int(args[1]) if len(args) > 1 and args[1].isdigit() else 1
    entry = next((sx for sx in stock if sx["item"] == item), None)
    if not entry:
        return [reply(reject_styled("%s tidak ada di stok saat ini" % game_item(item), tips=BT))]
    limit = BAZAAR_LIMIT[entry["stock_rarity"]]
    bought = st["bazaar_limits"].get(item, 0)
    if bought + qty > limit:
        return [reply(rej("Batas beli tercapai", [("%s · sudah beli %d/%d hari ini" % (game_item(item), bought, limit), ["Reset 00:00 WIB"])], BT))]
    price = bazaar_price(item) * qty
    if st["gold"] < price:
        return [reply(rej("Gold kurang", money_rows(price, st["gold"]), "💡 Tips: ambil hadiah dengan <b>daily</b>."))]
    add_gold(st, -price)
    st["bazaar_limits"][item] = bought + qty
    if item in BUNDLES:
        _bn, _bp, mat, n = BUNDLES[item]
        bag_add(st, mat, n * qty)
    elif item in EQUIPMENT:
        bag_add(st, item + ":rare", qty)
    else:
        bag_add(st, item, qty)
    lbl = item_label(item + ":rare") if item in EQUIPMENT else item_label(item)
    return [reply(frame("Bazaar", blk("✅", "Pembelian berhasil", ["%s ×%d" % (entity_name(shop_icon(item), lbl), qty), "💰 Total: %d G" % price]),
                        BT, icon="🎪"))]

def cmd_sell(st, args, tg):
    BT = "💡 Tips: lihat bahanmu dengan <b>bag 4</b>."
    if len(args) < 1:
        rows = ["%s <b>%s</b>: %d G" % (MAT_EMOJI[k], MATERIALS[k][0], MATERIALS[k][2]) for k in ("herbal", "bahanmentah", "kayu", "batu", "essence")]
        rows.append("📦 Item khas lokasi: lihat <b>bag 4</b>")
        body = blk("⚠️", "Format: sell &lt;bahan&gt; &lt;jumlah&gt;") + "\\n" + blk("💰", "Harga beli NPC", rows)
        return [reply(frame("Jual", body, "💡 Tips: contoh <b>sell kayu 4</b>, tanpa jumlah berarti semua yang kamu punya.", icon="💰"))]
    item = args[0]
    requested = None
    if len(args) > 1:
        if len(args) != 2 or not args[1].isascii() or not args[1].isdecimal():
            return [reply(rej("Jumlah jual tidak valid", ["📦 Masukkan jumlah dalam angka."], BT))]
        try:
            requested = int(args[1])
        except ValueError:
            return [reply(rej("Jumlah jual tidak valid", ["📦 Masukkan jumlah dalam angka."], BT))]
        if requested <= 0:
            return [reply(rej("Jumlah jual tidak valid", ["📦 Jumlah minimal 1."], BT))]
    if item not in MATERIALS and item not in KHAS:
        return [reply(rej("Bukan bahan yang dibeli NPC",
                          ["📦 NPC hanya membeli bahan (kayu, herbal, wildhide, batu, essence) dan item khas lokasi"], BT))]
    have = st["bag"].get(item, 0)
    qty = have if requested is None else min(requested, have)
    if qty <= 0:
        return [reply(reject_styled("%s tidak ada di Bag" % game_item(item), tips=BT))]
    g = (MATERIALS[item][2] if item in MATERIALS else KHAS[item][3]) * qty
    ic = MAT_EMOJI.get(item) or (KHAS[item][1] if item in KHAS else "📦")
    if qty == have or confirmation_pending_execution():
        action = ["sell", item] if requested is None else ["sell", item, args[1]]
        pending = confirm_action(
            st, action, [item, qty, g], "Jual", "💰", "penjualan bahan ini",
            ["%s ×%d" % (game_item(item, ic), qty), "💰 Diterima: +%d G" % g],
        )
        if pending is not None:
            return pending
    bag_take(st, item, qty)
    add_gold(st, g)
    return [reply(frame("Jual", blk("✅", "Penjualan berhasil", ["%s ×%d" % (game_item(item, ic), qty), "💰 Diterima: +%d G" % g]),
                        "💡 Tips: lihat sisa bahan dengan <b>bag 4</b>.", icon="💰"))]

def cmd_equip(st, args, tg):
    if len(args) < 2:
        return [reply(rej("Format: equip <id wisp> <item>", tips="💡 Tips: contoh <b>equip 3 woolcollar</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    item = args[1]
    rarity = args[2] if len(args) > 2 and args[2] in EQUIP_PRICE else None
    if item not in EQUIP_ALL:
        return [reply(rej("Equipment tidak dikenal", tips="💡 Tips: lihat equipment di tasmu dengan <b>equipment</b>."))]
    found = None
    for k in list(st["bag"].keys()):
        if k.startswith(item + ":") and st["bag"][k] > 0:
            if rarity is None or k == item + ":" + rarity:
                found = k
                break
    if not found:
        return [reply(reject_styled("%s tidak ada di Bag" % game_item(item),
                          tips="💡 Tips: Beli di <b>armory</b> atau craft di Workbench."))]
    rar = found.split(":")[1]
    slot = EQUIP_ALL[item][1]
    if slot in w["equip"] and w["equip"][slot]:
        old = w["equip"][slot]
        bag_add(st, old["item"] + ":" + old["rarity"], 1)
    w["equip"][slot] = {"item": item, "rarity": rar}
    bag_take(st, found, 1)
    body = blk("✅", "Equipment terpasang", [(nm_id(w), ["%s · %s" % (equipment_name(item, rar), rarity_icon(rar))])])
    return [reply(frame("Equip", body, "💡 Tips: lihat equipment Wisp dengan <b>wispinfo %d</b>, atau lepas dengan <b>unequip %d %s</b>." % (w["id"], w["id"], slot), icon="🛡️"))]

def cmd_unequip(st, args, tg):
    if len(args) < 2:
        return [reply(rej("Format: unequip <id wisp> <slot>", tips="💡 Tips: contoh <b>unequip 3 collar</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    slot = args[1]
    e = w.get("equip", {}).get(slot)
    if not e:
        return [reply(rej("Slot %s kosong" % SLOT_TITLE.get(slot, slot), tips="💡 Tips: lihat equipment Wisp dengan <b>wispinfo %d</b>." % w["id"]))]
    bag_add(st, e["item"] + ":" + e["rarity"], 1)
    w["equip"][slot] = None
    body = blk("✅", "Equipment dilepas", [(nm_id(w), ["%s · %s" %
                (equipment_name(e["item"], e["rarity"]), rarity_icon(e["rarity"]))]), "🎒 Kembali ke Bag"])
    return [reply(frame("Equip", body, "💡 Tips: pasang lagi dengan <b>equip %d %s</b>." % (w["id"], e["item"]), icon="🛡️"))]

def cmd_use(st, args, tg):
    BAGT = "💡 Tips: cek isi tas dengan <b>bag</b>."
    if not args:
        return [reply(rej("Format: use <item>", tips="💡 Tips: contoh <b>use zest</b>."))]
    item = args[0]
    if item in PLAYER_FOOD:
        if st["bag"].get(item, 0) <= 0:
            return [reply(reject_styled("%s tidak ada di Bag" % game_item(item), tips="💡 Tips: beli di <b>tavern</b>."))]
        bag_take(st, item, 1)
        nm_, _p, stam, em = PLAYER_FOOD[item]
        st["stamina"] = min(20, st["stamina"] + stam)
        body = blk(em, "Kamu makan %s" % nm_, [("⚡ Stamina:", ["⚡ +%d" % stam, "🔋 Sekarang %d/20" % st["stamina"]])])
        return [reply(frame("Makan", body, "💡 Tips: jelajah dengan <b>explore &lt;lokasi&gt;</b> (1 stamina).", icon="🍽️"))]
    if item == "lantern":
        if not bag_take(st, "lantern", 1):
            return [reply(rej("Lantern tidak ada di Bag", tips=BAGT))]
        st["lantern_ts"] = now() + 3600
        body = blk("🏮", "Lantern menyala", ["⏱️ Durasi: 1 jam", ("✨ Efek:", ["🌙 Peluang Legendary malam hari x2"])])
        return [reply(frame("Lantern", body, "💡 Tips: jelajah di malam hari dengan <b>explore &lt;lokasi&gt;</b>.", icon="🏮"))]
    if item == "oldmap":
        if st.get("ruins_open"):
            return [reply(rej("Forgotten Ruins sudah terbuka", tips="💡 Tips: jelajah dengan <b>explore ruins</b>."))]
        if st["lv"] < 15:
            return [reply(rej("Butuh Tamer Lv15 untuk membaca Old Map", tips="💡 Tips: lihat levelmu dengan <b>profile</b>."))]
        if not bag_take(st, "oldmap", 1):
            return [reply(rej("Old Map tidak ada di Bag", tips=BAGT))]
        st["ruins_open"] = True
        body = blk("🗺️", "Forgotten Ruins terbuka", [("✨ Efek:", ["🏛️ Terbuka permanen"])])
        return [reply(frame("Old Map", body, "💡 Tips: jelajah dengan <b>explore ruins</b>.", icon="🗺️"))]
    if item == "riftcompass":
        if not bag_take(st, "riftcompass", 1):
            return [reply(rej("Rift Compass tidak ada di Bag", tips=BAGT))]
        st["compass"] = True
        body = blk("🧭", "Rift Compass aktif", [("✨ Explore berikutnya:", ["🐾 Pasti ketemu Wisp liar", "🌟 Rarity naik 1 tingkat", "✨ Shiny x5"])])
        return [reply(frame("Rift Compass", body, "💡 Tips: pakai sekarang dengan <b>explore &lt;lokasi&gt;</b>.", icon="🧭"))]
    return [reply(rej("Item itu tidak bisa dipakai langsung", tips="💡 Tips: makanan Wisp diberikan dengan <b>give &lt;id&gt; &lt;item&gt;</b>."))]

def cmd_give(st, args, tg):
    if len(args) < 2:
        return [reply(rej("Format: give <id wisp> <item>", tips="💡 Tips: contoh <b>give 3 bite</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    item = item_key(args[1])
    name = wisp_name(w)
    label = consumable_name(item, shop_icon(item))
    if st["bag"].get(item, 0) <= 0:
        return [reply(reject_styled("%s tidak ada di tas" % label,
                                    tips="💡 Tips: cek isi tas dengan <b>bag</b>."))]
    CT = "💡 Tips: cek kondisi Wisp dengan <b>wispinfo %d</b>." % w["id"]
    if item in LEGACY_TONIC_LABELS:
        return [reply(reject_styled("%s belum bisa digunakan" % label, tips=CT,
                                    rows=["Item tetap tersimpan di tas."]))]
    if item in TONICS:
        current = active_tonic(w)
        if current:
            return [reply(reject_styled("%s masih punya efek %s" % (name, consumable_name(current["item"])),
                                        tips=CT, rows=["⚔️ Sisa: %d battle" % current["battles"],
                                                       "%s tidak terpakai." % label]))]
        bag_take(st, item, 1)
        w["tonic"] = {"item": item, "battles": TONIC_BATTLES}
        body = blk(None, "%s minum %s" % (name, label), [("✨ <b>Efek</b>", [
            TONICS[item][4], "⚔️ Berlaku untuk %d battle berikutnya" % TONIC_BATTLES])], styled_title=True)
        return [reply(frame("Tonic", body, "💡 Tips: cek sisa efek dengan <b>wispinfo %d</b>." % w["id"], icon="🧪"))]
    if item in WISP_FOOD:
        bag_take(st, item, 1)
        eff = feed_wisp(st, w, item)
        msgs = quest_progress(st, "feed")
        body = blk(None, "%s makan %s" % (name, label), [("✨ <b>Efek</b>", eff)], styled_title=True)
        return [reply(frame("Makan", join_msgs(body, msgs), CT, icon="🍽️"))]
    if item in CARE:
        bag_take(st, item, 1)
        if item == "wicker":
            n = random.randint(5, 15)
            gain_aff(st, w, n)
            w["mood"] = min(100, w["mood"] + 12)
            eff = ["💞 +%d affection" % n, "😊 +12 mood"]
        elif item == "plush":
            w["mood"] = min(100, w["mood"] + 15)
            eff = ["😊 +15 mood"]
        else:
            gain_aff(st, w, 5)
            w["mood"] = min(100, w["mood"] + 4)
            eff = ["💞 +5 affection", "😊 +4 mood"]
        body = blk(None, "%s memakai %s" % (name, label), [("✨ <b>Efek</b>", eff)], styled_title=True)
        return [reply(frame("Perawatan", body, CT, icon="🧸"))]
    if item.startswith("huedrop_"):
        el = item.split("_", 1)[1]
        if el not in ELEM_EMOJI:
            return [reply(rej("Elemen Hue Drop tidak dikenal", tips=CT))]
        if el in wisp_base_elems(w):
            return [reply(rej("Wisp sudah punya elemen dasar %s" % el.capitalize(),
                              ["🌈 Hue Drop tidak terpakai."], CT))]
        if wisp_hue_elem(w) == el:
            return [reply(rej("Hue Drop %s masih aktif" % el.capitalize(),
                              ["🌈 Hue Drop tidak terpakai."], CT))]
        bag_take(st, item, 1)
        w["hue_elem"] = el
        w["hue_until"] = now() + 7200
        body = blk(None, "%s memakai %s" % (name, game_item(item)), [("✨ <b>Efek</b>", [
            "Tambahan %s selama 2 jam; elemen dasar tetap." % element_name(el)])], styled_title=True)
        return [reply(frame("Hue Drop", body, CT, icon="🌈"))]
    return [reply(rej("Item itu tidak bisa diberikan ke Wisp", tips="💡 Tips: cek isi tas dengan <b>bag</b>."))]
`,"cmds_world.py":`# World commands: explore/battle/orb/flee/rune/reroll
import random
import re as _re
from engine import *
from gamedata import *

def wild_level(st):
    # v1.13: level musuh mengikuti level Wisp aktif (+-1, min 1, maks 50)
    w = active_wisp(st)
    base = w["lv"] if w else st["lv"]
    return max(1, min(50, base + random.choice([-1, 0, 1])))

def roll_wild(st, lockey):
    # returns dexnum
    bumped = st.pop("_compass_active", False)
    # legendary check first
    for dexnum, (loc, minlv, period, chance) in LEG_WILD.items():
        if loc != lockey or st["lv"] < minlv:
            continue
        if period == "night" and not is_night():
            continue
        if period == "day" and is_night():
            continue
        c = chance
        if period == "night" and now() < st.get("lantern_ts", 0):
            c *= 2
        if random.random() < c:
            return dexnum
    table = location_table(lockey)
    roll = random.uniform(0, sum(w for _, w, _ in table))
    acc = 0
    rarity, pool = table[0][0], table[0][2]
    for r, w, p in table:
        acc += w
        if roll <= acc:
            rarity, pool = r, p
            break
    if bumped:
        rarity = RARITY_UP.get(rarity, rarity)
        if rarity == "legendary":
            legs = legendary_wild_any(lockey, st)
            if legs:
                return random.choice(legs)
            rarity = "epic"
        pool = [n for n, (_, _, _, r) in SPECIES.items() if r == rarity and n not in BREEDING_ONLY
                and n in [x for _r, _w, pp in table for x in pp]] or [n for n, (_, _, _, r) in SPECIES.items()
                if r == rarity and n not in BREEDING_ONLY]
    return random.choice(pool)

def legendary_wild_any(lockey, st):
    out = []
    for dexnum, (loc, minlv, period, chance) in LEG_WILD.items():
        if loc == lockey and st["lv"] >= minlv:
            if period == "any" or (period == "night" and is_night()) or (period == "day" and not is_night()):
                out.append(dexnum)
    return out

def delayed(r):
    """Tandai balasan agar dikirim bot setelah animasi typing + jeda acak (pesan ke-2 explore)."""
    r["delay"] = EXPLORE_DELAY
    return r

def explore_buttons(st):
    """Tombol lokasi yang sudah terbuka, maks 3 per baris. Lokasi terkunci tidak muncul."""
    btns = [(EXPLORE_BTN[key], "cmd:explore %s" % key) for key in LOCATIONS
            if key in EXPLORE_BTN and (key in st["locations"] or (key == "ruins" and st.get("ruins_open")))]
    return [btns[i:i + 3] for i in range(0, len(btns), 3)]

# Variasi redaksi dipilih setelah hasil jelajah; jangan gunakan RNG gameplay.
_LOOT_FLAVOR = {
    "meadow": ("Kamu menyibak rumput yang masih basah.", "Cahaya menyelinap di sela bunga liar."),
    "ember": ("Abu tipis menutupi batu hitam di tepi kawah.", "Hembusan hangat menyibak lapisan abu."),
    "forest": ("Daun kering menumpuk di rongga akar pohon tua.", "Kamu berhenti di bawah naungan pakis."),
    "shore": ("Air surut memperlihatkan lekukan pasir basah.", "Kamu membalik sepotong kayu apung di tepi air."),
    "cave": ("Tetes air jatuh dari langit-langit gua.", "Bunyi langkahmu bergema sampai lorong buntu."),
    "ridge": ("Angin di punggung bukit menyibak rumput pendek.", "Cahaya menyentuh penanda jalan di punggung bukit."),
    "ruins": ("Kamu menyapu debu dari ambang pintu batu.", "Akar-akar tua membelah ubin di depanmu."),
}
_EMPTY_FLAVOR = {
    "meadow": "Sehelai daun melintas di jalan. Selain itu, tak ada yang kamu bawa pulang.",
    "ember": "Angin membawa abu melintasi lereng. Kali ini jalurnya sepi.",
    "forest": "Kamu mengikuti jejak kecil sampai ke semak, tapi jejaknya hilang di sana.",
    "shore": "Kamu menyusuri garis air sampai ombak menghapus jejak kakimu. Kali ini, tak ada yang dibawa pulang.",
    "cave": "Tetesan air tetap terdengar setelah langkahmu berhenti. Lorongnya kosong.",
    "ridge": "Yang terdengar cuma rumput bergesekan. Kali ini tasmu tetap seperti semula.",
    "ruins": "Kamu mengintip di balik pilar, tapi yang tersisa hanya debu.",
}

def loot_view(key, title, narrative, rows, *, found=True):
    intro = "" if not found else random.SystemRandom().choice(_LOOT_FLAVOR[key]) + " "
    return blocks(blk("✅" if found else "🍃", title),
                  intro + narrative, "\\n".join(L2 + row for row in rows))

def cmd_explore(st, args, tg):
    if not args:
        opn, lck = [], []
        available = []
        for key, (disp, lvl) in LOCATIONS.items():
            is_open = key in st["locations"] or (key == "ruins" and st.get("ruins_open"))
            if key == "ruins" and not st.get("ruins_open"):
                continue
            if is_open:
                opn.append(location_name(key))
                available.append([(disp, "cmd:explore %s" % key)])
            else:
                lck.append("%s · Lv%d" % (location_name(key), lvl))
        body = blocks(blk("📍", "Terbuka", opn), blk("🔒", "Terkunci", lck) if lck else None)
        return [reply(frame("Explore", body,
                            "💡 Tips: mulai jelajah dengan <b>explore meadow</b>.", icon="🗺️"), available)]

    lockey = args[0]
    if lockey not in LOCATIONS:
        return [reply(reject("<i>Lokasi tidak dikenal.</i>",
                             "💡 <i>Tips: Lihat lokasi dengan</i> <b><i>explore</i></b><i>.</i>"))]
    disp, lvl = LOCATIONS[lockey]
    if lockey == "ruins" and not st.get("ruins_open"):
        return [reply(reject("<i>Forgotten Ruins masih tersembunyi.</i>",
                             "💡 <i>Tips: Buka dengan</i> <b><i>use oldmap</i></b> <i>(Old Map dari Bazaar).</i>"))]
    if st["lv"] < lvl:
        return [reply(reject("<i>Butuh Tamer Lv%d untuk ke %s.</i>" % (lvl, disp)))]
    if st["stamina"] <= 0:
        return [reply(reject("Stamina habis", "💡 Tips: tunggu stamina pulih sebelum jelajah lagi.",
                             ["⚡ Stamina: 0/20", "⏳ Pulih 1 stamina setiap 5 menit"]))]
    if st.get("pending"):
        if st["pending"].get("beaten"):
            return [reply(reject("<i>Wisp liar yang melemah masih di depanmu.</i>",
                                 "💡 <i>Tips: Tangkap dengan</i> <b><i>orb clay</i></b> <i>atau</i> <b><i>orb aura</i></b><i>, atau pergi dengan</i> <b><i>flee</i></b><i>.</i>"))]
        return [reply(reject("<i>Selesaikan dulu pertemuan dengan Wisp liar ini.</i>",
                             "💡 <i>Tips: Pilih</i> <b><i>battle</i></b><i>,</i> <b><i>orb aura</i></b><i>, atau</i> <b><i>flee</i></b><i>.</i>"))]
    st["stamina"] -= 1
    msgs = []
    msgs += gain_tamer_exp(st, 5)
    w = active_wisp(st)
    if w:
        msgs += gain_wisp_exp(w, 6 + w["lv"] // 2)
    msgs += quest_progress(st, "explore")
    compass = st.get("compass", False)
    if compass:
        st["compass"] = False
        st["_compass_active"] = True
        result = "wild"
    else:
        result = random.choices(["wild", "gold", "orb", "bite", "bahan", "zonk"],
                                weights=[15, 20, 13, 13, 20, 20])[0]
    shiny_rate = 0.002 * (5 if st.get("_compass_active") else 1)
    wait_msg = random.choice(EXPLORE_WAIT[lockey])
    if result == "wild":
        dexnum = roll_wild(st, lockey)
        lvl2 = wild_level(st)
        name, emoji, el, rar = SPECIES[dexnum]
        hp, atk = wisp_stats(rar, lvl2)
        shiny = random.random() < shiny_rate
        st["pending"] = {"type": "wild", "dex": dexnum, "lv": lvl2, "hp": hp, "hpmax": hp, "shiny": shiny,
                         "runes": None, "rune": None, "rerolled": False, "log": []}
        body = blk("👀", "Wisp liar muncul!", [
            ("%s · %s%s" % (entity_name(emoji, name), rarity_icon(rar), " ✨" if shiny else ""),
             ["%s · Lv%d" % (element_name(el), lvl2), "❤️ HP: %d/%d · ⚔️ ATK: %d" % (hp, hp, atk)]),
            "✨ EXP Tamer +5"])
        tips = "💡 Tips: mulai pertarungan dengan <b>battle</b>."

        kb = [[("⚔️ Battle", "cmd:battle"), ("🔮 Orb", "cmd:orbmenu"), ("🏃 Flee", "cmd:flee")]]
        body = join_msgs(body, msgs)
        return [reply(wait_msg), delayed(reply(frame(disp, body, tips, icon=LOCATION_ICONS[lockey]), kb))]
    st.pop("_compass_active", None)
    EXPT = "✨ EXP Tamer +5"
    again = "lanjut jelajah dengan <b>explore %s</b>" % lockey
    if result == "gold":
        g = random.randint(*GOLD_EXPLORE)
        add_gold(st, g)
        body = loot_view(lockey, "Berhasil!", "Kamu memungut <b>%d G</b>." % g, [EXPT])
        tips = "💡 Tips: %s, atau cek isi tas dengan <b>bag</b>." % again
    elif result == "orb":
        if lockey in LOC_ORB and random.random() < 0.25:
            k = random.choice(LOC_ORB[lockey])
        else:
            k = random.choice(["clayorb", "clayorb", "clayorb", "silverorb"])
        bag_add(st, k, 1)
        body = loot_view(lockey, "Berhasil!", "Terselip %s ×1." % game_item(k), [EXPT])
        tips = "💡 Tips: lihat isi tas dengan <b>bag</b>, atau %s." % again
    elif result == "bite":
        bag_add(st, "bite", 1)
        body = loot_view(lockey, "Berhasil!", "Kamu membawa pulang %s ×1." % game_item("bite"), [EXPT])
        tips = "💡 Tips: lihat isi tas dengan <b>bag</b>, atau %s." % again
    elif result == "bahan":
        khas = None
        for kk, kp, kmin, kmax in KHAS_LOC.get(lockey, []):
            if random.random() < kp:
                khas = (kk, random.randint(kmin, kmax))
                break
        if khas:
            kk, n = khas
            kn, ke, kr, kprice = KHAS[kk]
            bag_add(st, kk, n)
            msgs += quest_progress(st, "gather", n)
            body = loot_view(lockey, "Berhasil!", "Kamu menemukan %s ×%d · %s." %
                             (game_item(kk), n, rarity_icon(kr)),
                             ["💰 Nilai jual: %d G per item" % kprice, EXPT])

            tips = "💡 Tips: lihat isi tas dengan <b>bag 4</b>, atau jual ke NPC dengan <b>sell %s %d</b>." % (typed_name(kk), n)
        else:
            qmin, qmax = MAT_QTY_RUINS if lockey == "ruins" else MAT_QTY
            n = random.randint(qmin, qmax)
            keys = list(MATERIALS.keys())
            weights = [MATERIALS[k][1] for k in keys]
            k = random.choices(keys, weights=weights)[0]
            bag_add(st, k, n)
            msgs += quest_progress(st, "gather", n)
            body = loot_view(lockey, "Berhasil!", "Kamu mengumpulkan %s ×%d." % (game_item(k), n),
                             ["💰 Nilai jual: %d G per item" % MATERIALS[k][2], EXPT])

            tips = "💡 Tips: lihat isi tas dengan <b>bag</b>, atau jual ke NPC dengan <b>sell %s %d</b>." % (typed_name(k), n)
    else:
        body = loot_view(lockey, "Belum ada temuan", _EMPTY_FLAVOR[lockey], [EXPT], found=False)
        tips = "💡 Tips: coba lagi dengan <b>explore %s</b>." % lockey
    body = join_msgs(body, msgs)
    return [reply(wait_msg), delayed(reply(frame(disp, body, tips, icon=LOCATION_ICONS[lockey]), explore_buttons(st)))]

NOWILD = "Tidak ada Wisp liar di depanmu"
NOWILD_TIP = "💡 Tips: cari Wisp liar dengan <b>explore &lt;lokasi&gt;</b>."
STRIKE_TIP = "💡 Tips: tangkap dengan <b>orb clay</b> atau <b>orb aura</b>, atau pergi dengan <b>flee</b>."

def cmd_orbmenu(st, args, tg):
    if wisp_capacity_full(st):
        return [reply(wisp_capacity_rejection(st))]
    if not st.get("pending"):
        return [reply(rej(NOWILD, tips=NOWILD_TIP))]
    kb = [[("⚪ Clay", "cmd:orb clay"), ("⚪ Silver", "cmd:orb silver"), ("🟡 Gold", "cmd:orb gold")],
          [("✨ Aura (elemen)", "cmd:orb aura")]]
    p = st["pending"]
    name, emoji, _, rar = SPECIES[p["dex"]]
    return [reply(frame("Orb", blk("🔮", "<b>Pilih Orb untuk</b> %s" % entity_name(emoji, name),
                                 ["⭐ Lv%d · %s" % (p["lv"], rarity_icon(rar))], styled_title=True),
                        "💡 Tips: lempar dengan <b>orb clay</b>.", icon="🔮"), kb)]

def cmd_flee(st, args, tg):
    if not st.get("pending"):
        return [reply(rej(NOWILD, tips=NOWILD_TIP))]
    name, emoji, _, _ = SPECIES[st["pending"]["dex"]]
    st["pending"] = None
    return [reply(frame("Kabur", blk("🏃", "Kamu mundur", ["%s kembali ke semak." % entity_name(emoji, name)]),
                        "💡 Tips: jelajah lagi dengan <b>explore meadow</b>.", icon="🏃"))]

def cmd_orb(st, args, tg):
    if wisp_capacity_full(st):
        return [reply(wisp_capacity_rejection(st))]
    p = st.get("pending")
    if not p:
        return [reply(rej(NOWILD, tips=NOWILD_TIP))]
    kind = args[0] if args else ""
    dexnum = p["dex"]
    name, emoji, el, rar = SPECIES[dexnum]
    if kind == "aura":
        key = el + "orb"
        if st["bag"].get(key, 0) <= 0:
            return [reply(rej("Tidak ada Orb elemen yang cocok",
                              tips="💡 Tips: pakai <b>orb clay</b>, <b>orb silver</b>, atau <b>orb gold</b>."))]
    else:
        key = {"clay": "clayorb", "silver": "silverorb", "gold": "goldorb"}.get(kind)
        if not key:
            return [reply(rej("Jenis Orb tidak dikenal",
                              tips="💡 Tips: pilih <b>orb clay</b>, <b>orb silver</b>, <b>orb gold</b>, atau <b>orb aura</b>."))]
    if st["bag"].get(key, 0) <= 0:
        return [reply(rej("%s habis" % item_label(key), tips="💡 Tips: beli Orb di <b>forge</b> atau Bazaar."))]
    orname, _price, multo, elemneed = ORBS[key]
    if elemneed and elemneed != el:
        return [reply(rej("%s hanya cocok untuk Wisp elemen %s" % (orname, elemneed.capitalize()),
                          tips="💡 Tips: pakai <b>orb clay</b>, <b>orb silver</b>, atau <b>orb gold</b>."))]
    bag_take(st, key, 1)
    lost = 1.0 - (p["hp"] / p["hpmax"]) if p["hpmax"] else 0
    chance = min(0.95, CATCH_BASE[rar] * multo * (1 + 0.5 * lost))
    if random.random() < chance:
        st["pending"] = None
        w = wisp_new(st, dexnum, min(p["lv"], CATCH_LV_CAP), aff=20, mood=60, shiny=p.get("shiny", False))
        if dexnum not in st["dex"]:
            st["dex"].append(dexnum)
        msgs = quest_progress(st, "catch") + check_badges(st, caught_wild=True)
        shiny = " ✨" if w.get("shiny") else ""
        body = blk("🎉", "Wisp tertangkap!", [
            ("%s · %s%s" % (wisp_name(w), rarity_icon(rar), shiny),
             ["⭐ Lv%d" % w["lv"], "🆔 #%d" % w["id"]])])
        body = join_msgs(body, msgs)
        return [reply(frame("Tangkap", body,
                            "💡 Tips: lihat Wisp barumu dengan <b>wispinfo %d</b>." % w["id"], icon="🔮"))]
    st["pending"] = None
    body = blk("💨", "%s lepas!" % entity_name(emoji, name),
               ["%s ×1 terpakai." % game_item(key), "🌫️ Pertemuan selesai."], styled_title=True)
    return [reply(frame("Tangkap", body, "💡 Tips: cari Wisp liar lagi dengan <b>explore meadow</b>.", icon="🔮"))]

def battle_wisp_rejection(st, w):
    if w is None:
        return rej("Tidak ada Wisp aktif", ["🐾 Battle membutuhkan Wisp aktif di slot 1."],
                   "💡 Tips: isi slot aktif dengan <b>team 1 &lt;id&gt;</b>.")
    if breeding_parent(st, w["id"]):
        return rej("Wisp aktif sedang breeding", tips="💡 Tips: tunggu Link Egg menetas atau pilih Wisp lain.")
    if w["hp"] <= 0:
        return reject_styled("%s pingsan" % wisp_name(w),
                             tips="💡 Tips: beri makanan dengan <b>give %d bite</b> atau pilih <b>rest</b>." % w["id"])
    return None

def cmd_battle(st, args, tg):
    p = st.get("pending")
    if not p:
        return [reply(rej(NOWILD, tips=NOWILD_TIP))]
    w = active_wisp(st)
    reason = battle_wisp_rejection(st, w)
    if reason:
        return [reply(reason)]
    if w.get("resting"):
        w["resting"] = False
    if p.get("beaten"):
        return [reply(rej("%s sudah melemah" % SPECIES[p["dex"]][0], ["⚔️ Battle-nya sudah selesai"], STRIKE_TIP))]
    if not p.get("runes"):
        el = dex_of(w)[2]
        p["runes"] = random.sample(["might", "swift", "lucky", "heal", el], 3)
        return rune_view(p, include_reroll_button=True)

    return [reply(rej("Pilih Rune dulu", tips="💡 Tips: pilih dengan <b>rune 1</b>, <b>rune 2</b>, atau <b>rune 3</b>."))]

def cmd_reroll(st, args, tg):
    p = st.get("pending")
    if not p or not p.get("runes"):
        return [reply(rej("Tidak ada Rune untuk di-reroll", tips="💡 Tips: mulai dengan <b>battle</b>."))]
    if p.get("beaten"):
        return [reply(rej("Battle sudah selesai", ["💫 Wisp liar melemah di depanmu"], STRIKE_TIP))]
    w = active_wisp(st)
    reason = battle_wisp_rejection(st, w)
    if reason:
        return [reply(reason)]
    if p.get("rerolled"):
        if st["gold"] < 50:
            return [reply(rej("Gold kurang", money_rows(50, st["gold"]),
                              "💡 Tips: ambil hadiah dengan <b>daily</b>, atau pilih Rune dengan <b>rune 1</b>."))]
        add_gold(st, -50)
    p["rerolled"] = True
    el = dex_of(w)[2]
    p["runes"] = random.sample(["might", "swift", "lucky", "heal", el], 3)
    return rune_view(p)

def rune_view(p, include_reroll_button=False):
    rows = []
    for i, rk in enumerate(p["runes"]):
        name, description = RUNES[rk]
        if rk in ("lucky", "dusk"):
            description = "Crit +%d poin persentase" % (10 if rk == "lucky" else 15)
        elif rk == "heal":
            description = "Pulih 3% HP tiap ronde"
        elif rk == "swift":
            description = "Serang duluan"
        rows.append(("<b>[ %d ]</b> %s" % (i + 1, entity_name(RUNE_EMOJI[rk], name)), [description]))
    rows.append(("🔄 <b>Reroll</b>", ["50 G" if p.get("rerolled") else "Gratis"]))
    kb = [[("%s %s" % (RUNE_EMOJI[rk], RUNES[rk][0]), "cmd:rune %d" % (i + 1))
           for i, rk in enumerate(p["runes"])]]
    if include_reroll_button:
        kb.append([("🔄 Reroll", "cmd:reroll")])
    return [reply(frame("Rune", blk("🎲", "Pilih 1 Rune", rows),
                        "💡 Tips: pilih dengan <b>rune 1</b>, <b>rune 2</b>, atau <b>rune 3</b>.", icon="🎲"), kb)]

def cmd_rune(st, args, tg):
    p = st.get("pending")
    if not p or not p.get("runes"):
        return [reply(rej("Tidak ada pilihan Rune yang aktif", tips="💡 Tips: mulai dengan <b>battle</b>."))]
    if p.get("beaten"):
        return [reply(rej("Battle sudah selesai", ["💫 Wisp liar melemah di depanmu"], STRIKE_TIP))]
    idx = int(args[0]) if args and args[0].isdigit() else 0
    if not (1 <= idx <= 3):
        return [reply(rej("Pilih rune 1, rune 2, atau rune 3", tips="💡 Tips: contoh <b>rune 1</b>."))]
    reason = battle_wisp_rejection(st, active_wisp(st))
    if reason:
        return [reply(reason)]
    p["rune"] = p["runes"][idx - 1]
    return run_battle(st)

def equip_bonuses(w):
    # Aggregate bonuses from all equipped items.
    b = {"hp_pct": 0.0, "atk_pct": 0.0, "crit_pct": 0.0, "regen_pct": 0.0, "dr_pct": 0.0, "first": False}
    elems = {}
    for slot, e in w.get("equip", {}).items():
        if not e:
            continue
        key = e["item"]
        m = EQUIP_MULT[e["rarity"]]
        name, slotname, setel = EQUIP_ALL[key]
        if setel:
            elems[setel] = elems.get(setel, 0) + 1
        if key == "woolcollar": b["hp_pct"] += 3 * m
        elif key == "thorncollar": b["atk_pct"] += 2 * m
        elif key == "mooncollar": b["crit_pct"] += 2 * m
        elif key == "frostcollar": b["dr_pct"] += 2 * m
        elif key == "heartcollar": b["regen_pct"] += 1 * m
        elif key == "reedanklet": b["hp_pct"] += 2 * m
        elif key == "dewanklet": b["regen_pct"] += 1 * m
        elif key == "springanklet": b["atk_pct"] += 2 * m
        elif key == "dashanklet": b["first"] = True; b["hp_pct"] += 1 * m
        elif key == "anchoranklet": b["hp_pct"] += 1 * m
        elif key == "sigil": b["atk_pct"] += 1 * m; b["hp_pct"] += 1 * m
        elif key == "inferno": b["atk_pct"] += 24 + (8 if "ember" in wisp_elem(w) else 0)
        elif key == "maelstrom": b["hp_pct"] += 24 + (8 if "tide" in wisp_elem(w) else 0)
        elif key == "kyorileaf": b["regen_pct"] += 6 + (2 if "bloom" in wisp_elem(w) else 0)
        elif key == "umbra": b["crit_pct"] += 16 + (6 if "dusk" in wisp_elem(w) else 0)
        elif key == "solarcrown": b["dr_pct"] += 16 + (5 if "dawn" in wisp_elem(w) else 0)
        elif key == "heartstringanklet": b["hp_pct"] += 2 * m; b["regen_pct"] += 2 * m
        elif key == "promisecollar": b["hp_pct"] += 3 * m; b["regen_pct"] += 1 * m
        elif key == "moonlighttrinket": b["crit_pct"] += 2 * m; b["hp_pct"] += 2 * m
        elif key == "dewdroptrinket": b["hp_pct"] += 2 * m
        elif key == "petaltrinket": b["regen_pct"] += 1 * m
        elif key == "pebblefang": b["atk_pct"] += 2 * m
        elif key == "sparkfang": b["crit_pct"] += 2 * m
        elif key == "venomfang": b["atk_pct"] += 3 * m
        elif key == "emberfang": b["atk_pct"] += (4 if "ember" in wisp_elem(w) else 2) * m
        elif key == "glassfang": b["atk_pct"] += 4 * m; b["hp_pct"] -= 2 * m
    # set bonus
    for el, cnt in elems.items():
        big = cnt >= 5
        small = cnt >= 3
        if not small:
            continue
        if el == "ember": b["atk_pct"] += 10 if big else 4
        elif el == "tide": b["hp_pct"] += 10 if big else 4
        elif el == "bloom": b["regen_pct"] += 3 if big else 1
        elif el == "dusk": b["crit_pct"] += 8 if big else 3
        elif el == "dawn": b["dr_pct"] += 8 if big else 3
    return b

def synergy_bonuses(st):
    b = {"hp_pct": 0.0, "atk_pct": 0.0, "crit_pct": 0.0, "regen_pct": 0.0, "dr_pct": 0.0}
    counts = {}
    for wid in st["team"]:
        if wid:
            w = wisp_of(st, wid)
            if w:
                for el in wisp_elem(w):
                    counts[el] = counts.get(el, 0) + 1
    for el, cnt in counts.items():
        big = cnt >= 3
        small = cnt >= 2
        if not small:
            continue
        if el == "ember": b["atk_pct"] += 16 if big else 8
        elif el == "tide": b["hp_pct"] += 16 if big else 8
        elif el == "bloom": b["regen_pct"] += 4 if big else 2
        elif el == "dusk": b["crit_pct"] += 10 if big else 5
        elif el == "dawn": b["dr_pct"] += 10 if big else 5
    return b

def run_battle(st):
    p = st["pending"]
    w = active_wisp(st)
    name, emoji, el, rar = SPECIES[p["dex"]]
    rune = p.get("rune")
    welems = wisp_elem(w)  # v1.13: rune elemen dicek ke elemen Wisp pemain
    eb = equip_bonuses(w)
    sb = synergy_bonuses(st)
    atk_pct = eb["atk_pct"] + sb["atk_pct"] + (10 if rune == "might" else 0) + (20 if rune == "ember" and "ember" in welems else 0)
    hp_pct = eb["hp_pct"] + sb["hp_pct"] + (20 if rune == "tide" and "tide" in welems else 0)
    crit_pct = 10 + eb["crit_pct"] + sb["crit_pct"] + (10 if rune == "lucky" else 0) + (15 if rune == "dusk" and "dusk" in welems else 0)
    regen_pct = eb["regen_pct"] + sb["regen_pct"] + (3 if rune == "heal" else 0) + (4 if rune == "bloom" and "bloom" in welems else 0)
    dr_pct = eb["dr_pct"] + sb["dr_pct"] + (15 if rune == "dawn" and "dawn" in welems else 0)
    tonic = active_tonic(w)
    if tonic:
        key = tonic["item"]
        bonus = TONICS[key][2]
        if key == "tonic":
            atk_pct += bonus
        elif key == "grandtonic":
            dr_pct += bonus
        elif key == "focustonic":
            crit_pct += bonus
    atk0 = wisp_atk(w)
    patk = round(atk0 * (1 + atk_pct / 100.0)) + (3 if w.get("loaf", 0) > 0 else 0)
    pmaxhp = round(wisp_maxhp(w) * (1 + hp_pct / 100.0))
    php = min(w["hp"], pmaxhp)
    ehpmax = max(1, round(p["hpmax"] * ENEMY_HP_MULT))  # v1.13: pengali hanya di battle
    ehp = max(1, round(p["hp"] * ENEMY_HP_MULT)) if p["hp"] > 0 else 0
    php0, ehp0 = php, ehp
    eatk = round(wisp_stats(rar, p["lv"])[1] * ENEMY_ATK_MULT)
    first = w["lv"] > p["lv"] or (w["lv"] == p["lv"]) or rune == "swift" or eb["first"]
    player = wisp_name(w)
    enemy = entity_name(emoji, name)
    log = []
    rnd = 0
    while php > 0 and ehp > 0 and rnd < 60:
        rnd += 1
        order = [("p", "e")] if first else [("e", "p")]
        order.append(("e", "p") if first else ("p", "e"))
        for atk_side, def_side in order:
            if php <= 0 or ehp <= 0:
                break
            if atk_side == "p":
                dmg = patk + random.randint(0, 3)
                crit = random.random() * 100 < crit_pct
                if crit:
                    dmg = round(dmg * 1.5)
                ehp -= dmg
                log.append("[R%d] %s menyerang %s · %d damage %s" % (rnd, player, enemy, dmg, "💥" if crit else "⚔️"))
            else:
                dmg = eatk + random.randint(0, 3)
                dmg = round(dmg * (1 - dr_pct / 100.0))
                crit = random.random() * 100 < 10
                if crit:
                    dmg = round(dmg * 1.5)
                php -= dmg
                log.append("[R%d] %s menyerang %s · %d damage %s" % (rnd, enemy, player, dmg, "💥" if crit else "⚔️"))
        if regen_pct > 0 and php > 0:
            php = min(pmaxhp, php + round(pmaxhp * regen_pct / 100.0))
    if w.get("loaf", 0) > 0:
        w["loaf"] -= 1
    w["hp"] = max(0, php)
    msgs = []
    extra_rows = []
    if tonic and rnd:
        tonic["battles"] -= 1
        label = consumable_name(tonic["item"])
        if tonic["battles"] > 0:
            extra_rows.append("%s · sisa %d battle" % (label, tonic["battles"]))
        else:
            w.pop("tonic", None)
            extra_rows.append("Efek %s habis." % label)
    if rnd and 0 < php < pmaxhp * 0.3:
        for i in range(st["pack"]["slots"]):
            it = st["pack"]["items"][i]
            if it and st["pack"]["auto"][i] and it[0] in WISP_FOOD and it[1] > 0:
                heal_rows = feed_wisp(st, w, it[0], hp_max=pmaxhp)
                php = w["hp"]
                st["pack"]["items"][i] = (it[0], it[1] - 1) if it[1] > 1 else None
                extra_rows.append(("🎒 Auto Pack memakai %s" % consumable_name(it[0]), heal_rows))
                msgs += quest_progress(st, "feed")
                break
    win = ehp <= 0
    pname = player
    if win:
        g = round((10 + 3 * p["lv"]) * random.uniform(0.8, 1.2))
        add_gold(st, g)
        before_aff, before_mood = w["aff"], w["mood"]
        gain_aff(st, w, 2)
        w["mood"] = min(100, w["mood"] + 3)
        daff, dmood = w["aff"] - before_aff, w["mood"] - before_mood
        te = 5 + p["lv"]
        we = 10 + 6 * p["lv"]
        msgs += gain_tamer_exp(st, te)
        msgs += gain_wisp_exp(w, we)
        for i in (1, 2):
            sw = wisp_of(st, st["team"][i]) if st["team"][i] else None
            if sw:
                msgs += gain_wisp_exp(sw, int(we * 0.5))
        msgs += quest_progress(st, "win")
        res = blk("🏆", "Menang!", [
            "%s melemah dan masih bisa ditangkap." % enemy,
            "💰 +%d G · ✨ EXP Tamer +%d" % (g, te),
            "✨ EXP %s +%d · 💞 Affection +%d · 😊 Mood +%d" % (pname, we, daff, dmood),
            "❤️ HP akhir %s: %d/%d" % (pname, max(0, php), pmaxhp)])

    else:
        before_mood = w["mood"]
        w["mood"] = max(0, w["mood"] - 5)
        te = 2
        we = int((10 + 6 * p["lv"]) / 2)
        msgs += gain_tamer_exp(st, te)
        msgs += gain_wisp_exp(w, we)
        res = blk("💔", "Kalah", [
            "%s kabur dan tidak bisa ditangkap." % enemy,
            "✨ EXP Tamer +%d · ✨ EXP %s +%d" % (te, pname, we),
            "😊 Mood −%d · ❤️ HP akhir %s: %d/%d" % (before_mood - w["mood"], pname, max(0, php), pmaxhp)])
    vrows = ["%s #%d · Lv%d · ❤️ %d/%d" % (pname, w["id"], w["lv"], php0, pmaxhp),
             "%s · Lv%d · ❤️ %d/%d" % (enemy, p["lv"], ehp0, ehpmax)]
    if rune:
        vrows.append("🎲 Rune: %s" % entity_name(RUNE_EMOJI[rune], RUNES[rune][0]))
    body = blocks(blk("⚔️", "Pertarungan", vrows), blk("🥊", "Ronde", log[-8:]), res,
                  blk("✨", "Efek Battle", extra_rows) if extra_rows else None)
    body = join_msgs(body, msgs)

    if win:
        p["hp"] = 0
        p["beaten"] = True
        p["runes"] = None
        p["rune"] = None
        kb = [[("🔮 Orb", "cmd:orbmenu"), ("🏃 Flee", "cmd:flee")]]
        return [reply(frame("Battle", body,
                            "💡 Tips: coba tangkap dengan <b>orb clay</b>.",
                            icon="⚔️"), kb)]
    st["pending"] = None
    return [reply(frame("Battle", body,
                        "💡 Tips: pulihkan Wisp dengan <b>give %d bite</b>." % w["id"],
                        icon="⚔️"))]
`,"engine.py":`from html import escape as html_escape
# WispHaven engine core: state, time, templates, dispatch.
import json, os, random, time, threading, secrets
from contextvars import ContextVar
import re as _re
from gamedata import *

STATE_LOCK = threading.RLock()
WIB = 7 * 3600
STATE_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "wisphaven_state.json")

def now():
    return time.time()

def wib():
    return time.gmtime(time.time() + WIB)

def hhmm():
    t = wib()
    return "%02d:%02d" % (t.tm_hour, t.tm_min)

def is_night():
    h = wib().tm_hour
    return h >= 18 or h < 6

def daynight():
    return "🌙" if is_night() else "☀️"

def today():
    t = wib()
    return "%04d-%02d-%02d" % (t.tm_year, t.tm_mon, t.tm_mday)

def mult(lv):
    return 1 + 0.1 * (lv - 1) if lv <= 30 else 3.9 + 0.05 * (lv - 30)

def wisp_stats(rarity, lv):
    b = BASE_STATS[rarity]
    m = mult(lv)
    return round(b[0] * m), round(b[1] * m)

def new_state(tg_name):
    return {
        "name": tg_name or "Tamer", "id_tamer": "T-0001",
        "lv": 1, "exp": 0, "stamina": 20, "stamina_ts": now(), "gold": 300,
        "daily_ts": 0, "date": today(),
        "bag": {"clayorb": 5, "tonic": 2, "bite": 3},
        "pack": {"slots": 1, "items": [None, None, None], "auto": [True, True, True]},
        "team": [0, 0, 0], "wisps": {}, "next_wisp_id": 1,
        "house": {"lv": 1, "upgrading": 0, "done_ts": 0, "furniture": []},
        "nest": {"lv": 0, "upgrading": 0, "done_ts": 0, "breed": None, "cooldown_ts": 0},
        "workbench": False, "recipes": [],
        "quests": [], "quests_done": 0,
        "locations": ["meadow"], "ruins_open": False,
        "bazaar_limits": {}, "bazaar_stock": None, "bazaar_stock_slot": "",
        "wanderer_notify": False, "wanderer_last_notice": "",
        "dex": [], "badges": [], "active_badge": None,
        "pending": None, "confirm": None,
        "lantern_ts": 0, "compass": False, "play_ts": 0,
        "started": False, "starter_chosen": False,
    }

_db = {"chats": {}}

def set_state_path(path):
    """Dipanggil dari Java dengan folder data internal app (filesDir). Pindahkan save lama bila ada."""
    global STATE_PATH, _db
    old = STATE_PATH
    STATE_PATH = path
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if not os.path.exists(path) and os.path.exists(old) and old != path:
        try:
            import shutil
            shutil.copyfile(old, path)
        except Exception:
            pass
    _db = {"chats": {}}
    load(force=True)

def _read_json(p):
    with open(p, "r") as f:
        d = json.load(f)
    if not isinstance(d, dict) or not isinstance(d.get("chats"), dict):
        raise ValueError("format state salah")
    return d

def migrate_state():
    """v1.4: Sigil elemen lama -> Glyph / Sigil Legendary elemen. Aman dijalankan berulang."""
    for st in _db.get("chats", {}).values():
        bag = st.get("bag", {})
        for k in list(bag.keys()):
            base, _, rar = k.partition(":")
            if base in OLD_SIGIL_LEG:
                n = bag.pop(k)
                nk = (OLD_SIGIL_LEG[base] if rar == "legendary" else "sigil") + ":" + rar
                bag[nk] = bag.get(nk, 0) + n
        for w in st.get("wisps", {}).values():
            # Legacy saves used elem2 for either breeding or a timed Hue Drop.
            legacy_hue_until = w.pop("elem2_ts", 0)
            if legacy_hue_until and w.get("elem2"):
                w.setdefault("hue_elem", w["elem2"])
                w.setdefault("hue_until", legacy_hue_until)
                w["elem2"] = ""
            for slot, e in (w.get("equip") or {}).items():
                if e:
                    e.pop("dura", None)
                if e and e.get("item") in OLD_SIGIL_LEG:
                    e["item"] = OLD_SIGIL_LEG[e["item"]] if e.get("rarity") == "legendary" else "sigil"
        for sl in (st.get("bazaar_stock") or []):
            if sl.get("item") in OLD_SIGIL_LEG:
                sl["item"] = "sigil"
                if sl.get("stock_rarity") == "legendary":
                    sl["stock_rarity"] = "epic"
        it = (st.get("pack") or {}).get("items") or []
        for i, x in enumerate(it):
            if x and isinstance(x, list) and x[0] in OLD_SIGIL_LEG:
                x[0] = "sigil"
        # v1.7: Pack hanya makanan Wisp dan Tonic; bahan di Pack dikembalikan ke Bag (tanpa kehilangan jumlah)
        for i, x in enumerate(it):
            if x and x[0] in MATERIALS:
                st.setdefault("bag", {})
                st["bag"][x[0]] = st["bag"].get(x[0], 0) + int(x[1])
                it[i] = None

_loaded = False
_keep_backup_on_save = False

def load(force=False):
    """Baca save dari file hanya sekali (cache di memori); simpan ke file tetap tiap perubahan (save())."""
    global _loaded
    if _loaded and not force:
        return
    _load_impl()
    _loaded = True

def _load_impl():
    global _db, _keep_backup_on_save
    _keep_backup_on_save = False
    if not os.path.exists(STATE_PATH) and not os.path.exists(STATE_PATH + ".bak"):
        if not _db.get("chats"):
            _db = {"chats": {}}
        return
    # Until the primary is verified, never rotate it over the backup.
    _keep_backup_on_save = True
    for p in (STATE_PATH, STATE_PATH + ".bak"):
        try:
            _db = _read_json(p)
            migrate_state()
            _keep_backup_on_save = p != STATE_PATH
            return
        except Exception:
            continue
    # file ada tapi rusak: JANGAN timpa dengan data kosong
    if _db.get("chats"):
        return
    try:
        os.replace(STATE_PATH, STATE_PATH + ".corrupt-%d" % int(time.time()))
    except Exception:
        pass
    _db = {"chats": {}}

def save():
    global _keep_backup_on_save
    tmp = STATE_PATH + ".tmp"
    with open(tmp, "w") as f:
        json.dump(_db, f)
        f.flush()
        os.fsync(f.fileno())
    if not _keep_backup_on_save and os.path.exists(STATE_PATH):
        try:
            os.replace(STATE_PATH, STATE_PATH + ".bak")
        except Exception:
            pass
    os.replace(tmp, STATE_PATH)
    _keep_backup_on_save = False

def get_state(cid, tg_name=None):
    cid = str(cid)
    if cid not in _db["chats"]:
        _db["chats"][cid] = new_state(tg_name)
    return _db["chats"][cid]

MAX_WISPS = 50


def wisp_capacity_full(st):
    return len(st["wisps"]) >= MAX_WISPS


def wisp_capacity_rejection(st):
    return rej("Batas Wisp tercapai", ["🐾 Wisp dipelihara: %d/%d" % (len(st["wisps"]), MAX_WISPS)],
               "💡 Tips: kosongkan tempat dengan <b>release &lt;id&gt;</b>. Lihat daftar dengan <b>wisp</b>.")


def wisp_new(st, dexnum, lv, aff=20, mood=60, shiny=False):
    name, emoji, elem, rar = SPECIES[dexnum]
    hp, atk = wisp_stats(rar, lv)
    wid = st["next_wisp_id"]
    st["next_wisp_id"] += 1
    w = {"id": wid, "dex": dexnum, "lv": lv, "exp": 0, "hp": hp, "mood": mood, "aff": aff,
         "shiny": shiny, "nick": "", "equip": {}, "elem2": "", "hue_elem": "", "hue_until": 0,
         "resting": False, "rest_ts": 0, "mood_ts": now()}
    st["wisps"][str(wid)] = w
    return w

def wisp_of(st, wid):
    return st["wisps"].get(str(wid))

def active_wisp(st):
    if st["team"][0]:
        return wisp_of(st, st["team"][0])
    return None

def battle_active(st):
    p = st.get("pending")
    return bool(p and p.get("runes") and not p.get("beaten"))

def breeding_parent(st, wid):
    breed = st["nest"].get("breed")
    return bool(breed and wid in (breed["p1"], breed["p2"]))

def dex_of(w):
    return SPECIES[w["dex"]]

def wisp_base_elems(w):
    elems = [dex_of(w)[2]]
    inherited = w.get("elem2")
    if inherited and inherited not in elems:
        elems.append(inherited)
    return elems

def wisp_hue_elem(w):
    hue = w.get("hue_elem")
    return hue if hue and now() < w.get("hue_until", 0) else None

def wisp_elem(w):
    elems = wisp_base_elems(w)
    hue = wisp_hue_elem(w)
    if hue and hue not in elems:
        elems.append(hue)
    return elems

def wisp_maxhp(w):
    hp, _ = wisp_stats(dex_of(w)[3], w["lv"])
    return hp + int(w.get("bhp", 0))

def wisp_atk(w):
    """ATK dasar Wisp (rarity + level) plus bonus datar permanen dari breeding."""
    _, atk = wisp_stats(dex_of(w)[3], w["lv"])
    return atk + int(w.get("batk", 0))

def add_gold(st, n):
    st["gold"] = max(0, st["gold"] + n)

def bag_add(st, item, n):
    st["bag"][item] = st["bag"].get(item, 0) + n

def bag_take(st, item, n):
    have = st["bag"].get(item, 0)
    if have < n:
        return False
    st["bag"][item] = have - n
    if st["bag"][item] <= 0:
        del st["bag"][item]
    return True

def typed_name(key):
    """Nama yang diketik pemain untuk kunci internal (bahanmentah -> wildhide)."""
    return {"bahanmentah": "wildhide", "grandtonic": "guardtonic",
            "favoritedish": "moonberrypie"}.get(key, key)

def item_key(key):
    return {"guardtonic": "grandtonic", "moonberrypie": "favoritedish"}.get(key, key)

SHOP_NAMES = {"packslot2": "Pack Slot 2", "packslot3": "Pack Slot 3", "workbench": "Workbench"}

def item_label(key):
    if key in LEGACY_TONIC_LABELS:
        return LEGACY_TONIC_LABELS[key][0]
    if ":" in key:
        base, rar = key.split(":", 1)
        if base in EXCLUSIVE and rar == "excl":
            return EXCLUSIVE[base][0] + " \\U0001F49E"
        if base in EQUIP_ALL:
            if rar == "legendary" and base in LEG_NAMES:
                return LEG_NAMES[base]
            return "%s (%s)" % (EQUIP_ALL[base][0], RARITY_LABEL.get(rar, rar).split()[-1])
    if key.startswith("huedrop_"):
        return "Hue Drop (%s)" % key.split("_")[1].capitalize()
    for table in (ORBS, TONICS, WISP_FOOD, PLAYER_FOOD, SPECIAL, FURNITURE, BUNDLES, CARE):
        if key in table:
            return table[key][0]
    if key in EQUIP_ALL:
        return EQUIP_ALL[key][0]
    if key in KHAS:
        return KHAS[key][0]
    if key in MATERIALS:
        return MATERIALS[key][0]
    if key in PURE_NAMES:
        return PURE_NAMES[key]
    if key in SHOP_NAMES:
        return SHOP_NAMES[key]
    if key == "starflare":
        return "Starflare"
    if key == "huedrop":
        return "Hue Drop"
    return key

def entity_name(icon, label):
    return "%s <b>%s</b>" % (icon, html_escape(label))

def consumable_name(key, fallback="📦"):
    if key in WISP_FOOD:
        icon = WISP_FOOD[key][2]
    elif key in TONICS:
        icon = TONICS[key][3]
    elif key in LEGACY_TONIC_LABELS:
        icon = LEGACY_TONIC_LABELS[key][1]
    else:
        icon = fallback
    return entity_name(icon, item_label(key))

def wisp_name(w):
    name, icon, _, _ = dex_of(w)
    return entity_name(icon, name)

def active_tonic(w):
    tonic = w.get("tonic") or {}
    if tonic.get("item") in TONICS and tonic.get("battles", 0) > 0:
        return tonic
    return None

def feed_wisp(st, w, item, hp_max=None):
    """Apply one already-selected portion. The caller owns item consumption."""
    percent, bond = WISP_FOOD_EFFECT[item]
    maximum = wisp_maxhp(w) if hp_max is None else hp_max
    hp_before, mood_before, aff_before = w["hp"], w["mood"], w["aff"]
    heal = min(max(0, maximum - hp_before), round(maximum * percent / 100))
    w["hp"] += heal
    gain_aff(st, w, bond)
    mood_multiplier = 1.2 if "bowl" in st["house"]["furniture"] else 1.0
    w["mood"] = min(100, mood_before + round(bond * mood_multiplier))
    return ["❤️ HP +%d" % heal,
            "💞 Affection +%d" % (w["aff"] - aff_before), "😊 Mood +%d" % (w["mood"] - mood_before)]

# ---------- templates ----------

# ---------- v1.12: template baku (header, blok, baris, tips) ----------
SEPL = "\\u00b7 " * 14 + "\\u00b7"
L1 = "\\u2726 "
L2 = "     <b>\\u203a</b> "
L3 = " " * 11 + "<b>↳</b> "   # satu nilai (11 spasi), satu tempat
CUR = {"icon": "\\U0001F4DC", "title": "Perintah"}

BAR = "═" * 18
LOGO = "\\u25c7 \\u2726 \\U0001F33F <b>WISPHAVEN</b> \\U0001F33F \\u2726 \\u25c7"

def head(icon, title):
    return "\\n".join([BAR, LOGO, BAR,
                      " %s <b>%s</b> \\u2013 \\U0001F550 %s WIB %s" % (icon, title, hhmm(), daynight())])

def tips_norm(t):
    """Tips: seluruh kalimat miring, nama perintah tebal miring."""
    if not t:
        return t
    t = t.replace("<i>", "").replace("</i>", "")
    t = t.replace("<b><b>", "<b>").replace("</b></b>", "</b>")
    pre = ""
    if t.startswith("\\U0001F4A1 "):
        pre, t = "\\U0001F4A1 ", t[2:]
    out = []
    for part in _re.split(r"(<b>.*?</b>)", t):
        if not part:
            continue
        if part.startswith("<b>") and part.endswith("</b>"):
            out.append("<b><i>%s</i></b>" % part[3:-4])
        else:
            core = part.strip()
            if not core:
                out.append(part)
                continue
            lead = part[:len(part) - len(part.lstrip())]
            trail = part[len(part.rstrip()):]
            out.append("%s<i>%s</i>%s" % (lead, core, trail))
    return pre + "".join(out)

MAT_EMOJI = {"kayu": "\\U0001FAB5", "batu": "\\U0001FAA8", "essence": "\\u2728", "herbal": "\\U0001F33F", "bahanmentah": "\\U0001F969"}

def matlines(mats):
    return ["%s ×%d" % (game_item(m), n) for m, n in mats.items()]

def money_rows(need, have):
    return ["\\U0001F4B0 Butuh: %d G" % need, "\\U0001F45B Kamu punya: %d G" % have]

def join_msgs(body, msgs):
    if msgs:
        return body + "\\n\\n" + "\\n\\n".join(msgs)
    return body

def blk(icon, title, rows=None, *, styled_title=False):
    """Satu blok: judul bertanda \\u2726 lalu baris \\u203a. Baris berisi tuple (teks, [sub]) atau str."""
    heading = title if styled_title else "<b>%s</b>" % title
    out = [L1 + (("%s " % icon) if icon else "") + heading]
    for r in rows or []:
        if isinstance(r, tuple):
            out.append(L2 + r[0])
            for sub in r[1]:
                out.append(L3 + sub)
        else:
            out.append(L2 + r)
    return "\\n".join(out)

def frame(title, body, tips=None, icon="📜"):
    out = [head(icon, title), "", body]
    return with_tips(out, tips)

def with_tips(lines, tips):
    return "\\n".join([*lines, SEPL, tips_norm(tips)] if tips else lines)

def _plain(s):
    s = _re.sub(r"</?[bi]>", "", s).strip().rstrip(".")
    return html_escape(s, quote=False)

def rej(title, rows=None, tips=None):
    """Penolakan berbentuk blok: judul polos (tanpa tag), baris opsional."""
    return reject(title, tips, rows)

def reject(reason_html, tips=None, rows=None):
    """Penolakan: satu blok \\u2726 \\u26a0\\ufe0f + Tips satu kalimat."""
    reason = _plain(reason_html)
    body = blk("\\u26a0\\ufe0f", reason, rows)
    return frame(CUR["title"], body, tips or "\\U0001F4A1 Tips: ketik <b>help</b> untuk melihat perintah yang tersedia.", icon=CUR["icon"])

def reject_styled(reason, tips=None, rows=None):
    """A rejection with curated entity labels already HTML-escaped by entity_name."""
    body = blk("⚠️", reason, rows, styled_title=True)
    return frame(CUR["title"], body, tips or "💡 Tips: ketik <b>help</b> untuk melihat perintah yang tersedia.", icon=CUR["icon"])

def reject_plain(reason_html, tips=None):
    return with_tips([BAR, LOGO, BAR, "", blk("⚠️", _plain(reason_html))], tips)

def nm_id(w):
    return "%s <b>#%d</b>" % (wisp_name(w), w["id"])

def blocks(*parts):
    return "\\n\\n".join(p for p in parts if p)

def game_item(key, icon=None):
    base = key.split(":", 1)[0]
    if icon is None:
        if base in MAT_EMOJI:
            icon = MAT_EMOJI[base]
        elif base in KHAS:
            icon = KHAS[base][1]
        elif base in ORBS:
            icon = "🔮"
        elif base in PLAYER_FOOD:
            icon = PLAYER_FOOD[base][3]
        elif base in PURE_NAMES:
            icon = "💠"
        elif base in EQUIP_ALL:
            icon = "🧶" if base == "woolcollar" else SLOT_EMOJI[EQUIP_ALL[base][1]]
        elif base in FURNITURE:
            icon = "🪑"
        elif base.startswith("huedrop"):
            icon = "🌈"
        else:
            icon = {"starflare": "🌟", "riftcompass": "🧭", "oldmap": "🗺️", "lantern": "🏮", "workbench": "⚒️"}.get(base, "📦")
    return consumable_name(key, icon)

def rarity_icon(rarity):
    return RARITY_LABEL.get(rarity, "").split(" ", 1)[0]

def element_name(element):
    return entity_name(ELEM_EMOJI.get(element, "✨"), element.capitalize())

def location_name(key):
    return entity_name(LOCATION_ICONS.get(key, "🗺️"), LOCATIONS[key][0])

def badge_name(name):
    return entity_name(BADGE_DISPLAY.get(name, ("🏅", ""))[0], name)

def owned_badges(st):
    return list(dict.fromkeys(name for name in (st.get("badges") or ())
                              if isinstance(name, str) and name))


def active_badge_name(st):
    name = st.get("active_badge")
    return name if isinstance(name, str) and name in owned_badges(st) else None


def profile_view(st):
    rows = []
    for i, wid in enumerate(st["team"], 1):
        w = wisp_of(st, wid) if wid else None
        rows.append("<b>[ %d ]</b> %s" % (i, nm_id(w) if w else "➖ Kosong"))
    active = active_badge_name(st)
    display_badge = ["🏅 Badge: %s" % badge_name(active)] if active else []
    body = blocks(
        blk("👤", "<b>%s</b> · %s" % (html_escape(st["name"]), html_escape(st["id_tamer"])), [
            *display_badge, "⭐ Lv%d · ✨ EXP %d/%d" % (st["lv"], st["exp"], 30 * st["lv"]),
            "💰 Gold: %d G" % st["gold"], "⚡ Stamina: %d/20" % st["stamina"]], styled_title=True),
        blk("🏠", "Rumah", ["Lv%d" % st["house"]["lv"]]), blk("👥", "Tim Wisp", rows))
    return frame("Profile", body, "💡 Tips: lihat detail tim dengan <b>team</b>.", icon="👤")

def main_menu_kb():
    return [[("🗺️ Explore", "cmd:explore"), ("🐾 Wisp", "cmd:wisp"), ("🏠 Rumah", "cmd:rumah")],
            [("🛒 Toko", "cmd:toko"), ("🎒 Pack", "cmd:pack"), ("📋 Quest", "cmd:quest")],
            [("👤 Profil", "cmd:profile"), ("⚒️ Workbench", "cmd:workbench"), ("🥚 Nest", "cmd:nest")]]

def reply(text, kb=None):
    return {"text": text, "kb": kb}

# ---------- single-use player confirmations ----------
_CONFIRM_TTL = 180
CONFIRM_ACTOR = ContextVar("confirm_actor", default=None)
_CONFIRM_REPLAY = ContextVar("confirm_replay", default=None)


def confirmation_pending_execution():
    """True only while routing a verified, single-use approval."""
    return _CONFIRM_REPLAY.get() is not None


def confirm_action(st, action, terms, title, icon, action_label, rows):
    """Preview a transaction, or allow an exact replay after the owner approves."""
    action = list(action)
    signature = json.dumps(terms, ensure_ascii=True, sort_keys=True, separators=(",", ":"))
    approved = _CONFIRM_REPLAY.get()
    if approved is not None:
        if approved["action"] == action and approved["terms"] == signature:
            return None
        return [reply(frame(title, blk("⚠️", "Rincian aksi berubah"),
                            "💡 Tips: jalankan lagi perintahnya untuk melihat rincian terbaru.", icon=icon))]
    token = secrets.token_hex(8)
    st["confirm"] = {
        "token": token, "actor": CONFIRM_ACTOR.get(), "until": now() + _CONFIRM_TTL,
        "action": action, "terms": signature, "title": title, "icon": icon,
    }
    question = ("Apakah kamu ingin melakukan %s? ketik <b>ya</b> untuk konfirmasi "
                "dan <b>tidak</b> untuk membatalkan.") % html_escape(action_label)
    body = blocks(blk(None, "Rincian aksi", rows), question)
    return [reply(frame(title, body, icon=icon),
                  [[("✅ Ya", "cmd:ya " + token), ("❌ Tidak", "cmd:tidak " + token)]])]


def run_confirmation(st, args, yes, dispatch, *, allow_plain=False):
    pending = st.get("confirm")
    token = pending.get("token") if isinstance(pending, dict) else None
    if not args and allow_plain and not token:
        return [reply(frame("Konfirmasi", blk("⚠️", "Tidak ada aksi yang menunggu konfirmasi"),
                            "💡 Tips: ulangi perintah untuk melihat konfirmasi baru.", icon="⚠️"))]
    # Only typed replies may omit the token. Old tokenless buttons must stay invalid.
    if not token or (args != [token] and (args or not allow_plain)):
        return [reply(frame("Konfirmasi", blk("⚠️", "Konfirmasi ini sudah tidak berlaku"),
                            "💡 Tips: ulangi perintah untuk melihat konfirmasi baru.", icon="⚠️"))]
    if pending["actor"] != CONFIRM_ACTOR.get():
        return [reply(frame("Konfirmasi", blk("⚠️", "Hanya pemain yang memulai aksi ini yang bisa mengonfirmasi."),
                            icon="⚠️"))]
    st["confirm"] = None
    title, icon = pending["title"], pending["icon"]
    if now() >= pending["until"]:
        return [reply(frame(title, blk("⚠️", "Konfirmasi ini sudah kedaluwarsa"),
                            "💡 Tips: ulangi perintah untuk melihat konfirmasi baru.", icon=icon))]
    if not yes:
        return [reply(frame(title, blk("❌", "Dibatalkan", ["Gold, bahan, dan Wisp tidak berubah."]), icon=icon))]
    cmd, *arguments = pending["action"]
    proof = _CONFIRM_REPLAY.set(pending)
    try:
        return dispatch(cmd, arguments, title, icon)
    finally:
        _CONFIRM_REPLAY.reset(proof)


# ---------- per-message timers ----------

def process_timers(st):
    t = now()
    # stamina +1 per 5 min
    elapsed = t - st.get("stamina_ts", t)
    gain = int(elapsed // 300)
    if gain > 0:
        st["stamina"] = min(20, st["stamina"] + gain)
        st["stamina_ts"] = st.get("stamina_ts", t) + gain * 300
    # day reset
    if st.get("date") != today():
        st["date"] = today()
        st["bazaar_limits"] = {}
        st["quests"] = []
        st["quests_done"] = 0
    if not st["quests"]:
        st["quests"] = gen_quests(st)
        st["quests_done"] = 0
    # house upgrade done
    h = st["house"]
    if h.get("upgrading") and t >= h.get("done_ts", 0):
        h["lv"] = h["upgrading"]
        h["upgrading"] = 0
    # nest build/upgrade done
    n = st["nest"]
    if n.get("upgrading") and t >= n.get("done_ts", 0):
        # Ignore invalid upgrades that were already queued by an older APK.
        if n["upgrading"] == n["lv"] + 1 and n["upgrading"] in NEST_BUILD:
            n["lv"] = n["upgrading"]
        n["upgrading"] = 0
    # wisps: mood decay, rest regen, offline regen
    hlv = st["house"]["lv"]
    mood_per = 5400 if hlv >= 3 else 3600
    if "rug" in h.get("furniture", []):
        mood_per = int(mood_per * 1.15)
    for w in st["wisps"].values():
        mt = w.get("mood_ts", t)
        dec = int((t - mt) // mood_per)
        if dec > 0:
            slow = 1.0
            tm = trinket_mult(w, "dreamtrinket")
            if tm:
                dec = int(dec * (1 - min(0.8, 0.10 * tm)))
            w["mood"] = max(0, w["mood"] - dec)
            w["mood_ts"] = mt + dec * mood_per
        maxhp = wisp_maxhp(w)
        if w.get("resting"):
            rate = REST_RATE.get(hlv, 2.0)
            if "bed" in h.get("furniture", []):
                rate *= 1.25
            hrs = (t - w.get("rest_ts", t)) / 3600.0
            heal = int(maxhp * rate * hrs)
            if heal > 0:
                w["hp"] = min(maxhp, w["hp"] + heal)
                w["rest_ts"] = t
        elif hlv >= 5 and w["id"] == st["team"][0] and w["hp"] < maxhp:
            hrs = min(8.0, (t - w.get("rest_ts", t)) / 3600.0)
            heal = int(maxhp * 0.03 * hrs)
            if heal > 0:
                w["hp"] = min(maxhp, w["hp"] + heal)
                w["rest_ts"] = t
    # breeding hatch
    br = st["nest"].get("breed")
    if br and (wisp_of(st, br["p1"]) is None or wisp_of(st, br["p2"]) is None):
        # Old saves could release a parent before the egg hatched.
        st["nest"]["breed"] = None
        add_gold(st, 200)
        st["pending_breed_refund"] = True
    elif br and t >= br["hatch_ts"] and not wisp_capacity_full(st):
        # An existing egg waits safely if the collection has reached capacity.
        child = breed_child(st, br)
        st["nest"]["breed"] = None
        st["nest"]["cooldown_ts"] = t + 3600
        st["pending_hatch"] = child["id"]

def trinket_mult(w, key):
    """Pengali rarity trinket (Common 1, Uncommon 2, Rare 3, Epic 5, Legendary 8); 0 bila tidak terpasang."""
    e = w.get("equip", {}).get("trinket")
    if e and e.get("item") == key:
        return EQUIP_MULT.get(e.get("rarity"), 1)
    return 0

def has_trinket(w, key):
    e = w.get("equip", {}).get("trinket")
    return e and e.get("item") == key

def gen_quests(st):
    n = random.randint(2, 4)
    types = random.sample(QUEST_TYPES, n)
    out = []
    for tp in types:
        if tp == "explore":
            out.append({"type": tp, "need": 6 + st["lv"] // 5, "have": 0, "done": False})
        elif tp == "win":
            out.append({"type": tp, "need": 3, "have": 0, "done": False})
        elif tp == "catch":
            out.append({"type": tp, "need": 1, "have": 0, "done": False})
        elif tp == "feed":
            out.append({"type": tp, "need": 2, "have": 0, "done": False})
        elif tp == "gather":
            out.append({"type": tp, "need": 4, "have": 0, "done": False})
    return out

def quest_progress(st, tp, n=1):
    reward_txt = []
    for q in st["quests"]:
        if q["type"] == tp and not q["done"]:
            q["have"] += n
            if q["have"] >= q["need"]:
                q["done"] = True
                st["quests_done"] += 1
                g = 50 + 5 * st["lv"]
                add_gold(st, g)
                w = active_wisp(st)
                if w:
                    before_aff = w["aff"]
                    gain_aff(st, w, 10)
                rows = ["💰 +%d G" % g]
                if w:
                    rows.append("💞 Affection %s +%d" % (wisp_name(w), w["aff"] - before_aff))
                reward_txt.append(blk("📋", "Quest selesai!", rows))
                if st["quests_done"] == len(st["quests"]):
                    add_gold(st, 100)
                    reward_txt.append(blk("🎉", "Semua quest harian selesai!", ["💰 Bonus +100 G"]))
    return reward_txt

def gain_aff(st, w, n):
    tm = trinket_mult(w, "ribbontrinket")
    if tm:
        n = int(n * (1 + 0.10 * tm))
    if st["house"]["lv"] >= 4:
        n = int(n * 1.1)
    w["aff"] += n

def gain_wisp_exp(w, n):
    if w["lv"] >= 50:
        return []
    tm = trinket_mult(w, "suntrinket")
    if tm:
        n = int(n * (1 + 0.03 * tm))
    msgs = []
    w["exp"] += n
    while w["lv"] < 50:
        need = 25 * w["lv"]
        if w["exp"] < need:
            break
        w["exp"] -= need
        old_max = wisp_maxhp(w)
        w["lv"] += 1
        new_max = wisp_maxhp(w)
        w["hp"] += new_max - old_max
        msgs.append(blk("⬆️", "%s naik ke <b>Lv%d</b>!" % (wisp_name(w), w["lv"]), styled_title=True))
        if w["lv"] == 50:
            w["exp"] = 0
    return msgs

def gain_tamer_exp(st, n):
    msgs = []
    if st["lv"] >= 30:
        return msgs
    st["exp"] += n
    while st["lv"] < 30 and st["exp"] >= 30 * st["lv"]:
        st["exp"] -= 30 * st["lv"]
        st["lv"] += 1
        msgs.append(blk("⬆️", "Tamer naik ke Lv%d!" % st["lv"]))
        opened = []
        for key, (_, lvl) in LOCATIONS.items():
            if lvl == st["lv"] and key not in st["locations"] and key != "ruins":
                st["locations"].append(key)
                opened.append(location_name(key))
        if opened:
            msgs.append(blk("🗺️", "Lokasi baru terbuka", opened))
    return msgs

def check_badges(st, *, caught_wild=False):
    new = []
    got = set(st["badges"])
    d = len(st["dex"])
    def add(b):
        if b not in got:
            st["badges"].append(b)
            new.append(blk("🏅", "Badge baru", [badge_name(b)]))
    if caught_wild:
        add("First Catch")
    if d >= 10:
        add("Dex 10")
    if d >= 25:
        add("Dex 25")
    if d >= 52:
        add("Dex 52")
    for el in ("ember", "tide", "bloom", "dusk", "dawn"):
        allsp = [n for n in SPECIES if SPECIES[n][2] == el]
        if all(n in st["dex"] for n in allsp):
            add("Element Master")
    if any(w.get("shiny") for w in st["wisps"].values()):
        add("Shiny Hunter")
    if any(SPECIES[n][3] == "legendary" for n in st["dex"]):
        add("Legendary Tamer")
    if st["house"]["lv"] >= 5:
        add("Home Sweet Home")
    if st["lv"] >= 30:
        add("Max Tamer")
    if any(w["lv"] >= 50 for w in st["wisps"].values()):
        add("Max Wisp")
    return new

def breed_child(st, br):
    a = wisp_of(st, br["p1"]); b = wisp_of(st, br["p2"])
    dexA, dexB = a["dex"], b["dex"]
    child_dex = dexA if dexA == dexB else random.choice([dexA, dexB])
    ra, rb = dex_of(a)[3], dex_of(b)[3]
    order = ["common", "rare", "epic", "legendary"]
    hi, lo = (ra, rb) if order.index(ra) >= order.index(rb) else (rb, ra)
    roll = random.random()
    if roll < 0.60:
        cr = hi
    elif roll < 0.95:
        cr = lo
    else:
        cr = RARITY_UP.get(hi, hi)
        if ra == "epic" and rb == "epic" and dex_of(a)[2] == "dusk" and dex_of(b)[2] == "dusk":
            child_dex = 48; cr = "legendary"
        elif ra == "rare" and rb == "rare" and dex_of(a)[2] == "tide" and dex_of(b)[2] == "tide":
            child_dex = 20; cr = "epic"
    if SPECIES[child_dex][3] != cr:
        same = [n for n in SPECIES if SPECIES[n][2] == SPECIES[child_dex][2] and SPECIES[n][3] == cr]
        child_dex = random.choice(same) if same else child_dex
        cr = SPECIES[child_dex][3]
    shiny = random.random() < 0.002
    w = wisp_new(st, child_dex, 1, aff=20, mood=60, shiny=shiny)
    hp, atk = wisp_stats(cr, 1)
    nlv = br.get("nest_lv", st["nest"]["lv"])
    # v1.14: warisan 15-30% dari rata-rata stat KEDUA induk (saat breeding), tambahan datar permanen
    if br.get("ph") is not None:
        avg_hp, avg_atk = br["ph"], br["pa"]
    else:
        avg_hp = (wisp_maxhp(a) + wisp_maxhp(b)) / 2.0
        avg_atk = (wisp_atk(a) + wisp_atk(b)) / 2.0
    r = random.uniform(BREED_INHERIT[0], BREED_INHERIT[1])
    bhp = round(avg_hp * r)
    batk = round(avg_atk * r)
    # mutasi: +10% pada satu stat (HP atau ATK), dari stat Lv1 total setelah warisan
    if random.random() < BREED_MUTATION:
        if random.random() < 0.5:
            bhp += max(1, round((hp + bhp) * 0.10))
        else:
            batk += max(1, round((atk + batk) * 0.10))
    # bonus HP Nest: chance, +10% HP dasar Lv1 spesies anak
    if random.random() < NEST_HP_CHANCE.get(nlv, 0.05):
        bhp += max(1, round(hp * 0.10))
    w["bhp"] = bhp
    w["batk"] = batk
    w["hp"] = wisp_maxhp(w)
    ea, eb = dex_of(a)[2], dex_of(b)[2]
    if ea != eb and random.random() < NEST_SECOND_ELEM.get(nlv, 0.10):
        w["elem2"] = eb if SPECIES[child_dex][2] == ea else ea
    if child_dex not in st["dex"]:
        st["dex"].append(child_dex)
    return w

def wanderer_schedule(day):
    """Regenerate today's random slots; there is no persisted schedule or history."""
    rng = random.Random("wanderer-" + day)
    count = rng.randint(5, 8)
    # Leave at least five minutes between start times so arrivals cannot overlap.
    base = sorted(rng.sample(range(1440 - 4 * count), count))
    return tuple(m + 4 * i for i, m in enumerate(base))


def wanderer_window():
    """Return only the active window: date/start key and closing time in WIB."""
    t = wib()
    day = "%04d-%02d-%02d" % (t.tm_year, t.tm_mon, t.tm_mday)
    cur = t.tm_hour * 60 + t.tm_min
    for start in wanderer_schedule(day):
        if start <= cur < start + 5:
            end = (start + 5) % 1440
            return ("%sT%02d:%02d" % (day, start // 60, start % 60),
                    "%02d.%02d" % (end // 60, end % 60))
    return None


def wanderer_notice_chats():
    return [int(cid) for cid, st in _db["chats"].items()
            if cid.isascii() and cid.isdecimal() and int(cid) > 0 and st.get("wanderer_notify")]


def claim_wanderer_notice(cid, slot):
    """Keep only one marker per opted-in player, even across service restarts."""
    st = _db["chats"].get(str(cid))
    if not st or not st.get("wanderer_notify") or st.get("wanderer_last_notice") == slot:
        return False
    st["wanderer_last_notice"] = slot
    return True


def bazaar_stock(st):
    window = wanderer_window()
    if window is None:
        st["bazaar_stock"] = None
        st["bazaar_stock_slot"] = ""
        return None
    slot, _close = window
    if st.get("bazaar_stock_slot") != slot:
        day, start = slot.split("T")
        r = random.Random("bazaar-" + day + "-" + start)
        pool = []
        for k in BAZAAR_EXCLUSIVE:
            pool.append((k, "uncommon"))
        for k in BAZAAR_SPECIAL_PRICE:
            pool.append((k, "common"))
        for k in (*TONICS, *(key for key in WISP_FOOD if key not in BAZAAR_EXCLUSIVE)):
            pool.append((k, "common"))
        for k in ("kayu", "herbal", "bahanmentah", "batu", "essence"):
            pool.append((k, "common"))
        for k in EQUIPMENT:
            pool.append((k, "rare"))
        rarity_roll = []
        for _ in pool:
            x = r.random()
            rarity_roll.append("common" if x < 0.40 else "uncommon" if x < 0.70 else "rare" if x < 0.90 else "epic" if x < 0.98 else "legendary")
        picks = r.sample(range(len(pool)), r.randint(3, 4))
        for i in range(len(pool)):
            if pool[i][0] == "sigil" and rarity_roll[i] == "legendary":
                rarity_roll[i] = "epic"  # Sigil Legendary hanya lewat craft
        st["bazaar_stock"] = [{"item": pool[i][0], "stock_rarity": rarity_roll[i]} for i in picks]
        st["bazaar_stock_slot"] = slot
    return [entry for entry in (st["bazaar_stock"] or []) if bazaar_price(entry["item"]) is not None] or None

def base_price(item):
    for table in (ORBS, TONICS, WISP_FOOD, PLAYER_FOOD, SPECIAL, FURNITURE, CARE):
        if item in table:
            return table[item][1]
    if item in BUNDLES:
        return BUNDLES[item][1]
    if item in MATERIALS:
        return MATERIALS[item][2]
    return None

def bazaar_price(item):
    if item in BAZAAR_EXCLUSIVE:
        return BAZAAR_EXCLUSIVE[item]
    if item in BAZAAR_SPECIAL_PRICE:
        return BAZAAR_SPECIAL_PRICE[item]
    if item in EQUIPMENT:
        return int(EQUIP_PRICE["rare"] * 0.75)  # equipment Rare Wanderer 900 G
    p = base_price(item)
    if p:
        return int(p * 0.75)
    return None

# --- Revisi v1.1 ---
def elem_emoji(w):
    return ELEM_EMOJI.get(dex_of(w)[2], "")

def tips_points(title, points):
    # 💡 <b>Tips:</b> + bullet list (revisi boss 09:12)
    return "\\n".join(["💡 <b>%s</b>" % title] + ["▪️ %s" % p for p in points])
`,"gamedata.py":`# WispHaven game data. Built from wisphaven-final.txt only.

RARITY_LABEL = {
    "common": "⚪ Common",
    "uncommon": "🟢 Uncommon",
    "rare": "🔵 Rare",
    "epic": "🟣 Epic",
    "legendary": "🟡 Legendary",
    "excl": "💞 Eksklusif",
}
RARITY_UP = {"common": "rare", "rare": "epic", "epic": "legendary"}
BASE_STATS = {"common": (30, 6), "rare": (40, 8), "epic": (55, 11), "legendary": (75, 15)}
SELL_BASE = {"common": 100, "rare": 300, "epic": 800, "legendary": 2000}
CATCH_BASE = {"common": 0.55, "rare": 0.35, "epic": 0.18, "legendary": 0.08}
EQUIP_MULT = {"common": 1, "uncommon": 2, "rare": 3, "epic": 5, "legendary": 8, "excl": 1}
EQUIP_PRICE = {"common": 300, "uncommon": 600, "rare": 1200}

# dex: (name, emoji, element, rarity)
SPECIES = {
    1: ("Flintquill", "🦔", "ember", "common"), 2: ("Kindlet", "🐿️", "ember", "common"),
    3: ("Coalbeet", "🪲", "ember", "common"), 4: ("Ashpup", "🐺", "ember", "rare"),
    5: ("Cinderwyrm", "🐉", "ember", "epic"), 6: ("Flarepelt", "🐯", "ember", "epic"),
    7: ("Magmaw", "🦖", "ember", "epic"), 8: ("Solmane", "🦁", "ember", "legendary"),
    9: ("Pondling", "🐸", "tide", "common"), 10: ("Dewshell", "🐌", "tide", "common"),
    11: ("Quackle", "🦆", "tide", "common"), 12: ("Rosewing", "🦩", "tide", "common"),
    13: ("Jetfin", "🐬", "tide", "common"), 14: ("Pinchet", "🦐", "tide", "common"),
    15: ("Shellward", "🐢", "tide", "rare"), 16: ("Razorfin", "🦈", "tide", "rare"),
    17: ("Inkwell", "🐙", "tide", "rare"), 18: ("Claspell", "🦀", "tide", "rare"),
    19: ("Marshjaw", "🐊", "tide", "rare"), 20: ("Steamkit", "♨️", "tide", "epic"),
    21: ("Abyssong", "🐋", "tide", "legendary"),
    22: ("Fledge", "🐥", "bloom", "common"), 23: ("Whiskit", "🐱", "bloom", "common"),
    24: ("Vinekin", "🐵", "bloom", "common"), 25: ("Nibblet", "🐭", "bloom", "common"),
    26: ("Hoplet", "🐰", "bloom", "common"), 27: ("Crumbit", "🐜", "bloom", "common"),
    28: ("Fluttle", "🦋", "bloom", "common"), 29: ("Buzzle", "🐝", "bloom", "common"),
    30: ("Inchling", "🐛", "bloom", "common"), 31: ("Hornbit", "🐐", "bloom", "common"),
    32: ("Cloverhoof", "🐄", "bloom", "common"), 33: ("Fernox", "🦊", "bloom", "rare"),
    34: ("Brindle", "🦡", "bloom", "rare"), 35: ("Bramble", "🐻", "bloom", "rare"),
    36: ("Shoot", "🐼", "bloom", "rare"), 37: ("Gumleaf", "🐨", "bloom", "rare"),
    38: ("Coilthorn", "🪱", "bloom", "rare"), 39: ("Mossback", "🦎", "bloom", "rare"),
    40: ("Mossgard", "🗿", "bloom", "epic"), 41: ("Mammoss", "🐘", "bloom", "epic"),
    42: ("Antlerith", "🦌", "bloom", "legendary"), 43: ("Jormuvine", "🐍", "bloom", "legendary"),
    44: ("Maskit", "🦝", "dusk", "rare"), 45: ("Gloomhoot", "🦉", "dusk", "rare"),
    46: ("Wraithel", "👻", "dusk", "epic"), 47: ("Umbrasting", "🦂", "dusk", "epic"),
    48: ("Penumbris", "🌗", "dusk", "legendary"),
    49: ("Voltwing", "🦅", "dawn", "epic"), 50: ("Prismcrest", "🦚", "dawn", "epic"),
    51: ("Aurorn", "🦄", "dawn", "legendary"), 52: ("Skyhalo", "🐲", "dawn", "legendary"),
}
BREEDING_ONLY = {20, 48}
STARTERS = {9: "pondling", 22: "fledge", 2: "kindlet"}

def sp_by_element(element, rarity=None):
    out = []
    for num, (n, e, el, r) in SPECIES.items():
        if el == element and num not in BREEDING_ONLY and (rarity is None or r == rarity):
            out.append(num)
    return out

def legendary_wild(element):
    return [n for n, (_, _, el, r) in SPECIES.items() if el == element and r == "legendary"]

# location key: (display, min_tamer_lv)
LOCATIONS = {
    "meadow": ("Meadow Path", 1), "ember": ("Ember Crater", 5),
    "forest": ("Whisper Forest", 5), "shore": ("Tide Shore", 5),
    "cave": ("Echo Cave", 8), "ridge": ("Dawn Ridge", 12),
    "ruins": ("Forgotten Ruins", 15),
}

# legendary encounters: species: (location, min_lv, period, chance)
LEG_WILD = {
    42: ("forest", 10, "night", 0.15), 43: ("cave", 15, "any", 0.03),
    8: ("ember", 10, "day", 0.05), 21: ("shore", 10, "night", 0.04),
    51: ("ridge", 10, "day", 0.08), 52: ("ridge", 10, "night", 0.04),
}

def location_table(key):
    # returns list of (rarity, weight, [species])
    if key == "meadow":
        return [("common", 90, [9, 11, 10, 22, 23, 25]), ("rare", 10, [33, 34])]
    if key == "ember":
        return [("common", 55, [1, 2, 3]), ("rare", 35, [4]), ("epic", 10, [5, 6, 7])]
    if key == "forest":
        return [("common", 55, sp_by_element("bloom", "common")),
                ("rare", 35, sp_by_element("bloom", "rare")),
                ("epic", 10, [40, 41])]
    if key == "shore":
        return [("common", 60, sp_by_element("tide", "common")),
                ("rare", 40, sp_by_element("tide", "rare"))]
    if key == "cave":
        return [("rare", 60, [44, 45, 4]), ("epic", 40, [46, 47, 5, 6, 7])]
    if key == "ridge":
        return [("epic", 100, [49, 50])]
    if key == "ruins":
        rares = [n for n, (_, _, _, r) in SPECIES.items() if r == "rare"]
        epics = [n for n, (_, _, _, r) in SPECIES.items() if r == "epic" and n not in BREEDING_ONLY]
        return [("rare", 60, rares), ("epic", 40, epics)]
    return []

# materials: key: (display, explore weight, npc buy price)
MATERIALS = {
    "kayu": ("Kayu", 30, 15), "herbal": ("Herbal", 25, 15),
    "bahanmentah": ("Wildhide", 25, 12), "batu": ("Batu", 12, 20),
    "essence": ("Essence", 8, 30),
}
PURE_OF = {"kayu": "purewood", "herbal": "pureherb", "bahanmentah": "pureraw",
           "batu": "purestone", "essence": "pureessence"}
PURE_NAMES = {"purewood": "Pure Wood", "pureherb": "Pure Herb", "pureraw": "Pure Hide",
              "purestone": "Pure Stone", "pureessence": "Pure Essence"}
BUNDLES = {"woodbundle": ("Wood Bundle", 90, "kayu", 5), "stonebundle": ("Stone Bundle", 120, "batu", 5),
           "herbbundle": ("Herb Bundle", 85, "herbal", 5), "essencepack": ("Essence Pack", 270, "essence", 3)}

ORBS = {
    "clayorb": ("Clay Orb", 60, 1.0, None), "silverorb": ("Silver Orb", 200, 1.5, None),
    "goldorb": ("Gold Orb", 700, 2.5, None),
    "emberorb": ("Ember Orb", 300, 2.0, "ember"), "tideorb": ("Tide Orb", 300, 2.0, "tide"),
    "bloomorb": ("Bloom Orb", 300, 2.0, "bloom"), "duskorb": ("Dusk Orb", 300, 2.0, "dusk"),
    "dawnorb": ("Dawn Orb", 300, 2.0, "dawn"),
}
# (display name, price, battle bonus percent, icon, effect label)
TONICS = {
    "tonic": ("Tonic", 65, 10, "🌿", "ATK +10%"),
    "grandtonic": ("Guard Tonic", 80, 10, "🛡️", "Damage Reduction +10%"),
    "focustonic": ("Focus Tonic", 85, 10, "🎯", "Crit Chance +10 poin persentase"),
}
LEGACY_TONIC_LABELS = {"cleardew": ("Clear Dew", "💧")}
TONIC_BATTLES = 2
WISP_FOOD = {
    "bite": ("Bite", 25, "🍖"), "honeystew": ("Honey Stew", 40, "🍯"),
    "emberloaf": ("Ember Loaf", 60, "🍞"), "favoritedish": ("Moonberry Pie", 70, "🥧"),
    "feast": ("Feast", 100, "🍽️"),
}
# (max-HP recovery percent, base affection gain and base mood gain)
WISP_FOOD_EFFECT = {
    "bite": (20, 3), "honeystew": (35, 4), "emberloaf": (50, 5),
    "favoritedish": (65, 7), "feast": (100, 10),
}
PLAYER_FOOD = {"zest": ("Zest", 100, 20, "🍚"), "riceroll": ("Rice Roll", 30, 3, "🍙"),
               "gingertea": ("Ginger Tea", 45, 5, "🍵")}
CARE = {"wicker": ("Wicker", 150), "plush": ("Plush", 100), "mooncomb": ("Moon Comb", 400)}
SPECIAL = {"lantern": ("Lantern", 300), "oldmap": ("Old Map", 400), "riftcompass": ("Rift Compass", 800)}
FURNITURE = {"bed": ("Bed", 200), "bowl": ("Bowl", 130), "rug": ("Rug", 160), "toybox": ("Toybox", 230)}

# equipment: key: (display, slot, set_element)
EQUIPMENT = {
    "woolcollar": ("Wool Collar", "collar", "bloom"), "thorncollar": ("Thorn Collar", "collar", "ember"),
    "mooncollar": ("Moon Collar", "collar", "dusk"), "frostcollar": ("Frost Collar", "collar", "tide"),
    "heartcollar": ("Heart Collar", "collar", "dawn"),
    "reedanklet": ("Reed Anklet", "anklet", "bloom"), "dewanklet": ("Dew Anklet", "anklet", "tide"),
    "springanklet": ("Spring Anklet", "anklet", "dawn"), "dashanklet": ("Dash Anklet", "anklet", "ember"),
    "anchoranklet": ("Anchor Anklet", "anklet", "dusk"),
    "sigil": ("Glyph", "sigil", None),
    "dewdroptrinket": ("Dewdrop Trinket", "trinket", "tide"), "petaltrinket": ("Petal Trinket", "trinket", "bloom"),
    "ribbontrinket": ("Ribbon Trinket", "trinket", "ember"), "suntrinket": ("Sun Trinket", "trinket", "dawn"),
    "dreamtrinket": ("Dream Trinket", "trinket", "dusk"),
    "pebblefang": ("Pebble Fang", "fang", "bloom"), "sparkfang": ("Spark Fang", "fang", "dawn"),
    "venomfang": ("Venom Fang", "fang", "dusk"), "emberfang": ("Ember Fang", "fang", "ember"),
    "glassfang": ("Glass Fang", "fang", "tide"),
}
EQUIP_SLOTS = ["collar", "anklet", "sigil", "trinket", "fang"]

# Sigil Legendary elemen (v1.4): key: (nama, slot, elemen, orb penentu). Hanya didapat lewat craft Workbench.
LEG_SIGIL = {
    "inferno": ("Inferno", "sigil", "ember", "emberorb"),
    "maelstrom": ("Maelstrom", "sigil", "tide", "tideorb"),
    "kyorileaf": ("Kyori Leaf", "sigil", "bloom", "bloomorb"),
    "umbra": ("Umbra", "sigil", "dusk", "duskorb"),
    "solarcrown": ("Solar Crown", "sigil", "dawn", "dawnorb"),
}
LEG_SIGIL_OF_ORB = {v[3]: k for k, v in LEG_SIGIL.items()}
# Semua equipment yang bisa dipasang (termasuk Sigil Legendary). EQUIPMENT = yang dijual/di-craft naik.
EQUIP_ALL = dict(EQUIPMENT)
for _k, _v in LEG_SIGIL.items():
    EQUIP_ALL[_k] = (_v[0], _v[1], _v[2])
# v1.11: equipment eksklusif romantis. Tidak dijual, tidak di Bazaar, tidak bisa craft/drop. Hanya lewat Gift dari GM.
# key: (nama, slot, elemen set, ikon, deskripsi). Disimpan di Bag dengan rarity "excl" (contoh promisecollar:excl).
EXCLUSIVE = {
    "heartstringanklet": ("Heartstring Anklet", "anklet", "dawn", "💞",
                          "Benang kecil yang mengikat dua hati. Ke mana pun melangkah, selalu pulang padamu."),
    "promisecollar": ("Promise Collar", "collar", "bloom", "💍",
                      "Janji yang dipakai di leher Wisp. Hangat, sederhana, tidak pernah lepas."),
    "moonlighttrinket": ("Moonlight Trinket", "trinket", "dusk", "🌙",
                         "Cahaya bulan yang dititipkan untuk orang tersayang. Terang saat malam paling gelap."),
}
for _k, _v in EXCLUSIVE.items():
    EQUIP_ALL[_k] = (_v[0], _v[1], _v[2])
# Nama exclusive saat naik ke Legendary (keputusan boss 12:09/12:10)
LEG_NAMES = {
    "woolcollar": "Everbloom", "thorncollar": "Briar", "mooncollar": "Eclipse", "frostcollar": "Glacier",
    "heartcollar": "Daybreak",
    "reedanklet": "Glade", "dewanklet": "Downpour", "springanklet": "Zephyr", "dashanklet": "Wildfire",
    "anchoranklet": "Gloaming",
    "dewdroptrinket": "Abyss", "petaltrinket": "Blossom", "ribbontrinket": "Cinder", "suntrinket": "Aurora",
    "dreamtrinket": "Reverie",
    "pebblefang": "Colossus", "sparkfang": "Tempest", "venomfang": "Nightshade", "emberfang": "Magma",
    "glassfang": "Shard",
}
for _k, _v in LEG_SIGIL.items():
    LEG_NAMES[_k] = _v[0]
# Migrasi save lama: sigil elemen lama -> Glyph (Common-Epic) atau Sigil Legendary elemen
OLD_SIGIL_LEG = {"embersigil": "inferno", "tidesigil": "maelstrom", "bloomsigil": "kyorileaf",
                 "dusksigil": "umbra", "dawnsigil": "solarcrown"}

# Item khas lokasi (v1.4): key: (nama, emoji, rarity, harga jual NPC)
KHAS = {
    "sunpetal": ("Sunpetal", "🌼", "uncommon", 60), "luckleaf": ("Luckleaf", "🍀", "rare", 180),
    "cindershard": ("Cinder Shard", "🔶", "uncommon", 70), "magmacore": ("Magma Core", "🌋", "rare", 220),
    "glowcap": ("Glowcap", "🍄", "uncommon", 65), "eldersap": ("Elder Sap", "🌳", "rare", 200),
    "pearlshell": ("Pearlshell", "🐚", "uncommon", 70), "tideglass": ("Tideglass", "🌊", "rare", 210),
    "echocrystal": ("Echo Crystal", "💎", "uncommon", 80), "duskstone": ("Duskstone", "🌑", "rare", 240),
    "skyfeather": ("Skyfeather", "🪶", "uncommon", 90), "dawnprism": ("Dawnprism", "🌅", "rare", 260),
    "relicshard": ("Relic Shard", "🗿", "rare", 250), "ancienttablet": ("Ancient Tablet", "🏺", "epic", 600),
}
# lokasi: [(key, peluang per kejadian bahan, jumlah min, jumlah max)]
KHAS_LOC = {
    "meadow": [("sunpetal", 0.25, 1, 2), ("luckleaf", 0.10, 1, 1)],
    "ember": [("cindershard", 0.25, 1, 2), ("magmacore", 0.10, 1, 1)],
    "forest": [("glowcap", 0.25, 1, 2), ("eldersap", 0.10, 1, 1)],
    "shore": [("pearlshell", 0.25, 1, 2), ("tideglass", 0.10, 1, 1)],
    "cave": [("echocrystal", 0.25, 1, 2), ("duskstone", 0.10, 1, 1)],
    "ridge": [("skyfeather", 0.25, 1, 2), ("dawnprism", 0.10, 1, 1)],
    "ruins": [("relicshard", 0.20, 1, 2), ("ancienttablet", 0.06, 1, 1)],
}
# Orb elemen per lokasi (25% dari kejadian Orb). Meadow: tidak ada.
LOC_ORB = {
    "ember": ["emberorb"], "forest": ["bloomorb"], "shore": ["tideorb"],
    "cave": ["duskorb", "emberorb"], "ridge": ["dawnorb"],
    "ruins": ["emberorb", "tideorb", "bloomorb", "duskorb", "dawnorb"],
}
# jumlah butir bahan per drop: (min, max)
MAT_QTY = (1, 5)
MAT_QTY_RUINS = (2, 7)
GOLD_EXPLORE = (20, 80)
# v1.13: Play cooldown (detik), Rest pulih penuh (fraksi HP per jam) per level Rumah
PLAY_CD = {1: 300, 2: 240, 3: 180, 4: 120, 5: 60}
REST_RATE = {1: 2.0, 2: 2.5, 3: 10.0 / 3, 4: 5.0, 5: 10.0}
ENEMY_HP_MULT = 0.8
ENEMY_ATK_MULT = 0.75
CATCH_LV_CAP = 10
# jeda sengaja sebelum kartu hasil explore (detik, acak): pesan 1 langsung, typing, lalu kartu (v1.6)
EXPLORE_DELAY = (3.0, 5.0)
# tombol lokasi di kartu hasil explore (v1.5): key: label (emoji + singkatan)
EXPLORE_BTN = {"meadow": "🌾 meadow", "ember": "🔥 ember", "forest": "🌲 forest", "shore": "🌊 shore",
               "cave": "🕳️ cave", "ridge": "⛰️ ridge", "ruins": "🏛️ ruins"}

SHOPS = {
    "hearth": ("Hearth", "makanan Wisp", "🍲", (0, 24)),
    "tavern": ("Tavern", "makanan Tamer", "🍚", (0, 24)),
    "brew": ("Brew", "Tonic Wisp", "⚗️", (6, 22)),
    "forge": ("Forge", "Orb, perabot, Pack, Workbench", "🔨", (8, 20)),
    "armory": ("Armory", "equipment", "🛡️", (9, 18)),
    "bazaar": ("Bazaar", "hanya saat Wanderer datang", "🎪", None),
}

WORKBENCH_COST = 2500
WORKBENCH_MATS = {"kayu": 20, "batu": 10}

def shop_stock(shop):
    # (itemkey, price, desc)
    if shop == "hearth":
        return [(key, price, "Pulihkan %d%% HP maks" % WISP_FOOD_EFFECT[key][0])
                for key, (_, price, _) in WISP_FOOD.items() if key != "feast"]
    if shop == "tavern":
        return [(key, price, "+%d stamina" % stamina) for key, (_, price, stamina, _) in PLAYER_FOOD.items()]
    if shop == "brew":
        return [(key, data[1], data[4]) for key, data in TONICS.items()]
    if shop == "forge":
        return [("clayorb", 60, "tangkap x1,0"), ("silverorb", 200, "tangkap x1,5"),
                ("goldorb", 700, "tangkap x2,5"), ("emberorb", 300, "tangkap x2,0 elemen sama"),
                ("tideorb", 300, "tangkap x2,0 elemen sama"), ("bloomorb", 300, "tangkap x2,0 elemen sama"),
                ("duskorb", 300, "tangkap x2,0 elemen sama"), ("dawnorb", 300, "tangkap x2,0 elemen sama"),
                ("wicker", 150, "+5-15 aff, +12 mood"), ("plush", 100, "+15 mood"),
                ("mooncomb", 400, "+5 aff, +4 mood, sekali pakai"),
                ("bed", 200, "istirahat pulih HP +25%"), ("bowl", 130, "mood dari makanan +20%"),
                ("rug", 160, "mood turun 15% lebih lambat"), ("toybox", 230, "affection Play +15%"),
                ("packslot2", 800, "buka slot Pack ke-2"), ("packslot3", 2000, "buka slot Pack ke-3"),
                ("workbench", WORKBENCH_COST, "meja craft di Rumah")]
    if shop == "armory":
        out = []
        for key, (name, slot, _el) in EQUIPMENT.items():
            out.append((key, None, slot))  # price depends on rarity chosen
        return out
    return []

BAZAAR_EXCLUSIVE = {"feast": WISP_FOOD["feast"][1], "riftcompass": 800, "oldmap": 400, "lantern": 300,
                    "woodbundle": 90, "stonebundle": 120, "herbbundle": 85, "essencepack": 270}
BAZAAR_SPECIAL_PRICE = {"clayorb": 45, "silverorb": 150, "goldorb": 525,
                        "emberorb": 225, "tideorb": 225, "bloomorb": 225, "duskorb": 225, "dawnorb": 225}
BAZAAR_LIMIT = {"common": 10, "uncommon": 6, "rare": 3, "epic": 2, "legendary": 1}

RUNES = {
    "might": ("Might", "+10% ATK"), "swift": ("Swift", "serang duluan"),
    "lucky": ("Lucky", "kritis +10%"), "heal": ("Heal", "pulih 3% HP tiap ronde"),
    "ember": ("Ember Rune", "+20% ATK"), "tide": ("Tide Rune", "+20% HP"),
    "bloom": ("Bloom Rune", "pulih 4% HP tiap ronde"), "dusk": ("Dusk Rune", "kritis +15%"),
    "dawn": ("Dawn Rune", "damage diterima -15%"),
}

QUEST_TYPES = ["explore", "win", "catch", "feed", "gather"]

BADGES = ["First Catch", "Dex 10", "Dex 25", "Dex 52", "Element Master", "Shiny Hunter",
          "Legendary Tamer", "Home Sweet Home", "Breeder", "Max Tamer", "Max Wisp"]

HOUSE_UP = {
    2: (1200, 15 * 60, {"kayu": 5, "batu": 3}),
    3: (3200, 3600, {"kayu": 10, "batu": 6}),
    4: (6500, 3 * 3600, {"kayu": 15, "batu": 10}),
    5: (13000, 6 * 3600, {"kayu": 20, "batu": 15, "essence": 5}),
}
NEST_BUILD = {1: (1500, 30 * 60, {"kayu": 35, "batu": 18}),
              2: (3000, 2 * 3600, {"kayu": 50, "batu": 25, "essence": 6}),
              3: (6000, 4 * 3600, {"kayu": 65, "batu": 45, "essence": 12, "starflare": 2})}
NEST_SPEED = {1: 0.0, 2: 0.15, 3: 0.30}
NEST_HP_BONUS = {1: 0.10, 2: 0.15, 3: 0.20}
NEST_SECOND_ELEM = {1: 0.10, 2: 0.15, 3: 0.20}
NEST_HP_CHANCE = {1: 0.05, 2: 0.10, 3: 0.20}
BREED_INHERIT = (0.15, 0.30)
BREED_MUTATION = 0.05
BREED_TIME = {"common": 30 * 60, "rare": 2 * 3600, "epic": 6 * 3600, "legendary": 12 * 3600}

# --- Revisi sesi GM 2026-12-05 (v1.1) ---
ELEM_EMOJI = {"ember": "🔥", "tide": "💧", "bloom": "🌿", "dusk": "🌙", "dawn": "☀️"}
RUNE_EMOJI = {"might": "💪", "swift": "💨", "lucky": "🍀", "heal": "💚",
              "ember": "🔥", "tide": "💧", "bloom": "🌿", "dusk": "🌙", "dawn": "☀️"}
SLOT_EMOJI = {"collar": "🧣", "anklet": "👣", "sigil": "🔮", "trinket": "🎀", "fang": "🦷"}
EXPLORE_WAIT = {
    "meadow": [
        "<i>🌾 Kamu berjalan, menikmati padang rumput yang luas dan angin yang sejuk, tunggu sebentar...</i>",
        "<i>👣 Kamu menyusuri setapak di antara ilalang tinggi, tunggu sebentar...</i>",
        "<i>🌼 Kamu melangkah pelan melewati bunga liar yang bermekaran, tunggu sebentar...</i>",
        "<i>🐾 Kamu mengikuti jejak kecil di tanah basah sambil mengawasi semak, tunggu sebentar...</i>",
        "<i>✨ Kamu berjalan ke arah lampu-lampu kecil yang melayang di atas rumput, tunggu sebentar...</i>"],
    "ember": [
        "<i>🔥 Kamu menuruni lereng kawah yang hangat, tunggu sebentar...</i>",
        "<i>♨️ Kamu melangkah di antara batu retak yang mengepulkan asap, tunggu sebentar...</i>",
        "<i>🌋 Kamu menyusuri tepi aliran lava kecil dengan hati-hati, tunggu sebentar...</i>",
        "<i>💨 Kamu menerobos hembusan angin panas kawah, tunggu sebentar...</i>",
        "<i>🟠 Kamu mengintip celah bebatuan yang bercahaya oranye, tunggu sebentar...</i>"],
    "forest": [
        "<i>🌲 Kamu menyusuri hutan di bawah kanopi yang rapat, tunggu sebentar...</i>",
        "<i>🌿 Kamu melangkah di atas hamparan lumut yang empuk, tunggu sebentar...</i>",
        "<i>🍃 Kamu mengikuti bisikan angin di antara pohon-pohon tua, tunggu sebentar...</i>",
        "<i>🌳 Kamu menyibak semak yang menutupi setapak, tunggu sebentar...</i>",
        "<i>🌫️ Kamu berjalan menembus kabut rendah di antara akar, tunggu sebentar...</i>"],
    "shore": [
        "<i>🌊 Kamu berjalan di pasir basah ditemani deburan ombak, tunggu sebentar...</i>",
        "<i>🏖️ Kamu menyusuri garis pantai yang berkilau, tunggu sebentar...</i>",
        "<i>🐚 Kamu melompati kolam pasang di antara karang, tunggu sebentar...</i>",
        "<i>💨 Kamu melawan angin laut yang asin di tepi tebing, tunggu sebentar...</i>",
        "<i>🌀 Kamu mengikuti riak kecil yang bergerak melawan arus, tunggu sebentar...</i>"],
    "cave": [
        "<i>🕳️ Kamu melangkah ke dalam gua yang gelap dan bergema, tunggu sebentar...</i>",
        "<i>💧 Kamu menyusuri lorong batu ditemani denting tetes air, tunggu sebentar...</i>",
        "<i>🪨 Kamu merambat di antara stalaktit yang menggantung, tunggu sebentar...</i>",
        "<i>🔦 Kamu mengikuti gema langkahmu ke lorong yang lebih dalam, tunggu sebentar...</i>",
        "<i>🦇 Kamu menyipitkan mata melihat kilau batu di kegelapan, tunggu sebentar...</i>"],
    "ridge": [
        "<i>🌄 Kamu mendaki punggung bukit di bawah langit keemasan, tunggu sebentar...</i>",
        "<i>💨 Kamu melawan angin dingin di jalur menanjak, tunggu sebentar...</i>",
        "<i>⛰️ Kamu berjalan di tepi jurang dengan kabut lembah di bawah, tunggu sebentar...</i>",
        "<i>🪨 Kamu menaiki batu-batu besar yang berserak di tebing, tunggu sebentar...</i>",
        "<i>🕊️ Kamu mengikuti bayangan bersayap yang melintas di antara awan, tunggu sebentar...</i>"],
    "ruins": [
        "<i>🏛️ Kamu melangkah masuk di antara pilar-pilar retak, tunggu sebentar...</i>",
        "<i>🕸️ Kamu menyusuri aula berdebu yang lama terkunci, tunggu sebentar...</i>",
        "<i>🪜 Kamu menuruni tangga berlumut ke ruang bawah, tunggu sebentar...</i>",
        "<i>🔮 Kamu mengamati ukiran tua yang bersinar samar, tunggu sebentar...</i>",
        "<i>🗿 Kamu berjalan pelan mengikuti gema di lorong batu, tunggu sebentar...</i>"],
}

# Identitas tampilan; tidak mengubah distribusi atau syarat badge.
LOCATION_ICONS = {
    "meadow": "🌾", "ember": "🌋", "forest": "🌲", "shore": "🌊",
    "cave": "🦇", "ridge": "⛰️", "ruins": "🏛️",
}
BADGE_DISPLAY = {
    "First Catch": ("🔮", "Berhasil menangkap Wisp liar untuk pertama kalinya."),
    "Dex 10": ("📖", "Mencatat 10 spesies Wisp berbeda di Dex."),
    "Dex 25": ("📖", "Mencatat 25 spesies Wisp berbeda di Dex."),
    "Dex 52": ("📖", "Mencatat 52 spesies Wisp berbeda di Dex."),
    "Element Master": ("✨", "Melengkapi semua spesies Wisp dari salah satu elemen."),
    "Shiny Hunter": ("✨", "Memiliki satu Wisp shiny."),
    "Legendary Tamer": ("🟡", "Mencatat satu spesies Wisp Legendary di Dex."),
    "Home Sweet Home": ("🏠", "Menaikkan Rumah ke Lv5."),
    "Max Tamer": ("👤", "Mencapai Tamer Lv30."),
    "Max Wisp": ("🐾", "Memiliki Wisp Lv50."),
    "Breeder": ("🥚", "Berhasil menetaskan Link Egg."),
}
`,"web_extra.py":`# Lapisan web untuk WispHaven (POC). File BARU: tidak mengubah engine.py, gamedata.py, cmds_*.py.
# Semua aturan asli dipanggil dari engine/cmds. Yang baru di sini hanya: jembatan JSON,
# battle 3 slot (memakai rumus damage/HP/elemen asli), dan pembersih teks untuk UI.
import json, os, random, time, re as _re
import engine
import cmds_basic as cb, cmds_world as cw, cmds_town as ct, cmds_home as ch, cmds_badge as cbd
from engine import (get_state, process_timers, save, load, wisp_of, active_wisp,
                    wisp_maxhp, wisp_atk, dex_of, wisp_elem, wisp_stats, add_gold,
                    gain_aff, gain_wisp_exp, gain_tamer_exp, quest_progress)
from gamedata import (SPECIES, ELEM_EMOJI, RARITY_LABEL, ENEMY_HP_MULT, ENEMY_ATK_MULT,
                      RUNES, RUNE_EMOJI, LOCATIONS)

PATH = '/wh/state.json'
CID = 'web'

# callback engine yang di web sudah digantikan UI native
NATIVE_CB = {'cmd:explore', 'cmd:battle', 'cmd:flee', 'cmd:orbmenu', 'cmd:orb', 'cmd:rune', 'cmd:reroll'}


def _st():
    engine.load()
    st = get_state(CID, 'Tamer')
    h0 = dict(st.get('house') or {})
    n0 = dict(st.get('nest') or {})
    d0 = st.get('date')
    process_timers(st)
    _collect_notices(st, h0, n0, d0)
    return st


def _missed_wanderers(last_ts, now_ts):
    """Hitung kedatangan Wanderer yang sepenuhnya terlewat saat app ditutup."""
    if not last_ts or now_ts - last_ts < 600:
        return 0
    start_day = int((last_ts + engine.WIB) // 86400)
    end_day = int((now_ts + engine.WIB) // 86400)
    count = 0
    for d in range(max(start_day, end_day - 7), end_day + 1):
        t = time.gmtime(d * 86400 + engine.WIB)
        key = "%04d-%02d-%02d" % (t.tm_year, t.tm_mon, t.tm_mday)
        for m in engine.wanderer_schedule(key):
            at = d * 86400 + m * 60 - engine.WIB
            if last_ts < at and at + 300 <= now_ts:
                count += 1
    return count


def _collect_notices(st, h0=None, n0=None, d0=None):
    """Peristiwa yang di Telegram dikirim sebagai pesan masuk. Di web disimpan di state
    dan ditampilkan lewat lonceng + badge, karena web tidak bisa push di luar app."""
    notes = st.setdefault('web_notices', [])
    seen = {x.get('id') for x in notes}

    def add(nid, title, body, icon='menu/help.png'):
        if nid in seen:
            return
        notes.append({'id': nid, 'title': title, 'body': body, 'icon': icon, 'ts': int(engine.now())})
        seen.add(nid)

    try:
        win = engine.wanderer_window()
    except Exception:
        win = None
    if win:
        add('wanderer:' + win[0], 'Wanderer datang', 'Bazaar buka sampai %s WIB.' % win[1].replace('.', ':'), 'toko/bazaar.png')
    h = st.get('house') or {}
    if h.get('lv') and not h.get('upgrading') and h0.get('upgrading') and int(h0.get('upgrading')) == int(h['lv']):
        add('house:%s' % h['lv'], 'Rumah selesai upgrade', 'Rumah sekarang Lv%s.' % h['lv'], 'menu/home.png')
    n = st.get('nest') or {}
    if n.get('lv') and not n.get('upgrading') and n0.get('upgrading') and int(n0.get('upgrading')) == int(n['lv']):
        add('nest:%s' % n['lv'], 'Nest selesai dibangun', 'Nest sekarang Lv%s.' % n['lv'], 'menu/breed.png')
    # kabar yang lewat saat app ditutup: kedatangan Wanderer dan quest harian baru
    now_ts = int(engine.now())
    last = st.get('last_active_ts')
    missed = _missed_wanderers(last, now_ts)
    if missed:
        t = time.gmtime(last + engine.WIB)
        add('missed:%d' % now_ts, 'Kabar saat app ditutup',
            '%d kedatangan Wanderer terlewat sejak %02d.%02d WIB. Stok bazaar tetap berganti tiap kedatangan.'
            % (missed, t.tm_hour, t.tm_min), 'toko/bazaar.png')
    if d0 and st.get('date') and st['date'] != d0:
        add('quest:' + st['date'], 'Quest harian baru', '%d quest menunggu hari ini.' % len(st.get('quests') or []),
            'menu/quest.png')
    st['last_active_ts'] = now_ts
    if len(notes) > 30:
        del notes[:-30]
    return notes


def clear_notices():
    st = _st()
    st['web_notices'] = []
    save()
    return _ok(st)


def _plain(out):
    lines = []
    for r in (out or []):
        t = r.get('text') if isinstance(r, dict) else str(r)
        t = _re.sub(r'<[^>]+>', '', t)
        for ln in t.split('\\n'):
            ln = ln.strip()
            if not ln or ln.startswith('\\u2550') or ln.startswith('\\u25c7') or set(ln) <= set('\\u00b7 '):
                continue
            lines.append(ln)
    return lines


def _w(w):
    name, emoji, el, rar = dex_of(w)
    return {'id': w['id'], 'dex': w['dex'], 'name': name, 'emoji': emoji, 'elem': el, 'rarity': rar,
            'lv': w['lv'], 'exp': w['exp'], 'need': 25 * w['lv'], 'hp': w['hp'],
            'maxhp': wisp_maxhp(w), 'atk': wisp_atk(w), 'mood': w['mood'], 'aff': w['aff'],
            'shiny': bool(w.get('shiny')), 'elems': wisp_elem(w)}


def _snap(st):
    p = st.get('pending')
    pend = None
    if p:
        nm, em, el, rar = SPECIES[p['dex']]
        pend = {'dex': p['dex'], 'name': nm, 'emoji': em, 'elem': el, 'rarity': rar, 'lv': p['lv'],
                'hp': p['hp'], 'hpmax': p['hpmax'], 'shiny': bool(p.get('shiny')),
                'beaten': bool(p.get('beaten')), 'runes': p.get('runes')}
    return {
        'name': st['name'], 'lv': st['lv'], 'exp': st['exp'], 'need': 30 * st['lv'],
        'gold': st['gold'], 'stamina': st['stamina'], 'night': engine.is_night(),
        'hhmm': engine.hhmm(), 'day': engine.daynight(),
        'started': bool(st.get('started')), 'chosen': bool(st.get('starter_chosen')),
        'team': [_w(wisp_of(st, i)) if i else None for i in st['team']],
        'wisps': [_w(w) for w in sorted(st['wisps'].values(), key=lambda x: x['id'])],
        'bag': {k: v for k, v in st['bag'].items() if v > 0},
        'dex': len(st['dex']), 'locs': st['locations'], 'pending': pend,
    }


def _snapx(st):
    s = _snap(st)
    try:
        own = ct.owned_equip(st)
    except Exception:
        own = {}
    s['equip'] = own
    h = st.get('house') or {}
    n = st.get('nest') or {}
    s['house'] = {'lv': h.get('lv', 1), 'up': h.get('upgrading') or 0, 'done': h.get('done_ts') or 0,
                  'furn': h.get('furniture') or []}
    s['nest'] = {'lv': n.get('lv', 0), 'up': n.get('upgrading') or 0, 'done': n.get('done_ts') or 0,
                 'breed': n.get('breed')}
    s['badges'] = engine.owned_badges(st)
    s['active_badge'] = engine.active_badge_name(st)
    s['quests'] = st.get('quests') or []
    s['notices'] = st.get('web_notices') or []
    s['pack'] = st.get('pack') or {}
    s['workbench'] = bool(st.get('workbench'))
    s['dexlist'] = sorted(st.get('dex') or [])
    s['shops'] = [{'key': k, 'name': v[0], 'kind': v[1], 'open': ct.shop_open(k), 'hours': ct._hours(k),
                   'stock': [{'key': it, 'price': pr, 'desc': ds} for it, pr, ds in gd.shop_stock(k)]}
                  for k, v in gd.SHOPS.items()]
    items = []
    for k, num in sorted(st['bag'].items()):
        if num <= 0:
            continue
        base = k.split(':', 1)[0]
        sell = gd.MATERIALS[base][2] if base in gd.MATERIALS else (gd.KHAS[base][3] if base in gd.KHAS else 0)
        items.append({'key': k, 'base': base, 'n': num, 'cat': cb.bag_cat(k),
                      'name': engine.item_label(base), 'sell': sell,
                      'rar': k.split(':', 1)[1] if ':' in k else ''})
    s['bagitems'] = items
    ks = (set(gd.KHAS) | set(gd.ORBS) | set(gd.TONICS) | set(gd.WISP_FOOD) | set(gd.PLAYER_FOOD)
          | set(gd.CARE) | set(gd.SPECIAL) | set(gd.FURNITURE) | set(gd.MATERIALS) | set(gd.PURE_NAMES)
          | set(gd.BUNDLES) | set(gd.EQUIP_ALL) | set(gd.LEG_SIGIL) | set(gd.EXCLUSIVE))
    cat = {}
    for k in sorted(ks):
        sell = gd.MATERIALS[k][2] if k in gd.MATERIALS else (gd.KHAS[k][3] if k in gd.KHAS else 0)
        cat[k] = {'name': engine.item_label(k), 'sell': sell, 'slot': gd.EQUIP_ALL[k][1] if k in gd.EQUIP_ALL else ''}
    s['cat'] = cat
    s['prices'] = {'house': {str(k): [v[0], int(v[1] / 60), v[2]] for k, v in gd.HOUSE_UP.items()},
                   'nest': {str(k): [v[0], int(v[1] / 60), v[2]] for k, v in gd.NEST_BUILD.items()},
                   'workbench': [gd.WORKBENCH_COST, gd.WORKBENCH_MATS]}
    return s


def _ok(st, **kw):
    kw['snap'] = _snapx(st)
    kw['ok'] = True
    return json.dumps(kw)


def _err(msg):
    return json.dumps({'ok': False, 'err': msg})


# ---------- boot & simpan ----------
def boot(saved):
    os.makedirs('/wh', exist_ok=True)
    engine.STATE_PATH = PATH
    if saved and saved.strip():
        with open(PATH, 'w') as f:
            f.write(saved)
    engine._loaded = False
    engine.load(force=True)
    st = _st()
    return _ok(st, fresh=not st.get('started'))


def dump():
    save()
    with open(PATH) as f:
        return f.read()


def reset():
    try:
        os.remove(PATH)
    except Exception:
        pass
    engine._loaded = False
    engine._db = {'chats': {}}
    st = _st()
    return _ok(st, fresh=True)


def snapshot():
    return _ok(_st())


# ---------- alur utama ----------
def new_game(name):
    st = _st()
    nm = (name or '').strip()[:24] or 'Tamer'
    st['name'] = nm
    cb.cmd_start(st, [], nm)
    save()
    return _ok(st)


def pick_starter(key):
    st = _st()
    out = cb.cmd_starter(st, [key], st['name'])
    save()
    return _ok(st, msgs=_plain(out))


def explore(loc):
    st = _st()
    if loc not in LOCATIONS:
        return _err('Lokasi tidak dikenal')
    before_gold, before_bag = st['gold'], dict(st['bag'])
    before_wild = bool(st.get('pending'))
    before_n = len(st['wisps'])
    out = cw.cmd_explore(st, [loc], st['name'])
    save()
    gained = {}
    for k, v in st['bag'].items():
        d = v - before_bag.get(k, 0)
        if d:
            gained[k] = d
    return _ok(st, msgs=_plain(out), gold=st['gold'] - before_gold, items=gained,
               wild=bool(st.get('pending')) and not before_wild, loc=loc)


def battle_roll():
    st = _st()
    p = st.get('pending')
    if not p:
        return _err('Tidak ada Wisp liar di depanmu')
    if p.get('beaten'):
        return _err('Wisp itu sudah melemah, tangkap dengan Orb')
    w = active_wisp(st)
    if not w:
        return _err('Tidak ada Wisp aktif')
    if w.get('resting'):
        w['resting'] = False
    if not p.get('runes'):
        el = dex_of(w)[2]
        p['runes'] = random.sample(['might', 'swift', 'lucky', 'heal', el], 3)
    save()
    return _ok(st, runes=[{'key': r, 'name': RUNES[r][0], 'desc': RUNES[r][1], 'emoji': RUNE_EMOJI[r]}
                          for r in p['runes']])


def battle_run(idx):
    st = _st()
    p = st.get('pending')
    if not p or not p.get('runes'):
        return _err('Tidak ada pilihan Rune yang aktif')
    if not (1 <= idx <= 3):
        return _err('Pilih rune 1, 2, atau 3')
    rune = p['runes'][idx - 1]
    rar = SPECIES[p['dex']][3]
    sb = cw.synergy_bonuses(st)
    units = []
    for i in range(3):
        wid = st['team'][i]
        ww = wisp_of(st, wid) if wid else None
        if not ww or ww['hp'] <= 0:
            continue
        eb = cw.equip_bonuses(ww)
        el = wisp_elem(ww)
        atk_pct = eb['atk_pct'] + sb['atk_pct'] + (10 if rune == 'might' else 0) + (20 if rune == 'ember' and 'ember' in el else 0)
        hp_pct = eb['hp_pct'] + sb['hp_pct'] + (20 if rune == 'tide' and 'tide' in el else 0)
        crit = 10 + eb['crit_pct'] + sb['crit_pct'] + (10 if rune == 'lucky' else 0) + (15 if rune == 'dusk' and 'dusk' in el else 0)
        regen = eb['regen_pct'] + sb['regen_pct'] + (3 if rune == 'heal' else 0) + (4 if rune == 'bloom' and 'bloom' in el else 0)
        dr = eb['dr_pct'] + sb['dr_pct'] + (15 if rune == 'dawn' and 'dawn' in el else 0)
        maxhp = round(wisp_maxhp(ww) * (1 + hp_pct / 100.0))
        units.append({'i': i, 'w': ww, 'atk': round(wisp_atk(ww) * (1 + atk_pct / 100.0)),
                      'maxhp': maxhp, 'hp': min(ww['hp'], maxhp),
                      'crit': crit, 'regen': regen, 'dr': dr})
    if not units:
        return _err('Tidak ada Wisp yang bisa bertarung')
    ehp = max(1, round(p['hpmax'] * ENEMY_HP_MULT))
    eatk = round(wisp_stats(rar, p['lv'])[1] * ENEMY_ATK_MULT)
    ehp0 = ehp
    steps, rnd = [], 0
    while ehp > 0 and any(u['hp'] > 0 for u in units) and rnd < 60:
        rnd += 1
        for u in units:
            if u['hp'] <= 0 or ehp <= 0:
                continue
            dmg = u['atk'] + random.randint(0, 3)
            crit = random.random() * 100 < u['crit']
            if crit:
                dmg = round(dmg * 1.5)
            ehp -= dmg
            steps.append({'r': rnd, 'side': 'p', 'unit': u['i'], 'dmg': dmg, 'crit': crit,
                          'ehp': max(0, ehp), 'php': [max(0, x['hp']) for x in units]})
        if ehp <= 0:
            break
        alive = [u for u in units if u['hp'] > 0]
        if not alive:
            break
        t = random.choice(alive)
        dmg = round((eatk + random.randint(0, 3)) * (1 - t['dr'] / 100.0))
        crit = random.random() * 100 < 10
        if crit:
            dmg = round(dmg * 1.5)
        t['hp'] -= dmg
        steps.append({'r': rnd, 'side': 'e', 'unit': t['i'], 'dmg': dmg, 'crit': crit,
                      'ehp': max(0, ehp), 'php': [max(0, x['hp']) for x in units]})
        for u in units:
            if u['hp'] > 0 and u['regen'] > 0:
                u['hp'] = min(u['maxhp'], u['hp'] + round(u['maxhp'] * u['regen'] / 100.0))
    win = ehp <= 0
    for u in units:
        u['w']['hp'] = max(0, min(u['maxhp'], u['hp']))
    msgs, gold = [], 0
    if win:
        gold = round((10 + 3 * p['lv']) * random.uniform(0.8, 1.2))
        add_gold(st, gold)
        for u in units:
            gain_aff(st, u['w'], 2)
            u['w']['mood'] = min(100, u['w']['mood'] + 3)
        te, we = 5 + p['lv'], 10 + 6 * p['lv']
        msgs += gain_tamer_exp(st, te)
        for u in units:
            msgs += gain_wisp_exp(u['w'], we if u['i'] == 0 else int(we * 0.5))
        msgs += quest_progress(st, 'win')
        p['hp'] = 0
        p['beaten'] = True
        p['runes'] = None
        p['rune'] = None
    else:
        te, we = 2, int((10 + 6 * p['lv']) / 2)
        msgs += gain_tamer_exp(st, te)
        w0 = active_wisp(st)
        if w0:
            msgs += gain_wisp_exp(w0, we)
        st['pending'] = None
    save()
    return _ok(st, win=win, steps=steps, rounds=rnd, gold=gold, msgs=_plain(msgs),
               units=[{'i': u['i'], 'maxhp': u['maxhp'], 'atk': u['atk']} for u in units],
               ehp0=ehp0, eatk=eatk)


def battle_reroll():
    st = _st()
    p = st.get('pending')
    if not p:
        return _err('Tidak ada pertemuan')
    before = (bool(p.get('rerolled')), st['gold'])
    out = cw.cmd_reroll(st, [], st['name'])
    done = (bool(p.get('rerolled')), st['gold']) != before
    save()
    return _ok(st, done=done, screens=[_parse(r) for r in out],
               runes=[{'key': r, 'name': RUNES[r][0], 'desc': RUNES[r][1], 'emoji': RUNE_EMOJI[r]}
                      for r in (p.get('runes') or [])])


def catch(kind):
    st = _st()
    before = len(st['wisps'])
    out = cw.cmd_orb(st, [kind], st['name'])
    save()
    return _ok(st, caught=len(st['wisps']) > before, msgs=_plain(out))


def flee():
    st = _st()
    out = cw.cmd_flee(st, [], st['name'])
    save()
    return _ok(st, msgs=_plain(out))


def set_team(slot, wid):
    st = _st()
    out = cb.cmd_team(st, [str(slot), str(wid) if wid else 'off'], st['name'])
    save()
    return _ok(st, msgs=_plain(out))


# =====================================================================
# Lapisan layar: semua perintah engine bisa dipanggil dari UI web.
# Teks HTML engine diubah jadi blok terstruktur; emoji dibuang dan
# diganti ikon aset di sisi React (peta nama -> berkas di icons.ts).
# =====================================================================
import html as _html
import gamedata as gd

EMOJI_RE = _re.compile(
    "[" "\\U0001F000-\\U0001FAFF" "\\U00002600-\\U000027BF" "\\U00002B00-\\U00002BFF"
    "\\U0001F1E6-\\U0001F1FF" "\\U00002190-\\U000021FF" "\\U0000FE0F" "\\U0000200D"
    "\\U00002300-\\U000023FF" "\\U000025A0-\\U000025FF" "\\u2b50\\u2b55\\u2728\\u274c\\u2757"
    "\\u2764\\u2734\\u2733\\u2705\\u274e\\u2795\\u2796\\u27a1\\u2b05\\u2b06\\u2b07" "]+")


def _strip_emoji(s):
    s = EMOJI_RE.sub("", s)
    return _re.sub(r"[ \\t]{2,}", " ", s).strip()


def _parts(s):
    """HTML sebaris -> daftar [tebal?, teks] tanpa emoji.

    Spasi di tepi potongan TIDAK dibuang, supaya kata tidak menempel saat potongan
    tebal/miring digabung lagi di UI ("satu <b>Bite</b> dengan" tetap punya spasi).
    """
    out = []
    pending = []
    for chunk in _re.split(r"(<b>.*?</b>|<i>.*?</i>)", s or ""):
        if not chunk:
            continue
        bold = False
        if chunk.startswith("<b>") and chunk.endswith("</b>"):
            bold, chunk = True, chunk[3:-4]
        elif chunk.startswith("<i>") and chunk.endswith("</i>"):
            chunk = chunk[3:-4]
        txt = _html.unescape(_re.sub(r"</?[a-z]+>", "", chunk))
        txt = _re.sub(r"[ \\t]{2,}", " ", EMOJI_RE.sub("", txt))
        if txt.strip():
            out.append([bold, txt])
        elif txt and out:
            # potongan yang isinya hanya spasi: tempelkan ke potongan sebelumnya
            out[-1][1] += txt
        elif txt:
            pending.append(txt)
    if pending and out:
        out[0][1] = "".join(pending) + out[0][1]
    # rapikan hanya di ujung awal dan akhir kalimat
    if out:
        out[0][1] = out[0][1].lstrip()
        out[-1][1] = out[-1][1].rstrip()
    return out


DECOR_CHARS = set("\\u2550\\u2500\\u2501\\u25aa\\u25ab\\u25cf\\u25cb\\u25c6\\u25c7\\u25a0\\u25a1\\u2726\\u2727\\u00b7\\u2022-=\\u2501")
MARK_SUB = _re.compile(r"<b>\\s*\\u21b3\\s*</b>")
MARK_ROW = _re.compile(r"<b>\\s*\\u203a\\s*</b>")
TITLE_RE = _re.compile(r"<b>(.+?)</b>\\s*[\\u2013\\u2014-]")
BULLETS = "\\u203a\\u00bb\\u2022\\u25b8>"
SUBS = "\\u21b3\\u2514\\u25e6"


def _decor(s):
    return bool(s) and all(ch in DECOR_CHARS or ch.isspace() for ch in s)


def _vis(s):
    """Teks yang benar-benar terlihat: HTML dibuang, emoji dibuang."""
    return _strip_emoji(_re.sub(r"<[^>]+>", "", s or "")).strip()


def _parse(r):
    """Parser toleran untuk teks template engine.

    Aturannya sederhana: tidak ada baris berisi yang dibuang. Baris yang tidak cocok
    dengan penanda apa pun tetap masuk sebagai baris teks biasa, jadi perintah baru
    tidak pernah tampil sebagai teks acak yang berantakan atau hilang.
    """
    text = r.get("text") if isinstance(r, dict) else str(r)
    kb = (r.get("kb") if isinstance(r, dict) else None) or []
    title = ""
    tips = []
    blocks = []
    cur = None
    tips_next = False

    def newblock(t=None):
        b = {"title": t or [], "rows": []}
        blocks.append(b)
        return b

    for raw in (text or "").split("\\n"):
        line = raw.rstrip()
        if not line.strip():
            continue
        line = MARK_SUB.sub("\\u21b3", line)
        line = MARK_ROW.sub("\\u203a", line)
        s = line.strip()
        vis = _vis(s)
        if not vis or _decor(vis):
            # garis titik-titik adalah pemisah tips: baris sesudahnya adalah tips
            if _re.fullmatch(r"[\\u00b7\\s]+", vis or ""):
                tips_next = True
            continue
        if "WISPHAVEN" in vis.upper() and len(vis) < 40:
            continue
        m = TITLE_RE.search(s)
        if m and not title:
            title = _vis(m.group(1))
            continue
        if tips_next or s.startswith("\\U0001F4A1"):
            tips.extend(_parts(s))
            tips_next = False
            continue
        if s[0] in "\\u2726\\u2727\\u25c6\\u25c7\\u25a0\\u25a1\\u25b6":
            cur = newblock(_parts(s[1:].strip()))
            continue
        if s[0] in BULLETS:
            if cur is None:
                cur = newblock()
            cur["rows"].append({"t": _parts(s[1:].strip()), "subs": [], "kind": "row"})
            continue
        indent = len(line) - len(line.lstrip())
        if s[0] in SUBS or indent >= 9:
            body = s[1:].strip() if s[0] in SUBS else s
            if cur and cur["rows"]:
                cur["rows"][-1]["subs"].append(_parts(body))
                continue
        if cur is None:
            cur = newblock()
        cur["rows"].append({"t": _parts(s), "subs": [], "kind": "plain" if indent < 5 else "row"})

    if not blocks and vis:
        # pengaman terakhir: jangan pernah mengembalikan layar kosong
        newblock().setdefault("rows", []).append({"t": _parts(text or ""), "subs": [], "kind": "plain"})

    buttons = []
    for row in kb:
        line = []
        for btn in row:
            label = btn[0] if isinstance(btn, (list, tuple)) else str(btn)
            cb = btn[1] if isinstance(btn, (list, tuple)) and len(btn) > 1 else ""
            if cb.split(" ")[0] in NATIVE_CB:
                # aksi ini sudah punya UI native di web (peta, pertemuan, battle);
                # tombol versi Telegram-nya disembunyikan supaya tidak jadi jalan buntu.
                continue
            line.append({"label": _strip_emoji(_re.sub(r"<[^>]+>", "", label)), "cb": cb})
        if line:
            buttons.append(line)
    return {"title": title, "blocks": blocks, "tips": tips, "buttons": buttons}


def _dispatch(st, cmd, args, title=None, icon=None):
    tg = st["name"]
    a = list(args or [])
    if cmd in ("profile",):
        return cb.cmd_profile(st, a, tg)
    if cmd == "bag":
        return cb.cmd_bag(st, a, tg)
    if cmd == "name":
        return cb.cmd_name(st, a, tg)
    if cmd == "daily":
        return cb.cmd_daily(st, a, tg)
    if cmd == "quest":
        return cb.cmd_quest(st, a, tg)
    if cmd == "badge":
        return cbd.cmd_badge(st, a, tg)
    if cmd == "revoke":
        return cbd.cmd_revoke(st, a, tg)
    if cmd == "wisp":
        return cb.cmd_wisp(st, a, tg)
    if cmd == "wispinfo":
        return cb.cmd_wispinfo(st, a, tg)
    if cmd == "team":
        return cb.cmd_team(st, a, tg)
    if cmd == "release":
        return cb.cmd_release(st, a, tg)
    if cmd == "pack":
        return cb.cmd_pack(st, a, tg)
    if cmd == "menu":
        return cb.cmd_menu(st, a, tg)
    if cmd == "help":
        return cb.cmd_help(st, a, tg)
    if cmd == "rumah":
        return ch.cmd_rumah(st, a, tg)
    if cmd == "play":
        return ch.cmd_play(st, a, tg)
    if cmd == "rest":
        return ch.cmd_rest(st, a, tg)
    if cmd == "furnish":
        return ch.cmd_furnish(st, a, tg)
    if cmd == "nest":
        return ch.cmd_nest(st, a, tg)
    if cmd == "breed":
        return ch.cmd_breed(st, a, tg)
    if cmd == "workbench":
        return ch.cmd_workbench(st, a, tg)
    if cmd == "mix":
        return ch.cmd_mix(st, a, tg)
    if cmd == "toko":
        return ct.cmd_toko(st, a, tg)
    if cmd in gd.SHOPS:
        return ct.cmd_shop(st, a, tg, cmd)
    if cmd == "equipment":
        return ct.cmd_equipment(st, a, tg)
    if cmd == "equip":
        return ct.cmd_equip(st, a, tg)
    if cmd == "unequip":
        return ct.cmd_unequip(st, a, tg)
    if cmd == "use":
        return ct.cmd_use(st, a, tg)
    if cmd == "give":
        return ct.cmd_give(st, a, tg)
    if cmd == "sell":
        return ct.cmd_sell(st, a, tg)
    if cmd == "notif":
        return ct.cmd_notif(st, a, tg)
    if cmd == "bazaar":
        return [ct.bazaar_view(st)]
    if cmd in ("explore", "battle", "flee", "orbmenu", "orb", "reroll", "rune"):
        return [engine.reply(engine.rej("Aksi ini ada di layar utama",
                                        tips="Buka dari peta (Jelajah) atau dari kartu pertemuan."))]
    if cmd == "ya":
        return engine.run_confirmation(st, a, True, lambda c, x, t=None, i=None: _dispatch(st, c, x))
    if cmd == "tidak":
        return engine.run_confirmation(st, a, False, lambda c, x, t=None, i=None: _dispatch(st, c, x))
    return [engine.reply(engine.rej("Perintah tidak dikenal: %s" % _html.escape(cmd)))]


def screen(cmdstr):
    """Jalankan satu perintah engine dan kembalikan layar terstruktur."""
    st = _st()
    text = (cmdstr or "").strip()
    if text.startswith("cmd:"):
        text = text[4:]
    bits = text.split()
    if not bits:
        return _err("Perintah kosong")
    out = _dispatch(st, bits[0].lower(), bits[1:])
    save()
    return json.dumps({"ok": True, "screens": [_parse(r) for r in out], "snap": _snapx(st)})
`},Ao="https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";let Qt=null,bs=null;async function Zm(e){e({pct:4,label:"menyiapkan mesin"});const n=await import(Ao+"pyodide.mjs");e({pct:26,label:"mengunduh mesin Python"}),Qt=await n.loadPyodide({indexURL:Ao}),e({pct:74,label:"menulis engine WispHaven"}),Qt.FS.mkdirTree("/wh");for(const t in Io)Qt.FS.writeFile("/wh/"+t,Io[t]);e({pct:88,label:"menyalakan engine"}),await Qt.runPythonAsync("import sys; sys.path.insert(0, '/wh'); import engine, web_extra"),bs=Qt.globals.get("web_extra"),e({pct:97,label:"menyiapkan lembah"})}function ef(e){let n=null;try{n=bs[e]}catch{n=null}if(typeof n!="function")try{n=bs.getattr(e)}catch{n=null}if(typeof n!="function")throw new Error("web_extra."+e+" tidak ada");return n}function Vd(e,...n){const t=ef(e);try{return String(t(...n))}finally{t.destroy()}}function ve(e,...n){return JSON.parse(Vd(e,...n))}const ke={boot:e=>ve("boot",e||""),dump:()=>Vd("dump"),reset:()=>ve("reset"),snapshot:()=>ve("snapshot"),newGame:e=>ve("new_game",e),pickStarter:e=>ve("pick_starter",e),explore:e=>ve("explore",e),battleRoll:()=>ve("battle_roll"),battleRun:e=>ve("battle_run",e),battleReroll:()=>ve("battle_reroll"),catch:e=>ve("catch",e),flee:()=>ve("flee"),setTeam:(e,n)=>ve("set_team",e,n),screen:e=>ve("screen",e),clearNotices:()=>ve("clear_notices")};function nf(e,n,t){e.width=96,e.height=40;const i=e.getContext("2d"),s={meadow:["#8fd3ff","#7acb6a","#4f9f45","#ffe27a"],ember:["#5a2a2a","#3a1d1d","#c2461f","#ffb347"],forest:["#6fa88f","#2f6b3c","#1f4a2b","#9be37f"],shore:["#9fe1ff","#e9d8a0","#3b8fd0","#ffffff"],cave:["#25203a","#3b3550","#6b6490","#9fe7ff"],ridge:["#ffb3a0","#8f6f8f","#5b4a7a","#ffe08a"],ruins:["#3c3a50","#6c6a78","#4a485a","#c9a0ff"]},[o,u,d,k]=s[n]||s.meadow,h=tf("scene-"+n);i.fillStyle=o,i.fillRect(0,0,96,40);for(let c=0;c<40;c++)i.fillStyle=k+"55",i.fillRect(Math.floor(h()*96),Math.floor(h()*18),1,1);i.fillStyle=d;for(let c=0;c<96;c++){const y=8+Math.sin(c/7+n.length)*4+Math.sin(c/3)*1.5;i.fillRect(c,Math.round(26-y),1,Math.round(y))}i.fillStyle=u,i.fillRect(0,26,96,14);for(let c=0;c<26;c++){const y=Math.floor(h()*96),w=27+Math.floor(h()*12);i.fillStyle=c%3?d:k,i.fillRect(y,w,1,1),n==="meadow"&&c%3===0&&i.fillRect(y,w-1,1,1)}if(n==="forest")for(let c=0;c<7;c++){const y=4+c*14+Math.floor(h()*4);i.fillStyle="#3a2a1a",i.fillRect(y,20,2,7),i.fillStyle="#1f6a34",i.fillRect(y-3,12,8,9),i.fillStyle="#2b8a46",i.fillRect(y-2,10,6,3)}if(n==="ember")for(let c=0;c<5;c++)i.fillStyle="#ff7a2a",i.fillRect(10+c*18,30+c%2*3,8,1),i.fillStyle="#ffd36b",i.fillRect(12+c*18,30+c%2*3,3,1);if(n==="shore"){i.fillStyle="#3b8fd0",i.fillRect(0,26,96,6);for(let c=0;c<96;c+=6)i.fillStyle="#fff",i.fillRect(c,26+(c%12?0:1),3,1)}if(n==="cave")for(let c=0;c<9;c++){const y=4+c*11;i.fillStyle="#4b4570";for(let w=0;w<5+c%3*2;w++)i.fillRect(y+(w<3?0:1),w,3-Math.floor(w/3),1)}if(n==="ridge")for(let c=0;c<5;c++){const y=5+c*20;i.fillStyle="#5b4a7a";for(let w=0;w<14;w++)i.fillRect(y-w/2,26-w,w+1,1)}if(n==="ruins")for(let c=0;c<6;c++){const y=6+c*16;i.fillStyle="#8a8798",i.fillRect(y,14+c%2*3,4,13),i.fillStyle="#a9a6b8",i.fillRect(y-1,13+c%2*3,6,2)}if(t){i.fillStyle="rgba(10,10,50,0.55)",i.fillRect(0,0,96,40);for(let c=0;c<14;c++)i.fillStyle="#fff",i.fillRect(Math.floor(h()*96),Math.floor(h()*16),1,1)}e.style.imageRendering="pixelated"}function tf(e){let n=1779033703^e.length;for(let r=0;r<e.length;r++)n=Math.imul(n^e.charCodeAt(r),3432918353),n=n<<13|n>>>19;let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}const $d={"Heartstring Anklet":"equip/heartstringanklet.png","Moonlight Trinket":"equip/moonlighttrinket.png","Dewdrop Trinket":"equip/dewdroptrinket.png","Legendary Tamer":"badge/legendarytamer.png","Home Sweet Home":"badge/homesweethome.png","Forgotten Ruins":"loc/ruins.png","Ancient Tablet":"item/ancienttablet.png","Promise Collar":"equip/promisecollar.png","Ribbon Trinket":"equip/ribbontrinket.png","Element Master":"badge/elementmaster.png","Whisper Forest":"loc/forest.png","Moonberry Pie":"item/favoritedish.png","Huedrop Bloom":"item/huedrop_bloom.png","Huedrop Ember":"item/huedrop_ember.png","Anchor Anklet":"equip/anchoranklet.png","Dream Trinket":"equip/dreamtrinket.png","Petal Trinket":"equip/petaltrinket.png","Spring Anklet":"equip/springanklet.png","Cinder Shard":"item/cindershard.png","Echo Crystal":"item/echocrystal.png","Essence Pack":"item/essencepack.png","Huedrop Dawn":"item/huedrop_dawn.png","Huedrop Dusk":"item/huedrop_dusk.png","Huedrop Tide":"item/huedrop_tide.png","Pure Essence":"item/pureessence.png","Rift Compass":"item/riftcompass.png","Stone Bundle":"item/stonebundle.png","Frost Collar":"equip/frostcollar.png","Heart Collar":"equip/heartcollar.png","Thorn Collar":"equip/thorncollar.png","Shiny Hunter":"badge/shinyhunter.png","Ember Crater":"loc/ember.png","Focus Tonic":"item/focustonic.png","Guard Tonic":"item/grandtonic.png","Herb Bundle":"item/herbbundle.png","Pack Slot 2":"item/packslot2.png","Pack Slot 3":"item/packslot3.png","Relic Shard":"item/relicshard.png","Wood Bundle":"item/woodbundle.png","Dash Anklet":"equip/dashanklet.png","Moon Collar":"equip/mooncollar.png","Pebble Fang":"equip/pebblefang.png","Reed Anklet":"equip/reedanklet.png","Solar Crown":"equip/solarcrown.png","Sun Trinket":"equip/suntrinket.png","Wool Collar":"equip/woolcollar.png","First Catch":"badge/firstcatch.png","Meadow Path":"loc/meadow.png","Ember Loaf":"item/emberloaf.png","Ginger Tea":"item/gingertea.png","Honey Stew":"item/honeystew.png","Magma Core":"item/magmacore.png",Pearlshell:"item/pearlshell.png","Pure Stone":"item/purestone.png","Silver Orb":"item/silverorb.png",Skyfeather:"item/skyfeather.png","Dew Anklet":"equip/dewanklet.png","Ember Fang":"equip/emberfang.png","Glass Fang":"equip/glassfang.png","Kyori Leaf":"equip/kyorileaf.png","Spark Fang":"equip/sparkfang.png","Venom Fang":"equip/venomfang.png",Nightshade:"equipleg/venomfang.png",Flintquill:"wisp/1.png",Cinderwyrm:"wisp/5.png",Cloverhoof:"wisp/32.png",Umbrasting:"wisp/47.png",Prismcrest:"wisp/50.png","Tide Shore":"loc/shore.png","Dawn Ridge":"loc/ridge.png","Ember Rune":"rune/ember.png","Bloom Rune":"rune/bloom.png",Konstruksi:"build/unbuilt_construction.png","Bloom Orb":"item/bloomorb.png","Clear Dew":"item/cleardew.png",Dawnprism:"item/dawnprism.png",Duskstone:"item/duskstone.png","Elder Sap":"item/eldersap.png","Ember Orb":"item/emberorb.png","Moon Comb":"item/mooncomb.png","Pure Herb":"item/pureherb.png","Pure Hide":"item/pureraw.png","Pure Wood":"item/purewood.png","Rice Roll":"item/riceroll.png",Starflare:"item/starflare.png",Tideglass:"item/tideglass.png",Maelstrom:"equip/maelstrom.png",Everbloom:"equipleg/woolcollar.png",Flarepelt:"wisp/6.png",Shellward:"wisp/15.png",Coilthorn:"wisp/38.png",Antlerith:"wisp/42.png",Jormuvine:"wisp/43.png",Gloomhoot:"wisp/45.png",Penumbris:"wisp/48.png","Max Tamer":"badge/maxtamer.png","Echo Cave":"loc/cave.png","Tide Rune":"rune/tide.png","Dusk Rune":"rune/dusk.png","Dawn Rune":"rune/dawn.png","Rumah Lv1":"build/house_lv_1.png","Rumah Lv2":"build/house_lv_2.png","Rumah Lv3":"build/house_lv_3.png","Rumah Lv4":"build/house_lv_4.png","Rumah Lv5":"build/house_lv_5.png",Workbench:"build/workbench.png",Legendary:"rar/legendary.png",Eksklusif:"rar/excl.png",Wildhide:"item/bahanmentah.png","Clay Orb":"item/clayorb.png","Dawn Orb":"item/dawnorb.png","Dusk Orb":"item/duskorb.png","Gold Orb":"item/goldorb.png","Hue Drop":"item/huedrop.png","Link Egg":"item/linkegg.png",Luckleaf:"item/luckleaf.png",Sunpetal:"item/sunpetal.png","Tide Orb":"item/tideorb.png",Gloaming:"equipleg/anchoranklet.png",Wildfire:"equipleg/dashanklet.png",Downpour:"equipleg/dewanklet.png",Daybreak:"equipleg/heartcollar.png",Colossus:"equipleg/pebblefang.png",Coalbeet:"wisp/3.png",Pondling:"wisp/9.png",Dewshell:"wisp/10.png",Rosewing:"wisp/12.png",Razorfin:"wisp/16.png",Claspell:"wisp/18.png",Marshjaw:"wisp/19.png",Steamkit:"wisp/20.png",Abyssong:"wisp/21.png",Inchling:"wisp/30.png",Mossback:"wisp/39.png",Mossgard:"wisp/40.png",Wraithel:"wisp/46.png",Voltwing:"wisp/49.png","Max Wisp":"badge/maxwisp.png","Nest Lv1":"build/nest_lv_1.png","Nest Lv2":"build/nest_lv_2.png","Nest Lv3":"build/nest_lv_3.png",Uncommon:"rar/uncommon.png",Essence:"item/essence.png",Glowcap:"item/glowcap.png",Lantern:"item/lantern.png","Old Map":"item/oldmap.png",Inferno:"equip/inferno.png",Reverie:"equipleg/dreamtrinket.png",Glacier:"equipleg/frostcollar.png",Eclipse:"equipleg/mooncollar.png",Blossom:"equipleg/petaltrinket.png",Tempest:"equipleg/sparkfang.png",Kindlet:"wisp/2.png",Solmane:"wisp/8.png",Quackle:"wisp/11.png",Pinchet:"wisp/14.png",Inkwell:"wisp/17.png",Whiskit:"wisp/23.png",Vinekin:"wisp/24.png",Nibblet:"wisp/25.png",Crumbit:"wisp/27.png",Fluttle:"wisp/28.png",Hornbit:"wisp/31.png",Brindle:"wisp/34.png",Bramble:"wisp/35.png",Gumleaf:"wisp/37.png",Mammoss:"wisp/41.png",Skyhalo:"wisp/52.png",Breeder:"badge/breeder.png",Herbal:"item/herbal.png",Toybox:"item/toybox.png",Wicker:"item/wicker.png",Cinder:"equipleg/ribbontrinket.png",Zephyr:"equipleg/springanklet.png",Aurora:"equipleg/suntrinket.png",Ashpup:"wisp/4.png",Magmaw:"wisp/7.png",Jetfin:"wisp/13.png",Fledge:"wisp/22.png",Hoplet:"wisp/26.png",Buzzle:"wisp/29.png",Fernox:"wisp/33.png",Maskit:"wisp/44.png",Aurorn:"wisp/51.png","Dex 10":"badge/dex10.png","Dex 25":"badge/dex25.png","Dex 52":"badge/dex52.png",Hearth:"toko/hearth.png",Tavern:"toko/tavern.png",Armory:"toko/armory.png",Bazaar:"toko/bazaar.png",Common:"rar/common.png",Feast:"item/feast.png",Plush:"item/plush.png",Tonic:"item/tonic.png",Glyph:"equip/sigil.png",Umbra:"equip/umbra.png",Abyss:"equipleg/dewdroptrinket.png",Magma:"equipleg/emberfang.png",Shard:"equipleg/glassfang.png",Glade:"equipleg/reedanklet.png",Briar:"equipleg/thorncollar.png",Shoot:"wisp/36.png",Forge:"toko/forge.png",Might:"rune/might.png",Swift:"rune/swift.png",Lucky:"rune/lucky.png",Ember:"elem/ember.png",Bloom:"elem/bloom.png",Batu:"item/batu.png",Bite:"item/bite.png",Bowl:"item/bowl.png",Kayu:"item/kayu.png",Pack:"item/pack.png",Zest:"item/zest.png",Brew:"toko/brew.png",Heal:"rune/heal.png",Tide:"elem/tide.png",Dusk:"elem/dusk.png",Dawn:"elem/dawn.png",Rare:"rar/rare.png",Epic:"rar/epic.png",Bed:"item/bed.png",Rug:"item/rug.png"},Ve="./a2/",rf=Object.keys($d),tn=e=>(e||"").replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{1F1E6}-\u{1F1FF}\u{2190}-\u{21FF}\u{FE0F}\u{200D}\u{2300}-\u{23FF}\u{25A0}-\u{25FF}\u{2B50}\u{2728}]/gu,"").replace(/\s*·\s*·+/g," · ").replace(/^[·\s]+/,"").replace(/\s{2,}/g," ").trim(),af=e=>{const n=tn(e||"");for(const t of rf)if(n.includes(t))return Ve+$d[t];return null},S=({n:e,s:n=20,cls:t=""})=>l.jsx("img",{className:"ico "+t,src:Ve+e,width:n,height:n,alt:"",draggable:!1}),Qn=({t:e,s:n=18})=>{const t=af(e);return t?l.jsx("img",{className:"ico",src:t,width:n,height:n,alt:"",draggable:!1}):null},qe=qo.memo(function({dex:n,shiny:t=!1,size:r=64,flip:a=!1,dim:i=!1}){const s=a?{transform:"scaleX(-1)"}:void 0;return l.jsxs("span",{className:"spr"+(i?" dim":""),style:{width:r,height:r},children:[l.jsx("img",{src:Ve+"wisp/"+n+".png",width:r,height:r,alt:"",draggable:!1,style:s}),t&&l.jsx("img",{className:"shine",src:Ve+"status/shiny_overlay.png",width:r,height:r,alt:"",draggable:!1,style:s})]})});qo.memo(function({loc:n,night:t}){const r=D.useRef(null);return D.useEffect(()=>{r.current&&nf(r.current,n,t)},[n,t]),l.jsx("canvas",{className:"scene",ref:r})});const Qr=({v:e,max:n,kind:t="hp"})=>l.jsx("div",{className:"bar "+t,children:l.jsx("i",{style:{width:Math.max(0,Math.min(100,e/n*100))+"%"}})}),Ei=e=>tn(Ke.RARITY_LABEL[e]||""),sf=[["clay","Clay","clayorb"],["silver","Silver","silverorb"],["gold","Gold","goldorb"],["aura","Aura","emberorb"]];function lf({stage:e,secs:n}){return l.jsxs("div",{className:"boot",children:[l.jsx("div",{className:"boot-logo",children:l.jsx("b",{children:"WISPHAVEN"})}),l.jsx("div",{className:"boot-sub",children:"Misty Haven Valley"}),l.jsx("div",{className:"boot-track",children:l.jsx("i",{style:{width:e.pct+"%"}})}),l.jsxs("div",{className:"boot-row",children:[l.jsxs("span",{children:[e.label,"…"]}),l.jsxs("span",{children:[e.pct,"%"]})]}),l.jsx("div",{className:"boot-note",children:"Mesin game (Python asli) dimuat sekali di browser. Buka pertama ±10–15 detik di HP, berikutnya ±3 detik."}),l.jsxs("div",{className:"boot-secs",children:[n,"s"]})]})}function of({screens:e,onClose:n,onCmd:t,busy:r}){return l.jsx("div",{className:"sheet-wrap",onClick:n,children:l.jsxs("div",{className:"sheet",onClick:a=>a.stopPropagation(),children:[l.jsxs("div",{className:"sheet-top",children:[l.jsx("b",{children:e[0]&&e[0].title?e[0].title:"WispHaven"}),l.jsx("button",{type:"button",className:"x",onClick:n,children:"Tutup"})]}),l.jsx("div",{className:"sheet-body",children:e.map((a,i)=>l.jsxs("div",{children:[a.blocks.map((s,o)=>l.jsxs("div",{className:"card",children:[s.title.length>0&&l.jsxs("h3",{children:[l.jsx(Qn,{t:s.title.map(u=>u[1]).join(""),s:22})," ",s.title.map((u,d)=>u[0]?l.jsx("b",{children:u[1]},d):l.jsx("span",{children:u[1]},d))]}),s.rows.map((u,d)=>u.kind==="plain"?l.jsxs("div",{className:"splain",children:[u.t.map((k,h)=>k[0]?l.jsx("b",{children:k[1]},h):l.jsx("span",{children:k[1]},h)),u.subs.map((k,h)=>l.jsx("div",{className:"dim sub",children:k.map((c,y)=>c[0]?l.jsx("b",{children:c[1]},y):l.jsx("span",{children:c[1]},y))},h))]},d):l.jsxs("div",{className:"srow",children:[l.jsx(Qn,{t:u.t.map(k=>k[1]).join(""),s:20}),l.jsxs("div",{children:[l.jsx("div",{children:u.t.map((k,h)=>k[0]?l.jsx("b",{children:k[1]},h):l.jsx("span",{children:k[1]},h))}),u.subs.map((k,h)=>l.jsxs("div",{className:"dim sub",children:[l.jsx(Qn,{t:k.map(c=>c[1]).join(""),s:16})," ",k.map((c,y)=>c[0]?l.jsx("b",{children:c[1]},y):l.jsx("span",{children:c[1]},y))]},h))]})]},d))]},o)),a.tips.length>0&&l.jsx("div",{className:"tips",children:a.tips.map((s,o)=>s[0]?l.jsx("b",{children:s[1]},o):l.jsx("span",{children:s[1]},o))}),a.buttons.length>0&&l.jsx("div",{className:"kb",children:a.buttons.map((s,o)=>l.jsx("div",{className:"kbrow",children:s.map((u,d)=>l.jsxs("button",{type:"button",className:"btn",disabled:r,onClick:()=>t(u.cb),children:[l.jsx(Qn,{t:u.label,s:18})," ",u.label]},d))},o))})]},i))})]})})}function uf(){const[e,n]=D.useState(()=>Ym()),t=!0,[r,a]=D.useState({pct:0,label:"memulai"}),[i,s]=D.useState(0),[o,u]=D.useState(!1),[d,k]=D.useState(null),[h,c]=D.useState("map"),[y,w]=D.useState(null),[E,H]=D.useState(!1),[f,p]=D.useState(240),[g,_]=D.useState("meadow"),[T,C]=D.useState([]),[L,I]=D.useState(null),[P,B]=D.useState(null),[A,bn]=D.useState(!1),[je,Ot]=D.useState(()=>{try{return localStorage.getItem("whw.theme")||"dark"}catch{return"dark"}}),[rt,Mt]=D.useState(""),[Bt,N]=D.useState(0),[R,O]=D.useState(null),[$,ee]=D.useState(!1),[Ze,He]=D.useState(1),[at,ln]=D.useState(1),[Y,ml]=D.useState(null),[fl,Qa]=D.useState(null),[Va,Yd]=D.useState(!1),gl=typeof location<"u"&&new URLSearchParams(location.search).get("t")||"",$a=D.useRef(null),Ya=D.useRef(null),Ft=m=>{const b=(Array.isArray(m)?m:[m]).map(tn).filter(Boolean);b.length&&C(x=>[...x,...b].slice(-40))};D.useEffect(()=>{if(Va)return;let m=!0;const b=Date.now(),x=setInterval(()=>m&&s(Math.round((Date.now()-b)/100)/10),100);return(async()=>{try{await Zm(Wn=>m&&a(Wn));const M=e,se=ke.boot(M);if(!m)return;k(se.snap),u(!0),a({pct:100,label:"siap"}),Ft(M?"Save dimuat.":"Selamat datang di Misty Haven Valley.")}catch(M){a({pct:100,label:"gagal memuat: "+(M&&M.message?M.message:M)})}finally{clearInterval(x),m&&Yd(!0)}})(),()=>{m=!1,clearInterval(x)}},[t,Va]),D.useEffect(()=>{$a.current&&($a.current.scrollTop=$a.current.scrollHeight)},[T]),D.useEffect(()=>{document.body.style.background=je==="light"?"#f5f2fb":"#12101c";try{localStorage.setItem("whw.theme",je)}catch{}},[je]),D.useEffect(()=>{if(!o||!d)return;const m=setTimeout(()=>{try{const b=ke.dump();Xm(b)&&n(b)}catch{}},700);return()=>clearTimeout(m)},[d,o]),D.useEffect(()=>{if(!P||P.done)return;const m=setTimeout(()=>{const b=P.i+1;if(b>=P.steps.length){B({...P,done:!0});const M=d.pending;w({art:it(h)?h:"meadow",sprite:M?{dex:M.dex,shiny:M.shiny}:null,gold:P.win&&P.gold||0,lines:P.win?["Pertarungan dimenangkan!",M?M.name+" melemah, siap ditangkap.":"Lawan mundur."]:["Kamu kalah kali ini.","Wisp liar kabur ke semak."]});return}const x=P.steps[b];B({...P,i:b,php:x.php,ehp:x.ehp,hit:x.side==="e"?"e"+x.unit:"p"+x.unit,pop:x.dmg,popSide:x.side,popCrit:x.crit})},P.i<0?250:520);return()=>clearTimeout(m)},[P]);const Pe=async(m,b)=>{if(!A){bn(!0);try{const x=await m();return x&&x.snap&&k(x.snap),x&&x.err&&Ft("⛔ "+x.err),x&&x.msgs&&Ft(x.msgs),b&&b(x),x}catch(x){Ft("⛔ "+(x&&x.message?x.message:x))}finally{bn(!1)}}},z=m=>Pe(()=>{const b=ke.screen(m);return O(b.screens),b});if(!Va||!o)return l.jsx(lf,{stage:r,secs:i});if(!d)return l.jsx("div",{className:"card",children:"Engine siap, tapi state tidak terbaca."});const hl=async m=>{await Pe(()=>ke.newGame(m||"Tamer")),c("map")},Xd=async m=>{await Pe(()=>ke.pickStarter(m))};if(!d.started||!d.chosen){const m=[[9,"pondling"],[22,"fledge"],[2,"kindlet"]];return l.jsxs("div",{className:"app","data-theme":je,children:[l.jsxs("div",{className:"hero",children:[l.jsx("div",{className:"logo",children:l.jsx("b",{children:"WISPHAVEN"})}),l.jsx("div",{className:"tag",children:"Misty Haven Valley"}),l.jsxs("div",{className:"hero-art",children:[l.jsx(qe,{dex:9,size:96}),l.jsx(qe,{dex:22,size:96}),l.jsx(qe,{dex:2,size:96})]}),l.jsx("p",{className:"story",children:"Kabut tipis turun di lembah. Lentera tua berkedip, dan dari balik semak seekor Wisp kecil mengintip."})]}),d.started?l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(S,{n:"menu/team.png",s:22})," Pilih Wisp pertamamu"]}),l.jsx("div",{className:"dim",children:"Gratis · Lv3 · Affection 20 · Mood 60"}),l.jsx("div",{className:"starters",children:m.map(([b,x])=>l.jsxs("button",{type:"button",className:"starter",disabled:A,onClick:()=>Xd(x),children:[l.jsx(qe,{dex:b,size:72}),l.jsx("b",{children:Ke.SPECIES[String(b)][0]}),l.jsxs("span",{children:[l.jsx(S,{n:"elem/"+Ke.SPECIES[String(b)][2]+".png",s:16})," ",Ke.SPECIES[String(b)][2]," · ",Ei(Ke.SPECIES[String(b)][3])]})]},x))})]}):l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(S,{n:"menu/profile.png",s:22})," Nama Tamer"]}),l.jsx("input",{className:"in",value:rt,maxLength:24,placeholder:"Nama Tamer",onChange:b=>Mt(b.target.value),onKeyDown:b=>{b.key==="Enter"&&hl(rt.trim())}}),l.jsx("div",{className:"dim",children:"Dipakai di profil dan sapaan. Maksimal 24 huruf."})]}),l.jsx("div",{className:"bar-bottom",children:d.started?l.jsx("div",{className:"hint",children:"Ketuk salah satu Wisp di atas"}):l.jsx("button",{type:"button",className:"btn primary wide",disabled:!rt.trim()||A,onClick:()=>hl(rt.trim()),children:"Mulai"})})]})}const kl=[{k:"home",x:46,label:"Rumah",art:"home"},{k:"town",x:20,label:"Pasar",art:"town"},{k:"meadow",x:54,label:"Meadow Path",art:"meadow"},{k:"forest",x:22,label:"Whisper Forest",art:"forest"},{k:"ember",x:58,label:"Ember Crater",art:"ember"},{k:"shore",x:24,label:"Tide Shore",art:"shore"},{k:"cave",x:56,label:"Echo Cave",art:"cave"},{k:"ridge",x:24,label:"Dawn Ridge",art:"ridge"},{k:"ruins",x:54,label:"Forgotten Ruins",art:"ruins"}],Dn=gl?gl==="night":d.night,Jd=m=>`url(${Ve}scene/${m}_${Dn?"night":"day"}.png)`,Zd=(()=>{try{return new URLSearchParams(location.search).has("all")}catch{return!1}})(),bl=m=>Zd||(d.locs||[]).includes(m),it=m=>["meadow","forest","ember","shore","cave","ridge","ruins"].includes(m),ep=m=>{if(m==="home"||m==="town"){c(m);return}if(!bl(m)){Ft("Lokasi ini belum terbuka. Naikkan level Tamer dulu.");return}_(m),c(m)},np=()=>{const m=kl.length*118,b=kl.map((x,M)=>({...x,y:70+M*118,locked:it(x.k)&&!bl(x.k)}));return l.jsxs("div",{className:"mapwrap",children:[l.jsx("div",{className:"mapsky"}),l.jsxs("div",{className:"map",style:{height:m},children:[l.jsx("svg",{className:"trail",viewBox:`0 0 100 ${m}`,preserveAspectRatio:"none",children:b.slice(1).map((x,M)=>{const se=b[M];return l.jsx("line",{x1:se.x,y1:se.y,x2:x.x,y2:x.y,strokeDasharray:"2 3",strokeWidth:"1.1"},x.k)})}),b.map((x,M)=>l.jsxs("button",{type:"button",className:"node"+(x.locked?" locked":"")+(M===0?" first":""),style:{left:x.x+"%",top:x.y},onClick:()=>ep(x.k),children:[l.jsx("span",{className:"nodepic",style:{backgroundImage:Jd(x.art)}}),l.jsx("span",{className:"nodelabel",children:x.label}),x.locked&&l.jsx("span",{className:"nodelock",children:l.jsx(S,{n:"status/lock.png",s:16})}),!x.locked&&x.k==="home"&&l.jsx("span",{className:"nodetag",children:d.house.lv>=1?"Lv"+d.house.lv:""})]},x.k))]})]})},tp=()=>{const m=y;return m?l.jsxs("div",{className:"cut",onClick:()=>w(null),children:[l.jsxs("div",{className:"cut-scene",style:{backgroundImage:`url(${Ve}scene/port/${m.art}_${Dn?"night":"day"}.png), url(${Ve}scene/${m.art}_${Dn?"night":"day"}.png)`},children:[m.sprite&&l.jsx("div",{className:"cut-spr",children:l.jsx(qe,{dex:m.sprite.dex,shiny:m.sprite.shiny,size:92})}),m.gold?l.jsx("div",{className:"cut-gold"+(m.gold<0?" minus":""),children:m.gold>0?"+"+m.gold+" G":m.gold+" G"}):null]}),l.jsxs("div",{className:"cut-box",children:[m.lines.map((b,x)=>l.jsx("div",{className:"cut-line",style:{animationDelay:x*.35+"s"},children:b},x)),l.jsx("div",{className:"cut-tap",children:"ketuk untuk lanjut"})]})]}):null},q=d.pending,Un=d.team||[],rp=m=>d.cat&&d.cat[m]&&d.cat[m].name?tn(d.cat[m].name):tn(m),yl=m=>m==="aura"?d.bag[(q?q.elem:"ember")+"orb"]||0:d.bag[m+"orb"]||0,ce=d.wisps.find(m=>m.id===Bt)||d.wisps[0],ap={1:"Battle",2:"Wisp",3:"Tamer",4:"Bahan"},ip=()=>Pe(()=>ke.explore(h),m=>{const b=Ya.current?Ya.current.clientWidth:380;p(Math.max(40,Math.round(b*.84-78))),H(!0),setTimeout(()=>H(!1),1220);const x=se=>setTimeout(()=>w(se),1240),M=it(h)?h:"meadow";m.wild?x({art:M,sprite:m.snap&&m.snap.pending?{dex:m.snap.pending.dex,shiny:m.snap.pending.shiny}:null,lines:["Kamu menyusuri "+Ke.LOCATIONS[h][0]+".","Wisp liar muncul dari balik semak!"]}):m.gold?x({art:M,gold:m.gold,lines:["Jejakmu membawa hasil.","+"+m.gold+" Gold masuk kantong."]}):m.items&&Object.keys(m.items).length?x({art:M,lines:["Kamu menemukan sesuatu.",Object.keys(m.items).map(se=>rp(se)+" x"+m.items[se]).join(", ")]}):x({art:M,lines:["Kamu menyusuri "+Ke.LOCATIONS[h][0]+".","Tidak ada apa-apa kali ini."]})}),sp=()=>Pe(()=>ke.battleRoll(),m=>{m.runes&&I(m.runes)}),lp=m=>Pe(()=>ke.battleRun(m),b=>{if(!b.steps)return;I(null);const x=Un.map(M=>M?M.hp:0);B({steps:b.steps,i:-1,php:x,ehp:b.ehp0,units:b.units,ehp0:b.ehp0,win:b.win,done:!1,msgs:b.msgs,gold:b.gold})}),op=()=>Pe(()=>ke.battleReroll(),m=>{m&&m.runes&&m.runes.length&&I(m.runes),m&&m.done===!1&&m.screens&&m.screens.length&&O(m.screens)}),up=m=>Pe(()=>ke.catch(m),b=>{b.caught&&w({art:it(h)?h:"meadow",sprite:b.snap&&b.snap.wisps&&b.snap.wisps.length?b.snap.wisps[b.snap.wisps.length-1]:null,lines:["Orb melayang... dan mengunci.","Wisp baru masuk timmu!"]})}),_l=()=>Pe(()=>ke.flee()),dp=()=>{const m=P.units||[],b=P.php||[];return l.jsxs("div",{className:"card battle",children:[l.jsxs("div",{className:"bhead",children:[l.jsxs("span",{children:[l.jsx(S,{n:"menu/battle.png",s:20})," Pertarungan"]}),l.jsxs("span",{className:"dim",children:["Ronde ",P.steps[Math.max(0,P.i)]?.r||0]})]}),l.jsxs("div",{className:"arena",children:[l.jsx("div",{className:"side",children:Un.map((x,M)=>{const se=m.find(vp=>vp.i===M),Wn=b[M]!=null?b[M]:x?x.hp:0;if(!x)return l.jsxs("div",{className:"unit empty",children:["Slot ",M+1]},M);const Xa=Wn<=0;return l.jsxs("div",{className:"unit"+(Xa?" dead":"")+(P.hit==="p"+M?" hit":""),children:[l.jsx(qe,{dex:x.dex,shiny:x.shiny,size:52,flip:!0}),l.jsxs("div",{className:"uname",children:[x.name," ",l.jsxs("span",{className:"dim",children:["Lv",x.lv]})]}),l.jsx(Qr,{v:Wn,max:se?se.maxhp:x.maxhp}),l.jsxs("div",{className:"uhp",children:[l.jsx(S,{n:"status/hp.png",s:14})," ",Wn,"/",se?se.maxhp:x.maxhp]}),P.hit==="p"+M&&l.jsxs("div",{className:"pop",children:["-",P.pop]})]},M)})}),l.jsx("div",{className:"vs",children:"VS"}),l.jsx("div",{className:"side right",children:l.jsxs("div",{className:"unit foe"+(P.ehp<=0?" dead":"")+(P.hit==="e0"?" hit":""),children:[l.jsx(qe,{dex:q.dex,shiny:q.shiny,size:64}),l.jsxs("div",{className:"uname",children:[q.name," ",l.jsxs("span",{className:"dim",children:["Lv",q.lv]})]}),l.jsx(Qr,{v:P.ehp,max:P.ehp0}),l.jsxs("div",{className:"uhp",children:[l.jsx(S,{n:"status/hp.png",s:14})," ",P.ehp,"/",P.ehp0]}),P.hit==="e0"&&l.jsxs("div",{className:"pop",children:["-",P.pop,P.popCrit?"!":""]})]})})]}),P.done&&l.jsx("div",{className:"res "+(P.win?"win":"lose"),children:P.win?"Menang! "+q.name+" melemah dan masih bisa ditangkap.":"Kalah. "+q.name+" kabur."}),P.done&&P.msgs&&P.msgs.slice(0,4).map((x,M)=>l.jsx("div",{className:"dim",children:tn(x)},M))]})},pp=()=>l.jsxs("div",{className:"card enc",children:[l.jsxs("div",{className:"erow",children:[l.jsx(qe,{dex:q.dex,shiny:q.shiny,size:88}),l.jsxs("div",{children:[l.jsx("div",{className:"ename",children:l.jsx("b",{children:q.name})}),l.jsxs("div",{className:"dim",children:[l.jsx(S,{n:"elem/"+q.elem+".png",s:16})," ",q.elem," · ",l.jsx(S,{n:"rar/"+q.rarity+".png",s:16})," ",Ei(q.rarity)," · Lv",q.lv]}),l.jsx(Qr,{v:q.hp,max:q.hpmax}),l.jsxs("div",{className:"uhp",children:[l.jsx(S,{n:"status/hp.png",s:14})," ",q.hp,"/",q.hpmax]}),q.beaten&&l.jsx("div",{className:"tagline",children:"Sudah melemah. Tangkap dengan Orb."})]})]}),L&&l.jsxs("div",{className:"runes",children:[L.map((m,b)=>l.jsxs("button",{type:"button",className:"btn rune",disabled:A,onClick:()=>lp(b+1),children:[l.jsxs("b",{children:[l.jsx(S,{n:"rune/"+m.key+".png",s:22})," ",m.name]}),l.jsx("small",{children:m.desc})]},m.key)),l.jsxs("button",{type:"button",className:"btn rune reroll",disabled:A,onClick:op,children:[l.jsxs("b",{children:[l.jsx(S,{n:"menu/reroll.png",s:22})," Reroll"]}),l.jsx("small",{children:"50 G · sekali per pertemuan"})]})]})]}),cp={town:"Pasar",home:"Rumah"},wl=({loc:m,sub:b})=>l.jsx("div",{className:"pban",style:{backgroundImage:`url(${Ve}scene/port/${m}_${Dn?"night":"day"}.png)`},children:l.jsxs("span",{className:"pban-in",children:[l.jsx(S,{n:m==="town"?"menu/shop.png":m==="home"?"menu/home.png":"loc/"+m+".png",s:20})," ",Ke.LOCATIONS[m]&&Ke.LOCATIONS[m][0]||cp[m]||m,l.jsx("small",{children:b})]})}),mp=()=>l.jsxs("div",{className:"stageview",children:[l.jsxs("div",{className:"stage",ref:Ya,style:{backgroundImage:`url(${Ve}scene/port/${h}_${Dn?"night":"day"}.png), url(${Ve}scene/${h}_${Dn?"night":"day"}.png)`},children:[l.jsxs("div",{className:"stage-hud",children:[l.jsxs("button",{type:"button",className:"chipbtn",onClick:()=>c("map"),children:[l.jsx(S,{n:"menu/back.png",s:16})," Peta"]}),l.jsxs("span",{className:"chipname",children:[l.jsx(S,{n:"loc/"+h+".png",s:18})," ",Ke.LOCATIONS[h][0]]})]}),l.jsx("div",{className:"walker"+(E?" go":""),style:{"--dx":f+"px"},children:l.jsx("span",{className:"walkbob",children:l.jsx(qe,{dex:Un[0]&&Un[0].dex||1,shiny:Un[0]&&Un[0].shiny,size:78,flip:!0})})}),l.jsx("div",{className:"stage-log",children:T.slice(-2).map((m,b)=>l.jsx("div",{children:m},b))})]}),P?l.jsx("div",{className:"stage-panel",children:l.jsx(dp,{})}):q?l.jsx("div",{className:"stage-panel",children:l.jsx(pp,{})}):null]}),fp=()=>l.jsxs("div",{children:[l.jsx("div",{className:"list",children:d.wisps.map(m=>l.jsxs("button",{type:"button",className:"wcard"+(ce&&m.id===ce.id?" on":""),style:{borderImageSource:`url(${Ve}ui/frame_${m.rarity}.png)`},onClick:()=>N(m.id),children:[l.jsx(qe,{dex:m.dex,shiny:m.shiny,size:56}),l.jsxs("div",{className:"winfo",children:[l.jsxs("div",{children:[l.jsx("b",{children:m.name})," ",l.jsxs("span",{className:"dim",children:["#",m.id]})]}),l.jsxs("div",{className:"dim",children:[l.jsx(S,{n:"elem/"+m.elem+".png",s:16})," ",m.elem," · ",l.jsx(S,{n:"rar/"+m.rarity+".png",s:16})," ",Ei(m.rarity)," · Lv",m.lv]}),l.jsx(Qr,{v:m.hp,max:m.maxhp}),l.jsxs("div",{className:"uhp",children:[l.jsx(S,{n:"status/hp.png",s:14})," ",m.hp,"/",m.maxhp," · ",l.jsx(S,{n:"status/atk.png",s:14})," ",m.atk]})]})]},m.id))}),ce&&l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(qe,{dex:ce.dex,shiny:ce.shiny,size:40})," ",ce.name," ",l.jsxs("span",{className:"dim",children:["#",ce.id]})]}),l.jsxs("div",{className:"dim",children:["Elemen ",ce.elems.join(" + ")," · Mood ",ce.mood," · Affection ",ce.aff]}),l.jsxs("div",{className:"dim",children:["EXP ",ce.exp,"/",ce.need]}),l.jsx("div",{className:"row",children:Un.map((m,b)=>l.jsxs("button",{type:"button",className:"btn"+(m&&m.id===ce.id?" primary":""),disabled:A,onClick:()=>Pe(()=>ke.setTeam(b+1,ce.id)),children:["Slot ",b+1]},b))}),l.jsxs("div",{className:"row",children:[l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("wispinfo "+ce.id),children:[l.jsx(S,{n:"menu/wisp_info.png",s:18})," Detail"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("wisp"),children:[l.jsx(S,{n:"menu/wisp_collection.png",s:18})," Daftar"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("give"),children:[l.jsx(S,{n:"menu/feed.png",s:18})," Beri"]}),l.jsxs("button",{type:"button",className:"btn danger",disabled:A,onClick:()=>z("release "+ce.id),children:[l.jsx(S,{n:"menu/release.png",s:18})," Lepas"]})]})]})]}),gp=()=>{const m=(d.bagitems||[]).filter(b=>b.cat===at);return l.jsxs("div",{children:[l.jsx("div",{className:"chips",children:[1,2,3,4].map(b=>l.jsx("button",{type:"button",className:"pill"+(at===b?" on":""),onClick:()=>{ln(b),ml(null)},children:ap[b]},b))}),m.length===0&&l.jsx("div",{className:"card dim",children:"Belum ada item di kategori ini."}),l.jsx("div",{className:"grid-items",children:m.map(b=>l.jsxs("button",{type:"button",className:"item"+(Y&&Y.key===b.key?" on":""),onClick:()=>ml(b),children:[l.jsx(Qn,{t:b.name,s:40}),l.jsx("span",{className:"iname",children:tn(b.name)}),l.jsxs("span",{className:"cnt",children:["×",b.n]})]},b.key))}),Y&&l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(Qn,{t:Y.name,s:26})," ",tn(Y.name)]}),l.jsxs("div",{className:"dim",children:[Y.rar?Y.rar+" · ":"","jumlah ",Y.n,Y.sell?" · jual "+Y.sell+" G":""]}),l.jsxs("div",{className:"row",children:[l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("use "+Y.base),children:[l.jsx(S,{n:"menu/confirm.png",s:18})," Pakai"]}),Y.sell>0&&l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("sell "+Y.base+" 1"),children:[l.jsx(S,{n:"menu/sell.png",s:18})," Jual 1"]}),Y.sell>0&&l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("sell "+Y.base),children:[l.jsx(S,{n:"menu/sell.png",s:18})," Jual semua"]})]}),Y.cat===1&&(d.cat[Y.base]||{}).slot&&l.jsx("div",{className:"row wrap",children:d.wisps.map(b=>l.jsxs("button",{type:"button",className:"btn small",disabled:A,onClick:()=>z("equip "+b.id+" "+Y.base),children:[l.jsx(S,{n:"menu/equip.png",s:16})," ",b.name," #",b.id]},b.id))})]})]})},hp=(m,b,x,M=1)=>Pe(()=>{const se=ke.screen(m+" buy "+b+" "+M);O(se.screens);const Wn=JSON.stringify(se.screens);if(/berhasil/i.test(Wn)){const Xa=d.cat&&d.cat[b]?d.cat[b].name:b;w({art:"town",gold:x&&x.price?-x.price:0,lines:["Kamu mampir ke "+m+".",tn(Xa)+" masuk tas."]})}return se}),kp=()=>{if(!fl)return l.jsxs("div",{children:[wl({loc:"town",sub:"Bazaar Wanderer"}),l.jsx("div",{className:"grid-shops",children:(d.shops||[]).map(b=>l.jsxs("button",{type:"button",className:"shopcard"+(b.open?"":" shut"),onClick:()=>{Qa(b.key),He(1)},children:[l.jsx(S,{n:"toko/"+b.key+".png",s:48}),l.jsx("b",{children:b.name}),l.jsx("span",{className:"dim",children:b.kind}),l.jsx("span",{className:"badge"+(b.open?" ok":""),children:b.open?"Buka":"Tutup"})]},b.key))}),l.jsx("div",{className:"card",children:l.jsx("div",{className:"dim",children:"Jam toko mengikuti waktu WIB. Bazaar hanya buka saat Wanderer datang."})})]});const m=(d.shops||[]).find(b=>b.key===fl)||{stock:[],name:""};return l.jsxs("div",{children:[l.jsxs("div",{className:"row between",children:[l.jsxs("button",{type:"button",className:"btn",onClick:()=>Qa(null),children:[l.jsx(S,{n:"menu/back.png",s:18})," Toko"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z(m.key),children:[l.jsx(S,{n:"menu/help.png",s:18})," Katalog"]})]}),l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(S,{n:"toko/"+m.key+".png",s:28})," ",m.name," ",l.jsx("span",{className:"dim",children:m.open?"buka":"tutup"})]}),l.jsxs("div",{className:"dim",children:[m.kind," · ",m.hours]})]}),m.stock.map(b=>{const x=d.cat&&d.cat[b.key]?d.cat[b.key].name:b.key;return l.jsxs("div",{className:"shoprow",children:[l.jsx(Qn,{t:x,s:34}),l.jsxs("div",{className:"sinfo",children:[l.jsx("b",{children:tn(x)}),l.jsx("span",{className:"dim",children:b.desc||""})]}),l.jsxs("div",{className:"buycol",children:[l.jsxs("div",{className:"stepper",children:[l.jsx("button",{type:"button",className:"stp",disabled:A||Ze<=1,onClick:()=>He(M=>Math.max(1,M-1)),children:"-"}),l.jsx("span",{className:"stpn",children:Ze}),l.jsx("button",{type:"button",className:"stp",disabled:A||Ze>=99,onClick:()=>He(M=>Math.min(99,M+1)),children:"+"})]}),l.jsx("button",{type:"button",className:"btn primary",disabled:A||!m.open,onClick:()=>{hp(m.key,b.key,b,Ze)},children:b.price?b.price*Ze+" G":"Pilih"})]})]},b.key)})]})},bp=()=>l.jsxs("div",{children:[l.jsxs("div",{className:"card profile",children:[l.jsx(S,{n:"npc/tamer_portrait.png",s:72,cls:"portrait"}),l.jsxs("div",{children:[l.jsxs("h3",{children:[d.name," ",d.active_badge?l.jsx(S,{n:"badge/"+d.active_badge.toLowerCase().replace(/ /g,"")+".png",s:22}):null]}),l.jsxs("div",{className:"dim",children:["Tamer Lv",d.lv," · EXP ",d.exp,"/",d.need]}),l.jsxs("div",{className:"dim",children:[l.jsx(S,{n:"status/gold_currency.png",s:14})," ",d.gold," G · ",l.jsx(S,{n:"status/stamina.png",s:14})," ",d.stamina,"/20 · ",l.jsx(S,{n:"status/wisp_exp.png",s:14})," Dex ",d.dex,"/52 · Wisp ",d.wisps.length,"/50"]})]})]}),l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(S,{n:"menu/home.png",s:22})," Rumah Lv",d.house.lv]}),l.jsxs("div",{className:"buildrow",children:[l.jsx(S,{n:"build/house_lv_"+Math.min(5,Math.max(1,d.house.lv))+".png",s:64}),l.jsx("div",{className:"dim",children:d.house.up?"Upgrade ke Lv"+d.house.up+" berjalan":"Perabot "+(d.house.furn||[]).length+"/4"})]}),l.jsxs("div",{className:"row",children:[l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("rumah"),children:[l.jsx(S,{n:"menu/home.png",s:18})," Rumah"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("play"),children:[l.jsx(S,{n:"menu/play.png",s:18})," Play"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("rest"),children:[l.jsx(S,{n:"menu/rest.png",s:18})," Rest"]})]})]}),l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(S,{n:"menu/breed.png",s:22})," Nest ",d.nest.lv?"Lv"+d.nest.lv:"belum dibangun"]}),l.jsxs("div",{className:"buildrow",children:[l.jsx(S,{n:"build/"+(d.nest.lv?"nest_lv_"+Math.min(3,d.nest.lv):"unbuilt_construction")+".png",s:64}),l.jsx("div",{className:"dim",children:d.nest.up?"Pembangunan berjalan":d.nest.breed?"Breeding berjalan":"Siap untuk breeding bila sudah dibangun"})]}),l.jsxs("div",{className:"row",children:[l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("nest"),children:[l.jsx(S,{n:"menu/breed.png",s:18})," Nest"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("breed"),children:[l.jsx(S,{n:"menu/confirm.png",s:18})," Breed"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A||!d.workbench,onClick:()=>z("workbench"),children:[l.jsx(S,{n:"build/workbench.png",s:18})," Workbench"]})]})]}),l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(S,{n:"menu/wispdex.png",s:22})," Badge"]}),l.jsx("div",{className:"grid-badge",children:df.map(m=>{const b=(d.badges||[]).includes(m.name);return l.jsxs("button",{type:"button",className:"badgecard"+(b?"":" off"),disabled:A,onClick:()=>z("badge"),children:[l.jsx(S,{n:"badge/"+m.slug+".png",s:40}),l.jsx("span",{children:m.name})]},m.name)})})]}),l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(S,{n:"menu/main_menu.png",s:22})," Menu"]}),l.jsx("div",{className:"row wrap",children:[["quest","Quest"],["daily","Daily"],["pack","Pack"],["equipment","Equipment"],["toko","Toko"],["help","Help"]].map(([m,b])=>l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z(m),children:[l.jsx(S,{n:"menu/"+(m==="equipment"?"equip":m)+".png",s:18})," ",b]},m))})]}),l.jsxs("div",{className:"card",children:[l.jsx("h3",{children:"Tampilan"}),l.jsxs("div",{className:"row",children:[l.jsxs("button",{type:"button",className:"pill"+(je==="dark"?" on":""),onClick:()=>Ot("dark"),children:[l.jsx(S,{n:"status/weather_night.png",s:18})," Gelap"]}),l.jsxs("button",{type:"button",className:"pill"+(je==="light"?" on":""),onClick:()=>Ot("light"),children:[l.jsx(S,{n:"status/weather_day.png",s:18})," Terang"]})]})]}),l.jsxs("div",{className:"card",children:[l.jsx("h3",{children:"Mesin"}),l.jsx("div",{className:"dim",children:"Logika game = engine Python asli (v1.16.6) yang jalan di browser lewat Pyodide. Tampilan ini baru."}),l.jsx("div",{className:"row",children:l.jsx("button",{type:"button",className:"btn danger",onClick:async()=>{await Pe(()=>ke.reset()),Jm(),n(""),C([]),B(null),I(null),O(null),setNotices([])},children:"Reset save"})})]})]}),yp=()=>l.jsxs("div",{children:[wl({loc:"home",sub:"Lv"+d.house.lv}),l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(S,{n:"menu/home.png",s:22})," Rumah Lv",d.house.lv]}),l.jsxs("div",{className:"buildrow",children:[l.jsx(S,{n:"build/house_lv_"+Math.min(5,Math.max(1,d.house.lv))+".png",s:72}),l.jsx("div",{className:"dim",children:d.house.up?"Upgrade ke Lv"+d.house.up+" berjalan":"Perabot "+(d.house.furn||[]).length+"/4"})]}),l.jsxs("div",{className:"row",children:[l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("rumah"),children:[l.jsx(S,{n:"menu/home.png",s:18})," Rumah"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("play"),children:[l.jsx(S,{n:"menu/play.png",s:18})," Play"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("rest"),children:[l.jsx(S,{n:"menu/rest.png",s:18})," Rest"]})]})]}),l.jsxs("div",{className:"card",children:[l.jsxs("h3",{children:[l.jsx(S,{n:"menu/breed.png",s:22})," Nest ",d.nest.lv?"Lv"+d.nest.lv:"belum dibangun"]}),l.jsxs("div",{className:"buildrow",children:[l.jsx(S,{n:"build/"+(d.nest.lv?"nest_lv_"+Math.min(3,d.nest.lv):"unbuilt_construction")+".png",s:72}),l.jsx("div",{className:"dim",children:d.nest.up?"Pembangunan berjalan":d.nest.breed?"Breeding berjalan":"Bangun Nest untuk breeding"})]}),l.jsxs("div",{className:"row",children:[l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("nest"),children:[l.jsx(S,{n:"menu/breed.png",s:18})," Nest"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("breed"),children:[l.jsx(S,{n:"menu/confirm.png",s:18})," Breed"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:()=>z("workbench"),children:[l.jsx(S,{n:"build/workbench.png",s:18})," Workbench"]})]})]})]}),_p=()=>P&&!P.done?l.jsx("div",{className:"hint",children:"Bertarung…"}):P&&P.done?l.jsxs("div",{className:"row center",children:[P.win&&l.jsxs("button",{type:"button",className:"btn primary",disabled:A,onClick:()=>{B(null)},children:[l.jsx(S,{n:"menu/capture.png",s:20})," Tangkap"]}),l.jsx("button",{type:"button",className:"btn",onClick:()=>{B(null)},children:P.win?"Tutup":"Lanjut"})]}):q&&L?l.jsx("div",{className:"hint",children:"Pilih 1 Rune di atas"}):q&&!q.beaten?l.jsxs("div",{className:"row center",children:[l.jsxs("button",{type:"button",className:"btn primary",disabled:A,onClick:sp,children:[l.jsx(S,{n:"menu/battle.png",s:20})," Battle"]}),l.jsxs("button",{type:"button",className:"btn",disabled:A,onClick:_l,children:[l.jsx(S,{n:"menu/flee.png",s:20})," Flee"]})]}):q?l.jsxs("div",{className:"row center",children:[sf.map(([m,b,x])=>l.jsxs("button",{type:"button",className:"btn primary",disabled:A||!yl(m),onClick:()=>up(m),children:[l.jsx(S,{n:"item/"+x+".png",s:20})," ",b,l.jsxs("small",{children:["×",yl(m)]})]},m)),l.jsx("button",{type:"button",className:"btn",disabled:A,onClick:_l,children:l.jsx(S,{n:"menu/flee.png",s:20})})]}):it(h)?l.jsxs("button",{type:"button",className:"btn primary wide",disabled:A,onClick:ip,children:[l.jsx(S,{n:"menu/explore.png",s:22})," Jelajah ",Ke.LOCATIONS[h][0]," · 1 stamina"]}):l.jsx("div",{className:"hint",children:"Pilih menu di bawah"}),wp=[["map","main_menu.png","Peta"],["wisp","wisp_collection.png","Wisp"],["bag","bag.png","Tas"],["me","profile.png","Profil"]];return l.jsxs("div",{className:"app","data-theme":je,children:[l.jsxs("div",{className:"hud",children:[l.jsxs("span",{className:"pill ghost",children:[l.jsx(S,{n:"menu/profile.png",s:18})," ",d.lv," ",d.name]}),l.jsxs("span",{className:"pill ghost",children:[l.jsx(S,{n:"status/gold_currency.png",s:18})," ",d.gold]}),l.jsxs("span",{className:"pill ghost",children:[l.jsx(S,{n:"status/stamina.png",s:18})," ",d.stamina,"/20"]}),l.jsxs("span",{className:"pill ghost",children:[l.jsx(S,{n:Dn?"status/weather_night.png":"status/weather_day.png",s:18})," ",d.hhmm]}),l.jsxs("button",{type:"button",className:"pill ghost bell",onClick:()=>ee(!0),"aria-label":"Notifikasi",children:[l.jsx(S,{n:"menu/notify.png",s:18}),(d.notices||[]).length>0&&l.jsx("b",{className:"dot",children:(d.notices||[]).length})]}),l.jsx("button",{type:"button",className:"pill ghost menu-btn",onClick:()=>z("menu"),children:l.jsx(S,{n:"menu/main_menu.png",s:18})})]}),l.jsxs("div",{className:"body",children:[h==="map"&&np(),h==="home"&&yp(),h==="town"&&kp(),h==="wisp"&&fp(),h==="bag"&&gp(),h==="me"&&bp(),it(h)&&mp()]}),l.jsxs("div",{className:"bar-bottom",children:[l.jsx("div",{className:"actbar",children:_p()}),l.jsxs("div",{className:"dock",children:[wp.map(([m,b,x])=>l.jsxs("button",{type:"button",className:"dockbtn"+(h===m?" on":""),onClick:()=>{c(m),Qa(null)},children:[l.jsx(S,{n:"menu/"+b,s:24}),l.jsx("span",{children:x})]},m)),l.jsxs("button",{type:"button",className:"dockbtn",onClick:()=>z("quest"),children:[l.jsx(S,{n:"menu/quest.png",s:24}),l.jsx("span",{children:"Quest"})]})]})]}),y&&tp(),R&&l.jsx(of,{screens:R,onClose:()=>O(null),onCmd:m=>z(m),busy:A}),$&&l.jsx("div",{className:"sheet-wrap",onClick:()=>ee(!1),children:l.jsxs("div",{className:"sheet",onClick:m=>m.stopPropagation(),children:[l.jsxs("div",{className:"sheet-top",children:[l.jsx("b",{children:"Notifikasi"}),l.jsx("button",{type:"button",className:"x",onClick:()=>ee(!1),children:"Tutup"})]}),l.jsxs("div",{className:"sheet-body",children:[(d.notices||[]).length===0&&l.jsx("div",{className:"card dim",children:"Belum ada kabar baru."}),(d.notices||[]).slice().reverse().map(m=>l.jsxs("div",{className:"card notif",children:[l.jsx(S,{n:m.icon||"menu/notify.png",s:26}),l.jsxs("div",{children:[l.jsx("b",{children:m.title}),l.jsx("div",{className:"dim",children:m.body})]})]},m.id)),(d.notices||[]).length>0&&l.jsx("div",{className:"row",children:l.jsx("button",{type:"button",className:"btn",disabled:A,onClick:()=>Pe(()=>ke.clearNotices()),children:"Tandai dibaca"})})]})]})})]})}const df=[{name:"First Catch",slug:"firstcatch"},{name:"Dex 10",slug:"dex10"},{name:"Dex 25",slug:"dex25"},{name:"Dex 52",slug:"dex52"},{name:"Element Master",slug:"elementmaster"},{name:"Shiny Hunter",slug:"shinyhunter"},{name:"Legendary Tamer",slug:"legendarytamer"},{name:"Home Sweet Home",slug:"homesweethome"},{name:"Breeder",slug:"breeder"},{name:"Max Tamer",slug:"maxtamer"},{name:"Max Wisp",slug:"maxwisp"}];function pf(){return l.jsx(uf,{})}Qd(document.getElementById("root")).render(l.jsx(pf,{}));
