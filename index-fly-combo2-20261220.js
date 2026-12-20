var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e,t){return E(e.type,t,e.props)}function O(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ee(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var te=/\/+/g;function k(e,t){return typeof e==`object`&&e&&e.key!=null?ee(``+e.key):t.toString(36)}function ne(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function A(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,A(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+k(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(te,`$&/`)+`/`),A(o,r,i,``,function(e){return e})):o!=null&&(O(o)&&(o=D(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(te,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+k(a,u),c+=A(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+k(a,u++),c+=A(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return A(ne(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function re(e,t,n){if(e==null)return e;var r=[],i=0;return A(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ie(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var j=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},M={map:re,forEach:function(e,t,n){re(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return re(e,function(){t++}),t},toArray:function(e){return re(e,function(e){return e})||[]},only:function(e){if(!O(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=M,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=O,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ie}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,j)}catch(e){j(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.8`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&k(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&k(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var ee=new MessageChannel,te=ee.port2;ee.port1.onmessage=D,O=function(){te.postMessage(null)}}else O=function(){_(D,0)};function k(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,k(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`);function s(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return s(e,t,null,n)},e.flushSync=function(e){var t=c.T,n=a.p;try{if(c.T=null,a.p=2,e)return e()}finally{c.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.2.8`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),T=Symbol.for(`react.suspense`),E=Symbol.for(`react.suspense_list`),D=Symbol.for(`react.memo`),O=Symbol.for(`react.lazy`),ee=Symbol.for(`react.activity`),te=Symbol.for(`react.memo_cache_sentinel`),k=Symbol.iterator;function ne(e){return typeof e!=`object`||!e?null:(e=k&&e[k]||e[`@@iterator`],typeof e==`function`?e:null)}var A=Symbol.for(`react.client.reference`);function re(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===A?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case T:return`Suspense`;case E:return`SuspenseList`;case ee:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case D:return t=e.displayName||null,t===null?re(e.type)||`Memo`:t;case O:t=e._payload,e=e._init;try{return re(e(t))}catch{}}return null}var ie=Array.isArray,j=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,M=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae={pending:!1,data:null,method:null,action:null},oe=[],se=-1;function ce(e){return{current:e}}function le(e){0>se||(e.current=oe[se],oe[se]=null,se--)}function N(e,t){se++,oe[se]=e.current,e.current=t}var ue=ce(null),de=ce(null),fe=ce(null),pe=ce(null);function P(e,t){switch(N(fe,t),N(de,e),N(ue,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}le(ue),N(ue,e)}function me(){le(ue),le(de),le(fe)}function he(e){e.memoizedState!==null&&N(pe,e);var t=ue.current,n=Hd(t,e.type);t!==n&&(N(de,e),N(ue,n))}function ge(e){de.current===e&&(le(ue),le(de)),pe.current===e&&(le(pe),Qf._currentValue=ae)}var _e,ve;function ye(e){if(_e===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);_e=t&&t[1]||``,ve=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+_e+e+ve}var be=!1;function xe(e,t){if(!e||be)return``;be=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{be=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ye(n):``}function Se(e,t){switch(e.tag){case 26:case 27:case 5:return ye(e.type);case 16:return ye(`Lazy`);case 13:return e.child!==t&&t!==null?ye(`Suspense Fallback`):ye(`Suspense`);case 19:return ye(`SuspenseList`);case 0:case 15:return xe(e.type,!1);case 11:return xe(e.type.render,!1);case 1:return xe(e.type,!0);case 31:return ye(`Activity`);default:return``}}function F(e){try{var t=``,n=null;do t+=Se(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var I=Object.prototype.hasOwnProperty,Ce=t.unstable_scheduleCallback,we=t.unstable_cancelCallback,Te=t.unstable_shouldYield,Ee=t.unstable_requestPaint,De=t.unstable_now,Oe=t.unstable_getCurrentPriorityLevel,ke=t.unstable_ImmediatePriority,Ae=t.unstable_UserBlockingPriority,je=t.unstable_NormalPriority,Me=t.unstable_LowPriority,Ne=t.unstable_IdlePriority,Pe=t.log,Fe=t.unstable_setDisableYieldValue,Ie=null,Le=null;function Re(e){if(typeof Pe==`function`&&Fe(e),Le&&typeof Le.setStrictMode==`function`)try{Le.setStrictMode(Ie,e)}catch{}}var ze=Math.clz32?Math.clz32:He,Be=Math.log,Ve=Math.LN2;function He(e){return e>>>=0,e===0?32:31-(Be(e)/Ve|0)|0}var Ue=256,We=262144,Ge=4194304;function Ke(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function qe(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Ke(n))):i=Ke(o):i=Ke(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Ke(n))):i=Ke(o)):i=Ke(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function Je(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ye(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xe(){var e=Ge;return Ge<<=1,!(Ge&62914560)&&(Ge=4194304),e}function Ze(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Qe(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function $e(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ze(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&et(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function et(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ze(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function tt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ze(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function nt(e,t){var n=t&-t;return n=n&42?1:rt(n),(n&(e.suspendedLanes|t))===0?n:0}function rt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function it(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function at(){var e=M.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function ot(e,t){var n=M.p;try{return M.p=e,t()}finally{M.p=n}}var st=Math.random().toString(36).slice(2),ct=`__reactFiber$`+st,lt=`__reactProps$`+st,ut=`__reactContainer$`+st,dt=`__reactEvents$`+st,ft=`__reactListeners$`+st,pt=`__reactHandles$`+st,mt=`__reactResources$`+st,ht=`__reactMarker$`+st;function gt(e){delete e[ct],delete e[lt],delete e[dt],delete e[ft],delete e[pt]}function _t(e){var t=e[ct];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ut]||n[ct]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[ct])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function vt(e){if(e=e[ct]||e[ut]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function yt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function bt(e){var t=e[mt];return t||=e[mt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function xt(e){e[ht]=!0}var St=new Set,Ct={};function wt(e,t){Tt(e,t),Tt(e+`Capture`,t)}function Tt(e,t){for(Ct[e]=t,e=0;e<t.length;e++)St.add(t[e])}var Et=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Dt={},Ot={};function kt(e){return I.call(Ot,e)?!0:I.call(Dt,e)?!1:Et.test(e)?Ot[e]=!0:(Dt[e]=!0,!1)}function At(e,t,n){if(kt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function jt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Mt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Nt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Pt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Ft(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function It(e){if(!e._valueTracker){var t=Pt(e)?`checked`:`value`;e._valueTracker=Ft(e,t,``+e[t])}}function Lt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Pt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Rt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var zt=/[\n"\\]/g;function Bt(e){return e.replace(zt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Vt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Nt(t)):e.value!==``+Nt(t)&&(e.value=``+Nt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Ut(e,o,Nt(n)):Ut(e,o,Nt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Nt(s):e.removeAttribute(`name`)}function Ht(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){It(e);return}n=n==null?``:``+Nt(n),t=t==null?n:``+Nt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),It(e)}function Ut(e,t,n){t===`number`&&Rt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Wt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Nt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Gt(e,t,n){t!=null&&(t=``+Nt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Nt(n)}function Kt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(ie(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=Nt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),It(e)}function qt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Jt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Yt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Jt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Xt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&Yt(e,i,r)}else for(var a in t)t.hasOwnProperty(a)&&Yt(e,a,t[a])}function Zt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Qt=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),$t=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function en(e){return $t.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function tn(){}var nn=null;function rn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var L=null,an=null;function on(e){var t=vt(e);if(t&&(e=t.stateNode)){var n=e[lt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Vt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Bt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[lt]||null;if(!i)throw Error(s(90));Vt(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Lt(r)}break a;case`textarea`:Gt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Wt(e,!!n.multiple,t,!1)}}}var sn=!1;function cn(e,t,n){if(sn)return e(t,n);sn=!0;try{return e(t)}finally{if(sn=!1,(L!==null||an!==null)&&(_u(),L&&(t=L,e=an,an=L=null,on(t),e)))for(t=0;t<e.length;t++)on(e[t])}}function ln(e,t){var n=e.stateNode;if(n===null)return null;var r=n[lt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var un=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,dn=!1;if(un)try{var fn={};Object.defineProperty(fn,"passive",{get:function(){dn=!0}}),window.addEventListener(`test`,fn,fn),window.removeEventListener(`test`,fn,fn)}catch{dn=!1}var pn=null,mn=null,hn=null;function gn(){if(hn)return hn;var e,t=mn,n=t.length,r,i=`value`in pn?pn.value:pn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return hn=i.slice(e,1<r?1-r:void 0)}function _n(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vn(){return!0}function yn(){return!1}function R(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?vn:yn,this.isPropagationStopped=yn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=vn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=vn)},persist:function(){},isPersistent:vn}),t}var bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xn=R(bn),z=h({},bn,{view:0,detail:0}),Sn=R(z),Cn,wn,Tn,En=h({},z,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ln,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Tn&&(Tn&&e.type===`mousemove`?(Cn=e.screenX-Tn.screenX,wn=e.screenY-Tn.screenY):wn=Cn=0,Tn=e),Cn)},movementY:function(e){return`movementY`in e?e.movementY:wn}}),Dn=R(En),On=R(h({},En,{dataTransfer:0})),kn=R(h({},z,{relatedTarget:0})),An=R(h({},bn,{animationName:0,elapsedTime:0,pseudoElement:0})),jn=R(h({},bn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Mn=R(h({},bn,{data:0})),Nn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Pn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Fn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function In(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Fn[e])?!!t[e]:!1}function Ln(){return In}var Rn=R(h({},z,{key:function(e){if(e.key){var t=Nn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=_n(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Pn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ln,charCode:function(e){return e.type===`keypress`?_n(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?_n(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),zn=R(h({},En,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Bn=R(h({},z,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ln})),Vn=R(h({},bn,{propertyName:0,elapsedTime:0,pseudoElement:0})),B=R(h({},En,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),V=R(h({},bn,{newState:0,oldState:0})),Hn=[9,13,27,32],Un=un&&`CompositionEvent`in window,Wn=null;un&&`documentMode`in document&&(Wn=document.documentMode);var H=un&&`TextEvent`in window&&!Wn,Gn=un&&(!Un||Wn&&8<Wn&&11>=Wn),Kn=` `,qn=!1;function Jn(e,t){switch(e){case`keyup`:return Hn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Yn(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Xn=!1;function Zn(e,t){switch(e){case`compositionend`:return Yn(t);case`keypress`:return t.which===32?(qn=!0,Kn):null;case`textInput`:return e=t.data,e===Kn&&qn?null:e;default:return null}}function Qn(e,t){if(Xn)return e===`compositionend`||!Un&&Jn(e,t)?(e=gn(),hn=mn=pn=null,Xn=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Gn&&t.locale!==`ko`?null:t.data;default:return null}}var $n={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function er(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!$n[e.type]:t===`textarea`}function tr(e,t,n,r){L?an?an.push(r):an=[r]:L=r,t=Td(t,`onChange`),0<t.length&&(n=new xn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var nr=null,rr=null;function ir(e){_d(e,0)}function ar(e){if(Lt(yt(e)))return e}function or(e,t){if(e===`change`)return t}var sr=!1;if(un){var cr;if(un){var lr=`oninput`in document;if(!lr){var ur=document.createElement(`div`);ur.setAttribute(`oninput`,`return;`),lr=typeof ur.oninput==`function`}cr=lr}else cr=!1;sr=cr&&(!document.documentMode||9<document.documentMode)}function dr(){nr&&(nr.detachEvent(`onpropertychange`,fr),rr=nr=null)}function fr(e){if(e.propertyName===`value`&&ar(rr)){var t=[];tr(t,rr,e,rn(e)),cn(ir,t)}}function pr(e,t,n){e===`focusin`?(dr(),nr=t,rr=n,nr.attachEvent(`onpropertychange`,fr)):e===`focusout`&&dr()}function mr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return ar(rr)}function hr(e,t){if(e===`click`)return ar(t)}function gr(e,t){if(e===`input`||e===`change`)return ar(t)}function U(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var _r=typeof Object.is==`function`?Object.is:U;function W(e,t){if(_r(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!I.call(t,i)||!_r(e[i],t[i]))return!1}return!0}function vr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function yr(e,t){var n=vr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=vr(n)}}function br(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?br(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function xr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Rt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Rt(e.document)}return t}function Sr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Cr=un&&`documentMode`in document&&11>=document.documentMode,wr=null,Tr=null,Er=null,Dr=!1;function Or(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Dr||wr==null||wr!==Rt(r)||(r=wr,`selectionStart`in r&&Sr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Er&&W(Er,r)||(Er=r,r=Td(Tr,`onSelect`),0<r.length&&(t=new xn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=wr)))}function kr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Ar={animationend:kr(`Animation`,`AnimationEnd`),animationiteration:kr(`Animation`,`AnimationIteration`),animationstart:kr(`Animation`,`AnimationStart`),transitionrun:kr(`Transition`,`TransitionRun`),transitionstart:kr(`Transition`,`TransitionStart`),transitioncancel:kr(`Transition`,`TransitionCancel`),transitionend:kr(`Transition`,`TransitionEnd`)},jr={},Mr={};un&&(Mr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Ar.animationend.animation,delete Ar.animationiteration.animation,delete Ar.animationstart.animation),`TransitionEvent`in window||delete Ar.transitionend.transition);function Nr(e){if(jr[e])return jr[e];if(!Ar[e])return e;var t=Ar[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Mr)return jr[e]=t[n];return e}var Pr=Nr(`animationend`),Fr=Nr(`animationiteration`),Ir=Nr(`animationstart`),Lr=Nr(`transitionrun`),Rr=Nr(`transitionstart`),zr=Nr(`transitioncancel`),Br=Nr(`transitionend`),Vr=new Map,Hr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Hr.push(`scrollEnd`);function Ur(e,t){Vr.set(e,t),wt(t,[e])}var Wr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Gr=[],Kr=0,qr=0;function Jr(){for(var e=Kr,t=qr=Kr=0;t<e;){var n=Gr[t];Gr[t++]=null;var r=Gr[t];Gr[t++]=null;var i=Gr[t];Gr[t++]=null;var a=Gr[t];if(Gr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Qr(n,i,a)}}function Yr(e,t,n,r){Gr[Kr++]=e,Gr[Kr++]=t,Gr[Kr++]=n,Gr[Kr++]=r,qr|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Xr(e,t,n,r){return Yr(e,t,n,r),$r(e)}function Zr(e,t){return Yr(e,null,null,t),$r(e)}function Qr(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ze(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function $r(e){if(50<cu)throw cu=0,lu=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ei={};function ti(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(e,t,n,r){return new ti(e,t,n,r)}function ri(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ii(e,t){var n=e.alternate;return n===null?(n=ni(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ai(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function oi(e,t,n,r,i,a){var o=0;if(r=e,typeof e==`function`)ri(e)&&(o=1);else if(typeof e==`string`)o=Uf(e,n,ue.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ee:return e=ni(31,n,t,i),e.elementType=ee,e.lanes=a,e;case y:return si(n.children,i,a,t);case b:o=8,i|=24;break;case x:return e=ni(12,n,t,i|2),e.elementType=x,e.lanes=a,e;case T:return e=ni(13,n,t,i),e.elementType=T,e.lanes=a,e;case E:return e=ni(19,n,t,i),e.elementType=E,e.lanes=a,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:o=10;break a;case S:o=9;break a;case w:o=11;break a;case D:o=14;break a;case O:o=16,r=null;break a}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=ni(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function si(e,t,n,r){return e=ni(7,e,r,t),e.lanes=n,e}function ci(e,t,n){return e=ni(6,e,null,t),e.lanes=n,e}function li(e){var t=ni(18,null,null,0);return t.stateNode=e,t}function G(e,t,n){return t=ni(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ui=new WeakMap;function di(e,t){if(typeof e==`object`&&e){var n=ui.get(e);return n===void 0?(t={value:e,source:t,stack:F(t)},ui.set(e,t),t):n}return{value:e,source:t,stack:F(t)}}var fi=[],pi=0,mi=null,hi=0,gi=[],_i=0,vi=null,yi=1,bi=``;function xi(e,t){fi[pi++]=hi,fi[pi++]=mi,mi=e,hi=t}function Si(e,t,n){gi[_i++]=yi,gi[_i++]=bi,gi[_i++]=vi,vi=e;var r=yi;e=bi;var i=32-ze(r)-1;r&=~(1<<i),n+=1;var a=32-ze(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,yi=1<<32-ze(t)+i|n<<i|r,bi=a+e}else yi=1<<a|n<<i|r,bi=e}function Ci(e){e.return!==null&&(xi(e,1),Si(e,1,0))}function wi(e){for(;e===mi;)mi=fi[--pi],fi[pi]=null,hi=fi[--pi],fi[pi]=null;for(;e===vi;)vi=gi[--_i],gi[_i]=null,bi=gi[--_i],gi[_i]=null,yi=gi[--_i],gi[_i]=null}function Ti(e,t){gi[_i++]=yi,gi[_i++]=bi,gi[_i++]=vi,yi=t.id,bi=t.overflow,vi=e}var Ei=null,Di=null,K=!1,Oi=null,q=!1,ki=Error(s(519));function J(e){throw Ni(di(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ki}function Ai(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ct]=e,t[lt]=r,n){case`dialog`:vd(`cancel`,t),vd(`close`,t);break;case`iframe`:case`object`:case`embed`:vd(`load`,t);break;case`video`:case`audio`:for(n=0;n<hd.length;n++)vd(hd[n],t);break;case`source`:vd(`error`,t);break;case`img`:case`image`:case`link`:vd(`error`,t),vd(`load`,t);break;case`details`:vd(`toggle`,t);break;case`input`:vd(`invalid`,t),Ht(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:vd(`invalid`,t);break;case`textarea`:vd(`invalid`,t),Kt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||jd(t.textContent,n)?(r.popover!=null&&(vd(`beforetoggle`,t),vd(`toggle`,t)),r.onScroll!=null&&vd(`scroll`,t),r.onScrollEnd!=null&&vd(`scrollend`,t),r.onClick!=null&&(t.onclick=tn),t=!0):t=!1,t||J(e,!0)}function ji(e){for(Ei=e.return;Ei;)switch(Ei.tag){case 5:case 31:case 13:q=!1;return;case 27:case 3:q=!0;return;default:Ei=Ei.return}}function Y(e){if(e!==Ei)return!1;if(!K)return ji(e),K=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Ud(e.type,e.memoizedProps)),n=!n),n&&Di&&J(e),ji(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));Di=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));Di=uf(e)}else t===27?(t=Di,Zd(e.type)?(e=lf,lf=null,Di=e):Di=t):Di=Ei?cf(e.stateNode.nextSibling):null;return!0}function Mi(){Di=Ei=null,K=!1}function X(){var e=Oi;return e!==null&&(Jl===null?Jl=e:Jl.push.apply(Jl,e),Oi=null),e}function Ni(e){Oi===null?Oi=[e]:Oi.push(e)}var Z=ce(null),Pi=null,Fi=null;function Ii(e,t,n){N(Z,t._currentValue),t._currentValue=n}function Li(e){e._currentValue=Z.current,le(Z)}function Ri(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function zi(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;a:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Ri(a.return,n,e),r||(o=null);break a}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Ri(o,n,e),o=null}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function Bi(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;_r(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===pe.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}i=i.return}e!==null&&zi(t,e,n,r),t.flags|=262144}function Vi(e){for(e=e.firstContext;e!==null;){if(!_r(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Hi(e){Pi=e,Fi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ui(e){return Gi(Pi,e)}function Wi(e,t){return Pi===null&&Hi(e),Gi(e,t)}function Gi(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Fi===null){if(e===null)throw Error(s(308));Fi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Fi=Fi.next=t;return n}var Ki=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},qi=t.unstable_scheduleCallback,Ji=t.unstable_NormalPriority,Yi={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xi(){return{controller:new Ki,data:new Map,refCount:0}}function Q(e){e.refCount--,e.refCount===0&&qi(Ji,function(){e.controller.abort()})}var Zi=null,Qi=0,$i=0,ea=null;function ta(e,t){if(Zi===null){var n=Zi=[];Qi=0,$i=ld(),ea={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Qi++,t.then(na,na),t}function na(){if(--Qi===0&&Zi!==null){ea!==null&&(ea.status=`fulfilled`);var e=Zi;Zi=null,$i=0,ea=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ra(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ia=j.S;j.S=function(e,t){Zl=De(),typeof t==`object`&&t&&typeof t.then==`function`&&ta(e,t),ia!==null&&ia(e,t)};var aa=ce(null);function oa(){var e=aa.current;return e===null?Ml.pooledCache:e}function sa(e,t){t===null?N(aa,aa.current):N(aa,t.pool)}function ca(){var e=oa();return e===null?null:{parent:Yi._currentValue,pool:e}}var la=Error(s(460)),ua=Error(s(474)),da=Error(s(542)),fa={then:function(){}};function pa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ma(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(tn,tn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,va(e),e;default:if(typeof t.status==`string`)t.then(tn,tn);else{if(e=Ml,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,va(e),e}throw ga=t,la}}function ha(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ga=e,la):e}}var ga=null;function _a(){if(ga===null)throw Error(s(459));var e=ga;return ga=null,e}function va(e){if(e===la||e===da)throw Error(s(483))}var ya=null,ba=0;function xa(e){var t=ba;return ba+=1,ya===null&&(ya=[]),ma(ya,e,t)}function Sa(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ca(e,t){throw t.$$typeof===g?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function wa(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=ii(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=ci(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===O&&ha(a)===t.type)?(t=i(t,n.props),Sa(t,n),t.return=e,t):(t=oi(n.type,n.key,n.props,null,e.mode,r),Sa(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=G(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=si(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ci(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=oi(t.type,t.key,t.props,null,e.mode,n),Sa(n,t),n.return=e,n;case v:return t=G(t,e.mode,n),t.return=e,t;case O:return t=ha(t),f(e,t,n)}if(ie(t)||ne(t))return t=si(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,xa(t),n);if(t.$$typeof===C)return f(e,Wi(e,t),n);Ca(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case O:return n=ha(n),p(e,t,n,r)}if(ie(n)||ne(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,xa(n),r);if(n.$$typeof===C)return p(e,t,Wi(e,n),r);Ca(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case O:return r=ha(r),m(e,t,n,r,i)}if(ie(r)||ne(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,xa(r),i);if(r.$$typeof===C)return m(e,t,n,Wi(t,r),i);Ca(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),K&&xi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return K&&xi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),K&&xi(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),K&&xi(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return K&&xi(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),K&&xi(i,g),u}function b(e,r,a,c){if(typeof a==`object`&&a&&a.type===y&&a.key===null&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case _:a:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===y){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===O&&ha(l)===r.type){n(e,r.sibling),c=i(r,a.props),Sa(c,a),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}a.type===y?(c=si(a.props.children,e.mode,c,a.key),c.return=e,e=c):(c=oi(a.type,a.key,a.props,null,e.mode,c),Sa(c,a),c.return=e,e=c)}return o(e);case v:a:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=G(a,e.mode,c),c.return=e,e=c}return o(e);case O:return a=ha(a),b(e,r,a,c)}if(ie(a))return h(e,r,a,c);if(ne(a)){if(l=ne(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return b(e,r,xa(a),c);if(a.$$typeof===C)return b(e,r,Wi(e,a),c);Ca(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=ci(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{ba=0;var i=b(e,t,n,r);return ya=null,i}catch(t){if(t===la||t===da)throw t;var a=ni(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ta=wa(!0),Ea=wa(!1),Da=!1;function Oa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ka(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Aa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ja(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,jl&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=$r(e),Qr(e,null,n),t}return Yr(e,r,t,n),$r(e)}function Ma(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,tt(e,n)}}function Na(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Pa=!1;function Fa(){if(Pa){var e=ea;if(e!==null)throw e}}function Ia(e,t,n,r){Pa=!1;var i=e.updateQueue;Da=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Pl&f)===f:(r&f)===f){f!==0&&f===$i&&(Pa=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Da=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Hl|=o,e.lanes=o,e.memoizedState=d}}function La(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function Ra(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)La(n[e],t)}var za=ce(null),Ba=ce(0);function Va(e,t){e=Bl,N(Ba,e),N(za,t),Bl=e|t.baseLanes}function Ha(){N(Ba,Bl),N(za,za.current)}function Ua(){Bl=Ba.current,le(za),le(Ba)}var Wa=ce(null),Ga=null;function Ka(e){var t=e.alternate;N(Za,Za.current&1),N(Wa,e),Ga===null&&(t===null||za.current!==null||t.memoizedState!==null)&&(Ga=e)}function qa(e){N(Za,Za.current),N(Wa,e),Ga===null&&(Ga=e)}function Ja(e){e.tag===22?(N(Za,Za.current),N(Wa,e),Ga===null&&(Ga=e)):Ya(e)}function Ya(){N(Za,Za.current),N(Wa,Wa.current)}function Xa(e){le(Wa),Ga===e&&(Ga=null),le(Za)}var Za=ce(0);function Qa(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var $a=0,eo=null,$=null,to=null,no=!1,ro=!1,io=!1,ao=0,oo=0,so=null,co=0;function lo(){throw Error(s(321))}function uo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!_r(e[n],t[n]))return!1;return!0}function fo(e,t,n,r,i,a){return $a=a,eo=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,j.H=e===null||e.memoizedState===null?ks:As,io=!1,a=n(r,i),io=!1,ro&&(a=mo(t,n,r,i)),po(e),a}function po(e){j.H=Os;var t=$!==null&&$.next!==null;if($a=0,to=$=eo=null,no=!1,oo=0,so=null,t)throw Error(s(300));e===null||qs||(e=e.dependencies,e!==null&&Vi(e)&&(qs=!0))}function mo(e,t,n,r){eo=e;var i=0;do{if(ro&&(so=null),oo=0,ro=!1,25<=i)throw Error(s(301));if(i+=1,to=$=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}j.H=js,a=t(n,r)}while(ro);return a}function ho(){var e=j.H,t=e.useState()[0];return t=typeof t.then==`function`?So(t):t,e=e.useState()[0],($===null?null:$.memoizedState)!==e&&(eo.flags|=1024),t}function go(){var e=ao!==0;return ao=0,e}function _o(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function vo(e){if(no){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}no=!1}$a=0,to=$=eo=null,ro=!1,oo=ao=0,so=null}function yo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return to===null?eo.memoizedState=to=e:to=to.next=e,to}function bo(){if($===null){var e=eo.alternate;e=e===null?null:e.memoizedState}else e=$.next;var t=to===null?eo.memoizedState:to.next;if(t!==null)to=t,$=e;else{if(e===null)throw eo.alternate===null?Error(s(467)):Error(s(310));$=e,e={memoizedState:$.memoizedState,baseState:$.baseState,baseQueue:$.baseQueue,queue:$.queue,next:null},to===null?eo.memoizedState=to=e:to=to.next=e}return to}function xo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function So(e){var t=oo;return oo+=1,so===null&&(so=[]),e=ma(so,e,t),t=eo,(to===null?t.memoizedState:to.next)===null&&(t=t.alternate,j.H=t===null||t.memoizedState===null?ks:As),e}function Co(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return So(e);if(e.$$typeof===C)return Ui(e)}throw Error(s(438,String(e)))}function wo(e){var t=null,n=eo.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=eo.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=xo(),eo.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=te;return t.index++,n}function To(e,t){return typeof t==`function`?t(e):t}function Eo(e){return Do(bo(),$,e)}function Do(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?($a&f)===f:(Pl&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===$i&&(d=!0);else if(($a&p)===p){u=u.next,p===$i&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,eo.lanes|=p,Hl|=p;f=u.action,io&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,eo.lanes|=f,Hl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!_r(a,e.memoizedState)&&(qs=!0,d&&(n=ea,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Oo(e){var t=bo(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);_r(a,t.memoizedState)||(qs=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function ko(e,t,n){var r=eo,i=bo(),a=K;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!_r(($||i).memoizedState,n);if(o&&(i.memoizedState=n,qs=!0),i=i.queue,es(Mo.bind(null,r,i,e),[e]),i.getSnapshot!==t||o||to!==null&&to.memoizedState.tag&1){if(r.flags|=2048,Yo(9,{destroy:void 0},jo.bind(null,r,i,n,t),null),Ml===null)throw Error(s(349));a||$a&127||Ao(r,t,n)}return n}function Ao(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=eo.updateQueue,t===null?(t=xo(),eo.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function jo(e,t,n,r){t.value=n,t.getSnapshot=r,No(t)&&Po(e)}function Mo(e,t,n){return n(function(){No(t)&&Po(e)})}function No(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!_r(e,n)}catch{return!0}}function Po(e){var t=Zr(e,2);t!==null&&fu(t,e,2)}function Fo(e){var t=yo();if(typeof e==`function`){var n=e;if(e=n(),io){Re(!0);try{n()}finally{Re(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:To,lastRenderedState:e},t}function Io(e,t,n,r){return e.baseState=n,Do(e,$,typeof r==`function`?r:To)}function Lo(e,t,n,r,i){if(Ts(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};j.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,Ro(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Ro(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=j.T,o={};j.T=o;try{var s=n(i,r),c=j.S;c!==null&&c(o,s),zo(e,t,s)}catch(n){Vo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),j.T=a}}else try{a=n(i,r),zo(e,t,a)}catch(n){Vo(e,t,n)}}function zo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Bo(e,t,n)},function(n){return Vo(e,t,n)}):Bo(e,t,n)}function Bo(e,t,n){t.status=`fulfilled`,t.value=n,Ho(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ro(e,n)))}function Vo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ho(t),t=t.next;while(t!==r)}e.action=null}function Ho(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Uo(e,t){return t}function Wo(e,t){if(K){var n=Ml.formState;if(n!==null){a:{var r=eo;if(K){if(Di){b:{for(var i=Di,a=q;i.nodeType!==8;)if(!a||(i=cf(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Di=cf(i.nextSibling),r=i.data===`F!`;break a}}J(r)}r=!1}r&&(t=n[0])}}return n=yo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Uo,lastRenderedState:t},n.queue=r,n=Ss.bind(null,eo,r),r.dispatch=n,r=Fo(!1),a=ws.bind(null,eo,!1,r.queue),r=yo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Lo.bind(null,eo,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Go(e){return Ko(bo(),$,e)}function Ko(e,t,n){if(t=Do(e,t,Uo)[0],e=Eo(To)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=So(t)}catch(e){throw e===la?da:e}else r=t;t=bo();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(eo.flags|=2048,Yo(9,{destroy:void 0},qo.bind(null,i,n),null)),[r,a,e]}function qo(e,t){e.action=t}function Jo(e){var t=bo(),n=$;if(n!==null)return Ko(t,n,e);bo(),t=t.memoizedState,n=bo();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Yo(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=eo.updateQueue,t===null&&(t=xo(),eo.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Xo(){return bo().memoizedState}function Zo(e,t,n,r){var i=yo();eo.flags|=e,i.memoizedState=Yo(1|t,{destroy:void 0},n,r===void 0?null:r)}function Qo(e,t,n,r){var i=bo();r=r===void 0?null:r;var a=i.memoizedState.inst;$!==null&&r!==null&&uo(r,$.memoizedState.deps)?i.memoizedState=Yo(t,a,n,r):(eo.flags|=e,i.memoizedState=Yo(1|t,a,n,r))}function $o(e,t){Zo(8390656,8,e,t)}function es(e,t){Qo(2048,8,e,t)}function ts(e){eo.flags|=4;var t=eo.updateQueue;if(t===null)t=xo(),eo.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ns(e){var t=bo().memoizedState;return ts({ref:t,nextImpl:e}),function(){if(jl&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function rs(e,t){return Qo(4,2,e,t)}function is(e,t){return Qo(4,4,e,t)}function as(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function os(e,t,n){n=n==null?null:n.concat([e]),Qo(4,4,as.bind(null,t,e),n)}function ss(){}function cs(e,t){var n=bo();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&uo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ls(e,t){var n=bo();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&uo(t,r[1]))return r[0];if(r=e(),io){Re(!0);try{e()}finally{Re(!1)}}return n.memoizedState=[r,t],r}function us(e,t,n){return n===void 0||$a&1073741824&&!(Pl&261930)?e.memoizedState=t:(e.memoizedState=n,e=du(),eo.lanes|=e,Hl|=e,n)}function ds(e,t,n,r){return _r(n,t)?n:za.current===null?!($a&42)||$a&1073741824&&!(Pl&261930)?(qs=!0,e.memoizedState=n):(e=du(),eo.lanes|=e,Hl|=e,t):(e=us(e,n,r),_r(e,t)||(qs=!0),e)}function fs(e,t,n,r,i){var a=M.p;M.p=a!==0&&8>a?a:8;var o=j.T,s={};j.T=s,ws(e,!1,t,n);try{var c=i(),l=j.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Cs(e,t,ra(c,r),uu(e)):Cs(e,t,r,uu(e))}catch(n){Cs(e,t,{then:function(){},status:`rejected`,reason:n},uu())}finally{M.p=a,o!==null&&s.types!==null&&(o.types=s.types),j.T=o}}function ps(){}function ms(e,t,n,r){if(e.tag!==5)throw Error(s(476));var i=hs(e).queue;fs(e,i,t,ae,n===null?ps:function(){return gs(e),n(r)})}function hs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ae,baseState:ae,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:To,lastRenderedState:ae},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:To,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function gs(e){var t=hs(e);t.next===null&&(t=e.alternate.memoizedState),Cs(e,t.next.queue,{},uu())}function _s(){return Ui(Qf)}function vs(){return bo().memoizedState}function ys(){return bo().memoizedState}function bs(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=uu();e=Aa(n);var r=ja(t,e,n);r!==null&&(fu(r,t,n),Ma(r,t,n)),t={cache:Xi()},e.payload=t;return}t=t.return}}function xs(e,t,n){var r=uu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ts(e)?Es(t,n):(n=Xr(e,t,n,r),n!==null&&(fu(n,e,r),Ds(n,t,r)))}function Ss(e,t,n){Cs(e,t,n,uu())}function Cs(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ts(e))Es(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,_r(s,o))return Yr(e,t,i,0),Ml===null&&Jr(),!1}catch{}if(n=Xr(e,t,i,r),n!==null)return fu(n,e,r),Ds(n,t,r),!0}return!1}function ws(e,t,n,r){if(r={lane:2,revertLane:ld(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ts(e)){if(t)throw Error(s(479))}else t=Xr(e,n,r,2),t!==null&&fu(t,e,2)}function Ts(e){var t=e.alternate;return e===eo||t!==null&&t===eo}function Es(e,t){ro=no=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ds(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,tt(e,n)}}var Os={readContext:Ui,use:Co,useCallback:lo,useContext:lo,useEffect:lo,useImperativeHandle:lo,useLayoutEffect:lo,useInsertionEffect:lo,useMemo:lo,useReducer:lo,useRef:lo,useState:lo,useDebugValue:lo,useDeferredValue:lo,useTransition:lo,useSyncExternalStore:lo,useId:lo,useHostTransitionStatus:lo,useFormState:lo,useActionState:lo,useOptimistic:lo,useMemoCache:lo,useCacheRefresh:lo};Os.useEffectEvent=lo;var ks={readContext:Ui,use:Co,useCallback:function(e,t){return yo().memoizedState=[e,t===void 0?null:t],e},useContext:Ui,useEffect:$o,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Zo(4194308,4,as.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Zo(4194308,4,e,t)},useInsertionEffect:function(e,t){Zo(4,2,e,t)},useMemo:function(e,t){var n=yo();t=t===void 0?null:t;var r=e();if(io){Re(!0);try{e()}finally{Re(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=yo();if(n!==void 0){var i=n(t);if(io){Re(!0);try{n(t)}finally{Re(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=xs.bind(null,eo,e),[r.memoizedState,e]},useRef:function(e){var t=yo();return e={current:e},t.memoizedState=e},useState:function(e){e=Fo(e);var t=e.queue,n=Ss.bind(null,eo,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ss,useDeferredValue:function(e,t){return us(yo(),e,t)},useTransition:function(){var e=Fo(!1);return e=fs.bind(null,eo,e.queue,!0,!1),yo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=eo,i=yo();if(K){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),Ml===null)throw Error(s(349));Pl&127||Ao(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,$o(Mo.bind(null,r,a,e),[e]),r.flags|=2048,Yo(9,{destroy:void 0},jo.bind(null,r,a,n,t),null),n},useId:function(){var e=yo(),t=Ml.identifierPrefix;if(K){var n=bi,r=yi;n=(r&~(1<<32-ze(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=ao++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=co++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:_s,useFormState:Wo,useActionState:Wo,useOptimistic:function(e){var t=yo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ws.bind(null,eo,!0,n),n.dispatch=t,[e,t]},useMemoCache:wo,useCacheRefresh:function(){return yo().memoizedState=bs.bind(null,eo)},useEffectEvent:function(e){var t=yo(),n={impl:e};return t.memoizedState=n,function(){if(jl&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},As={readContext:Ui,use:Co,useCallback:cs,useContext:Ui,useEffect:es,useImperativeHandle:os,useInsertionEffect:rs,useLayoutEffect:is,useMemo:ls,useReducer:Eo,useRef:Xo,useState:function(){return Eo(To)},useDebugValue:ss,useDeferredValue:function(e,t){return ds(bo(),$.memoizedState,e,t)},useTransition:function(){var e=Eo(To)[0],t=bo().memoizedState;return[typeof e==`boolean`?e:So(e),t]},useSyncExternalStore:ko,useId:vs,useHostTransitionStatus:_s,useFormState:Go,useActionState:Go,useOptimistic:function(e,t){return Io(bo(),$,e,t)},useMemoCache:wo,useCacheRefresh:ys};As.useEffectEvent=ns;var js={readContext:Ui,use:Co,useCallback:cs,useContext:Ui,useEffect:es,useImperativeHandle:os,useInsertionEffect:rs,useLayoutEffect:is,useMemo:ls,useReducer:Oo,useRef:Xo,useState:function(){return Oo(To)},useDebugValue:ss,useDeferredValue:function(e,t){var n=bo();return $===null?us(n,e,t):ds(n,$.memoizedState,e,t)},useTransition:function(){var e=Oo(To)[0],t=bo().memoizedState;return[typeof e==`boolean`?e:So(e),t]},useSyncExternalStore:ko,useId:vs,useHostTransitionStatus:_s,useFormState:Jo,useActionState:Jo,useOptimistic:function(e,t){var n=bo();return $===null?(n.baseState=e,[e,n.queue.dispatch]):Io(n,$,e,t)},useMemoCache:wo,useCacheRefresh:ys};js.useEffectEvent=ns;function Ms(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ns={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=uu(),i=Aa(r);i.payload=t,n!=null&&(i.callback=n),t=ja(e,i,r),t!==null&&(fu(t,e,r),Ma(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=uu(),i=Aa(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=ja(e,i,r),t!==null&&(fu(t,e,r),Ma(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=uu(),r=Aa(n);r.tag=2,t!=null&&(r.callback=t),t=ja(e,r,n),t!==null&&(fu(t,e,n),Ma(t,e,n))}};function Ps(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!W(n,r)||!W(i,a):!0}function Fs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ns.enqueueReplaceState(t,t.state,null)}function Is(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ls(e){Wr(e)}function Rs(e){console.error(e)}function zs(e){Wr(e)}function Bs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Vs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Hs(e,t,n){return n=Aa(n),n.tag=3,n.payload={element:null},n.callback=function(){Bs(e,t)},n}function Us(e){return e=Aa(e),e.tag=3,e}function Ws(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Vs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Vs(t,n,r),typeof i!=`function`&&(eu===null?eu=new Set([this]):eu.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Gs(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Bi(t,n,i,!0),n=Wa.current,n!==null){switch(n.tag){case 31:case 13:return Ga===null?wu():n.alternate===null&&Vl===0&&(Vl=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===fa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Uu(e,r,i)),!1;case 22:return n.flags|=65536,r===fa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Uu(e,r,i)),!1}throw Error(s(435,n.tag))}return Uu(e,r,i),wu(),!1}if(K)return t=Wa.current,t===null?(r!==ki&&(t=Error(s(423),{cause:r}),Ni(di(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=di(r,n),i=Hs(e.stateNode,r,i),Na(e,i),Vl!==4&&(Vl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ki&&(e=Error(s(422),{cause:r}),Ni(di(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=di(a,n),ql===null?ql=[a]:ql.push(a),Vl!==4&&(Vl=2),t===null)return!0;r=di(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Hs(n.stateNode,r,e),Na(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(eu===null||!eu.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Us(i),Ws(i,e,n,r),Na(n,i),!1}n=n.return}while(n!==null);return!1}var Ks=Error(s(461)),qs=!1;function Js(e,t,n,r){t.child=e===null?Ea(t,null,n,r):Ta(t,e.child,n,r)}function Ys(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Hi(t),r=fo(e,t,n,o,a,i),s=go(),e!==null&&!qs?(_o(e,t,i),yc(e,t,i)):(K&&s&&Ci(t),t.flags|=1,Js(e,t,r,i),t.child)}function Xs(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!ri(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Zs(e,t,a,r,i)):(e=oi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!bc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?W:n,n(o,r)&&e.ref===t.ref)return yc(e,t,i)}return t.flags|=1,e=ii(a,r),e.ref=t.ref,e.return=t,t.child=e}function Zs(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(W(a,r)&&e.ref===t.ref){if(qs=!1,t.pendingProps=r=a,bc(e,i))e.flags&131072&&(qs=!0);else return t.lanes=e.lanes,yc(e,t,i)}}return ac(e,t,n,r,i)}function Qs(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return ec(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&sa(t,a===null?null:a.cachePool),a===null?Ha():Va(t,a),Ja(t);else return r=t.lanes=536870912,ec(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&sa(t,null),Ha(),Ya(t)):(sa(t,a.cachePool),Va(t,a),Ya(t),t.memoizedState=null);return Js(e,t,i,n),t.child}function $s(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function ec(e,t,n,r,i){var a=oa();return a=a===null?null:{parent:Yi._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&sa(t,null),Ha(),Ja(t),e!==null&&Bi(e,t,r,!0),t.childLanes=i,null}function tc(e,t){return t=mc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function nc(e,t,n){return Ta(t,e.child,null,n),e=tc(t,t.pendingProps),e.flags|=2,Xa(t),t.memoizedState=null,e}function rc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(K){if(r.mode===`hidden`)return e=tc(t,r),t.lanes=536870912,$s(null,e);if(qa(t),(e=Di)?(e=rf(e,q),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:vi===null?null:{id:yi,overflow:bi},retryLane:536870912,hydrationErrors:null},n=li(e),n.return=t,t.child=n,Ei=t,Di=null)):e=null,e===null)throw J(t);return t.lanes=536870912,null}return tc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(qa(t),i){if(t.flags&256)t.flags&=-257,t=nc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(qs||Bi(e,t,n,!1),i=(n&e.childLanes)!==0,qs||i){if(r=Ml,r!==null&&(o=nt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Zr(e,o),fu(r,e,o),Ks;wu(),t=nc(e,t,n)}else e=a.treeContext,Di=cf(o.nextSibling),Ei=t,K=!0,Oi=null,q=!1,e!==null&&Ti(t,e),t=tc(t,r),t.flags|=4096;return t}return e=ii(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ic(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function ac(e,t,n,r,i){return Hi(t),n=fo(e,t,n,r,void 0,i),r=go(),e!==null&&!qs?(_o(e,t,i),yc(e,t,i)):(K&&r&&Ci(t),t.flags|=1,Js(e,t,n,i),t.child)}function oc(e,t,n,r,i,a){return Hi(t),t.updateQueue=null,n=mo(t,r,n,i),po(e),r=go(),e!==null&&!qs?(_o(e,t,a),yc(e,t,a)):(K&&r&&Ci(t),t.flags|=1,Js(e,t,n,a),t.child)}function sc(e,t,n,r,i){if(Hi(t),t.stateNode===null){var a=ei,o=n.contextType;typeof o==`object`&&o&&(a=Ui(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ns,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Oa(t),o=n.contextType,a.context=typeof o==`object`&&o?Ui(o):ei,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Ms(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ns.enqueueReplaceState(a,a.state,null),Ia(t,r,a,i),Fa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Is(n,s);a.props=c;var l=a.context,u=n.contextType;o=ei,typeof u==`object`&&u&&(o=Ui(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Fs(t,a,r,o),Da=!1;var f=t.memoizedState;a.state=f,Ia(t,r,a,i),Fa(),l=t.memoizedState,s||f!==l||Da?(typeof d==`function`&&(Ms(t,n,d,r),l=t.memoizedState),(c=Da||Ps(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,ka(e,t),o=t.memoizedProps,u=Is(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ei,typeof l==`object`&&l&&(c=Ui(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Fs(t,a,r,c),Da=!1,f=t.memoizedState,a.state=f,Ia(t,r,a,i),Fa();var p=t.memoizedState;o!==d||f!==p||Da||e!==null&&e.dependencies!==null&&Vi(e.dependencies)?(typeof s==`function`&&(Ms(t,n,s,r),p=t.memoizedState),(u=Da||Ps(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Vi(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,ic(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ta(t,e.child,null,i),t.child=Ta(t,null,n,i)):Js(e,t,n,i),t.memoizedState=a.state,e=t.child):e=yc(e,t,i),e}function cc(e,t,n,r){return Mi(),t.flags|=256,Js(e,t,n,r),t.child}var lc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function uc(e){return{baseLanes:e,cachePool:ca()}}function dc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Gl),e}function fc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Za.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(K){if(i?Ka(t):Ya(t),(e=Di)?(e=rf(e,q),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:vi===null?null:{id:yi,overflow:bi},retryLane:536870912,hydrationErrors:null},n=li(e),n.return=t,t.child=n,Ei=t,Di=null)):e=null,e===null)throw J(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,i?(Ya(t),i=t.mode,c=mc({mode:`hidden`,children:c},i),r=si(r,i,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=uc(n),r.childLanes=dc(e,o,n),t.memoizedState=lc,$s(null,r)):(Ka(t),pc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(a)t.flags&256?(Ka(t),t.flags&=-257,t=hc(e,t,n)):t.memoizedState===null?(Ya(t),c=r.fallback,i=t.mode,r=mc({mode:`visible`,children:r.children},i),c=si(c,i,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ta(t,e.child,null,n),r=t.child,r.memoizedState=uc(n),r.childLanes=dc(e,o,n),t.memoizedState=lc,t=$s(null,r)):(Ya(t),t.child=e.child,t.flags|=128,t=null);else if(Ka(t),of(c)){if(o=c.nextSibling&&c.nextSibling.dataset,o)var u=o.dgst;o=u,r=Error(s(419)),r.stack=``,r.digest=o,Ni({value:r,source:null,stack:null}),t=hc(e,t,n)}else if(qs||Bi(e,t,n,!1),o=(n&e.childLanes)!==0,qs||o){if(o=Ml,o!==null&&(r=nt(o,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,Zr(e,r),fu(o,e,r),Ks;af(c)||wu(),t=hc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Di=cf(c.nextSibling),Ei=t,K=!0,Oi=null,q=!1,e!==null&&Ti(t,e),t=pc(t,r.children),t.flags|=4096);return t}return i?(Ya(t),c=r.fallback,i=t.mode,l=e.child,u=l.sibling,r=ii(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=si(c,i,n,null),c.flags|=2):c=ii(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,$s(null,r),r=t.child,c=e.child.memoizedState,c===null?c=uc(n):(i=c.cachePool,i===null?i=ca():(l=Yi._currentValue,i=i.parent===l?i:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:i}),r.memoizedState=c,r.childLanes=dc(e,o,n),t.memoizedState=lc,$s(e.child,r)):(Ka(t),n=e.child,e=n.sibling,n=ii(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function pc(e,t){return t=mc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function mc(e,t){return e=ni(22,e,null,t),e.lanes=0,e}function hc(e,t,n){return Ta(t,e.child,null,n),e=pc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function gc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ri(e.return,t,n)}function _c(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function vc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Za.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,N(Za,o),Js(e,t,r,n),r=K?hi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&gc(e,n,t);else if(e.tag===19)gc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Qa(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),_c(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Qa(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}_c(t,!0,n,null,a,r);break;case`together`:_c(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function yc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Hl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Bi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=ii(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ii(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function bc(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Vi(e)))}function xc(e,t,n){switch(t.tag){case 3:P(t,t.stateNode.containerInfo),Ii(t,Yi,e.memoizedState.cache),Mi();break;case 27:case 5:he(t);break;case 4:P(t,t.stateNode.containerInfo);break;case 10:Ii(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,qa(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(Ka(t),e=yc(e,t,n),e===null?null:e.sibling):fc(e,t,n):(Ka(t),t.flags|=128,null);Ka(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||=(Bi(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return vc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),N(Za,Za.current),r)break;return null;case 22:return t.lanes=0,Qs(e,t,n,t.pendingProps);case 24:Ii(t,Yi,e.memoizedState.cache)}return yc(e,t,n)}function Sc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)qs=!0;else{if(!bc(e,n)&&!(t.flags&128))return qs=!1,xc(e,t,n);qs=!!(e.flags&131072)}}else qs=!1,K&&t.flags&1048576&&Si(t,hi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=ha(t.elementType),t.type=e,typeof e==`function`)ri(e)?(r=Is(e,r),t.tag=1,t=sc(null,t,e,r,n)):(t.tag=0,t=ac(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===w){t.tag=11,t=Ys(null,t,e,r,n);break a}if(i===D){t.tag=14,t=Xs(null,t,e,r,n);break a}}throw t=re(e)||e,Error(s(306,t,``))}}return t;case 0:return ac(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Is(r,t.pendingProps),sc(e,t,r,i,n);case 3:a:{if(P(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,ka(e,t),Ia(t,r,null,n);var o=t.memoizedState;if(r=o.cache,Ii(t,Yi,r),r!==a.cache&&zi(t,[Yi],n,!0),Fa(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=cc(e,t,r,n);break a}if(r!==i){i=di(Error(s(424)),t),Ni(i),t=cc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(Di=cf(e.firstChild),Ei=t,K=!0,Oi=null,q=!0,n=Ea(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Mi(),r===i){t=yc(e,t,n);break a}Js(e,t,r,n)}t=t.child}return t;case 26:return ic(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:K||(n=t.type,e=t.pendingProps,r=Bd(fe.current).createElement(n),r[ct]=t,r[lt]=e,Pd(r,n,e),xt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return he(t),e===null&&K&&(r=t.stateNode=ff(t.type,t.pendingProps,fe.current),Ei=t,q=!0,i=Di,Zd(t.type)?(lf=i,Di=cf(r.firstChild)):Di=i),Js(e,t,t.pendingProps.children,n),ic(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&K&&((i=r=Di)&&(r=tf(r,t.type,t.pendingProps,q),r===null?i=!1:(t.stateNode=r,Ei=t,Di=cf(r.firstChild),q=!1,i=!0)),i||J(t)),he(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,Ud(i,a)?r=null:o!==null&&Ud(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=fo(e,t,ho,null,null,n),Qf._currentValue=i),ic(e,t),Js(e,t,r,n),t.child;case 6:return e===null&&K&&((e=n=Di)&&(n=nf(n,t.pendingProps,q),n===null?e=!1:(t.stateNode=n,Ei=t,Di=null,e=!0)),e||J(t)),null;case 13:return fc(e,t,n);case 4:return P(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ta(t,null,r,n):Js(e,t,r,n),t.child;case 11:return Ys(e,t,t.type,t.pendingProps,n);case 7:return Js(e,t,t.pendingProps,n),t.child;case 8:return Js(e,t,t.pendingProps.children,n),t.child;case 12:return Js(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Ii(t,t.type,r.value),Js(e,t,r.children,n),t.child;case 9:return i=t.type._context,r=t.pendingProps.children,Hi(t),i=Ui(i),r=r(i),t.flags|=1,Js(e,t,r,n),t.child;case 14:return Xs(e,t,t.type,t.pendingProps,n);case 15:return Zs(e,t,t.type,t.pendingProps,n);case 19:return vc(e,t,n);case 31:return rc(e,t,n);case 22:return Qs(e,t,n,t.pendingProps);case 24:return Hi(t),r=Ui(Yi),e===null?(i=oa(),i===null&&(i=Ml,a=Xi(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},Oa(t),Ii(t,Yi,i)):((e.lanes&n)!==0&&(ka(e,t),Ia(t,null,null,n),Fa()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,Ii(t,Yi,r),r!==i.cache&&zi(t,[Yi],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Ii(t,Yi,r))),Js(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function Cc(e){e.flags|=4}function wc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(xu())e.flags|=8192;else throw ga=fa,ua}}else e.flags&=-16777217}function Tc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t)){if(xu())e.flags|=8192;else throw ga=fa,ua}}function Ec(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:Xe(),e.lanes|=t,Kl|=t)}function Dc(e,t){if(!K)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Oc(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function kc(e,t,n){var r=t.pendingProps;switch(wi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oc(t),null;case 1:return Oc(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Li(Yi),me(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Y(t)?Cc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,X())),Oc(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(Cc(t),a===null?(Oc(t),wc(t,i,null,r,n)):(Oc(t),Tc(t,a))):a?a===e.memoizedState?(Oc(t),t.flags&=-16777217):(Cc(t),Oc(t),Tc(t,a)):(e=e.memoizedProps,e!==r&&Cc(t),Oc(t),wc(t,i,e,r,n)),null;case 27:if(ge(t),n=fe.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Cc(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return Oc(t),null}e=ue.current,Y(t)?Ai(t,e):(e=ff(i,r,n),t.stateNode=e,Cc(t))}return Oc(t),null;case 5:if(ge(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Cc(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return Oc(t),null}if(a=ue.current,Y(t))Ai(t,a);else{var o=Bd(fe.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[ct]=t,a[lt]=r;a:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break a;for(;o.sibling===null;){if(o.return===null||o.return===t)break a;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=a;a:switch(Pd(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Cc(t)}}return Oc(t),wc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Cc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=fe.current,Y(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=Ei,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[ct]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||jd(e.nodeValue,n)),e||J(t,!0)}else e=Bd(e).createTextNode(r),e[ct]=t,t.stateNode=e}return Oc(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Y(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[ct]=t}else Mi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Oc(t),e=!1}else n=X(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Xa(t),t):(Xa(t),null);if(t.flags&128)throw Error(s(558))}return Oc(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Y(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[ct]=t}else Mi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Oc(t),i=!1}else i=X(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Xa(t),t):(Xa(t),null)}return Xa(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ec(t,t.updateQueue),Oc(t),null);case 4:return me(),e===null&&xd(t.stateNode.containerInfo),Oc(t),null;case 10:return Li(t.type),Oc(t),null;case 19:if(le(Za),r=t.memoizedState,r===null)return Oc(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)Dc(r,!1);else{if(Vl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Qa(e),a!==null){for(t.flags|=128,Dc(r,!1),e=a.updateQueue,t.updateQueue=e,Ec(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ai(n,e),n=n.sibling;return N(Za,Za.current&1|2),K&&xi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&De()>Ql&&(t.flags|=128,i=!0,Dc(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Qa(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Ec(t,e),Dc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!a.alternate&&!K)return Oc(t),null}else 2*De()-r.renderingStartTime>Ql&&n!==536870912&&(t.flags|=128,i=!0,Dc(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}return r.tail===null?(Oc(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=De(),e.sibling=null,n=Za.current,N(Za,i?n&1|2:n&1),K&&xi(t,r.treeForkCount),e);case 22:case 23:return Xa(t),Ua(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(Oc(t),t.subtreeFlags&6&&(t.flags|=8192)):Oc(t),n=t.updateQueue,n!==null&&Ec(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&le(aa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Li(Yi),Oc(t),null;case 25:return null;case 30:return null}throw Error(s(156,t.tag))}function Ac(e,t){switch(wi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Li(Yi),me(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ge(t),null;case 31:if(t.memoizedState!==null){if(Xa(t),t.alternate===null)throw Error(s(340));Mi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Xa(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Mi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return le(Za),null;case 4:return me(),null;case 10:return Li(t.type),null;case 22:case 23:return Xa(t),Ua(),e!==null&&le(aa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Li(Yi),null;case 25:return null;default:return null}}function jc(e,t){switch(wi(t),t.tag){case 3:Li(Yi),me();break;case 26:case 27:case 5:ge(t);break;case 4:me();break;case 31:t.memoizedState!==null&&Xa(t);break;case 13:Xa(t);break;case 19:le(Za);break;case 10:Li(t.type);break;case 22:case 23:Xa(t),Ua(),e!==null&&le(aa);break;case 24:Li(Yi)}}function Mc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Hu(t,t.return,e)}}function Nc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Hu(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Hu(t,t.return,e)}}function Pc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ra(t,n)}catch(t){Hu(e,e.return,t)}}}function Fc(e,t,n){n.props=Is(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Hu(e,t,n)}}function Ic(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Hu(e,t,n)}}function Lc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Hu(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Hu(e,t,n)}else n.current=null}}function Rc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Hu(e,e.return,t)}}function zc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[lt]=t}catch(t){Hu(e,e.return,t)}}function Bc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Vc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Bc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=tn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Hc(e,t,n),e=e.sibling;e!==null;)Hc(e,t,n),e=e.sibling}function Uc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Uc(e,t,n),e=e.sibling;e!==null;)Uc(e,t,n),e=e.sibling}function Wc(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[ct]=e,t[lt]=n}catch(t){Hu(e,e.return,t)}}var Gc=!1,Kc=!1,qc=!1,Jc=typeof WeakSet==`function`?WeakSet:Set,Yc=null;function Xc(e,t){if(e=e.containerInfo,Rd=sp,e=xr(e),Sr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break a}var o=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||i!==0&&f.nodeType!==3||(c=o+i),f!==a||r!==0&&f.nodeType!==3||(l=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===i&&(c=o),p===a&&++d===r&&(l=o),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,Yc=t;Yc!==null;)if(t=Yc,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,Yc=e;else for(;Yc!==null;){switch(t=Yc,a=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&a!==null){e=void 0,n=t,i=a.memoizedProps,a=a.memoizedState,r=n.stateNode;try{var h=Is(n.type,i);e=r.getSnapshotBeforeUpdate(h,a),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Hu(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(s(163))}if(e=t.sibling,e!==null){e.return=t.return,Yc=e;break}Yc=t.return}}function Zc(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:fl(e,n),r&4&&Mc(5,n);break;case 1:if(fl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Hu(n,n.return,e)}else{var i=Is(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Hu(n,n.return,e)}}}r&64&&Pc(n),r&512&&Ic(n,n.return);break;case 3:if(fl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ra(e,t)}catch(e){Hu(n,n.return,e)}}break;case 27:t===null&&r&4&&Wc(n);case 26:case 5:fl(e,n),t===null&&r&4&&Rc(n),r&512&&Ic(n,n.return);break;case 12:fl(e,n);break;case 31:fl(e,n),r&4&&rl(e,n);break;case 13:fl(e,n),r&4&&il(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ku.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||Gc,!r){t=t!==null&&t.memoizedState!==null||Kc,i=Gc;var a=Kc;Gc=r,(Kc=t)&&!a?ml(e,n,!!(n.subtreeFlags&8772)):fl(e,n),Gc=i,Kc=a}break;case 30:break;default:fl(e,n)}}function Qc(e){var t=e.alternate;t!==null&&(e.alternate=null,Qc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&gt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $c=null,el=!1;function tl(e,t,n){for(n=n.child;n!==null;)nl(e,t,n),n=n.sibling}function nl(e,t,n){if(Le&&typeof Le.onCommitFiberUnmount==`function`)try{Le.onCommitFiberUnmount(Ie,n)}catch{}switch(n.tag){case 26:Kc||Lc(n,t),tl(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Kc||Lc(n,t);var r=$c,i=el;Zd(n.type)&&($c=n.stateNode,el=!1),tl(e,t,n),pf(n.stateNode),$c=r,el=i;break;case 5:Kc||Lc(n,t);case 6:if(r=$c,i=el,$c=null,tl(e,t,n),$c=r,el=i,$c!==null){if(el)try{($c.nodeType===9?$c.body:$c.nodeName===`HTML`?$c.ownerDocument.body:$c).removeChild(n.stateNode)}catch(e){Hu(n,t,e)}else try{$c.removeChild(n.stateNode)}catch(e){Hu(n,t,e)}}break;case 18:$c!==null&&(el?(e=$c,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd($c,n.stateNode));break;case 4:r=$c,i=el,$c=n.stateNode.containerInfo,el=!0,tl(e,t,n),$c=r,el=i;break;case 0:case 11:case 14:case 15:Nc(2,n,t),Kc||Nc(4,n,t),tl(e,t,n);break;case 1:Kc||(Lc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Fc(n,t,r)),tl(e,t,n);break;case 21:tl(e,t,n);break;case 22:Kc=(r=Kc)||n.memoizedState!==null,tl(e,t,n),Kc=r;break;default:tl(e,t,n)}}function rl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Hu(t,t.return,e)}}}function il(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Hu(t,t.return,e)}}function al(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Jc),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Jc),t;default:throw Error(s(435,e.tag))}}function ol(e,t){var n=al(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=qu.bind(null,e,t);t.then(r,r)}})}function sl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r],a=e,o=t,c=o;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){$c=c.stateNode,el=!1;break a}break;case 5:$c=c.stateNode,el=!1;break a;case 3:case 4:$c=c.stateNode.containerInfo,el=!0;break a}c=c.return}if($c===null)throw Error(s(160));nl(a,o,i),$c=null,el=!1,a=i.alternate,a!==null&&(a.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ll(t,e),t=t.sibling}var cl=null;function ll(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:sl(t,e),ul(e),r&4&&(Nc(3,e,e.return),Mc(3,e),Nc(5,e,e.return));break;case 1:sl(t,e),ul(e),r&512&&(Kc||n===null||Lc(n,n.return)),r&64&&Gc&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var i=cl;if(sl(t,e),ul(e),r&512&&(Kc||n===null||Lc(n,n.return)),r&4){var a=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,i=i.ownerDocument||i;b:switch(r){case`title`:a=i.getElementsByTagName(`title`)[0],(!a||a[ht]||a[ct]||a.namespaceURI===`http://www.w3.org/2000/svg`||a.hasAttribute(`itemprop`))&&(a=i.createElement(r),i.head.insertBefore(a,i.querySelector(`head > title`))),Pd(a,r,n),a[ct]=e,xt(a),r=a;break a;case`link`:var o=Vf(`link`,`href`,i).get(r+(n.href||``));if(o){for(var c=0;c<o.length;c++)if(a=o[c],a.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&a.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&a.getAttribute(`title`)===(n.title==null?null:n.title)&&a.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(c,1);break b}}a=i.createElement(r),Pd(a,r,n),i.head.appendChild(a);break;case`meta`:if(o=Vf(`meta`,`content`,i).get(r+(n.content||``))){for(c=0;c<o.length;c++)if(a=o[c],a.getAttribute(`content`)===(n.content==null?null:``+n.content)&&a.getAttribute(`name`)===(n.name==null?null:n.name)&&a.getAttribute(`property`)===(n.property==null?null:n.property)&&a.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(c,1);break b}}a=i.createElement(r),Pd(a,r,n),i.head.appendChild(a);break;default:throw Error(s(468,r))}a[ct]=e,xt(a),r=a}e.stateNode=r}else Hf(i,e.type,e.stateNode)}else e.stateNode=If(i,r,e.memoizedProps)}else a===r?r===null&&e.stateNode!==null&&zc(e,e.memoizedProps,n.memoizedProps):(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,r===null?Hf(i,e.type,e.stateNode):If(i,r,e.memoizedProps))}break;case 27:sl(t,e),ul(e),r&512&&(Kc||n===null||Lc(n,n.return)),n!==null&&r&4&&zc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(sl(t,e),ul(e),r&512&&(Kc||n===null||Lc(n,n.return)),e.flags&32){i=e.stateNode;try{qt(i,``)}catch(t){Hu(e,e.return,t)}}r&4&&e.stateNode!=null&&(i=e.memoizedProps,zc(e,i,n===null?i:n.memoizedProps)),r&1024&&(qc=!0);break;case 6:if(sl(t,e),ul(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Hu(e,e.return,t)}}break;case 3:if(Bf=null,i=cl,cl=gf(t.containerInfo),sl(t,e),cl=i,ul(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Hu(e,e.return,t)}qc&&(qc=!1,dl(e));break;case 4:r=cl,cl=gf(e.stateNode.containerInfo),sl(t,e),ul(e),cl=r;break;case 12:sl(t,e),ul(e);break;case 31:sl(t,e),ul(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ol(e,r)));break;case 13:sl(t,e),ul(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Xl=De()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ol(e,r)));break;case 22:i=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=Gc,d=Kc;if(Gc=u||i,Kc=d||l,sl(t,e),Kc=d,Gc=u,ul(e),r&8192)a:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||l||Gc||Kc||pl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,i)o=a.style,typeof o.setProperty==`function`?o.setProperty(`display`,`none`,`important`):o.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Hu(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=i?``:l.memoizedProps}catch(e){Hu(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;i?$d(m,!0):$d(l.stateNode,!1)}catch(e){Hu(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,ol(e,n))));break;case 19:sl(t,e),ul(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ol(e,r)));break;case 30:break;case 21:break;default:sl(t,e),ul(e)}}function ul(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Bc(r)){n=r;break}r=r.return}if(n==null)throw Error(s(160));switch(n.tag){case 27:var i=n.stateNode;Uc(e,Vc(e),i);break;case 5:var a=n.stateNode;n.flags&32&&(qt(a,``),n.flags&=-33),Uc(e,Vc(e),a);break;case 3:case 4:var o=n.stateNode.containerInfo;Hc(e,Vc(e),o);break;default:throw Error(s(161))}}catch(t){Hu(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function dl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;dl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function fl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Zc(e,t.alternate,t),t=t.sibling}function pl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Nc(4,t,t.return),pl(t);break;case 1:Lc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Fc(t,t.return,n),pl(t);break;case 27:pf(t.stateNode);case 26:case 5:Lc(t,t.return),pl(t);break;case 22:t.memoizedState===null&&pl(t);break;case 30:pl(t);break;default:pl(t)}e=e.sibling}}function ml(e,t,n){for(n&&=!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:ml(i,a,n),Mc(4,a);break;case 1:if(ml(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Hu(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)La(c[i],s)}catch(e){Hu(r,r.return,e)}}n&&o&64&&Pc(a),Ic(a,a.return);break;case 27:Wc(a);case 26:case 5:ml(i,a,n),n&&r===null&&o&4&&Rc(a),Ic(a,a.return);break;case 12:ml(i,a,n);break;case 31:ml(i,a,n),n&&o&4&&rl(i,a);break;case 13:ml(i,a,n),n&&o&4&&il(i,a);break;case 22:a.memoizedState===null&&ml(i,a,n),Ic(a,a.return);break;case 30:break;default:ml(i,a,n)}t=t.sibling}}function hl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Q(n))}function gl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Q(e))}function _l(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)vl(e,t,n,r),t=t.sibling}function vl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:_l(e,t,n,r),i&2048&&Mc(9,t);break;case 1:_l(e,t,n,r);break;case 3:_l(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Q(e)));break;case 12:if(i&2048){_l(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Hu(t,t.return,e)}}else _l(e,t,n,r);break;case 31:_l(e,t,n,r);break;case 13:_l(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?_l(e,t,n,r):(a._visibility|=2,yl(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?_l(e,t,n,r):bl(e,t),i&2048&&hl(o,t);break;case 24:_l(e,t,n,r),i&2048&&gl(t.alternate,t);break;default:_l(e,t,n,r)}}function yl(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:yl(a,o,s,c,i),Mc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,yl(a,o,s,c,i)):u._visibility&2?yl(a,o,s,c,i):bl(a,o),i&&l&2048&&hl(o.alternate,o);break;case 24:yl(a,o,s,c,i),i&&l&2048&&gl(o.alternate,o);break;default:yl(a,o,s,c,i)}t=t.sibling}}function bl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:bl(n,r),i&2048&&hl(r.alternate,r);break;case 24:bl(n,r),i&2048&&gl(r.alternate,r);break;default:bl(n,r)}t=t.sibling}}var xl=8192;function Sl(e,t,n){if(e.subtreeFlags&xl)for(e=e.child;e!==null;)Cl(e,t,n),e=e.sibling}function Cl(e,t,n){switch(e.tag){case 26:Sl(e,t,n),e.flags&xl&&e.memoizedState!==null&&Gf(n,cl,e.memoizedState,e.memoizedProps);break;case 5:Sl(e,t,n);break;case 3:case 4:var r=cl;cl=gf(e.stateNode.containerInfo),Sl(e,t,n),cl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=xl,xl=16777216,Sl(e,t,n),xl=r):Sl(e,t,n));break;default:Sl(e,t,n)}}function wl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Tl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];Yc=r,Ol(r,e)}wl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)El(e),e=e.sibling}function El(e){switch(e.tag){case 0:case 11:case 15:Tl(e),e.flags&2048&&Nc(9,e,e.return);break;case 3:Tl(e);break;case 12:Tl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Dl(e)):Tl(e);break;default:Tl(e)}}function Dl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];Yc=r,Ol(r,e)}wl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Nc(8,t,t.return),Dl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Dl(t));break;default:Dl(t)}e=e.sibling}}function Ol(e,t){for(;Yc!==null;){var n=Yc;switch(n.tag){case 0:case 11:case 15:Nc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Q(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,Yc=r;else a:for(n=e;Yc!==null;){r=Yc;var i=r.sibling,a=r.return;if(Qc(r),r===n){Yc=null;break a}if(i!==null){i.return=a,Yc=i;break a}Yc=a}}}var kl={getCacheForType:function(e){var t=Ui(Yi),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ui(Yi).controller.signal}},Al=typeof WeakMap==`function`?WeakMap:Map,jl=0,Ml=null,Nl=null,Pl=0,Fl=0,Il=null,Ll=!1,Rl=!1,zl=!1,Bl=0,Vl=0,Hl=0,Ul=0,Wl=0,Gl=0,Kl=0,ql=null,Jl=null,Yl=!1,Xl=0,Zl=0,Ql=1/0,$l=null,eu=null,tu=0,nu=null,ru=null,iu=0,au=0,ou=null,su=null,cu=0,lu=null;function uu(){return jl&2&&Pl!==0?Pl&-Pl:j.T===null?at():ld()}function du(){if(Gl===0){if(!(Pl&536870912)||K){var e=We;We<<=1,!(We&3932160)&&(We=262144),Gl=e}else Gl=536870912}return e=Wa.current,e!==null&&(e.flags|=32),Gl}function fu(e,t,n){(e===Ml&&(Fl===2||Fl===9)||e.cancelPendingCommit!==null)&&(yu(e,0),gu(e,Pl,Gl,!1)),Qe(e,n),jl&2&&e===Ml||(e===Ml&&(!(jl&2)&&(Ul|=n),Vl===4&&gu(e,Pl,Gl,!1)),td(e))}function pu(e,t,n){if(jl&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||Je(e,t),i=r?Du(e,t):Tu(e,t,!0),a=r;do{if(i===0){Rl&&!r&&gu(e,t,0,!1);break}if(n=e.current.alternate,a&&!hu(n))i=Tu(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;a:{var c=e;i=ql;var l=c.current.memoizedState.isDehydrated;if(l&&(yu(c,o).flags|=256),o=Tu(c,o,!1),o!==2){if(zl&&!l){c.errorRecoveryDisabledLanes|=a,Ul|=a,i=4;break a}a=Jl,Jl=i,a!==null&&(Jl===null?Jl=a:Jl.push.apply(Jl,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){yu(e,0),gu(e,t,0,!0);break}a:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t)break;case 6:gu(r,t,Gl,!Ll);break a;case 2:Jl=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=Xl+300-De(),10<i)){if(gu(r,t,Gl,!Ll),qe(r,0,!0)!==0)break a;iu=t,r.timeoutHandle=Kd(mu.bind(null,r,n,Jl,$l,Yl,t,Gl,Ul,Kl,Ll,a,`Throttled`,-0,0),i);break a}mu(r,n,Jl,$l,Yl,t,Gl,Ul,Kl,Ll,a,null,-0,0)}break}}while(1);td(e)}function mu(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:tn},Cl(t,a,d);var m=(a&62914560)===a?Xl-De():(a&4194048)===a?Zl-De():0;if(m=qf(d,m),m!==null){iu=a,e.cancelPendingCommit=m(Pu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),gu(e,a,o,!l);return}}Pu(e,t,a,n,r,i,o,s,c)}function hu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!_r(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function gu(e,t,n,r){t&=~Wl,t&=~Ul,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ze(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&et(e,n,t)}function _u(){return jl&6?!0:(nd(0,!1),!1)}function vu(){if(Nl!==null){if(Fl===0)var e=Nl.return;else e=Nl,Fi=Pi=null,vo(e),ya=null,ba=0,e=Nl;for(;e!==null;)jc(e.alternate,e),e=e.return;Nl=null}}function yu(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),iu=0,vu(),Ml=e,Nl=n=ii(e.current,null),Pl=t,Fl=0,Il=null,Ll=!1,Rl=Je(e,t),zl=!1,Kl=Gl=Wl=Ul=Hl=Vl=0,Jl=ql=null,Yl=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-ze(r),a=1<<i;t|=e[i],r&=~a}return Bl=t,Jr(),n}function bu(e,t){eo=null,j.H=Os,t===la||t===da?(t=_a(),Fl=3):t===ua?(t=_a(),Fl=4):Fl=t===Ks?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Il=t,Nl===null&&(Vl=1,Bs(e,di(t,e.current)))}function xu(){var e=Wa.current;return e===null?!0:(Pl&4194048)===Pl?Ga===null:(Pl&62914560)===Pl||Pl&536870912?e===Ga:!1}function Su(){var e=j.H;return j.H=Os,e===null?Os:e}function Cu(){var e=j.A;return j.A=kl,e}function wu(){Vl=4,Ll||(Pl&4194048)!==Pl&&Wa.current!==null||(Rl=!0),!(Hl&134217727)&&!(Ul&134217727)||Ml===null||gu(Ml,Pl,Gl,!1)}function Tu(e,t,n){var r=jl;jl|=2;var i=Su(),a=Cu();(Ml!==e||Pl!==t)&&($l=null,yu(e,t)),t=!1;var o=Vl;a:do try{if(Fl!==0&&Nl!==null){var s=Nl,c=Il;switch(Fl){case 8:vu(),o=6;break a;case 3:case 2:case 9:case 6:Wa.current===null&&(t=!0);var l=Fl;if(Fl=0,Il=null,ju(e,s,c,l),n&&Rl){o=0;break a}break;default:l=Fl,Fl=0,Il=null,ju(e,s,c,l)}}Eu(),o=Vl;break}catch(t){bu(e,t)}while(1);return t&&e.shellSuspendCounter++,Fi=Pi=null,jl=r,j.H=i,j.A=a,Nl===null&&(Ml=null,Pl=0,Jr()),o}function Eu(){for(;Nl!==null;)ku(Nl)}function Du(e,t){var n=jl;jl|=2;var r=Su(),i=Cu();Ml!==e||Pl!==t?($l=null,Ql=De()+500,yu(e,t)):Rl=Je(e,t);a:do try{if(Fl!==0&&Nl!==null){t=Nl;var a=Il;b:switch(Fl){case 1:Fl=0,Il=null,ju(e,t,a,1);break;case 2:case 9:if(pa(a)){Fl=0,Il=null,Au(t);break}t=function(){Fl!==2&&Fl!==9||Ml!==e||(Fl=7),td(e)},a.then(t,t);break a;case 3:Fl=7;break a;case 4:Fl=5;break a;case 7:pa(a)?(Fl=0,Il=null,Au(t)):(Fl=0,Il=null,ju(e,t,a,7));break;case 5:var o=null;switch(Nl.tag){case 26:o=Nl.memoizedState;case 5:case 27:var c=Nl;if(o?Wf(o):c.stateNode.complete){Fl=0,Il=null;var l=c.sibling;if(l!==null)Nl=l;else{var u=c.return;u===null?Nl=null:(Nl=u,Mu(u))}break b}}Fl=0,Il=null,ju(e,t,a,5);break;case 6:Fl=0,Il=null,ju(e,t,a,6);break;case 8:vu(),Vl=6;break a;default:throw Error(s(462))}}Ou();break}catch(t){bu(e,t)}while(1);return Fi=Pi=null,j.H=r,j.A=i,jl=n,Nl===null?(Ml=null,Pl=0,Jr(),Vl):0}function Ou(){for(;Nl!==null&&!Te();)ku(Nl)}function ku(e){var t=Sc(e.alternate,e,Bl);e.memoizedProps=e.pendingProps,t===null?Mu(e):Nl=t}function Au(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=oc(n,t,t.pendingProps,t.type,void 0,Pl);break;case 11:t=oc(n,t,t.pendingProps,t.type.render,t.ref,Pl);break;case 5:vo(t);default:jc(n,t),t=Nl=ai(t,Bl),t=Sc(n,t,Bl)}e.memoizedProps=e.pendingProps,t===null?Mu(e):Nl=t}function ju(e,t,n,r){Fi=Pi=null,vo(t),ya=null,ba=0;var i=t.return;try{if(Gs(e,i,t,n,Pl)){Vl=1,Bs(e,di(n,e.current)),Nl=null;return}}catch(t){if(i!==null)throw Nl=i,t;Vl=1,Bs(e,di(n,e.current)),Nl=null;return}t.flags&32768?(K||r===1?e=!0:Rl||Pl&536870912?e=!1:(Ll=e=!0,(r===2||r===9||r===3||r===6)&&(r=Wa.current,r!==null&&r.tag===13&&(r.flags|=16384))),Nu(t,e)):Mu(t)}function Mu(e){var t=e;do{if(t.flags&32768){Nu(t,Ll);return}e=t.return;var n=kc(t.alternate,t,Bl);if(n!==null){Nl=n;return}if(t=t.sibling,t!==null){Nl=t;return}Nl=t=e}while(t!==null);Vl===0&&(Vl=5)}function Nu(e,t){do{var n=Ac(e.alternate,e);if(n!==null){n.flags&=32767,Nl=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Nl=e;return}Nl=e=n}while(e!==null);Vl=6,Nl=null}function Pu(e,t,n,r,i,a,o,c,l){e.cancelPendingCommit=null;do zu();while(tu!==0);if(jl&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));if(a=t.lanes|t.childLanes,a|=qr,$e(e,n,a,o,c,l),e===Ml&&(Nl=Ml=null,Pl=0),ru=t,nu=e,iu=n,au=a,ou=i,su=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Ju(je,function(){return Bu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=j.T,j.T=null,i=M.p,M.p=2,o=jl,jl|=4;try{Xc(e,t,n)}finally{jl=o,M.p=i,j.T=r}}tu=1,Fu(),Iu(),Lu()}}function Fu(){if(tu===1){tu=0;var e=nu,t=ru,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=j.T,j.T=null;var r=M.p;M.p=2;var i=jl;jl|=4;try{ll(t,e);var a=zd,o=xr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&br(s.ownerDocument.documentElement,s)){if(c!==null&&Sr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=yr(s,h),v=yr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{jl=i,M.p=r,j.T=n}}e.current=t,tu=2}}function Iu(){if(tu===2){tu=0;var e=nu,t=ru,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=j.T,j.T=null;var r=M.p;M.p=2;var i=jl;jl|=4;try{Zc(e,t.alternate,t)}finally{jl=i,M.p=r,j.T=n}}tu=3}}function Lu(){if(tu===4||tu===3){tu=0,Ee();var e=nu,t=ru,n=iu,r=su;t.subtreeFlags&10256||t.flags&10256?tu=5:(tu=0,ru=nu=null,Ru(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(eu=null),it(n),t=t.stateNode,Le&&typeof Le.onCommitFiberRoot==`function`)try{Le.onCommitFiberRoot(Ie,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=j.T,i=M.p,M.p=2,j.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{j.T=t,M.p=i}}iu&3&&zu(),td(e),i=e.pendingLanes,n&261930&&i&42?e===lu?cu++:(cu=0,lu=e):cu=0,nd(0,!1)}}function Ru(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Q(t)))}function zu(){return Fu(),Iu(),Lu(),Bu()}function Bu(){if(tu!==5)return!1;var e=nu,t=au;au=0;var n=it(iu),r=j.T,i=M.p;try{M.p=32>n?32:n,j.T=null,n=ou,ou=null;var a=nu,o=iu;if(tu=0,ru=nu=null,iu=0,jl&6)throw Error(s(331));var c=jl;if(jl|=4,El(a.current),vl(a,a.current,o,n),jl=c,nd(0,!1),Le&&typeof Le.onPostCommitFiberRoot==`function`)try{Le.onPostCommitFiberRoot(Ie,a)}catch{}return!0}finally{M.p=i,j.T=r,Ru(e,t)}}function Vu(e,t,n){t=di(n,t),t=Hs(e.stateNode,t,2),e=ja(e,t,2),e!==null&&(Qe(e,2),td(e))}function Hu(e,t,n){if(e.tag===3)Vu(e,e,n);else for(;t!==null;){if(t.tag===3){Vu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(eu===null||!eu.has(r))){e=di(n,e),n=Us(2),r=ja(t,n,2),r!==null&&(Ws(n,r,t,e),Qe(r,2),td(r));break}}t=t.return}}function Uu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Al;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(zl=!0,i.add(n),e=Wu.bind(null,e,t,n),t.then(e,e))}function Wu(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ml===e&&(Pl&n)===n&&(Vl===4||Vl===3&&(Pl&62914560)===Pl&&300>De()-Xl?!(jl&2)&&yu(e,0):Wl|=n,Kl===Pl&&(Kl=0)),td(e)}function Gu(e,t){t===0&&(t=Xe()),e=Zr(e,t),e!==null&&(Qe(e,t),td(e))}function Ku(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Gu(e,n)}function qu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),Gu(e,n)}function Ju(e,t){return Ce(e,t)}var Yu=null,Xu=null,Zu=!1,Qu=!1,$u=!1,ed=0;function td(e){e!==Xu&&e.next===null&&(Xu===null?Yu=Xu=e:Xu=Xu.next=e),Qu=!0,Zu||(Zu=!0,cd())}function nd(e,t){if(!$u&&Qu){$u=!0;do for(var n=!1,r=Yu;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ze(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,sd(r,a))}else a=Pl,a=qe(r,r===Ml?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||Je(r,a)||(n=!0,sd(r,a))}r=r.next}while(n);$u=!1}}function rd(){id()}function id(){Qu=Zu=!1;var e=0;ed!==0&&Gd()&&(e=ed);for(var t=De(),n=null,r=Yu;r!==null;){var i=r.next,a=ad(r,t);a===0?(r.next=null,n===null?Yu=i:n.next=i,i===null&&(Xu=n)):(n=r,(e!==0||a&3)&&(Qu=!0)),r=i}tu!==0&&tu!==5||nd(e,!1),ed!==0&&(ed=0)}function ad(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ze(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Ye(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Ml,n=Pl,n=qe(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Fl===2||Fl===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&we(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Je(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&we(r),it(n)){case 2:case 8:n=Ae;break;case 32:n=je;break;case 268435456:n=Ne;break;default:n=je}return r=od.bind(null,e),n=Ce(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&we(r),e.callbackPriority=2,e.callbackNode=null,2}function od(e,t){if(tu!==0&&tu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(zu()&&e.callbackNode!==n)return null;var r=Pl;return r=qe(e,e===Ml?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(pu(e,r,t),ad(e,De()),e.callbackNode!=null&&e.callbackNode===n?od.bind(null,e):null)}function sd(e,t){if(zu())return null;pu(e,t,!0)}function cd(){Yd(function(){jl&6?Ce(ke,rd):id()})}function ld(){if(ed===0){var e=$i;e===0&&(e=Ue,Ue<<=1,!(Ue&261888)&&(Ue=256)),ed=e}return ed}function ud(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:en(``+e)}function dd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function fd(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=ud((i[lt]||null).action),o=r.submitter;o&&(t=(t=o[lt]||null)?ud(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new xn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ed!==0){var e=o?dd(i,o):new FormData(i);ms(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?dd(i,o):new FormData(i),ms(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var pd=0;pd<Hr.length;pd++){var md=Hr[pd];Ur(md.toLowerCase(),`on`+(md[0].toUpperCase()+md.slice(1)))}Ur(Pr,`onAnimationEnd`),Ur(Fr,`onAnimationIteration`),Ur(Ir,`onAnimationStart`),Ur(`dblclick`,`onDoubleClick`),Ur(`focusin`,`onFocus`),Ur(`focusout`,`onBlur`),Ur(Lr,`onTransitionRun`),Ur(Rr,`onTransitionStart`),Ur(zr,`onTransitionCancel`),Ur(Br,`onTransitionEnd`),Tt(`onMouseEnter`,[`mouseout`,`mouseover`]),Tt(`onMouseLeave`,[`mouseout`,`mouseover`]),Tt(`onPointerEnter`,[`pointerout`,`pointerover`]),Tt(`onPointerLeave`,[`pointerout`,`pointerover`]),wt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),wt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),wt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),wt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),wt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),wt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var hd=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),gd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(hd));function _d(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Wr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Wr(e)}i.currentTarget=null,a=c}}}}function vd(e,t){var n=t[dt];n===void 0&&(n=t[dt]=new Set);var r=e+`__bubble`;n.has(r)||(Sd(t,e,2,!1),n.add(r))}function yd(e,t,n){var r=0;t&&(r|=4),Sd(n,e,r,t)}var bd=`_reactListening`+Math.random().toString(36).slice(2);function xd(e){if(!e[bd]){e[bd]=!0,St.forEach(function(t){t!==`selectionchange`&&(gd.has(t)||yd(t,!1,e),yd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[bd]||(t[bd]=!0,yd(`selectionchange`,!1,t))}}function Sd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!dn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Cd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=_t(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue a}s=s.parentNode}}r=r.return}cn(function(){var r=a,i=rn(n),o=[];a:{var s=Vr.get(e);if(s!==void 0){var c=xn,u=e;switch(e){case`keypress`:if(_n(n)===0)break a;case`keydown`:case`keyup`:c=Rn;break;case`focusin`:u=`focus`,c=kn;break;case`focusout`:u=`blur`,c=kn;break;case`beforeblur`:case`afterblur`:c=kn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Dn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=On;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=Bn;break;case Pr:case Fr:case Ir:c=An;break;case Br:c=Vn;break;case`scroll`:case`scrollend`:c=Sn;break;case`wheel`:c=B;break;case`copy`:case`cut`:case`paste`:c=jn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=zn;break;case`toggle`:case`beforetoggle`:c=V}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=ln(m,p),g!=null&&d.push(wd(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){a:{if(s=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,s&&n!==nn&&(u=n.relatedTarget||n.fromElement)&&(_t(u)||u[ut]))break a;if((c||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,c?(u=n.relatedTarget||n.toElement,c=r,u=u?_t(u):null,u!==null&&(f=l(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(c=null,u=r),c!==u)){if(d=Dn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=zn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?s:yt(c),h=u==null?s:yt(u),s=new d(g,m+`leave`,c,n,i),s.target=f,s.relatedTarget=h,g=null,_t(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,c&&u)b:{for(d=Ed,p=c,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;c!==null&&Dd(o,s,c,d,!1),u!==null&&f!==null&&Dd(o,f,u,d,!0)}}a:{if(s=r?yt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var v=or;else if(er(s)){if(sr)v=gr;else{v=mr;var y=pr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&Zt(r.elementType)&&(v=or):v=hr;if(v&&=v(e,r)){tr(o,v,n,i);break a}y&&y(e,s,r),e===`focusout`&&r&&s.type===`number`&&r.memoizedProps.value!=null&&Ut(s,`number`,s.value)}switch(y=r?yt(r):window,e){case`focusin`:(er(y)||y.contentEditable===`true`)&&(wr=y,Tr=r,Er=null);break;case`focusout`:Er=Tr=wr=null;break;case`mousedown`:Dr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Dr=!1,Or(o,n,i);break;case`selectionchange`:if(Cr)break;case`keydown`:case`keyup`:Or(o,n,i)}var b;if(Un)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else Xn?Jn(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(Gn&&n.locale!==`ko`&&(Xn||x!==`onCompositionStart`?x===`onCompositionEnd`&&Xn&&(b=gn()):(pn=i,mn=`value`in pn?pn.value:pn.textContent,Xn=!0)),y=Td(r,x),0<y.length&&(x=new Mn(x,e,null,n,i),o.push({event:x,listeners:y}),b?x.data=b:(b=Yn(n),b!==null&&(x.data=b)))),(b=H?Zn(e,n):Qn(e,n))&&(x=Td(r,`onBeforeInput`),0<x.length&&(y=new Mn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:y,listeners:x}),y.data=b)),fd(o,e,r,n,i)}_d(o,t)})}function wd(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Td(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=ln(e,n),i!=null&&r.unshift(wd(e,i,a)),i=ln(e,t),i!=null&&r.push(wd(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Ed(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Dd(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=ln(n,a),l!=null&&o.unshift(wd(n,l,c))):i||(l=ln(n,a),l!=null&&o.push(wd(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Od=/\r\n?/g,kd=/\u0000|\uFFFD/g;function Ad(e){return(typeof e==`string`?e:``+e).replace(Od,`
`).replace(kd,``)}function jd(e,t){return t=Ad(t),Ad(e)===t}function Md(e,t,n,r,i,a){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||qt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&qt(e,``+r);break;case`className`:jt(e,`class`,r);break;case`tabIndex`:jt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:jt(e,n,r);break;case`style`:Xt(e,r,a);break;case`data`:if(t!==`object`){jt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=en(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&Md(e,t,`name`,i.name,i,null),Md(e,t,`formEncType`,i.formEncType,i,null),Md(e,t,`formMethod`,i.formMethod,i,null),Md(e,t,`formTarget`,i.formTarget,i,null)):(Md(e,t,`encType`,i.encType,i,null),Md(e,t,`method`,i.method,i,null),Md(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=en(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=tn);break;case`onScroll`:r!=null&&vd(`scroll`,e);break;case`onScrollEnd`:r!=null&&vd(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=en(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:vd(`beforetoggle`,e),vd(`toggle`,e),At(e,`popover`,r);break;case`xlinkActuate`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Mt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Mt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Mt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:At(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=Qt.get(n)||n,At(e,n,r))}}function Nd(e,t,n,r,i,a){switch(n){case`style`:Xt(e,r,a);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?qt(e,r):(typeof r==`number`||typeof r==`bigint`)&&qt(e,``+r);break;case`onScroll`:r!=null&&vd(`scroll`,e);break;case`onScrollEnd`:r!=null&&vd(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=tn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Ct.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),t=n.slice(2,i?n.length-7:void 0),a=e[lt]||null,a=a==null?null:a[n],typeof a==`function`&&e.removeEventListener(t,a,i),typeof r==`function`)){typeof a!=`function`&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,i);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):At(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:vd(`error`,e),vd(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:Md(e,t,a,o,n,null)}}i&&Md(e,t,`srcSet`,n.srcSet,n,null),r&&Md(e,t,`src`,n.src,n,null);return;case`input`:vd(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:Md(e,t,r,d,n,null)}}Ht(e,a,c,l,u,o,i,!1);return;case`select`:for(i in vd(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:Md(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&Wt(e,!!r,n,!0):Wt(e,!!r,t,!1);return;case`textarea`:for(o in vd(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:Md(e,t,o,c,n,null)}Kt(e,r,i,a);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:Md(e,t,l,r,n,null)}return;case`dialog`:vd(`beforetoggle`,e),vd(`toggle`,e),vd(`cancel`,e),vd(`close`,e);break;case`iframe`:case`object`:vd(`load`,e);break;case`video`:case`audio`:for(r=0;r<hd.length;r++)vd(hd[r],e);break;case`image`:vd(`error`,e),vd(`load`,e);break;case`details`:vd(`toggle`,e);break;case`embed`:case`source`:case`link`:vd(`error`,e),vd(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:Md(e,t,u,r,n,null)}return;default:if(Zt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&Md(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||Md(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:a=m;break;case`name`:i=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:o=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&Md(e,t,p,m,r,f)}}Vt(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||Md(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:p=a;break;case`defaultValue`:c=a;break;case`multiple`:o=a;default:a!==l&&Md(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?Wt(e,!!n,n?[]:``,!1):Wt(e,!!n,t,!0)):Wt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:Md(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:p=i;break;case`defaultValue`:m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&Md(e,t,o,i,r,a)}Gt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:Md(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:Md(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&Md(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:Md(e,t,u,p,r,m)}return;default:if(Zt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&Md(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||Md(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e!==Wd&&(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[ht]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body)}n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),gt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[ht])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);gt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=M.d;M.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=_u();return e||t}function yf(e){var t=vt(e);t!==null&&t.tag===5&&t.type===`form`?gs(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Bt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),xt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Bt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Bt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Bt(n.imageSizes)+`"]`)):i+=`[href="`+Bt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),xt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Bt(r)+`"][href="`+Bt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),xt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=bt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);xt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=bt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),xt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=bt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),xt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var i=(i=fe.current)?gf(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=bt(i).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var a=bt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(jf(e)))&&!a._p&&(o.instance=a,o.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),a||Nf(i,e,n,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=bt(i).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Af(e){return`href="`+Bt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),xt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Bt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Bt(n.href)+`"]`);if(r)return t.instance=r,xt(r),r;var i=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),xt(r),Pd(r,`style`,i),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Af(n.href);var a=e.querySelector(jf(i));if(a)return t.state.loading|=4,t.instance=a,xt(a),a;r=Mf(n),(i=mf.get(i))&&Rf(r,i),a=(e.ownerDocument||e).createElement(`link`),xt(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),t.state.loading|=4,Lf(a,n.precedence,e),t.instance=a;case`script`:return a=Pf(n.src),(i=e.querySelector(Ff(a)))?(t.instance=i,xt(i),i):(r=n,(i=mf.get(a))&&(r=h({},n),zf(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),xt(i),Pd(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[ht]||a[ct]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,xt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),xt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:ae,_currentValue2:ae,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ze(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ze(0),this.hiddenUpdates=Ze(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ni(3,null,null,t),e.current=a,a.stateNode=e,t=Xi(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Oa(a),e}function tp(e){return e?(e=ei,e):ei}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Aa(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=ja(e,r,t),n!==null&&(fu(n,e,t),Ma(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=Zr(e,67108864);t!==null&&fu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=uu();t=rt(t);var n=Zr(e,t);n!==null&&fu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=2,up(e,t,n,r)}finally{M.p=a,j.T=i}}function lp(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=8,up(e,t,n,r)}finally{M.p=a,j.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)Cd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=vt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Ke(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ze(o);s.entanglements[1]|=c,o&=~c}td(a),!(jl&6)&&(Ql=De()+500,nd(0,!1))}}break;case 31:case 13:s=Zr(a,2),s!==null&&fu(s,a,2),_u(),ip(a,2)}if(a=dp(r),a===null&&Cd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Cd(e,t,r,null,n)}}function dp(e){return e=rn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=_t(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Oe()){case ke:return 2;case Ae:return 8;case je:case Me:return 32;case Ne:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=vt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=_t(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,ot(e.priority,function(){op(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,ot(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);nn=r,n.target.dispatchEvent(r),nn=null}else return t=vt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=vt(n);a!==null&&(e.splice(t,3),t-=3,ms(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[lt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[lt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var n=t.current;np(n,uu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),_u(),t[ut]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=at();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=r.version;if(Lp!==`19.2.8`)throw Error(s(527,Lp,`19.2.8`));M.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:j,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ie=zp.inject(Rp),Le=zp}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Ls,a=Rs,o=zs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,i,a,o,Pp),e[ut]=t.current,xd(e),new Fp(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),u=e(((e,t)=>{t.exports=l()})),d=n(),f=c(),p=u(),m=25.3,h=1.96,g=4.1,_=1.63,v=43.6,y=15.5,b=[[1,14,15,22,0],[2,29,31,42,0],[3,44,47,60,0],[4,61,65,80,0],[5,84,89,105,0],[6,112,118,134,0],[7,150,156,170,0],[8,196,201,211,0],[9,236,239,244,0],[17,92,24,8,1],[18,150,40,6,1],[19,205,62,6,1],[20,240,88,14,1],[21,255,128,40,1],[22,255,176,96,1],[33,4,38,52,2],[34,6,70,90,2],[35,14,106,128,2],[36,30,140,160,2],[37,84,178,190,2],[38,214,240,240,2],[49,70,22,14,3],[50,176,48,10,3],[51,248,110,16,3],[52,255,178,54,3],[53,255,236,170,3]],x=`/wD/AP8A/wD/AP8A/wDJAAECBAABAhwAAQIEAAECHAABAwEAAgMBAAEDHAABAwEAAgMBAAEDHAABAwEAAgMBAAEDHAABAwEAAgMBAAEDHAABAwEAAgMBAAED.HAABAwEAAgMBAAEDHAABAwEAAgMBAAEDHAABAwEAAgMBAAEDHAABAwEAAgMBAAEDHAABAgEAAgMBAAECYAABAgEDAgABAwECHAABAgEDAgABAwECHAABAgED.AgABAwECHAACAwIAAgMcAAIDAgACAxwAAgMCAAIDHAACAwIAAgMcAAIDAgACAxwAAgMCAAIDHAACAwIAAgMcAAIDAgACAxwAAgMCAAIDHAACAwIAAgMcAAID.AgACAxwAAQMBAgIAAQIBAxwAAQMBAgIAAQIBAxwAAQMBAgIAAQIBAxwAAgICAAIC/wANAAIDIAACAyAAAgMgAAIDIAACAx8AAQMCBAEDHgABAwIEAQMdAAEC.BAQBAhsAAQMBAgQEAQIBAxoAAQMBAgQEAQIBAxkAAQMBBgEDBAQBAwEGAQMYAAEDAQYBAwQEAQMBBgEDGAABAwEGAQMEBAEDAQYBAxgAAQMCAgQEAgIBAxgA.AwIEBAMCFwABAQMCAQYCAgEGAwIBARYABAIBBgIDAQYEAhYABAIEBgQCFgAEAgEFAgYBBQQCFgACAwICAQQCBgEEAgICAxYAAgMCAgEDAgYBAwICAgMXAAED.AgIBAwIFAQMCAgEDGAABAwICAQMCBQEDAgIBAxgAAQMDAgIFAwIBAxkAAgMBAgIFAQICAxoAAQMBBQECAgQBAgEFAQMaAAEDAQYBAwIEAQMBBgEDGgABAwEG.AQQCAwEEAQYBAxoAAQMBBgEEAgIBBAEGAQMaAAEDAQYBBAICAQQBBgEDGgABAgEGAQMCAgEDAQYBAhoACAIaAAECAQMEAgEDAQIaAAECAQMEAgEDAQIaAAEC.AQMEAgEDAQIaAAEBBgIBARoAAQIBAwQCAQMBAhoAAQICMQICAjEBAhsAAjMCAAIzhAACAiAAAgMgAAIDIAACAx8AAQICBgECHgABAgIFAQIeAAEDAgYBAx4A.AQMCBAEDHgAEAx0AAQEBAgIEAQIBARwAAQIEBAECHAABAgQEAQIbAAEBAQIEBAECAQEaAAEDAQIEBAECAQMZAAEBAQYBAwQEAQMBBgEBGAABAwEGAQMEBAED.AQYBAxgAAQMBBgEDBAQBAwEGAQMYAAEDAgIEBAICAQMYAAMCBAQDAhcAAQEDAgEGAgIBBgMCAQEWAAQCAQYCAwEGBAIWAAQCBAYEAhYABAIBBQIGAQUEAhYA.AgMCAgEEAgYBBAICAgMWAAIDAgIBAwIGAQMCAgIDFgACAwICAQMCBQEDAgICAxYAAgMCAgEDAgUBAwICAgMWAAIDAwICBQMCAgMNAAESCAACAwECAQMBAgIF.AQIBAwECAgMIAAESAwACEggAAgMBAgEFAQICBAECAQUBAgIDCAACEgEAARIBEwESCAACAwECAQYBAwIEAQMBBgECAgMIAAESARMEEgoAAQMBBgEEAgMBBAEG.AQMKAAYSCgABAwEGAQQCAgEEAQYBAwoABhIKAAEDAQYBBAICAQQBBgEDCgADEgERARIBAgoAAQIBBgEDAgIBAwEGAQIKAAECARIBEQ0ACAIaAAECAQMEAgED.AQIaAAECAQMEAgEDAQIaAAECAQMEAgEDAQIaAAEBBgIBARoAAQIBAwQCAQMBAhoAAjIBMwIyATMCMhsAATQBNQIAATUBNIQAAgEgAAIBIAACASAAAgEfAAEB.AgcBAR4AAQECBQEBHgABAQIGAQEeAAEBAgQBAR4ABAMdAAEBAQICBAECAQEcAAECBAQBAhwAAQIEBAECGwABAQECBAQBAgEBGgABAwECBAQBAgEDGQABAQEG.AQMEBAEDAQYBARgAAQMBBgEDBAQBAwEGAQMXAAEDAQQBBgEDBAQBAwEGAQQBAxYAAQMBBAICBAQCAgEEAQMWAAQCBAQEAhYAAQEDAgEGAgIBBgMCAQEVAAUC.AQYCAwEGBQITAAEDBQIEBgUCAQMRAAEDBgIBBQIGAQUGAgEDDwABAwQCAQMCAgEEAgYBBAICAQMEAgEDDQABAQEDAwICAwICAQMCBgEDAgICAwMCAQMBAQsA.AQEBBgECAgMBBQEEAQMCAgEDAgUBAwICAQMBBAEFAgMBAgEGAQEJAAEBAQYBBQEEAwUBBAEDAgIBAwIFAQMCAgEDAQQDBQEEAQUBBgEBBwABEQIGAQUBBgMF.AQQBAwMCAgUDAgEDAQQDBQEGAQUCBgERBQABEQEUAgUBBgMFAgQBAwECAQMBAgIFAQIBAwECAQMCBAMFAQYCBQEUAREDAAERARQBEwMGAQUBAwICAgMBAgEF.AQICBAECAQUBAgIDAgIBAwEFAwYBEwEUAREBAAERARQBEwEUAgYBBAUCAQMBAgEGAQMCBAEDAQYBAgEDBQIBBAIGARQBEwEUAhEDEwEFAgMFAgEDAQIBBgEE.AgMBBAEGAQIBAwUCAgMBBQMTAhECEwMDBwIBAwEGAQQCAgEEAQYBAwcCAwMCEwIRARMBEgMCAQEHAgEGAQQCAgEEAQYHAgEBAwIBEgETAxEEAQEAAQEBBAMC.AQMBAgEGAQMCAgEDAQYBAgEDAwIBBAEBAQAEAQIRCAABAwEEAgIBAAgCAQACAgEEAQMRAAIDAgABAgEDBAIBAwECAgACAxIAAQIDAAECAQMEAgEDAQIDAAEC.EgABEgMAAQIBAwQCAQMBAgMAARIRAAEDBAABAQYCAQEEAAEDFQABAgEDBAIBAwECGgABMgIzAjICMwEyGwACNQIAAjX/AC8AAgYgAAIHIAACBR8AAQECAwEB.HQABAQECAiIBAgEBHAABAQQEAQEcAAECBAQBAhsAAQEBAgQEAQIBARoAAQEBAgQEAQIBARkAAQEBBgEDBAQBAwEGAQEYAAEBAQYBAwQEAQMBBgEBFwABAQEF.AQYBAwQEAQMBBgEFAQEWAAEBAQQCAgQEAgIBBAEBFgABAQMCBAQDAgEBFgABAQMCAQYCAgEGAwIBARUAAQEEAgEGAgMBBgQCAQETAAEBAQMEAgQGBAIBAwEB.EQABAQIDBAIBBQIGAQUEAgIDAQEPAAEBBQMCAgEEAgYBBAICBQMBAQ4AAQQDAwEEAQMCAgEDAgYBAwICAQMBBAMDAQQOAAEDAgQBBgEFAQMCAgEDAgUBAwIC.AQMBBQEGAgQBAw4AAQUDBgEFAQMCAgEDAgUBAwICAQMBBQMGAQUOAAEHAwYBBQEDAwICBQMCAQMBBQMGAQcOAAMGAgUBAwECAQMBAgIFAQIBAwECAQMCBQMG.DgABBgEEAgMBBAEDAQIBBQECAgQBAgEFAQIBAwEEAgMBBAEGDgAGAwECAQYBAwIEAQMBBgECBgMOAAIDAwIBBAECAQYBBAIDAQQBBgECAQQDAgIDDgAFAgID.AQYBBAICAQQBBgIDBQIOAAUCAQMBAgEGAQQCAgEEAQYBAgEDBQIOAAEBAQUBAwICAQMBAgEGAQMCAgEDAQYBAgEDAgIBAwEFAQEPAAEBAQUBAwECAQQIAgEE.AQIBAwEFAQERAAEBAQMBAAEDAQIBAwQCAQMBAgEDAQABAwEBEgABAQIAAQMBAgEDBAIBAwECAQMCAAEBEgABEQIAAgIBAwQCAQMCAgIAARERAAEBAwAKAgMA.AQEUAAICAQMEAgEDAgIYAAEBAQIBMQQyATEBAgEBGgABMwE0AgABNAEz/wCVAAIEHwABAwIiAQMeAAEhAiMBIR0AAQEBIgIkASIBARwAAQIEBAECHAABAwQE.AQMbAAEHAQMEBAEDAQcaAAEHAQMEBAEDAQcaAAEHAQMEBAEDAQcZAAEFAgIEBAICAQUYAAMCBAQDAhgAAQMCAgEGAgIBBgICAQMYAAEDAgIBBgIDAQYCAgED.GAACAwECBAYBAgIDGAACAwECAQUCBgEFAQICAxgAAQQBAwECAQQCBgEEAQIBAwEEGAABBAEDAQIBAwIGAQMBAgEDAQQYAAEEAQMBAgEDAgUBAwECAQMBBBgA.AQQBAwECAQMCBQEDAQIBAwEEGAABBAEDAgICBQICAQMBBBgAAQQBAwEEAQICBQECAQQBAwEEGAABBAEDAQUBAgIEAQIBBQEDAQQYAAEEAQMBBgEDAgQBAwEG.AQMBBBkAAQMBBgEEAgMBBAEGAQMaAAEEAQYBBAICAQQBBgEEGgABAwEGAQQCAgEEAQYBAxoAAQIBBgEDAgIBAwEGAQIZAAEDCAIBAxgAAQMBAgEDBAIBAwEC.AQMYAAEDAQIBAwQCAQMBAgEDGAACAgEDBAIBAwICGAABAgEBBgIBAQECGAACAgEDBAIBAwICGAABAQECAQMEAgEDAQIBARoAAjICAAIy/wDYAAEhAiQBIR4A.ASICJQEiHQABAgEiAiQBIgECHAABAwEiAiQBIgEDHAABAwEiAiMBIgEDHAABAwQiAQMcAAEDBCIBAxwAAQMBIgIEASIBAxwAAQMBBAIiAQQBAxwAAQMBBgIC.AQYBAxwAAQMBBgIDAQYBAxwAAQMEBgEDHAABAgEFAgYBBQECHAABAgEFAgYBBQECHAABAgEEAgcBBAECHQABBAIGAQQeAAEEAgYBBB4AAQMCBgEDHgABAwIG.AQMdAAEGAQMCBQEDAQYcAAEHAQQCBQEEAQccAAEHAQUCBAEFAQccAAEHAQUCAwEFAQccAAEHAQUCAwEFAQccAAEHAQQCAgEEAQcaAAEFAQACAwICAgMBAAEF.FwABEgEEAQABBAEDAgIBAwEEAQABBAESFgABEgEDAQABBAEDAgEBAwEEAQABAwESFgABAwECAQABBAEDAgEBAwEEAQABAgEDFgABAwECAQABAwECAgEBAgED.AQABAgEDFgACAgEAAQQBAgIBAQIBBAEAAgIWAAECAQEBAAEEAQICAAECAQQBAAEBAQIWAAEBAgABAQECAgABAgEBAgABAf8A/wAaAAEhAiUBIR0AAQMBIgIl.ASIBAxwAAQQBIgIkASIBBBwAAQQBIQIjASEBBBwAAQQBIQIiASEBBBwAAQMEIgEDHAABAwEFAiEBBQEDHQABBwIDAQceAAEHAgQBBx4ABAceAAEGAgcBBh8A.Agf/ALQAARIKAAESFQACEgoAAhIUAAESAQQKAAEEARIUAAESAQMKAAEDARIUAAERAQIKAAECAREUAAICCgACAhQAAQIBAQoAAQEBAv8A/wDEAAIi/wD/AKIA.ARIMAAESFAABEgwAARIUAAESDAABEhQAAREMAAERFAABAgwAAQIUAAECDAABAv8A/wD/AP8A/wBpAAESDAABEhQAARQMAAEUEwABEgETDAABEwESEgABEgER.DAABEQESEgABEgECDAABAgESEgABEgEBDAABAQESEgABEg4AARL/AP8A/wD/AP8AiQABFA4AARQRAAESARMOAAETARIQAAESARMOAAETARIQAAISDgACEhAA.ARIBEQ4AAREBEhAAAQEQAAEB/wD/AP8A/wD/AIcAAREQAAEREAABERAAAREQAAEREAABERAAAREQAAEREAABARAAAQEIAA==`.split(`.`).join(``);function S(){let e=atob(x),t=new Uint8Array(20332),n=0;for(let r=0;r<e.length;r+=2){let i=e.charCodeAt(r),a=e.charCodeAt(r+1);t.fill(a,n,n+i),n+=i}let r=[];for(let e=0;e<13;e++)r.push(t.subarray(e*34*46,(e+1)*34*46));return r}var C=[0,17,18],w=[8,15.4,31.4],T=[0,18.5,8],E=`/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AFAAEAQIABAEKAAQBAgAEAQoABAECAAQBCgAEAQIABAEKAAQBAgAEAQoABAECAAQBCgAEAQIABAH/AF8A.AQQDAwIAAQQDAwoABAMCAAQDCgACAwICAgACAwICCgACAwEBAQICAAIDAQEBAgoAAQMBAgEBAQICAAEDAQIBAQECCgABAwECAQEBAgIAAQMBAgEBAQIKAAID.AgICAAEDAwL/AHQAAgQEAAIECwABBAEFAQQBAwIAAQQBBQEEAQMKAAIEAgMCAAIEAgMKAAIEAgMCAAIEAgMKAAQDAgAEAwoAAwMBAgIABAOuAAIC6gACBAID.AgACBAIDCgACBAIDAgACBAIDCgADAwECAgAEAwoAAgMCAgIAAgMCAiEABAEQAAQBEAAEARAABAEQAAQBDwABAgQBAQINAAEDAQIEAQICDAABAwcCDAABAwcC.DQABAwUCwQABBQEEBAABBQEECwACBQIEAgACBQIECgADBAEDAgAEBAsAAQQBAwQAAgMhAAECBAEBAg0AAQMBAgQBAgIMAAEDAQIEAQICDAABAwICAgEDAgwA.AQMCAgIBAwILAAIDAgICAQQCCgACAwICAgEEAgoAAQQBAwgCCgABBAIDBgIBAwsAAQQHAw4ABAOvAAEEBAABBAwAAQUDBAIABAQKAAIEAgMCAAIEAgMLAAEE.AQIBAwIAAQQCAwsAAQQBAwECAQMCAAEEAwIKAAIDAQIBAwIBAQQDAgoAAgMBAgEEAgEBBAMCCgABBAEDAQIBBAIBAQUDAgoAAgQBAwEEAgEBBQICAQMKAAIE.AQMBBAIBAQQBAgIDCgAEBAIBAQQDAwoABAQCAQQDCgADBAEDAgQBAgMDCgAEBAYDCwAHBAEDDQABAwQEAQPBAAEFAgQCAAEFAgQLAAIFAgQCAAIFAgQKAAQE.AgABBAEFAgMKAAQEAgACBQIDCgAEBAIAAgUBBAEDCgABBAIFAQQCAAIFAgQKAAQFAgACBQIECgAEBQIAAgUCBAoAAQQHBQEEAQMKAAEEBwUBBAEDCgAIBQIE.CgAEBQYECgABBQEHAQUFBAEHAQQLAAEHBgQBBw4ABATCAAIFAQQCAAIFAQQLAAMFAQQCAAIFAgQKAAMFAQQCAAMFAQQKAAMFAQQCAAMFAQQKAAMFAQQCAAMF.AQQKAAQFAgADBQEECgAEBQIAAwUBBAsAAwUCAAMFDAADBQIAAwUMAAcFAQQMAAcFAQQMAAQFBAQMAAgHDAAIBw4ABAfWAAIFBAACBQwAAgUEAAIFDAACBQQA.AgUMAAIFBAACBV0AAgUBBAMFDQAGBQIEDAAGBQIEDAACBAEHAQQBAwEHAgMMAAIEAQcCBAEHAQQBAw4AAQcCBAEH6QACBQYAAQYBBAoAAgUGAAEGAQQJAAEE.AQMIAAICCAABAwECCAACAgcAAQMCAggAAQMCAgYAAQMCAggAAQMCAgYAAQMBAgoAAgIGAAEDAQIDAAEEAgkBBAMAAgIJAAMEAgkCBAEDDAACBAEFAgkCBAED.DAADBAEJAQgDAwwAAwQCCQEEAgMNAAIEAgkBBAED5wADBQYAAgUBBAgAAwUGAAEGAQUBBAgAAQQCBQYAAgUBAwgAAwQGAAIEAQMHAAEEAQUBBAgAAwQGAAEE.AgMIAAIEAQMFAAIEAQIBAwgAAQQDAwQAAQQBAwICCAABAwICAQMFAAEDAQIBAAIEAQcCCQEHAQQBAwEAAgIHAAECAQACBAEHAgkBBwIDAQABAgoAAgQBBwEJ.AQgBBgIDDAACBAEHAgkBBwIDDQABBAEHAgkBBwED5wACBgEFBgACBgEFCAABBgEHAQUGAAEGAQcBBQgAAQUBBwEFBgABBgEHAQUIAAIFCAACBQgAAgUIAAIF.BwADBQgAAwUGAAIFBAACBAQAAgUFAAMFAQQIAAIFAgQEAAIEAQIBAwIEAQcCBAEHAwQBAgIDBQABAwICAQMBBAEHAgQBBwEEAQMDAgYAAQMBAgEAAQMBBAEH.AgQBBgEDAQIBAAICBwABAwEAAQMBBAEHAgMBBwIDAQABAgoAAgQBBwIEAQcCA/sAAQcIAAEHXgACAgwAAgUKAAIFBgACBQIEAgcCBAIHAQQCBQEEBQAFBAIH.AgQCBwIEAwMFAAEEAQMBAgEDAgcBAwECAQcBBgMCAQMGAAQDAgcCAQIGAQMDAgYAAwMBBAIHAgMCBwQDCwABBwIDAQf/AFIAAgQgAAIFAgABBwQEAQcCAAIF.BgABFQMFAQcBBQICAQQBBwMFARQFAAIVAwUBCAQDAQcDBQIUBAACFAMFAQgBAwECAQEBAgEHAwQCFAUAARQDBAEHBAIBBwMEARQKAAEHBAQBB/8APQACAhIA.AgIlAAQECwABFQIFAQgBBwQCAgcCBQEVBgABFQIFAggCAwICAQcBCAIFARUGAAEVAgUCCAIDAgIBBwEIAgUBFQYAARUCBQIHAQMDAgIHAgUBFAoAAQcBBAIC.AQQBB/8APQACAxIAAgMlAAEHAwYQAAECAwEMAAEFAwACAgIBAwABBQgAAQUDAAQCAwABBQwABAIQAAEEAgIBBP8AKgABBAEDEQABBAMDEAABBAMDDwADBgIF.AQYOAAMGAwUNAAgBCwABBQMBAQIEAQEFCgABBQEAAQECAgMBAQABBQwAAwIDAQ8AAwIBAf8AKgACBBEAAwQBAxAAAQcBBAEDAQYPAAEHAQYCEwIGDQABBwIG.AhMCBQEGCwABBwMGAhMDBQEHCgABBwMGAhMDBQEHCgABBwMGAhMDBQEHCgABBQMGAhIDBgEFDAACBwISAgYQAAIS/wArAAIjEAAGIw0ACCMLAAEFCCMBBQoA.AwcBBgIUAQUCBgEHCgABBAIHAQYCFAIFAQYBBAoABAcCEwMGAQcKAAEFAwcCEgMGAQUMAAIHAhICBg8AAQcCEgEG/wApAAQjDwAGIw0ACCMMAAgjCwABBwII.AQcCFAQHCgABBwIIAQcCFAQHCgABBwIIAQcCFAQHCgABBQMHARMBEgMHAQULAAMHAhMDBw4AAQcCEwEH/wAqAAElASIQAAElASYBJQMiDQABIgElASYBJQQi.DAABIgElASYBJQQiCwADCAEJAhQBCAMHCgABBQEIAgkCFAEIAgcBBQoAAQUDCAIUAwcBBQsAAwgCEwMHDQACBwITAgcPAAEHAhMBB/8APQABCAITAQgPAAII.AhQBCAEHDQACCAEJAhQBCAIHDAABCAIJARUBFAIIAQcMAAMJARUBFAIIAQcMAAEIAgkBFQEUAggBBwwAAwgCFAEIAgcNAAIIAhMCBxAAAhP/AFIAAQgCFAEI.DwACCQEVARQCCA4AAgkCFQIIDgACCQIVAggOAAIJAhUCCA4AAgkBFQEUAggPAAEIAhQBCP8AegABFQEUEQABCQIVAQgQAAEJAhUBCBAAAQkCFQEI/wBOAAQB.AgAEAQoABAECAAQBCgAEAQIABAEKAAQBAgAEAQoABAECAAQBCgAEAQIABAH/AHMABAMCAAQDCgAEAwIABAMKAAIDAgICAAIDAgIKAAEDAQIBAQECAgABAwEC.AQEBAgoAAQMBAgEBAQICAAEDAQIBAQECCgACAwICAgACAwIC/wB0AAIEBAACBAwAAgQEAAIECwACBAIDAgACBAIDCgACBAIDAgACBAIDCgABAwEEAgMCAAED.AQQCAwoABAMCAAQD/wCcAAEFAQQEAAEFAQQLAAIEAgMCAAIEAgMKAAIEAgMCAAIEAgMKAAEEAwMCAAEEAwP/AJwAAgQEAAIECwABBAEFAgQCAAEEAQUCBAoA.AgUCBAIAAgUCBP8AnAACAwQAAgMLAAIEAgMCAAIEAgMKAAQEAgAEBAsAAQUBBAQAAQUBBP8AnAACBAIDAgACBAIDCgACBAIDAgACBAIDCgAEBAIABAQLAAIE.BAACBP8AiQABBAEDBAABBAEDCwACBAIDAgACBAIDCgACBAIDAgACBAIDCwACBAQAAgT/AJwAAwQBAwIAAwQBAwoAAgQCAwIAAgQCAwoAAgQCAwIAAgQCAwsA.AQQBAwQAAQQBA/8AnAAEBAIABAQKAAQEAgAEBAoAAgQCAwIAAgQCAwoAAgQCAwIAAQQDAwsAAgMEAAID/wCJAAEFAQQEAAEFAQQLAAIFAgQCAAIFAgQKAAIF.AQQBAwIAAQQBBQIECgACBAICAgAEAwoAAQQBAwICAgAEAwwAAQIBAAICAQABAv8AigABBQEEBAABBQEECwACBQIEAgABBAEFAgQKAAIEAQMCAgIDAwQKAAIE.BgICAwsAAQMHAgwAAQMHAg0AAQMFAv8AdgABBQcECwACBQIEAgMEBAoAAgQBAwUCAgMKAAIEAQMFAgIDCgACBAEDBQICAwsAAQQHAw4ABAP/AGQABgQMAAMF.BwQKAAQFBgQKAAIEAQUDBAEDAwQKAAQEBgMLAAcEAQMNAAEDBAQBA/8AZAAEBA4AAgUGBAsABgUEBAoABAUGBAoAAQUBBwEFBQQBBwEECwABBwYEAQcOAAQE./wB4AAYEDQACBQYEDAAEBQQEDAAIBwwACAcOAAQH/wB4AAYEDQACBQYEDAAFBQMEDAACBAEHAQQBAwEHAgMMAAIEAQcCBAEHAgQOAAEHAgQBB/8AeQABBAIJ.AQQOAAMEAgkDBAwAAgQBBQIJAgQBAwwAAwQBCQEIAwMMAAMEAgkBBAIDDQACBAIJAQQBA/8AigACBAEHAgkBBwIEDAACBAEHAgkBBwEEAQMMAAIEAQcBCQEI.AQYCAwwAAgQBBwIJAQcCAw0AAQQBBwIJAQcBA/8AZQACBCMAAgQBBwIEAQcCBAwAAgQBBwIEAQcBBAEDCgABAwEAAgQBBwIEAQYCAwEAAQIIAAEDAQABAwEE.AQcCAwEHAgMBAAECCgACBAEHAgQBBwID/wBkAAICIwABBAIHAgQCBwEECQACAwIEAgcCBAIHAwMBAgYABAMCBwEDAQIBBwEGBAIGAAQDAgcCAQIGBAIGAAMD.AQQCBwIDAgcEAwsAAQcCAwEH/wBSAAIEJAABBwQEAQcKAAEUAgQBBQEHAQUCAgEEAQcDBAETBQABFAETAQQCBQEIBAMBBwEFAQQBAwITBAACFAIEAQUBCAED.AQIBAQECAQcCBAEDAhMFAAEUAwQBBwQCAQcDBAETCgABBwQEAQf/AD0AAgISAAICJQAEBAoAAhQBBAEFAgcEAgIHAQUBBAEUARMEAAEUARUCBQIIAgMCAgEH.AQgCBQEUARMEAAEUARUCBQIIAgMCAgEHAQgCBQIUBQABFAIFAgcBAwMCAgcBBQEEARQKAAEHAQQCAgEEAQf/AD0AAgMSAAIDHwABBAUAAQcDBgUAAQMDAAME.BAABAgMBBAABBAIDAgABBAMFAwACAgIBAwACBQEEAQMDAAMFAwAEAgMAAgUBBAoABAIQAAEEAgIBBP8AKgABBAEDEQABBAMDEAABBAMDDwADBgIFAQYIAAIE.BAADBgMFBAABBAEDAgADBAIACAECAAEFAQQBAwIAAQQCBQEAAQUDAQECBAEBBQEAAQUCBAYAAQUBAAEBAgIDAQEAAQUMAAMCAwEPAAMCAQH/ACoAAgQRAAME.AQMQAAEHAQQBAwEGDwABBwEGAhMCBggAAgQDAAEHAgYCEwIFAQYDAAIEAgABBQEEAQMBAAEHAwYCEwMFAQcBAAEEAQUBBAIAAgQCAAEHAwYCEwMFAQcCAAIE.BgABBwMGAhMDBQEHCgABBQMGAhIDBgEFDAACBwISAgYQAAIS/wArAAIjEAAGIw0ACCMHAAIEAgABBQgjAQUCAAIEAgABBQEEAgADBwEGAhQBBQIGAQcCAAEF.AQQCAAIEAgABBAIHAQYCFAIFAQYBBAIAAgQGAAQHAhMDBgEHCgABBQMHAhIDBgEFDAACBwISAgYPAAEHAhIBBv8AKQAEIw8ABiMNAAgjBwACBAMACCMDAAIE.AgABBAEDAgABBwIIAQcCFAQHAgABBAEDAgACBAIAAQcCCAEHAhQEBwIAAgQGAAEHAggBBwIUBAcKAAEFAwcBEwESAwcBBQsAAwcCEwMHDgABBwITAQf/ACoA.ASUBIhAAASUBJgElAyINAAEiASUBJgElBCIHAAIFAwABIgElASYBJQQiAwACBQIAAQUBBAIAAwgBCQIUAQgDBwIAAQUBBAIAAgQCAAEFAQgCCQIUAQgCBwEF.AgACBAYAAQUDCAIUAwcBBQsAAwgCEwMHDQACBwITAgcPAAEHAhMBB/8APQABCAITAQgPAAIIAhQBCAEHCAACBQMAAggBCQIUAQgCBwMAAgUBAAIGAgUCAAEI.AgkBFQEUAggBBwIAAgYCBQEAAgUDAAMJARUBFAIIAQcDAAIFBwABCAIJARUBFAIIAQcMAAMIAhQBCAIHDQACCAITAgcQAAIT/wBSAAEIAhQBCAkAAQYBBQQA.AgkBFQEUAggEAAEGAQUCAAEHAQYEAAIJAhUCCAQAAQcBBgIAAQYBBQQAAgkCFQIIBAABBgEFCAACCQIVAggOAAIJARUBFAIIDwABCAIUAQj/AHoAARUBFAoA.AQcBBgUAAQkCFQEIBQABBwEGCQABCQIVAQgQAAEJAhUBCP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A2AAEARAABAEQAAQBEAAEARAABAHpAAEG.CQUKAAIFCAQKAAIFCAQKAAIFCAQKAAIFCAQKAAIFCAQKAAIFCAQKAAIFCAQKAAIFAQQCBQUECgACBQEEAgUFBAoAAgUBBAIFBQQKAAIFAQQCBQUECgAJBQEE.5gABBwgFAQYKAAEHCAUBBgoAAQcIBQEGCgABBwgFAQYKAAEHCAUBBgoAAQcIBQEGCgABBwgFAQYKAAEHCAUBBgoAAQcIBQEGCgABBwgFAQYKAAQHAQgDBwIG.CgACBgEHAggCBwEGAgUKAAEGAgcEBgEHAQYBBf8AwwABBwgFAQYKAAEGAgcEAgIHAQb/AMMAAQYIBAEGCgAJBgEF/wDDAAEGBwQBAwEFCgACBggF/wDDAAEG.CAQBBgoAAgYIBQoAAQYCBwQGAQcBBgEF/wCvAAEGCAQBBgoACAcCBgoAAQYCBwQCAgcBBv8AwwAIBwIGCgABBgIHBAICBwEG/wDDAAEGCAQBBgoAAQYCBwQC.AgcBBv8AwwABBggEAQUKAAEGAgcEBgIHAQX/AMMAAQYIBAEFCgABBgIHBAICBwEF/wDDAAEGCAQBBQoAAQYCBwQCAgcBBf8AwwABBggEAQUKAAEGAgcEAgIH.AQX/AMMAAQYIBAEFCgACBggF/wDDAAEGCAQBBgoAAgYCBQMEAgUBBv8AwwADBwcGCgADBwEGAwUDBgoAAwcEBQEGAQcBBgwAAQYFBf8AswABBQUEDgABBwEG.AwUBBg4ABAYBBQEG/wCzAAEFBQQOAAQHAgYOAAYG/wCzAAYEDgACBgIIAgUOAAYG/wCzAAYEDgACBgIIAgUOAAYG/wCzAAEFBQQOAAEHAwgBBwEGDgABBwUG./wCzAAUVARQOAAYVDgAFFQEU/wDoAA==`.split(`.`).join(``);function D(){let e=atob(E),t=15360,n=new Uint8Array(t*3),r=0;for(let t=0;t<e.length;t+=2){let i=e.charCodeAt(t),a=e.charCodeAt(t+1);n.fill(a,r,r+i),r+=i}return{seated:n.subarray(0,t),hanging:n.subarray(t,t*2),seat:n.subarray(t*2)}}function O(e,t,n,r,i){let a=(i,a,o)=>i>=0&&a>=0&&o>=0&&i<t&&a<n&&o<r&&e[(o*n+a)*t+i]!==0,o=[],s=[],c=[],l=[],u=[],d=0;for(let f=0;f<r;f++)for(let r=0;r<n;r++)for(let p=0;p<t;p++){let m=e[(f*n+r)*t+p];if(!m||a(p-1,r,f)&&a(p+1,r,f)&&a(p,r-1,f)&&a(p,r+1,f)&&a(p,r,f-1)&&a(p,r,f+1))continue;let h=0,g=0,_=0;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++){if(!n&&!t&&!e||a(p+n,r+t,f+e))continue;let i=1/(n*n+t*t+e*e);h+=n*i,g+=t*i,_+=e*i}let v=Math.hypot(h,g,_)||1,y=h/v>.42?1:h/v<-.42?-1:0,b=-g/v>.42?1:-g/v<-.42?-1:0,x=_/v>.42?1:_/v<-.42?-1:0,S=p-(t-1)/2-i[0],C=i[1]-(r+.5),w=f+.5-i[2];o.push(S),s.push(C),c.push(w),l.push(m),u.push(y+1+3*(b+1)+9*(x+1)),d=Math.max(d,Math.hypot(S,C,w))}return{n:o.length,x:new Float32Array(o),y:new Float32Array(s),z:new Float32Array(c),c:new Uint8Array(l),d:new Uint8Array(u),reach:d+1}}var ee=(e,t)=>(((e^t)&4278124286)>>>1)+(e&t)>>>0;function te(){let e=0,t=new Uint16Array,n=new Float32Array,r=0,i=0,a=0,o=0,s=0,c=0,l=new Float32Array(125),u=new Float32Array(125),d=new Float32Array(125),f=new Int8Array(27);return{begin(l,u,d){let f=Math.min(1024,(Math.ceil(d)+3)*2+1);f>e?(e=f,t=new Uint16Array(e*e),n=new Float32Array(e*e)):t.fill(0),r=Math.round(l)-(e>>1),i=Math.round(u)-(e>>1),a=e,o=e,s=-1,c=-1},add(p,m,h,g,_,v,y=-1e9){let b=Math.hypot(v[0],v[1],v[2])||1;for(let e=0;e<27;e++){let t=e%3-1,n=(e/3|0)%3-1,r=(e/9|0)-1,i=Math.hypot(t,n,r),a=i?(t*v[0]+n*v[1]+r*v[2])/(i*b):0;f[e]=a>.62?2:a<-.45?0:1}let x=Math.max(Math.hypot(m[0],m[1]),Math.hypot(m[3],m[4]),Math.hypot(m[6],m[7])),S=Math.max(1,Math.min(5,Math.ceil(x*1.7))),C=0;for(let e=0;e<S;e++)for(let t=0;t<S;t++)for(let n=0;n<S;n++){let r=(e+.5)/S-.5,i=(t+.5)/S-.5,a=(n+.5)/S-.5;l[C]=r*m[0]+i*m[3]+a*m[6],u[C]=r*m[1]+i*m[4]+a*m[7],d[C]=r*m[2]+i*m[5]+a*m[8],C++}let w=h-r,T=g-i;for(let r=0;r<p.n;r++){let i=p.z[r];if(i<y)continue;let h=p.x[r],g=p.y[r],v=w+h*m[0]+g*m[3]+i*m[6],b=T+h*m[1]+g*m[4]+i*m[7],x=_+h*m[2]+g*m[5]+i*m[8],S=p.c[r]+(f[p.d[r]]<<8);for(let r=0;r<C;r++){let i=Math.round(v+l[r]),f=Math.round(b+u[r]);if(i<1||f<1||i>=e-1||f>=e-1)continue;let p=f*e+i,m=x+d[r];t[p]!==0&&n[p]<=m||(t[p]=S,n[p]=m,i<a&&(a=i),i>s&&(s=i),f<o&&(o=f),f>c&&(c=f))}}},get left(){return r+a-1},get top(){return i+o-1},get right(){return s<0?r-2:r+s+1},get bottom(){return i+c+1},end(l,u,d,f,p,m,h,g,_=null){if(!(s<0))for(let v=o-1;v<=c+1;v++){let o=v+i;if(!(o<0||o>=f))for(let i=a-1;i<=s+1;i++){let a=i+r;if(a<0||a>=d)continue;let s=v*e+i,c=t[s],f;if(c===0){if(i<=0||v<=0||i>=e-1||v>=e-1||(t[s-1]|t[s+1]|t[s-e]|t[s+e])===0)continue;f=h}else{let r=n[s]-g,i=t[s-1]!==0&&n[s-1]<r,a=t[s+1]!==0&&n[s+1]<r,o=t[s-e]!==0&&n[s-e]<r,l=t[s+e]!==0&&n[s+e]<r;f=m[c>>8][c&255],(i||a||o||l)&&(f=ee(f,h))}let y=o*d+a;u&&u[y]<p-1||(l[y]=f,_&&(_[y]=1))}}}}}function k(){let e=0,t=0,n=0,r=0,i=new Float32Array,a=new Float32Array,o=new Uint8Array,s=new Uint8Array(32768),c=new Uint8Array(256),l=-1,u=1;function d(s,c){e=s,t=c,n=s+1>>1,r=c+1>>1,i=new Float32Array(n*r*3),a=new Float32Array(n*r*3),o=new Uint8Array(s*c);for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=(t+.5)/s-.5,r=(e+.5)/c-.5,i=ne(((n*n+r*r)*4-.3)/1.5);o[e*s+t]=Math.round(255*i*i*(3-2*i))}}function f(e,t,i,a){let o=a?r:n,s=a?n:r,c=(a?n:1)*3,l=1/(i*2+1);for(let r=0;r<s;r++){let s=(a?r:r*n)*3;for(let n=0;n<3;n++){let r=0;for(let t=-i;t<=i;t++)r+=e[s+Math.min(o-1,Math.max(0,t))*c+n];for(let a=0;a<o;a++)t[s+a*c+n]=r*l,r+=e[s+Math.min(o-1,a+i+1)*c+n]-e[s+Math.max(0,a-i)*c+n]}}}return{setHot(e){s.fill(0);for(let[t,n]of e){let e=(t&255)>>3<<10|(t>>8&255)>>3<<5|(t>>16&255)>>3;s[e]=Math.max(s[e],Math.round(255*ne(n)))}},apply(r,p,m,h){(p!==e||m!==t)&&d(p,m);let g=p*m,_=ne(h.flash);if(_>.01){let e=Math.round(150*_);for(let t=0;t<g;t++){let n=r[t],i=n&255,a=n>>8&255,o=n>>16&255;r[t]=(255<<24|o+((214-o)*e>>8)<<16|a+((244-a)*e>>8)<<8|i+((255-i)*e>>8))>>>0}}let v=ne(h.bloom),bt=0,hb=!1;if(v>.01){i.fill(0);let e=!1;for(let t=0;t<m;t++){let a=(t>>1)*n,o=t*p;for(let t=0;t<p;t++,o++){let n=r[o],c=s[(n&255)>>3<<10|(n>>8&255)>>3<<5|(n>>16&255)>>3];if(c===0)continue;let l=(a+(t>>1))*3;i[l]+=(n&255)*c,i[l+1]+=(n>>8&255)*c,i[l+2]+=(n>>16&255)*c,e=!0}}if(e){let e=Math.max(2,Math.round(n/70));f(i,a,e,!1),f(a,i,e,!0),f(i,a,e,!1),f(a,i,e,!0),bt=v*3.4/1020,hb=!0}}let y=ne(h.vivid),b=Math.round(ne(h.vignette)*150),x=Math.round(ne(h.grain)*28);if(!hb&&y<.01&&b===0&&x===0)return;let S=Math.round(y*100);if(S!==l){l=S;let e=1+.22*y;for(let t=0;t<256;t++)c[t]=Math.min(255,Math.max(0,Math.round(128+(t-128)*e+4*y)))}let C=Math.round(256*(1+.38*y));if(hb){for(let py=0;py<m;py++){let ah=(py>>1)*n,idx=py*p;for(let px=0;px<p;px++,idx++){let t=r[idx],cr=t&255,cg=t>>8&255,cb=t>>16&255,bi=(ah+(px>>1))*3,br=i[bi]*bt,bg=i[bi+1]*bt,bb=i[bi+2]*bt;if(br+bg+bb>=3){let dr=cr+br,dg=cg+bg,db=cb+bb;cr=dr>255?255:dr|0,cg=dg>255?255:dg|0,cb=db>255?255:db|0}if(S>0){let e=cr*77+cg*150+cb*29>>8;cr=e+((cr-e)*C>>8),cg=e+((cg-e)*C>>8),cb=e+((cb-e)*C>>8),cr=c[cr<0?0:cr>255?255:cr],cg=c[cg<0?0:cg>255?255:cg],cb=c[cb<0?0:cb>255?255:cb]}if(b>0){let t=256-(o[idx]*b>>8);cr=cr*t>>8,cg=cg*t>>8,cb=cb*t>>8}if(x>0){u=Math.imul(u,1664525)+1013904223|0;let e=((u>>>16&255)*x>>8)-(x>>1);cr+=e,cg+=e,cb+=e,cr=cr<0?0:cr>255?255:cr,cg=cg<0?0:cg>255?255:cg,cb=cb<0?0:cb>255?255:cb}r[idx]=(255<<24|cb<<16|cg<<8|cr)>>>0}}}else{for(let e=0;e<g;e++){let t=r[e],n=t&255,i=t>>8&255,a=t>>16&255;if(S>0){let e=n*77+i*150+a*29>>8;n=e+((n-e)*C>>8),i=e+((i-e)*C>>8),a=e+((a-e)*C>>8),n=c[n<0?0:n>255?255:n],i=c[i<0?0:i>255?255:i],a=c[a<0?0:a>255?255:a]}if(b>0){let t=256-(o[e]*b>>8);n=n*t>>8,i=i*t>>8,a=a*t>>8}if(x>0){u=Math.imul(u,1664525)+1013904223|0;let e=((u>>>16&255)*x>>8)-(x>>1);n+=e,i+=e,a+=e,n=n<0?0:n>255?255:n,i=i<0?0:i>255?255:i,a=a<0?0:a>255?255:a}r[e]=(255<<24|a<<16|i<<8|n)>>>0}}}}}function ne(e){return e<0?0:e>1?1:e}var A=(e,t,n)=>(255<<24|n<<16|t<<8|e)>>>0,re=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],ie=[A(3,20,13),A(5,34,22),A(10,66,40),A(22,150,78),A(70,226,126),A(186,255,210)],j=[A(120,86,26),A(206,158,54),A(255,222,120)],M=[A(110,84,26),A(255,206,84),A(255,244,190)],ae=A(70,140,224),oe=A(110,176,240),se=A(150,92,40),ce=A(120,70,30),le=A(255,255,255),N=A(0,0,0),ue=A(232,246,255),de=A(120,255,164),fe=A(170,226,255),pe={canopy:.3,glass:.5,panel:.72,deck:1,lever:1.12,stick:1.32,rear:1.65};function P(e){let t=Math.imul(e^e>>>13,1540483477);return t^=t>>>15,t=Math.imul(t,739982445),t>>>24&255}var me=(e,t,n)=>e<t?t:e>n?n:e;function he(e,t,n){let r=(e&255)*(256-n)+(t&255)*n>>8,i=(e>>8&255)*(256-n)+(t>>8&255)*n>>8;return(255<<24|(e>>16&255)*(256-n)+(t>>16&255)*n>>8<<16|i<<8|r)>>>0}var ge={0:[7,5,5,5,7],1:[2,6,2,2,7],2:[7,1,7,4,7],3:[7,1,7,1,7],4:[5,5,7,1,1],5:[7,4,7,1,7],6:[7,4,7,5,7],7:[7,1,1,2,2],8:[7,5,7,5,7],9:[7,5,7,1,7]},_e=class{buf;W;H;ox=0;oy=0;constructor(e,t,n){this.buf=e,this.W=t,this.H=n}put(e,t,n){e+=this.ox,t+=this.oy,e>=0&&t>=0&&e<this.W&&t<this.H&&(this.buf[t*this.W+e]=n)}tint(e,t,n,r){if(e+=this.ox,t+=this.oy,e>=0&&t>=0&&e<this.W&&t<this.H){let i=t*this.W+e;this.buf[i]=he(this.buf[i],n,r)}}get(e,t){return e+=this.ox,t+=this.oy,e>=0&&t>=0&&e<this.W&&t<this.H?this.buf[t*this.W+e]:0}box(e,t,n,r,i){if(e+=this.ox,n+=this.ox,t+=this.oy,r+=this.oy,e<0&&(e=0),t<0&&(t=0),n>this.W&&(n=this.W),r>this.H&&(r=this.H),!(e>=n))for(let a=t;a<r;a++)this.buf.fill(i,a*this.W+e,a*this.W+n)}line(e,t,n,r,i){let a=Math.max(1,Math.ceil(Math.max(Math.abs(n-e),Math.abs(r-t))));for(let o=0;o<=a;o++)this.put(Math.round(e+(n-e)*o/a),Math.round(t+(r-t)*o/a),i)}disc(e,t,n,r){let i=Math.ceil(n);for(let a=-i;a<=i;a++)for(let o=-i;o<=i;o++)o*o+a*a<=n*n&&this.put(e+o,t+a,r)}text(e,t,n,r){for(let i=0;i<n.length;i++){let a=ge[n[i]];if(a)for(let n=0;n<5;n++)for(let o=0;o<3;o++)a[n]&4>>o&&this.put(e+i*4+o,t+n,r)}}plate(e,t,n,r,i,a,o){this.box(e,t,n,r,i),this.box(e,t,n,t+1,a),this.box(e,t,e+1,r,a),this.box(e,r-1,n,r,o),this.box(n-1,t,n,r,o)}well(e,t,n,r,i,a,o){this.box(e,t,n,r,i),this.box(e,t,n,t+2,o),this.box(e,t,e+2,r,o),this.box(e+1,r-1,n,r,a),this.box(n-1,t+1,n,r,a)}bolt(e,t,n,r){this.put(e,t,n),this.put(e+1,t,r),this.put(e,t+1,r),this.put(e+1,t+1,r)}};function ve(e,t,n){let r=t/300,i=e>>1,a=Math.ceil(14*r)+3,o=e+a*2,s=t+a*2,c=e=>Math.round(e*r),l=e=>i+Math.round(e*r),u=n.body,d=n.hot,f=()=>{let e=new _e(new Uint32Array(o*s),o,s);return e.ox=a,e.oy=a,e},p=f(),m=f(),h=f(),g=f(),_=2.5,v=(e,t,n,r)=>(Math.abs(e)/n)**_+(Math.abs(t)/r)**_,y=0;{let n=252*r,o=280*r,s=276*r;for(let c=-a;c<t;c++){let t=n-c;if(t<=0)break;for(let n=-a;n<e+a;n++){let e=v(n-i,t,o,s);if(e<=1)continue;let a=(e**(1/_)-1)*o,l=P(n*71+c*409);p.put(n,c,a<1.2?u[5]:a<2.4+r?u[3]:a<2.4+6*r?l<20?u[1]:u[2]:l>248?u[2]:u[1]),c>y&&(y=c)}}for(let e=0;e<40;e++){let t=e/40*Math.PI,a=1+9*r/o,c=Math.round(i+Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**(2/_)*o*a),l=Math.round(n-Math.abs(Math.sin(t))**(2/_)*s*a);p.get(c,l)!==0&&p.bolt(c,l,u[5],u[0])}}{let n=236*r,o=226*r,s=228*r,l=Math.max(6,13*r),f=[1,4,7,10,13];for(let r=-a;r<t+a;r++){let t=n-r;if(t<=0)break;for(let n=-a;n<e+a;n++){let e=n-i,a=v(e,t,o,s);if(a<=1||v(e,t,o+l,s+l)>1)continue;let c=me((a**(1/_)-1)/((o+l)/o-1),0,1),p=Math.atan2(t/s,e/o)/Math.PI*15,h=Math.floor(p),g=p-h,y=P(n*131+r*977),b=g<.035||g>.965,x;x=b?u[0]:c<.08?u[2]:c<.2?u[6]:c<.34?u[5]:c<.66?y<14?u[3]:u[4]:c<.86?u[2]:u[0],!b&&f.indexOf(h)>=0&&c>.14&&c<.86?y>70-(Math.min(g,1-g)*9+Math.min(c-.14,.86-c)*5)*150&&(x=c<.3?d[5]:c<.42?d[4]:c<.68?d[3]:d[2]):!b&&c>.24&&c<.8&&y>249&&(x=d[2]),m.put(n,r,x)}}for(let e=1;e<15;e++)for(let t of[-.09,.09]){let r=(e+t)/15*Math.PI,a=1+l/(2*o),c=Math.round(i+Math.sign(Math.cos(r))*Math.abs(Math.cos(r))**(2/_)*o*a),d=Math.round(n-Math.abs(Math.sin(r))**(2/_)*s*a);m.get(c,d)!==0&&m.bolt(c-1,d-1,u[7],u[0])}{let e=Math.round(n-s-l),t=c(26);for(let n=-a;n<c(21);n++){let r=Math.max(0,Math.round(n*.45));m.box(i-t+r,e+n,i+t-r,e+n+1,n<2?u[5]:n>c(21)-3?u[1]:u[3]),m.put(i-t+r,e+n,u[0]),m.put(i+t-r-1,e+n,u[0])}m.box(i-c(14),e+c(7),i+c(14),e+c(13),u[0]),m.box(i-c(12),e+c(8),i+c(12),e+c(12),d[4]),m.box(i-c(12),e+c(8),i+c(12),e+c(9),d[5]),m.bolt(i-c(21),e+c(5),u[7],u[0]),m.bolt(i+c(19),e+c(5),u[7],u[0])}for(let e of[-1,1]){let t=Math.round(118*r),a=o*(1-((n-t)/s)**_)**(1/_),f=Math.round(i+e*(a+l*.35));m.box(f-c(5),t-c(9),f+c(5),t+c(9),u[0]),m.box(f-c(4),t-c(8),f+c(4),t+c(8),d[3]),m.box(f-c(4),t-c(8),f+c(4),t-c(6),d[5]),m.box(f-c(4),t+c(5),f+c(4),t+c(8),d[2]),m.bolt(f-1,t-1,u[7],u[0])}for(let e of[-1,1])for(let[t,n,a,o,s]of[[-152,66,-124,38,3],[-141,72,-127,58,2],[-190,40,-170,20,3],[-197,54,-184,41,2],[-178,44,-172,38,1]]){let c=Math.max(1,Math.round(Math.abs(a-t)*r));for(let l=0;l<=c;l++)for(let u=0;u<Math.max(1,Math.round(s*r));u++){let s=Math.round(i+e*(t+(a-t)*l/c)*r)+u*e,d=Math.round((n+(o-n)*l/c)*r)+u;if(m.get(s,d)!==0)continue;let f=Math.min(l,c-l)<2;(u===0&&!f||!(s+d&1))&&m.put(s,d,ue)}}}let b=e=>{let t=Math.abs(e);return t<=58?168:t<=74?168+(t-58)/16*11:t<=92?179:t<=104?179-(t-92)/12*9:t<=206?170+(t-104)*.02:172+(t-206)/16*10},x=Math.max(5,c(11)),S=t;for(let n=-a;n<e+a;n++){let e=(n-i)/r;if(Math.abs(e)>232)continue;let o=Math.round(b(e)*r);o<S&&(S=o);for(let i=o;i<t+a;i++){let t=i-o,a=P(n*53+i*311),s;if(t<x){let r=t/x,i=Math.abs(e)/(15+r*9),o=i-Math.floor(i)<.07;s=t===0?u[6]:t===1?u[4]:o?u[0]:r<.45?a>236?u[3]:u[2]:u[1],t>0&&t<x*.5&&P((n>>3)*7+5)>208&&a>120&&(s=t<3?d[3]:d[2])}else if(t<x+2)s=t===x?u[5]:u[3];else if(t<x+4)s=u[0];else{let e=t-x-4,o=e<c(4)?0:e<c(8)?n+i&1?1:0:1,l=i/r;s=o===0||l>262?u[0]:l>250?n+i&1?u[1]:u[0]:l>222?u[1]:n+i&3?u[2]:u[1],o===1&&a>251&&(s=u[3])}h.put(n,i,s)}}for(let e of[-1,1])for(let t=0;t<5;t++){let n=l(e*(150+t*5));h.box(n,c(173),n+Math.max(1,c(2)),c(179),u[0])}let C=[];h.well(l(-34),c(183),l(34),c(191),u[0],u[4],u[0]);for(let e=0;e<5;e++){let t={x:l(-30+e*12.4),y:c(185),w:Math.max(4,c(10)),h:Math.max(3,c(5))};C.push(t),h.box(t.x,t.y,t.x+t.w,t.y+t.h,d[1])}for(let e of[-1,1])for(let t=0;t<4;t++)h.box(l(e*(41+t*4)),c(184),l(e*(41+t*4))+1,c(190),u[0]);let w=[],T=e=>{let t=l(e),n=l(e+100),r=c(193),i=c(261);h.box(t+2,r+2,n+3,i+3,u[0]),h.plate(t,r,n,i,u[3],u[6],u[1]),h.box(t+1,r+1,n-1,r+2,u[5]),h.box(t+2,r+2,n-2,i-2,u[3]);let a=Math.max(4,c(7)),o={x:t+a,y:r+a-1,w:n-t-a*2,h:i-r-a*2-c(3)};h.well(o.x-3,o.y-3,o.x+o.w+3,o.y+o.h+3,u[1],u[5],u[0]),h.box(o.x-1,o.y-1,o.x+o.w+1,o.y+o.h+1,u[0]),h.box(o.x,o.y,o.x+o.w,o.y+o.h,ie[0]);for(let[e,a]of[[t+3,r+3],[n-5,r+3],[t+3,i-5],[n-5,i-5]])h.bolt(e,a,u[7],u[0]);for(let e=0;e<6;e++){let t={x:o.x+c(4)+e*Math.round(o.w/6.4),y:i-c(7),w:Math.max(3,c(7)),h:Math.max(2,c(3))};h.box(t.x,t.y+1,t.x+t.w+1,t.y+t.h+1,u[0]),h.box(t.x,t.y,t.x+t.w,t.y+t.h,u[5]),h.box(t.x,t.y,t.x+t.w,t.y+1,u[7]),(e===1||e===4)&&w.push(t)}return o},E=T(-206),D=T(106);h.box(l(-100)+2,c(193)+2,l(100)+3,c(262)+3,u[0]),h.plate(l(-100),c(193),l(100),c(262),u[2],u[5],u[0]);for(let[e,t]of[[-97,196],[94,196],[-97,257],[94,257]])h.bolt(l(e),c(t),u[7],u[0]);let O={x:i,y:c(228),r:c(25)};{let e=O.r+Math.max(4,c(8));for(let t=-e-3;t<=e+3;t++)for(let n=-e-3;n<=e+3;n++){let r=Math.sqrt(n*n+t*t);if(r>e+3)continue;let i;if(r>e+1){if(n+t<e*.4)continue;i=u[0]}else if(r>e)i=u[0];else if(r>O.r+2){let e=(-n-t)/(r*1.4142+.001);i=e>.55?u[7]:e>.1?u[5]:e>-.45?u[4]:u[2]}else i=u[0];h.put(O.x+n,O.y+t,i)}let t=O.r+Math.max(3,c(5));for(let[e,n]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let r=Math.round(O.x+e*t*.7071),i=Math.round(O.y+n*t*.7071);h.put(r,i,j[2]),h.put(r+1,i,j[1]),h.put(r,i+1,j[1]),h.put(r+1,i+1,j[0])}let n=Math.max(3,c(5));for(let t=0;t<n;t++)h.box(O.x-t,O.y-e+n-t,O.x+t+1,O.y-e+n-t+1,t===0?j[2]:j[1]);h.box(O.x-c(6),O.y+e-c(2),O.x+c(6)+2,O.y+e+c(4),u[0]),h.box(O.x-c(6),O.y+e-c(3),O.x+c(6)+1,O.y+e+c(3),j[1]),h.box(O.x-c(6),O.y+e-c(3),O.x+c(6)+1,O.y+e-c(2),j[2]),h.box(O.x-c(6),O.y+e+c(2),O.x+c(6)+1,O.y+e+c(3),j[0]);for(let t=-c(5);t<=c(5);t+=2)h.put(O.x+t,O.y+e,j[0])}let ee=[];for(let[e,t]of[[-72,211],[-72,246],[72,211],[72,246]]){let n={x:l(e),y:c(t),r:Math.max(6,c(12))};ee.push(n);for(let e=-n.r-3;e<=n.r+4;e++)for(let t=-n.r-3;t<=n.r+4;t++){let r=Math.sqrt(t*t+e*e);if(r>n.r+3.5)continue;let i;if(r>n.r+2){if(t+e<n.r*.5)continue;i=u[0]}else i=r>n.r?-t-e>n.r*.4?u[7]:-t-e>-n.r*.5?u[5]:u[2]:r>n.r-1.5||r>n.r-4&&-t-e>n.r*.3?u[0]:u[1];h.put(n.x+t,n.y+e,i)}for(let e=0;e<10;e++){let t=(-225+e*30)*(Math.PI/180);h.put(Math.round(n.x+Math.cos(t)*(n.r-3)),Math.round(n.y+Math.sin(t)*(n.r-3)),e>7?d[4]:u[7])}}for(let e of[-1,1])for(let t=0;t<2;t++)for(let n=0;n<2;n++){let r={x:l(e*72)-c(8)+n*c(9),y:c(224)+t*c(6),w:Math.max(4,c(7)),h:Math.max(3,c(5))},i=(n+t)%2==0;h.box(r.x-1,r.y-1,r.x+r.w+2,r.y+r.h+2,u[0]),h.box(r.x,r.y,r.x+r.w,r.y+r.h,i?d[3]:u[4]),h.box(r.x,r.y,r.x+r.w,r.y+1,i?d[5]:u[6]),i&&t===0&&w.push(r)}let te=(n,i,c)=>{let l=n.buf,f=e=>e===u[2]||e===u[3]||e===u[1],p=e=>e===u[0]||e===u[4]||e===u[5]||e===u[6],m=[];for(let e=i+a;e<s-1;e++)for(let t=1;t<o-1;t++){let n=e*o+t;f(l[n])&&(P((t>>3)*31+(e>>2)*17+c)<234||(p(l[n-1])||p(l[n+1])||p(l[n-o])||p(l[n+o]))&&P(t*7+e*13)>96&&m.push(n))}for(let e of m)l[e]=P(e)>170?d[3]:P(e)>70?d[2]:d[1];for(let n=0;n<Math.round(16*r*(e/t));n++){let e=Math.round(P(n*97+c)/255*(o-8))+2,t=i+a+Math.round(P(n*57+c*3)/255*(s-i-a-6)),r=2+(P(n*11+c)&3);for(let i=0;i<r;i++){let r=(t+i)*o+e+i;t+i<s&&e+i<o&&f(l[r])&&(l[r]=P(n)>128?u[4]:u[0])}}};te(h,S+x+c(10),3);let k=e=>{let t=Math.abs(e);return t<=212?263:t<=222?263-(t-212)/10*77:Math.max(110,186-(t-222)*.42)},ne=t;for(let n=-a;n<e+a;n++){let e=(n-i)/r,o=Math.abs(e),s=Math.round(k(e)*r);o<=212&&s<ne&&(ne=s);for(let e=s;e<t+a;e++){let t=e-s,i=P(n*59+e*211),a;if(o>212){let s=e/r,l=(s-112)/Math.max(1,o)*7,d=l-Math.floor(l)<.06;a=t===0?u[6]:t<c(3)?u[4]:t<c(5)?u[2]:t<c(7)?u[0]:o<222?o<215?u[5]:o<218?u[3]:u[1]:d?u[0]:Math.floor(l)%2==0?i>250?u[3]:u[2]:u[1],s>276&&!d&&(a=n+e&1?u[0]:a)}else{let o=e/r;a=t===0?u[6]:t===1?u[4]:o>290?n+e&1?u[2]:u[1]:i>250?u[4]:u[3]}g.put(n,e,a)}}let A=[],re=[d[3],d[3],u[4],M[1],M[1],u[4],u[4],d[3]],ae=(e,t)=>{g.box(e.x,e.y+1,e.x+e.w+1,e.y+e.h+2,u[0]),g.box(e.x-1,e.y-1,e.x+e.w+1,e.y,u[1]),g.box(e.x,e.y,e.x+e.w,e.y+e.h,t),g.box(e.x,e.y,e.x+e.w,e.y+1,t===u[4]?u[6]:t===M[1]?M[2]:d[5]),g.box(e.x,e.y+e.h-1,e.x+e.w,e.y+e.h,t===u[4]?u[2]:t===M[1]?M[0]:d[2])};for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n={x:l(-209+t*12),y:c(269+e*9),w:Math.max(5,c(10)),h:Math.max(3,c(6))},r=re[(t+e*3)%re.length];ae(n,r),r===M[1]&&t===0&&A.push(n)}let oe={x:l(-150),y0:c(270),y1:c(290),w:c(34)};g.well(l(-173),c(267),l(-109),t+a,u[1],u[5],u[0]);for(let e of[-158,-141,-124]){g.box(l(e),c(270),l(e)+Math.max(2,c(3)),t+a,u[0]);for(let n=c(272);n<t+a;n+=Math.max(2,c(4)))g.put(l(e)+Math.max(2,c(3))+1,n,u[5])}for(let e=0;e<4;e++){let t=l(112+e*11);g.box(t-1,c(281),t+Math.max(4,c(6))+1,c(288),u[0]),g.box(t,c(282),t+Math.max(3,c(5)),c(286),u[5]);let n=e%2==0;g.box(t+2,c(n?274:285),t+Math.max(2,c(3))+2,c(n?284:294),u[0]),g.box(t+1,c(n?273:284),t+Math.max(2,c(3)),c(n?283:293),u[7]),g.box(t+1,c(n?273:290),t+Math.max(2,c(3)),c(n?275:293),le)}g.disc(l(167),c(282),Math.max(4,c(8)),u[0]),g.disc(l(166),c(280),Math.max(4,c(8)),u[1]),g.disc(l(166),c(280),Math.max(3,c(7)),u[5]),g.disc(l(166),c(279),Math.max(2,c(5)),d[3]),g.disc(l(165),c(278),Math.max(1,c(2.5)),d[5]);for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n={x:l(180+t*12),y:c(269+e*9),w:Math.max(5,c(10)),h:Math.max(3,c(6))},r=re[(t*2+e*3+2)%re.length];ae(n,r),r===d[3]&&e===1&&A.push(n)}let se={x:i,y:c(253)};for(let e=-c(10);e<=c(10);e++)for(let t=-c(32);t<=c(32);t++){let n=t*t/(c(32)*c(32))+e*e/(c(10)*c(10));n<=1&&g.put(i+t,c(296)+e,n>.8?e<0?u[1]:u[5]:n>.62?u[0]:u[1])}for(let e of[-1,1])for(let t=0;t<4;t++)ae({x:l(e*233)-(e<0?c(8):0),y:c(212+t*15),w:Math.max(4,c(8)),h:Math.max(3,c(6))},t===1?d[3]:t===2?M[1]:u[4]);return te(g,ne+c(4),11),{W:e,H:t,s:r,cx:i,pad:a,aw:o,ah:s,rear:p.buf,canopy:m.buf,panel:h.buf,deck:g.buf,panelTop:S,deckTop:ne,rearBottom:y,radar:E,status:D,ball:O,dials:ee,lamps:C,panelKeys:w,deckKeys:A,throttle:oe,stick:se,pal:n}}function ye(e,t,n,r,i,a,o,s,c){let{W:l,H:u,aw:d,ah:f,pad:p}=t,m=a>.004?Math.round(a*256):0,h=Math.max(0,o+i),g=Math.min(u,s+i+ +(m>0));for(let t=h;t<g;t++){let a=t-i+p;if(a<0||a>f||a===f&&m===0)continue;let o=a*d+p-r,s=t*l;if(!c&&m===0){for(let t=0;t<l;t++,s++,o++){let t=n[o];t!==0&&(e[s]=t)}continue}let u=a<f,h=m>0&&a>0,g=0,_=0,v=0,y=0;if(c){let e=c.x+(t-c.y0)*c.slope;g=e-c.half,_=e+c.half,v=e-c.half*.22,y=e+c.half*.02}for(let r=0;r<l;r++,s++,o++){let i=u?n[o]:0,pv=h?n[o-d]:0;if((i|pv)===0)continue;let a=256;if(m>0&&pv!==i){pv===0?a=256-m:i===0?(i=pv,a=m):i=he(i,pv,m)}if(i!==0){if(c&&r>=g&&r<_&&!(r>=v&&r<y)){let e=Math.min(r-g,_-r);(e>=4||re[(t&3)<<2|r&3]<=e*4)&&(i=he(i,c.col,c.k))}e[s]=a===256?i:he(e[s],i,a)}}}}function be(e,t,n,r,i){let{W:a,H:o,s,cx:c}=t,l=t.pal.body,u=Math.round(me(n.hud,0,1)*256);if(u<=0)return;let d=e=>Math.round(e*s),f=n.pivotY,p=f-d(57)+i,m=d(170)+i,h=d(86),g=d(76),_=e=>g+(h-g)*(m-e)/Math.max(1,m-p);for(let t=Math.max(0,p);t<Math.min(o,m);t++){let n=Math.round(_(t)),i=Math.max(0,c+r-n),o=Math.min(a-1,c+r+n);for(let n=i;n<=o;n++){let r=t*a+n,o=n-i<d(10)+(t-p)*.12&&n-i>d(4)+(t-p)*.12;e[r]=he(e[r],fe,(o?30:10)*u>>8)}i>0&&(e[t*a+i]=he(e[t*a+i],t-p<(m-p)*.5?ue:l[6],150*u>>8)),o<a-1&&(e[t*a+o]=he(e[t*a+o],l[5],120*u>>8))}if(p>=0&&p<o)for(let t=c+r-h;t<=c+r+h;t++)t>=0&&t<a&&(e[p*a+t]=he(e[p*a+t],ue,130*u>>8));for(let t of[-1,1])for(let n=m-d(14);n<m+2;n++){let i=c+r+t*(Math.round(_(n))+1);for(let r=0;r<Math.max(2,d(3));r++){let s=i+t*r;s>=0&&s<a&&n>=0&&n<o&&(e[n*a+s]=he(e[n*a+s],r===0?l[6]:l[2],u))}}let v=(t,n)=>{if(n<p+2||n>=m-2||t<0||t>=a||Math.abs(t-c-r)>_(n)-2)return;let i=n*a+t;e[i]=u>=256?de:he(e[i],de,u)},y=(e,t,n,r)=>{let i=Math.max(1,Math.ceil(Math.max(Math.abs(n-e),Math.abs(r-t))));for(let a=0;a<=i;a++)v(Math.round(e+(n-e)*a/i),Math.round(t+(r-t)*a/i))},b=(e,t,n)=>{for(let r=0;r<n.length;r++){let i=ge[n[r]];if(i)for(let n=0;n<5;n++)for(let a=0;a<3;a++)i[n]&4>>a&&v(e+r*4+a,t+n)}},x=d(9),S=Math.max(2,d(4));for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])y(c+e*x,f+t*x,c+e*(x-S),f+t*x),y(c+e*x,f+t*x,c+e*x,f+t*(x-S));y(c-d(3),f,c+d(3),f),y(c,f-d(3),c,f+d(3));let C=Math.cos(n.roll),w=Math.sin(n.roll),T=n.horizonY-f;for(let e=-20;e<=20;e+=10){let t=T-n.focal*Math.tan(e*Math.PI/180*.8),r=d(e===0?16:8),i=d(e===0?54:20);for(let n=-1;n<=1;n+=2){let a=n*r,o=n*i;if(y(c+C*a+w*t,f-w*a+C*t,c+C*o+w*t,f-w*o+C*t),e!==0){let n=t+Math.sign(e)*d(3);y(c+C*o+w*t,f-w*o+C*t,c+C*o+w*n,f-w*o+C*n)}}}let E=d(30),D=Math.max(3,d(5));for(let e=-1;e<=1;e+=2){let t=c+e*d(62);y(t,f-E,t,f+E);let r=((e<0?n.speed*.6:n.alt*.8)%(D*4)+D*4)%(D*4);for(let n=-E-D*4;n<=E;n+=D){let i=Math.round(f+n+r);if(i<f-E||i>f+E)continue;let a=Math.round((n+E+D*4)/D)%4==0;y(t,i,t-e*d(a?6:3),i)}let i=t+e*d(4);y(i,f,i+e*d(4),f-d(3)),y(i,f,i+e*d(4),f+d(3)),y(i+e*d(4),f-d(3),i+e*d(4),f+d(3))}let O=String(Math.round(n.speed*4.2));b(c-d(62)-O.length*2,f-E-8,O);let ee=String(Math.round(n.alt*120));b(c+d(62)-ee.length*2,f-E-8,ee);let te=n.boost>.66?3:n.boost>.33?2:+(n.boost>.05);for(let e=0;e<3;e++){let t=f-d(22)+e*d(4),n=d(e===1?6:9);e>=3-te?y(c-n,t,c+n,t):(v(c-n,t),v(c+n,t))}let k=f+d(40),ne=d(34);y(c-ne,k,c+ne,k);let A=(n.heading*180/Math.PI%360+360)%360,re=Math.max(2,d(4))/5;for(let e=Math.floor((A-60)/5)*5;e<=A+60;e+=5){let t=Math.round(c+(e-A)*re);Math.abs(t-c)>ne||y(t,k,t,k-((e%15+15)%15==0?d(4):d(2)))}y(c,k+d(2),c-d(3),k+d(6)),y(c,k+d(2),c+d(3),k+d(6)),y(c-d(3),k+d(6),c+d(3),k+d(6)),b(c-5,k-d(4)-8,String(Math.round(A)).padStart(3,`0`))}function xe(e,t,n){let{W:r,H:i,s:a,cx:o}=t,s=t.pal.body,c=t.pal.hot,l=e=>Math.round(e*a),u=me(n.inPlace,0,1);if(u<=0)return;let d=n.time,f=n.headX*a,p=n.headY*a,m=1-u,h=(e,n)=>{let r=Math.floor(n);return{x:-me(Math.round(f*e),-t.pad,t.pad),y:-me(Math.round(p*e),-t.pad,t.pad)+r,f:n-r}},g=m*(i-t.deckTop+8)*1.5,_=h(pe.canopy,-m*i*.62),v=h(pe.glass,m*(i-t.panelTop+8)),y=h(pe.panel,m*(i-t.panelTop+8)),b=h(pe.deck,g),x=h(pe.lever,g),S=h(pe.stick,g),C=h(pe.rear,-m*i*.9),w=null;n.sunPower>.02&&n.sunReach>.02&&(w={x:o-n.sunSide*l(176),slope:me(Math.tan(n.roll)*.9-n.sunSide*.6,-2.4,2.4),half:l(78),k:Math.round(58*n.sunPower*n.sunReach),col:n.sunColor,y0:t.panelTop});let T=w?{...w,k:w.k>>1}:null;ye(e,t,t.canopy,_.x,_.y,_.f,-t.pad,i+t.pad,T),be(e,t,n,v.x,v.y),ye(e,t,t.panel,y.x,y.y,y.f,t.panelTop,i+t.pad,w);let E=new _e(e,r,i);E.ox=y.x,E.oy=y.y;for(let e=0;e<t.lamps.length;e++){let r=t.lamps[e];(n.boost>.25||e<2||e===2&&(d*2|0)%2==0||e===4&&P((d*3|0)*7)>200)&&(E.box(r.x,r.y,r.x+r.w,r.y+r.h,c[4]),E.box(r.x,r.y,r.x+r.w,r.y+1,c[5]))}for(let e=0;e<t.panelKeys.length;e++){let n=t.panelKeys[e];P(e*53+(d*(.7+e*.23)|0))>150||E.box(n.x,n.y,n.x+n.w,n.y+n.h,s[3])}let D=(e,t,n,r)=>{for(let i=0;i<r;i++)for(let r=0;r<n;r++)if(i<2||r<2)E.tint(e+r,t+i,N,i<1||r<1?120:60);else{let a=r+i*.9-n*.34;a>0&&a<n*.16?E.tint(e+r,t+i,le,22):a>n*.24&&a<n*.28&&E.tint(e+r,t+i,le,16)}};{let e=t.radar,r=e.x+(e.w>>1),i=e.y+(e.h>>1),o=Math.min(e.w,e.h)*.47,s=9/a,c=d*1.6%(Math.PI*2);for(let t=0;t<e.h;t++)for(let r=0;r<e.w;r++){let i=r-(e.w>>1),a=t-(e.h>>1),l=Math.sqrt(i*i+a*a),u=n.land(i*s,-a*s),d=u>=3?4:u===2?3:u===1||t&1?1:0;u<2&&(i===0||a===0)&&(d=2);let f=l/o;if(u<3&&(Math.abs(f-1)<.5/o||Math.abs(f-.66)<.5/o||Math.abs(f-.33)<.5/o)&&(d=Math.max(d,u===2?4:2)),l<=o){let e=c-Math.atan2(i,-a);e-=Math.PI*2*Math.floor(e/(Math.PI*2)),e<.12?d=5:e<.7&&d<5&&d++}E.put(e.x+r,e.y+t,ie[d])}for(let t=0;t+1<n.blips.length;t+=2){let a=r+Math.round(n.blips[t]/s),o=i-Math.round(n.blips[t+1]/s);a>e.x+1&&a<e.x+e.w-2&&o>e.y+1&&o<e.y+e.h-2&&E.box(a,o,a+2,o+2,ie[5])}for(let[e,t]of[[0,-2],[0,-1],[-1,0],[0,0],[1,0],[-2,1],[2,1]])E.put(r+e,i+t,ie[5]);for(let t=0;t<3;t++)E.box(e.x+3,e.y+3+t*3,e.x+3+(t===1?9:13),e.y+5+t*3,ie[3]);for(let t=0;t<3;t++)E.box(e.x+e.w-15,e.y+e.h-11+t*3,e.x+e.w-3,e.y+e.h-9+t*3,ie[t===2?4:3]);E.box(e.x+e.w-14,e.y+3,e.x+e.w-3,e.y+5,ie[2]),D(e.x,e.y,e.w,e.h)}{let e=t.status;for(let t=0;t<e.h;t++)E.box(e.x,e.y+t,e.x+e.w,e.y+t+1,ie[t&1?1:0]);let r=n.jet,i=Math.min((e.h-8)/r.h,e.w*.5/r.w),a=Math.round(r.w*i),o=Math.round(r.h*i),s=e.x+Math.round(e.w*.31)-(a>>1),u=e.y+(e.h-o>>1),f=(e,t)=>e<0||t<0||e>=a||t>=o?0:r.cells[Math.min(r.h-1,Math.floor(t/i))*r.w+Math.min(r.w-1,Math.floor(e/i))];for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=f(t,e);if(n===0)continue;let r=f(t-1,e)===0||f(t+1,e)===0||f(t,e-1)===0||f(t,e+1)===0;E.put(s+t,u+e,n===2?r?c[2]:c[3]:n===3?ie[5]:r?ie[2]:ie[3])}P(d*12|0)>60&&(E.box(s+(a>>1)-3,u+o,s+(a>>1)-1,u+o+1+Math.round(n.boost*3),c[5]),E.box(s+(a>>1)+1,u+o,s+(a>>1)+3,u+o+1+Math.round(n.boost*3),c[5]));let p=e.h-16;for(let t=0;t<2;t++){let r=e.x+Math.round(e.w*.66)+t*Math.max(8,l(12)),i=e.y+7,a=Math.max(5,l(8));E.box(r-1,i-1,r+a+1,i+p+1,ie[3]),E.box(r,i,r+a,i+p,ie[0]);let o=me(.5+.45*n.boost+(P((d*9|0)+t*31)-128)/2600,0,1),s=Math.round(p*o);for(let e=0;e<s;e++)e%3!=2&&E.box(r+1,i+p-1-e,r+a-1,i+p-e,e>p*.8?c[4]:ie[4]);E.box(r,e.y+2,r+a,e.y+4,ie[3])}E.text(e.x+3,e.y+e.h-7,String(Math.round(n.speed*4.2)).padStart(3,`0`),ie[4]),E.text(e.x+3,e.y+3,String(Math.round(n.alt*120)).padStart(5,`0`),ie[4]),D(e.x,e.y,e.w,e.h)}{let e=t.ball,r=Math.cos(n.roll),i=Math.sin(n.roll),a=e.r/34,o=me(n.pitch*(180/Math.PI)*a*.9,-e.r*.85,e.r*.85),s=Math.max(3,Math.round(5*a*2)/2);for(let t=-e.r;t<=e.r;t++)for(let n=-e.r;n<=e.r;n++){let a=n*n+t*t;if(a>e.r*e.r)continue;let c=r*n-i*t,l=i*n+r*t-o,u=l>0?l>e.r*.55?ce:se:l<-e.r*.55?ae:oe;if(Math.abs(l)<.6)u=le;else{let t=Math.round(l/s);(t!==0&&Math.abs(l-t*s)<.55&&Math.abs(c)<(t%2==0?e.r*.34:e.r*.18)||Math.abs(c)<.6&&Math.abs(l)<e.r*.7)&&(u=le)}let d=a/(e.r*e.r),f=d>.9?130:d>.74?80:d>.55?34:0,p=(n+t)/(e.r*1.4142);u=he(u,N,me(f+Math.round(p*46),0,200)),E.put(e.x+n,e.y+t,u)}for(let t=-e.r;t<0;t++)for(let n=-e.r;n<0;n++){let r=Math.sqrt(n*n+t*t)/e.r;r>.5&&r<.72&&n<t*.4+e.r*.1&&n>t*2.4&&E.tint(e.x+n,e.y+t,le,54)}E.box(e.x-Math.round(e.r*.62),e.y+1,e.x-Math.round(e.r*.2),e.y+2,N),E.box(e.x+Math.round(e.r*.2)+1,e.y+1,e.x+Math.round(e.r*.62)+1,e.y+2,N),E.box(e.x-Math.round(e.r*.62),e.y,e.x-Math.round(e.r*.2),e.y+1,M[1]),E.box(e.x+Math.round(e.r*.2)+1,e.y,e.x+Math.round(e.r*.62)+1,e.y+1,M[1]),E.box(e.x-1,e.y-1,e.x+2,e.y+2,M[1]),E.put(e.x,e.y,M[2])}{let e=[-225+me(n.speed/Math.max(1,n.speedMax),0,1)*270,-225+me(n.alt/Math.max(1,n.altMax),0,1)*270,-90+me(n.climb,-1,1)*120,-90+me(n.turn,-1,1)*120];for(let n=0;n<t.dials.length;n++){let r=t.dials[n],i=e[n]*Math.PI/180;E.line(r.x+1,r.y+1,r.x+1+Math.cos(i)*(r.r-4),r.y+1+Math.sin(i)*(r.r-4),N),E.line(r.x,r.y,r.x+Math.cos(i)*(r.r-3),r.y+Math.sin(i)*(r.r-3),c[4]),E.line(r.x,r.y,r.x-Math.cos(i)*2,r.y-Math.sin(i)*2,c[2]),E.put(r.x,r.y,s[7]);for(let e=0;e<4;e++){let t=(-150+e*12)*(Math.PI/180);E.tint(Math.round(r.x+Math.cos(t)*(r.r-5)),Math.round(r.y+Math.sin(t)*(r.r-5)),le,110)}}}ye(e,t,t.deck,b.x,b.y,b.f,0,i+t.pad,w),E.ox=b.x,E.oy=b.y;for(let e=0;e<t.deckKeys.length;e++){let n=t.deckKeys[e];P(e*91+(d*(.9+e*.31)|0))>150||E.box(n.x,n.y,n.x+n.w,n.y+n.h,s[3])}{E.ox=x.x,E.oy=x.y;let e=t.throttle,r=Math.round(e.y1-(e.y1-e.y0)*me(.18+.82*n.boost,0,1)),a=e.x-l(11),o=e.x+e.w-l(6);E.box(e.x-l(7),r+l(5),e.x-l(4),i+12,s[5]),E.box(e.x-l(4),r+l(5),e.x-l(3),i+12,s[1]),E.box(e.x+l(10),r+l(5),e.x+l(13),i+12,s[5]),E.box(e.x+l(13),r+l(5),e.x+l(14),i+12,s[1]),E.box(a+l(3),r+l(9),o+l(3),r+l(12),N),E.box(a-1,r-1,o+1,r+l(9)+1,s[0]),E.box(a,r,o,r+l(9),c[3]),E.box(a,r,o,r+Math.max(1,l(1.5)),c[4]),E.box(a+1,r+1,o-1,r+Math.max(2,l(3)),c[5]),E.box(a,r+l(6),o,r+l(9),c[2]),E.box(a,r+l(8),o,r+l(9),c[1]),E.box(o-l(5),r+1,o-l(4),r+l(8),c[2])}{E.ox=S.x,E.oy=S.y;let e=t.stick.y-Math.round(me(n.climb,-1,1)*l(3)),r=me(n.turn,-1,1)*l(9),a=i+l(40)-e,o=Math.max(7,l(14)),u=Math.max(8,l(17)),d=Math.max(3,l(5)),f=i+t.pad;for(let n=e+l(4);n<f;n++){let i=Math.round(t.stick.x+r*(1-(n-e)/a))+l(5),s=n-e,c=s<o?l(12):s<o+u?l(8):l(12)+Math.floor((s-o-u)/d)*l(3);for(let e=-c;e<=c;e++)i+e+n&1||E.tint(i+e,n+l(3),N,150)}for(let n=e;n<f;n++){let i=n-e,c=Math.round(t.stick.x+r*(1-i/a));if(i<o){let e=i<2?2-i:+(i>o-2),t=l(12)-e;for(let e=-t;e<=t;e++){let r=e/t;E.put(c+e,n,i===0?s[5]:i<Math.max(2,l(3))?s[6]:i>o-Math.max(2,l(3))?s[1]:r<-.8?s[5]:r>.78?s[1]:r>.3?s[2]:s[3])}E.put(c-t-1,n,s[0]),E.put(c+t+1,n,s[0])}else if(i<o+u){let e=l(8),t=(i-o)%Math.max(3,l(4))===Math.max(2,l(3));for(let r=-e;r<=e;r++){let i=r/e,a=i<-.8?s[2]:i<-.45?s[5]:i<-.05?s[4]:i<.45?s[3]:i<.8?s[1]:s[0];t&&(a=i<-.05?s[2]:s[0]),E.put(c+r,n,a)}if(E.put(c-e-1,n,s[0]),E.put(c+e+1,n,s[0]),i===o)for(let t=-e;t<=e;t++)E.put(c+t,n,s[0])}else{let e=Math.floor((i-o-u)/d),t=(i-o-u)%d,r=l(12)+e*l(3)-+(t===0);for(let e=-r;e<=r;e++){let i=e/r;E.put(c+e,n,t===0?i<.2?s[4]:s[2]:t===d-1?s[0]:i<-.55?s[2]:i>.5?s[0]:s[1])}E.put(c-r-1,n,s[0]),E.put(c+r+1,n,s[0])}}let p=Math.round(t.stick.x+r);E.box(p-l(12)+2,e-1,p+l(12)-1,e,s[0]),E.disc(p-l(6),e+l(7)+1,Math.max(2,l(4.2)),s[0]),E.disc(p-l(6),e+l(7),Math.max(2,l(3.4)),s[2]),E.disc(p-l(6)-1,e+l(7)-1,Math.max(1,l(1.4)),s[6]),E.disc(p+l(6),e+l(7)+1,Math.max(2,l(4.2)),s[0]),E.disc(p+l(6),e+l(7),Math.max(2,l(3.4)),n.boost>.3?c[5]:c[3]),E.put(p+l(6)-1,e+l(7)-1,n.boost>.3?le:c[5])}ye(e,t,t.rear,C.x,C.y,C.f,-t.pad,t.rearBottom+1,null)}var Se={speed:92,boost:1.8,agility:1.25,altitude:64,ceiling:300,clearance:7,bank:52,spread:1,jetScale:1,cameraFollow:.6,view:`top`,chaseDistance:2.6,chaseAngle:12,chaseSize:.19,transition:1.4,timeOfDay:`day`,clouds:.45,land:.33,seed:7,afterburner:.8,flameStyle:`pixel`,trails:!0,wingmen:0,shadow:!0,followPointer:!0,invertY:!0,crash:!0,ejectZoom:.8,bloom:.5,vivid:.25,vignette:.3,grain:0,flash:.6,shake:1,wake:1,weapons:!0,enemies:3,foeFire:!0,cloudCut:!0,slowMo:1.3,ammo:300,missiles:6,reload:5,stunts:!0,intro:!0,bodyColor:`#545969`,accentColor:`#f0580e`,canopyColor:`#1e8ca0`},F=2048,I=2047,Ce=11,we=1024,Te=1023,Ee=10,De=8,Oe=40,ke=m,Ae=5,je=h,Me=g,Ne=_,Pe=v,Fe=y,Ie=33,Le=4,Re=160,ze=360,Be=10,Ve=56,He=8,Ue=72,We=8,Ge=620,Ke=.95,qe=18,Je=9,Ye=2,Xe=-1.8,Ze=520,Qe=13.5,$e=48,et=7,tt=1.5,nt=6,rt=.34,it=.5,at=1.9,ot=430,st=400,ct=3.4,lt=5,ut=5,dt=6,ft=380,pt=4,mt=.6,ht=.6,gt=3,_t=.12,vt=430,yt=65536,bt=11,xt=950,St=.8,Ct=6,wt=150,Tt=6,Et=24,Dt=2.8,Ot=0,kt=1,At=2,jt=3,Mt=4,Nt=13,Pt=2.8,Ft=.42,It=1.3,Lt=15,Rt=1.15,zt=.27,Bt=48,Vt=1500,Ht=300,Ut=10,Wt=8,Gt=1e-5,Kt=.2,qt=1.4,Jt=.62,Yt=3.6,Xt=.9,Zt=1.2,Qt=64,$t=3,en=6,tn=16,nn=1.3,rn=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],L=(e,t,n)=>(255<<24|yn(n)<<16|yn(t)<<8|yn(e))>>>0;function an(e,t,n){let r=(e&255)*(256-n)+(t&255)*n>>8,i=(e>>8&255)*(256-n)+(t>>8&255)*n>>8;return(255<<24|(e>>16&255)*(256-n)+(t>>16&255)*n>>8<<16|i<<8|r)>>>0}var on=[L(255,250,224),L(255,214,96),L(250,140,40),L(206,66,24),L(52,46,50)],sn=[L(244,244,238),L(206,210,220),L(150,156,172)],cn=[L(255,255,255),L(206,232,250)],ln=L(196,180,150),un=L(255,96,84),dn=L(255,236,110),fn=L(255,40,48),pn=[L(255,226,214),L(255,104,84)],mn=L(236,244,255),hn=[L(255,240,170),L(232,184,78),L(150,106,40)],gn=L(255,246,222),_n=L(255,170,92),vn=L(150,190,255);function yn(e){return e<0?0:e>255?255:e|0}var R=(e,t,n)=>e<t?t:e>n?n:e,bn=e=>.299*e[0]+.587*e[1]+.114*e[2];function xn(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function z(e){let t=Math.imul(e^e>>>13,1540483477);return t^=t>>>15,t=Math.imul(t,739982445),t>>>24&255}function Sn(e){return e-Math.PI*2*Math.round(e/(Math.PI*2))}function Cn(e,t){if(!e)return t;let n=String(e).trim();if(n[0]===`#`){if(n=n.slice(1),(n.length===3||n.length===4)&&(n=n.split(``).map(e=>e+e).join(``)),n.length>=6){let e=parseInt(n.slice(0,6),16);if(!isNaN(e))return[e>>16&255,e>>8&255,e&255]}return t}let r=n.match(/rgba?\(([^)]+)\)/);if(r){let e=r[1].split(/[ ,/]+/).map(parseFloat);if(e.length>=3&&!isNaN(e[0])&&!isNaN(e[1])&&!isNaN(e[2]))return[e[0],e[1],e[2]]}return t}function wn(e,t,n){if(t===`day`||n<=0)return e;let r,i,a;return t===`sunset`?(r=.95*e[0]+.1*e[1]+12,i=.72*e[1]+.05*e[0]+4,a=.7*e[2]+.08*e[0]+10):(r=.22*e[0]+2,i=.3*e[1]+6,a=.5*e[2]+22),[e[0]+(r-e[0])*n,e[1]+(i-e[1])*n,e[2]+(a-e[2])*n]}function Tn(e,t,n,r,i){let a=t/n,o=new Float32Array(a*a);for(let e=0;e<o.length;e++)o[e]=i();let s=new Int32Array(t),c=new Int32Array(t),l=new Float32Array(t);for(let e=0;e<t;e++){let t=e/n,r=Math.floor(t),i=t-r;s[e]=r%a,c[e]=(r+1)%a,l[e]=i*i*(3-2*i)}for(let n=0;n<t;n++){let i=s[n]*a,u=c[n]*a,d=l[n],f=n*t;for(let n=0;n<t;n++){let t=o[i+s[n]],a=o[u+s[n]],p=t+(o[i+c[n]]-t)*l[n],m=a+(o[u+c[n]]-a)*l[n];e[f+n]+=r*(p+(m-p)*d)}}}function En(e){let t=1/0,n=-1/0;for(let r=0;r<e.length;r++){let i=e[r];i<t&&(t=i),i>n&&(n=i)}let r=1/(n-t||1);for(let n=0;n<e.length;n++)e[n]=(e[n]-t)*r}var Dn=[[36,104,180],[44,124,198],[66,160,216],[104,204,214],[238,220,164],[222,200,140],[96,178,52],[70,148,44],[134,206,76],[70,158,64],[42,122,54],[28,92,46],[146,140,134],[118,112,110],[178,172,162],[246,250,255],[214,226,244]],On=[[36,104,180],[44,124,198],[66,160,216],[104,204,214],[204,180,122],[204,180,122],[56,120,44],[50,108,42],[60,128,46],[24,78,42],[22,72,40],[20,64,38],[96,90,92],[86,82,86],[104,98,98],[186,202,228],[176,192,220]],kn=Dn.length;function An(e,t,n,r){return{x:e,y:t,z:n,yaw:r,yawRate:0,roll:0,pitch:0,stunt:-1,stuntDir:1,stuntDelay:0,loop:-1,loopDir:1,loopDelay:0,vx:0,vy:0,trail:[new Float32Array(640),new Float32Array(640)],trailHead:0,trailLen:0,g:0,lastTrailX:e,lastTrailY:t,lid:0,glass:!0,away:!1}}function jn(e){let t={...e},n=S(),r=[],i=[],a=[],o=new Uint8Array(1564),s=13;for(let e=0;e<13;e++){let t=n[e],c=0;for(let e=0;e<t.length;e++)t[e]&&c++;let l=new Float32Array(c),u=new Float32Array(c),d=new Uint8Array(c),f=0;for(let e=0;e<46;e++)for(let n=0;n<34;n++){let r=t[e*34+n];r&&(l[f]=n-33/2,u[f]=ke-e,d[f]=r,f++,o[e*34+n]=1)}c&&e<s&&(s=e),r.push(l),i.push(u),a.push(d)}let c=1e9,l=-1e9,u=13;for(let e=0;e<13;e++)for(let t=0;t<a[e].length;t++)a[e][t]-1>>4==2&&(i[e][t]<c&&(c=i[e][t]),i[e][t]>l&&(l=i[e][t]),e<u&&(u=e));c>l&&(c=6,l=14,u=Math.round(Ae)+3);let d=(c+l)/2,f=u-Ae,p=D(),m=O(p.seated,20,24,32,C),h=O(p.hanging,20,24,32,C),g=O(p.seat,20,24,32,C),_=te(),v=k(),y={bloom:0,vivid:0,vignette:0,grain:0,flash:0},x={w:34,h:46,cells:new Uint8Array(1564)};for(let e=12;e>=0;e--)for(let t=0;t<1564;t++){let r=n[e][t];r&&x.cells[t]===0&&(x.cells[t]=1+Math.min(2,r-1>>4))}let E=new Uint32Array(96),ee=new Uint32Array(96),ne=new Uint32Array(96),A=new Uint32Array(96),re=new Uint32Array(96),ie=new Uint32Array(96),j=0,M=new Uint32Array(kn),ae=new Uint32Array(kn),oe=new Uint32Array(kn),se=new Uint32Array(kn),ce=new Uint32Array(De),le=new Uint32Array(De),N=new Uint32Array(6),ue=new Uint32Array(3),de=new Uint32Array(Wt),fe=0,pe=0,P=0,me=0,he=0,ge=0,_e=0,ye=.45,be=.3;let _tileMax=new Uint8Array(4096),_deepCol=0,_cldShd=new Uint8Array(we*we),_cldCnt=-1,_sinLut=new Float32Array(1024);
for(let i=0;i<1024;i++)_sinLut[i]=Math.sin(i*Math.PI*2/1024);
let _skyLut=new Uint32Array(256),_ceSoft=0,_mipsReady=!1,_rawN=null,_treeH=null,_treeM=null,_seaO=.5,_beachC=.012,_landL=.4,_mip=[];
for(let m=0;m<6;m++){let sz=F>>m;_mip.push(new Uint32Array(sz*sz))}
function _swar2(c0,c1,w2){let iw=256-w2;return(4278190080|(((c0&16711935)*iw+(c1&16711935)*w2)>>>8&16711935)|(((c0&65280)*iw+(c1&65280)*w2)>>>8&65280))>>>0}
function _bakeCloudShd(m){
  _cldCnt=m;
  if(m<=0){_cldShd.fill(0);return;}
  let tmp=new Uint16Array(we*we);
  for(let y=0;y<we;y++){
    let row=y<<Ee;
    for(let x=0;x<we;x++){
      let c0=Mn[row|(x-1&Te)],c1=Mn[row|x],c2=Mn[row|(x+1&Te)];
      tmp[row|x]=((c0&15)>1&&c0>>4<m?64:0)+((c1&15)>1&&c1>>4<m?128:0)+((c2&15)>1&&c2>>4<m?64:0);
    }
  }
  for(let y=0;y<we;y++){
    let r0=(y-1&Te)<<Ee,r1=y<<Ee,r2=(y+1&Te)<<Ee;
    for(let x=0;x<we;x++)_cldShd[r1|x]=(tmp[r0|x]+(tmp[r1|x]<<1)+tmp[r2|x]+2)>>2;
  }
}
function Se(){
  let e=t.timeOfDay,n={0:{key:4,col:Cn(t.bodyColor,[84,89,105]),def:[84,89,105]},1:{key:3,col:Cn(t.accentColor,[240,88,14]),def:[240,88,14]},2:{key:3,col:Cn(t.canopyColor,[30,140,160]),def:[30,140,160]}},r={};
  for(let e of b){let t=e[4];t<3&&(e[0]-1&15)===n[t].key&&(r[t]=bn([e[1],e[2],e[3]]))}
  let i=e===`sunset`?.5:e===`night`?.16:0,a=(t,a,o,s)=>{
    for(let a of b){let o=a[0],c=a[4],l=[a[1],a[2],a[3]];if(c<3){let t=n[c],a=s[c];if(a[0]!==t.def[0]||a[1]!==t.def[1]||a[2]!==t.def[2]){let e=bn(l),t=r[c]||100;if(e<=t){let n=e/t;l=[a[0]*n,a[1]*n,a[2]*n]}else{let n=(e-t)/(255-t);l=[a[0]+(255-a[0])*n,a[1]+(255-a[1])*n,a[2]+(255-a[2])*n]}}l=wn(l,e,i)}t[o]=L(l[0],l[1],l[2])}
    for(let e of b){let n=e[0],r=e[4];a[n]=r<3&&t[n+1]?t[n+1]:t[n],o[n]=r<3&&(n-1&15)>0?t[n-1]:t[n]}
  };
  a(E,ee,ne,[n[0].col,n[1].col,n[2].col]),a(A,re,ie,[[136,58,50],[246,206,64],[46,44,56]]),Dr=null,Or=.3;
  let o=e===`night`?[44,64,118]:wn([13,15,26],e,.3);
  j=L(o[0],o[1],o[2]);
  for(let t=0;t<kn;t++){let n=wn(Dn[t],e,1),r=wn(On[t],e,1);M[t]=L(n[0],n[1],n[2]),oe[t]=L(r[0],r[1],r[2]),ae[t]=L(n[0]*.62,n[1]*.67,n[2]*.8),se[t]=L(r[0]*.62,r[1]*.67,r[2]*.8)}
  for(let t=0;t<De;t++){let n=t/7,r=Math.min(1,t/2),i=e===`night`?.72:1,a=wn([218+37*r,230+25*r,247+8*r],e,i),o=wn([158+44*n,182+36*n,222+18*n],e,i);ce[t]=L(a[0],a[1],a[2]),le[t]=L(o[0],o[1],o[2])}
  let s=e===`sunset`?[255,170,110]:e===`night`?[70,110,190]:[120,190,236],c=e===`sunset`?[255,226,170]:e===`night`?[170,200,240]:[236,250,255],l=e===`sunset`?[255,226,214]:e===`night`?[110,140,200]:[240,252,255];
  he=L(s[0],s[1],s[2]),ge=L(c[0],c[1],c[2]),_e=L(l[0],l[1],l[2]);
  let u=[[255,252,224],[255,224,120],[255,164,44],[246,96,20],[176,48,26],[96,34,40]];
  for(let e=0;e<6;e++)N[e]=L(u[e][0],u[e][1],u[e][2]);
  let d=[wn([255,255,255],e,.8),wn([214,232,250],e,.8),wn([170,204,240],e,.8)];
  for(let e=0;e<3;e++)ue[e]=L(d[e][0],d[e][1],d[e][2]);
  let f=e===`sunset`?[255,198,132]:e===`night`?[36,56,110]:[198,232,250],p=e===`sunset`?[238,122,130]:e===`night`?[18,28,70]:[122,190,240],m=e===`sunset`?[84,68,150]:e===`night`?[7,10,34]:[62,142,222];
  for(let e=0;e<Wt;e++){let t=e/7,n=t<.5?f:p,r=t<.5?p:m,i=t<.5?t*2:t*2-1;de[e]=L(n[0]+(r[0]-n[0])*i,n[1]+(r[1]-n[1])*i,n[2]+(r[2]-n[2])*i)}
  let h=e===`sunset`?[250,182,134]:e===`night`?[28,44,92]:[188,224,246];
  fe=L(h[0],h[1],h[2]);
  for(let k=0;k<256;k++){
    let u2=k/255,c0,c1,w2;
    if(u2<.12){c0=h;c1=f;w2=u2/.12;}
    else if(u2<.52){c0=f;c1=p;w2=(u2-.12)/.4;}
    else{c0=p;c1=m;w2=(u2-.52)/.48;}
    w2=w2*w2*(3-2*w2);
    _skyLut[k]=L(c0[0]+(c1[0]-c0[0])*w2,c0[1]+(c1[1]-c0[1])*w2,c0[2]+(c1[2]-c0[2])*w2);
  }
  _ceSoft=an(fe,ce[0],195);
  let g=wn([138,160,200],e,e===`night`?.72:1);
  pe=L(g[0],g[1],g[2]);
  let _=e===`night`?[232,238,255]:[255,244,200],y=e===`night`?[70,96,160]:[255,222,150];
  P=L(_[0],_[1],_[2]),me=L(y[0],y[1],y[2]),e===`sunset`?(ye=.95,be=.5):e===`night`?(ye=.3,be=.42):(ye=.5,be=.32);
  let x=[[255,252,224],[255,224,120],[255,164,44],[246,96,20]],S=[[P,1],[ge,e===`night`?.2:.32]];
  for(let e=0;e<4;e++)S.push([on[e],1-e*.2],[L(x[e][0],x[e][1],x[e][2]),1-e*.2]),S.push([E[53-e],.9-e*.22]);
  v.setHot(S);
  _mipsReady&&_bakeMips();
}
let yn=new Uint8Array(F*F),jn=new Uint8Array(F*F),Mn=new Uint8Array(we*we),Nn=new Uint8Array(we*we),Pn=new Int32Array(yt),Fn=new Float32Array(yt),In=0,Ln=0,Rn=new Uint8Array(65536),zn=F/2,Bn=F/2;
function _bakeMips(){
  if(!_rawN)return;
  let tod=t.timeOfDay,palR=new Float32Array(kn),palG=new Float32Array(kn),palB=new Float32Array(kn);
  for(let i=0;i<kn;i++){let c=wn(Dn[i],tod,1);palR[i]=c[0];palG[i]=c[1];palB[i]=c[2];}
  let sf=wn([212,246,248],tod,1),sfR=sf[0],sfG=sf[1],sfB=sf[2];
  let H0=new Float32Array(F*F),M0=_mip[0];
  for(let idx=0;idx<F*F;idx++){
    let d=_rawN[idx]-_seaO,th=_treeH?_treeH[idx]:0;
    if(d<=0){H0[idx]=0;continue;}
    if(d<_beachC){let bf=d/_beachC;H0[idx]=bf*bf*1.6+th;continue;}
    let f=(d-_beachC)/_landL;
    H0[idx]=(f<.5?1.6+f*32.8:f<.78?18+(f-.5)/.28*12:30+Math.min(1.15,(f-.78)/.22)*9)+th;
  }
  // Light [0.12, 0.76, 0.12] anti-terrace filter preserves crisp ridges & 3D tree crowns
  let tmpH=new Float32Array(F*F);
  for(let y=0;y<F;y++){
    let row=y<<Ce;
    for(let x=0;x<F;x++)tmpH[row|x]=.12*H0[row|(x-1&I)]+.76*H0[row|x]+.12*H0[row|(x+1&I)];
  }
  for(let y=0;y<F;y++){
    let r0=(y-1&I)<<Ce,r1=y<<Ce,r2=(y+1&I)<<Ce;
    for(let x=0;x<F;x++){
      H0[r1|x]=_rawN[r1|x]<=_seaO?0:.12*tmpH[r0|x]+.76*tmpH[r1|x]+.12*tmpH[r2|x];
    }
  }
  tmpH=null;
  let sunLen=Math.hypot(ye,be)||1,sx=-ye/sunLen,sy=-be/sunLen;
  for(let y=0;y<F;y++){
    let ym=(y-1&I)<<Ce,yc=y<<Ce,yp=(y+1&I)<<Ce;
    for(let x=0;x<F;x++){
      let idx=yc|x,d=_rawN[idx]-_seaO,cr=0,cg=0,cb=0;
      let micro=((z(idx)-128)*.55+(z((y>>1)*2053+(x>>1)*73)-128)*.45)*(1/128);
      if(d<0){
        let dep=-d;
        if(dep>.07){cr=palR[0];cg=palG[0];cb=palB[0];}
        else if(dep>.03){let k=(dep-.03)*25;cr=palR[2]+(palR[0]-palR[2])*k;cg=palG[2]+(palG[0]-palG[2])*k;cb=palB[2]+(palB[0]-palB[2])*k;}
        else if(dep>.008){let k=(dep-.008)/.022;cr=palR[3]+(palR[2]-palR[3])*k;cg=palG[3]+(palG[2]-palG[3])*k;cb=palB[3]+(palB[2]-palB[3])*k;}
        else if(dep>.0022){let k=(dep-.0022)/.0058;cr=sfR+(palR[3]-sfR)*k;cg=sfG+(palG[3]-sfG)*k;cb=sfB+(palB[3]-sfB)*k;}
        else{let k=dep/.0022,m=1+micro*.035;cr=(palR[5]+(sfR-palR[5])*k)*m;cg=(palG[5]+(sfG-palG[5])*k)*m;cb=(palB[5]+(sfB-palB[5])*k)*m;}
      }else if(d<_beachC){
        let bf=d/_beachC,grain=1+micro*.055;
        if(bf<.65){let k=bf/.65;cr=(palR[5]+(palR[4]-palR[5])*k)*grain;cg=(palG[5]+(palG[4]-palG[5])*k)*grain;cb=(palB[5]+(palB[4]-palB[5])*k)*grain;}
        else{let k=(bf-.65)/.35;cr=(palR[4]+(palR[6]-palR[4])*k)*grain;cg=(palG[4]+(palG[6]-palG[4])*k)*grain;cb=(palB[4]+(palB[6]-palB[4])*k)*grain;}
      }else{
        let f=(d-_beachC)/_landL;
        let gx=H0[yc|(x+1&I)]-H0[yc|(x-1&I)],gy=H0[yp|x]-H0[ym|x];
        let sh=R((gx*sx+gy*sy)*.44,-.98,.98),ash=sh>=0?sh:-sh;
        let gTex=1+micro*.075;
        let gi=sh>=0?8:7,grR=(palR[6]+(palR[gi]-palR[6])*ash)*gTex,grG=(palG[6]+(palG[gi]-palG[6])*ash)*gTex,grB=(palB[6]+(palB[gi]-palB[6])*ash)*gTex;
        let rTex=1+Math.sin(H0[idx]*2.3+micro*.7)*.055+micro*.045;
        let ri2=sh>=0?14:13,rkR=(palR[12]+(palR[ri2]-palR[12])*ash)*rTex,rkG=(palG[12]+(palG[ri2]-palG[12])*ash)*rTex,rkB=(palB[12]+(palB[ri2]-palB[12])*ash)*rTex;
        let sk=sh>=0?.45+.55*sh:.45*(1+sh),sTex=1+micro*.04,snR=(palR[16]+(palR[15]-palR[16])*sk)*sTex,snG=(palG[16]+(palG[15]-palG[16])*sk)*sTex,snB=(palB[16]+(palB[15]-palB[16])*sk)*sTex;
        if(f<.44){cr=grR;cg=grG;cb=grB;}
        else if(f<.56){let k=(f-.44)/.12;cr=grR+(rkR-grR)*k;cg=grG+(rkG-grG)*k;cb=grB+(rkB-grB)*k;}
        else if(f<.73){cr=rkR;cg=rkG;cb=rkB;}
        else if(f<.83){let k=(f-.73)*10;cr=rkR+(snR-rkR)*k;cg=rkG+(snG-rkG)*k;cb=rkB+(snB-rkB)*k;}
        else{cr=snR;cg=snG;cb=snB;}
        let tm=_treeM?_treeM[idx]:0;
        if(tm>.01){
          let ti2=sh>=0?9:11,tk=Math.min(1,tm*1.18),ao=(1-.15*tk*(1-tk)*4)*(1+micro*.07);
          let tR=(palR[10]+(palR[ti2]-palR[10])*ash)*ao,tG=(palG[10]+(palG[ti2]-palG[10])*ash)*ao,tB=(palB[10]+(palB[ti2]-palB[10])*ash)*ao;
          cr+=(tR-cr)*tk;cg+=(tG-cg)*tk;cb+=(tB-cb)*tk;
        }
      }
      let h8=Math.min(255,Math.max(0,(H0[idx]*6+.5)|0));
      let ir=cr<0?0:cr>255?255:cr|0,ig=cg<0?0:cg>255?255:cg|0,ib=cb<0?0:cb>255?255:cb|0;
      M0[idx]=(h8<<24|ib<<16|ig<<8|ir)>>>0;
    }
  }
  _deepCol=L(palR[0],palG[0],palB[0]);
  {
    let G2=256,sub=new Uint8Array(G2*G2),dcRgb=_deepCol&16777215;
    for(let gy=0;gy<G2;gy++){
      let y0=gy<<3;
      for(let gx=0;gx<G2;gx++){
        let x0=gx<<3,mx=0,nonDeep=0;
        for(let dy=0;dy<8;dy++){
          let row=(y0+dy)<<Ce;
          for(let dx=0;dx<8;dx++){
            let v2=M0[row|(x0+dx)],h8=v2>>>24;
            if(h8>mx)mx=h8;
            if((v2&16777215)!==dcRgb)nonDeep=1;
          }
        }
        sub[gy<<8|gx]=mx>0?Math.min(255,mx+2):nonDeep;
      }
    }
    for(let ty=0;ty<64;ty++){
      let gy0=(ty<<2)-2;
      for(let tx=0;tx<64;tx++){
        let gx0=(tx<<2)-2,mx=0;
        for(let dy=0;dy<10;dy++){
          let r2=((gy0+dy)&255)<<8;
          for(let dx=0;dx<10;dx++){
            let v2=sub[r2|((gx0+dx)&255)];
            if(v2>mx)mx=v2;
          }
        }
        _tileMax[ty<<6|tx]=mx;
      }
    }
  }
  _cldCnt=-1;
  for(let m=1;m<6;m++){
    let cSz=F>>m,pSh=Ce-(m-1),cSh=Ce-m,pM=_mip[m-1],cM=_mip[m];
    for(let y=0;y<cSz;y++){
      let py0=(y<<1)<<pSh,py1=(y<<1|1)<<pSh,cy=y<<cSh;
      for(let x=0;x<cSz;x++){
        let px0=x<<1,px1=px0|1,a0=pM[py0|px0],a1=pM[py0|px1],a2=pM[py1|px0],a3=pM[py1|px1];
        let hm=((a0>>>24)+(a1>>>24)+(a2>>>24)+(a3>>>24)+2)>>>2;
        let rb=(((a0&16711935)+(a1&16711935)+(a2&16711935)+(a3&16711935))>>>2)&16711935;
        let gg=(((a0&65280)+(a1&65280)+(a2&65280)+(a3&65280))>>>2)&65280;
        cM[cy|x]=(hm<<24|rb|gg)>>>0;
      }
    }
  }
}
function Vn(){
  let e=xn((t.seed|0)*7919+13);
  for(let t=0;t<Rn.length;t++)Rn[t]=e()*256|0;
  let n=new Float32Array(F*F);
  Tn(n,F,512,.55,e),Tn(n,F,256,1,e),Tn(n,F,128,.5,e),Tn(n,F,64,.25,e),Tn(n,F,32,.11,e),Tn(n,F,16,.05,e),En(n);
  let r=new Uint32Array(1024);
  for(let e=0;e<n.length;e++)r[n[e]*1023|0]++;
  let i=R(t.land,.02,.9),a=0,o=1,s=(1-i)*n.length;
  for(let e=0;e<1024;e++)if(a+=r[e],a>=s){o=(e+1)/1023;break}
  let c=.012,l=Math.max(.05,1-o-c);
  _rawN=n;_seaO=o;_beachC=c;_landL=l;
  _treeH=new Float32Array(F*F);
  _treeM=new Float32Array(F*F);
  for(let e=0;e<F;e++){
    let t=e<<Ce,r=(e-2&I)<<Ce,i=(e+2&I)<<Ce;
    for(let e=0;e<F;e++){
      let a=t|e,s=n[a],u=z(a),d=s-o;
      if(d<0){let e=-d+(u-128)*4e-5;jn[a]=e>.07?0:e>.03?1:e>.008?2:3,yn[a]=0;continue}
      if(d<c){jn[a]=u<34?5:4,yn[a]=0;continue}
      let f=(d-c)/l,p=f<.5?1+(f*16|0):f<.78?9+((f-.5)/.07|0):13+((f-.78)/.09|0);
      p>15&&(p=15),yn[a]=p<=8?p*2:16+(p-8)*3;
      let m=n[r|e-2&I]-n[i|e+2&I],h=m<-.007,g=m>.007;
      p>=13?jn[a]=g?16:15:p>=9?jn[a]=h?14:g||u<26?13:12:jn[a]=h?8:g||u<22?7:u>240?8:6
    }
  }
  for(let e=0;e<F;e+=5)for(let t=0;t<F;t+=5){
    let r=z(e*977+t*131+7),i=t+(r&3)&I,a=e+(r>>2&3)&I,s=a<<Ce|i,c=jn[s];
    if(c<6||c>8)continue;
    let l=yn[s];
    if(l>14)continue;
    let u=(n[(a+613&I)<<Ce|2047-i+911&I]-o)*30;
    if(u<=0||u*255<z(s+99))continue;
    let d=2+(r>>4&1);
    for(let dy=-d;dy<=d;dy++)for(let dx=-d;dx<=d;dx++){
      let dist=Math.sqrt(dx*dx+dy*dy);
      if(dist>d+.35)continue;
      let idx=(a+dy&I)<<Ce|i+dx&I;
      if(jn[idx]<4)continue;
      let dome=Math.max(0,1-dist/(d+.5)),th=(1+dome*(d+1)),oi=l+Math.round(th);
      oi>yn[idx]&&(yn[idx]=oi,jn[idx]=dist<1.1?9:dist<d-.5?10:11);
      if(th>_treeH[idx])_treeH[idx]=th;
      let mask=dome*dome*(3-2*dome);
      if(mask>_treeM[idx])_treeM[idx]=mask;
    }
  }
  let u=-1;
  for(let t=0;t<400;t++){
    let t=e()*F|0,n=e()*F|0;
    if(jn[n<<Ce|t]>2)continue;
    let r=0;
    for(let e=0;e<8;e++){let i=t+Math.cos(e*.785)*120&I,a=n+Math.sin(e*.785)*120&I;jn[a<<Ce|i]>=4&&r++}
    r>u&&r<=5&&(u=r,zn=t,Bn=n)
  }
  Mn.fill(0);
  for(let t=0;t<200;t++){
    let n=t&15,r=e()*we,i=e()*we,a=.6+e()*e()*1.25,o=.35+(e()-.5)*1.3,s=(12+e()*24)*a,c=4+(e()*7|0);
    for(let t=0;t<c;t++){
      let l=t/(c-1)*2-1,u=r+Math.cos(o)*l*s+(e()-.5)*9*a,d=i+Math.sin(o)*l*s+(e()-.5)*9*a,f=(6+e()*8)*a*(1-.45*Math.abs(l)),p=R(Math.round(f*.6),2,De),m=Math.ceil(f);
      for(let e=-m;e<=m;e++)for(let t=-m;t<=m;t++){
        let r=(t*t+e*e)/(f*f);
        if(r>1)continue;
        let i=Math.max(1,Math.round(Math.sqrt(1-r)*p)),a=Math.round(u)+t&Te,o=(Math.round(d)+e&Te)<<Ee|a;
        i>(Mn[o]&15)&&(Mn[o]=n<<4|i)
      }
    }
  }
  Nn.set(Mn),In=0,Ln=0,_mipsReady=!0,_bakeMips();
}let B=0,V=0,Hn=new Uint32Array,Un=new Uint8ClampedArray,Wn=new Uint8Array,H=0,Gn=0,Kn=t.spread,qn=!1,Jn=0,Yn=!1,Xn=0,Zn=0,Qn=99,$n=6,er=0,tr=0,nr=!1,rr=0,ir=0,ar=0,or=!1,sr=0,cr=0,lr=0,ur=0,dr=0,fr=!1,pr=1,mr=1,hr=0,gr=!1,U={x:0,y:0,yaw:0,alt:t.altitude},_r={x:0,y:0,alt:t.altitude},W=[],vr=new Int32Array,yr=new Float32Array,br=0,xr=new Uint32Array,Sr=new Uint8Array,Cr=new Int32Array,wr=new Float32Array,Tr=0,Er=0,Dr=null,Or=.3,kr=0,Ar=0,jr=0,Mr=0,Nr=0,Pr=new Uint32Array,Fr=new Uint32Array,Ir=e=>e===`cockpit`?2:+(e===`chase`),Lr=Ir(t.view),Rr=[0,0,0],zr=[0,0,0];Rr.fill(+(Lr===1)),zr.fill(+(Lr===2));let Br=Rr[2],Vr=zr[2],Hr=1,Ur=0,Wr=0,Gr=0,Kr=0,qr=1,Jr=1,Yr=0,Xr=0,Zr=1,Qr=0,$r=0,ei=new Float32Array(ze*Be),ti=0,ni=0,ri=0,ii=0,ai=1,oi=0,si=0,ci=0,li=t.speed,G=Ot,ui=0,di=0,fi=0,pi=0,mi=0,hi=0,gi=0,_i=0,vi=0,yi=0,bi=0,xi=0,Si=0,Ci=0,wi=1,Ti=0,Ei=0,Di=0,K=0,Oi=0,q=null,ki=0,J={x:0,y:0,z:0,vx:0,vy:0,vz:0,swing:0,swingV:0},Ai=An(0,0,0,0),ji={x:0,y:0,z:0},Y={on:!1,open:0,free:!1,t:0,x:0,y:0,z:0,vx:0,vy:0,vz:0},Mi={on:!1,wet:!1,t:0,x:0,y:0,z:0,puff:0},X=new Float32Array(448).fill(-1),Ni=0,Z=new Float32Array(576).fill(-1e9),Pi=0,Fi=new Float32Array(336).fill(-1e9),Ii=0,Li=!1,Ri=0,zi=0,Bi=0,Vi=0,Hi={rounds:0,roundsMax:0,gunLoad:0,missiles:0,missilesMax:0,missileLoad:0},Ui=0,Wi=1,Gi=0,Ki=0,qi=Array.from({length:14},()=>({on:!1,lit:!1,sure:!1,salvo:!1,grade:2,ign:.065,t:0,x:0,y:0,z:0,fx:0,fy:0,fz:0,s:0,drop:0,target:-1,puff:0})),Ji=1,Yi=0,_svHold=!1,_svT=0,_svList=[],_svQ=[],_svSlot=0,_svGap=0,_svCnt=0,_svLast=0,_svUniq=0,_gzCnt=0,_gzHeal=!1,_isTail=!1,_tailChimed=-1,Xi=Array.from({length:Ct},()=>({on:!1,t:0,x:0,y:0,z:0,wet:!1,size:1})),Q=[],Zi=dt,Qi=99,$i=0,ea=0,ta=!1,na=0,ra=Array.from({length:2},()=>({on:!1,lost:!1,from:-1,t:0,lostT:0,x:0,y:0,z:0,fx:0,fy:0,fz:0,s:0,puff:0})),ia=16,aa=99,oa=0,sa=0,ca=0,la=0,ua=0,da=-1,fa=0,pa=0,ma=-1,ha=0,ga=!1,_a=0,va=0,ya=-1,ba=0,xa=0,Sa=``,Ca=!1,wa={rolls:0,back:0,fwd:0,rounds:0,launched:0,downed:0,struck:0,evades:0,counters:0,yaw:0,z:0,height:0,boost:0,lock:0,threat:99,hands:!1,out:!1,counterOpen:!1,foe:!1,gunDry:!1,missilesDry:!1},Ta=0,Ea=new Float32Array(900).fill(-1e9),Da=0,Oa=0,ka=0,Aa=0,ja=[],Ma=e=>{ja.length<16&&ja.push(e)},Na={boost:0,speed:1,cockpit:0,jet:1,air:0,alarm:0,spray:0,gun:0,lock:0,cloud:0,threat:0,slow:0},Pa=!1,Fa=()=>G!==Ot&&vi<1?Ai:W[0],Ia=Fa,La=0,Ra=0,za=0,Ba=0,Va=new Float32Array(96),Ha={count:0,data:Va},Ua=new Float32Array(18).fill(1),Wa=[0,0,0],Ga={pitch:0,yaw:0,roll:0,eased:0};function Ka(e,t){let n=Math.PI/2,r=Math.abs(e),i=r>n,a=i?Math.PI-r:r;Ga.eased=(a/n)**+(n/(n-t));let o=a-(n-t)*Ga.eased;Ga.pitch=(e<0?-1:1)*o,Ga.yaw=i?Math.PI:0,Ga.roll=i?Math.PI:0}let qa=()=>1/(1+Math.max(0,U.alt-170)/1500);function Ja(){let e=R((Vr-.16)/.84,0,1);return e*e*e*(e*(e*6-15)+10)}function Ya(){let e=no(),n=Ia(),r=1-Br-Vr,i=K>0?K*3.2*R(t.shake,0,3):0;if(Yr=(B>>1)+Math.round(Math.sin(H*91)*i),U.x=_r.x,U.y=_r.y,U.alt=_r.alt,Br===0&&Vr===0||!n)Kr=0,qr=1,ai=1,Jr=qa(),Xr=V>>1,ii=Xr,ri=0,Hr=1,$r=U.yaw;else{let i=R(t.chaseDistance,1,8)*46*e*(1-.16*tr)*(1+.2*Ti),a=Math.max(1,R(t.chaseSize,.05,.6)*B/(34*e))*(1-.16*Ti-.36*Ei)*(1+R(t.ejectZoom,0,2)*Di),o=B*.6*(1-.1*tr),s=+(Vr>.5&&G===Ot),c=Zt;Ka(Sn(n.pitch),c);let l=Ga.pitch,u=Qt*Vr*Math.max(.05,Math.cos(l));l<0&&(u-=Ga.eased*Vr*(Math.max(0,n.z-$(n.x,n.y))/Math.tan(-l)));let d=Math.sin(n.yaw-Ga.yaw*s),f=Math.cos(n.yaw-Ga.yaw*s);U.x+=(n.x+d*u-_r.x)*Vr,U.y+=(n.y-f*u-_r.y)*Vr,U.alt+=(n.z+$t*e-_r.alt)*Vr,Kr=Br/i+Vr/Qt,Jr=Math.exp(r*Math.log(qa())+Br*Math.log(a)+Vr*Math.log(o/Qt));let p=(45*r+(R(t.chaseAngle,2,40)+19*Ti)*Br)*(Math.PI/180),m=Xt*Math.sin(n.pitch);ai=Math.tan(R(p-m*Br*(1-Ti),-1.2,1.2));let h=1-Vr;qr=Math.max(ai+oi*Kr*h,(si-U.alt)*Kr*h,(2-U.alt)*Kr);let g=Jr/Kr,_=Math.min(V*.16,bi*.36*(Xo()+9.5*Rt*e)*Jr),v=(V>>1)+V*((.14+.07*Ti)*(1-yi)+.02*yi-.03*tr)+_,y=Tr+g*Math.tan(R(l,-1.2,c));Xr=r*(V>>1)+Br*v+Vr*y,ii=r*(V>>1)+Br*v+Vr*V*.34,ri=n.roll*Vr+Qa(n)*Ur+Ga.roll*s;let b=U.yaw+Gr;$r=U.yaw+Gr*(Br+Vr)+Sn(-n.yaw-b)*Vr+Ga.yaw*s;let x=R((Vr-.12)/.4,0,1);Hr=1-x*x*(3-2*x)}i>0&&(Xr+=Math.round(Math.cos(H*77)*i)),Zr=Math.cos($r),Qr=Math.sin($r)}function Xa(){return(.07+.17*t.afterburner)*46*er*R(1.6-Kn*.6,0,1)*(1+1.6*tr)}function Za(){let e=W[0];return e?R(e.yawRate/Math.max(.1,t.agility),-1,1)*.36:0}function Qa(e){if(e.stunt<0||e.stuntDelay>0)return 0;let t=e.stunt;return e.stuntDir*Math.PI*2*(t<.5?2*t*t:1-(-2*t+2)**2/2)}function $a(e){return e.loop<0||e.loopDelay>0?0:e.loopDir*(Math.PI*2*e.loop-Math.sin(Math.PI*2*e.loop))}function eo(e){return e.roll+Qa(e)}let $=(e,t)=>yn[((t|0)&I)<<Ce|(e|0)&I];function to(e,t){let n=Math.sin(e.yaw),r=Math.cos(e.yaw),i=0;for(let a=0;a<=4;a++){let o=t*.16*a;for(let t=-1;t<=1;t++){let a=$(e.x+n*o+r*t*7,e.y-r*o+n*t*7);a>i&&(i=a)}}return i}let no=()=>R(t.jetScale||1,.4,2),ro=()=>40.8*no()+2,io=()=>34.04*no();function ao(){W=[An(zn,Bn,t.altitude,.9)],U.x=_r.x=zn,U.y=_r.y=Bn,U.yaw=-.9*t.cameraFollow,U.alt=_r.alt=t.altitude,oi=0,si=0,ci=0,Wr=-.9,Gr=Sn(Wr-U.yaw),Gn=t.intro?0:99,er=+!t.intro,$n=7,sr=0,cr=0,tr=0,G=Ot,q=null,Y.on=!1,Mi.on=!1,X.fill(-1),Ti=0,Ei=0,Di=0,Oi=0,_i=0,vi=0,yi=0,bi=0,K=0,wi=1,lr=0,ur=0,fr=!1,mr=1,Si=0}function oo(){let e=1+R(Math.round(t.wingmen),0,2),n=W[0];for(;W.length<e;){let e=W.length===1?-1:1,t=An(n.x+Math.cos(n.yaw)*e*ro()-Math.sin(n.yaw)*io(),n.y+Math.sin(n.yaw)*e*ro()+Math.cos(n.yaw)*io(),n.z,n.yaw);W.push(t)}W.length>e&&(W.length=e),Lo()}Se(),Vn(),ao(),oo();let so=()=>R(Math.round(t.ammo),0,9999),co=()=>R(Math.round(t.missiles),0,99),lo=()=>R(t.reload,0,120);function uo(){Ri=so(),Bi=co(),zi=0,Vi=0}uo();let fo=()=>Li&&Oo()&&zi<=0;function po(e){let n=t;t={...e},(n.ammo!==t.ammo||n.missiles!==t.missiles)&&uo(),n.seed!==t.seed&&(hr=.2,gr=!0),n.land!==t.land&&(hr=.2),(n.timeOfDay!==t.timeOfDay||n.bodyColor!==t.bodyColor||n.accentColor!==t.accentColor||n.canopyColor!==t.canopyColor)&&Se(),n.intro!==t.intro&&t.intro&&(Gn=0,er=0),n.view!==t.view&&(Lr=Ir(t.view)),oo()}function mo(e,t){B=Math.max(8,e|0),V=Math.max(8,t|0);let n=new ArrayBuffer(B*V*4);Hn=new Uint32Array(n),Un=new Uint8ClampedArray(n),Wn=new Uint8Array(B*V),vr=new Int32Array(B),yr=new Float32Array(B*V),Tr=Math.round(V*.34),Dr=null,Or=.3,br=(Math.ceil(Math.hypot(B*.5,V*.68))+3)*2,xr=new Uint32Array(br*br),Sr=new Uint8Array(br*br),Cr=new Int32Array(br),wr=new Float32Array(br*br),Pr=new Uint32Array(B*V),Fr=new Uint32Array(br*br),Ya()}function ho(e,t){or=!1,Yn=!0,Xn=e,Zn=t,Qn=0}function go(){Yn=!1,qn=!1,Li=!1}function _o(){qn=!0,Jn=0}function vo(){qn&&Jn<Kt&&bo(),qn=!1}function yo(e,t,n,r=0){ir=R(e,-1,1),ar=R(t,-1,1),nr=n,rr=R(r,0,1),(ir!==0||ar!==0)&&(or=!0)}function bo(e=!0){let t=W[0];if(t.stunt>=0)return;e&&wa.rolls++;let n=t.yawRate>=0?1:-1;Ur=+(Vr>.5),Ma(`roll`),W.forEach((e,t)=>{e.stunt=0,e.stuntDir=n,e.stuntDelay=t*.16})}function xo(e=1,t=0){if(W[0].loop>=0||fr||G!==Ot||Gn<=1.9)return;let n=e<0?-1:1,r=0,i=.5,a=Math.min(Math.PI,Math.max(0,t*n));for(let e=0;e<24;e++){let e=(r+i)/2;Math.PI*2*e-Math.sin(Math.PI*2*e)<a?r=e:i=e}W.forEach((e,t)=>{e.loop=t===0?r:0,e.loopDir=n,e.loopDelay=t*.12})}function So(){Lr=(Lr+1)%3,Ma(`swish`)}function Co(){Gn=0,er=0}function wo(e){let t=ys(e),n=no(),r=d*n,i=(f+.5)*n;ji.x=e.x+r*t.fx+i*t.ux,ji.y=e.y+r*t.fy+i*t.uy,ji.z=e.z+r*t.fz+i*t.uz}function To(e,t,n,r,i,a,o,s,c){let l=ti*Be;ei[l]=e,ei[l+1]=t,ei[l+2]=n,ei[l+3]=H,ei[l+4]=r,ei[l+5]=i,ei[l+6]=a,ei[l+7]=o,ei[l+8]=s,ei[l+9]=c,ti=(ti+1)%ze}function Eo(e,t,n,r,i,a,o){let s=Ni*He;X[s]=e,X[s+1]=t,X[s+2]=n,X[s+3]=r,X[s+4]=i,X[s+5]=a,X[s+6]=H,X[s+7]=o,Ni=(Ni+1)%Ve}function Do(){let e=W[0],t=e.away?0:vi;Ai.x=J.x+(e.x-J.x)*t,Ai.y=J.y+(e.y-J.y)*t,Ai.z=J.z+(e.z-J.z)*t,Ai.vx=J.vx+(e.vx-J.vx)*t,Ai.vy=J.vy+(e.vy-J.vy)*t,Ai.yaw=fi,Ai.pitch=e.pitch*t}let Oo=()=>t.weapons&&G===Ot&&Gn>1.9&&!W[0].away,ko={x:0,y:0,z:0,fx:0,fy:0,fz:0,rx:0,ry:0,rz:0};
function Ao(e,t,n){
  let r=W[0],i=ys(r),a=no();
  ko.x=r.x+(e*i.rx+t*i.fx+n*i.ux)*a,ko.y=r.y+(e*i.ry+t*i.fy+n*i.uy)*a,ko.z=r.z+(e*i.rz+t*i.fz+n*i.uz)*a,ko.fx=i.fx,ko.fy=i.fy,ko.fz=i.fz,ko.rx=i.rx,ko.ry=i.ry,ko.rz=i.rz
}
function _isTailAspect(idx){
  if(idx<0||idx>=Q.length||Q[idx].state!==0)return!1;
  let me=W[0],foe=Q[idx].j,dx=foe.x-me.x,dy=foe.y-me.y,d=Math.hypot(dx,dy);
  if(d<12||d>1050)return!1;
  let efx=Math.sin(foe.yaw),efy=-Math.cos(foe.yaw),mfx=Math.sin(me.yaw),mfy=-Math.cos(me.yaw);
  return(dx*efx+dy*efy)/d>.32&&mfx*efx+mfy*efy>.24
}
function _consumeAmmo(cnt){
  if(co()<=0)return;
  Bi=Math.max(0,Bi-cnt);
  if(Bi<=0){Vi=lo();Vi<=0&&(Bi=co())}
}
function _pickSnapTarget(){
  Ao(0,0,0);
  if(ya>=0&&ya<Q.length&&Q[ya].state===0&&ba>=St)return{idx:ya,grade:_isTail?3:2};
  if(ya>=0&&ya<Q.length&&Q[ya].state===0)return{idx:ya,grade:1};
  let best=-1,bestSc=-2,me=W[0],minC=Math.cos(1.14);
  for(let idx=0;idx<Q.length;idx++){
    let cs=Uo(idx,1240);
    if(cs<=minC)continue;
    let d=Math.hypot(Q[idx].j.x-me.x,Q[idx].j.y-me.y),sc=cs-d*15e-5+(_isTailAspect(idx)?.18:0);
    if(sc>bestSc){bestSc=sc;best=idx}
  }
  return best>=0?{idx:best,grade:1}:{idx:-1,grade:0}
}
function _tryAddSalvoLock(){
  let maxCap=co()>0?Math.min(4,Bi):4;
  if(_svList.length>=maxCap)return!1;
  Ao(0,0,0);
  let me=W[0],minC=Math.cos(1.16),cands=[];
  for(let idx=0;idx<Q.length;idx++){
    if(Q[idx].state!==0)continue;
    let cs=Uo(idx,1320);
    if(cs<=minC)continue;
    let cnt=0;
    for(let k=0;k<_svList.length;k++)_svList[k]===idx&&cnt++;
    let d=Math.hypot(Q[idx].j.x-me.x,Q[idx].j.y-me.y),
        sc=cs-d*14e-5+(idx===ya?.12:0)+(_isTailAspect(idx)?.16:0);
    cands.push({idx,cnt,sc})
  }
  if(!cands.length)return!1;
  cands.sort((a,b)=>a.cnt!==b.cnt?a.cnt-b.cnt:b.sc-a.sc);
  _svList.push(cands[0].idx);
  Ma(`lockPip`+Math.min(4,_svList.length));
  return!0
}
function jo(e,t,_salvo=!1,_grade=2){
  if(!Oo())return;
  let n=qi.find(m=>!m.on)||qi.reduce((a,b)=>b.t>a.t?b:a),r=W[0],isCounter=t>=0&&!_salvo,ori=ys(r);
  let side=isCounter?[-1,1,0][t%3]:_salvo?(t&1?1:-1):Ji;
  if(!isCounter&&!_salvo)Ji=-Ji;
  Ao(side*Qe,isCounter?-3:-2.2,isCounter?-2:-1.7);
  n.on=!0,n.lit=!1,n.sure=isCounter,n.salvo=_salvo,n.grade=isCounter?3:_salvo?2:_grade,n.ign=isCounter?.04:_salvo?.055:.065,n.t=0,n.puff=0,n.x=ko.x,n.y=ko.y,n.z=ko.z,n.fx=ko.fx,n.fy=ko.fy,n.fz=ko.fz;
  if(isCounter){
    let rk=side*.6,uk=side===0?.75:.4;
    n.fx+=ori.rx*rk+ori.ux*uk,n.fy+=ori.ry*rk+ori.uy*uk,n.fz+=ori.rz*rk+ori.uz*uk
  }else if(_salvo){
    let rk=[-1.16,1.16,-.72,.72][t&3]*.46,uk=[.28,.28,.64,.64][t&3]*.48;
    n.fx+=ori.rx*rk+ori.ux*uk,n.fy+=ori.ry*rk+ori.uy*uk,n.fz+=ori.rz*rk+ori.uz*uk
  }else{
    let rk=side*.24,uk=.21;
    if(e>=0&&e<Q.length&&Q[e].state===0){
      let foe=Q[e].j,dx=foe.x-r.x,dy=foe.y-r.y,dz=foe.z-r.z,dl=Math.hypot(dx,dy,dz)||1,
          lat=(dx*ori.rx+dy*ori.ry+dz*ori.rz)/dl,up=(dx*ori.ux+dy*ori.uy+dz*ori.uz)/dl;
      rk=side*.18+R(lat,-.75,.75)*.26;
      uk=.18+R(up,-.2,.7)*.22
    }
    n.fx+=ori.rx*rk+ori.ux*uk,n.fy+=ori.ry*rk+ori.uy*uk,n.fz+=ori.rz*rk+ori.uz*uk
  }
  let fl=Math.hypot(n.fx,n.fy,n.fz)||1;
  n.fx/=fl,n.fy/=fl,n.fz/=fl;
  n.s=Math.hypot(r.vx,r.vy,dr),n.drop=isCounter?0:_salvo?-1.4:-2.4,n.target=e,wa.launched++,isCounter||_salvo||Ma(`release`)
}
function _tryCounterBurst(){
  if(!(ua>0&&fa===0))return!1;
  let e=da>=0&&da<Q.length&&Q[da].state===0?da:ya>=0&&ba>=St?ya:-1;
  if(e<0){
    let best=1e9;
    for(let n=0;n<Q.length;n++){
      if(Q[n].state!==0)continue;
      let d=Math.hypot(Q[n].j.x-W[0].x,Q[n].j.y-W[0].y);
      d<best&&(best=d,e=n)
    }
  }
  if(e>=0){ua=0,ha++,fa=gt,pa=0,ma=e,Yi=.5,_svHold=!1,_svList.length=0;return!0}
  return!1
}
function Mo(){
  if(!Oo())return;
  if(_tryCounterBurst())return;
  if(Yi>0||_svQ.length>0)return;
  if(Vi>0){Ma(`empty`);return}
  let snap=_pickSnapTarget();
  Yi=.28,jo(snap.idx,-1,!1,snap.grade),_consumeAmmo(1)
}
function _mDown(){
  if(!Oo())return;
  if(_tryCounterBurst())return;
  if(Vi>0){Ma(`empty`);return}
  if(Yi>.06||_svQ.length>0)return;
  _svHold=!0,_svT=0,_svGap=0,_svList.length=0
}
function _mUp(){
  if(!_svHold)return;
  _svHold=!1;
  if(!Oo()||Vi>0){_svList.length=0;return}
  if(_svList.length>=2){
    let valid=_svList.filter(idx=>idx>=0&&idx<Q.length&&Q[idx].state===0);
    _svList.length=0;
    if(valid.length>=2){
      _svQ=valid,_svSlot=0,_svGap=0,_svLast=valid.length,_svUniq=new Set(valid).size,_svCnt++,Yi=.56,Ma(`salvo`),_consumeAmmo(valid.length);
      return
    }
  }
  let first=_svList.length===1&&_svList[0]>=0&&_svList[0]<Q.length&&Q[_svList[0]].state===0?_svList[0]:-1;
  _svList.length=0;
  if(Yi>0)return;
  let snap=first>=0?{idx:first,grade:2}:_pickSnapTarget();
  Yi=.28,jo(snap.idx,-1,!1,snap.grade),_consumeAmmo(1)
}
function _mCancel(){_svHold=!1,_svT=0,_svList.length=0}
function No(e,t,n,r=1,i=`blast`){let a=Xi[Ta];Ta=(Ta+1)%Ct,a.on=!0,a.t=0,a.x=e,a.y=t,a.z=n;let o=((t|0)&I)<<Ce|(e|0)&I;a.wet=jn[o]<4&&n-yn[o]<6,a.size=r,K=Math.max(K,.3*r),Oi=Math.max(Oi,.3*r);for(let r=0;r<10;r++){let i=z(r*59+Ta*7)/255*Math.PI*2,a=20+z(r*31+9)/255*70;Eo(e,t,n+2,Math.sin(i)*a,-Math.cos(i)*a,30+z(r*43+21)/255*90,4)}if(a.wet){let i=no();for(let a=0;a<12;a++){let o=a/12*Math.PI*2+z(a*7+Ta)*.01,s=(26+z(a*23+3)/255*44)*r;To(e,t,n+1+z(a*11)/255*5*r,(2+z(a*5+1)/255*2.5)*i*r,Math.sin(o)*s,-Math.cos(o)*s,.7,.8+z(a*3)/255*.8,1)}}Ma(i)}function Po(e,n,r,i){if(!t.cloudCut||r<37||r>51)return!1;let a=Math.round(R(t.clouds,0,1)*16);if(a<=0)return!1;let o=e-H*7%we+we|0,s=n-H*3%we+we|0,c=Nn[(s&Te)<<Ee|o&Te],l=Math.ceil(i)+4;for(let e=-l;e<=l;e++)for(let t=-l;t<=l;t++){let n=o+t&Te,r=s+e&Te,a=r<<Ee|n,c=Mn[a];if(c===0)continue;let l=Math.sqrt(t*t+e*e)-(z(n*7+r*13)/255-.5)*3,u=c;l<=i?u=0:l<=i+3&&c===Nn[a]&&(c&15)>1&&(u=c&240|Math.max(1,(c&15)-2)),u!==c&&(Mn[a]=u,(In+1&65535)===Ln&&(Mn[Pn[Ln]]=Nn[Pn[Ln]],Ln=Ln+1&65535),Pn[In]=a,Fn[In]=H,In=In+1&65535)}return c!==0&&c>>4<a}function Fo(e){for(;Ln!==In&&H-Fn[Ln]>bt;){let e=Pn[Ln];Mn[e]=Nn[e],Ln=Ln+1&65535}let t=no(),n=8*t+4,r=ga;ga=!1;for(let r=0;r<W.length;r++){let i=W[r];if(i.away)continue;let a=Po(i.x,i.y,i.z,n);if(r===0&&(ga=a),a)for(va-=e*60;va<=0;){va+=1;let e=ti,n=e&1?1:-1,r=Math.hypot(i.vx,i.vy)||1,a=i.vx/r,o=i.vy/r,s=(5+z(e*13+3)/255*7)*t*n;To(i.x-o*s-a*4*t,i.y+a*s-o*4*t,i.z+(z(e*5)/255-.5)*4*t,(1.8+z(e*7+1)/255*2.2)*t,-o*n*26-a*r*.35,a*n*26-o*r*.35,.55,.5+z(e*11+9)/255*.6,1)}}for(let e of Q)e.state!==2&&Po(e.j.x,e.j.y,e.j.z,n);if(q&&Po(q.x,q.y,q.z,n),ga&&!r&&G===Ot&&Gn>2.5){Ma(`cloud`);let e=W[0],n=Math.hypot(e.vx,e.vy)||1;for(let r=0;r<14;r++){let i=r/14*Math.PI*2,a=Math.cos(i)*34,o=Math.sin(i)*5*t;To(e.x+e.vx/n*6*t,e.y+e.vy/n*6*t,e.z+o,(2.6+z(r*7+ti)/255*2)*t,-e.vy/n*a+e.vx*.25,e.vx/n*a+e.vy*.25,.6,.7+z(r*11)/255*.5,1)}}_a+=((ga&&G===Ot?1:0)-_a)*(1-Math.exp(-e*(ga?9:4))),_a<.004&&(_a=0)}function Io(e,n){let r=Q[e],i=Fa(),a=e*37+(H*10|0)*3,o=i.yaw+(z(a+5)/255-.5)*(n?2:5.4),s=(n?360:640)+z(a+11)/255*260,c=r.j;if(c.x=i.x+Math.sin(o)*s,c.y=i.y-Math.cos(o)*s,c.z=Math.max($(c.x,c.y)+40,i.z+(z(a+17)/255-.5)*50),c.yaw=i.yaw+(z(a+23)/255-.5)*2.4,Sa){let e=Sa===`attack`,n=i.yaw+(e?Math.PI+(z(a+5)/255-.5)*.4:z(a+5)>127?.58:-.58),r=e?600:640;c.x=i.x+Math.sin(n)*r,c.y=i.y-Math.cos(n)*r,c.z=Math.max($(c.x,c.y)+40,i.z),c.yaw=i.yaw,c.vx=Math.sin(c.yaw)*t.speed,c.vy=-Math.cos(c.yaw)*t.speed}c.yawRate=0,c.roll=0,c.pitch=0,c.glass=!0,r.state=0,r.hp=ut,r.t=0,r.vz=0}function Lo(){let e=Sa===`calm`?0:Sa?1:R(Math.round(t.enemies),0,lt);for(;Q.length<e;){let e=An(0,0,0,0);e.foe=!0,Q.push({j:e,state:0,hp:ut,t:0,wob:Q.length*2.4+.7,vz:0,atk:!1,atkT:7+Q.length*4,burst:0,due:0,cool:1}),Io(Q.length-1,!0)}Q.length>e&&(Q.length=e),ya>=Q.length&&(ya=-1,ba=0);for(let e of qi)e.target>=Q.length&&(e.target=-1)}let Ro=()=>W[0];function zo(e){let n=no(),r=W[0];aa=99;for(let i of ra){if(!i.on)continue;i.t+=e;let a=Math.hypot(r.vx,r.vy,dr);i.s=Math.min(Math.max(t.speed*1.2,a)+170,i.s+260*e);let o=r.x-i.x,s=r.y-i.y,c=r.z-i.z,l=Math.hypot(o,s,c)||1;if(!i.lost&&G!==Ot&&(i.lost=!0),!i.lost){let a=R((i.fx*o+i.fy*s+i.fz*c)/l,-1,1),u=Math.acos(a),d=u<1e-4?1:Math.min(1,2.8*e/u);i.fx+=(o/l-i.fx)*d,i.fy+=(s/l-i.fy)*d,i.fz+=(c/l-i.fz)*d;let f=Math.hypot(i.fx,i.fy,i.fz)||1;i.fx/=f,i.fy/=f,i.fz/=f;let p=Math.max(50,i.s-(r.vx*o+r.vy*s+dr*c)/l),m=l/p;if(m<aa&&(aa=m,oa=Sn(Math.atan2(-o,s)-r.yaw)),l<7*n+p*e){let e=r.stunt>=0&&r.stunt<=mt,a=r.loop>=0&&r.loop<.3||fr&&Math.abs(lr)<1.9;if(e||a){i.lost=!0,i.lostT=0,sa++,Ma(`evade`);let e=Math.hypot(i.fx,i.fy)||1,a=-i.fy/e,o=i.fx/e,s=(i.x-r.x)*a+(i.y-r.y)*o>=0?1:-1;i.x=r.x-i.fx*17*n+a*s*12*n,i.y=r.y-i.fy*17*n+o*s*12*n,i.z=r.z+2.5*n,i.fz*=.3;let c=R(t.slowMo,0,3);c>.05&&(ca=c,Ma(`slowmo`)),ua=c+ht,da=i.from}else{i.on=!1,No(r.x,r.y,r.z,1.1),wa.struck++,Sa?Ma(`hit`):Bo(pt);continue}}}else if(i.lostT+=e,i.lostT>.7){i.on=!1,No(i.x,i.y,i.z,.9);continue}i.puff-=e,i.puff<=0&&(i.puff=.018,To(i.x-i.fx*3*n,i.y-i.fy*3*n,i.z-i.fz*3*n,(1.1+z(ti*7)/255*.8)*n,0,0,.6,1+z(ti*5)/255*.5,1)),i.x+=i.fx*i.s*e,i.y+=i.fy*i.s*e,i.z+=i.fz*i.s*e;let u=$(i.x,i.y);(i.z<=u+1||i.t>9)&&(i.on=!1,No(i.x,i.y,Math.max(i.z,u+1)))}}function Bo(e=1){if(G!==Ot||$i>0||e===1&&Qi<.14)return;let t=W[0];Zi-=e,Qi=0,K=Math.max(K,.4),Oi=Math.max(Oi,.12),Ma(`hit`);for(let e=0;e<4;e++)Eo(t.x,t.y,t.z,t.vx*.6+(z(e*31+ti)-128)*.4,t.vy*.6+(z(e*17+3)-128)*.4,18+z(e*7+1)*.2,4);Zi<=0&&Vo()}function Vo(){let e=W[0];No(e.x,e.y,e.z,1.4,`kill`),xa=0,Zi=dt,ca=0,ua=0,fa=0,Jo(),ta=!0}function Ho(e,t,n=!0){
  let r=Q[e];
  if(r.state!==0)return;
  let i=r.j;
  r.hp-=t;
  for(let t=0;t<3;t++)Eo(i.x,i.y,i.z,i.vx*.5+(z(t*31+e)-128)*.5,i.vy*.5+(z(t*17+3)-128)*.5,20+z(t*7+1)*.2,4);
  if(!(r.hp>0)){
    r.state=1,r.t=0,r.vz=12,i.glass=!1,n&&(xa++,wa.downed++),No(i.x,i.y,i.z,1.3,`kill`);
    for(let e=0;e<6;e++)Eo(i.x,i.y,i.z,i.vx*.4+(z(e*53+9)-128)*.6,i.vy*.4+(z(e*29+5)-128)*.6,30+z(e*13)*.3,e&1);
    ya===e&&(ya=-1,ba=0,_isTail=!1);
    _tailChimed===e&&(_tailChimed=-1);
    for(let t of qi)t.target===e&&!t.salvo&&!t.sure&&(t.target=-1)
  }
}
function Uo(e,t){
  let n=Q[e];
  if(n.state!==0)return-2;
  let r=W[0],i=n.j.x-r.x,a=n.j.y-r.y,o=(n.j.z-r.z)*.55,s=Math.hypot(i,a,o);
  if(s>t||s<1)return-2;
  let c=ko.fz*.55;
  return(i*ko.fx+a*ko.fy+o*c)/(s*Math.hypot(ko.fx,ko.fy,c))
}
function Wo(e){
  let n=no(),r=Fa();
  for(let i=0;i<Q.length;i++){
    let a=Q[i],o=a.j;
    if(a.state===2){a.t-=e,a.t<=0&&Io(i,!1);continue}
    if(a.state===1){
      a.vz-=90*e,o.vx*=Math.exp(-e*.35),o.vy*=Math.exp(-e*.35),o.x+=o.vx*e,o.y+=o.vy*e,o.z+=a.vz*e,o.pitch+=(-1.05-o.pitch)*(1-Math.exp(-e*1.5)),o.roll+=3.4*e,a.t-=e,a.t<=0&&(a.t=.028,To(o.x,o.y,o.z,2*n+1,0,0,.8,1.5,2),ti&1&&Eo(o.x,o.y,o.z,o.vx*.3,o.vy*.3,a.vz+14,4));
      let t=$(o.x,o.y);
      o.z<=t+1.5&&(No(o.x,o.y,t+1,1.6,jn[((o.y|0)&I)<<Ce|(o.x|0)&I]<4?`splash`:`explosion`),a.state=2,a.t=Sa?1.2:3+z(i*19+(H*10|0))/255*2.5);
      continue
    }
    let s=W[0],c=(Sa?Sa===`attack`:t.foeFire&&Gn>6)&&t.weapons&&G===Ot&&$i<=0&&!s.away,l=r.x-o.x,u=r.y-o.y,d=Math.hypot(l,u);
    if((!a.atk||d<460)&&(a.atkT-=e),!c)a.atk=!1;
    else if(Sa)a.atk=!0;
    else if(a.atkT<=0){
      let cnt=Q.filter(m=>m!==a&&m.atk&&m.state===0).length;
      a.atk=!a.atk&&cnt<2,a.atkT=(a.atk?11:4)+z(i*31+(H*10|0))/255*5
    }
    let f=Sn(Math.atan2(l,-u)-o.yaw),p=.5*Math.sin(H*.23+a.wob)+.3*Math.sin(H*.61+a.wob*2.1),m=t.speed*.82,g=9,_=d/ft,v=s.x+s.vx*_-o.x,y=s.y+s.vy*_-o.y;
    if(a.atk){
      let ang=Sn(Math.atan2(v,-y)-o.yaw);
      g=Math.abs(ang),p=d<80?f>0?-1.1:1.1:R(ang*1.8,-1.1,1.1);
      let spd=Math.hypot(s.vx,s.vy);
      m=d>480?Math.max(t.speed*1.5,spd*1.9):d>170?Math.max(t.speed,spd*1.12):spd*.92,
      Sa&&(m=d>480?Math.max(t.speed*1.5,spd*1.9):d>380?spd*1.05:spd*.8)
    }else if(Sa===`target`){
      let sy=Math.sin(r.yaw),cy=-Math.cos(r.yaw),fw=-(l*sy+u*cy),lat=l*cy-u*sy,alat=Math.abs(lat),spd=Math.max(t.speed*.7,Math.hypot(s.vx,s.vy));
      if(fw>130&&fw<640&&alat<fw*1.1)p=R(Sn(r.yaw-R(lat/420,-.35,.35)-o.yaw)*.7,-.45,.45)+.12*Math.sin(H*.5+a.wob),m=spd*R(1+(300-fw)/420,.75,1.25);
      else{
        let ahead=Math.max(fw,300)+240;
        p=R(Sn(Math.atan2(r.x+sy*ahead-o.x,-(r.y+cy*ahead-o.y))-o.yaw)*1.8,-1.3,1.3),m=spd*(fw>640?.6:fw<200?2.2:1.4)
      }
    }else d>700?(p=R(f*1.3,-.9,.9),m=Math.max(m,Math.hypot(s.vx,s.vy)*1.5)):d<130&&Math.abs(f)<2.4&&(p=f>0?-.9:.9);
    (ya===i&&ba>=St||qi.some(m2=>m2.on&&m2.target===i))&&Sa!==`target`&&(p+=.75*Math.sign(Math.sin(H*1.9+a.wob))),
    o.yawRate+=(p-o.yawRate)*(1-Math.exp(-e*2.2)),o.yaw+=o.yawRate*e,o.roll+=(R(o.yawRate/.9,-1.2,1.2)*.9-o.roll)*(1-Math.exp(-e*4));
    let x=Math.hypot(o.vx,o.vy)||m,S=x+(m-x)*(1-Math.exp(-e*1.2));
    o.vx=Math.sin(o.yaw)*S,o.vy=-Math.cos(o.yaw)*S,o.x+=o.vx*e,o.y+=o.vy*e;
    let C=a.atk||Sa?s.z:r.z+26*Math.sin(H*.31+a.wob),w=R((Math.max($(o.x+o.vx*.8,o.y+o.vy*.8)+30,$(o.x,o.y)+22,C)-o.z)*(1-Math.exp(-e*1.2)),-(a.atk?70:34)*e,(a.atk?80:46)*e);
    if(o.z+=w,o.pitch+=(R(w/Math.max(e,1e-4)/S,-.5,.5)-o.pitch)*(1-Math.exp(-e*3)),a.atk&&c&&ia<=0&&d>250&&d<640&&g<.3&&!ra.some(m2=>m2.on)){
      let ms=ra[0],spd=Math.hypot(o.vx,o.vy)||1;
      ms.on=!0,ms.from=i,ms.lost=!1,ms.t=0,ms.lostT=0,ms.puff=0,ms.x=o.x+o.vx/spd*8*n,ms.y=o.y+o.vy/spd*8*n,ms.z=o.z-3*n,ms.fx=o.vx/spd,ms.fy=o.vy/spd,ms.fz=0,ms.s=spd,ia=Sa?5:11+z(i*23+(H*10|0))/255*8,Ma(`foeMissile`)
    }
  }
  ea*=Math.exp(-e*9);
  {
    let coreXY=4.2*n,coreZ=2.3*n,foeXY=6.8*n,foeZ=4.2*n,gzXY=17.5*n,gzZ=9.5*n,r=W[0];
    for(let idx=0;idx<Q.length;idx++){
      let foe=Q[idx];
      foe._gcd>0&&(foe._gcd-=e);
      if(foe.state===0){
        for(let k=idx+1;k<Q.length;k++){
          let o2=Q[k];
          if(!(o2.state!==0||Math.abs(foe.j.z-o2.j.z)>foeZ||Math.hypot(foe.j.x-o2.j.x,foe.j.y-o2.j.y)>foeXY)){
            Ho(idx,99,!1),Ho(k,99,!1);break
          }
        }
        if(foe.state===0&&G===Ot&&$i<=0&&Gn>3&&!r.away){
          let dz=Math.abs(foe.j.z-r.z),dxy=Math.hypot(foe.j.x-r.x,foe.j.y-r.y),
              evasive=r.stunt>=0||r.loop>=0||fr||Math.abs(eo(r))>.72;
          if(!evasive&&t.crash&&!Sa&&dz<coreZ&&dxy<coreXY){
            Ho(idx,99,!1),Vo();break
          }
          if(dxy<gzXY&&dz<gzZ&&!(foe._gcd>0)){
            foe._gcd=2.8;
            _gzHeal=Zi<dt;
            _gzHeal&&(Zi=Math.min(dt,Zi+1));
            _gzCnt++;
            K=Math.max(K,.34);_i=Math.max(_i,.78);
            Ma(`graze`);
            let mx=(r.x+foe.j.x)*.5,my=(r.y+foe.j.y)*.5,mz=(r.z+foe.j.z)*.5,ori=ys(r);
            for(let p=0;p<12;p++){
              let ang=p/12*Math.PI*2,ca2=Math.cos(ang)*42,sa2=Math.sin(ang)*42;
              To(mx,my,mz,(2.1+(p&1)*.8)*n,ori.rx*ca2+ori.ux*sa2+r.vx*.2,ori.ry*ca2+ori.uy*sa2+r.vy*.2,.72,.65+(p%3)*.18,1)
            }
          }
        }
      }
    }
  }
  if(ia>0&&G===Ot&&$i<=0&&(ia-=e),zo(e),G===Ot?$i>0&&($i-=e):$i=5,Qi+=e,Qi>6&&Zi<dt&&(Zi=Math.min(dt,Zi+e/3)),
     G===Ot&&Zi<=dt/2&&(na-=e,na<=0&&(na=Zi<=1.5?.03:.07,To(Ro().x,Ro().y,Ro().z,1.4*n+.6,0,0,Zi<=1.5?.7:.45,1.1,2))),
     !Oo()){
    ya=-1,ba=0,_isTail=!1,_tailChimed=-1
  }else{
    Ao(0,0,0);
    let keep=ya>=0&&ya<Q.length&&Q[ya].state===0&&ba>=St&&Uo(ya,1360)>=Math.cos(1.24);
    if(!keep){
      let best=-1,bestSc=-9,me=W[0],minC=Math.cos(.92);
      for(let idx=0;idx<Q.length;idx++){
        if(Q[idx].state!==0)continue;
        let cs=Uo(idx,1220);
        if(cs<=minC)continue;
        let d=Math.hypot(Q[idx].j.x-me.x,Q[idx].j.y-me.y),tail=_isTailAspect(idx),
            sc=cs-d*15e-5+(idx===ya?.09:0)+(tail?.18:0);
        if(sc>bestSc){bestSc=sc;best=idx}
      }
      best!==ya&&(ya=best,ba=0,_tailChimed=-1)
    }
    if(ya>=0){
      _isTail=_isTailAspect(ya);
      ba=Math.min(St+.2,ba+e*(_isTail?9.6:3.3));
      if(_isTail&&ba>=St&&_tailChimed!==ya){_tailChimed=ya;Ma(`tailLock`)}
    }else _isTail=!1
  }
}
function Go(e){
  let n=no();
  if(Yi>0&&(Yi-=e),Gi>0&&(Gi=Math.max(0,Gi-e*14)),Ki>0&&(Ki=Math.max(0,Ki-e*14)),zi>0&&(zi-=e,zi<=0&&(zi=0,Ri=so(),Ma(`reload`))),Vi>0&&(Vi-=e,Vi<=0&&(Vi=0,Bi=co(),Ma(`reload`))),fo()){
    let t=W[0];
    for(Ui-=e;Ui<=0&&zi<=0;){
      Ui+=1/qe,Ao(Wi*Je,Ye,Xe);
      let e=Pi*We,r=Pi*7+(H*60|0),i=-Wi*Je*n*Ge/Ze;
      Z[e]=ko.x,Z[e+1]=ko.y,Z[e+2]=ko.z,Z[e+3]=ko.fx*Ge+ko.rx*i+t.vx+(z(r*13)-128)*.05,Z[e+4]=ko.fy*Ge+ko.ry*i+t.vy+(z(r*29)-128)*.05,Z[e+5]=ko.fz*Ge+ko.rz*i+dr+(z(r*43)-128)*.05,Z[e+6]=H,Z[e+7]=0,Pi=(Pi+1)%Ue,wa.rounds++,so()>0&&--Ri<=0&&(Ri=0,zi=lo(),zi<=0?Ri=so():Ma(`empty`));
      let a=Ii*et,o=Wi*(22+z(r*17)/255*30);
      Fi[a]=ko.x-ko.fx*2*n,Fi[a+1]=ko.y-ko.fy*2*n,Fi[a+2]=ko.z-.5*n,Fi[a+3]=t.vx*.86+ko.rx*o,Fi[a+4]=t.vy*.86+ko.ry*o,Fi[a+5]=dr*.8+10-z(r*31)/255*26,Fi[a+6]=H,Ii=(Ii+1)%$e,Wi>0?Ki=1:Gi=1,Wi=-Wi
    }
  }else Ui=0;
  for(let t=0;t<Ue;t++){
    let r=t*We,i=H-Z[r+6];
    if(i<0||i>Ke)continue;
    if(Z[r]+=Z[r+3]*e,Z[r+1]+=Z[r+4]*e,Z[r+2]+=Z[r+5]*e,Z[r+7]===1){
      let me=W[0],rad=7*n+2;
      if(G===Ot&&!me.away&&Math.abs(Z[r]-me.x)<rad&&Math.abs(Z[r+1]-me.y)<rad&&Math.abs(Z[r+2]-me.z)<rad*.8&&me.stunt<0){
        Z[r+6]=-1e9,Bo();continue
      }
    }
    let hit=!1;
    for(let idx=0;idx<Q.length&&!hit&&Z[r+7]===0;idx++){
      let foe=Q[idx];
      if(foe.state!==0)continue;
      let rad=9*n+2;
      Math.abs(Z[r]-foe.j.x)<rad&&Math.abs(Z[r+1]-foe.j.y)<rad&&Math.abs(Z[r+2]-foe.j.z)<rad*.8&&(Ho(idx,1),hit=!0)
    }
    if(hit){Z[r+6]=-1e9;continue}
    let o=((Z[r+1]|0)&I)<<Ce|(Z[r]|0)&I;
    Z[r+2]<=yn[o]&&(To(Z[r],Z[r+1],yn[o]+1,(1.2+z(t*7)/255)*n,0,0,jn[o]<4?.7:.5,.45,+(jn[o]<4)),Z[r+6]=-1e9)
  }
  for(let t=0;t<$e;t++){
    let r=t*et,i=H-Fi[r+6];
    if(i<0||i>tt)continue;
    Fi[r+5]-=120*e,Fi[r+3]*=Math.exp(-e*.9),Fi[r+4]*=Math.exp(-e*.9),Fi[r]+=Fi[r+3]*e,Fi[r+1]+=Fi[r+4]*e,Fi[r+2]+=Fi[r+5]*e;
    let a=((Fi[r+1]|0)&I)<<Ce|(Fi[r]|0)&I;
    Fi[r+2]<=yn[a]&&(jn[a]<4&&To(Fi[r],Fi[r+1],yn[a]+1,.8*n+.4,0,0,.6,.35,1),Fi[r+6]=-1e9)
  }
  for(let r of qi){
    if(!r.on)continue;
    r.t+=e;
    let i=r.t-r.ign;
    if(i<0)r.drop-=65*e;
    else{
      if(!r.lit){
        r.lit=!0,Ma(`missile`);
        for(let p=0;p<4;p++)To(r.x-r.fx*3*n,r.y-r.fy*3*n,r.z-r.fz*3*n,(2+p*.7)*n,(z(p*13+ti)-128)*.1,(z(p*29+ti)-128)*.1,.7,1+p*.2,1)
      }
      let burnDur=r.sure?9:at+(r.salvo?1.2:.7),
          a=R(i/(r.sure?it*.4:it*.72),0,1),
          topSpd=t.speed+st+(r.sure?145:r.salvo||r.grade>=2?85:45),
          accMul=r.sure?1.75:r.salvo||r.grade>=2?1.35:1.18;
      i<burnDur?r.s=Math.min(topSpd,r.s+ot*accMul*a*a*(3-2*a)*e):r.s*=Math.exp(-e*.22);
      r.drop*=Math.exp(-e*5);
      let s=r.target>=0&&r.target<Q.length?Q[r.target]:null;
      if((!s||s.state!==0)&&(r.salvo||r.sure)){
        let best=-1,bestD=560;
        for(let k=0;k<Q.length;k++){
          if(Q[k].state!==0)continue;
          let dx=Q[k].j.x-r.x,dy=Q[k].j.y-r.y,dz=Q[k].j.z-r.z,dd=Math.hypot(dx,dy,dz);
          if(dd<bestD&&(dx*r.fx+dy*r.fy+dz*r.fz)/Math.max(1,dd)>.1){bestD=dd;best=k}
        }
        r.target=best;
        s=best>=0?Q[best]:null
      }
      if(s&&s.state===0){
        let tx=s.j.x-r.x,ty=s.j.y-r.y,tz=s.j.z-r.z,l=Math.hypot(tx,ty,tz),
            lead=Math.min(1.15,l/Math.max(80,r.s)),
            dx=tx+s.j.vx*lead,dy=ty+s.j.vy*lead,p=Math.hypot(dx,dy,tz)||1,
            m=R((r.fx*dx+r.fy*dy+r.fz*tz)/p,-1,1),h=Math.acos(m),
            g=r.sure?1.4+11.5*R((i-.14)/.42,0,1)
              :r.salvo?1.05+7.3*R((i-.09)/.26,0,1)
              :r.grade>=3?2.4+6.6*R(i/.2,0,1)
              :r.grade===2?1.6+5.4*R(i/.25,0,1)
              :1.2+3.5*R(i/.3,0,1),
            turn=h<1e-4?1:Math.min(1,g*e/h);
        r.fx+=(dx/p-r.fx)*turn,r.fy+=(dy/p-r.fy)*turn,r.fz+=(tz/p-r.fz)*turn;
        let v=Math.hypot(r.fx,r.fy,r.fz)||1;
        r.fx/=v,r.fy/=v,r.fz/=v;
        if(l<10.5*n+r.s*e){
          r.on=!1;
          let chain=(r.sure||r.salvo)&&qi.some(m2=>m2!==r&&m2.on&&(m2.sure||m2.salvo)&&m2.target===r.target);
          chain?(No(s.j.x,s.j.y,s.j.z,.85),Ho(r.target,0)):Ho(r.target,99);
          continue
        }
      }else r.target>=0&&(r.target=-1);
      r.puff-=e;
      r.puff<=0&&i<burnDur&&(r.puff=.015,To(r.x-r.fx*3*n,r.y-r.fy*3*n,r.z-r.fz*3*n,(1.15+z(ti*7)/255*.85)*n,0,0,.64,1.15+z(ti*5)/255*.5,1))
    }
    r.x+=r.fx*r.s*e,r.y+=r.fy*r.s*e,r.z+=(r.fz*r.s+r.drop)*e;
    let a=$(r.x,r.y);
    (r.z<=a+1||r.t>(r.target>=0?r.sure?8:6.4:3.6))&&(r.on=!1,No(r.x,r.y,Math.max(r.z,a+1)))
  }
  for(let t of Xi)t.on&&(t.t+=e,!t.wet&&t.t<.9&&(t.t*30|0)%3==0&&To(t.x+(z(ti*13)-128)*.04,t.y+(z(ti*29)-128)*.04,t.z+2,2.4*no()+1.5,0,0,.6,1.6,2),t.t>1.5&&(t.on=!1))
}
function Ko(e){if(e.away)return 0;let n=((e.y|0)&I)<<Ce|(e.x|0)&I;return jn[n]>=4?0:R((Et-(e.z-yn[n]))/17,0,1)*R(Math.hypot(e.vx,e.vy)/50,0,1)*R(t.wake,0,2)}function qo(e){let t=no(),n=0,r=0;for(let i=0;i<W.length;i++){let a=W[i],o=Ko(a);if(i===0&&(n=o,r=Math.hypot(a.vx,a.vy)*e),o<.03)continue;let s=Math.hypot(a.vx,a.vy)||1,c=a.vx/s,l=a.vy/s;for(ka-=e*(40+70*o);ka<=0;){ka+=1;let e=ti,n=e&1?1:-1,r=(20+z(e*13+3)/255*90)*n,i=(4+z(e*29+7)/255*12)*t;To(a.x-c*i-l*r*.03,a.y-l*i+c*r*.03,yn[((a.y-l*i|0)&I)<<Ce|(a.x-c*i|0)&I]+1+z(e*3+11)/255*3*t,(1.4+z(e*7+1)/255*2)*t*(.7+.5*o),-l*r-c*s*.25,c*r-l*s*.25,.62*o,.5+z(e*5+9)/255*.6,1)}}if(n>=.03&&(Oa-=r,Oa<=0)){Oa=2.4;let e=W[0],r=Math.hypot(e.vx,e.vy)||1,i=Da*Tt;Ea[i]=e.x-e.vx/r*6*t,Ea[i+1]=e.y-e.vy/r*6*t,Ea[i+2]=H,Ea[i+3]=n,Ea[i+4]=-e.vy/r,Ea[i+5]=e.vx/r,Da=(Da+1)%wt}Aa+=(n-Aa)*(1-Math.exp(-e*6)),Aa<.002&&(Aa=0)}function Jo(){let e=W[0];uo(),G=kt,ui=0,di=0,fi=e.yaw,Ma(`eject`),wo(e),J.x=ji.x,J.y=ji.y,J.z=ji.z,J.vx=e.vx*.5,J.vy=e.vy*.5,J.vz=118,J.swing=0,J.swingV=0,Y.on=!1,Y.free=!1,Eo(ji.x,ji.y,ji.z+2,e.vx*.3,e.vy*.3,76,2),e.glass=!1,e.lid=0,q=e,ki=Math.min(sr,-34),ta=!1;let t=An(e.x+F*2,e.y,e.z,e.yaw);t.away=!0,t.lid=1,W[0]=t,tr=0,_i=0,vi=0,fr=!1,lr=0,ur=0,Si=0,Do()}function Yo(){G=At,di=ui,Y.on=!0,Y.free=!1,Y.open=0,Y.t=0,J.swingV=2.6,mi=ui+Pt,Ma(`chute`),Eo(J.x,J.y,J.z-2,J.vx*.8,J.vy*.8,J.vz-24,3)}let Xo=()=>((w[2]-C[2])*zt+Lt*Rt)*no();function Zo(){G=jt,di=ui,wo(W[0]),xi=J.z-ji.z,Y.free=!0,Y.t=0,Y.x=J.x,Y.y=J.y,Y.z=J.z+Xo(),Y.vx=J.vx,Y.vy=J.vy,Y.vz=4}let Qo=()=>Math.max(25,t.speed*.5);function $o(e){let n=(Math.max(t.speed*1.15,Qo()+20)-Qo())/(Pt*Pt);return(Qo()-Nt)*e+n*e*e*e/3}function es(e,n,r,i,a){Mi.on=!0,Mi.wet=jn[((n|0)&I)<<Ce|(e|0)&I]<4,Ma(Mi.wet?`splash`:`explosion`),Mi.t=0,Mi.x=e,Mi.y=n,Mi.z=r,Mi.puff=0,K=1,Oi=1,q=null;for(let t=0;t<14;t++){let o=z(t*37+11)/255*Math.PI*2,s=16+z(t*53+5)/255*60;Eo(e,n,r+2,Math.sin(o)*s+i*.3,-Math.cos(o)*s+a*.3,46+z(t*71+3)/255*110,+(t%3==0))}let o=Math.round(30*R(t.flash,0,1));for(let t=0;t<o;t++){let o=z(t*59+17)/255*Math.PI*2,s=20+z(t*31+9)/255*110;Eo(e,n,r+3,Math.sin(o)*s+i*.4,-Math.cos(o)*s+a*.4,70+z(t*43+21)/255*150,4)}}function ts(e){if(K>0&&(K*=Math.exp(-e*4.5),K<.02&&(K=0)),Oi>0&&(Oi*=Math.exp(-e*9),Oi<.01&&(Oi=0)),q){ki-=70*e,q.x+=q.vx*e,q.y+=q.vy*e,q.z+=ki*e,q.pitch+=(-.95-q.pitch)*(1-Math.exp(-e*2.6)),q.roll+=(ta?3:1.3)*e,ta&&(H*40|0)%2==0&&(To(q.x,q.y,q.z,2*no()+1,0,0,.8,1.4,2),ti%3==0&&Eo(q.x,q.y,q.z,q.vx*.3,q.vy*.3,ki+16,4));let t=$(q.x,q.y);q.z<=t+1.5&&es(q.x,q.y,t,q.vx,q.vy)}if(Mi.on){if(Mi.t+=e,Mi.puff-=e,Mi.t<5&&Mi.puff<=0){Mi.puff=.045+Mi.t*.022;let e=ti;To(Mi.x+(z(e*13+1)-128)*.05,Mi.y+(z(e*29+7)-128)*.05,Mi.z+2,3+z(e*7)/255*3,(z(e*17+3)-128)*.03,(z(e*19+9)-128)*.03,Mi.wet?.5:.82,2.2+z(e*5)/255*1.4,Mi.wet?1:2)}Mi.t>7&&(Mi.on=!1)}for(let t=0;t<Ve;t++){let n=t*He;if(X[n+6]<0)continue;X[n+5]-=150*e,X[n]+=X[n+3]*e,X[n+1]+=X[n+4]*e,X[n+2]+=X[n+5]*e;let r=H-X[n+6];X[n+7]===1&&(r*30|0)%2==0&&To(X[n],X[n+1],X[n+2],1.1,0,0,.5,.5,2);let i=X[n+7]===4?.7+z(t*67+5)/255*.9:4,a=r>.15&&X[n+2]<=$(X[n],X[n+1]);a&&X[n+7]!==4&&jn[((X[n+1]|0)&I)<<Ce|(X[n]|0)&I]<4&&(To(X[n],X[n+1],X[n+2]+1,1.6*no()+.8,0,0,.75,.55,1),To(X[n],X[n+1],X[n+2]+4,1.1*no()+.5,0,0,.6,.4,1)),(r>i||a)&&(X[n+6]=-1)}if(Y.on&&Y.free){Y.t+=e;let t=Math.sin(fi),n=-Math.cos(fi),r=1-Math.exp(-e*.9);Y.vx+=(-t*8+-n*15-Y.vx)*r,Y.vy+=(-n*8+t*15-Y.vy)*r,Y.vz+=(10-Y.t*4.5-Y.vz)*(1-Math.exp(-e*1.6)),Y.x+=Y.vx*e,Y.y+=Y.vy*e,Y.z+=Y.vz*e,Y.t>5.2&&(Y.on=!1)}}function ns(e){ui+=e;let n=no(),r=Math.sin(fi),i=-Math.cos(fi),a=W[0];if(G===kt){let t=ui<.26;J.vz+=(t?70:-215)*e;let a=1-Math.exp(-e*1.5);if(J.vx+=(r*Nt-J.vx)*a,J.vy+=(i*Nt-J.vy)*a,J.x+=J.vx*e,J.y+=J.vy*e,J.z+=J.vz*e,ui<.46){let e=ti;To(J.x,J.y,J.z-4*n,(1.5+z(e*7+1)/255*1.3)*n,(z(e*11)-128)*.04,(z(e*23)-128)*.04,.78,.8+z(e*3)/255*.6,1)}!t&&J.vz<30&&Yo()}else{let o=mi-ui;o<=1.7&&o+e>1.7&&Ma(`flyby`),o<=2.3&&o+e>2.3&&Ma(`radioIn`);let s=G===At,c=1-Math.exp(-e*2);if(o>0&&(J.vx+=(r*Nt-J.vx)*c,J.vy+=(i*Nt-J.vy)*c,J.x+=J.vx*e,J.y+=J.vy*e),s){let t=$(J.x+r*30,J.y+i*30),a=J.z>t+44*n+16?-15:8;J.vz+=(a-J.vz)*(1-Math.exp(-e*3.5)),J.z+=J.vz*e,hi=J.z,Y.open=Math.min(1,Y.open+e/.55),J.swingV+=(-J.swing*16-J.swingV*1.1)*e,J.swing+=J.swingV*e}else hi+=J.vz*e,J.swing*=Math.exp(-e*9);let l=a.away,u=a.x,d=a.y,f=a.z;if(a.away=!1,a.yaw=fi,a.yawRate=0,a.roll=0,o>0){let t=R(o/1.6,0,1);a.pitch=.13*t*t*(3-2*t),wo(a);let c=ji.x-a.x,p=ji.y-a.y,m=ji.z-a.z,h=$o(o),g=(10+30*R(o/Pt,0,1)**1.5)*n;if(a.x=J.x-r*h-c,a.y=J.y-i*h-p,a.z=hi-g-m,l?(a.trailLen=0,a.lastTrailX=a.x,a.lastTrailY=a.y,a.vx=r*(Nt+($o(o+.01)-h)/.01),a.vy=i*(Nt+($o(o+.01)-h)/.01),gi=J.vz):e>0&&(a.vx=(a.x-u)/e,a.vy=(a.y-d)/e,gi=(a.z-f)/e),pi=Math.hypot(a.vx,a.vy),s&&o<=Ft&&Zo(),G===jt){wo(a);let e=R(1-o/Ft,0,1);J.z=ji.z+xi*(1-e*e)}}else{G===jt&&(G=Mt,di=ui,Ma(`seat`));let n=ui-di;n>=.4&&n-e<.4&&Ma(`radioOut`);let o=R(n/.5,0,1);pi+=(t.speed-pi)*(1-Math.exp(-e*1.5*o*o*(3-2*o))),a.vx=r*pi,a.vy=i*pi,a.x+=a.vx*e,a.y+=a.vy*e,gi*=Math.exp(-e*5),a.z+=gi*e,a.pitch+=(0-a.pitch)*(1-Math.exp(-e*6)),wo(a),J.x=ji.x,J.y=ji.y,J.z=ji.z,J.vx=a.vx,J.vy=a.vy;let s=R((n-.12)/.6,0,1);s>0&&a.lid===1&&Ma(`canopy`),a.lid=s>0?Math.min(.999,1-s*s*(3-2*s)):1,s>=1&&(a.lid=0,G=Ot,wi=pi/Math.max(1,t.speed),_i=1,sr=0,cr=0,ci=0,Ci=1.4,Ma(`kick`))}let p=R(1-o/It,0,1);vi=p*p*(3-2*p)}Do()}function rs(e,t,n,r,i,a){e<0&&(e=0),t<0&&(t=0),n>B&&(n=B),r>V&&(r=V);for(let o=t;o<r;o++){let t=o*B+e;for(let r=e;r<n;r++,t++)yr[t]>=a-1&&(Hn[t]=i)}}function is(e,t,n,r,i,a,o){if(n<.5||a<=0)return;let s=Math.max(0,Math.floor(e-n)),c=Math.min(B-1,Math.ceil(e+n)),l=Math.max(0,Math.floor(t-n)),u=Math.min(V-1,Math.ceil(t+n)),d=1/(n*n);for(let n=l;n<=u;n++)for(let l=s;l<=c;l++){let s=((l-e)*(l-e)+(n-t)*(n-t))*d;if(s>1)continue;let c=n*B+l;yr[c]<i-1||o&&s>.6&&rn[(n&3)<<2|l&3]<(s-.6)*40||(Hn[c]=a>=256?r:an(Hn[c],r,a))}}function as(e,t,n,r,i,a,o){let s=Math.max(1,Math.ceil(Math.max(Math.abs(n-e),Math.abs(r-t))));for(let c=0;c<=s;c++){let l=Math.round(e+(n-e)*c/s),u=Math.round(t+(r-t)*c/s);if(l<0||u<0||l>=B||u>=V)continue;let d=u*B+l;yr[d]>=a-1&&(Hn[d]=o>=256?i:an(Hn[d],i,o))}}let os=new Float64Array(9),ss=[0,0,1],cs=[ne,E,ee];function ls(e,t,n,r){let i=Math.sin(t),a=Math.cos(t),o=Math.cos(n),s=Math.sin(n),c=Math.max(.32/Fs,e),l=Math.cos(r),u=Math.sin(r),d=-ye,f=-be;for(let e=0;e<3;e++){let t=e===0?a:e===1?i*o:-i*s,n=e===0?i:e===1?-a*o:a*s,r=e===0?0:e===1?s:o,p=-(t*Qr+n*Zr),m=Fs*c*(t*Zr-n*Qr),h=-Fs*c*(r+qr*p);os[e*3]=m*l-h*u,os[e*3+1]=m*u+h*l,os[e*3+2]=c*p,ss[e]=t*d+n*f+r*1.1}return Fs*c}function us(e,t,n,r,i,a,o){let s=1-(1-r)*(1-r),c=r<1?Math.sin(r*Math.PI)*.1:0,l=12.5*(.2+.8*s)*(1+c)*n,u=9.5*(1.55-.55*s)*n,d=Math.cos(i),f=Math.sin(i),p=Math.max(l,u)+2*n,m=Math.max(0,Math.floor(e-p)),h=Math.min(B-1,Math.ceil(e+p)),g=Math.max(0,Math.floor(t-p)),_=Math.min(V-1,Math.ceil(t+p)),v=1.3*n;for(let r=g;r<=_;r++)for(let i=m;i<=h;i++){let s=i-e,c=r-t,p=d*s+f*c,m=-f*s+d*c;if(m<-u||m>v)continue;let h=m<0?l*Math.sqrt(1-m/u*(m/u)):l,g=Math.abs(p);if(g>h)continue;let _=(Math.asin(R(p/(h+.001),-1,1))/Math.PI+.5)*8,y=Math.min(7,Math.floor(_)),b=_-y;if(m>Math.sin(b*Math.PI)*v-.3*n)continue;let x=r*B+i;if(yr[x]<o-1)continue;let S=m>-u*.3,C=_>5.6,w;w=g>h-1||m<-u+1?E[18]:b<.09&&y>0?y%2==0?E[19]:sn[2]:y%2==0?S||C?E[19]:m<-u*.72?E[21]:E[20]:S||C?sn[1]:sn[0],Hn[x]=a>=256?w:an(Hn[x],w,a)}}function ds(){let e=no();if(Mi.on&&Ls(Mi.x,Mi.y,Mi.z)){let e=Fs,t=Ns,n=Ps,r=Is-4,i=Mi.t;if(i<1.4){let a=74*(1-Math.exp(-i*2.4))*e,o=a*R(Math.abs(qr),.12,1),s=Math.max(24,Math.round(a*2.4)),c=Math.round(256*(1-i/1.4)),l=Mi.wet?cn[0]:ln;for(let e=0;e<s;e++){if(z(e*7+(i*20|0))<70)continue;let u=e/s*Math.PI*2,d=Math.round(t+Math.cos(u)*a),f=Math.round(n-Math.sin(u)*o);if(d<0||f<0||d>=B-1||f>=V)continue;let p=f*B+d;yr[p]<r-6||(Hn[p]=an(Hn[p],l,c),Hn[p+1]=an(Hn[p+1],l,c))}}if(Mi.wet&&i<1.2)for(let a=0;a<9;a++){let o=Math.sin(Math.PI*Math.min(1,i/(.8+z(a*19+3)/255*.4)))*(16+z(a*43+1)/255*26),s=(z(a*13+9)/255-.5)*30;is(t+s*e,n-o*e,(2.2+z(a*5+2)/255*2.6)*e,cn[a&1],r,256,!0),is(t+s*e,n-o*.5*e,2.4*e,cn[1],r,200,!0)}i<.09&&is(t,n-5*e,(8+i*90)*e,on[0],r,256,!0);let a=Mi.wet?.7:1;for(let o=0;o<10;o++){let s=(i-z(o*31+7)/255*.24)/(.75+z(o*17+3)/255*.55);if(s<=0||s>=1)continue;let c=(z(o*13+1)/255-.5)*24,l=z(o*29+5)/255*9+s*26,u=(5+z(o*41+9)/255*7)*(.35+.65*(1-(1-s)*(1-s)*(1-s)))*a*e,d=s<.62?256:Math.round(256*(1-(s-.62)/.38));is(t+c*e,n-l*e,u,s<.12?on[1]:s<.34?on[2]:s<.62?on[3]:on[4],r,d,!0),s<.42&&is(t+c*e,n-l*e,u*.56,s<.2?on[0]:on[1],r,256,!0)}}for(let t=0;t<Ve;t++){let n=t*He;if(X[n+6]<0||!Ls(X[n],X[n+1],X[n+2]))continue;let r=X[n+7],i=Math.max(1,Fs*e),a=(H-X[n+6])*9+t|0,o=Math.round(Ns),s=Math.round(Ps);if(r===2){let e=Math.round((a&1?2:4)*i),t=Math.round((a&1?4:2)*i);rs(o-(e>>1),s-(t>>1),o-(e>>1)+e,s-(t>>1)+t,E[36],Is),rs(o-(e>>1),s-(t>>1),o-(e>>1)+Math.max(1,Math.round(i)),s-(t>>1)+Math.max(1,Math.round(i)),E[38],Is)}else if(r===3){let t=ls(e*zt,fi+(H-X[n+6])*1.3,.5+(H-X[n+6])*5.5,0);_.begin(Ns,Ps,g.reach*t),_.add(g,os,Ns,Ps,0,ss),_.end(Hn,yr,B,V,Is,cs,j,1.6*t/Fs)}else if(r===4){let e=(H-X[n+6])/(.7+z(t*67+5)/255*.9),r=on[e<.3?0:e<.7?1:2],a=Math.max(1,Math.round(.7*i));rs(o-(a>>1),s-(a>>1),o-(a>>1)+a,s-(a>>1)+a,r,Is),Ls(X[n]-X[n+3]*.03,X[n+1]-X[n+4]*.03,X[n+2]-X[n+5]*.03)&&as(o,s,Ns,Ps,on[2],Is,200)}else{let e=Math.max(1,Math.round((1+t%3*.6)*i));rs(o-(e>>1),s-(e>>1),o-(e>>1)+e,s-(e>>1)+e,r===1?on[1+(a&1)]:E[1+t%4],Is)}}}function fs(){let e=no();for(let e of Xi){if(!e.on||!Ls(e.x,e.y,e.z))continue;let t=Fs,n=Ns,r=Ps,i=Is-3,a=e.t;if(e.wet){if(a<1.3){let o=40*e.size*(1-Math.exp(-a*2.6))*t,s=o*R(Math.abs(qr),.12,1),c=Math.max(20,Math.round(o*2.4)),l=Math.round(256*(1-a/1.3));for(let e=0;e<c;e++){if(z(e*7+(a*20|0))<70)continue;let t=e/c*Math.PI*2,u=Math.round(n+Math.cos(t)*o),d=Math.round(r-Math.sin(t)*s);if(u<0||d<0||u>=B-1||d>=V)continue;let f=d*B+u;yr[f]<i-6||(Hn[f]=an(Hn[f],cn[0],l),Hn[f+1]=an(Hn[f+1],cn[0],l))}}for(let o=0;o<9;o++){let s=.7+z(o*19+3)/255*.5;if(a>=s)continue;let c=Math.sin(a/s*Math.PI)*(10+z(o*43+1)/255*22)*e.size,l=(z(o*13+9)/255-.5)*22*e.size;is(n+l*t,r-c*t,(1.8+z(o*5+2)/255*2.2)*t*e.size,cn[o&1],i,256,!0),is(n+l*t,r-c*.5*t,2*t*e.size,cn[1],i,200,!0)}}a<.07&&is(n,r,(5+a*70)*t*e.size,on[0],i,256,!0);for(let o=0;o<6;o++){let s=(a-z(o*31+7)/255*.12)/(.5+z(o*17+3)/255*.4);if(s<=0||s>=1)continue;let c=(z(o*13+1)/255-.5)*13*e.size,l=((z(o*29+5)/255-.3)*8+s*10)*e.size,u=(3+z(o*41+9)/255*4.5)*(.35+.65*(1-(1-s)*(1-s)*(1-s)))*t*e.size,d=s<.6?256:Math.round(256*(1-(s-.6)/.4)),f=e.wet&&s>.3?cn[o&1]:s<.14?on[1]:s<.36?on[2]:s<.6?on[3]:on[4];is(n+c*t,r-l*t,u,f,i,d,!0),s<.4&&!(e.wet&&s>.3)&&is(n+c*t,r-l*t,u*.55,s<.2?on[0]:on[1],i,256,!0)}}for(let t of qi){
  if(!t.on||!Ls(t.x-t.fx*3.2*e,t.y-t.fy*3.2*e,t.z-t.fz*3.2*e))continue;
  let n=Ns,r=Ps,i=Fs;
  if(!Ls(t.x+t.fx*3.2*e,t.y+t.fy*3.2*e,t.z+t.fz*3.2*e))continue;
  let a=Math.max(1,Math.round(Fs*e*.7));
  for(let k=0;k<a;k++)as(n+k,r+1,Ns+k,Ps+1,j,Is,256),as(n+k,r,Ns+k,Ps,sn[0],Is,256);
  let o=t.t-t.ign,burnDur=t.sure?9:at+(t.salvo?1.2:.7);
  if(t.lit&&o<burnDur){
    let fl=o<.12?2.4:1;
    is(n,r,(1.55+.5*Math.sin(H*70))*i*e*fl,on[1],Is,256,!0),is(n,r,.85*i*e*fl,on[0],Is,256,!1)
  }
}for(let t of ra){if(!t.on)continue;if(Ls(t.x-t.fx*15*e,t.y-t.fy*15*e,t.z-t.fz*15*e)){let n=Ns,r=Ps;if(Ls(t.x-t.fx*8*e,t.y-t.fy*8*e,t.z-t.fz*8*e)){let i=Ns,a=Ps;Ls(t.x-t.fx*4*e,t.y-t.fy*4*e,t.z-t.fz*4*e)&&(as(n,r,i,a,on[3],Is,170),as(i,a,Ns,Ps,on[2],Is,256),as(i,a+1,Ns,Ps+1,on[2],Is,200))}}if(!Ls(t.x-t.fx*4*e,t.y-t.fy*4*e,t.z-t.fz*4*e))continue;let n=Ns,r=Ps,i=Fs;if(!Ls(t.x+t.fx*4*e,t.y+t.fy*4*e,t.z+t.fz*4*e))continue;let a=Math.max(2,Math.round(Fs*e*.9));for(let e=0;e<a;e++)as(n+e,r+1,Ns+e,Ps+1,j,Is,256),as(n+e,r,Ns+e,Ps,un,Is,256);is(n,r,(1.5+.5*Math.sin(H*70))*i*e,on[1],Is,256,!0),is(n,r,.8*i*e,on[0],Is,256,!1)}for(let t=0;t<Ue;t++){let n=t*We,r=H-Z[n+6];if(r<0||r>Ke)continue;let i=Math.min(r,.04);if(!Ls(Z[n]-Z[n+3]*i,Z[n+1]-Z[n+4]*i,Z[n+2]-Z[n+5]*i))continue;let a=Ns,o=Ps;if(!Ls(Z[n],Z[n+1],Z[n+2]))continue;let s=r>.75?Math.round(256*((Ke-r)/.2)):256,c=Z[n+7]===1;as(a,o,Ns,Ps,c?pn[1]:on[1],Is,s),(Fs*e>1.6||c)&&as(a+1,o,Ns+1,Ps,c?pn[1]:on[1],Is,s);let l=Math.round(Ns),u=Math.round(Ps);l>=0&&u>=0&&l<B&&u<V&&yr[u*B+l]>=Is-1&&(Hn[u*B+l]=c?pn[0]:on[0])}for(let t=0;t<$e;t++){let n=t*et,r=H-Fi[n+6];if(r<0||r>tt||!Ls(Fi[n],Fi[n+1],Fi[n+2]))continue;let i=Fs*e,a=(r*22+t*1.7|0)&3,o=Math.max(2,Math.round(i*1.2)),s=Math.max(1,Math.round(i*.55)),c=a&1?s:o,l=a&1?o:s,u=Math.round(Ns)-(c>>1),d=Math.round(Ps)-(l>>1);r>1.25&&(H*30|0)%2==0||(rs(u,d+1,u+c,d+l+1,j,Is),rs(u,d,u+c,d+l,hn[a===0?0:a===3?2:1],Is))}if(Oo()&&Vr<.5)for(let t=-1;t<=1;t+=2){let n=t<0?Gi:Ki;n<=.3||(Ao(t*Je,4.5,Xe),Ls(ko.x,ko.y,ko.z)&&is(Ns,Ps,(.8+n*.9)*Fs*e,on[n>.7?0:1],Is-1,256,!0))}}function ps(e){
  if(!t.weapons||Q.length===0)return;
  let n=no(),r=-1e9;
  for(let idx=0;idx<Q.length;idx++){
    let foe=Q[idx];
    if(foe.state!==0)continue;
    let svCnt=0;
    if(_svHold){for(let k=0;k<_svList.length;k++)_svList[k]===idx&&svCnt++;}
    let a=Ls(foe.j.x,foe.j.y,foe.j.z),o=Math.round(Ns),s=Math.round(Ps);
    if(!(a&&o>6&&s>6&&o<B-6&&s<V-6)){
      if(!e)continue;
      let dx=foe.j.x-U.x,dy=foe.j.y-U.y,sx=a?Ns-(B>>1):dx*Zr-dy*Qr,sy=a?Ps-(V>>1):dx*Qr+dy*Zr,
          l=Math.min((B/2-7)/Math.max(1,Math.abs(sx)),(V/2-7)/Math.max(1,Math.abs(sy)));
      sx=Math.round((B>>1)+sx*l),sy=Math.round((V>>1)+sy*l);
      rs(sx-3,sy-3,sx+4,sy+4,j,r);
      rs(sx-2,sy-2,sx+3,sy+3,svCnt>0?fn:idx===ya?dn:foe.atk&&(H*6|0)%2==0?fn:un,r);
      continue
    }
    let c=Math.max(7,Math.round(19.32*n*Fs));
    if(svCnt>0&&Oo()){
      let arm=Math.max(3,Math.round(c*.46));
      for(let ex=-1;ex<=1;ex+=2)for(let ey=-1;ey<=1;ey+=2){
        as(o+ex*c,s+ey*c,o+ex*(c-arm),s+ey*c,fn,r,256);
        as(o+ex*c,s+ey*c,o+ex*c,s+ey*(c-arm),fn,r,256);
      }
      let dm=Math.round(c*(.56+.1*Math.sin(H*18)));
      as(o-dm,s,o,s-dm,fn,r,256),as(o,s-dm,o+dm,s,fn,r,256),as(o+dm,s,o,s+dm,fn,r,256),as(o,s+dm,o-dm,s,fn,r,256);
      let py=s-c-5,x0=o-Math.round((svCnt-1)*2.5);
      for(let p=0;p<svCnt;p++){
        let px=x0+p*5;
        rs(px-2,py-3,px+2,py+2,j,r);
        rs(px-1,py-2,px+1,py+1,on[0],r);
      }
    }else if(idx===ya&&Oo()){
      let locked=ba>=St,prog=R(ba/St,0,1),rad=Math.round(c*(locked?1:1.85-.85*prog)),arm=Math.max(3,Math.round(rad*.45)),col=locked?fn:dn;
      if(locked||(H*16|0)%2==0){
        for(let ex=-1;ex<=1;ex+=2)for(let ey=-1;ey<=1;ey+=2){
          as(o+ex*rad,s+ey*rad,o+ex*(rad-arm),s+ey*rad,col,r,256);
          as(o+ex*rad,s+ey*rad,o+ex*rad,s+ey*(rad-arm),col,r,256);
        }
      }
      if(locked){
        let dm=Math.round(rad*(.55+.1*Math.sin(H*14)));
        as(o-dm,s,o,s-dm,col,r,256),as(o,s-dm,o+dm,s,col,r,256),as(o+dm,s,o,s+dm,col,r,256),as(o,s+dm,o-dm,s,col,r,256);
        if(_isTail){
          let tk=dm+3;
          as(o,s-tk-2,o,s-dm+1,on[0],r,256),as(o,s+dm-1,o,s+tk+2,on[0],r,256);
          as(o-tk-2,s,o-dm+1,s,on[0],r,256),as(o+dm-1,s,o+tk+2,s,on[0],r,256);
        }
      }
    }else{
      let py=s-c-2;
      as(o-3,py-3,o,py,un,r,256),as(o+3,py-3,o,py,un,r,256);
      foe.atk&&(H*6|0)%2==0&&(as(o-3,py-7,o,py-4,fn,r,256),as(o+3,py-7,o,py-4,fn,r,256));
    }
  }
  if(_svHold&&_svT>=.09&&Oo()){
    let maxCap=co()>0?Math.min(4,Bi):4,cx=B>>1,cy=Math.min(V-18,Math.round(V*(Vr>.5?.54:.64))),wSlot=8,gap=3,tot=maxCap*wSlot+(maxCap-1)*gap,x0=cx-(tot>>1);
    for(let k=0;k<maxCap;k++){
      let sx=x0+k*(wSlot+gap),lit=k<_svList.length;
      rs(sx-1,cy-1,sx+wSlot+1,cy+4,j,r);
      rs(sx,cy,sx+wSlot,cy+3,lit?(k===maxCap-1?fn:on[0]):pe,r);
    }
  }
}function ms(){if(aa>90||G!==Ot)return;let e=B>>1,t=Math.round(V*.34);if(Vr<.5){let n=W[0];if(!Ls(n.x,n.y,n.z))return;e=Math.round(Ns),t=Math.round(Ps)}let n=-1e9,r=aa<=mt*.85,i=Math.max(9,Math.round(Math.min(B,V)*.045)),a=i+Math.round(R(aa-mt*.4,0,2.6)*i*1.9),o=(H*16|0)%2==0,s=r?o?fn:pn[0]:dn,c=(r,i,a)=>{let o=Math.max(16,Math.round(r*1.1));for(let s=0;s<o;s++){if(a&&(s&3)==3)continue;let c=s/o*Math.PI*2,l=(s+1)/o*Math.PI*2;as(e+Math.cos(c)*r,t+Math.sin(c)*r,e+Math.cos(l)*r,t+Math.sin(l)*r,i,n,256)}};c(i,r?s:un,!1),r&&c(i+1,s,!1),c(a,s,!0);let l=oa-Math.PI/2,u=e+Math.cos(l)*(a+4),d=t+Math.sin(l)*(a+4);for(let r=-2;r<=2;r++)as(u+Math.cos(l+Math.PI/2)*r*1.6,d+Math.sin(l+Math.PI/2)*r*1.6,e+Math.cos(l)*(a+1),t+Math.sin(l)*(a+1),s,n,256)}function hs(){let e=no();if(Y.on&&Y.free&&Ls(Y.x,Y.y,Y.z)){let t=Math.max(1,Fs*e*Rt),n=Y.t,r=Math.sin(n*1.9)*.28+Math.min(.5,n*.22),i=n<2.6?256:Math.round(256*R(1-(n-2.6)/2.4,0,1)),a=1-.42*Math.min(1,n/2.6),o=r+Math.sin(n*2.6)*.45,s=Ns+Math.sin(o)*10*t,c=Ps+Math.cos(o)*10*t,l=12.5*(.2+.8*(1-(1-a)*(1-a)))*t;for(let e=0;e<5;e++){let t=l*Math.sin((e/4-.5)*Math.PI*.92);as(Ns+Math.cos(r)*t,Ps+Math.sin(r)*t,s,c,sn[1],Is,i>>1)}us(Ns,Ps,t,a,r,i,Is)}if(G===Ot||Vr>.2||!Ls(J.x,J.y,J.z))return;let t=e*zt,n=Ns,r=Ps,i=Is-2;if(G===kt){let e=ls(t,fi,.1,0);if(ui<.3){let t=n+(T[1]-C[1])*-os[3]+(T[2]-C[2])*os[6],a=r+(T[1]-C[1])*-os[4]+(T[2]-C[2])*os[7],o=Math.max(1,e*1.7),s=(7+5*Math.sin(H*61))*(1-ui/.36);for(let e=0;e<s;e++){let n=Math.max(1,Math.round((2.4-e/s*2)*o)),r=e<s*.3?on[0]:e<s*.62?on[1]:on[2];rs(Math.round(t)-(n>>1),Math.round(a+e*o),Math.round(t)-(n>>1)+n,Math.round(a+(e+1)*o)+1,r,i)}}_.begin(n,r,m.reach*e),_.add(g,os,n,r,0,ss),_.add(m,os,n,r,0,ss),_.end(Hn,yr,B,V,i,cs,j,1.6*e/Fs)}else if(G===At){let a=Math.max(1,Fs*e*Rt),o=J.swing,s=n-Math.sin(o)*2.4*a,c=o*.3,l=Y.open,u=(w[2]-C[2])*Fs*t,d=n+Math.sin(o)*1.6*a,f=r-u-Lt*(.55+.45*l)*a,p=ls(t,fi,0,Math.atan2(d-s,r-f)),m=12.5*(.2+.8*(1-(1-l)*(1-l)))*a,g=w[0],v=C[1]-w[1],y=w[2]-C[2],b=os[0]>=0?1:-1;for(let e=0;e<6;e++){let t=m*Math.sin((e/5-.5)*Math.PI*.92),n=(e<3?-g:g)*b;as(d+Math.cos(c)*t,f+Math.sin(c)*t,s+n*os[0]+v*os[3]+y*os[6],r+n*os[1]+v*os[4]+y*os[7],sn[1],i,190)}us(d,f,a,l,c,256,i),_.begin(s,r,h.reach*p),_.add(h,os,s,r,0,ss),_.end(Hn,yr,B,V,i,cs,j,1.6*p/Fs)}else!gs&&!(G===Mt&&W[0].lid<.3)&&_s(null)}let gs=!1;function _s(e){if(!Ls(J.x,J.y,J.z))return;gs=!0;let t=no(),n=t*zt,r=Ns,i=Ps,a=Is-2;wo(W[0]);let o=Math.hypot(J.x-ji.x,J.y-ji.y)<5*t,s=(J.z-ji.z)/n,c=G===Mt?4.5*(1-W[0].lid):0,l=G===Mt||o?19.5-C[2]-s+c:-1e9,u=ls(n,W[0].yaw,W[0].pitch,0),d=G===Mt||s<7?m:h;_.begin(r,i,d.reach*u),_.add(d,os,r,i,0,ss,l),_.end(Hn,yr,B,V,a,cs,j,1.6*u/Fs,e)}function vs(e){let n=R(e,0,.05);ca>0&&(ca-=n);let r=+(ca>.32);la+=(r-la)*(1-Math.exp(-n*(r?30:8))),la<.003&&ca<=0&&(la=0);let i=n*(1-.87*la);if(ua>0&&(ua-=n),fa>0&&(pa-=n,pa<=0&&(jo(ma,gt-fa),fa--,pa=_t)),_svHold&&(Oo()?(_svT+=n,_svGap>0&&(_svGap-=n),_svT>=.11&&_svGap<=0&&_svList.length<Math.min(4,Math.floor((_svT-.11)/.11)+1)&&_tryAddSalvoLock()&&(_svGap=.085)):_mCancel()),_svQ.length>0&&(Oo()?(_svGap-=n,_svGap<=0&&(jo(_svQ.shift(),_svSlot++,!0,2),_svGap=.055)):(_svQ.length=0)),H+=i,Gn+=i,Qn+=i,qn&&(Jn+=i),hr>0&&(hr-=i,hr<=0&&(Vn(),gr))){let e=zn-W[0].x,t=Bn-W[0].y;for(let n of W)n.x+=e,n.y+=t,n.trailLen=0,n.lastTrailX=n.x,n.lastTrailY=n.y;for(let n of Q)n.j.x+=e,n.j.y+=t;_r.x+=e,_r.y+=t,gr=!1}!Dr&&B>0&&(Or-=i,Or<=0&&Gs());let a=Gn>1.9;er+=(+!!a-er)*(1-Math.exp(-i*5));let o=a&&(qn&&Jn>=Kt||nr);_i>0&&(_i=Math.max(0,_i-i/1.8));let s=.6*Math.sin(Math.PI*_i)**2,c=Math.max(o?1:a?rr:0,s);tr+=(c-tr)*(1-Math.exp(-i*(c>tr?5:2.4))),tr<5e-4&&c===0&&(tr=0),wi+=(1-wi)*(1-Math.exp(-i*1.5)),Ci>0&&(Ci-=i);let l=G===Ot?Math.sin(ur):0,u=fr?.42:0;mr+=(1-.2*l*(l>0?1-tr:1)-u-mr)*(1-Math.exp(-i*(fr?2.6:1.1)));let d=t.speed*(1+(R(t.boost,1,4)-1)*tr)*wi*mr;li=d,Kn+=(t.spread-Kn)*(1-Math.exp(-i*11));let f=W[0],p=Math.max(.1,t.agility),m=R(t.clearance,2,60),h=to(f,d)+m;ci===0&&(ci=h),ci+=(h-ci)*(1-Math.exp(-i*(h>ci?9:3)));let g=ci,_=Math.max(g,t.altitude,R(t.ceiling,20,6e3)),v=d,y=Br+Vr>.5;if(Pa=!1,dr=0,G!==Ot)ns(i);else{let e=t.crash&&Ci<=0,n=!1,r=0,s=0,c=!1,l=t.invertY?-1:1,u=t.followPointer&&Yn&&Qn<5;if(!a)s=0;else if(or)s=ir*p,r=ar*l*(ar*l>0?qt:Jt),c=!0,e&&tr<=.3&&ar*l<-.8&&f.z<=g+3?Si+=i:Si=0,n=Si>.4;else if(u&&(y||Ls(f.x,f.y,f.z))){let t=Xn-Ns,i=Zn-Ps;if(y){let t=R((Xn-Yr)/(B*.26),-1,1);Math.abs(t)>.06&&(s=t*p);let i=Zn<ii?(ii-Zn)/Math.max(1,ii):-(Zn-ii)/Math.max(1,V-ii),a=l*Math.sign(i)*Math.max(0,Math.abs(i)-.08)/.92;if(e&&a<-.84&&tr<=.3)n=!0,r=-.9;else{let t=a>=0?Math.min(1,a/.86):a/(e?.84:1);r=Math.sign(t)*Math.abs(t)**1.25*(t>0?qt:Jt)}c=!0}else if(c=!0,t*t+i*i>324){let e=t*Zr+i*Qr,n=-t*Qr+i*Zr;s=R(Sn(Math.atan2(e,-n)-f.yaw)*2.6,-p,p)}}else s=p*(.62*Math.sin(H*.31+1.3)+.38*Math.sin(H*.73+.4)+.22*Math.sin(H*.17)),s=R(s,-p,p),t.stunts&&!Sa&&($n-=i,$n<=0&&(bo(!1),$n=9+z(H*10|0)/255*7));f.yawRate+=(s-f.yawRate)*(1-Math.exp(-i*2.6)),f.yaw+=f.yawRate*i;let h=t.bank*Math.PI/180,b=R(f.yawRate/p,-1,1)*h;f.roll+=(b-f.roll)*(1-Math.exp(-i*5));let x=f.loop>=0&&f.loopDelay<=0,S=Math.PI*2/Yt*(1+.15*tr),C=S*.85,w=r>=qt*.97&&!n,T=r<=-.62*.97&&!n,E=tr>.3&&(o||rr>.3);if(c||(r=R((t.altitude-f.z)*.012,-.3,.35)),x)fr=!1,lr=0;else if(fr){let e=pr>0?w:T,t=e||Math.abs(lr)>Math.PI/2;lr+=pr*(t?1:-1)*(pr>0?S:C)*i,Math.abs(lr)>=Math.PI*2?(pr>0?wa.back++:wa.fwd++,lr-=pr*Math.PI*2,f.pitch-=pr*Math.PI*2,e&&E||(fr=!1)):!t&&Math.abs(lr)<=(pr>0?qt:Jt)&&(fr=!1)}else E&&w?(lr+=S*i,lr>=qt&&(fr=!0,pr=1)):E&&T?(lr-=C*i,lr<=-.62&&(fr=!0,pr=-1)):lr+=R(((n?-.9:r)-lr)*(1-Math.exp(-i*8)),-C*i,S*i);Ca=c;let D=x||fr,O=x?$a(f):lr,ee=f.z,te=d*Math.sin(O)*i;!D&&!n&&(te*=R(te<0?(f.z-g)/14:(_-f.z)/14,0,1));let k=D?Math.cos(O):Math.sqrt(Math.max(.03,1-R(te/Math.max(d*i,1e-6),-1,1)**2));f.vx=Math.sin(f.yaw)*d*k,f.vy=-Math.cos(f.yaw)*d*k,f.x+=f.vx*i,f.y+=f.vy*i;let ne=$(f.x,f.y)+m*.7;f.z+=te+(D?0:Math.cos(H*.9)*1.35*i);let A=!1;if(D){let t=Math.max($(f.x,f.y),$(f.x+f.vx*.12,f.y+f.vy*.12));e?A=te<0&&f.z-t<Math.max(3.4,-te/Math.max(i,1e-4)*.1):f.z<ne&&(f.z=ne),n=!1}else n||(f.z<g&&(f.z+=Math.min(v*i,(g-f.z)*(1-Math.exp(-i*4)))),f.z<ne&&(f.z+=(ne-f.z)*(1-Math.exp(-i*22))));te=f.z-ee,dr=te/Math.max(i,1e-4),Pa=n||Si>.05||D&&e&&dr<-6&&(f.z-ne)/-dr<1.1,sr+=(dr-sr)*(1-Math.exp(-i*6)),cr=R(Math.sign(sr)*Math.max(0,Math.abs(sr)-3)/Math.max(20,d)*1.25,-.5,.5);let re=Math.sign(dr)*Math.max(0,Math.abs(dr)-2);if(ur=D?0:Math.asin(R(re/Math.max(20,d),-.995,.995)),D)f.pitch+=(O-f.pitch)*(1-Math.exp(-i*14));else{f.pitch>Math.PI?f.pitch-=Math.PI*2:f.pitch<-Math.PI&&(f.pitch+=Math.PI*2);let e=Math.abs(f.yawRate/p)*.1+ur;f.pitch+=(e-f.pitch)*(1-Math.exp(-i*14))}let ie=R(f.yawRate/p,-1,1)*6.4+Math.sin(H*.53)*.3,j=R(cr/.5,-1,1)*3.4+tr*1.6+Math.sin(H*.71+1)*.25;if(za+=((ie-La)*64-za*11)*i,Ba+=((j-Ra)*64-Ba*11)*i,La=R(La+za*i,-8,8),Ra=R(Ra+Ba*i,-5,5),n){let e=Math.max($(f.x,f.y),$(f.x+f.vx*.2,f.y+f.vy*.2),$(f.x+f.vx*.4,f.y+f.vy*.4)),t=f.z-e;(t<3.4||t<Math.max(8,-sr)*.4)&&Jo()}else A&&Jo()}ts(i),Wo(i),Fo(i),Go(i),qo(i);let b=G===kt?ui>.12:G!==Ot;Ti+=(+!!b-Ti)*(1-Math.exp(-i*(b?2.4:1.3))),Ti<.001&&!b&&(Ti=0);let x=G===kt||G===At&&ui-di<.5;Ei+=(+!!x-Ei)*(1-Math.exp(-i*(x?6:1.5))),Ei<.001&&!x&&(Ei=0);let S=G===At&&!x||G===jt||G===Mt;Di+=(+!!S-Di)*(1-Math.exp(-i*(S?1.7:1.3))),Di<.001&&!S&&(Di=0);let C=G===At||G===jt||G===Mt;yi+=(+!!C-yi)*(1-Math.exp(-i*(C?1.8:1.1))),yi<.001&&!C&&(yi=0);let w=G===At?Y.open*(1-vi):0;bi+=(w-bi)*(1-Math.exp(-i*2.2)),G===Ot&&(vi=0);for(let e=1;e<W.length;e++){let t=W[e],n=e===1?-1:1,r=Fa(),a=r.x+Math.cos(r.yaw)*n*ro()-Math.sin(r.yaw)*io(),o=r.y+Math.sin(r.yaw)*n*ro()+Math.cos(r.yaw)*io(),s=1-Math.exp(-i*3.2),c=t.x,l=t.y;t.x+=r.vx*i+(a-(t.x+r.vx*i))*s,t.y+=r.vy*i+(o-(t.y+r.vy*i))*s,t.vx=(t.x-c)/Math.max(i,1e-4),t.vy=(t.y-l)/Math.max(i,1e-4),t.yaw+=Sn(r.yaw-t.yaw)*(1-Math.exp(-i*4)),t.roll+=(r.roll-t.roll)*(1-Math.exp(-i*3.2)),t.pitch=t.loop>=0?$a(t):Sn(r.pitch),t.z+=(r.z+Math.sin(H*1.1+e*2)*1.2-t.z)*(1-Math.exp(-i*3)),t.z=Math.max(t.z,$(t.x,t.y)+m*.7)}for(let e of W){if(e.away)continue;let t=R(Math.abs(f.yawRate)/p+(e.stunt>=0||e.loop>=0?.7:0)+tr*.9+Math.abs(cr),0,1);e.g+=(t-e.g)*(1-Math.exp(-i*2.5)),e.stunt>=0&&(e.stuntDelay>0?e.stuntDelay-=i:(e.stunt+=i/.85,e.stunt>=1&&(e.stunt=-1))),e.loop>=0&&(e.loopDelay>0?e.loopDelay-=i:(e.loop+=i/Yt,e.loop>=1&&(e.loop=-1,e===W[0]&&(e.loopDir>0?wa.back++:wa.fwd++))));let n=e.x-e.lastTrailX,r=e.y-e.lastTrailY;if(n*n+r*r>6.25){e.lastTrailX=e.x,e.lastTrailY=e.y;let t=ys(e);for(let n=0;n<2;n++){let r=no(),i=(n===0?-Fe:Fe)*r,a=(ke-Ie)*r,o=(Le-Ae)*r,s=e.trailHead*4;e.trail[n][s]=e.x+i*t.rx+a*t.fx+o*t.ux,e.trail[n][s+1]=e.y+i*t.ry+a*t.fy+o*t.uy,e.trail[n][s+2]=e.z+i*t.rz+a*t.fz+o*t.uz,e.trail[n][s+3]=H}e.trailHead=(e.trailHead+1)%Re,e.trailLen<Re&&e.trailLen++}}ni+=i;let T=.034-.012*tr;if(ni>=T&&er>.6&&t.afterburner>.05&&Kn<2){ni=0;let e=Xa(),n=no();for(let r=0;r<W.length;r++){let i=W[r];if(i.away)continue;let a=ys(i),o=ti+r&1?1:-1,s=e*.78,c=(o*je+Za()*(s*s/Math.max(1,e)))*n,l=(ke-Pe-s)*n,u=(Me-Ae)*n,d=ti*Be;ei[d]=i.x+c*a.rx+l*a.fx+u*a.ux,ei[d+1]=i.y+c*a.ry+l*a.fy+u*a.uy,ei[d+2]=i.z+c*a.rz+l*a.fz+u*a.uz,ei[d+3]=H,ei[d+4]=(1.3+z(ti*31+7)/255*1.2)*n,ei[d+5]=-f.vx*.3+(z(ti*17+3)-128)*.05,ei[d+6]=-f.vy*.3+(z(ti*13+5)-128)*.05,ei[d+7]=(.46+.36*tr)*R(t.afterburner*1.4,0,1),ei[d+8]=.75+.5*tr+z(ti*5)/255*.3,ei[d+9]=0,ti=(ti+1)%ze}}let E=G!==Ot,D=E||Lr===1?1:0,O=+(!E&&Lr===2),ee=1-Math.exp(-i*7.6/(R(t.transition,.2,8)*(G===Ot?1:.6))),te=!0;for(let e=0;e<3;e++)Rr[e]+=((e===0?D:Rr[e-1])-Rr[e])*ee,zr[e]+=((e===0?O:zr[e-1])-zr[e])*ee,(Math.abs(Rr[e]-D)>4e-4||Math.abs(zr[e]-O)>4e-4)&&(te=!1);te&&(Rr.fill(D),zr.fill(O)),Br=Rr[2],Vr=zr[2];let k=Ia(),ne=(22+16*tr)*(1-Br-Vr),A=k.x+Math.sin(k.yaw)*ne,re=k.y-Math.cos(k.yaw)*ne,ie=1-Math.exp(-i*(3.5+(G===Ot?0:4.5*vi)));_r.x+=k.vx*i+(A-(_r.x+k.vx*i))*ie,_r.y+=k.vy*i+(re-(_r.y+k.vy*i))*ie,U.yaw+=(-k.yaw*R(t.cameraFollow,0,1)-U.yaw)*(1-Math.exp(-i*1.6)),G===Ot&&(_r.alt+=dr*i*(.6+.37*R(Math.abs(dr)/Math.max(20,li)*1.5,0,1))),_r.alt+=(k.z-_r.alt)*(1-Math.exp(-i*(3+5*Ti)*(1-.8*Ei)));let j=0;if(si=0,Br>.3&&Kr>1e-4){let e=1/Kr,t=U.x+Qr*e,n=U.y+Zr*e,r=0;for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++)r=Math.max(r,$(t+i*9,n+e*9));si=r+5;let i=_r.alt+ai*e,a=Math.max(i,si);a>37&&a<51&&(a=k.z<32?Math.max(si,37):51),j=a-i}oi+=(j-oi)*(1-Math.exp(-i*7)),Wr+=(-k.yaw+.95*Ti-Wr)*(1-Math.exp(-i*3.4));let M=Wr-U.yaw;Br===0&&Vr===0?Gr=Sn(M):Gr+=Sn(M-Gr),Ya()}function ys(e){let t=Math.cos(e.yaw),n=Math.sin(e.yaw),r=eo(e),i=Math.cos(r),a=Math.sin(r),o=t*i,s=n*i,c=-a,l=t*a,u=n*a,d=i,f=Math.cos(e.pitch),p=Math.sin(e.pitch);return{rx:o,ry:s,rz:c,fx:n*f+l*p,fy:-t*f+u*p,fz:d*p,ux:l*f-n*p,uy:u*f+t*p,uz:d*f,cr:i}}let bs=new Float64Array(3),xs=new Float64Array(3),Ss=new Float64Array(3),Cs=new Float64Array(3),ws=new Float64Array(3),Ts=new Float64Array(3),Es=new Float64Array(3),Ds=new Int32Array(64),Os=new Int32Array(64),ks=new Float32Array(512),As=new Float32Array(512),js=new Int32Array(13),Ms=new Float64Array(13),Ns=0,Ps=0,Fs=0,Is=0;function Ls(e,t,n){let r=e-U.x,i=t-U.y,a=-(r*Qr+i*Zr),o=1+Kr*a;return o<.12?!1:(Is=a,Fs=Jr/o,Ns=Yr+Fs*(r*Zr-i*Qr),Ps=Xr-Fs*(n-U.alt+qr*a),!0)}function Rs(){
  let e=Hn,n=yr;
  if(jr===0&&Mr===V&&kr===0&&Ar===B)e.fill(0),n.fill(1e9);
  else for(let t=jr;t<Mr;t++)e.fill(0,t*B+kr,t*B+Ar),n.fill(1e9,t*B+kr,t*B+Ar);
  vr.fill(Mr);
  let r=Zr,i=Qr,a=Kr,s=Jr,c=qr,l=Yr,u=Xr,d=U.alt,f=U.x-Math.floor(U.x/F)*F+F*2,p=U.y-Math.floor(U.y/F)*F+F*2,m=Math.round(R(t.clouds,0,1)*16),h=m>0,g=H*7%we,_=H*3%we,v=ye*Oe-g+we,y=be*Oe-_+we,C=ye,w=be,T=1/no(),E2=34.5*no()+3,D=0;
  m!==_cldCnt&&_bakeCloudShd(m);
  if(t.shadow&&Gn>.3){
    let list=q?[q,...W]:W;
    for(let idx=0;idx<list.length&&D<3;idx++){
      let jt=list[idx];
      if(jt.away)continue;
      let slot=D,ori=ys(jt);
      bs[slot]=f+(jt.x-U.x)+C*jt.z,xs[slot]=p+(jt.y-U.y)+w*jt.z;
      let cy=Math.cos(jt.yaw),sy=Math.sin(jt.yaw);
      Ss[slot]=cy,Cs[slot]=sy,ws[slot]=sy,Ts[slot]=-cy,Es[slot]=1/(Math.max(.3,Math.abs(ori.cr))*no()),D++
    }
  }
  let te=Mn,csh=_cldShd,sLut=_sinLut,ne2=vr,feCol=fe,tm=_tileMax,deepC=_deepCol,
      N=Mr-u,ue0=a>0?-.85/a:-1e9,de0=a>0?d+c/a:1e9,P2=s*c+a*N,dist=de0>49&&P2>1e-6?Math.max(ue0,(s*(d-Bt)-N)/P2-2):ue0,ve=Vt+3*d,xe=Ht+2*d,Se2=u-jr+2,De2=ve;
  s*c>a*Se2&&(De2=Math.min(ve,(s*d+Se2)/(s*c-a*Se2)));
  let Ae2=1+a*dist,je2=s/Ae2,Me2=u-je2*(c*dist-d)+Gt;
  if(h)for(let k=Oe;k<=Bt;k++)Ds[k]=Math.floor(Me2-je2*k);
  let resScale=Math.max(1,B*(1/340)),Ne2=s*(c+a*d)/resScale,_kl=kr,_kr=Ar,
      wt1=(H*1.9*162.97466)|0,wt2=(H*1.35*162.97466)|0,wt3=(H*1.1475*162.97466)|0;

  for(let stepIdx=0;dist<De2&&stepIdx<1500;stepIdx++){
    while(_kl<_kr&&ne2[_kl]<=jr)_kl++;
    while(_kr>_kl&&ne2[_kr-1]<=jr)_kr--;
    if(_kl>=_kr)break;

    let re=Ae2/s,step=Ae2*Ae2/Ne2,maxStep=Math.max(.88,2.28*re*resScale*.73);
    step>maxStep&&(step=maxStep);
    let minStep=.8+dist*.002;
    step<minStep&&(step=minStep);
    dist+=step,Ae2=1+a*dist,je2=s/Ae2,Me2=u-je2*(c*dist-d)+Gt;

    let stepCloud=!1,cldMinY=0;
    if(h){
      for(let k=Oe;k<=Bt;k++)Os[k]=Ds[k],Ds[k]=Math.floor(Me2-je2*k);
      cldMinY=Ds[Bt]<Os[Bt]?Ds[Bt]:Os[Bt];
      let cldMaxY=Ds[Oe]>Os[Oe]?Ds[Oe]:Os[Oe];
      stepCloud=cldMaxY>jr&&cldMinY<Mr;
    }

    re=Ae2/s;
    let ie2=r*re,N2=-i*re,wx=f-l*ie2-dist*i+ie2*_kl,wy=p-l*N2-dist*r+N2*_kl,fog=0;
    if(a>0&&dist>xe){
      let ef=(dist-xe)/(ve-xe);
      fog=Math.min(256,(Math.sqrt(ef)*256+.5)|0);
    }

    let foot=re*.68,lod=foot<=1?0:Math.min(4.999,Math.log2(foot)),
        m0=lod|0,m1=m0+1,mf=m0===0&&foot<1.28?0:((lod-m0)*256+.5)|0,
        mk0=(F>>m0)-1,sh0=Ce-m0,M0=_mip[m0],
        mk1=(F>>m1)-1,sh1=Ce-m1,M1=_mip[m1],
        wxi=Math.floor(wx*65536),wyi=Math.floor(wy*65536),
        dwxi=Math.round(ie2*65536),dwyi=Math.round(N2*65536),
        fwx=wxi>>m0,fwy=wyi>>m0,dfx=dwxi>>m0,dfy=dwyi>>m0,
        seaRow=Math.floor(Me2),jeH8=je2*(1/6),jeScaled=je2*(1/1536),
        glintAmp=foot<2.3?Math.round((1-foot/2.3)*68):0,
        deepFogCol=fog>0?_swar2(deepC,feCol,fog):deepC;

    for(let col=_kl;col<_kr;col++,wx+=ie2,wy+=N2,wxi+=dwxi,wyi+=dwyi,fwx+=dfx,fwy+=dfy){
      let cTop=ne2[col];
      if(cTop<=jr)continue;

      if(stepCloud&&cldMinY<cTop){
        let cv=te[((wy-_+we|0)&Te)<<Ee|(wx-g+we|0)&Te];
        if(cv!==0&&cv>>4<m){
          let thk=cv&15,ca=Oe+thk-1,co=Ds[ca],cs=Os[ca];
          if(co<jr&&(co=jr),cs>Mr&&(cs=Mr),co<cs){
            let cc=thk===1?_ceSoft:ce[thk-1];
            fog>0&&(cc=_swar2(cc,feCol,fog));
            for(let ry=co,pi=co*B+col;ry<cs;ry++,pi+=B)e[pi]===0&&(e[pi]=cc,n[pi]=dist)
          }
          let cb0=Os[Oe],cb1=Ds[Oe];
          if(cb0<cb1){
            cb0<jr&&(cb0=jr),cb1>Mr&&(cb1=Mr);
            let cc=fog>0?_swar2(pe,feCol,fog):pe;
            for(let ry=cb0,pi=cb0*B+col;ry<cb1;ry++,pi+=B)e[pi]===0&&(e[pi]=cc,n[pi]=dist)
          }
          for(let cr=thk-2;cr>=0;cr--){
            let ci0=Os[Oe+cr+1],ci1=Os[Oe+cr];
            if(ci0<jr&&(ci0=jr),ci1>Mr&&(ci1=Mr),ci0>=ci1)continue;
            let cc=le[cr];
            fog>0&&(cc=_swar2(cc,feCol,fog));
            for(let ry=ci0,pi=ci0*B+col;ry<ci1;ry++,pi+=B)e[pi]===0&&(e[pi]=cc,n[pi]=dist)
          }
        }
      }

      let mh=tm[(wyi>>21&63)<<6|(wxi>>21&63)];
      if(mh<=1){
        if(seaRow>=cTop)continue;
        if(mh===0){
          let shd=h?csh[((wy+y|0)&Te)<<Ee|(wx+v|0)&Te]:0;
          if(shd<256&&D>0){
            for(let ji=0;ji<D;ji++){
              let dx=wx-bs[ji],dy=wy-xs[ji];
              if(dx>-E2&&dx<E2&&dy>-E2&&dy<E2){
                let rx=(dx*Ss[ji]+dy*Cs[ji])*Es[ji],ry=(dx*ws[ji]+dy*Ts[ji])*T,ax=Math.floor(rx+17),ay=Math.floor(ke-ry+.5);
                if(ax>=0&&ax<34&&ay>=0&&ay<46&&o[ay*34+ax]===1){shd=256;break}
              }
            }
          }
          let pCol=deepC;
          if(glintAmp>2&&shd<200){
            let s1=sLut[(wy*39.1|0)-wt2&1023],wv=sLut[(wx*52.15+s1*244.46|0)+wt1&1023]*sLut[(wy*61.93|0)-wt3&1023];
            if(wv>.58){
              let gk=Math.round((wv-.58)/.42*glintAmp*(256-shd)>>8);
              if(gk>1)pCol=_swar2(pCol,wv>.84?ge:he,gk);
            }
          }
          if(shd===0&&pCol===deepC)pCol=deepFogCol;
          else{
            if(shd>0){
              let cr=pCol&255,cg=pCol>>8&255,cb=pCol>>16&255;
              pCol=(4278190080|(cb+(((cb*205>>8)-cb)*shd>>8))<<16|(cg+(((cg*172>>8)-cg)*shd>>8))<<8|(cr+(((cr*159>>8)-cr)*shd>>8)))>>>0;
            }
            if(fog>0)pCol=_swar2(pCol,feCol,fog);
          }
          let drawStart=seaRow<jr?jr:seaRow;
          for(let ry=drawStart,pi=drawStart*B+col;ry<cTop;ry++,pi+=B)e[pi]===0&&(e[pi]=pCol,n[pi]=dist);
          ne2[col]=seaRow;
          continue;
        }
      }else if(seaRow>=cTop&&Me2-jeH8*(mh-2)>=cTop){
        continue;
      }

      let ix0=fwx>>16,iy0=fwy>>16,qx0=fwx>>12&15,qy0=fwy>>12&15,
          x00=ix0&mk0,x10=x00+1&mk0,y00=(iy0&mk0)<<sh0,y10=(iy0+1&mk0)<<sh0,
          v00=M0[y00|x00],v10=M0[y00|x10],v01=M0[y10|x00],v11=M0[y10|x10],
          w00=(16-qx0)*(16-qy0),w10=qx0*(16-qy0),w01=(16-qx0)*qy0,w11=qx0*qy0,
          h256=(v00>>>24)*w00+(v10>>>24)*w10+(v01>>>24)*w01+(v11>>>24)*w11,
          rowTop=h256===0?seaRow:Math.floor(Me2-jeScaled*h256);

      if(rowTop>=cTop)continue;

      let pCol=(4278190080|(((v00&16711935)*w00+(v10&16711935)*w10+(v01&16711935)*w01+(v11&16711935)*w11)>>>8&16711935)|(((v00&65280)*w00+(v10&65280)*w10+(v01&65280)*w01+(v11&65280)*w11)>>>8&65280))>>>0;

      if(mf>32){
        let ix1=fwx>>17,iy1=fwy>>17,qx1=fwx>>13&15,qy1=fwy>>13&15,
            x01=ix1&mk1,x11=x01+1&mk1,y01=(iy1&mk1)<<sh1,y11=(iy1+1&mk1)<<sh1,
            u00=M1[y01|x01],u10=M1[y01|x11],u01=M1[y11|x01],u11=M1[y11|x11],
            z00=(16-qx1)*(16-qy1),z10=qx1*(16-qy1),z01=(16-qx1)*qy1,z11=qx1*qy1,
            pCol1=(4278190080|(((u00&16711935)*z00+(u10&16711935)*z10+(u01&16711935)*z01+(u11&16711935)*z11)>>>8&16711935)|(((u00&65280)*z00+(u10&65280)*z10+(u01&65280)*z01+(u11&65280)*z11)>>>8&65280))>>>0;
        pCol=_swar2(pCol,pCol1,mf);
      }

      let shd=h?csh[((wy+y|0)&Te)<<Ee|(wx+v|0)&Te]:0,th=h256*(1/1536);
      if(shd<256&&D>0){
        for(let ji=0;ji<D;ji++){
          let dx=wx-bs[ji]+C*th,dy=wy-xs[ji]+w*th;
          if(dx>-E2&&dx<E2&&dy>-E2&&dy<E2){
            let rx=(dx*Ss[ji]+dy*Cs[ji])*Es[ji],ry=(dx*ws[ji]+dy*Ts[ji])*T,ax=Math.floor(rx+17),ay=Math.floor(ke-ry+.5);
            if(ax>=0&&ax<34&&ay>=0&&ay<46&&o[ay*34+ax]===1){shd=256;break}
          }
        }
      }

      if(glintAmp>2&&h256<16&&shd<200){
        let s1=sLut[(wy*39.1|0)-wt2&1023],wv=sLut[(wx*52.15+s1*244.46|0)+wt1&1023]*sLut[(wy*61.93|0)-wt3&1023];
        if(wv>.58){
          let gk=Math.round((wv-.58)/.42*glintAmp*(256-shd)>>8);
          if(gk>1)pCol=_swar2(pCol,wv>.84?ge:he,gk);
        }
      }

      if(shd>0){
        let cr=pCol&255,cg=pCol>>8&255,cb=pCol>>16&255;
        let sr=cr*159>>8,sg=cg*172>>8,sb=cb*205>>8;
        pCol=(4278190080|(cb+((sb-cb)*shd>>8))<<16|(cg+((sg-cg)*shd>>8))<<8|(cr+((sr-cr)*shd>>8)))>>>0;
      }

      if(fog>0)pCol=_swar2(pCol,feCol,fog);

      let drawStart=rowTop<jr?jr:rowTop;
      for(let ry=drawStart,pi=drawStart*B+col;ry<cTop;ry++,pi+=B){
        e[pi]===0&&(e[pi]=pCol,n[pi]=dist);
      }
      ne2[col]=rowTop;
    }
  }
}
function zs(){
  if(Br===0&&Vr===0)return;
  let e=Hn,n=Kr,r=n>1e-7?Xr-Jr*qr/n:-1e9,i=r>V?V:Math.ceil(r),a=n>1e-7?Jr/n:1e9,o=t.timeOfDay,s=Nr*.75,c=($r*a|0)&4095,isNight=o===`night`;
  for(let row=jr;row<Mr;row++){
    let pi=row*B+kr;
    if(row<r){
      let k=Math.min(255,Math.max(0,((r-row)/s*255+.5)|0)),sc=_skyLut[k];
      if(isNight&&k>36){
        for(let col=kr;col<Ar;col++,pi++){
          if(e[pi]!==0)continue;
          e[pi]=z((col+c&4095)*73+row*9973)<2?P:sc;
        }
      }else{
        for(let col=kr;col<Ar;col++,pi++)e[pi]===0&&(e[pi]=sc);
      }
    }else{
      for(let col=kr;col<Ar;col++,pi++)e[pi]===0&&(e[pi]=fe);
    }
  }
  if(i>0&&o!==`day`){
    let sl=Math.sqrt(ye*ye+be*be)||1,nx=-ye/sl,ny=-be/sl,cx=nx*Zr-ny*Qr,cz=-(nx*Qr+ny*Zr);
    if(cz>.2){
      let rad=o===`sunset`?B*.05:B*.022,sx=Yr+a*cx/cz,sy=r-a*(o===`sunset`?.12:.3)/cz,outer=rad*2.2,
          x0=Math.max(kr,Math.floor(sx-outer)),x1=Math.min(Ar-1,Math.ceil(sx+outer)),
          y0=Math.max(jr,Math.floor(sy-outer)),y1=Math.min(Math.min(Mr,i)-1,Math.ceil(sy+outer));
      for(let py=y0;py<=y1;py++)for(let px=x0;px<=x1;px++){
        let pi=py*B+px;
        if(yr[pi]<9e8)continue;
        let dd=Math.hypot(px-sx,py-sy)/rad;
        if(dd<=.92)e[pi]=P;
        else if(dd<1.08){
          let k=Math.round((1-(dd-.92)/.16)*256);
          e[pi]=an(an(e[pi],me,180),P,k);
        }else if(dd<2.2){
          let u2=1-(dd-1.08)/1.12;
          e[pi]=an(e[pi],me,Math.round(u2*u2*185));
        }
      }
    }
  }
}
function Bs(){
  if(!t.trails)return;
  let e=Hn,n=yr;
  for(let jt of q?[...W,q]:W){
    if(jt===W[0]&&Hr<.5)continue;
    let gLoad=jt.g;
    for(let wing=0;wing<2;wing++){
      let trArr=jt.trail[wing],ox=0,oy=0,hasPrev=!1;
      for(let idx=0;idx<jt.trailLen;idx++){
        let base=(jt.trailHead-1-idx+320)%Re*4,age=(H-trArr[base+3])/(2.6*(.3+.7*gLoad));
        if(age>=1)break;
        if(!Ls(trArr[base],trArr[base+1],trArr[base+2])){hasPrev=!1;continue}
        let dx=Ns,dy=Ps;
        if(hasPrev){
          let span=Math.max(Math.abs(dx-ox),Math.abs(dy-oy));
          if(span<600){
            let steps=Math.max(1,Math.ceil(span)),alpha=Math.round((age<.4?1:(1-age)/.6)*215),col=age<.25?ue[0]:age<.6?ue[1]:ue[2],thick=Fs>2.2?2:1;
            for(let st=0;st<steps;st++){
              let px=Math.round(ox+(dx-ox)*st/steps),py=Math.round(oy+(dy-oy)*st/steps);
              for(let yy=py;yy<py+thick;yy++)for(let xx=px;xx<px+thick;xx++){
                if(xx<0||yy<0||xx>=B||yy>=V)continue;
                let pi=yy*B+xx;
                n[pi]<Is-1||(e[pi]=an(e[pi],col,alpha));
              }
            }
          }
        }
        ox=dx,oy=dy,hasPrev=!0
      }
    }
  }
}function Vs(){let e=no(),t=Kr>1e-6?R(qr/Math.sqrt(1+qr*qr),.22,1):1;for(let n=0;n<wt;n++){let r=n*Tt,i=H-Ea[r+2];if(i<0||i>=Dt)continue;let a=i/Dt,o=Ea[r+3],s=(3+27*a**.7)*e*(.7+.3*o);for(let n=-1;n<=1;n++){if(n===0&&a>.45)continue;let i=Ea[r]+Ea[r+4]*s*n,c=Ea[r+1]+Ea[r+5]*s*n,l=((c|0)&I)<<Ce|(i|0)&I;if(jn[l]>=4||!Ls(i,c,yn[l]+.6))continue;let u=Math.max(1,(n===0?2.6-2*a:1.7+3.4*a)*e*Fs*(.7+.5*o)),d=Math.max(.7,u*t),f=Math.min(1,o*1.25)*(n===0?.75*(1-a/.45):(1-a)**1.3)*(a<.03?a/.03:1),p=Math.round(235*f);if(p<8)continue;let m=Math.max(0,Math.floor(Ns-u)),h=Math.min(B-1,Math.ceil(Ns+u)),g=Math.max(0,Math.floor(Ps-d)),_=Math.min(V-1,Math.ceil(Ps+d));for(let e=g;e<=_;e++)for(let t=m;t<=h;t++){let n=((t-Ns)/u)**2+((e-Ps)/d)**2;if(n>1)continue;let r=e*B+t;yr[r]<Is-2||rn[(e&3)<<2|t&3]<n*7+a*12-5||(Hn[r]=an(Hn[r],_e,p))}}}}function Hs(){let e=Hn,n=yr,r=t.timeOfDay===`night`?.55:1;for(let t=0;t<ze;t++){let i=t*Be,a=ei[i+8],o=ei[i+9];if(a<=0)continue;let s=H-ei[i+3];if(s<0||s>=a)continue;let c=s/a,l=(1-Math.exp(-s*5))/5;if(!Ls(ei[i]+ei[i+5]*l,ei[i+1]+ei[i+6]*l,ei[i+2]+s*(o===2?15:o===1?5:2.5)))continue;let u=Math.max(.8,ei[i+4]*(1+2.4*c)*Fs);if(u>60)continue;let d=ei[i+7]*(1-c)*(1-c)*(c<.08?c/.08:1)*r,f=o===1?238-44*c:o===2?16+58*c:26+70*c,p=f,m=f+1,h=f+7,g=Math.max(0,Math.floor(Ns-u)),_=Math.min(B-1,Math.ceil(Ns+u)),v=Math.max(0,Math.floor(Ps-u)),y=Math.min(V-1,Math.ceil(Ps+u)),b=1/(u*u);for(let t=v;t<=y;t++)for(let r=g;r<=_;r++){let i=((r-Ns)*(r-Ns)+(t-Ps)*(t-Ps))*b;if(i>1)continue;let a=t*B+r;if(n[a]<Is-1)continue;let o=d*(1-i*.7)*256|0,s=e[a],c=(s&255)*(256-o)+p*o>>8,l=(s>>8&255)*(256-o)+m*o>>8;e[a]=(255<<24|(s>>16&255)*(256-o)+h*o>>8<<16|l<<8|c)>>>0}}}function Us(e,n){if(e.away)return;let o=!e.glass||e.lid>0,p=Zr,m=Qr,h=Kr,g=Jr,v=qr,y=ys(e),b=no(),x=(y.rx*p-y.ry*m)*b,S=-(y.rx*m+y.ry*p)*b,C=y.rz*b,w=(y.fx*p-y.fy*m)*b,T=-(y.fx*m+y.fy*p)*b,D=y.fz*b,O=(y.ux*p-y.uy*m)*b,te=-(y.ux*m+y.uy*p)*b,k=y.uz*b,M=e.x-U.x,ae=e.y-U.y,oe=M*p-ae*m,se=-(M*m+ae*p),ce=e.z-U.alt,le=n<=0?Hr:1;if(le<.004)return;let ue=le<1,de=Pr,fe=1+h*se;if(fe<.2)return;let pe=g/fe,P=Yr+pe*oe,me=Xr-pe*(ce+v*se),he=46*b*pe+40;if(P<-he||me<-he-V||P>B+he||me>V+he)return;let ge=pe*x,_e=-pe*(C+v*S),ve=pe*w,xe=-pe*(D+v*T),Se=Hn,F=Wn,I=yr,Ce=-ye,we=-be,Te=1.1,Ee=Math.sqrt(Ce*Ce+we*we+Te*Te),De=t.timeOfDay===`night`,Oe=De?.74:.9,Fe=De?.4:.66,Ie=t=>{let n=y.ux+t*.4*y.rx,r=y.uy+t*.4*y.ry,i=y.uz+t*.4*y.rz,a=(n*Ce+r*we+i*Te)/(Ee*Math.sqrt(n*n+r*r+i*i));return e.foe?a>Oe?re:a<Fe?ie:A:a>Oe?ee:a<Fe?ne:E},Le=Ie(-1),Re=Ie(1),ze=B,Be=V,Ve=-1,He=-1,Ue=b*g/Math.max(.2,fe-h*46*.6*b),We=R(Math.ceil(Ue*1.85),2,7),Ge=pe*O,Ke=-pe*(k+v*te),qe=R(Math.ceil(Math.hypot(Ge,Ke)*1.1),1,6),Je=0;{let _seen=new Uint8Array(1024);for(let e=0;e<We;e++)for(let t=0;t<We;t++){let n=(e+.5)/We-.5,r=(t+.5)/We-.5;for(let e=0;e<qe;e++){let t=(e+.5)/qe-.5,_kx=n*ge+r*ve+t*Ge,_ky=n*_e+r*xe+t*Ke,_cx=Math.floor(_kx*1.16+16.5),_cy=Math.floor(_ky*1.16+16.5);if(_cx>=0&&_cx<32&&_cy>=0&&_cy<32){let _cell=_cy<<5|_cx;if(_seen[_cell])continue;_seen[_cell]=1;}ks[Je]=_kx;As[Je]=_ky;Je++;}}}let Ye;Ye=h<1e-6?v*k-te>=0?1e9:-1e9:(-oe*O+(-1/h-se)*te+(v/h-ce)*k)/(b*b);for(let e=0;e<13;e++)js[e]=e,Ms[e]=Math.abs((e-Ae)*Kn-Ye);for(let e=1;e<13;e++){let t=js[e],n=Ms[t],r=e-1;for(;r>=0&&Ms[js[r]]<n;)js[r+1]=js[r],r--;js[r+1]=t}let Xe=e.foe?99:Gn-n*.25,Ze=er>.02&&t.afterburner>.01&&Kn<2.6,Qe=.82+.18*Math.sin(H*47+n*2)*Math.sin(H*31),$e=Xa()*Qe/(e.foe?1+1.6*tr:1),et=1.15*(1+.22*tr),tt=Br+Vr>.5,nt=Za(),rt=cr*.35,it=t.flameStyle===`realistic`&&!e.foe,at=e=>{if(Xe>=2)return 0;let t=(Xe-(e-s)*.07)/.36;return t<=0?NaN:t<1?-(1-t*t)*((V>>1)+44):0},ot=(e,t,n,r,i)=>{let a=(e+.5-Me)/(Ne*1.25);if(a<=-1||a>=1||$e<=.5)return;let o=Math.sqrt(1-a*a);for(let e=-1;e<=1;e+=2)for(let s=0;s<$e;s+=.5){let c=s/$e,l=Ne*et*(1-c)**.75*o*(.9+.2*Math.sin(s*1.9-H*40+e));if(l<.2)continue;let u=ke-Pe-s,d=s*s/$e,f=nt*d,p=rt*d;for(let o=-l;o<=l;o+=.5){let s=e*je+o+f,d=n+s*S+u*T+p*te,m=1+h*d;if(m<.2)continue;let _=g/m,y=c*.9+Math.abs(o)/(l+.01)*.55+Math.abs(a)*.3-.16*tr,E=N[y<.28?0:y<.5?1:y<.75?2:y<1?3:y<1.25?4:5],ee=Math.round(Yr+_*(t+s*x+u*w+p*O)),ne=Math.round(Xr-_*(r+s*C+u*D+p*k+v*d)+i),A=Math.max(1,Math.ceil(_*b*.55)),re=Math.max(A,Math.ceil(_/pe*Math.abs(Ke)*1.1));for(let e=ne-(re-A>>1);e<ne+A+(re-A+1>>1);e++)for(let t=ee;t<ee+A;t++){if(t<0||e<0||t>=B||e>=V)continue;let n=e*B+t;I[n]<d-1||(ue&&F[n]===0&&(de[n]=Se[n]),Se[n]=E,F[n]=2)}ee<ze&&(ze=ee),ee+A>Ve&&(Ve=ee+A),ne<Be&&(Be=ne),ne+A>He&&(He=ne+A)}}},st=()=>{let e=Xa()*(.94+.3*(Qe-.82))*nn,r=Ne*(1+.12*tr)*1.5,i=le*(1-Ja());if(e<=.6||i<.01)return;let a=(Me-.5-Ae)*Kn,o=oe+a*O,s=se+a*te,c=ce+a*k;for(let a=-1;a<=1;a+=2){if(Ha.count>=en)return;let l=Ha.count*tn,u=!0,d=0,f=0;for(let t=0;t<3;t++){let n=t===2?e:0,r=a*je+nt*n,i=ke-Pe-t*.5*e,p=rt*n,m=s+r*S+i*T+p*te,_=1+h*m;if(_<.2){u=!1;break}let y=g/_;Va[l+t*2]=Yr+y*(o+r*x+i*w+p*O),Va[l+t*2+1]=Xr-y*(c+r*C+i*D+p*k+v*m),Wa[t]=m,t===0?d=y:t===2&&(f=y)}if(!u)continue;let p=r*b*d,m=((n<0?2:n)*2+ +(a>0))%en;for(let e=0;e<3;e++){let t=e===1,n=t?.25*Va[l]+.5*Va[l+2]+.25*Va[l+4]:Va[l+e*2],r=t?.25*Va[l+1]+.5*Va[l+3]+.25*Va[l+5]:Va[l+e*2+1],i=t?.25*Wa[0]+.5*Wa[1]+.25*Wa[2]:Wa[e],a=0;for(let e=0;e<5;e++){let t=Math.round(n+(e===1?-p:e===2?p:0)),o=Math.round(r+(e===3?-p:e===4?p:0));(t<0||o<0||t>=B||o>=V||I[o*B+t]>=i-1)&&a++}let o=m*3+e;Ua[o]+=(a/5-Ua[o])*.3,Va[l+10+e]=Ua[o]}Va[l+6]=p,Va[l+7]=f/d,Va[l+8]=tr,Va[l+9]=i,Va[l+13]=m,Va[l+14]=R(t.afterburner,0,1),Va[l+15]=e/r,Ha.count++}};for(let e=0;e<13;e++){let t=js[e],n=a[t].length;if(n===0)continue;let s=at(t);if(s!==s)continue;let c=(t-Ae)*Kn,l=oe+c*O,u=se+c*te,d=ce+c*k,f=r[t],p=i[t],m=a[t];for(let e=0;e<n;e++){let t=f[e],n=p[e];if(o&&m[e]-1>>4==2)continue;let r=u+t*S+n*T,i=1+h*r;if(i<.2)continue;let a=g/i,c=t<0?Le[m[e]]:Re[m[e]],_=Yr+a*(l+t*x+n*w),y=Xr-a*(d+t*C+n*D+v*r)+s,b=a/pe,E=0,O=0;if(!ue&&_>=10&&_<B-10&&y>=10&&y<V-10){let _bx=_+.5,_by=y+.5,_z=r-1;for(let e=0;e<Je;e++){E=(_bx+ks[e]*b)|0;O=(_by+As[e]*b)|0;let t=O*B+E;I[t]<_z||(Se[t]=c,F[t]=1)}}else{for(let e=0;e<Je;e++){if(E=Math.floor(_+ks[e]*b+.5),O=Math.floor(y+As[e]*b+.5),E<0||O<0||E>=B||O>=V)continue;let t=O*B+E;I[t]<r-1||(ue&&F[t]===0&&(de[t]=Se[t]),Se[t]=c,F[t]=1)}}E<ze&&(ze=E),E>Ve&&(Ve=E),O<Be&&(Be=O),O>He&&(He=O)}Ze&&!it&&!tt&&ot(t,l,u,d,s)}if(Ze&&it&&st(),Ze&&!it&&tt)for(let e=0;e<13;e++){let t=at(e);if(t!==t)continue;let n=(e-Ae)*Kn;ot(e,oe+n*O,se+n*te,ce+n*k,t)}if(e.glass&&e.lid>0){let t=e.lid*1.15,n=Math.cos(t),o=Math.sin(t),s=(l-c)/2,p=Math.round(150+106*(1-e.lid)*(1-e.lid)),m=se+(u-Ae+s*o)*te+(c+s*n)*T,y=se+(f+.5)*te+d*T;e===W[0]&&!ue&&(G===jt||G===Mt)&&Vr<=.2&&m<y&&(_s(F),_.right>=_.left&&(ze=Math.min(ze,Math.max(0,_.left)),Be=Math.min(Be,Math.max(0,_.top)),Ve=Math.max(Ve,Math.min(B-1,_.right)),He=Math.max(He,Math.min(V-1,_.bottom))));for(let e=u;e<13;e++){let t=r[e],s=i[e],l=a[e];for(let r=0;r<l.length;r++){if(l[r]-1>>4!=2)continue;let i=s[r]-c,a=e-u,d=t[r],f=c+i*n-a*o,m=(u-Ae+i*o+a*n)*Kn,_=se+m*te+d*S+f*T,y=1+h*_;if(y<.2)continue;let b=g/y,E=d<0?Le[l[r]]:Re[l[r]],ee=(l[r]-1&15)<=1,ne=Yr+b*(oe+m*O+d*x+f*w),A=Xr-b*(ce+m*k+d*C+f*D+v*_),re=b/pe,ie=0,j=0;for(let e=0;e<Je;e++){if(ie=Math.round(ne+ks[e]*re),j=Math.round(A+As[e]*re),ie<0||j<0||ie>=B||j>=V)continue;let t=j*B+ie;I[t]<_-1||(ue&&F[t]===0&&(de[t]=Se[t]),ee?(Se[t]=E,F[t]=1):F[t]!==5&&(Se[t]=an(Se[t],E,p),F[t]=5))}ie<ze&&(ze=ie),ie>Ve&&(Ve=ie),j<Be&&(Be=j),j>He&&(He=j)}}}ze=Math.max(1,ze-4),Be=Math.max(1,Be-4),Ve=Math.min(B-2,Ve+4),He=Math.min(V-2,He+4);for(let e=Be;e<=He;e++){let t=e*B+ze;for(let e=ze;e<=Ve;e++,t++)if(ue){if(F[t]!==0){let e=de[t],n=Se[t],r=le*256|0,i=(e&255)*(256-r)+(n&255)*r>>8,a=(e>>8&255)*(256-r)+(n>>8&255)*r>>8,o=(e>>16&255)*(256-r)+(n>>16&255)*r>>8;Se[t]=(255<<24|o<<16|a<<8|i)>>>0}}else F[t]===0&&((F[t-1]|F[t+1]|F[t-B]|F[t+B])&1)==1&&I[t]>=se-2&&(Se[t]=j)}for(let e=Be-1;e<=He+1;e++)F.fill(0,e*B+ze-1,e*B+Ve+2)}function Ws(){let e=Math.cos(ri),t=Math.sin(ri),n=br>>1,r=B>>1,i=Hn,a=xr,o=br;for(let s=0;s<V;s++){let c=s-Er,l=n-e*r-t*c+.5,u=n-t*r+e*c+.5,d=s*B;for(let n=0;n<B;n++,d++,l+=e,u+=t)i[d]=a[(u|0)*o+(l|0)]}}function Gs(){if(!Dr||Dr.W!==B||Dr.H!==V){let e=[],t=[];for(let t=0;t<9;t++)e.push(E[1+t]);for(let e=0;e<6;e++)t.push(E[17+e]);Dr=ve(B,V,{body:e,hot:t})}return Dr}let Ks=(e,t)=>{let n=Fa(),r=Math.sin(n.yaw),i=Math.cos(n.yaw),a=jn[((n.y+e*r-t*i|0)&I)<<Ce|(n.x+e*i+t*r|0)&I];return a>=12?3:a>=4?2:+(a>=2)},qs=[];function Js(){let e=Fa(),n=Ja();if(n<=0)return;let r=R((Vr-.72)/.28,0,1),i=Math.sin(e.yaw),a=Math.cos(e.yaw);qs.length=0;for(let t=1;t<W.length;t++){let n=W[t].x-e.x,r=W[t].y-e.y;qs.push(n*a+r*i,n*i-r*a)}for(let t of Q){if(t.state!==0)continue;let n=t.j.x-e.x,r=t.j.y-e.y;qs.push(n*a+r*i,n*i-r*a)}let o=t.timeOfDay,s=Math.sqrt(ye*ye+be*be)||1,c=(-ye*i+be*a)/s,l=(-ye*a-be*i)/s;xe(Hn,Gs(),{time:H,inPlace:n,hud:r*r*(3-2*r),roll:ri,pitch:e.pitch,heading:e.yaw,speed:li,speedMax:t.speed*R(t.boost,1,4)*1.08,alt:e.z,altMax:Math.max(t.altitude,R(t.ceiling,20,6e3)),climb:R(cr/.5,-1,1),turn:R(e.yawRate/Math.max(.1,t.agility),-1,1),boost:tr,pivotY:Tr,horizonY:Xr,focal:Jr/Kr,headX:La,headY:Ra+(tr>.2?(((H*30|0)&1)-.5)*1.5*tr:0),sunSide:l,sunReach:.72-.28*c,sunColor:o===`sunset`?_n:o===`night`?vn:gn,sunPower:o===`sunset`?1.1:o===`night`?.45:1,land:Ks,blips:qs,jet:x})}function Ys(){if(B===0)return Un;Ya(),Nr=V,Ha.count=0,gs=!1;let _rot=Math.abs(ri)>1e-4,_ck=Vr>0,n=B,r=V,i=Hn,a=vr,o=Wn,s=yr,c=Pr,l=Xr;if(_rot){B=br,V=br,Hn=xr,vr=Cr,Wn=Sr,yr=wr,Pr=Fr;let e=br>>1;Yr=e,Er=R(Math.round(Tr*Vr+l*(1-Vr)),0,r),Xr=e+(l-Er);let _c=Math.cos(ri),_s=Math.sin(ri),_x0=-(n>>1),_x1=n-(n>>1),_y0=-Er,_y1=r-Er,_lx0=_c*_x0,_lx1=_c*_x1,_ly0=-_s*_y0,_ly1=-_s*_y1,_ux0=_s*_x0,_ux1=_s*_x1,_uy0=_c*_y0,_uy1=_c*_y1;kr=Math.max(0,Math.floor(e+Math.min(_lx0,_lx1)+Math.min(_ly0,_ly1))-2),Ar=Math.min(br,Math.ceil(e+Math.max(_lx0,_lx1)+Math.max(_ly0,_ly1))+3),jr=Math.max(0,Math.floor(e+Math.min(_ux0,_ux1)+Math.min(_uy0,_uy1))-2),Mr=Math.min(br,Math.ceil(e+Math.max(_ux0,_ux1)+Math.max(_uy0,_uy1))+3)}else kr=0,Ar=B,jr=0,Mr=V;Rs(),zs(),Bs(),Vs(),Hs(),ds(),q&&Us(q,-1);let u=W.map((e,t)=>({j:e,i:t,d:(e.x-U.x)*Qr+(e.y-U.y)*Zr}));for(let e=0;e<Q.length;e++){let t=Q[e].j;Q[e].state!==2&&u.push({j:t,i:3+e,d:(t.x-U.x)*Qr+(t.y-U.y)*Zr})}u.sort((e,t)=>e.d-t.d);for(let e of u)Us(e.j,e.i);if(fs(),hs(),ps(!(_ck||_rot)),_rot){B=n,V=r,Hn=i,vr=a,Wn=o,yr=s,Pr=c,Yr=B>>1,Xr=l,Ws();let e=br>>1,t=Math.cos(ri),u=Math.sin(ri);for(let n=0;n<Ha.count;n++)for(let r=0;r<3;r++){let i=n*tn+r*2,a=Va[i]-e,o=Va[i+1]-e;Va[i]=(B>>1)+t*a+u*o,Va[i+1]=Er-u*a+t*o}}if(_ck){if(_a>.01&&Vr>.5){let e=Math.round(215*_a*(.85+.15*Math.sin(H*23)));for(let t=0;t<B*V;t++)Hn[t]=an(Hn[t],mn,e)}Js()}return ms(),y.bloom=t.bloom,y.vivid=t.vivid+.35*la,y.vignette=t.vignette+.6*la,y.grain=t.grain,y.flash=Oi*R(t.flash,0,1),t.gpuPost||v.apply(Hn,B,V,y),Un}return{get post(){return y},get salvos(){return _svCnt},get salvoLast(){return _svLast},get salvoUnique(){return _svUniq},get grazes(){return _gzCnt},get grazeHealed(){return _gzHeal},missileDown:_mDown,missileUp:_mUp,missileCancel:_mCancel,setParams:po,resize:mo,pointerMove:ho,pointerLeave:go,press:_o,release:vo,replayIntro:Co,toggleView:So,roll(){Gn>1.9&&bo()},get radar(){let e=W[0];return{me:{x:e.x,y:e.y,z:e.z,yaw:e.yaw,pitch:e.pitch},foes:Q.map(e=>({x:e.j.x,y:e.j.y,z:e.j.z,state:e.state,hp:e.hp,atk:e.atk})),lock:ya,locked:ya>=0&&ba>=St,attackers:Q.filter(e=>e.atk&&e.state===0).length}},get kills(){return xa},get hull(){return Math.ceil(Zi)},hullMax:dt,get evades(){return sa},get counters(){return ha},get counterOpen(){return ua>0&&Oo()},get slow(){return la},get threat(){return aa},setFire(e){e&&!Li&&zi>0&&Oo()&&Ma(`empty`),Li=e},get ammo(){let e=lo();return Hi.rounds=Ri,Hi.roundsMax=so(),Hi.gunLoad=zi>0?R(1-zi/Math.max(e,.001),.001,1):0,Hi.missiles=Bi,Hi.missilesMax=co(),Hi.missileLoad=Vi>0?R(1-Vi/Math.max(e,.001),.001,1):0,Hi},missile(){Mo()},loop(e=1){xo(e)},drill(e){if(e!==Sa){if(!Sa||!e){Q.length=0,Zi=dt,ca=0,ua=0,fa=0,ya=-1,ba=0;for(let e of qi)e.target=-1}if(!e||e===`calm`){for(let e of ra)e.on=!1;aa=99}e===`attack`?ia=2.5:e||(ia=16),Sa=e,Lo();for(let t of Q)e||(t.atkT=9+t.wob*2)}},get did(){let e=W[0];return wa.evades=sa,wa.counters=ha,wa.yaw=e.yaw,wa.z=e.z,wa.height=e.z-$(e.x,e.y),wa.boost=tr,wa.lock=ya<0||!Oo()?0:Math.min(1,ba/St),wa.threat=aa,wa.hands=Ca,wa.out=G!==Ot,wa.counterOpen=ua>0&&Oo(),wa.foe=Q.some(e=>e.state===0),wa.gunDry=zi>0,wa.missilesDry=Vi>0,wa},setKeys:yo,step:vs,render:Ys,get width(){return B},get height(){return V},get flames(){return Ha},get view(){return Lr===2?`cockpit`:Lr===1?`chase`:`top`},get audio(){let e=W[0],n=G===kt||G===At||G===jt;Na.boost=tr,Na.speed=(G===Ot?li:e.away?0:Math.hypot(e.vx,e.vy))/Math.max(1,t.speed),Na.cockpit=Vr;let r=e.away?1e9:Math.hypot(e.x-U.x,e.y-U.y,e.z-U.alt);return Na.jet=G===Ot?1:1/(1+(r/(46*no()))**2),Na.air=+!!n,Na.alarm=+!!Pa,Na.spray=Aa,Na.gun=Math.max(+!!fo(),ea*.6),Na.cloud=ga&&G===Ot?1:0,Na.slow=la,Na.threat=aa>90?0:aa<=mt*.85?1:R(1-aa/3.5,.05,.95),Na.lock=ya<0||!Oo()?0:Math.max(.02,Math.min(1,ba/St)),Na},takeSounds(){let e=ja.slice();return ja.length=0,e}}}var Mn=`
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`,Nn=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uA;      // nozzle
uniform vec2 uB;      // a point straight behind it
uniform vec2 uC;      // tip
uniform float uR;     // radius at the nozzle, px
uniform float uTip;   // how much larger things are at the tip (it may be nearer the eye)
uniform float uLen;   // the flame's true length, in nozzle radii
uniform float uPower; // 0..1: how far the thrusters are open
uniform float uAlpha;
uniform vec3 uVis;    // how much of the nozzle, middle and tip the world leaves in view
uniform float uTime;
uniform float uSeed;
uniform float uH;     // canvas height, px

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.02 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return v;
}
vec2 bez(float t) {
  float u = 1.0 - t;
  return u * u * uA + 2.0 * u * t * uB + t * t * uC;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uH - gl_FragCoord.y);
  vec2 dir = uB - uA;
  dir /= max(length(dir), 1e-3);
  vec2 across = vec2(-dir.y, dir.x);
  // this pixel as the nozzle sees it: across and along, in nozzle radii
  vec2 q = vec2(dot(p - uA, across), dot(p - uA, dir)) / uR;
  float flow = uTime * (5.0 + 6.0 * uPower);

  // the exhaust shakes the plume about, more and more the further it gets from the nozzle
  vec2 wq = q * 0.6 + vec2(uSeed * 5.3, -flow * 0.6);
  vec2 warp = vec2(fbm(wq), fbm(wq + vec2(31.7, 11.3))) - 0.47;
  float loose = smoothstep(0.2, 4.0, q.y);
  vec2 pw = p + (across * warp.x + dir * warp.y * 0.6) * uR * loose * 1.1;

  // add up the fire the eye looks through: the plume is a string of soft puffs, narrowing and
  // burning out along its length. Seen end on, they pile up into a white-hot disc.
  float dens = 0.0;
  float halo = 0.0;
  float wsum = 0.0;
  float tsum = 0.0;
  for (int i = 0; i < 20; i++) {
    float ti = (float(i) + 0.5) / 20.0;
    float ri = uR * mix(1.0, uTip, ti) * mix(1.0, 0.5, smoothstep(0.1, 1.0, ti));
    vec2 d = pw - bez(ti);
    float dd = dot(d, d) / (ri * ri);
    // each puff ends at its own edge, so however many pile up the plume is never wider than the nozzle
    float g = max(0.0, 1.0 - dd);
    g *= g;
    float e = pow(1.0 - ti, 0.75);
    dens += g * e;
    wsum += g;
    tsum += g * ti;
    vec2 d0 = p - bez(ti);
    halo += exp(-dot(d0, d0) / (ri * ri) * 0.42) * e;
  }
  float per = uLen / 20.0;
  dens *= per;
  halo *= per;
  float t = wsum > 1e-6 ? tsum / wsum : 1.0;

  // where this pixel is on the plume: across it (in its own radii) and along it
  vec2 tan = mix(uB - uA, uC - uB, t);
  tan /= max(length(tan), 1e-3);
  vec2 off = pw - bez(t);
  float x = (tan.x * off.y - tan.y * off.x) / (uR * mix(1.0, uTip, t));
  float y = t * uLen;

  // streaks of hotter and cooler gas racing down it
  float streak = fbm(vec2(x * 2.4 + uSeed * 2.1, y * 0.8 - flow * 1.5));
  float fire = 1.0 - exp(-dens * 1.45);
  float heat = fire * (0.62 + 0.6 * streak);
  // shock diamonds: bright knots strung along the core, stronger as the thrusters open
  float cell = y / 2.2 - 0.25;
  float knot = abs(fract(cell) - 0.5) * 2.0;
  float dia = smoothstep(1.0, 0.1, knot + abs(x) * 2.2) * exp(-t * 2.2) * (0.3 + 0.7 * uPower) * step(0.0, cell);
  heat = clamp(heat + (dia * 0.5 + uPower * 0.06) * smoothstep(0.05, 0.5, fire), 0.0, 1.0);

  // colour by heat: ember, orange, yellow, white
  vec3 col = mix(vec3(0.6, 0.07, 0.02), vec3(1.0, 0.34, 0.05), smoothstep(0.0, 0.28, heat));
  col = mix(col, vec3(1.0, 0.7, 0.2), smoothstep(0.24, 0.52, heat));
  col = mix(col, vec3(1.0, 0.93, 0.66), smoothstep(0.48, 0.78, heat));
  col = mix(col, vec3(0.96, 0.98, 1.0), smoothstep(0.76, 1.0, heat));
  // a blue skin round the root, where the burn is cleanest
  float skin = (1.0 - smoothstep(0.0, 0.4, t)) * smoothstep(0.03, 0.14, heat) * (1.0 - smoothstep(0.2, 0.5, heat));
  col = mix(col, vec3(0.34, 0.54, 1.0), skin * 0.8);

  float alpha = smoothstep(0.02, 0.42, heat);
  // the light it throws around itself
  float glow = max(0.0, 1.0 - exp(-halo * 0.5) - 0.03) * (0.2 + 0.18 * uPower);

  // nothing in front of the nozzle (unless the flame is seen end on, when it is a disc of fire)
  float sideOn = smoothstep(0.3, 0.6, length(uC - uA) / (uLen * uR));
  float open = mix(1.0, smoothstep(-0.5, 0.3, q.y), sideOn);

  float seen = t < 0.5 ? mix(uVis.x, uVis.y, t * 2.0) : mix(uVis.y, uVis.z, t * 2.0 - 1.0);
  float k = open * seen * uAlpha;
  // colour is sent already multiplied by its strength; the glow adds light without hiding what is behind
  gl_FragColor = vec4(col * alpha + vec3(1.0, 0.46, 0.14) * glow, alpha * 0.88 + glow * 0.2) * k;
}
`;function Pn(e){
  let t=null;
  try{t=e.getContext(`webgl`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`})||e.getContext(`experimental-webgl`,{alpha:!1,antialias:!1,depth:!1,stencil:!1});}catch{}
  if(!t)return null;
  let isSoft=!1;
  try{
    let dbg=t.getExtension(`WEBGL_debug_renderer_info`),rnd=dbg?String(t.getParameter(dbg.UNMASKED_RENDERER_WEBGL)||``):``;
    isSoft=/swiftshader|llvmpipe|software|basic render/i.test(rnd);
  }catch{}
  let compile=(type,src)=>{
    let sh=t.createShader(type);
    if(!sh)return null;
    t.shaderSource(sh,src);t.compileShader(sh);
    if(t.getShaderParameter(sh,t.COMPILE_STATUS))return sh;
    t.deleteShader(sh);return null;
  },link=(vsSrc,fsSrc)=>{
    let vs=compile(t.VERTEX_SHADER,vsSrc),fs=compile(t.FRAGMENT_SHADER,fsSrc),pr=t.createProgram();
    if(!vs||!fs||!pr)return null;
    t.attachShader(pr,vs);t.attachShader(pr,fs);t.bindAttribLocation(pr,0,`p`);t.linkProgram(pr);
    t.deleteShader(vs);t.deleteShader(fs);
    if(t.getProgramParameter(pr,t.LINK_STATUS))return pr;
    t.deleteProgram(pr);return null;
  };
  let vsQuad=`attribute vec2 p;varying vec2 vUv;varying vec2 vFboUv;void main(){vUv=vec2(.5*p.x+.5,.5-.5*p.y);vFboUv=vec2(.5*p.x+.5,.5+.5*p.y);gl_Position=vec4(p,0.,1.);}`,
      fsBloom=`precision mediump float;varying vec2 vUv;uniform sampler2D uScene;uniform vec2 uStep;vec3 hot(vec2 uv){vec3 c=texture2D(uScene,uv).rgb;float lum=dot(c,vec3(.299,.587,.114));float fire=smoothstep(.88,.99,c.r)*smoothstep(.32,.75,c.g)*(1.-smoothstep(.14,.38,c.b))*.7;float w=max(smoothstep(.9,.995,lum),fire);return c*w;}void main(){vec2 d1=uStep*1.35,d2=uStep*2.85;vec3 a=hot(vUv)*.24;a+=(hot(vUv+vec2(d1.x,d1.y))+hot(vUv+vec2(-d1.x,d1.y))+hot(vUv+vec2(d1.x,-d1.y))+hot(vUv+vec2(-d1.x,-d1.y)))*.13;a+=(hot(vUv+vec2(d2.x,0.))+hot(vUv+vec2(-d2.x,0.))+hot(vUv+vec2(0.,d2.y))+hot(vUv+vec2(0.,-d2.y)))*.06;gl_FragColor=vec4(a,1.);}`,
      fsComp=`precision mediump float;varying vec2 vUv;varying vec2 vFboUv;uniform sampler2D uScene;uniform sampler2D uBloom;uniform vec2 uSrc;uniform vec2 uInvSrc;uniform float uSharp;uniform float uCas;uniform float uBloomStr;uniform float uVivid;uniform float uVig;uniform float uFlash;void main(){vec2 tx=vUv*uSrc;vec2 f=clamp((fract(tx)-.5)*uSharp+.5,0.,1.);vec2 uv=(floor(tx)+f)*uInvSrc;vec3 col=texture2D(uScene,uv).rgb;if(uCas>.01){vec3 n=texture2D(uScene,uv+vec2(0.,-uInvSrc.y)).rgb;vec3 s=texture2D(uScene,uv+vec2(0.,uInvSrc.y)).rgb;vec3 w=texture2D(uScene,uv+vec2(-uInvSrc.x,0.)).rgb;vec3 e=texture2D(uScene,uv+vec2(uInvSrc.x,0.)).rgb;vec3 mn=min(min(min(n,s),min(w,e)),col);vec3 mx=max(max(max(n,s),max(w,e)),col);vec3 amp=clamp(min(mn,1.-mx)/max(mx,vec3(1e-4)),0.,1.);vec3 wt=-sqrt(amp)*uCas;col=clamp((col+(n+s+w+e)*wt)/(1.+4.*wt),0.,1.);}if(uFlash>.005)col=mix(col,vec3(1.,.957,.839),uFlash*.59);if(uBloomStr>.005)col=clamp(col+texture2D(uBloom,vFboUv).rgb*uBloomStr,0.,1.);if(uVivid>.005){float l=dot(col,vec3(.299,.587,.114));col=l+(col-l)*(1.+.38*uVivid);col=clamp((col-.5)*(1.+.22*uVivid)+.5+.015*uVivid,0.,1.);}if(uVig>.005){vec2 d=vUv-.5;float v=clamp((dot(d,d)*4.-.3)/1.5,0.,1.);v=v*v*(3.-2.*v);col*=1.-v*uVig*.59;}gl_FragColor=vec4(col,1.);}`;
  let flameProg=link(Mn,Nn),compProg=link(vsQuad,fsComp),bloomProg=isSoft?null:link(vsQuad,fsBloom);
  if(!flameProg||!compProg)return null;

  let quadBuf=t.createBuffer();
  t.bindBuffer(t.ARRAY_BUFFER,quadBuf);
  t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);
  t.enableVertexAttribArray(0);
  t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);

  let makeTex=()=>{
    let tx=t.createTexture();
    t.bindTexture(t.TEXTURE_2D,tx);
    t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE);
    t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);
    t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR);
    t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR);
    return tx;
  };
  let sceneTex=makeTex(),bloomTex=bloomProg?makeTex():null,bloomFbo=bloomProg?t.createFramebuffer():null;
  let texW=0,texH=0,bw=0,bh=0,u8View=null,u8Buf=null;

  let bLoc=bloomProg?{
    uScene:t.getUniformLocation(bloomProg,`uScene`),
    uStep:t.getUniformLocation(bloomProg,`uStep`)
  }:null;
  let cLoc={
    uScene:t.getUniformLocation(compProg,`uScene`),
    uBloom:t.getUniformLocation(compProg,`uBloom`),
    uSrc:t.getUniformLocation(compProg,`uSrc`),
    uInvSrc:t.getUniformLocation(compProg,`uInvSrc`),
    uSharp:t.getUniformLocation(compProg,`uSharp`),
    uCas:t.getUniformLocation(compProg,`uCas`),
    uBloomStr:t.getUniformLocation(compProg,`uBloomStr`),
    uVivid:t.getUniformLocation(compProg,`uVivid`),
    uVig:t.getUniformLocation(compProg,`uVig`),
    uFlash:t.getUniformLocation(compProg,`uFlash`)
  };
  let s=n=>t.getUniformLocation(flameProg,n),
      fA=s(`uA`),fB=s(`uB`),fC=s(`uC`),fR=s(`uR`),fTip=s(`uTip`),fLen=s(`uLen`),fPow=s(`uPower`),fAlp=s(`uAlpha`),fVis=s(`uVis`),fTime=s(`uTime`),fSeed=s(`uSeed`),fH=s(`uH`);

  return{
    isSoftware:isSoft,
    present(pix,sw,sh,post,flCount,flData,scale,timeSec){
      let dw=e.width,dh=e.height;
      if(!dw||!dh||!sw||!sh)return;
      if(!u8View||u8Buf!==pix.buffer||u8View.byteLength!==pix.byteLength){
        u8Buf=pix.buffer;
        u8View=new Uint8Array(pix.buffer,pix.byteOffset,pix.byteLength);
      }
      t.activeTexture(t.TEXTURE0);
      t.bindTexture(t.TEXTURE_2D,sceneTex);
      if(texW!==sw||texH!==sh){
        texW=sw;texH=sh;
        t.texImage2D(t.TEXTURE_2D,0,t.RGBA,sw,sh,0,t.RGBA,t.UNSIGNED_BYTE,u8View);
        if(bloomProg&&bloomTex&&bloomFbo){
          bw=Math.max(32,sw>>2);bh=Math.max(32,sh>>2);
          t.bindTexture(t.TEXTURE_2D,bloomTex);
          t.texImage2D(t.TEXTURE_2D,0,t.RGBA,bw,bh,0,t.RGBA,t.UNSIGNED_BYTE,null);
          t.bindFramebuffer(t.FRAMEBUFFER,bloomFbo);
          t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,bloomTex,0);
          t.bindFramebuffer(t.FRAMEBUFFER,null);
          t.bindTexture(t.TEXTURE_2D,sceneTex);
        }
      }else{
        t.texSubImage2D(t.TEXTURE_2D,0,0,0,sw,sh,t.RGBA,t.UNSIGNED_BYTE,u8View);
      }

      t.bindBuffer(t.ARRAY_BUFFER,quadBuf);
      t.disable(t.SCISSOR_TEST);
      t.disable(t.BLEND);

      let bloomVal=bloomProg&&post?Math.max(0,Math.min(1.5,post.bloom||0)):0;
      if(bloomProg&&bloomFbo&&bloomVal>.01){
        t.bindFramebuffer(t.FRAMEBUFFER,bloomFbo);
        t.viewport(0,0,bw,bh);
        t.useProgram(bloomProg);
        t.uniform1i(bLoc.uScene,0);
        t.uniform2f(bLoc.uStep,1/sw,1/sh);
        t.drawArrays(t.TRIANGLES,0,3);
      }

      t.bindFramebuffer(t.FRAMEBUFFER,null);
      t.viewport(0,0,dw,dh);
      t.useProgram(compProg);
      t.uniform1i(cLoc.uScene,0);
      if(bloomTex){
        t.activeTexture(t.TEXTURE1);
        t.bindTexture(t.TEXTURE_2D,bloomTex);
        t.uniform1i(cLoc.uBloom,1);
      }
      let dispScale=Math.max(1,dw/sw),sharp=Math.max(1.18,dispScale*.84);
      t.uniform2f(cLoc.uSrc,sw,sh);
      t.uniform2f(cLoc.uInvSrc,1/sw,1/sh);
      t.uniform1f(cLoc.uSharp,sharp);
      t.uniform1f(cLoc.uCas,isSoft?0:.15);
      t.uniform1f(cLoc.uBloomStr,bloomVal*.82);
      t.uniform1f(cLoc.uVivid,post?Math.max(0,Math.min(1.5,post.vivid||0)):0);
      t.uniform1f(cLoc.uVig,post?Math.max(0,Math.min(1.5,post.vignette||0)):0);
      t.uniform1f(cLoc.uFlash,post?Math.max(0,Math.min(1,post.flash||0)):0);
      t.drawArrays(t.TRIANGLES,0,3);

      if(flCount>0){
        t.useProgram(flameProg);
        t.enable(t.BLEND);
        t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);
        t.enable(t.SCISSOR_TEST);
        t.uniform1f(fH,dh);
        t.uniform1f(fTime,timeSec%600);
        for(let idx=0;idx<flCount;idx++){
          let n=idx*16,a=(flData[n]+.5)*scale,_=(flData[n+1]+.5)*scale,y=(flData[n+2]+.5)*scale,b=(flData[n+3]+.5)*scale,x=(flData[n+4]+.5)*scale,S=(flData[n+5]+.5)*scale,C=Math.max(1,flData[n+6]*scale),w=flData[n+7],T=C*Math.max(1,w)*4.2+2,E=Math.max(0,Math.floor(Math.min(a,y,x)-T)),D=Math.min(dw,Math.ceil(Math.max(a,y,x)+T)),O=Math.max(0,Math.floor(Math.min(_,b,S)-T)),ee=Math.min(dh,Math.ceil(Math.max(_,b,S)+T));
          if(D>E&&ee>O){
            t.scissor(E,dh-ee,D-E,ee-O);
            t.uniform2f(fA,a,_);t.uniform2f(fB,y,b);t.uniform2f(fC,x,S);
            t.uniform1f(fR,C);t.uniform1f(fTip,w);t.uniform1f(fLen,flData[n+15]);
            t.uniform1f(fPow,flData[n+8]);t.uniform1f(fAlp,flData[n+9]);
            t.uniform3f(fVis,flData[n+10],flData[n+11],flData[n+12]);
            t.uniform1f(fSeed,flData[n+13]);
            t.drawArrays(t.TRIANGLES,0,3);
          }
        }
        t.disable(t.SCISSOR_TEST);
        t.disable(t.BLEND);
      }
      t.activeTexture(t.TEXTURE0);
    },
    dispose(){
      bloomFbo&&t.deleteFramebuffer(bloomFbo);
      bloomTex&&t.deleteTexture(bloomTex);
      sceneTex&&t.deleteTexture(sceneTex);
      bloomProg&&t.deleteProgram(bloomProg);
      compProg&&t.deleteProgram(compProg);
      flameProg&&t.deleteProgram(flameProg);
      quadBuf&&t.deleteBuffer(quadBuf);
    }
  };
}
function dr(){
  let ctx=null,masterGain=null,extBus=null,cockpitFilter=null,hudBus=null;
  let master=.75,enabled=!0,radio=!0,paused=!1;
  let whiteBuf=null,pinkBuf=null,brownBuf=null;
  let turbLow=null,turbWhine=null,jetRoar=null,abRumble=null,abShear=null,windNode=null,sprayNode=null,lockNode=null;
  let nextGunAt=0,nextThreatAt=0,threatFlip=!1,nextAlarmAt=0,alarmFlip=!1,nextSeekAt=0,lockHeld=0,lastUpdateAt=0;

  const clamp=(v,lo,hi)=>v<lo?lo:v>hi?hi:v;
  const now=()=>ctx?ctx.currentTime:0;
  const smooth=(node,val,tau=.1)=>{
    const p=node&&(node.gain||node);
    if(p&&p.setTargetAtTime&&ctx)p.setTargetAtTime(Math.max(0,val),ctx.currentTime,tau);
  };

  const buildBuffers=()=>{
    const sr=ctx.sampleRate,len=Math.floor(sr*2.4);
    whiteBuf=ctx.createBuffer(1,len,sr);
    pinkBuf=ctx.createBuffer(1,len,sr);
    brownBuf=ctx.createBuffer(1,len,sr);
    const w=whiteBuf.getChannelData(0),pk=pinkBuf.getChannelData(0),br=brownBuf.getChannelData(0);
    let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,last=0,seed=2463534242;
    const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return((seed>>>0)/2147483648)-1;};
    for(let i=0;i<len;i++){
      const x=rnd();
      w[i]=x*.85;
      b0=.99886*b0+x*.0555179;
      b1=.99332*b1+x*.0750759;
      b2=.96900*b2+x*.1538520;
      b3=.86650*b3+x*.3104856;
      b4=.55000*b4+x*.5329522;
      b5=-.7616*b5-x*.0168980;
      pk[i]=(b0+b1+b2+b3+b4+b5+b6+x*.5362)*.17;
      b6=x*.115926;
      last=(last+.024*x)/1.024;
      br[i]=clamp(last*3.4,-1,1);
    }
    const fade=Math.min(1024,len>>4);
    for(let i=0;i<fade;i++){
      const k=i/fade;
      w[len-1-i]=w[len-1-i]*k+w[i]*(1-k);
      pk[len-1-i]=pk[len-1-i]*k+pk[i]*(1-k);
      br[len-1-i]=br[len-1-i]*k+br[i]*(1-k);
    }
  };

  const makeLoop=(buf,filterType,freq,q,dest)=>{
    const src=ctx.createBufferSource();
    src.buffer=buf;
    src.loop=!0;
    const flt=ctx.createBiquadFilter();
    flt.type=filterType;
    flt.frequency.value=freq;
    flt.Q.value=q;
    const g=ctx.createGain();
    g.gain.value=0;
    src.connect(flt);flt.connect(g);g.connect(dest);
    src.start();
    return{src,flt,gain:g};
  };

  const start=()=>{
    if(ctx)return;
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    try{ctx=new AC({latencyHint:`interactive`});}catch{try{ctx=new AC();}catch{return;}}
    buildBuffers();

    masterGain=ctx.createGain();
    masterGain.gain.value=enabled?master:0;
    const comp=ctx.createDynamicsCompressor();
    comp.threshold.value=-11;
    comp.knee.value=10;
    comp.ratio.value=4;
    comp.attack.value=.005;
    comp.release.value=.22;
    masterGain.connect(comp);
    comp.connect(ctx.destination);

    extBus=ctx.createGain();
    extBus.gain.value=1;
    cockpitFilter=ctx.createBiquadFilter();
    cockpitFilter.type=`lowpass`;
    cockpitFilter.frequency.value=13500;
    cockpitFilter.Q.value=.65;
    extBus.connect(cockpitFilter);
    cockpitFilter.connect(masterGain);

    hudBus=ctx.createGain();
    hudBus.gain.value=1;
    hudBus.connect(masterGain);

    const o1=ctx.createOscillator(),f1=ctx.createBiquadFilter(),g1=ctx.createGain();
    o1.type=`sawtooth`;o1.frequency.value=72;
    f1.type=`lowpass`;f1.frequency.value=320;f1.Q.value=1.1;
    g1.gain.value=0;
    o1.connect(f1);f1.connect(g1);g1.connect(extBus);o1.start();
    turbLow={osc:o1,flt:f1,gain:g1};

    const o2=ctx.createOscillator(),g2=ctx.createGain();
    o2.type=`sine`;o2.frequency.value=580;
    g2.gain.value=0;
    o2.connect(g2);g2.connect(extBus);o2.start();
    turbWhine={osc:o2,gain:g2};

    jetRoar=makeLoop(pinkBuf,`lowpass`,420,.75,extBus);
    abRumble=makeLoop(brownBuf,`bandpass`,150,.7,extBus);
    abShear=makeLoop(whiteBuf,`bandpass`,850,.55,extBus);
    windNode=makeLoop(pinkBuf,`bandpass`,1100,.7,extBus);
    sprayNode=makeLoop(whiteBuf,`bandpass`,2300,.95,extBus);

    const lo1=ctx.createOscillator(),lo2=ctx.createOscillator(),lg=ctx.createGain();
    lo1.type=`triangle`;lo1.frequency.value=1046;
    lo2.type=`sine`;lo2.frequency.value=1318;
    lg.gain.value=0;
    lo1.connect(lg);lo2.connect(lg);lg.connect(hudBus);
    lo1.start();lo2.start();
    lockNode={o1:lo1,o2:lo2,gain:lg};

    if(ctx.state===`suspended`&&!paused)ctx.resume().catch(()=>{});
  };

  const canPlay=()=>!!(ctx&&enabled&&!paused&&ctx.state===`running`);

  const tone=(f0,dur,type=`sine`,vol=.12,f1=null,bus=null,delay=0)=>{
    if(!canPlay())return;
    const t0=ctx.currentTime+delay;
    const osc=ctx.createOscillator(),g=ctx.createGain();
    osc.type=type;
    osc.frequency.setValueAtTime(Math.max(18,f0),t0);
    if(f1!=null)osc.frequency.exponentialRampToValueAtTime(Math.max(18,f1),t0+dur);
    g.gain.setValueAtTime(.0001,t0);
    g.gain.exponentialRampToValueAtTime(Math.max(.0005,vol),t0+Math.min(.014,dur*.25));
    g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
    osc.connect(g);g.connect(bus||extBus);
    osc.start(t0);osc.stop(t0+dur+.03);
  };

  const noiseShot=(buf,dur,vol,filterType,f0,f1=null,q=.8,bus=null,attack=.01,delay=0)=>{
    if(!canPlay()||!buf)return;
    const t0=ctx.currentTime+delay;
    const src=ctx.createBufferSource(),flt=ctx.createBiquadFilter(),g=ctx.createGain();
    src.buffer=buf;
    src.loop=!0;
    const offset=Math.random()*Math.max(.1,buf.duration-.2);
    flt.type=filterType;
    flt.Q.value=q;
    flt.frequency.setValueAtTime(Math.max(30,f0),t0);
    if(f1!=null)flt.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t0+dur);
    g.gain.setValueAtTime(.0001,t0);
    g.gain.exponentialRampToValueAtTime(Math.max(.0005,vol),t0+Math.min(attack,dur*.4));
    g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
    src.connect(flt);flt.connect(g);g.connect(bus||extBus);
    src.start(t0,offset);src.stop(t0+dur+.04);
  };

  const radioSquelch=(inbound)=>{
    if(!canPlay()||!radio)return;
    noiseShot(whiteBuf,.045,.07,`bandpass`,1800,1400,1.8,hudBus,.004,0);
    const notes=inbound?[620,780,710,860]:[760,640];
    notes.forEach((f,idx)=>{
      tone(f,.075,`sawtooth`,.032,f*(idx%2?.94:1.05),hudBus,.05+idx*.085);
    });
    const endDelay=.06+notes.length*.085;
    noiseShot(whiteBuf,.055,.065,`bandpass`,1650,1200,1.6,hudBus,.004,endDelay);
  };

  const play=name=>{
    if(!canPlay())return;
    switch(name){
      case`missile`:
        tone(145,.11,`triangle`,.18,62,extBus);
        tone(210,.52,`sawtooth`,.11,920,extBus,.02);
        noiseShot(whiteBuf,.62,.24,`bandpass`,1600,3400,.75,extBus,.015);
        break;
      case`salvo`:
        tone(130,.14,`sawtooth`,.2,54,extBus);
        tone(520,.1,`triangle`,.08,1040,hudBus);
        tone(780,.14,`triangle`,.085,1560,hudBus,.06);
        noiseShot(whiteBuf,.22,.16,`bandpass`,1800,3600,.9,extBus,.006);
        break;
      case`lockPip1`:
      case`lockPip2`:
      case`lockPip3`:
      case`lockPip4`:{
        const idx=(name.charCodeAt(7)-49)&3,f=[988,1175,1397,1661][idx];
        tone(f,.065,`triangle`,.075,f*1.06,hudBus);
        tone(f*1.5,.05,`sine`,.04,null,hudBus,.015);
        break;
      }
      case`tailLock`:
        tone(1480,.055,`triangle`,.075,1760,hudBus);
        tone(1760,.085,`triangle`,.08,2093,hudBus,.055);
        break;
      case`graze`:
        tone(128,.34,`sine`,.26,32,extBus);
        tone(620,.38,`sawtooth`,.11,135,extBus,.01);
        noiseShot(whiteBuf,.36,.28,`bandpass`,3400,320,1.15,extBus,.006);
        noiseShot(pinkBuf,.48,.24,`lowpass`,1100,180,.75,extBus,.02);
        tone(1046,.09,`triangle`,.055,1397,hudBus,.04);
        break;
      case`foeMissile`:
        tone(1380,.11,`square`,.055,920,hudBus);
        tone(1380,.11,`square`,.055,920,hudBus,.14);
        noiseShot(pinkBuf,.45,.16,`bandpass`,1200,2600,.9,extBus,.02);
        break;
      case`release`:
        tone(290,.075,`triangle`,.14,82,extBus);
        noiseShot(whiteBuf,.05,.09,`bandpass`,2200,900,1.5,extBus,.003);
        break;
      case`explosion`:
      case`kill`:{
        const big=name===`kill`?1.18:1;
        tone(135,.85,`sine`,.36*big,24,extBus);
        tone(78,.65,`triangle`,.22*big,22,extBus,.03);
        noiseShot(brownBuf,.95,.46*big,`lowpass`,460,110,.7,extBus,.008);
        noiseShot(pinkBuf,.85,.28*big,`bandpass`,950,240,.65,extBus,.012);
        if(name===`kill`)tone(880,.16,`triangle`,.055,1320,hudBus,.08);
        break;
      }
      case`blast`:
        tone(195,.36,`sine`,.26,38,extBus);
        noiseShot(brownBuf,.44,.32,`lowpass`,780,160,.8,extBus,.006);
        noiseShot(whiteBuf,.26,.16,`bandpass`,1500,420,.8,extBus,.005);
        break;
      case`hit`:
        tone(460,.14,`sawtooth`,.16,78,extBus);
        tone(1420,.06,`triangle`,.08,620,hudBus);
        noiseShot(whiteBuf,.14,.18,`bandpass`,2400,700,1.1,extBus,.003);
        break;
      case`splash`:
        tone(118,.32,`sine`,.2,38,extBus);
        noiseShot(pinkBuf,.72,.26,`bandpass`,520,2100,.85,extBus,.02);
        noiseShot(whiteBuf,.55,.15,`highpass`,1600,2800,.7,extBus,.04);
        break;
      case`eject`:
        tone(220,.45,`sawtooth`,.2,58,extBus);
        noiseShot(brownBuf,.75,.34,`lowpass`,1200,280,.7,extBus,.006);
        noiseShot(whiteBuf,.55,.24,`bandpass`,2200,900,.8,extBus,.005);
        break;
      case`chute`:
        tone(165,.18,`triangle`,.14,68,extBus);
        noiseShot(pinkBuf,.75,.24,`bandpass`,1500,520,.75,extBus,.02);
        break;
      case`flyby`:
        tone(680,1.15,`sawtooth`,.12,145,extBus);
        noiseShot(pinkBuf,1.2,.3,`bandpass`,1900,320,.85,extBus,.28);
        break;
      case`seat`:
        tone(145,.13,`sine`,.18,46,extBus);
        noiseShot(pinkBuf,.09,.12,`lowpass`,700,240,.9,extBus,.004);
        break;
      case`canopy`:
        tone(240,.46,`sine`,.065,320,hudBus);
        tone(190,.09,`triangle`,.13,72,hudBus,.42);
        break;
      case`kick`:
        tone(82,.55,`sawtooth`,.15,245,extBus);
        noiseShot(brownBuf,.6,.28,`bandpass`,220,680,.75,extBus,.04);
        break;
      case`roll`:
        noiseShot(pinkBuf,.46,.18,`bandpass`,420,1350,.9,extBus,.08);
        break;
      case`swish`:
        tone(740,.065,`sine`,.045,1080,hudBus);
        noiseShot(pinkBuf,.18,.09,`bandpass`,900,2200,1.1,hudBus,.02);
        break;
      case`cloud`:
        noiseShot(pinkBuf,.5,.14,`lowpass`,820,380,.6,extBus,.1);
        break;
      case`evade`:
        noiseShot(whiteBuf,.32,.2,`bandpass`,2800,380,1.2,extBus,.02);
        tone(880,.11,`triangle`,.075,1174,hudBus,.02);
        tone(1174,.16,`triangle`,.085,1568,hudBus,.11);
        break;
      case`slowmo`:
        tone(240,.55,`sine`,.2,44,hudBus);
        noiseShot(brownBuf,.5,.22,`lowpass`,600,95,.8,extBus,.02);
        break;
      case`empty`:
        tone(260,.045,`square`,.055,190,hudBus);
        tone(200,.045,`square`,.045,150,hudBus,.065);
        break;
      case`reload`:
        tone(340,.05,`triangle`,.07,520,hudBus);
        tone(988,.09,`triangle`,.065,1318,hudBus,.06);
        break;
      case`radioIn`:
        radioSquelch(!0);
        break;
      case`radioOut`:
        radioSquelch(!1);
        break;
      default:
        break;
    }
  };

  const fireCannonTick=(strength)=>{
    if(!canPlay())return;
    const v=clamp(strength,.25,1);
    tone(168,.048,`sawtooth`,.12*v,56,extBus);
    noiseShot(whiteBuf,.042,.15*v,`bandpass`,2100,850,1,extBus,.002);
  };

  const update=a=>{
    if(!ctx||!turbLow||!a)return;
    const t=ctx.currentTime;
    const dt=lastUpdateAt>0?Math.min(.1,Math.max(0,t-lastUpdateAt)):.016;
    lastUpdateAt=t;

    const spd=clamp(a.speed||0,0,2.2);
    const jet=clamp(a.jet==null?1:a.jet,0,1.5);
    const bst=clamp(a.boost||0,0,1);
    const air=clamp(a.air||0,0,1.5);
    const ck=clamp(a.cockpit||0,0,1);
    const slw=clamp(a.slow||0,0,1);
    const cld=clamp(a.cloud||0,0,1);
    const spr=clamp(a.spray||0,0,1.5);
    const gun=clamp(a.gun||0,0,1);
    const thr=clamp(a.threat||0,0,1);
    const lck=clamp(a.lock||0,0,1);
    const alm=a.alarm>0?1:0;

    const pitchScale=1-.38*slw;
    const ckFreq=(13500-12450*Math.pow(ck,.75))*(1-.55*slw);
    cockpitFilter.frequency.setTargetAtTime(Math.max(280,ckFreq),t,.07);

    turbLow.osc.frequency.setTargetAtTime((64+46*spd+28*bst)*pitchScale,t,.08);
    turbLow.flt.frequency.setTargetAtTime(240+220*spd+240*bst,t,.1);
    smooth(turbLow.gain,jet*(.095+.045*spd+.04*bst),.12);

    turbWhine.osc.frequency.setTargetAtTime((510+340*spd+290*bst)*pitchScale,t,.09);
    smooth(turbWhine.gain,jet*(.014+.018*spd+.016*bst)*(1-.35*ck),.12);

    jetRoar.flt.frequency.setTargetAtTime((300+320*spd+380*bst)*pitchScale,t,.12);
    smooth(jetRoar.gain,jet*(.2+.12*spd+.12*bst),.14);

    abRumble.flt.frequency.setTargetAtTime(125+175*bst,t,.08);
    smooth(abRumble.gain,jet*bst*.46,.09);
    abShear.flt.frequency.setTargetAtTime(780+720*bst,t,.08);
    smooth(abShear.gain,jet*bst*bst*.18,.09);

    windNode.flt.frequency.setTargetAtTime(720+680*spd+450*air-220*cld,t,.15);
    smooth(windNode.gain,Math.min(.55,air*.38+jet*(.06+.11*spd)+cld*.15),.16);

    sprayNode.flt.frequency.setTargetAtTime(1950+650*spr,t,.12);
    smooth(sprayNode.gain,spr*.2,.12);

    if(gun>.05&&canPlay()){
      if(t>=nextGunAt){
        fireCannonTick(gun);
        nextGunAt=t+.054;
      }
    }else if(nextGunAt<t-.1){
      nextGunAt=t;
    }

    if(lck>=1&&thr<=0){
      lockHeld+=dt;
      const duck=lockHeld>2.2?Math.max(.38,1-(lockHeld-2.2)*.25):1;
      smooth(lockNode.gain,.042*duck,.04);
    }else{
      lockHeld=0;
      smooth(lockNode.gain,0,.04);
      if(lck>.03&&thr<=0&&canPlay()&&t>=nextSeekAt){
        tone(540+240*lck,.038,`sawtooth`,.026+.016*lck,480+200*lck,hudBus);
        nextSeekAt=t+(.15-.085*lck);
      }
    }

    if(thr>0&&canPlay()&&t>=nextThreatAt){
      threatFlip=!threatFlip;
      if(thr>=1){
        tone(threatFlip?1760:1420,.055,`square`,.065,null,hudBus);
        nextThreatAt=t+.075;
      }else{
        tone(1220+260*thr,.065,`triangle`,.045+.025*thr,null,hudBus);
        nextThreatAt=t+Math.max(.095,.42-.31*thr);
      }
    }

    if(alm&&thr<.8&&canPlay()&&t>=nextAlarmAt){
      alarmFlip=!alarmFlip;
      tone(alarmFlip?1180:880,.11,`sawtooth`,.05,null,hudBus);
      nextAlarmAt=t+.16;
    }
  };

  const unlock=()=>{
    if(!ctx)start();
    if(ctx&&ctx.state===`suspended`&&!paused){
      ctx.resume().catch(()=>{});
    }
    if(ctx&&masterGain){
      masterGain.gain.setTargetAtTime(enabled?master:0,now(),.04);
    }
  };

  const onFirstGesture=()=>{
    if(enabled)unlock();
  };
  if(typeof window!==`undefined`){
    window.addEventListener(`pointerdown`,onFirstGesture,{passive:!0});
    window.addEventListener(`keydown`,onFirstGesture,{passive:!0});
    window.addEventListener(`touchstart`,onFirstGesture,{passive:!0});
  }

  return{
    unlock,
    get started(){return!!(ctx&&ctx.state===`running`);},
    get on(){return enabled;},
    play,
    update,
    setVolume:v=>{
      master=clamp(v,0,1);
      if(ctx&&masterGain)masterGain.gain.setTargetAtTime(enabled?master:0,now(),.05);
    },
    setOn:on=>{
      enabled=!!on;
      if(enabled)unlock();
      if(ctx&&masterGain)masterGain.gain.setTargetAtTime(enabled?master:0,now(),.05);
    },
    chime:(n=2)=>{
      if(!canPlay())return;
      if(n>=3){
        tone(659.25,.12,`triangle`,.075,null,hudBus,0);
        tone(987.77,.12,`triangle`,.08,null,hudBus,.09);
        tone(1318.5,.22,`triangle`,.09,null,hudBus,.18);
      }else{
        tone(880,.1,`triangle`,.07,null,hudBus,0);
        tone(1318.5,.16,`triangle`,.08,null,hudBus,.08);
      }
    },
    setRadio:r=>{radio=!!r;},
    pause:p=>{
      paused=!!p;
      if(!ctx)return;
      if(paused)ctx.suspend().catch(()=>{});
      else if(enabled)ctx.resume().catch(()=>{});
    },
    dispose:()=>{
      if(typeof window!==`undefined`){
        window.removeEventListener(`pointerdown`,onFirstGesture);
        window.removeEventListener(`keydown`,onFirstGesture);
        window.removeEventListener(`touchstart`,onFirstGesture);
      }
      const c=ctx;
      ctx=null;turbLow=turbWhine=jetRoar=abRumble=abShear=windNode=sprayNode=lockNode=null;
      if(c)c.close().catch(()=>{});
    }
  };
}var fr=[{id:`turn`,group:`飞行`,drill:`calm`},{id:`climb`,group:`飞行`,drill:`calm`},{id:`dive`,group:`飞行`,drill:`calm`},{id:`view`,group:`飞行`,drill:`calm`},{id:`lock`,group:`战斗`,drill:`target`},{id:`missile`,group:`战斗`,drill:`target`}];function pr(e,t,n,r){
  let i=t===`ps`||t===`pad`,a=t===`ps`,o=t===`touch`,s=n?`S`:`W`,c=n?`W`:`S`,l=i?a?`按 ○`:`按 B`:o?`点按导弹`:`按 G`;
  switch(e){
    case`turn`:return{title:`转向`,how:i?`左右移动左摇杆。`:o?`向左或向右拖动。`:`按 A / D 或 ← / →。`};
    case`climb`:return{title:`爬升`,how:i?n?`向后拉摇杆。`:`向前推摇杆。`:o?n?`向下拖动。`:`向上拖动。`:`按住 ${s} 或对应方向键。`};
    case`dive`:return{title:`俯冲`,how:(i?n?`向前推摇杆。`:`向后拉摇杆。`:o?n?`向上拖动。`:`向下拖动。`:`按住 ${c} 或对应方向键。`)+` 接近地面前及时拉平。`};
    case`view`:return{title:`切换视角`,how:`${i?`按 ${a?`△`:`Y`}。`:o?`点按视角。`:`按 Q。`} 每次会依次切换俯视、追尾和座舱视角。`};
    case`lock`:return{title:`宽视场锁定`,how:`训练无人机已出现在前方空域。将它纳入前方宽视场即可自动快锁（绕至敌机尾后可瞬间秒锁）。`};
    case`missile`:return{title:`弧线导弹与齐射`,how:`${l}发射弧线追踪导弹（长按可同时锁定多目标漫天齐射）。`}
  }
}function mr(e,t){let n=[],r=-1,i=`do`,a=0,o=`pointer`,s={rolls:0,back:0,fwd:0,rounds:0,launched:0,downed:0,struck:0,evades:0,counters:0},c=0,l=0,u=0,d=0,f=0,p=0,m=`top`,h=!1,g=0,_=``,v=()=>{let t=e.did;s.rolls=t.rolls,s.back=t.back,s.fwd=t.fwd,s.rounds=t.rounds,s.launched=t.launched,s.downed=t.downed,s.struck=t.struck,s.evades=t.evades,s.counters=t.counters},y=t=>{r=t,i=`do`,c=0,l=0,u=0,d=0,h=!1,g=99;let a=e.did;f=a.yaw,p=a.z,m=e.view,e.drill(n[t].drill)},b=()=>{r+1<n.length?y(r+1):(i=`end`,a=4,e.drill(``),t.chime(3))},x=(a,o)=>{let s=n[r],c=e.view,l=Math.round(Math.min(1,Math.max(0,a))*40)/40,u=`${r}|${i}|${l}|${o}|${c}`;u!==_&&(_=u,t.change({index:r,count:n.length,id:s.id,group:s.group,phase:i,progress:l,hint:o,view:c}))},S=()=>i===`end`,C=()=>{r<0||(r=-1,_=``,e.drill(``),t.change(null))};return{get on(){return r>=0},setFlyer(e){o=e},start(e){n=fr.filter(t=>t.group===`战斗`?e.armed:t.id!==`eject`||e.crash),_=``,v(),y(0),x(0,``)},stop:C,skip(){r<0||i===`end`||(v(),b(),x(+!!S(),``))},tick(_){if(r<0)return;let y=e.did;if(i===`end`){a-=_,a<=0?C():x(1,``);return}if(i===`done`){a-=_,a<=0&&b(),x(S()||i===`done`?1:0,``);return}let w=n[r].id,T=0,E=``,D=Math.atan2(Math.sin(y.yaw-f),Math.cos(y.yaw-f)),O=y.z-p;f=y.yaw,p=y.z,y.struck>s.struck&&(s.struck=y.struck,g=0),g+=_;let ee=e.view===`top`&&o===`touch`?`先点按视角按钮，俯视角下拖动只能转向。`:``;if(y.out&&w!==`eject`)E=`新飞机正在赶来，请保持等待。`;else switch(w){case`turn`:y.hands&&Math.abs(D)<.5&&(c+=Math.abs(D)),T=c/1.3;break;case`climb`:y.hands&&O>0&&O<30&&(l+=O),T=l/45,E=ee;break;case`dive`:y.hands&&O<0&&O>-30&&(u-=O),T=u/45,E=ee||(y.height<50?`高度太低，先爬升一点再俯冲。`:``);break;case`thrust`:y.boost>.6&&(d+=_),T=d/1.5;break;case`view`:T=e.view===m?0:1;break;case`roll`:T=+(y.rolls>s.rolls);break;case`backflip`:T=+(y.back>s.back),E=ee;break;case`frontflip`:T=+(y.fwd>s.fwd),E=ee||(y.height<170?`先爬升，翻转需要足够空间。`:``);break;case`lock`:T=y.lock,E=y.foe?``:`新的训练无人机正在接近。`;break;case`missile`:T=+(y.downed>s.downed),E=y.foe?y.missilesDry?`导弹耗尽，正在重新装填。`:y.lock<1&&y.launched===s.launched?`先锁定目标，保持敌机在前方直到瞄准框变红。`:``:`新的训练无人机正在接近。`;break;case`dodge`:T=+(y.evades>s.evades),E=y.threat<90?`导弹来袭，两圈重合时滚转。`:g<3.5?`刚才被命中了，下一枚马上来。`:`敌机正在从后方绕入。`;break;case`counter`:T=+(y.counters>s.counters),E=y.counterOpen?`现在，发射！`:y.threat<90?`导弹来袭，先躲开。`:`等待下一枚导弹。`;break;case`eject`:y.out&&(h=!0),T=h?y.out?.5:1:0,E=h?`很好，新飞机正在接近。`:y.boost>.3?`关闭加力，开启加力会让飞机翻转。`:``}T>=1&&(i=`done`,a=w===`dodge`?.3:1,E=``,v(),t.chime(2)),x(T,E)}}}var hr=Object.keys(Se),gr=e=>/054c|dualsense|dualshock|playstation/i.test(e)?`ps`:`pad`,U=(e,t)=>{
  let n=e===`ps`||e===`pad`,r=e!==`pad`,i=e===`touch`,
  a=n?[[`转向`,`左摇杆`],[`爬升 / 俯冲`,t.stick?`后拉爬升，前推俯冲`:`前推爬升，后拉俯冲`],[`加力燃烧`,`R2 扳机`],[`切换视角`,r?`△`:`Y`]]
     :i?[[`转向`,`左右拖动`],[`爬升 / 俯冲`,t.stick?`向下拖动爬升，向上拖动俯冲`:`向上拖动爬升，向下拖动俯冲`],[`加力燃烧`,`按住加力按钮`],[`切换视角`,`视角按钮`]]
     :[[`转向`,`A / D 或 ← / →`],[`爬升 / 俯冲`,`W / S 或 ↑ / ↓`],[`加力燃烧`,`按住 Shift`],[`切换视角`,`Q`],[`声音开关`,`M`]],
  o=n?[[`战术滚转`,r?`×`:`A`],[`筋斗翻转`,`L1 / R1`]]
     :i?[[`战术滚转`,`点按滚转按钮`]]
     :[[`战术滚转`,`Space（空格键）`],[`筋斗翻转`,`按住 Shift + 持续拉升/俯冲`]],
  s=[[`宽视场快锁`,`敌机进入前方大视野自动快锁，绕至敌机尾后瞬间秒锁`],[`导弹 / 齐射`,n?r?`点按 ○ 快射 / 长按 ○ 多目标齐射`:`点按 B 快射 / 长按 B 多目标齐射`:i?`点按导弹快射 / 长按多目标齐射`:`点按 G 弧线快射 / 长按 G 多目标漫天齐射`],[`机炮射击`,n?r?`□`:`X`:i?`自动/导弹`:`按住 F`],[`掠袭机动`,`高速近距擦肩掠过敌机触发音爆机动并回复 1 格装甲`]];
  if(t.hunted)s.push([`规避与反击`,`来袭双圈重合时按 Space 滚转规避，触发慢动作后按 G 三连反击`]);
  let c=[{title:`飞行`,rows:a},{title:`特技`,rows:o}];
  return t.armed&&c.push({title:`战斗`,rows:s}),c
},_r={
  ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,ArrowUp:`up`,KeyW:`up`,ArrowDown:`down`,KeyS:`down`,ShiftLeft:`boost`,ShiftRight:`boost`,TouchBoost:`boost`
};
function W({pixelSize:e=1.5,showHint:t=!0,touchControls:n=`auto`,sound:r=!0,volume:i=.75,radio:a=!0,...o}){
  let s=(0,d.useRef)(null),
  [sndOn,setSndOn]=(0,d.useState)(()=>{
    try{let v=window.localStorage?.getItem(`fly_sound`);if(v!==null)return v!==`0`;}catch{}
    return!!r;
  }),
  c=()=>{let inst=s.current;inst&&inst.unlock()},
  l=(0,d.useRef)(c);
  l.current=c;
  let toggleSound=()=>{
    setSndOn(prev=>{
      let next=!prev;
      try{window.localStorage?.setItem(`fly_sound`,next?`1`:`0`);}catch{}
      let inst=s.current;
      if(inst){inst.setOn(next);if(next){inst.unlock();inst.chime(2);}}
      return next;
    });
    he.current?.focus({preventScroll:!0});
  },
  toggleSoundRef=(0,d.useRef)(toggleSound);
  toggleSoundRef.current=toggleSound;

  let[u,f]=(0,d.useState)(!1),[m,h]=(0,d.useState)(!1);
  (0,d.useEffect)(()=>{
    try{window.localStorage?.removeItem(`fly_quality`);}catch{}
    window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches&&h(!0)
  },[]);
  let g=n===`on`||n===`auto`&&m,_=(0,d.useRef)(g);
  _.current=g;
  let[v,y]=(0,d.useState)(!1),[b,x]=(0,d.useState)(!1),[S,C]=(0,d.useState)(0),w=(0,d.useRef)(0),[fps,setFps]=(0,d.useState)(60),fpsAcc=(0,d.useRef)({f:0,t:0}),[T,E]=(0,d.useState)(!1),D=(0,d.useRef)(!1),[O,ee]=(0,d.useState)([6,6]),te=(0,d.useRef)(-1),[k,ne]=(0,d.useState)({rounds:0,roundsMax:0,gunLoad:0,missiles:0,missilesMax:0,missileLoad:0}),A=(0,d.useRef)(``),[re,ie]=(0,d.useState)(null),j=(0,d.useRef)(0),M=(0,d.useRef)(0),svRef=(0,d.useRef)(0),gzRef=(0,d.useRef)(0),ae=(0,d.useRef)(0),oe=(0,d.useRef)(``),[se,ce]=(0,d.useState)(``),le=(0,d.useRef)(!1),N=()=>{oe.current&&!le.current&&(oe.current=``,ce(``))},ue=(0,d.useRef)(N);
  ue.current=N;
  let de=(0,d.useRef)(new Set),fe=(0,d.useRef)(()=>{}),pe=(0,d.useRef)(null),P={...Se};
  for(let k2 of hr){let v2=o[k2];v2!=null&&(P[k2]=v2)}
  u&&(P.flameStyle=`pixel`);
  P.gpuPost=!u;
  let me=JSON.stringify(P),he=(0,d.useRef)(null),ge=(0,d.useRef)(null),_e=(0,d.useRef)(null),ve=(0,d.useRef)(null),ye=(0,d.useRef)(P),be=(0,d.useRef)(e),xe=(0,d.useRef)({pad:!1,mouse:!1,touch:!1,key:!1}),F=(0,d.useRef)(sndOn),I=(0,d.useRef)(i);
  F.current=sndOn,I.current=i;
  let Ce=(0,d.useRef)(a);
  Ce.current=a;
  let we=(0,d.useRef)(1.6),Te=(0,d.useRef)(()=>{}),[Ee,De]=(0,d.useState)(!1),Oe=(0,d.useRef)(!1),[ke,Ae]=(0,d.useState)(`pointer`),je=e2=>{
    e2!==Oe.current&&(Oe.current=e2,De(e2),e2&&(Ae(oe.current||(_.current?`touch`:`pointer`)),xe.current.mouse=!1,xe.current.touch=!1,xe.current.key=!1,x(!1),ve.current?.setFire(!1),ve.current?.missileCancel?.(),ve.current?.pointerLeave()),he.current?.focus({preventScroll:!0}))
  },Me=(0,d.useRef)(je);
  Me.current=je;
  let Ne=(0,d.useRef)(null),[Pe,Fe]=(0,d.useState)(null),Ie=()=>oe.current||(_.current?`touch`:`pointer`),Le=e2=>{
    let t2=Ne.current;
    t2&&e2!==t2.on&&(e2?(Me.current(!1),t2.setFlyer(Ie()),t2.start({armed:ye.current.weapons,crash:ye.current.crash})):t2.stop(),he.current?.focus({preventScroll:!0}))
  },Re=(0,d.useRef)(Le);
  Re.current=Le;
  let[ze,Be]=(0,d.useState)(!1),[Ve,He]=(0,d.useState)(0);
  (0,d.useEffect)(()=>{
    let e2=performance.now(),t2=0,n2=r2=>{let i2=Math.min(1,(r2-e2)/2400);He(i2),i2<1?t2=requestAnimationFrame(n2):setTimeout(()=>Be(!1),260)};
    return t2=requestAnimationFrame(n2),()=>cancelAnimationFrame(t2)
  },[]);
  let Ue=()=>{l.current(),Be(!1),window.setTimeout(()=>Re.current(!0),120)},We=()=>{Ne.current?.skip(),he.current?.focus({preventScroll:!0})};
  ye.current=P,be.current=e;
  (0,d.useEffect)(()=>{
    let e2=he.current,t2=ge.current,u2=_e.current;
    if(!e2||!t2)return;
    let d2=u2?Pn(u2):null,p2=!d2;
    let n2=p2?(t2.getContext(`2d`,{alpha:!1})||t2.getContext(`2d`)):null;
    if(p2)f(!0);
    let initP={...ye.current,gpuPost:!!d2,flameStyle:d2?ye.current.flameStyle:`pixel`};
    let r2=jn(initP);
    ve.current=r2;
    let i2=dr();
    i2.setOn(F.current),i2.setVolume(I.current),i2.setRadio(Ce.current),s.current=i2;
    let a2=mr(r2,{change:Fe,chime:cnt=>i2.chime(cnt)});
    Ne.current=a2;
    let o2=()=>i2.pause(document.hidden);
    document.addEventListener(`visibilitychange`,o2);
    let c2=null,govScale=1,lastGovAt=performance.now()+2600;
    let m2=ev=>{
      ev.preventDefault();
      d2=null;p2=!0;
      n2=t2.getContext(`2d`,{alpha:!1})||t2.getContext(`2d`);
      f(!0);
      h2();
    };
    u2?.addEventListener(`webglcontextlost`,m2);
    let h2=()=>{
      let cw=e2.clientWidth,ch=e2.clientHeight;
      if(!cw||!ch)return;
      let soft=p2||!!d2?.isSoftware,
          minPx=(soft?1.95:Math.max(1.45,be.current||1.5))*govScale,
          budget=(soft?156e3:290e3)/(govScale*govScale),
          targetPx=Math.max(minPx,Math.sqrt(cw*ch/budget)),
          sw=Math.max(64,Math.round(cw/targetPx)),
          sh=Math.max(64,Math.round(ch/targetPx));
      if(r2.width!==sw||r2.height!==sh){
        t2.width=sw;t2.height=sh;
        r2.resize(sw,sh);c2=null;
      }
      t2.style.width=cw+`px`;t2.style.height=ch+`px`;t2.style.left=`0px`;t2.style.top=`0px`;
      if(u2){
        let maxDpr=soft?1:1.75,dpr=Math.min(maxDpr,window.devicePixelRatio||1),uw=Math.round(cw*dpr),uh=Math.round(ch*dpr);
        (u2.width!==uw||u2.height!==uh)&&(u2.width=uw,u2.height=uh);
        u2.style.width=cw+`px`;u2.style.height=ch+`px`;u2.style.left=`0px`;u2.style.top=`0px`;
      }
      we.current=cw/sw;
    };
    Te.current=h2,h2();
    let g2=new ResizeObserver(h2);
    g2.observe(e2);
    let v2=0,b2=performance.now(),S2=xe.current;
    S2.pad=!1,S2.mouse=!1,S2.touch=!1,S2.key=!1;
    let T2={turn:0,climb:0,thrust:0,roll:!1,gun:!1,missile:!1,view:!1,back:!1,fwd:!1,menu:!1,train:!1,skip:!1,off:!0},
    O2=id=>{oe.current!==id&&(oe.current=id,ce(id))},
    k2=()=>{
      if(T2.off||!navigator.getGamepads)return;
      let gp=null;
      try{
        let list=navigator.getGamepads();
        for(let idx=0;idx<list.length;idx++){
          let item=list[idx];
          item&&item.connected&&(!gp||item.mapping===`standard`&&gp.mapping!==`standard`)&&(gp=item)
        }
      }catch{T2.off=!0;return}
      let gt=0,gc=0,gth=0,gro=!1,ggu=!1,gmi=!1,gvw=!1,gbk=!1,gfw=!1,gmn=!1,gtr=!1,gsk=!1;
      if(gp){
        let dz=val=>Math.abs(val)<.16?0:Math.sign(val)*(Math.abs(val)-.16)/.84,
            bt=idx=>{let btn=gp.buttons[idx];return btn?btn.value||+!!btn.pressed:0};
        gt=dz(gp.axes[0]||0)+ +(bt(15)>.5)-+(bt(14)>.5),
        gc=-dz(gp.axes[1]||0)+ +(bt(12)>.5)-+(bt(13)>.5),
        gth=bt(7)<.06?0:bt(7),
        gro=bt(0)>.5,gmi=bt(1)>.5,ggu=bt(2)>.5,gvw=bt(3)>.5,gbk=bt(4)>.5,gfw=bt(5)>.5,gmn=bt(9)>.5,gtr=bt(8)>.5,gsk=bt(11)>.5,
        (gt||gc||gth||gro||ggu||gmi||gvw||gbk||gfw||gmn||gtr||gsk)&&O2(gr(gp.id)),
        (gro||ggu||gmi||gvw||gbk||gfw||gmn||gtr||gsk)&&l.current()
      }
      if(gmn&&!T2.menu&&Me.current(!Oe.current),gtr&&!T2.train&&!Oe.current&&Re.current(!a2.on),gsk&&!T2.skip&&!Oe.current&&a2.skip(),T2.menu=gmn,T2.train=gtr,T2.skip=gsk,Oe.current){
        T2.roll=gro,T2.missile=gmi,T2.view=gvw,T2.back=gbk,T2.fwd=gfw;return
      }
      gro&&!T2.roll&&r2.roll(),gmi&&!T2.missile&&r2.missileDown(),!gmi&&T2.missile&&r2.missileUp(),gbk&&!T2.back&&r2.loop(1),gfw&&!T2.fwd&&r2.loop(-1),ggu!==T2.gun&&(S2.pad=ggu,r2.setFire(S2.pad||S2.mouse||S2.touch||S2.key)),gvw&&!T2.view&&r2.toggleView();
      let changed=gt!==T2.turn||gc!==T2.climb||gth!==T2.thrust;
      T2.turn=gt,T2.climb=gc,T2.thrust=gth,T2.roll=gro,T2.gun=ggu,T2.missile=gmi,T2.back=gbk,T2.fwd=gfw,T2.view=gvw,le.current=gt!==0||gc!==0||gth!==0,(changed||gt!==0||gc!==0)&&P2()
    },
    re2=ev=>{T2.off=!1;O2(gr(ev.gamepad.id))},
    se2=()=>{le.current=!1,ue.current()};
    window.addEventListener(`gamepadconnected`,re2),window.addEventListener(`gamepaddisconnected`,se2);
    let N2=ts=>{
      v2=requestAnimationFrame(N2);
      let dt=Math.min(.05,Math.max(0,(ts-b2)/1e3));
      if(b2=ts,!r2.width)return;
      k2(),Oe.current||(r2.step(dt),a2.on&&(a2.setFlyer(oe.current||(_.current?`touch`:`pointer`)),a2.tick(dt)));
      let snds=r2.takeSounds();
      try{
        for(let idx=0;idx<snds.length;idx++)i2.play(snds[idx]);
        i2.update(r2.audio);
      }catch{}
      fpsAcc.current.f++;
      if(ts-fpsAcc.current.t>=500){
        if(fpsAcc.current.t>0){
          let curFps=Math.min(240,Math.max(1,Math.round(fpsAcc.current.f*1000/(ts-fpsAcc.current.t))));
          setFps(curFps);
          if(ts>lastGovAt&&!document.hidden){
            if(curFps<26&&govScale<1.34){govScale=Math.min(1.36,govScale+.12);lastGovAt=ts+1400;h2();}
            else if(curFps>=54&&govScale>1.01){govScale=Math.max(1,govScale-.08);lastGovAt=ts+1800;h2();}
          }
        }
        fpsAcc.current.f=0;fpsAcc.current.t=ts;
      }
      r2.kills!==w.current&&(w.current=r2.kills,C(r2.kills)),
      r2.hull!==te.current&&(te.current=r2.hull,ee([r2.hull,r2.hullMax]));
      {
        let am=r2.ammo,gl=Math.ceil(am.gunLoad*20)/20,ml=Math.ceil(am.missileLoad*20)/20,sig=`${am.rounds}|${am.roundsMax}|${gl}|${am.missiles}|${am.missilesMax}|${ml}`;
        sig!==A.current&&(A.current=sig,ne({rounds:am.rounds,roundsMax:am.roundsMax,gunLoad:gl,missiles:am.missiles,missilesMax:am.missilesMax,missileLoad:ml}))
      }
      r2.evades!==j.current&&(j.current=r2.evades,ie({n:++ae.current,text:`已规避`,sub:r2.counterOpen?`按 G 发射三连反击`:``})),
      r2.counters!==M.current&&(M.current=r2.counters,ie({n:++ae.current,text:`三连反击 ×3`,sub:``})),
      r2.salvos!==svRef.current&&(svRef.current=r2.salvos,ie({n:++ae.current,text:`${r2.salvoUnique>1?`多目标齐射`:`饱和齐射`} ×${r2.salvoLast}`,sub:``})),
      r2.grazes!==gzRef.current&&(gzRef.current=r2.grazes,!r2.counterOpen&&ie({n:++ae.current,text:`高速掠袭`,sub:r2.grazeHealed?`近距音爆机动 · 装甲 +1`:`近距音爆机动`}));
      let pix=r2.render();
      if(u2&&d2){
        let fl=r2.flames;
        d2.present(pix,r2.width,r2.height,r2.post,fl.count,fl.data,u2.width/r2.width,ts/1e3);
      }else if(n2){
        c2||=new ImageData(pix,r2.width,r2.height);
        n2.putImageData(c2,0,0);
      }
    };
    v2=requestAnimationFrame(N2);
    let pe2=de.current;
    pe2.clear();
    let P2=()=>{
      let tx=0,ty=0,bst=!1;
      pe2.forEach(code=>{
        let act=_r[code];
        act===`left`?--tx:act===`right`?tx+=1:act===`up`?ty+=1:act===`down`?--ty:act===`boost`&&(bst=!0)
      }),y(bst),r2.setKeys(tx+T2.turn,ty+T2.climb,bst,T2.thrust)
    };
    fe.current=P2;
    let me2=ev=>{let tg=ev.target;return!!tg&&tg!==e2&&(/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(tg.tagName)||tg.isContentEditable)},
    Se2=ev=>{
      if(Oe.current){ev.code===`Escape`?Me.current(!1):ev.code===`KeyM`&&!ev.repeat?toggleSoundRef.current():ev.code.startsWith(`Arrow`)&&ev.preventDefault();return}
      if(me2(ev))return;
      l.current(),ue.current();
      let fresh=!ev.repeat&&!ev.metaKey&&!ev.ctrlKey&&!ev.altKey;
      if(ev.code===`KeyM`&&fresh){toggleSoundRef.current();return}
      if(ev.code===`Space`){ev.preventDefault();fresh&&r2.roll();return}
      if(ev.code===`KeyF`||ev.code===`KeyJ`){if(!ev.metaKey&&!ev.ctrlKey&&!ev.altKey){S2.key=!0;x(!0);r2.setFire(!0);}return}
      ev.code===`Escape`&&a2.on?Re.current(!a2.on):ev.code===`Enter`&&fresh&&a2.on?a2.skip():ev.code===`KeyQ`&&fresh?r2.toggleView():ev.code===`KeyG`?(ev.preventDefault(),fresh&&r2.missileDown()):_r[ev.code]&&!ev.metaKey&&!ev.ctrlKey&&!ev.altKey&&((ev.code.startsWith(`Arrow`)||ev.code.startsWith(`Shift`))&&ev.preventDefault(),pe2.add(ev.code),P2())
    },
    Ee2=ev=>{
      if(ev.code===`KeyG`){r2.missileUp();return}
      if(ev.code===`KeyF`||ev.code===`KeyJ`){S2.key=!1;x(S2.touch||S2.mouse||S2.pad);r2.setFire(S2.pad||S2.mouse||S2.touch);return}
      pe2.delete(ev.code)&&P2()
    },
    De2=()=>{S2.mouse=!1,S2.touch=!1,S2.key=!1,r2.setFire(S2.pad),r2.missileCancel(),pe2.clear(),P2(),y(!1),x(!1)};
    return window.addEventListener(`keydown`,Se2),window.addEventListener(`keyup`,Ee2),window.addEventListener(`blur`,De2),()=>{
      cancelAnimationFrame(v2),g2.disconnect(),window.removeEventListener(`keydown`,Se2),window.removeEventListener(`keyup`,Ee2),window.removeEventListener(`blur`,De2),window.removeEventListener(`gamepadconnected`,re2),window.removeEventListener(`gamepaddisconnected`,se2),u2?.removeEventListener(`webglcontextlost`,m2),d2?.dispose(),document.removeEventListener(`visibilitychange`,o2),i2.dispose(),s.current=null,Ne.current=null,ve.current=null
    }
  },[]),
  (0,d.useEffect)(()=>{ve.current?.setParams(ye.current)},[me]),
  (0,d.useEffect)(()=>{Te.current()},[e]),
  (0,d.useEffect)(()=>{s.current?.setOn(sndOn),s.current?.setVolume(i),s.current?.setRadio(a)},[sndOn,i,a]);

  let Ge=ev=>{let rect=(he.current||ge.current).getBoundingClientRect();return[(ev.clientX-rect.left)/we.current,(ev.clientY-rect.top)/we.current]},
  Ke=ev=>n!==`off`&&ev.pointerType===`touch`,
  qe=(ev,tap)=>{
    let cur=pe.current;
    if(!cur||cur.id!==ev.pointerId)return;
    pe.current=null;
    let sim=ve.current;
    sim&&(tap&&!cur.moved&&performance.now()-cur.t<260&&(sim.press(),sim.release()),sim.pointerLeave())
  },
  Xe=ev=>{c(),ev.stopPropagation();try{ev.currentTarget.setPointerCapture(ev.pointerId)}catch{}ve.current?.missileDown()},
  XeUp=ev=>{ev.stopPropagation();ve.current?.missileUp();he.current?.focus({preventScroll:!0})},
  Ze=ev=>ev.stopPropagation(),
  Qe=()=>{c();let sim=ve.current;sim&&(sim.toggleView(),he.current?.focus({preventScroll:!0}))},
  $e=ev=>{
    c(),ev.stopPropagation();
    try{ev.currentTarget.setPointerCapture(ev.pointerId)}catch{}
    de.current.add(`TouchBoost`),fe.current(),y(!0)
  },
  et=ev=>{
    ev.stopPropagation(),de.current.delete(`TouchBoost`),fe.current(),y(!1),he.current?.focus({preventScroll:!0})
  },
  tt=`cursor-pointer rounded-[3px] bg-[#0b1a33]/55 px-2.5 py-1.5 font-mono text-[11px] uppercase leading-none tracking-[0.14em] text-white/90 outline-none transition-colors duration-100 hover:bg-[#0b1a33]/80 focus-visible:ring-1 focus-visible:ring-white`,
  nt=`absolute flex h-14 w-[4.5rem] cursor-pointer select-none flex-col items-center justify-center gap-1.5 rounded-[4px] border font-mono text-[11px] uppercase leading-none tracking-[0.14em] text-white/90 outline-none transition-colors duration-100 focus-visible:border-white`;

  return(0,p.jsxs)(`div`,{
    ref:he,tabIndex:0,className:`relative h-screen min-h-[320px] w-full touch-none select-none overflow-hidden bg-[#2468b4] outline-none`,
    style:{cursor:`default`,height:`100dvh`,WebkitTouchCallout:`none`,WebkitTapHighlightColor:`transparent`},
    onContextMenu:ev=>ev.preventDefault(),
    onPointerEnter:()=>he.current?.focus({preventScroll:!0}),
    onPointerMove:ev=>{
      if(!Ee){
        if(Ke(ev)){
          let cur=pe.current;
          if(!cur||cur.id!==ev.pointerId)return;
          Math.hypot(ev.clientX-cur.x,ev.clientY-cur.y)>12&&(cur.moved=!0)
        }
        if(N(),Ke(ev)){let[px,py]=Ge(ev);ve.current?.pointerMove(px,py)}
      }
    },
    onPointerDown:ev=>{
      if(c(),Ee)je(!1);
      else{
        if(N(),Ke(ev)){
          if(m||h(!0),pe.current)return;
          pe.current={id:ev.pointerId,t:performance.now(),x:ev.clientX,y:ev.clientY,moved:!1};
          let[px,py]=Ge(ev);ve.current?.pointerMove(px,py)
        }
        he.current?.focus({preventScroll:!0})
      }
    },
    onPointerUp:ev=>{Ke(ev)&&qe(ev,!0)},
    onPointerLeave:ev=>{Ke(ev)?qe(ev,!1):ve.current?.pointerLeave()},
    onPointerCancel:ev=>{Ke(ev)?qe(ev,!1):ve.current?.pointerLeave()},
    children:[
      (0,p.jsx)(`canvas`,{
        ref:ge,
        "aria-hidden":!u,
        className:`absolute block`,
        style:{visibility:u?`visible`:`hidden`,imageRendering:`auto`}
      }),
      (0,p.jsx)(`canvas`,{
        ref:_e,
        role:`img`,
        "aria-label":`像素战斗机正在群岛上空飞行。WASD 或方向键操纵飞机，Shift 加力，Space 滚转规避，F 机炮，G 发射导弹，Q 切换视角，M 切换声音。`,
        className:`pointer-events-none absolute block`,
        style:{visibility:u?`hidden`:`visible`}
      }),
      P.weapons&&(0,p.jsxs)(`div`,{
        className:`pointer-events-none absolute flex items-center gap-3 rounded-[3px] bg-[#0b1a33]/55 px-2.5 py-1.5 font-mono text-[10px] leading-none tracking-[0.14em] text-white/90`,
        style:{left:`max(16px, env(safe-area-inset-left))`,top:`max(16px, env(safe-area-inset-top))`,textShadow:`0 1px 0 rgba(0,0,0,.45)`},
        children:[
          (0,p.jsxs)(`span`,{
            className:`flex items-center gap-1.5`,
            children:[
              (0,p.jsx)(`span`,{className:`text-white/60`,children:`装甲`}),
              (0,p.jsx)(`span`,{
                className:`flex gap-[2px]`,
                children:Array.from({length:O[1]},(_,idx)=>(0,p.jsx)(`span`,{
                  className:`block h-[7px] w-[4px]`,
                  style:{backgroundColor:idx<O[0]?(O[0]<=2?`#ff5a52`:O[0]<=4?`#ffd27a`:`#8dffb0`):`rgba(255,255,255,.18)`}
                },idx))
              })
            ]
          }),
          (0,p.jsxs)(`span`,{
            className:`flex items-center gap-1`,
            children:[
              (0,p.jsx)(`span`,{className:`text-white/60`,children:`击落`}),
              (0,p.jsx)(`span`,{className:`text-[#ffd27a] font-bold`,children:String(S).padStart(2,`0`)})
            ]
          }),
          (0,p.jsxs)(`span`,{
            className:`flex items-center gap-1 text-white/65`,
            children:[
              (0,p.jsx)(`span`,{style:{color:fps>=50?`#8dffb0`:`#ffd27a`},children:String(fps)}),
              (0,p.jsx)(`span`,{className:`text-white/50`,children:`FPS`})
            ]
          })
        ]
      }),
      ze&&(0,p.jsxs)(`div`,{
        className:`absolute inset-0 z-30 flex items-center justify-center bg-[#07152b]/88 px-5 text-white backdrop-blur-[2px]`,
        onPointerDown:ev=>ev.stopPropagation(),
        children:[(0,p.jsxs)(`div`,{
          className:`w-[min(34rem,100%)] rounded-[6px] border border-white/20 bg-[#0b1a33]/90 p-6 shadow-2xl sm:p-8`,
          children:[
            (0,p.jsx)(`p`,{className:`font-mono text-[10px] uppercase tracking-[0.28em] text-[#ffd27a]`,children:`启动序列 · 空域初始化`}),
            (0,p.jsx)(`p`,{className:`mt-4 font-mono text-xs tracking-[0.2em] text-white/55`,children:`群岛战区 / 像素空战 / 自由航行`}),
            (0,p.jsxs)(`div`,{
              className:`mt-8`,
              children:[
                (0,p.jsxs)(`div`,{
                  className:`flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-white/55`,
                  children:[(0,p.jsx)(`span`,{children:Ve<1?`正在同步战区数据`:`航电系统已就绪`}),(0,p.jsx)(`span`,{children:`${Math.round(Ve*100)}%`})]
                }),
                (0,p.jsx)(`div`,{
                  className:`mt-2 h-1.5 overflow-hidden rounded-full bg-white/15`,
                  children:(0,p.jsx)(`div`,{className:`h-full bg-[#ffd27a] transition-[width] duration-100`,style:{width:`${Ve*100}%`}})
                })
              ]
            }),
            (0,p.jsxs)(`div`,{
              className:`mt-7 grid grid-cols-2 gap-2 font-mono text-[10px] leading-relaxed text-white/65 sm:grid-cols-4`,
              children:[
                (0,p.jsx)(`span`,{children:`WASD / 方向键 操纵`}),
                (0,p.jsx)(`span`,{children:`Shift 加力 / Space 滚转`}),
                (0,p.jsx)(`span`,{children:`F 机炮 / G 导弹`}),
                (0,p.jsx)(`span`,{children:`Q 视角 / M 声音`})
              ]
            }),
            (0,p.jsx)(`button`,{type:`button`,onClick:Ue,className:`mt-8 w-full rounded-[4px] bg-[#ffd27a] px-4 py-3 font-mono text-xs font-bold tracking-[0.2em] text-[#07152b] transition hover:bg-white`,children:`进入空域 →`})
          ]
        })]
      }),
      !g&&(0,p.jsxs)(`div`,{
        className:`pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-3.5 rounded-[4px] bg-[#08162c]/55 px-3 py-2 font-mono text-[9px] tracking-[0.1em] text-white/75 shadow-lg backdrop-blur-sm sm:flex`,
        children:[
          (0,p.jsx)(`span`,{children:`WASD/方向键 飞行`}),
          (0,p.jsx)(`span`,{children:`Shift 加力`}),
          (0,p.jsx)(`span`,{children:`Space 滚转`}),
          (0,p.jsx)(`span`,{children:`F 机炮`}),
          (0,p.jsx)(`span`,{className:`text-[#ffd27a]`,children:`G 快射/长按齐射`}),
          (0,p.jsx)(`span`,{className:`text-[#ffd27a]`,children:`Q 视角`}),
          (0,p.jsx)(`span`,{children:`M 声音`})
        ]
      }),
      t&&(0,p.jsxs)(p.Fragment,{
        children:[
          (0,p.jsxs)(`div`,{
            className:`absolute flex gap-1.5`,
            style:{right:`max(16px, env(safe-area-inset-right))`,top:`max(16px, env(safe-area-inset-top))`,flexWrap:`wrap`,justifyContent:`flex-end`,maxWidth:`calc(100% - 10.5rem)`},
            onPointerDown:Ze,onPointerMove:Ze,onPointerUp:Ze,
            children:[
              (0,p.jsx)(`button`,{
                type:`button`,"aria-pressed":sndOn,"aria-label":sndOn?`静音 (M)`:`开启声音 (M)`,
                className:tt,
                style:{textShadow:`0 1px 0 rgba(0,0,0,.45)`,touchAction:`manipulation`,color:sndOn?`#8dffb0`:`rgba(255,255,255,.55)`},
                onClick:toggleSound,
                children:sndOn?`声音: 开`:`声音: 关`
              }),
              (0,p.jsx)(`button`,{
                type:`button`,"aria-expanded":Ee,"aria-controls":`fj-intel`,className:tt,
                style:{textShadow:`0 1px 0 rgba(0,0,0,.45)`,touchAction:`manipulation`},
                onClick:()=>{c(),je(!Ee)},
                children:Ee?`关闭`:`操作说明`
              }),
              (0,p.jsx)(`button`,{
                type:`button`,"aria-pressed":!!Pe,className:tt,
                style:{textShadow:`0 1px 0 rgba(0,0,0,.45)`,touchAction:`manipulation`},
                onClick:()=>{c(),Le(!Pe)},
                children:Pe?`结束教程`:`教程`
              })
            ]
          }),
          Ee&&(0,p.jsxs)(`div`,{
            id:`fj-intel`,role:`dialog`,"aria-label":`飞行操作说明`,
            className:`absolute z-10 w-[min(23rem,calc(100%-2rem))] cursor-default overflow-y-auto rounded-[4px] bg-[#0b1a33]/90 p-3 font-mono text-[11px] leading-snug text-white/90`,
            style:{right:`max(16px, env(safe-area-inset-right))`,top:`calc(max(16px, env(safe-area-inset-top)) + 2.25rem)`,maxHeight:`calc(100% - 4.5rem)`},
            onPointerDown:Ze,onPointerMove:Ze,onPointerUp:Ze,onContextMenu:Ze,
            children:[
              (0,p.jsx)(`div`,{className:`flex items-center justify-between gap-3 text-[#ffd27a]`,children:ke===`touch`?`触屏操作`:ke===`ps`||ke===`pad`?`手柄操作`:`键盘操作`}),
              U(ke,{stick:P.invertY,crash:P.crash,armed:P.weapons,hunted:P.weapons&&P.foeFire&&P.enemies>0,ammo:P.ammo,missiles:P.missiles,reload:P.reload}).map(sec=>(0,p.jsxs)(`div`,{
                className:`mt-3`,
                children:[
                  (0,p.jsx)(`p`,{className:`uppercase tracking-[0.18em] text-white/50`,children:sec.title}),
                  (0,p.jsx)(`dl`,{
                    className:`mt-1.5 grid grid-cols-[7.5rem_1fr] gap-x-3 gap-y-1.5`,
                    children:sec.rows.map(([dtLabel,ddVal])=>(0,p.jsxs)(`div`,{
                      className:`contents`,
                      children:[
                        (0,p.jsx)(`dt`,{className:`uppercase tracking-[0.1em] text-white/70`,children:dtLabel}),
                        (0,p.jsx)(`dd`,{className:`text-white`,children:ddVal})
                      ]
                    },dtLabel))
                  })
                ]
              },sec.title)),
              (0,p.jsx)(`p`,{className:`mt-3 text-white/50`,children:`首次按键或点击页面即可激活实时合成航空音效。支持按 M 键或右上角按钮随时开关声音。`})
            ]
          })
        ]
      }),
      Pe&&(()=>{
        let mode=se||(g?`touch`:`pointer`),isEnd=Pe.phase===`end`,isDone=Pe.phase===`done`,
            info=isEnd?{title:`教程完成`,how:`全部完成。试试按 Shift 开启加力、按 Space 滚转规避导弹！祝你飞行愉快。`}:pr(Pe.id,mode,P.invertY,Pe.view);
        return(0,p.jsxs)(`div`,{
          role:`status`,"aria-live":`polite`,
          className:`pointer-events-none absolute left-1/2 top-[calc(max(16px,env(safe-area-inset-top))_+_2.5rem)] w-[min(25rem,calc(100%-2rem))] -translate-x-1/2 rounded-[4px] bg-[#0b1a33]/80 px-3 pb-3 pt-2.5 font-mono text-[11px] leading-snug text-white/90 min-[940px]:top-[max(16px,env(safe-area-inset-top))]`,
          children:[
            (0,p.jsxs)(`div`,{
              className:`flex items-center justify-between gap-3 uppercase leading-none tracking-[0.16em] text-white/55`,
              children:[
                (0,p.jsx)(`span`,{children:isEnd?`教程`:`教程 · ${Pe.group}`}),
                (0,p.jsxs)(`span`,{
                  className:`flex items-center gap-2.5`,
                  children:[
                    !isEnd&&(0,p.jsxs)(`span`,{children:[String(Pe.index+1).padStart(2,`0`),` / `,String(Pe.count).padStart(2,`0`)]}),
                    !isEnd&&(0,p.jsxs)(`button`,{
                      type:`button`,
                      className:`pointer-events-auto cursor-pointer rounded-[3px] bg-white/10 px-1.5 py-1 uppercase leading-none tracking-[0.14em] text-white/85 outline-none hover:bg-white/20 focus-visible:ring-1 focus-visible:ring-white`,
                      style:{touchAction:`manipulation`},"aria-label":`跳过这一步`,
                      onClick:We,onPointerDown:Ze,onPointerMove:Ze,onPointerUp:Ze,
                      children:[`跳过`,mode===`pointer`?` ↵`:mode===`touch`?``:` R3`]
                    })
                  ]
                })
              ]
            }),
            (0,p.jsxs)(`p`,{className:`mt-2.5 text-[14px] uppercase leading-none tracking-[0.2em]`,style:{color:isDone||isEnd?`#8dffb0`:`#ffffff`},children:[isDone?`✓ `:``,info.title]}),
            (0,p.jsx)(`p`,{className:`mt-2 min-h-[2.75em] text-white/90`,children:info.how}),
            (0,p.jsx)(`p`,{className:`mt-1 min-h-[1.4em]`,style:{color:`#ffd27a`},children:Pe.hint}),
            (0,p.jsx)(`div`,{
              className:`mt-1.5 flex gap-[3px]`,"aria-hidden":`true`,
              children:Array.from({length:Pe.count},(_,idx)=>(0,p.jsx)(`span`,{
                className:`relative block h-[4px] flex-1 overflow-hidden bg-white/20`,
                children:(0,p.jsx)(`span`,{
                  className:`absolute inset-y-0 left-0 block`,
                  style:{width:`${(idx<Pe.index||isEnd?1:idx===Pe.index?Pe.progress:0)*100}%`,backgroundColor:idx<Pe.index||isEnd||isDone?`#8dffb0`:`#ffffff`,transition:`width 120ms linear`}
                })
              },idx))
            })
          ]
        })
      })(),
      re&&(0,p.jsxs)(`div`,{
        className:`pointer-events-none absolute inset-x-0 text-center font-mono uppercase leading-none text-white`,
        style:{top:Pe?`max(30%, 11.5rem)`:`20%`,textShadow:`0 1px 0 rgba(0,0,0,.6), 0 0 12px rgba(255,255,255,.5)`,animation:`fj-note 1.7s ease-out forwards`},
        "aria-live":`polite`,
        children:[
          (0,p.jsx)(`p`,{className:`text-[14px] tracking-[0.32em]`,children:re.text}),
          re.sub&&(0,p.jsx)(`p`,{className:`mt-2 text-[10px] tracking-[0.2em] text-white/80`,children:re.sub}),
          (0,p.jsx)(`style`,{children:`@keyframes fj-note{0%{opacity:0;transform:scale(1.5)}8%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}@media (prefers-reduced-motion: reduce){@keyframes fj-note{0%,80%{opacity:1}100%{opacity:0}}}`})
        ]
      },re.n),
      g&&(0,p.jsxs)(p.Fragment,{
        children:[
          (0,p.jsx)(`button`,{
            type:`button`,"aria-label":`切换视角`,className:`${nt} border-white/30 bg-[#0b1a33]/60 active:bg-[#0b1a33]/90`,
            style:{left:`max(14px, env(safe-area-inset-left))`,bottom:`max(14px, env(safe-area-inset-bottom))`,touchAction:`none`},
            onClick:Qe,onPointerDown:Ze,onPointerMove:Ze,onPointerUp:Ze,children:`视角`
          }),
          (0,p.jsx)(`button`,{
            type:`button`,"aria-label":`翻滚`,className:`${nt} border-white/30 bg-[#0b1a33]/60 active:bg-[#0b1a33]/90`,
            style:{left:`max(14px, env(safe-area-inset-left))`,bottom:`calc(max(14px, env(safe-area-inset-bottom)) + 4.25rem)`,touchAction:`none`},
            onClick:()=>{c(),ve.current?.roll(),he.current?.focus({preventScroll:!0})},
            onPointerDown:Ze,onPointerMove:Ze,onPointerUp:Ze,children:`滚转`
          }),
          (0,p.jsx)(`button`,{
            type:`button`,"aria-label":`加力：按住启动`,"aria-pressed":v,
            className:`${nt} ${v?`border-white/70`:`border-white/30 bg-[#0b1a33]/60`}`,
            style:{right:`max(14px, env(safe-area-inset-right))`,bottom:`max(14px, env(safe-area-inset-bottom))`,touchAction:`none`,backgroundColor:v?P.accentColor:void 0},
            onPointerDown:$e,onPointerMove:Ze,onPointerUp:et,onPointerCancel:et,onLostPointerCapture:et,onContextMenu:ev=>ev.preventDefault(),children:`加力`
          }),
          P.weapons&&(0,p.jsxs)(p.Fragment,{
            children:[(0,p.jsxs)(`button`,{
              type:`button`,
              "aria-label":k.missileLoad>0?`导弹：装填中`:`发射导弹${k.missilesMax>0?`，剩余 ${k.missiles} 枚`:``}`,
              className:`${nt} border-white/30 bg-[#0b1a33]/60 active:bg-[#0b1a33]/90`,
              style:{right:`max(14px, env(safe-area-inset-right))`,bottom:`calc(max(14px, env(safe-area-inset-bottom)) + 4.25rem)`,touchAction:`none`},
              onPointerDown:Xe,onPointerMove:Ze,onPointerUp:XeUp,onPointerCancel:XeUp,onLostPointerCapture:XeUp,onContextMenu:ev=>ev.preventDefault(),
              children:[
                (0,p.jsx)(`span`,{children:`导弹`}),
                k.missileLoad>0?(0,p.jsx)(`span`,{"aria-hidden":`true`,className:`block h-[7px] w-9 bg-white/20`,children:(0,p.jsx)(`span`,{className:`block h-full bg-[#ffd27a]`,style:{width:`${k.missileLoad*100}%`}})})
                :k.missilesMax<=0?(0,p.jsx)(`span`,{"aria-hidden":`true`,className:`text-[10px] text-white/75`,children:`∞`})
                :k.missilesMax>8?(0,p.jsx)(`span`,{"aria-hidden":`true`,className:`text-[10px] tracking-[0.1em] text-white/75`,children:String(k.missiles).padStart(2,`0`)})
                :(0,p.jsx)(`span`,{"aria-hidden":`true`,className:`flex gap-[2px]`,children:Array.from({length:k.missilesMax},(_,idx)=>(0,p.jsx)(`span`,{className:`block h-[7px] w-[3px]`,style:{backgroundColor:idx<k.missiles?`#ffffff`:`rgba(255,255,255,.22)`}},idx))})
              ]
            })]
          })
        ]
      })
    ]
  })
}
var vr={pixelSize:1.5,showHint:!0,touchControls:`auto`,sound:!0,volume:.75,radio:!0,crash:!0,weapons:!0,ammo:0,missiles:0,reload:5,enemies:4,foeFire:!0,slowMo:1.3,cloudCut:!0,ejectZoom:1,speed:112,boost:2.1,agility:1.55,bank:62,altitude:130,ceiling:1800,clearance:6,wingmen:2,followPointer:!1,invertY:!0,stunts:!0,jetScale:.6,spread:1,intro:!0,view:`chase`,transition:1.4,cameraFollow:.6,chaseDistance:2.6,chaseAngle:12,chaseSize:.19,timeOfDay:`sunset`,land:.45,clouds:.58,seed:7,shadow:!0,bloom:.74,vivid:.76,vignette:.2,grain:0,flameStyle:`realistic`,afterburner:1,trails:!0,wake:1.4,flash:.8,shake:1.2,bodyColor:`#2f4e78`,accentColor:`#ff6a22`,canopyColor:`#45c5e8`},yr=document.getElementById(`root`);
if(!yr)throw Error(`Missing #root mount point`);
(0,f.createRoot)(yr).render((0,d.createElement)(W,vr));
