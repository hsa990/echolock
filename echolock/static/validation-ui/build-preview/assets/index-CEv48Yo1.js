(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const m of f)if(m.type==="childList")for(const y of m.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&c(y)}).observe(document,{childList:!0,subtree:!0});function r(f){const m={};return f.integrity&&(m.integrity=f.integrity),f.referrerPolicy&&(m.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?m.credentials="include":f.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function c(f){if(f.ep)return;f.ep=!0;const m=r(f);fetch(f.href,m)}})();var fd={exports:{}},Hu={};var th;function Z2(){if(th)return Hu;th=1;var d=Symbol.for("react.transitional.element"),i=Symbol.for("react.fragment");function r(c,f,m){var y=null;if(m!==void 0&&(y=""+m),f.key!==void 0&&(y=""+f.key),"key"in f){m={};for(var A in f)A!=="key"&&(m[A]=f[A])}else m=f;return f=m.ref,{$$typeof:d,type:c,key:y,ref:f!==void 0?f:null,props:m}}return Hu.Fragment=i,Hu.jsx=r,Hu.jsxs=r,Hu}var nh;function Y2(){return nh||(nh=1,fd.exports=Z2()),fd.exports}var x=Y2(),od={exports:{}},ne={};var ah;function U2(){if(ah)return ne;ah=1;var d=Symbol.for("react.transitional.element"),i=Symbol.for("react.portal"),r=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),y=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),R=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),z=Symbol.for("react.view_transition"),X=Symbol.iterator;function J(g){return g===null||typeof g!="object"?null:(g=X&&g[X]||g["@@iterator"],typeof g=="function"?g:null)}var ve={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},k=Object.assign,Ye={};function he(g,q,$){this.props=g,this.context=q,this.refs=Ye,this.updater=$||ve}he.prototype.isReactComponent={},he.prototype.setState=function(g,q){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,q,"setState")},he.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function an(){}an.prototype=he.prototype;function Ht(g,q,$){this.props=g,this.context=q,this.refs=Ye,this.updater=$||ve}var D=Ht.prototype=new an;D.constructor=Ht,k(D,he.prototype),D.isPureReactComponent=!0;var ae=Array.isArray;function V(){}var U={H:null,A:null,T:null,S:null},Re=Object.prototype.hasOwnProperty;function He(g,q,$){var F=$.ref;return{$$typeof:d,type:g,key:q,ref:F!==void 0?F:null,props:$}}function mt(g,q){return He(g.type,q,g.props)}function Le(g){return typeof g=="object"&&g!==null&&g.$$typeof===d}function Je(g){var q={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function($){return q[$]})}var bt=/\/+/g;function Fe(g,q){return typeof g=="object"&&g!==null&&g.key!=null?Je(""+g.key):q.toString(36)}function H(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(V,V):(g.status="pending",g.then(function(q){g.status==="pending"&&(g.status="fulfilled",g.value=q)},function(q){g.status==="pending"&&(g.status="rejected",g.reason=q)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function P(g,q,$,F,ge){var be=typeof g;(be==="undefined"||be==="boolean")&&(g=null);var Ae=!1;if(g===null)Ae=!0;else switch(be){case"bigint":case"string":case"number":Ae=!0;break;case"object":switch(g.$$typeof){case d:case i:Ae=!0;break;case C:return Ae=g._init,P(Ae(g._payload),q,$,F,ge)}}if(Ae)return ge=ge(g),Ae=F===""?"."+Fe(g,0):F,ae(ge)?($="",Ae!=null&&($=Ae.replace(bt,"$&/")+"/"),P(ge,q,$,"",function(Tn){return Tn})):ge!=null&&(Le(ge)&&(ge=mt(ge,$+(ge.key==null||g&&g.key===ge.key?"":(""+ge.key).replace(bt,"$&/")+"/")+Ae)),q.push(ge)),1;Ae=0;var Q=F===""?".":F+":";if(ae(g))for(var te=0;te<g.length;te++)F=g[te],be=Q+Fe(F,te),Ae+=P(F,q,$,be,ge);else if(te=J(g),typeof te=="function")for(g=te.call(g),te=0;!(F=g.next()).done;)F=F.value,be=Q+Fe(F,te++),Ae+=P(F,q,$,be,ge);else if(be==="object"){if(typeof g.then=="function")return P(H(g),q,$,F,ge);throw q=String(g),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Ae}function ee(g,q,$){if(g==null)return g;var F=[],ge=0;return P(g,F,"","",function(be){return q.call($,be,ge++)}),F}function ze(g){if(g._status===-1){var q=g._result,$=q();$.then(function(F){(g._status===0||g._status===-1)&&(g._status=1,g._result=F,$.status===void 0&&($.status="fulfilled",$.value=F))},function(F){(g._status===0||g._status===-1)&&(g._status=2,g._result=F,$.status===void 0&&($.status="rejected",$.reason=F))}),g._status===-1&&(g._status=0,g._result=$)}if(g._status===1)return g._result.default;throw g._result}var Ee=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)};function Jt(g){var q=U.T,$={};$.types=q!==null?q.types:null,U.T=$;try{var F=g(),ge=U.S;ge!==null&&ge($,F),typeof F=="object"&&F!==null&&typeof F.then=="function"&&F.then(V,Ee)}catch(be){Ee(be)}finally{q!==null&&$.types!==null&&(q.types=$.types),U.T=q}}function _n(g){var q=U.T;if(q!==null){var $=q.types;$===null?q.types=[g]:$.indexOf(g)===-1&&$.push(g)}else Jt(_n.bind(null,g))}var ba={map:ee,forEach:function(g,q,$){ee(g,function(){q.apply(this,arguments)},$)},count:function(g){var q=0;return ee(g,function(){q++}),q},toArray:function(g){return ee(g,function(q){return q})||[]},only:function(g){if(!Le(g))throw Error("React.Children.only expected to receive a single React element child.");return g}};return ne.Activity=p,ne.Children=ba,ne.Component=he,ne.Fragment=r,ne.Profiler=f,ne.PureComponent=Ht,ne.StrictMode=c,ne.Suspense=O,ne.ViewTransition=z,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=U,ne.__COMPILER_RUNTIME={__proto__:null,c:function(g){return U.H.useMemoCache(g)}},ne.addTransitionType=_n,ne.cache=function(g){return function(){return g.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(g,q,$){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var F=k({},g.props),ge=g.key;if(q!=null)for(be in q.key!==void 0&&(ge=""+q.key),q)!Re.call(q,be)||be==="key"||be==="__self"||be==="__source"||be==="ref"&&q.ref===void 0||(F[be]=q[be]);var be=arguments.length-2;if(be===1)F.children=$;else if(1<be){for(var Ae=Array(be),Q=0;Q<be;Q++)Ae[Q]=arguments[Q+2];F.children=Ae}return He(g.type,ge,F)},ne.createContext=function(g){return g={$$typeof:y,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:m,_context:g},g},ne.createElement=function(g,q,$){var F,ge={},be=null;if(q!=null)for(F in q.key!==void 0&&(be=""+q.key),q)Re.call(q,F)&&F!=="key"&&F!=="__self"&&F!=="__source"&&(ge[F]=q[F]);var Ae=arguments.length-2;if(Ae===1)ge.children=$;else if(1<Ae){for(var Q=Array(Ae),te=0;te<Ae;te++)Q[te]=arguments[te+2];ge.children=Q}if(g&&g.defaultProps)for(F in Ae=g.defaultProps,Ae)ge[F]===void 0&&(ge[F]=Ae[F]);return He(g,be,ge)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(g){return{$$typeof:A,render:g}},ne.isValidElement=Le,ne.lazy=function(g){return{$$typeof:C,_payload:{_status:-1,_result:g},_init:ze}},ne.memo=function(g,q){return{$$typeof:R,type:g,compare:q===void 0?null:q}},ne.startTransition=Jt,ne.unstable_useCacheRefresh=function(){return U.H.useCacheRefresh()},ne.use=function(g){return U.H.use(g)},ne.useActionState=function(g,q,$){return U.H.useActionState(g,q,$)},ne.useCallback=function(g,q){return U.H.useCallback(g,q)},ne.useContext=function(g){return U.H.useContext(g)},ne.useDebugValue=function(){},ne.useDeferredValue=function(g,q){return U.H.useDeferredValue(g,q)},ne.useEffect=function(g,q){return U.H.useEffect(g,q)},ne.useEffectEvent=function(g){return U.H.useEffectEvent(g)},ne.useId=function(){return U.H.useId()},ne.useImperativeHandle=function(g,q,$){return U.H.useImperativeHandle(g,q,$)},ne.useInsertionEffect=function(g,q){return U.H.useInsertionEffect(g,q)},ne.useLayoutEffect=function(g,q){return U.H.useLayoutEffect(g,q)},ne.useMemo=function(g,q){return U.H.useMemo(g,q)},ne.useOptimistic=function(g,q){return U.H.useOptimistic(g,q)},ne.useReducer=function(g,q,$){return U.H.useReducer(g,q,$)},ne.useRef=function(g){return U.H.useRef(g)},ne.useState=function(g){return U.H.useState(g)},ne.useSyncExternalStore=function(g,q,$){return U.H.useSyncExternalStore(g,q,$)},ne.useTransition=function(){return U.H.useTransition()},ne.version="19.3.1",ne}var lh;function Od(){return lh||(lh=1,od.exports=U2()),od.exports}var pn=Od(),md={exports:{}},Iu={},hd={exports:{}},vd={};var uh;function H2(){return uh||(uh=1,(function(d){function i(H,P){var ee=H.length;H.push(P);e:for(;0<ee;){var ze=ee-1>>>1,Ee=H[ze];if(0<f(Ee,P))H[ze]=P,H[ee]=Ee,ee=ze;else break e}}function r(H){return H.length===0?null:H[0]}function c(H){if(H.length===0)return null;var P=H[0],ee=H.pop();if(ee!==P){H[0]=ee;e:for(var ze=0,Ee=H.length,Jt=Ee>>>1;ze<Jt;){var _n=2*(ze+1)-1,ba=H[_n],g=_n+1,q=H[g];if(0>f(ba,ee))g<Ee&&0>f(q,ba)?(H[ze]=q,H[g]=ee,ze=g):(H[ze]=ba,H[_n]=ee,ze=_n);else if(g<Ee&&0>f(q,ee))H[ze]=q,H[g]=ee,ze=g;else break e}}return P}function f(H,P){var ee=H.sortIndex-P.sortIndex;return ee!==0?ee:H.id-P.id}if(d.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;d.unstable_now=function(){return m.now()}}else{var y=Date,A=y.now();d.unstable_now=function(){return y.now()-A}}var O=[],R=[],C=1,p=null,z=3,X=!1,J=!1,ve=!1,k=!1,Ye=typeof setTimeout=="function"?setTimeout:null,he=typeof clearTimeout=="function"?clearTimeout:null,an=typeof setImmediate<"u"?setImmediate:null;function Ht(H){for(var P=r(R);P!==null;){if(P.callback===null)c(R);else if(P.startTime<=H)c(R),P.sortIndex=P.expirationTime,i(O,P);else break;P=r(R)}}function D(H){if(ve=!1,Ht(H),!J)if(r(O)!==null)J=!0,ae||(ae=!0,Le());else{var P=r(R);P!==null&&Fe(D,P.startTime-H)}}var ae=!1,V=-1,U=5,Re=-1;function He(){return k?!0:!(d.unstable_now()-Re<U)}function mt(){if(k=!1,ae){var H=d.unstable_now();Re=H;var P=!0;try{e:{J=!1,ve&&(ve=!1,he(V),V=-1),X=!0;var ee=z;try{t:{for(Ht(H),p=r(O);p!==null&&!(p.expirationTime>H&&He());){var ze=p.callback;if(typeof ze=="function"){p.callback=null,z=p.priorityLevel;var Ee=ze(p.expirationTime<=H);if(H=d.unstable_now(),typeof Ee=="function"){p.callback=Ee,Ht(H),P=!0;break t}p===r(O)&&c(O),Ht(H)}else c(O);p=r(O)}if(p!==null)P=!0;else{var Jt=r(R);Jt!==null&&Fe(D,Jt.startTime-H),P=!1}}break e}finally{p=null,z=ee,X=!1}P=void 0}}finally{P?Le():ae=!1}}}var Le;if(typeof an=="function")Le=function(){an(mt)};else if(typeof MessageChannel<"u"){var Je=new MessageChannel,bt=Je.port2;Je.port1.onmessage=mt,Le=function(){bt.postMessage(null)}}else Le=function(){Ye(mt,0)};function Fe(H,P){V=Ye(function(){H(d.unstable_now())},P)}d.unstable_IdlePriority=5,d.unstable_ImmediatePriority=1,d.unstable_LowPriority=4,d.unstable_NormalPriority=3,d.unstable_Profiling=null,d.unstable_UserBlockingPriority=2,d.unstable_cancelCallback=function(H){H.callback=null},d.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<H?Math.floor(1e3/H):5},d.unstable_getCurrentPriorityLevel=function(){return z},d.unstable_next=function(H){switch(z){case 1:case 2:case 3:var P=3;break;default:P=z}var ee=z;z=P;try{return H()}finally{z=ee}},d.unstable_requestPaint=function(){k=!0},d.unstable_runWithPriority=function(H,P){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var ee=z;z=H;try{return P()}finally{z=ee}},d.unstable_scheduleCallback=function(H,P,ee){var ze=d.unstable_now();switch(typeof ee=="object"&&ee!==null?(ee=ee.delay,ee=typeof ee=="number"&&0<ee?ze+ee:ze):ee=ze,H){case 1:var Ee=-1;break;case 2:Ee=250;break;case 5:Ee=1073741823;break;case 4:Ee=1e4;break;default:Ee=5e3}return Ee=ee+Ee,H={id:C++,callback:P,priorityLevel:H,startTime:ee,expirationTime:Ee,sortIndex:-1},ee>ze?(H.sortIndex=ee,i(R,H),r(O)===null&&H===r(R)&&(ve?(he(V),V=-1):ve=!0,Fe(D,ee-ze))):(H.sortIndex=Ee,i(O,H),J||X||(J=!0,ae||(ae=!0,Le()))),H},d.unstable_shouldYield=He,d.unstable_wrapCallback=function(H){var P=z;return function(){var ee=z;z=P;try{return H.apply(this,arguments)}finally{z=ee}}}})(vd)),vd}var ih;function I2(){return ih||(ih=1,hd.exports=H2()),hd.exports}var yd={exports:{}},dt={};var sh;function w2(){if(sh)return dt;sh=1;var d=Od();function i(C){var p="https://react.dev/errors/"+C;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var z=2;z<arguments.length;z++)p+="&args[]="+encodeURIComponent(arguments[z])}return"Minified React error #"+C+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(){}var c={d:{f:r,r:function(){throw Error(i(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},f=Symbol.for("react.portal"),m=Symbol.for("react.recoverable"),y=Symbol.for("react.optimistic_key");function A(C,p,z){var X=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:X==null?null:X===y?y:""+X,children:C,containerInfo:p,implementation:z}}var O=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function R(C,p){if(C==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return dt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,dt.browser=function(C){return{$$typeof:m,_reason:C}},dt.createPortal=function(C,p){var z=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(i(299));return A(C,p,null,z)},dt.flushSync=function(C){var p=O.T,z=c.p;try{if(O.T=null,c.p=2,C)return C()}finally{O.T=p,c.p=z,c.d.f()}},dt.preconnect=function(C,p){typeof C=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,c.d.C(C,p))},dt.prefetchDNS=function(C){typeof C=="string"&&c.d.D(C)},dt.preinit=function(C,p){if(typeof C=="string"&&p&&typeof p.as=="string"){var z=p.as,X=R(z,p.crossOrigin),J=typeof p.integrity=="string"?p.integrity:void 0,ve=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;z==="style"?c.d.S(C,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:X,integrity:J,fetchPriority:ve}):z==="script"&&c.d.X(C,{crossOrigin:X,integrity:J,fetchPriority:ve,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},dt.preinitModule=function(C,p){if(typeof C=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var z=R(p.as,p.crossOrigin);c.d.M(C,{crossOrigin:z,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&c.d.M(C)},dt.preload=function(C,p){if(typeof C=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var z=p.as,X=R(z,p.crossOrigin);c.d.L(C,z,{crossOrigin:X,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},dt.preloadModule=function(C,p){if(typeof C=="string")if(p){var z=R(p.as,p.crossOrigin);c.d.m(C,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:z,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else c.d.m(C)},dt.requestFormReset=function(C){c.d.r(C)},dt.unstable_batchedUpdates=function(C,p){return C(p)},dt.useFormState=function(C,p,z){return O.H.useFormState(C,p,z)},dt.useFormStatus=function(){return O.H.useHostTransitionStatus()},dt.version="19.3.1",dt}var ch;function V2(){if(ch)return yd.exports;ch=1;function d(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d)}catch(i){console.error(i)}}return d(),yd.exports=w2(),yd.exports}var rh;function B2(){if(rh)return Iu;rh=1;var d=I2(),i=Od(),r=V2();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function A(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function O(e){if(m(e)!==e)throw Error(c(188))}function R(e){var t=e.alternate;if(!t){if(t=m(e),t===null)throw Error(c(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var u=l.alternate;if(u===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===n)return O(l),e;if(u===a)return O(l),t;u=u.sibling}throw Error(c(188))}if(n.return!==a.return)n=l,a=u;else{for(var s=!1,o=l.child;o;){if(o===n){s=!0,n=l,a=u;break}if(o===a){s=!0,a=l,n=u;break}o=o.sibling}if(!s){for(o=u.child;o;){if(o===n){s=!0,n=u,a=l;break}if(o===a){s=!0,a=u,n=l;break}o=o.sibling}if(!s)throw Error(c(189))}}if(n.alternate!==a)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?e:t}function C(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=C(e),t!==null)return t;e=e.sibling}return null}function p(e,t,n,a,l,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,u)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,a,l,u))return!0;e=e.sibling}return!1}function z(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function X(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function J(e){var t=[null,null],n=z(e);return n===null||ve(t,e,n.child,{foundSelf:!1}),t}function ve(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ve(e,t,n.child,a))return!0;n=n.sibling}return!1}function k(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var Ye=null,he=null;function an(e,t,n){return e===n?!0:e===t?(Ye=e,!0):!1}function Ht(e,t,n){return e===n?(he=e,!1):e===t?(he!==null&&(Ye=e),!0):!1}function D(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ae(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var u=t;u;u=n(u))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var V=Object.assign,U=Symbol.for("react.element"),Re=Symbol.for("react.transitional.element"),He=Symbol.for("react.portal"),mt=Symbol.for("react.fragment"),Le=Symbol.for("react.strict_mode"),Je=Symbol.for("react.profiler"),bt=Symbol.for("react.consumer"),Fe=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),ee=Symbol.for("react.suspense_list"),ze=Symbol.for("react.memo"),Ee=Symbol.for("react.lazy"),Jt=Symbol.for("react.activity"),_n=Symbol.for("react.legacy_hidden"),ba=Symbol.for("react.memo_cache_sentinel"),g=Symbol.for("react.view_transition"),q=Symbol.for("react.recoverable"),$=Symbol.iterator;function F(e){return e===null||typeof e!="object"?null:(e=$&&e[$]||e["@@iterator"],typeof e=="function"?e:null)}var ge=Symbol.for("react.client.reference");function be(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ge?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case mt:return"Fragment";case Je:return"Profiler";case Le:return"StrictMode";case P:return"Suspense";case ee:return"SuspenseList";case Jt:return"Activity";case g:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case He:return"Portal";case Fe:return e.displayName||"Context";case bt:return(e._context.displayName||"Context")+".Consumer";case H:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ze:return t=e.displayName||null,t!==null?t:be(e.type)||"Memo";case Ee:t=e._payload,e=e._init;try{return be(e(t))}catch{}}return null}var Ae=Array.isArray,Q=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Tn={pending:!1,data:null,method:null,action:null},Rs=[],Ga=-1;function ln(e){return{current:e}}function at(e){0>Ga||(e.current=Rs[Ga],Rs[Ga]=null,Ga--)}function De(e,t){Ga++,Rs[Ga]=e.current,e.current=t}var un=ln(null),Gl=ln(null),Hn=ln(null),Lu=ln(null);function Gu(e,t){switch(De(Hn,t),De(Gl,e),De(un,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dm(t),e=fm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}at(un),De(un,e)}function Qa(){at(un),at(Gl),at(Hn)}function zs(e){var t=e.memoizedState;t!==null&&(Cl._currentValue=t.memoizedState,De(Lu,e)),t=un.current;var n=fm(t,e.type);t!==n&&(De(Gl,e),De(un,n))}function Qu(e){Gl.current===e&&(at(un),at(Gl)),Lu.current===e&&(at(Lu),Cl._currentValue=Tn)}var Cs,Md;function In(e){if(Cs===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Cs=t&&t[1]||"",Md=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Cs+e+Md}var Ds=!1;function qs(e,t){if(!e||Ds)return"";Ds=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(Y){var b=Y}Reflect.construct(e,[],M)}else{try{M.call()}catch(Y){b=Y}M=!1;try{var E=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new e}finally{M&&(E!==void 0?Object.defineProperty(e.prototype,"props",E):delete e.prototype.props)}}}else{try{throw Error()}catch(Y){b=Y}(M=e())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(Y){if(Y&&b&&typeof Y.stack=="string")return[Y.stack,b.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=a.DetermineComponentFrameRoot(),s=u[0],o=u[1];if(s&&o){var h=s.split(`
`),T=o.split(`
`);for(l=a=0;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;for(;l<T.length&&!T[l].includes("DetermineComponentFrameRoot");)l++;if(a===h.length||l===T.length)for(a=h.length-1,l=T.length-1;1<=a&&0<=l&&h[a]!==T[l];)l--;for(;1<=a&&0<=l;a--,l--)if(h[a]!==T[l]){if(a!==1||l!==1)do if(a--,l--,0>l||h[a]!==T[l]){var N=`
`+h[a].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=a&&0<=l);break}}}finally{Ds=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?In(n):""}function Ih(e,t){switch(e.tag){case 26:case 27:case 5:return In(e.type);case 16:return In("Lazy");case 13:return e.child!==t&&t!==null?In("Suspense Fallback"):In("Suspense");case 19:return In("SuspenseList");case 0:case 15:return qs(e.type,!1);case 11:return qs(e.type.render,!1);case 1:return qs(e.type,!0);case 31:return In("Activity");case 30:return In("ViewTransition");default:return""}}function Rd(e){try{var t="",n=null;do t+=Ih(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Zs=Object.prototype.hasOwnProperty,Ys=d.unstable_scheduleCallback,Us=d.unstable_cancelCallback,wh=d.unstable_shouldYield,Vh=d.unstable_requestPaint,Nt=d.unstable_now,Bh=d.unstable_getCurrentPriorityLevel,zd=d.unstable_ImmediatePriority,Cd=d.unstable_UserBlockingPriority,Xu=d.unstable_NormalPriority,Lh=d.unstable_LowPriority,Dd=d.unstable_IdlePriority,Gh=d.log,Qh=d.unstable_setDisableYieldValue,Ql=null,Ot=null;function wn(e){if(typeof Gh=="function"&&Qh(e),Ot&&typeof Ot.setStrictMode=="function")try{Ot.setStrictMode(Ql,e)}catch{}}var jt=Math.clz32?Math.clz32:kh,Xh=Math.log,Kh=Math.LN2;function kh(e){return e>>>=0,e===0?32:31-(Xh(e)/Kh|0)|0}var Ku=256,ku=262144,Ju=4194304;function _a(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $u(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,u=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~u,a!==0?l=_a(a):(s&=o,s!==0?l=_a(s):n||(n=o&~e,n!==0&&(l=_a(n))))):(o=a&~u,o!==0?l=_a(o):s!==0?l=_a(s):n||(n=a&~e,n!==0&&(l=_a(n)))),l===0?0:t!==0&&t!==l&&(t&u)===0&&(u=l&-l,n=t&-t,u>=n||u===32&&(n&4194048)!==0)?t:l}function Xl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function qd(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-jt(n),l=1<<a;t|=e[a],n&=~l}return t}function Jh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zd(){var e=Ju;return Ju<<=1,(Ju&62914560)===0&&(Ju=4194304),e}function Hs(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Kl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function $h(e,t,n,a,l,u){var s=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,h=e.expirationTimes,T=e.hiddenUpdates;for(n=s&~n;0<n;){var N=31-jt(n),M=1<<N;o[N]=0,h[N]=-1;var b=T[N];if(b!==null)for(T[N]=null,N=0;N<b.length;N++){var E=b[N];E!==null&&(E.lane&=-536870913)}n&=~M}a!==0&&Yd(e,a,0),u!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=u&~(s&~t))}function Yd(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-jt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Ud(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-jt(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function Hd(e,t){var n=t&-t;return n=(n&42)!==0?1:Is(n),(n&(e.suspendedLanes|t))!==0?0:n}function Is(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ws(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Id(){var e=te.p;return e!==0?e:(e=window.event,e===void 0?32:km(e.type))}function wd(e,t){var n=te.p;try{return te.p=e,t()}finally{te.p=n}}var An=Math.random().toString(36).slice(2),lt="__reactFiber$"+An,_t="__reactProps$"+An,Xa="__reactContainer$"+An,Vd="__reactEvents$"+An,Fh="__reactListeners$"+An,Wh="__reactHandles$"+An,Bd="__reactResources$"+An,kl="__reactMarker$"+An,Fu="__reactLoad$"+An;function Wu(e){delete e[lt],delete e[_t],delete e[Fh],delete e[Wh]}function Ta(e){var t;if(t=e[lt])return t;for(var n=e.parentNode;n;){if(t=n[Xa]||n[lt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=jm(e);e!==null;){if(n=e[lt])return n;e=jm(e)}return t}e=n,n=e.parentNode}return null}function Ka(e){if(e=e[lt]||e[Xa]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Jl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function ka(e){var t=e[Bd];return t||(t=e[Bd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function We(e){e[kl]=!0}function Ld(e){e[Fu]=void 0}var Gd=new Set,Qd={};function Aa(e,t){Ja(e,t),Ja(e+"Capture",t)}function Ja(e,t){for(Qd[e]=t,e=0;e<t.length;e++)Gd.add(t[e])}var Ph=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xd={},Kd={};function ev(e){return Zs.call(Kd,e)?!0:Zs.call(Xd,e)?!1:Ph.test(e)?Kd[e]=!0:(Xd[e]=!0,!1)}var _e=!1;function kd(){var e=_e;return _e=!1,e}function Pu(e,t,n){if(ev(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function ei(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Sn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Mt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Jd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function tv(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,u=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){n=""+s,u.call(this,s)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Vs(e){if(!e._valueTracker){var t=Jd(e)?"checked":"value";e._valueTracker=tv(e,t,""+e[t])}}function $d(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Jd(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var nv=/[\n"\\]/g;function It(e){return e.replace(nv,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Bs(e,t,n,a,l,u,s,o){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Mt(t)):e.value!==""+Mt(t)&&(e.value=""+Mt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?Ls(e,Mt(e.value)):Ls(e,Mt(t)):n!=null?Ls(e,Mt(n)):a!=null&&e.removeAttribute("value"),l==null&&u!=null&&(e.defaultChecked=!!u),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Mt(o):e.removeAttribute("name")}function Fd(e,t,n,a,l,u,s,o){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),t!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){Vs(e);return}n=n!=null?""+Mt(n):"",t=t!=null?""+Mt(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Vs(e)}function Ls(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function $a(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Mt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Wd(e,t,n){if(t!=null&&(t=""+Mt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Mt(n):""}function Pd(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(c(92));if(Ae(a)){if(1<a.length)throw Error(c(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Mt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Vs(e)}function Fa(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var av=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ef(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||av.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function tf(e,t,n){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",_e=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(ef(e,l,a),_e=!0)}else for(var u in t)t.hasOwnProperty(u)&&ef(e,u,t[u])}function Gs(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ti(e){return uv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function sn(){}var Qs=null;function Xs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Wa=null,Pa=null;function nf(e){var t=Ka(e);if(t&&(e=t.stateNode)){var n=e[_t]||null;e:switch(e=t.stateNode,t.type){case"input":if(Bs(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+It(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[_t]||null;if(!l)throw Error(c(90));Bs(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&$d(a)}break e;case"textarea":Wd(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&$a(e,!!n.multiple,t,!1)}}}var Ks=!1;function af(e,t,n){if(Ks)return e(t,n);Ks=!0;try{var a=e(t);return a}finally{if(Ks=!1,(Wa!==null||Pa!==null)&&(ts(),Wa&&(t=Wa,e=Pa,Pa=Wa=null,nf(t),e)))for(t=0;t<e.length;t++)nf(e[t])}}function $l(e,t){var n=e.stateNode;if(n===null)return null;var a=n[_t]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(c(231,t,typeof n));return n}var En=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ks=!1;if(En)try{var Fl={};Object.defineProperty(Fl,"passive",{get:function(){ks=!0}}),window.addEventListener("test",Fl,Fl),window.removeEventListener("test",Fl,Fl)}catch{ks=!1}var Vn=null,Js=null,ni=null;function lf(){if(ni)return ni;var e,t=Js,n=t.length,a,l="value"in Vn?Vn.value:Vn.textContent,u=l.length;for(e=0;e<n&&t[e]===l[e];e++);var s=n-e;for(a=1;a<=s&&t[n-a]===l[u-a];a++);return ni=l.slice(e,1<a?1-a:void 0)}function ai(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function li(){return!0}function uf(){return!1}function vt(e){function t(n,a,l,u,s){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=u,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(u):u[o]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?li:uf,this.isPropagationStopped=uf,this}return V(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=li)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=li)},persist:function(){},isPersistent:li}),t}var Bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ui=vt(Bn),Wl=V({},Bn,{view:0,detail:0}),iv=vt(Wl),$s,Fs,Pl,ii=V({},Wl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ps,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Pl&&(Pl&&e.type==="mousemove"?($s=e.screenX-Pl.screenX,Fs=e.screenY-Pl.screenY):Fs=$s=0,Pl=e),$s)},movementY:function(e){return"movementY"in e?e.movementY:Fs}}),sf=vt(ii),sv=V({},ii,{dataTransfer:0}),cv=vt(sv),rv=V({},Wl,{relatedTarget:0}),Ws=vt(rv),dv=V({},Bn,{animationName:0,elapsedTime:0,pseudoElement:0}),fv=vt(dv),ov=V({},Bn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),mv=vt(ov),hv=V({},Bn,{data:0}),cf=vt(hv),vv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pv(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=gv[e])?!!t[e]:!1}function Ps(){return pv}var bv=V({},Wl,{key:function(e){if(e.key){var t=vv[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ai(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ps,charCode:function(e){return e.type==="keypress"?ai(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ai(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),_v=vt(bv),Tv=V({},ii,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rf=vt(Tv),Av=V({},Bn,{submitter:0}),Sv=vt(Av),Ev=V({},Wl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ps}),xv=vt(Ev),Nv=V({},Bn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ov=vt(Nv),jv=V({},ii,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Mv=vt(jv),Rv=V({},Bn,{newState:0,oldState:0,source:0}),zv=vt(Rv),Cv=[9,13,27,32],ec=En&&"CompositionEvent"in window,eu=null;En&&"documentMode"in document&&(eu=document.documentMode);var Dv=En&&"TextEvent"in window&&!eu,df=En&&(!ec||eu&&8<eu&&11>=eu),ff=" ",of=!1;function mf(e,t){switch(e){case"keyup":return Cv.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var el=!1;function qv(e,t){switch(e){case"compositionend":return hf(t);case"keypress":return t.which!==32?null:(of=!0,ff);case"textInput":return e=t.data,e===ff&&of?null:e;default:return null}}function Zv(e,t){if(el)return e==="compositionend"||!ec&&mf(e,t)?(e=lf(),ni=Js=Vn=null,el=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return df&&t.locale!=="ko"?null:t.data;default:return null}}var Yv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Yv[e.type]:t==="textarea"}function yf(e,t,n,a){Wa?Pa?Pa.push(a):Pa=[a]:Wa=a,t=ss(t,"onChange"),0<t.length&&(n=new ui("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var tu=null,nu=null;function Uv(e){lm(e,0)}function si(e){var t=Jl(e);if($d(t))return e}function gf(e,t){if(e==="change")return t}var pf=!1;if(En){var tc;if(En){var nc="oninput"in document;if(!nc){var bf=document.createElement("div");bf.setAttribute("oninput","return;"),nc=typeof bf.oninput=="function"}tc=nc}else tc=!1;pf=tc&&(!document.documentMode||9<document.documentMode)}function _f(){tu&&(tu.detachEvent("onpropertychange",Tf),nu=tu=null)}function Tf(e){if(e.propertyName==="value"&&si(nu)){var t=[];yf(t,nu,e,Xs(e)),af(Uv,t)}}function Hv(e,t,n){e==="focusin"?(_f(),tu=t,nu=n,tu.attachEvent("onpropertychange",Tf)):e==="focusout"&&_f()}function Iv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return si(nu)}function wv(e,t){if(e==="click")return si(t)}function Vv(e,t){if(e==="input"||e==="change")return si(t)}function Bv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Rt=typeof Object.is=="function"?Object.is:Bv;function au(e,t){if(Rt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Zs.call(t,l)||!Rt(e[l],t[l]))return!1}return!0}function ac(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Af(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sf(e,t){var n=Af(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Af(n)}}function Ef(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ef(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function xf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ac(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ac(e.document)}return t}function lc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Lv=En&&"documentMode"in document&&11>=document.documentMode,tl=null,uc=null,lu=null,ic=!1;function Nf(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ic||tl==null||tl!==ac(a)||(a=tl,"selectionStart"in a&&lc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),lu&&au(lu,a)||(lu=a,a=ss(uc,"onSelect"),0<a.length&&(t=new ui("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=tl)))}function Sa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var nl={animationend:Sa("Animation","AnimationEnd"),animationiteration:Sa("Animation","AnimationIteration"),animationstart:Sa("Animation","AnimationStart"),transitionrun:Sa("Transition","TransitionRun"),transitionstart:Sa("Transition","TransitionStart"),transitioncancel:Sa("Transition","TransitionCancel"),transitionend:Sa("Transition","TransitionEnd")},sc={},Of={};En&&(Of=document.createElement("div").style,"AnimationEvent"in window||(delete nl.animationend.animation,delete nl.animationiteration.animation,delete nl.animationstart.animation),"TransitionEvent"in window||delete nl.transitionend.transition);function Ea(e){if(sc[e])return sc[e];if(!nl[e])return e;var t=nl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Of)return sc[e]=t[n];return e}var jf=Ea("animationend"),Mf=Ea("animationiteration"),Rf=Ea("animationstart"),Gv=Ea("transitionrun"),Qv=Ea("transitionstart"),Xv=Ea("transitioncancel"),zf=Ea("transitionend"),Cf=new Map,cc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cc.push("scrollEnd");function $t(e,t){Cf.set(e,t),Aa(t,[e])}var Kv=0;function xn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=en.identifierPrefix;var n=Kv++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Df(e){if(e==null||typeof e=="string")return e;var t=null,n=Al;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function Nn(e,t){return e=Df(e),t=Df(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var ci=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},wt=[],al=0,rc=0;function ri(){for(var e=al,t=rc=al=0;t<e;){var n=wt[t];wt[t++]=null;var a=wt[t];wt[t++]=null;var l=wt[t];wt[t++]=null;var u=wt[t];if(wt[t++]=null,a!==null&&l!==null){var s=a.pending;s===null?l.next=l:(l.next=s.next,s.next=l),a.pending=l}u!==0&&qf(n,l,u)}}function di(e,t,n,a){wt[al++]=e,wt[al++]=t,wt[al++]=n,wt[al++]=a,rc|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function dc(e,t,n,a){return di(e,t,n,a),fi(e)}function xa(e,t){return di(e,null,null,t),fi(e)}function qf(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,u=e.return;u!==null;)u.childLanes|=n,a=u.alternate,a!==null&&(a.childLanes|=n),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(l=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,l&&t!==null&&(l=31-jt(n),e=u.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),u):null}function fi(e){if(50<Nu)throw Nu=0,es=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ll={};function kv(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Tt(e,t,n,a){return new kv(e,t,n,a)}function fc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function On(e,t){var n=e.alternate;return n===null?(n=Tt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Zf(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function oi(e,t,n,a,l,u){var s=0;if(a=e,typeof a=="function")fc(a)&&(s=1);else if(typeof a=="string")s=A2(e,n,un.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Jt:return e=Tt(31,n,t,l),e.elementType=Jt,e.lanes=u,e;case mt:return Na(n.children,l,u,t);case Le:s=8,l|=24;break;case Je:return e=Tt(12,n,t,l|2),e.elementType=Je,e.lanes=u,e;case P:return e=Tt(13,n,t,l),e.elementType=P,e.lanes=u,e;case ee:return e=Tt(19,n,t,l),e.elementType=ee,e.lanes=u,e;case _n:case g:return e=l|32,e=Tt(30,n,t,e),e.elementType=g,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Fe:s=10;break e;case bt:s=9;break e;case H:s=11;break e;case ze:s=14;break e;case Ee:s=16,a=null;break e}s=29,n=Error(c(130,e===null?"null":typeof e,"")),a=null}return t=Tt(s,n,t,l),t.elementType=e,t.type=a,t.lanes=u,t}function Na(e,t,n,a){return e=Tt(7,e,a,t),e.lanes=n,e}function oc(e,t,n){return e=Tt(6,e,null,t),e.lanes=n,e}function Yf(e){var t=Tt(18,null,null,0);return t.stateNode=e,t}function mc(e,t,n){return t=Tt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Uf=new WeakMap;function Vt(e,t){if(typeof e=="object"&&e!==null){var n=Uf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Rd(t)},Uf.set(e,t),t)}return{value:e,source:t,stack:Rd(t)}}var ul=[],il=0,mi=null,uu=0,Bt=[],Lt=0,Ln=null,cn=1,rn="";function jn(e,t){ul[il++]=uu,ul[il++]=mi,mi=e,uu=t}function Hf(e,t,n){Bt[Lt++]=cn,Bt[Lt++]=rn,Bt[Lt++]=Ln,Ln=e;var a=cn;e=rn;var l=32-jt(a)-1;a&=~(1<<l),n+=1;var u=32-jt(t)+l;if(30<u){var s=l-l%5;u=(a&(1<<s)-1).toString(32),a>>=s,l-=s,cn=1<<32-jt(t)+l|n<<l|a,rn=u+e}else cn=1<<u|n<<l|a,rn=e}function hi(e){e.return!==null&&(jn(e,1),Hf(e,1,0))}function hc(e){for(;e===mi;)mi=ul[--il],ul[il]=null,uu=ul[--il],ul[il]=null;for(;e===Ln;)Ln=Bt[--Lt],Bt[Lt]=null,rn=Bt[--Lt],Bt[Lt]=null,cn=Bt[--Lt],Bt[Lt]=null}function If(e,t){Bt[Lt++]=cn,Bt[Lt++]=rn,Bt[Lt++]=Ln,cn=t.id,rn=t.overflow,Ln=e}var Pe=null,qe=null,ce=!1,Gn=null,Gt=!1,vc=Error(c(519));function Qn(e){var t=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw iu(Vt(t,e)),vc}function wf(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[lt]=e,t[_t]=a,n){case"dialog":fe("cancel",t),fe("close",t);break;case"iframe":case"object":case"embed":fe("load",t);break;case"video":case"audio":for(n=0;n<ju.length;n++)fe(ju[n],t);break;case"source":fe("error",t);break;case"img":case"image":case"link":fe("error",t),fe("load",t);break;case"details":fe("toggle",t);break;case"input":fe("invalid",t),Fd(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":fe("invalid",t);break;case"textarea":fe("invalid",t),Pd(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||cm(t.textContent,n)?(a.popover!=null&&(fe("beforetoggle",t),fe("toggle",t)),a.onScroll!=null&&fe("scroll",t),a.onScrollEnd!=null&&fe("scrollend",t),a.onClick!=null&&(t.onclick=sn),t=!0):t=!1,t||Qn(e,!0)}function vi(e){for(Pe=e.return;Pe;)switch(Pe.tag){case 5:case 31:case 13:Gt=!1;return;case 27:case 3:Gt=!0;return;default:Pe=Pe.return}}function sl(e){if(e!==Pe)return!1;if(!ce)return vi(e),ce=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Qr(e.type,e.memoizedProps)),n=!n),n&&qe&&Qn(e),vi(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));qe=Om(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));qe=Om(e)}else t===27?(t=qe,sa(e.type)?(e=ed,ed=null,qe=e):qe=t):qe=Pe?Xt(e.stateNode.nextSibling):null;return!0}function Oa(){qe=Pe=null,ce=!1}function yc(){var e=Gn;return e!==null&&(Et===null?Et=e:Et.push.apply(Et,e),Gn=null),e}function iu(e){Gn===null?Gn=[e]:Gn.push(e)}var gc=ln(null),ja=null,Mn=null;function Xn(e,t,n){De(gc,t._currentValue),t._currentValue=n}function Rn(e){e._currentValue=gc.current,at(gc)}function yi(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function pc(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var u=l.dependencies;if(u!==null){var s=l.child;u=u.firstContext;e:for(;u!==null;){var o=u;u=l;for(var h=0;h<t.length;h++)if(o.context===t[h]){u.lanes|=n,o=u.alternate,o!==null&&(o.lanes|=n),yi(u.return,n,e),a||(s=null);break e}u=o.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(c(341));s.lanes|=n,u=s.alternate,u!==null&&(u.lanes|=n),yi(s,n,e),s=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,s=l.alternate,s!==null&&(s.lanes|=n),yi(l.return,n,e),s=l.child,s=s!==null?s.sibling:null):s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===e){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function Ma(e,t,n,a){e=null;for(var l=t,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(c(387));if(s=s.memoizedProps,s!==null){var o=l.type;Rt(l.pendingProps.value,s.value)||(e!==null?e.push(o):e=[o])}}else if(l===Lu.current){if(s=l.alternate,s===null)throw Error(c(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Cl):e=[Cl])}l=l.return}return e!==null&&pc(t,e,n,a),t.flags|=262144,e!==null}function gi(e){for(e=e.firstContext;e!==null;){if(!Rt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ra(e){ja=e,Mn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ut(e){return Vf(ja,e)}function pi(e,t){return ja===null&&Ra(e),Vf(e,t)}function Vf(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Mn===null){if(e===null)throw Error(c(308));Mn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Mn=Mn.next=t;return n}var Jv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},$v=d.unstable_scheduleCallback,Fv=d.unstable_NormalPriority,Ge={$$typeof:Fe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bc(){return{controller:new Jv,data:new Map,refCount:0}}function su(e){e.refCount--,e.refCount===0&&$v(Fv,function(){e.controller.abort()})}function Bf(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var cu=null;function Wv(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ru=null,_c=0,za=0,cl=null;function Pv(e,t){if(ru===null){var n=ru=[];_c=0,za=Yr(),cl={status:"pending",value:void 0,then:function(a){n.push(a)}}}return _c++,t.then(Lf,Lf),t}function Lf(){if(--_c===0&&(cu=null,ru!==null)){cl!==null&&(cl.status="fulfilled");var e=ru;ru=null,za=0,cl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function e1(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var Gf=Q.S;Q.S=function(e,t){if(U0=Nt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Pv(e,t),cu!==null)for(var n=Nl;n!==null;)Bf(n,cu),n=n.next;if(n=e.types,n!==null){for(var a=Nl;a!==null;)Bf(a,n),a=a.next;if(za!==0){a=cu,a===null&&(a=cu=[]);for(var l=0;l<n.length;l++){var u=n[l];a.indexOf(u)===-1&&a.push(u)}}}Gf!==null&&Gf(e,t)};var Ca=ln(null);function Tc(){var e=Ca.current;return e!==null?e:Ce.pooledCache}function bi(e,t){t===null?De(Ca,Ca.current):De(Ca,t.pool)}function Qf(){var e=Tc();return e===null?null:{parent:Ge._currentValue,pool:e}}var rl=Error(c(460)),Ac=Error(c(474)),_i=Error(c(542)),Ti={then:function(){}};function Xf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Kf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(sn,sn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Jf(e),e===void 0&&!("reason"in t)?Error(c(600)):e;default:if(typeof t.status=="string")t.then(sn,sn);else{if(e=Ce,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Jf(e),e}throw qa=t,rl}}function Da(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(qa=n,rl):n}}var qa=null;function kf(){if(qa===null)throw Error(c(459));var e=qa;return qa=null,e}function Jf(e){if(e===rl||e===_i)throw Error(c(483))}var dl=null,du=0;function Ai(e){var t=du;return du+=1,dl===null&&(dl=[]),Kf(dl,e,t)}function Kn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Si(e,t){throw t.$$typeof===U?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function $f(e){function t(_,v){if(e){var S=_.deletions;S===null?(_.deletions=[v],_.flags|=16):S.push(v)}}function n(_,v){if(!e)return null;for(;v!==null;)t(_,v),v=v.sibling;return null}function a(_){for(var v=new Map;_!==null;)_.key===null?v.set(_.index,_):v.set(_.key,_),_=_.sibling;return v}function l(_,v){return _=On(_,v),_.index=0,_.sibling=null,_}function u(_,v,S){return _.index=S,e?(S=_.alternate,S!==null?(S=S.index,S<v?(_.flags|=2,v):S):(_.flags|=134217730,v)):(_.flags|=1048576,v)}function s(_){return e&&_.alternate===null&&(_.flags|=134217730),_}function o(_,v,S,j){return v===null||v.tag!==6?(v=oc(S,_.mode,j),v.return=_,v):(v=l(v,S),v.return=_,v)}function h(_,v,S,j){var w=S.type;return w===mt?(_=N(_,v,S.props.children,j,S.key),Kn(_,S),_):v!==null&&(v.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Ee&&Da(w)===v.type)?(v=l(v,S.props),Kn(v,S),v.return=_,v):(v=oi(S.type,S.key,S.props,null,_.mode,j),Kn(v,S),v.return=_,v)}function T(_,v,S,j){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=mc(S,_.mode,j),v.return=_,v):(v=l(v,S.children||[]),v.return=_,v)}function N(_,v,S,j,w){return v===null||v.tag!==7?(v=Na(S,_.mode,j,w),v.return=_,v):(v=l(v,S),v.return=_,v)}function M(_,v,S){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=oc(""+v,_.mode,S),v.return=_,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Re:return S=oi(v.type,v.key,v.props,null,_.mode,S),Kn(S,v),S.return=_,S;case He:return v=mc(v,_.mode,S),v.return=_,v;case Ee:return v=Da(v),M(_,v,S)}if(Ae(v)||F(v))return v=Na(v,_.mode,S,null),v.return=_,v;if(typeof v.then=="function")return M(_,Ai(v),S);if(v.$$typeof===Fe)return M(_,pi(_,v),S);Si(_,v)}return null}function b(_,v,S,j){var w=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return w!==null?null:o(_,v,""+S,j);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Re:return S.key===w?h(_,v,S,j):null;case He:return S.key===w?T(_,v,S,j):null;case Ee:return S=Da(S),b(_,v,S,j)}if(Ae(S)||F(S))return w!==null?null:N(_,v,S,j,null);if(typeof S.then=="function")return b(_,v,Ai(S),j);if(S.$$typeof===Fe)return b(_,v,pi(_,S),j);Si(_,S)}return null}function E(_,v,S,j,w){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return _=_.get(S)||null,o(v,_,""+j,w);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Re:return _=_.get(j.key===null?S:j.key)||null,h(v,_,j,w);case He:return _=_.get(j.key===null?S:j.key)||null,T(v,_,j,w);case Ee:return j=Da(j),E(_,v,S,j,w)}if(Ae(j)||F(j))return _=_.get(S)||null,N(v,_,j,w,null);if(typeof j.then=="function")return E(_,v,S,Ai(j),w);if(j.$$typeof===Fe)return E(_,v,S,pi(v,j),w);Si(v,j)}return null}function Y(_,v,S,j){for(var w=null,me=null,K=v,W=v=0,Ke=null;K!==null&&W<S.length;W++){K.index>W?(Ke=K,K=null):Ke=K.sibling;var ye=b(_,K,S[W],j);if(ye===null){K===null&&(K=Ke);break}e&&K&&ye.alternate===null&&t(_,K),v=u(ye,v,W),me===null?w=ye:me.sibling=ye,me=ye,K=Ke}if(W===S.length)return n(_,K),ce&&jn(_,W),w;if(K===null){for(;W<S.length;W++)K=M(_,S[W],j),K!==null&&(v=u(K,v,W),me===null?w=K:me.sibling=K,me=K);return ce&&jn(_,W),w}for(K=a(K);W<S.length;W++)Ke=E(K,_,W,S[W],j),Ke!==null&&(e&&(ye=Ke.alternate,ye!==null&&K.delete(ye.key===null?W:ye.key)),v=u(Ke,v,W),me===null?w=Ke:me.sibling=Ke,me=Ke);return e&&K.forEach(function(oa){return t(_,oa)}),ce&&jn(_,W),w}function B(_,v,S,j){if(S==null)throw Error(c(151));for(var w=null,me=null,K=v,W=v=0,Ke=null,ye=S.next();K!==null&&!ye.done;W++,ye=S.next()){K.index>W?(Ke=K,K=null):Ke=K.sibling;var oa=b(_,K,ye.value,j);if(oa===null){K===null&&(K=Ke);break}e&&K&&oa.alternate===null&&t(_,K),v=u(oa,v,W),me===null?w=oa:me.sibling=oa,me=oa,K=Ke}if(ye.done)return n(_,K),ce&&jn(_,W),w;if(K===null){for(;!ye.done;W++,ye=S.next())ye=M(_,ye.value,j),ye!==null&&(v=u(ye,v,W),me===null?w=ye:me.sibling=ye,me=ye);return ce&&jn(_,W),w}for(K=a(K);!ye.done;W++,ye=S.next())ye=E(K,_,W,ye.value,j),ye!==null&&(e&&(Ke=ye.alternate,Ke!==null&&K.delete(Ke.key===null?W:Ke.key)),v=u(ye,v,W),me===null?w=ye:me.sibling=ye,me=ye);return e&&K.forEach(function(q2){return t(_,q2)}),ce&&jn(_,W),w}function se(_,v,S,j){if(typeof S=="object"&&S!==null&&S.type===mt&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Re:e:{for(var w=S.key;v!==null;){if(v.key===w){if(w=S.type,w===mt){if(v.tag===7){n(_,v.sibling),j=l(v,S.props.children),Kn(j,S),j.return=_,_=j;break e}}else if(v.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Ee&&Da(w)===v.type){n(_,v.sibling),j=l(v,S.props),Kn(j,S),j.return=_,_=j;break e}n(_,v);break}else t(_,v);v=v.sibling}S.type===mt?(j=Na(S.props.children,_.mode,j,S.key),Kn(j,S),j.return=_,_=j):(j=oi(S.type,S.key,S.props,null,_.mode,j),Kn(j,S),j.return=_,_=j)}return s(_);case He:e:{for(w=S.key;v!==null;){if(v.key===w)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){n(_,v.sibling),j=l(v,S.children||[]),j.return=_,_=j;break e}else{n(_,v);break}else t(_,v);v=v.sibling}j=mc(S,_.mode,j),j.return=_,_=j}return s(_);case Ee:return S=Da(S),se(_,v,S,j)}if(Ae(S))return Y(_,v,S,j);if(F(S)){if(w=F(S),typeof w!="function")throw Error(c(150));return S=w.call(S),B(_,v,S,j)}if(typeof S.then=="function")return se(_,v,Ai(S),j);if(S.$$typeof===Fe)return se(_,v,pi(_,S),j);Si(_,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,v!==null&&v.tag===6?(n(_,v.sibling),j=l(v,S),j.return=_,_=j):(n(_,v),j=oc(S,_.mode,j),j.return=_,_=j),s(_)):n(_,v)}return function(_,v,S,j){try{du=0;var w=se(_,v,S,j);return dl=null,w}catch(K){if(K===rl||K===_i)throw K;var me=Tt(29,K,null,_.mode);return me.lanes=j,me.return=_,me}}}var Za=$f(!0),Ff=$f(!1),kn=!1;function Sc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ec(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Jn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function $n(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Se&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=fi(e),qf(e,null,n),t}return di(e,a,t,n),fi(e)}function fu(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Ud(e,n)}}function xc(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var s={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?l=u=s:u=u.next=s,n=n.next}while(n!==null);u===null?l=u=t:u=u.next=t}else l=u=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Nc=!1;function ou(){if(Nc){var e=cl;if(e!==null)throw e}}function mu(e,t,n,a){Nc=!1;var l=e.updateQueue;kn=!1;var u=l.firstBaseUpdate,s=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var h=o,T=h.next;h.next=null,s===null?u=T:s.next=T,s=h;var N=e.alternate;N!==null&&(N=N.updateQueue,o=N.lastBaseUpdate,o!==s&&(o===null?N.firstBaseUpdate=T:o.next=T,N.lastBaseUpdate=h))}if(u!==null){var M=l.baseState;s=0,N=T=h=null,o=u;do{var b=o.lane&-536870913,E=b!==o.lane;if(E?(oe&b)===b:(a&b)===b){b!==0&&b===za&&(Nc=!0),N!==null&&(N=N.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var Y=e,B=o;b=t;var se=n;switch(B.tag){case 1:if(Y=B.payload,typeof Y=="function"){M=Y.call(se,M,b);break e}M=Y;break e;case 3:Y.flags=Y.flags&-65537|128;case 0:if(Y=B.payload,b=typeof Y=="function"?Y.call(se,M,b):Y,b==null)break e;M=V({},M,b);break e;case 2:kn=!0}}b=o.callback,b!==null&&(e.flags|=64,E&&(e.flags|=8192),E=l.callbacks,E===null?l.callbacks=[b]:E.push(b))}else E={lane:b,tag:o.tag,payload:o.payload,callback:o.callback,next:null},N===null?(T=N=E,h=M):N=N.next=E,s|=b;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;E=o,o=E.next,E.next=null,l.lastBaseUpdate=E,l.shared.pending=null}}while(!0);N===null&&(h=M),l.baseState=h,l.firstBaseUpdate=T,l.lastBaseUpdate=N,u===null&&(l.shared.lanes=0),aa|=s,e.lanes=s,e.memoizedState=M}}function Wf(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function Pf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Wf(n[e],t)}var Fn=ln(null),Ei=ln(0);function eo(e,t){e=Zn,De(Ei,e),De(Fn,t),Zn=e|t.baseLanes}function Oc(){De(Ei,Zn),De(Fn,Fn.current)}function jc(){Zn=Ei.current,at(Fn),at(Ei)}var it=ln(null),ht=null;function Wn(e){var t=e.alternate;De(st,st.current&1),De(it,e),ht===null&&(t===null||Fn.current!==null||t.memoizedState!==null)&&(ht=e)}function Mc(e){De(st,st.current),De(it,e),ht===null&&(ht=e)}function to(e){e.tag===22?(De(st,st.current),De(it,e),ht===null&&(ht=e)):Pn()}function Pn(){De(st,st.current),De(it,it.current)}function zt(e){at(it),ht===e&&(ht=null),at(st)}var st=ln(0);function hu(e,t){De(it,it.current),De(st,t)}function Rc(e){at(st),at(it),ht===e&&(ht=null)}function xi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Wr(n)||Pr(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var zn=0,ie=null,Me=null,Qe=null,Ni=!1,fl=!1,Ya=!1,Oi=0,vu=0,ol=null,t1=0;function we(){throw Error(c(321))}function zc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Rt(e[n],t[n]))return!1;return!0}function Cc(e,t,n,a,l,u){return zn=u,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Q.H=e===null||e.memoizedState===null?Io:wo,Ya=!1,u=n(a,l),Ya=!1,fl&&(u=ao(t,n,a,l)),no(e),u}function no(e){Q.H=qi;var t=Me!==null&&Me.next!==null;if(zn=0,Qe=Me=ie=null,Ni=!1,vu=0,ol=null,t)throw Error(c(300));e===null||Xe||(e=e.dependencies,e!==null&&gi(e)&&(Xe=!0))}function ao(e,t,n,a){ie=e;var l=0;do{if(fl&&(ol=null),vu=0,fl=!1,25<=l)throw Error(c(301));if(l+=1,Qe=Me=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Q.H=r1,u=t(n,a)}while(fl);return u}function n1(){var e=Q.H,t=e.useState()[0];return t=typeof t.then=="function"?yu(t):t,e=e.useState()[0],(Me!==null?Me.memoizedState:null)!==e&&(ie.flags|=1024),t}function Dc(){var e=Oi!==0;return Oi=0,e}function qc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Zc(e){if(Ni){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ni=!1}zn=0,Qe=Me=ie=null,fl=!1,vu=Oi=0,ol=null}function yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?ie.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Be(){if(Me===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=Qe===null?ie.memoizedState:Qe.next;if(t!==null)Qe=t,Me=e;else{if(e===null)throw ie.alternate===null?Error(c(467)):Error(c(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},Qe===null?ie.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function ji(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function yu(e){var t=vu;return vu+=1,ol===null&&(ol=[]),e=Kf(ol,e,t),t=ie,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,Q.H=t===null||t.memoizedState===null?Io:wo),e}function Mi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return yu(e);if(e.$$typeof===q)return;if(e.$$typeof===Fe)return ut(e)}throw Error(c(438,String(e)))}function Yc(e){var t=null,n=ie.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ie.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=ji(),ie.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=ba;return t.index++,n}function Cn(e,t){return typeof t=="function"?t(e):t}function Ri(e){var t=Be();return Uc(t,Me,e)}function Uc(e,t,n){var a=e.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=n;var l=e.baseQueue,u=a.pending;if(u!==null){if(l!==null){var s=l.next;l.next=u.next,u.next=s}t.baseQueue=l=u,a.pending=null}if(u=e.baseState,l===null)e.memoizedState=u;else{t=l.next;var o=s=null,h=null,T=t,N=!1;do{var M=T.lane&-536870913;if(M!==T.lane?(oe&M)===M:(zn&M)===M){var b=T.revertLane;if(b===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),M===za&&(N=!0);else if((zn&b)===b){T=T.next,b===za&&(N=!0);continue}else M={lane:0,revertLane:T.revertLane,gesture:null,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null},h===null?(o=h=M,s=u):h=h.next=M,ie.lanes|=b,aa|=b;M=T.action,Ya&&n(u,M),u=T.hasEagerState?T.eagerState:n(u,M)}else b={lane:M,revertLane:T.revertLane,gesture:T.gesture,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null},h===null?(o=h=b,s=u):h=h.next=b,ie.lanes|=M,aa|=M;T=T.next}while(T!==null&&T!==t);if(h===null?s=u:h.next=o,!Rt(u,e.memoizedState)&&(Xe=!0,N&&(n=cl,n!==null)))throw n;e.memoizedState=u,e.baseState=s,e.baseQueue=h,a.lastRenderedState=u}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Hc(e){var t=Be(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,u=t.memoizedState;if(l!==null){n.pending=null;var s=l=l.next;do u=e(u,s.action),s=s.next;while(s!==l);Rt(u,t.memoizedState)||(Xe=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),n.lastRenderedState=u}return[u,a]}function lo(e,t,n){var a=ie,l=Be(),u=ce;if(u){if(n===void 0)throw Error(c(407));n=n()}else n=t();var s=!Rt((Me||l).memoizedState,n);if(s&&(l.memoizedState=n,Xe=!0),l=l.queue,Vc(so.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||s||Qe!==null&&(Qe.memoizedState.tag&1)!==0,ml(e?9:8,{destroy:void 0},io.bind(null,a,l,n,t),null),e){if(a.flags|=2048,Ce===null)throw Error(c(349));u||(zn&127)!==0||uo(a,t,n)}return n}function uo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ie.updateQueue,t===null?(t=ji(),ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function io(e,t,n,a){t.value=n,t.getSnapshot=a,co(t)&&ro(e)}function so(e,t,n){return n(function(){co(t)&&ro(e)})}function co(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Rt(e,n)}catch{return!0}}function ro(e){var t=xa(e,2);t!==null&&xt(t,e,2)}function Ic(e){var t=yt();if(typeof e=="function"){var n=e;if(e=n(),Ya){wn(!0);try{n()}finally{wn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cn,lastRenderedState:e},t}function fo(e,t,n,a){return e.baseState=n,Uc(e,Me,typeof a=="function"?a:Cn)}function a1(e,t,n,a,l){if(Di(e))throw Error(c(485));if(e=t.action,e!==null){var u={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){u.listeners.push(s)}};Q.T!==null?n(!0):u.isTransition=!1,a(u),n=t.pending,n===null?(u.next=t.pending=u,oo(t,u)):(u.next=n.next,t.pending=n.next=u)}}function oo(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var u=Q.T,s={};s.types=u!==null?u.types:null,Q.T=s;try{var o=n(l,a),h=Q.S;h!==null&&h(s,o),mo(e,t,o)}catch(T){wc(e,t,T)}finally{u!==null&&s.types!==null&&(u.types=s.types),Q.T=u}}else try{u=n(l,a),mo(e,t,u)}catch(T){wc(e,t,T)}}function mo(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){ho(e,t,a)},function(a){return wc(e,t,a)}):ho(e,t,n)}function ho(e,t,n){t.status="fulfilled",t.value=n,vo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,oo(e,n)))}function wc(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,vo(t),t=t.next;while(t!==a)}e.action=null}function vo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function yo(e,t){return t}function go(e,t){if(ce){var n=Ce.formState;if(n!==null){e:{var a=ie;if(ce){if(qe){t:{for(var l=qe,u=Gt;l.nodeType!==8;){if(!u){l=null;break t}if(l=Xt(l.nextSibling),l===null){l=null;break t}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){qe=Xt(l.nextSibling),a=l.data==="F!";break e}}Qn(a)}a=!1}a&&(t=n[0])}}return n=yt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yo,lastRenderedState:t},n.queue=a,n=Yo.bind(null,ie,a),a.dispatch=n,a=Ic(!1),u=Xc.bind(null,ie,!1,a.queue),a=yt(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=a1.bind(null,ie,l,u,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function po(e){var t=Be();return bo(t,Me,e)}function bo(e,t,n){if(t=Uc(e,t,yo)[0],e=Ri(Cn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=yu(t)}catch(s){throw s===rl?_i:s}else a=t;t=Be();var l=t.queue,u=l.dispatch;return n!==t.memoizedState&&(ie.flags|=2048,ml(9,{destroy:void 0},l1.bind(null,l,n),null)),[a,u,e]}function l1(e,t){e.action=t}function _o(e){var t=Be(),n=Me;if(n!==null)return bo(t,n,e);Be(),t=t.memoizedState,n=Be();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ml(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ie.updateQueue,t===null&&(t=ji(),ie.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function To(){return Be().memoizedState}function zi(e,t,n,a){var l=yt();ie.flags|=e,l.memoizedState=ml(1|t,{destroy:void 0},n,a===void 0?null:a)}function Ci(e,t,n,a){var l=Be();a=a===void 0?null:a;var u=l.memoizedState.inst;Me!==null&&a!==null&&zc(a,Me.memoizedState.deps)?l.memoizedState=ml(t,u,n,a):(ie.flags|=e,l.memoizedState=ml(1|t,u,n,a))}function Ao(e,t){zi(8390656,8,e,t)}function Vc(e,t){Ci(2048,8,e,t)}function u1(e){ie.flags|=4;var t=ie.updateQueue;if(t===null)t=ji(),ie.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function So(e){var t=Be().memoizedState;return u1({ref:t,nextImpl:e}),function(){if((Se&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}function Eo(e,t){return Ci(4,2,e,t)}function xo(e,t){return Ci(4,4,e,t)}function No(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Oo(e,t,n){n=n!=null?n.concat([e]):null,Ci(4,4,No.bind(null,t,e),n)}function Bc(){}function jo(e,t){var n=Be();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&zc(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Mo(e,t){var n=Be();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&zc(t,a[1]))return a[0];if(a=e(),Ya){wn(!0);try{e()}finally{wn(!1)}}return n.memoizedState=[a,t],a}function Lc(e,t,n){return n===void 0||(zn&1073741824)!==0&&(oe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=I0(),ie.lanes|=e,aa|=e,n)}function Ro(e,t,n,a){return Rt(n,t)?n:Fn.current!==null?(e=Lc(e,n,a),Rt(e,t)||(Xe=!0),e):(zn&106)===0||(zn&1073741824)!==0&&(oe&261930)===0?(Xe=!0,e.memoizedState=n):(e=I0(),ie.lanes|=e,aa|=e,t)}function zo(e,t,n,a,l){var u=te.p;te.p=u!==0&&8>u?u:8;var s=Q.T,o={};o.types=s!==null?s.types:null,Q.T=o,Xc(e,!1,t,n);try{var h=l(),T=Q.S;if(T!==null&&T(o,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var N=e1(h,a);gu(e,t,N,Zt(e))}else gu(e,t,a,Zt(e))}catch(M){gu(e,t,{then:function(){},status:"rejected",reason:M},Zt())}finally{te.p=u,s!==null&&o.types!==null&&(s.types=o.types),Q.T=s}}function i1(){}function Gc(e,t,n,a){if(e.tag!==5)throw Error(c(476));var l=Co(e).queue;zo(e,l,t,Tn,n===null?i1:function(){return Do(e),n(a)})}function Co(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Tn,baseState:Tn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cn,lastRenderedState:Tn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Do(e){var t=Co(e);t.next===null&&(t=e.alternate.memoizedState),gu(e,t.next.queue,{},Zt())}function Qc(){return ut(Cl)}function qo(){return Be().memoizedState}function Zo(){return Be().memoizedState}function s1(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Zt();e=Jn(n);var a=$n(t,e,n);a!==null&&(xt(a,t,n),fu(a,t,n)),t={cache:bc()},e.payload=t;return}t=t.return}}function c1(e,t,n){var a=Zt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Di(e)?Uo(t,n):(n=dc(e,t,n,a),n!==null&&(xt(n,e,a),Ho(n,t,a)))}function Yo(e,t,n){var a=Zt();gu(e,t,n,a)}function gu(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Di(e))Uo(t,l);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var s=t.lastRenderedState,o=u(s,n);if(l.hasEagerState=!0,l.eagerState=o,Rt(o,s))return di(e,t,l,0),Ce===null&&ri(),!1}catch{}if(n=dc(e,t,l,a),n!==null)return xt(n,e,a),Ho(n,t,a),!0}return!1}function Xc(e,t,n,a){if(a={lane:2,revertLane:Yr(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Di(e)){if(t)throw Error(c(479))}else t=dc(e,n,a,2),t!==null&&xt(t,e,2)}function Di(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function Uo(e,t){fl=Ni=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ho(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Ud(e,n)}}var qi={readContext:ut,use:Mi,useCallback:we,useContext:we,useEffect:we,useImperativeHandle:we,useLayoutEffect:we,useInsertionEffect:we,useMemo:we,useReducer:we,useRef:we,useState:we,useDebugValue:we,useDeferredValue:we,useTransition:we,useSyncExternalStore:we,useId:we,useHostTransitionStatus:we,useFormState:we,useActionState:we,useOptimistic:we,useMemoCache:we,useCacheRefresh:we,useEffectEvent:we},Io={readContext:ut,use:Mi,useCallback:function(e,t){return yt().memoizedState=[e,t===void 0?null:t],e},useContext:ut,useEffect:Ao,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,zi(4194308,4,No.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zi(4194308,4,e,t)},useInsertionEffect:function(e,t){zi(4,2,e,t)},useMemo:function(e,t){var n=yt();t=t===void 0?null:t;var a=e();if(Ya){wn(!0);try{e()}finally{wn(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=yt();if(n!==void 0){var l=n(t);if(Ya){wn(!0);try{n(t)}finally{wn(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=c1.bind(null,ie,e),[a.memoizedState,e]},useRef:function(e){var t=yt();return e={current:e},t.memoizedState=e},useState:function(e){e=Ic(e);var t=e.queue,n=Yo.bind(null,ie,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Bc,useDeferredValue:function(e,t){var n=yt();return Lc(n,e,t)},useTransition:function(){var e=Ic(!1);return e=zo.bind(null,ie,e.queue,!0,!1),yt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ie,l=yt();if(ce){if(n===void 0)throw Error(c(407));n=n()}else{if(n=t(),Ce===null)throw Error(c(349));(oe&127)!==0||uo(a,t,n)}l.memoizedState=n;var u={value:n,getSnapshot:t};return l.queue=u,Ao(so.bind(null,a,u,e),[e]),a.flags|=2048,ml(9,{destroy:void 0},io.bind(null,a,u,n,t),null),n},useId:function(){var e=yt(),t=Ce.identifierPrefix;if(ce){var n=rn,a=cn;n=(a&~(1<<32-jt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Oi++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=t1++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Qc,useFormState:go,useActionState:go,useOptimistic:function(e){var t=yt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Xc.bind(null,ie,!0,n),n.dispatch=t,[e,t]},useMemoCache:Yc,useCacheRefresh:function(){return yt().memoizedState=s1.bind(null,ie)},useEffectEvent:function(e){var t=yt(),n={impl:e};return t.memoizedState=n,function(){if((Se&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}},wo={readContext:ut,use:Mi,useCallback:jo,useContext:ut,useEffect:Vc,useImperativeHandle:Oo,useInsertionEffect:Eo,useLayoutEffect:xo,useMemo:Mo,useReducer:Ri,useRef:To,useState:function(){return Ri(Cn)},useDebugValue:Bc,useDeferredValue:function(e,t){var n=Be();return Ro(n,Me.memoizedState,e,t)},useTransition:function(){var e=Ri(Cn)[0],t=Be().memoizedState;return[typeof e=="boolean"?e:yu(e),t]},useSyncExternalStore:lo,useId:qo,useHostTransitionStatus:Qc,useFormState:po,useActionState:po,useOptimistic:function(e,t){var n=Be();return fo(n,Me,e,t)},useMemoCache:Yc,useCacheRefresh:Zo,useEffectEvent:So},r1={readContext:ut,use:Mi,useCallback:jo,useContext:ut,useEffect:Vc,useImperativeHandle:Oo,useInsertionEffect:Eo,useLayoutEffect:xo,useMemo:Mo,useReducer:Hc,useRef:To,useState:function(){return Hc(Cn)},useDebugValue:Bc,useDeferredValue:function(e,t){var n=Be();return Me===null?Lc(n,e,t):Ro(n,Me.memoizedState,e,t)},useTransition:function(){var e=Hc(Cn)[0],t=Be().memoizedState;return[typeof e=="boolean"?e:yu(e),t]},useSyncExternalStore:lo,useId:qo,useHostTransitionStatus:Qc,useFormState:_o,useActionState:_o,useOptimistic:function(e,t){var n=Be();return Me!==null?fo(n,Me,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Yc,useCacheRefresh:Zo,useEffectEvent:So};function Kc(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:V({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var kc={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Zt(),l=Jn(a);l.payload=t,n!=null&&(l.callback=n),t=$n(e,l,a),t!==null&&(xt(t,e,a),fu(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Zt(),l=Jn(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=$n(e,l,a),t!==null&&(xt(t,e,a),fu(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Zt(),a=Jn(n);a.tag=2,t!=null&&(a.callback=t),t=$n(e,a,n),t!==null&&(xt(t,e,n),fu(t,e,n))}};function Vo(e,t,n,a,l,u,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,u,s):t.prototype&&t.prototype.isPureReactComponent?!au(n,a)||!au(l,u):!0}function Bo(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&kc.enqueueReplaceState(t,t.state,null)}function Ua(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=V({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function Lo(e){ci(e)}function Go(e){console.error(e)}function Qo(e){ci(e)}function Zi(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Xo(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Jc(e,t,n){return n=Jn(n),n.tag=3,n.payload={element:null},n.callback=function(){Zi(e,t)},n}function Ko(e){return e=Jn(e),e.tag=3,e}function ko(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var u=a.value;e.payload=function(){return l(u)},e.callback=function(){Xo(t,n,a)}}var s=n.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){Xo(t,n,a),typeof l!="function"&&(la===null?la=new Set([this]):la.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function d1(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Ma(t,n,l,!0),n=it.current,n!==null){switch(n.tag){case 31:case 13:case 19:return ht===null?ns():n.alternate===null&&Ve===0&&(Ve=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===Ti?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Dr(e,a,l)),!1;case 22:return n.flags|=65536,a===Ti?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Dr(e,a,l)),!1}throw Error(c(435,n.tag))}return Dr(e,a,l),ns(),!1}if(ce)return t=it.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==vc&&(e=Error(c(422),{cause:a}),iu(Vt(e,n)))):(a!==vc&&(t=Error(c(423),{cause:a}),iu(Vt(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=Vt(a,n),l=Jc(e.stateNode,a,l),xc(e,l),Ve!==4&&(Ve=2)),!1;var u=Error(c(520),{cause:a});if(u=Vt(u,n),xu===null?xu=[u]:xu.push(u),Ve!==4&&(Ve=2),t===null)return!0;a=Vt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=Jc(n.stateNode,a,e),xc(n,e),!1;case 1:if(t=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(la===null||!la.has(u))))return n.flags|=65536,l&=-l,n.lanes|=l,l=Ko(l),ko(l,e,n,a),xc(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var $c=Error(c(461)),Xe=!1;function $e(e,t,n,a){t.child=e===null?Ff(t,null,n,a):Za(t,e.child,n,a)}function Jo(e,t,n,a,l){n=n.render;var u=t.ref;if("ref"in a){var s={};for(var o in a)o!=="ref"&&(s[o]=a[o])}else s=a;return Ra(t),a=Cc(e,t,n,s,u,l),o=Dc(),e!==null&&!Xe?(qc(e,t,l),Dn(e,t,l)):(ce&&o&&hi(t),t.flags|=1,$e(e,t,a,l),t.child)}function $o(e,t,n,a,l){if(e===null){var u=n.type;return typeof u=="function"&&!fc(u)&&u.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=u,Fo(e,t,u,a,l)):(e=oi(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,!lr(e,l)){var s=u.memoizedProps;if(n=n.compare,n=n!==null?n:au,n(s,a)&&e.ref===t.ref)return Dn(e,t,l)}return t.flags|=1,e=On(u,a),e.ref=t.ref,e.return=t,t.child=e}function Fo(e,t,n,a,l){if(e!==null){var u=e.memoizedProps;if(au(u,a)&&e.ref===t.ref)if(Xe=!1,t.pendingProps=a=u,lr(e,l))(e.flags&131072)!==0&&(Xe=!0);else return t.lanes=e.lanes,Dn(e,t,l)}return Fc(e,t,n,a,l)}function Wo(e,t,n,a){var l=a.children,u=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~u}else a=0,t.child=null;return Po(e,t,u,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&bi(t,u!==null?u.cachePool:null),u!==null?eo(t,u):Oc(),to(t);else return a=t.lanes=536870912,Po(e,t,u!==null?u.baseLanes|n:n,n,a)}else u!==null?(bi(t,u.cachePool),eo(t,u),Pn(),t.memoizedState=null):(e!==null&&bi(t,null),Oc(),Pn());return $e(e,t,l,n),t.child}function pu(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Po(e,t,n,a,l){var u=Tc();return u=u===null?null:{parent:Ge._currentValue,pool:u},t.memoizedState={baseLanes:n,cachePool:u},e!==null&&bi(t,null),Oc(),to(t),e!==null&&Ma(e,t,a,!0),t.childLanes=l,null}function Yi(e,t){return t=Ui({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function e0(e,t,n){return Za(t,e.child,null,n),e=Yi(t,t.pendingProps),e.flags|=2,zt(t),t.memoizedState=null,e}function f1(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ce){if(a.mode==="hidden")return e=Yi(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},pu(null,e);if(Mc(t),(e=qe)?(e=Nm(e,Gt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ln!==null?{id:cn,overflow:rn}:null,retryLane:536870912,hydrationErrors:null},n=Yf(e),n.return=t,t.child=n,Pe=t,qe=null)):e=null,e===null)throw Qn(t);return t.lanes=536870912,null}return Yi(t,a)}var u=e.memoizedState;if(u!==null){var s=u.dehydrated;if(Mc(t),l)if(t.flags&256)t.flags&=-257,t=e0(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(c(558));else if(Xe||Ma(e,t,n,!1),l=(n&e.childLanes)!==0,Xe||l){if(Fn.current===null){if(a=Ce,a!==null&&(s=Hd(a,n),s!==0&&s!==u.retryLane))throw u.retryLane=s,xa(e,s),xt(a,e,s),$c;ns()}t=e0(e,t,n)}else e=u.treeContext,qe=Xt(s.nextSibling),Pe=t,ce=!0,Gn=null,Gt=!1,e!==null&&If(t,e),t=Yi(t,a),t.flags|=134221824;return t}return e=On(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function hl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(c(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Fc(e,t,n,a,l){return Ra(t),n=Cc(e,t,n,a,void 0,l),a=Dc(),e!==null&&!Xe?(qc(e,t,l),Dn(e,t,l)):(ce&&a&&hi(t),t.flags|=1,$e(e,t,n,l),t.child)}function t0(e,t,n,a,l,u){return Ra(t),t.updateQueue=null,n=ao(t,a,n,l),no(e),a=Dc(),e!==null&&!Xe?(qc(e,t,u),Dn(e,t,u)):(ce&&a&&hi(t),t.flags|=1,$e(e,t,n,u),t.child)}function n0(e,t,n,a,l){if(Ra(t),t.stateNode===null){var u=ll,s=n.contextType;typeof s=="object"&&s!==null&&(u=ut(s)),u=new n(a,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=kc,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=a,u.state=t.memoizedState,u.refs={},Sc(t),s=n.contextType,u.context=typeof s=="object"&&s!==null?ut(s):ll,u.state=t.memoizedState,s=n.getDerivedStateFromProps,typeof s=="function"&&(Kc(t,n,s,a),u.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(s=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),s!==u.state&&kc.enqueueReplaceState(u,u.state,null),mu(t,a,u,l),ou(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){u=t.stateNode;var o=t.memoizedProps,h=Ua(n,o);u.props=h;var T=u.context,N=n.contextType;s=ll,typeof N=="object"&&N!==null&&(s=ut(N));var M=n.getDerivedStateFromProps;N=typeof M=="function"||typeof u.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,N||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(o||T!==s)&&Bo(t,u,a,s),kn=!1;var b=t.memoizedState;u.state=b,mu(t,a,u,l),ou(),T=t.memoizedState,o||b!==T||kn?(typeof M=="function"&&(Kc(t,n,M,a),T=t.memoizedState),(h=kn||Vo(t,n,h,a,b,T,s))?(N||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=T),u.props=a,u.state=T,u.context=s,a=h):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{u=t.stateNode,Ec(e,t),s=t.memoizedProps,N=Ua(n,s),u.props=N,M=t.pendingProps,b=u.context,T=n.contextType,h=ll,typeof T=="object"&&T!==null&&(h=ut(T)),o=n.getDerivedStateFromProps,(T=typeof o=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(s!==M||b!==h)&&Bo(t,u,a,h),kn=!1,b=t.memoizedState,u.state=b,mu(t,a,u,l),ou();var E=t.memoizedState;s!==M||b!==E||kn||e!==null&&e.dependencies!==null&&gi(e.dependencies)?(typeof o=="function"&&(Kc(t,n,o,a),E=t.memoizedState),(N=kn||Vo(t,n,N,a,b,E,h)||e!==null&&e.dependencies!==null&&gi(e.dependencies))?(T||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(a,E,h),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(a,E,h)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=E),u.props=a,u.state=E,u.context=h,a=N):(typeof u.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=1024),a=!1)}return u=a,hl(e,t),a=(t.flags&128)!==0,u||a?(u=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,e!==null&&a?(t.child=Za(t,e.child,null,l),t.child=Za(t,null,n,l)):$e(e,t,n,l),t.memoizedState=u.state,e=t.child):e=Dn(e,t,l),e}function a0(e,t,n,a){return Oa(),t.flags|=256,$e(e,t,n,a),t.child}var Wc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Pc(e){return{baseLanes:e,cachePool:Qf()}}function er(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=qt),e}function l0(e,t,n){var a=t.pendingProps,l=!1,u=(t.flags&128)!==0,s;if((s=u)||(s=e!==null&&e.memoizedState===null?!1:(st.current&2)!==0),s&&(l=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(ce){if(l?Wn(t):Pn(),(e=qe)?(e=Nm(e,Gt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ln!==null?{id:cn,overflow:rn}:null,retryLane:536870912,hydrationErrors:null},n=Yf(e),n.return=t,t.child=n,Pe=t,qe=null)):e=null,e===null)throw Qn(t);return Pr(e)?t.lanes=32:t.lanes=536870912,null}return u=a.children,a=a.fallback,l?(Pn(),l=t.mode,u=Ui({mode:"hidden",children:u},l),a=Na(a,l,n,null),u.return=t,a.return=t,u.sibling=a,t.child=u,a=t.child,a.memoizedState=Pc(n),a.childLanes=er(e,s,n),t.memoizedState=Wc,pu(null,a)):(Wn(t),tr(t,u))}var o=e.memoizedState;if(o!==null){var h=o.dehydrated;if(h!==null)return o1(e,t,u,s,a,h,o,n)}return l?(Pn(),l=a.fallback,u=t.mode,o=e.child,h=o.sibling,a=On(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,h!==null?l=On(h,l):(l=Na(l,u,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,pu(null,a),a=t.child,l=e.child.memoizedState,l===null?l=Pc(n):(u=l.cachePool,u!==null?(o=Ge._currentValue,u=u.parent!==o?{parent:o,pool:o}:u):u=Qf(),l={baseLanes:l.baseLanes|n,cachePool:u}),a.memoizedState=l,a.childLanes=er(e,s,n),t.memoizedState=Wc,pu(e.child,a)):(Wn(t),n=e.child,e=n.sibling,n=On(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function tr(e,t){return t=Ui({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ui(e,t){return e=Tt(22,e,null,t),e.lanes=0,e}function Hi(e,t,n){return Za(t,e.child,null,n),e=tr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function o1(e,t,n,a,l,u,s,o){if(n)return t.flags&256?(Wn(t),t.flags&=-257,Hi(e,t,o)):t.memoizedState!==null?(Pn(),t.child=e.child,t.flags|=128,null):(Pn(),u=l.fallback,s=t.mode,l=Ui({mode:"visible",children:l.children},s),u=Na(u,s,o,null),u.flags|=2,l.return=t,u.return=t,l.sibling=u,t.child=l,Za(t,e.child,null,o),l=t.child,l.memoizedState=Pc(o),l.childLanes=er(e,a,o),t.memoizedState=Wc,pu(null,l));if(Wn(t),Pr(u)){if(a=u.nextSibling&&u.nextSibling.dataset,a)var h=a.dgst;return a=h,a!==""&&(l=Error(c(419)),l.stack="",l.digest=a,iu({value:l,source:null,stack:null})),Hi(e,t,o)}if(Xe||Ma(e,t,o,!1),a=(o&e.childLanes)!==0,Xe||a){if(Fn.current!==null)return Hi(e,t,o);if(a=Ce,a!==null&&(l=Hd(a,o),l!==0&&l!==s.retryLane))throw s.retryLane=l,xa(e,l),xt(a,e,l),$c;return Wr(u)||ns(),Hi(e,t,o)}return Wr(u)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,qe=Xt(u.nextSibling),Pe=t,ce=!0,Gn=null,Gt=!1,e!==null&&If(t,e),t=tr(t,l.children),t.flags|=134221824,t)}function u0(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),yi(e.return,t,n)}function i0(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&xi(n)===null&&(t=e),e=e.sibling}return t}function Ii(e,t,n,a,l,u){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:u}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=n,s.tailMode=l,s.treeForkCount=u)}function nr(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ar(e,t,n){var a=t.pendingProps,l=a.revealOrder,u=a.tail;a=a.children;var s=st.current;if(t.flags&128)return hu(t,s),null;var o=(s&2)!==0;if(o?(s=s&1|2,t.flags|=128):s&=1,hu(t,s),l==="backwards"&&e!==null?(nr(e),$e(e,t,a,n),nr(e)):$e(e,t,a,n),a=ce?uu:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&u0(e,n,t);else if(e.tag===19)u0(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=i0(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,nr(t)),Ii(t,!0,l,null,u,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&xi(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Ii(t,!0,n,null,u,a);break;case"together":Ii(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=i0(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Ii(t,!1,l,n,u,a)}return t.child}function s0(e,t,n){var a=t.pendingProps;return Xn(t,t.type,a.value),$e(e,t,a.children,n),t.child}function Dn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),aa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ma(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,n=On(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=On(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function lr(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&gi(e)))}function m1(e,t,n){switch(t.tag){case 3:Gu(t,t.stateNode.containerInfo),Xn(t,Ge,e.memoizedState.cache),Oa();break;case 27:case 5:zs(t);break;case 4:Gu(t,t.stateNode.containerInfo);break;case 10:Xn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Mc(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Wn(t),t.flags|=128,null;a=Ma(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?l0(e,t,n):(Wn(t),e=Dn(e,t,n),e!==null?e.sibling:null)}Wn(t);break;case 19:if(t.flags&128)return ar(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Ma(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return ar(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),hu(t,st.current),a)break;return null;case 22:return t.lanes=0,Wo(e,t,n,t.pendingProps);case 24:Xn(t,Ge,e.memoizedState.cache)}return Dn(e,t,n)}function c0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Xe=!0;else{if(!lr(e,n)&&(t.flags&128)===0)return Xe=!1,m1(e,t,n);Xe=(e.flags&131072)!==0}else Xe=!1,ce&&(t.flags&1048576)!==0&&Hf(t,uu,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Da(t.elementType),t.type=e,typeof e=="function")fc(e)?(a=Ua(e,a),t.tag=1,t=n0(null,t,e,a,n)):(t.tag=0,t=Fc(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===H){t.tag=11,t=Jo(null,t,e,a,n);break e}else if(l===ze){t.tag=14,t=$o(null,t,e,a,n);break e}else if(l===Fe){t.tag=10,t.type=e,t=s0(null,t,n);break e}}throw t=be(e)||e,Error(c(306,t,""))}}return t;case 0:return Fc(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Ua(a,t.pendingProps),n0(e,t,a,l,n);case 3:e:{if(Gu(t,t.stateNode.containerInfo),e===null)throw Error(c(387));a=t.pendingProps;var u=t.memoizedState;l=u.element,Ec(e,t),mu(t,a,null,n);var s=t.memoizedState;if(a=s.cache,Xn(t,Ge,a),a!==u.cache&&pc(t,[Ge],n,!0),ou(),a=s.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=a0(e,t,a,n);break e}else if(a!==l){l=Vt(Error(c(424)),t),iu(l),t=a0(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,qe=Xt(e.firstChild),Pe=t,ce=!0,Gn=null,Gt=!0,n=Ff(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Oa(),a===l){t=Dn(e,t,n);break e}$e(e,t,a,n)}t=t.child}return t;case 26:return hl(e,t),e===null?(n=Dm(t.type,null,t.pendingProps,null))?t.memoizedState=n:ce||(t.stateNode=om(t.type,t.pendingProps,Hn.current,t)):t.memoizedState=Dm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return zs(t),e===null&&ce&&(a=t.stateNode=Mm(t.type,t.pendingProps,Hn.current),Pe=t,Gt=!0,l=qe,sa(t.type)?(ed=l,qe=Xt(a.firstChild)):qe=l),$e(e,t,t.pendingProps.children,n),hl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ce&&((l=a=qe)&&(a=s2(a,t.type,t.pendingProps,Gt),a!==null?(t.stateNode=a,Pe=t,qe=Xt(a.firstChild),Gt=!1,l=!0):l=!1),l||Qn(t)),zs(t),l=t.type,u=t.pendingProps,s=e!==null?e.memoizedProps:null,a=u.children,Qr(l,u)?a=null:s!==null&&Qr(l,s)&&(t.flags|=32),t.memoizedState!==null&&(l=Cc(e,t,n1,null,null,n),Cl._currentValue=l),hl(e,t),$e(e,t,a,n),t.child;case 6:return e===null&&ce&&((e=n=qe)&&(n=c2(n,t.pendingProps,Gt),n!==null?(t.stateNode=n,Pe=t,qe=null,e=!0):e=!1),e||Qn(t)),null;case 13:return l0(e,t,n);case 4:return Gu(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Za(t,null,a,n):$e(e,t,a,n),t.child;case 11:return Jo(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,hl(e,t),$e(e,t,a,n),t.child;case 8:return $e(e,t,t.pendingProps.children,n),t.child;case 12:return $e(e,t,t.pendingProps.children,n),t.child;case 10:return s0(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,Ra(t),l=ut(l),a=a(l),t.flags|=1,$e(e,t,a,n),t.child;case 14:return $o(e,t,t.type,t.pendingProps,n);case 15:return Fo(e,t,t.type,t.pendingProps,n);case 19:return ar(e,t,n);case 31:return f1(e,t,n);case 22:return Wo(e,t,n,t.pendingProps);case 24:return Ra(t),a=ut(Ge),e===null?(l=Tc(),l===null&&(l=Ce,u=bc(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=n),l=u),t.memoizedState={parent:a,cache:l},Sc(t),Xn(t,Ge,l)):((e.lanes&n)!==0&&(Ec(e,t),mu(t,null,null,n),ou()),l=e.memoizedState,u=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Xn(t,Ge,a)):(a=u.cache,Xn(t,Ge,a),a!==l.cache&&pc(t,[Ge],n,!0))),$e(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:ce&&hi(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:hl(e,t),$e(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function qn(e){e.flags|=4}function ur(e,t,n,a,l){var u;if((u=(e.mode&32)!==0)&&(u=n===null?Um(t,a):Um(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),u){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(L0())e.flags|=8192;else throw qa=Ti,Ac}else e.flags&=-16777217}function r0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Hm(t))if(L0())e.flags|=8192;else throw qa=Ti,Ac}function wi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Zd():536870912,e.lanes|=t,bl|=t)}function bu(e,t){if(!ce)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ze(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function h1(e,t,n){var a=t.pendingProps;switch(hc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(t),null;case 1:return Ze(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Rn(Ge),Qa(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(sl(t)?qn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,yc())),Ze(t),null;case 26:var l=t.type,u=t.memoizedState;return e===null?(qn(t),u!==null?(Ze(t),r0(t,u)):(Ze(t),ur(t,l,null,a,n))):u?u!==e.memoizedState?(qn(t),Ze(t),r0(t,u)):(Ze(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&qn(t),Ze(t),ur(t,l,e,a,n)),null;case 27:if(Qu(t),n=Hn.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&qn(t);else{if(!a){if(t.stateNode===null)throw Error(c(166));return Ze(t),t.subtreeFlags&=-33554433,null}e=un.current,sl(t)?wf(t):(e=Mm(l,a,n),t.stateNode=e,qn(t))}return Ze(t),t.subtreeFlags&=-33554433,null;case 5:if(Qu(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&qn(t);else{if(!a){if(t.stateNode===null)throw Error(c(166));return Ze(t),t.subtreeFlags&=-33554433,null}if(u=un.current,sl(t))wf(t);else{var s=Ru(Hn.current);switch(u){case 1:u=s.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=s.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=s.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof a.is=="string"?s.createElement("select",{is:a.is}):s.createElement("select"),a.multiple?u.multiple=!0:a.size&&(u.size=a.size);break;default:u=typeof a.is=="string"?s.createElement(l,{is:a.is}):s.createElement(l)}}u[lt]=t,u[_t]=a;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)u.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=u;e:switch(rt(u,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&qn(t)}}return Ze(t),t.subtreeFlags&=-33554433,ur(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&qn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(c(166));if(e=Hn.current,sl(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Pe,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[lt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||cm(e.nodeValue,n)),e||Qn(t,!0)}else e=Ru(e).createTextNode(a),e[lt]=t,t.stateNode=e}return Ze(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=sl(t),n!==null){if(e===null){if(!a)throw Error(c(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[lt]=t}else Oa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ze(t),e=!1}else n=yc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(zt(t),t):(zt(t),null);if((t.flags&128)!==0)throw Error(c(558))}return Ze(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=sl(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(c(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(c(317));l[lt]=t}else Oa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ze(t),l=!1}else l=yc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(zt(t),t):(zt(t),null)}return zt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),u=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(u=a.memoizedState.cachePool.pool),u!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),wi(t,t.updateQueue),Ze(t),null);case 4:return Qa(),e===null&&wr(t.stateNode.containerInfo),t.flags|=67108864,Ze(t),null;case 10:return Rn(t.type),Ze(t),null;case 19:if(Rc(t),a=t.memoizedState,a===null)return Ze(t),null;if(l=(t.flags&128)!==0,u=a.rendering,u===null)if(l)bu(a,!1);else{if(Ve!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=xi(e),u!==null){for(t.flags|=128,bu(a,!1),e=u.updateQueue,t.updateQueue=e,wi(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Zf(n,e),n=n.sibling;return hu(t,st.current&1|2),ce&&jn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Nt()>Wi&&(t.flags|=128,l=!0,bu(a,!1),t.lanes=4194304)}else{if(!l)if(e=xi(u),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,wi(t,e),bu(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!u.alternate&&!ce)return Ze(t),null}else 2*Nt()-a.renderingStartTime>Wi&&n!==536870912&&(t.flags|=128,l=!0,bu(a,!1),t.lanes=4194304);a.isBackwards?(u.sibling=t.child,t.child=u):(e=a.last,e!==null?e.sibling=u:t.child=u,a.last=u)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Nt(),e.sibling=null,u=st.current,u=l?u&1|2:u&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||ce?hu(t,u):(n=u,De(it,t),De(st,n),ht===null&&(ht=t)),ce&&jn(t,a.treeForkCount),e}return Ze(t),null;case 22:case 23:return zt(t),jc(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ze(t),t.subtreeFlags&6&&(t.flags|=8192)):Ze(t),n=t.updateQueue,n!==null&&wi(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&at(Ca),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Rn(Ge),Ze(t),null;case 25:return null;case 30:return t.flags|=33554432,Ze(t),null}throw Error(c(156,t.tag))}function v1(e,t){switch(hc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Rn(Ge),Qa(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Qu(t),null;case 31:if(t.memoizedState!==null){if(zt(t),t.alternate===null)throw Error(c(340));Oa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(zt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));Oa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Rc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Qa(),null;case 10:return Rn(t.type),null;case 22:case 23:return zt(t),jc(),e!==null&&at(Ca),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Rn(Ge),null;case 25:return null;default:return null}}function d0(e,t){switch(hc(t),t.tag){case 3:Rn(Ge),Qa();break;case 26:case 27:case 5:Qu(t);break;case 4:Qa();break;case 31:t.memoizedState!==null&&zt(t);break;case 13:zt(t);break;case 19:Rc(t);break;case 10:Rn(t.type);break;case 22:case 23:zt(t),jc(),e!==null&&at(Ca);break;case 24:Rn(Ge)}}function _u(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var u=n.create,s=n.inst;a=u(),s.destroy=a}n=n.next}while(n!==l)}}catch(o){Oe(t,t.return,o)}}function ea(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var u=l.next;a=u;do{if((a.tag&e)===e){var s=a.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,l=t;var h=n,T=o;try{T()}catch(N){Oe(l,h,N)}}}a=a.next}while(a!==u)}}catch(N){Oe(t,t.return,N)}}function f0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Pf(t,n)}catch(a){Oe(e,e.return,a)}}}function o0(e,t,n){n.props=Ua(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Oe(e,t,a)}}function dn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,u=xn(e.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=bm(u)),a=l.ref;break;case 7:if(e.stateNode===null){var s=new Yt(e);p(e.child,!1,u2,s,void 0,void 0),e.stateNode=s}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(o){Oe(e,t,o)}}function ct(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){Oe(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){Oe(e,t,l)}else n.current=null}function Vi(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)xm(e.stateNode,t[n])}function m0(e){for(var t=e.return;t!==null&&(sr(t)&&xm(e.stateNode,t.stateNode),!ir(t));)t=t.return}function Tu(e){for(var t=e.return;t!==null&&(sr(t)&&i2(e.stateNode,t.stateNode),!ir(t));)t=t.return}function ir(e){return e.tag===5||e.tag===3||e.tag===27}function sr(e){return e&&e.tag===7&&e.stateNode!==null}function cr(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){Oe(e,e.return,l)}}function rr(e,t,n){try{var a=e.stateNode;V1(a,e.type,n,t),a[_t]=t}catch(l){Oe(e,e.return,l)}}function h0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&sa(e.type)||e.tag===4}function dr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||h0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&sa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fr(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=sn)),Vi(e,a),_e=!0;else if(l!==4&&(l===27&&(Vi(e,a),a=null,sa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(fr(e,t,n,a),e=e.sibling;e!==null;)fr(e,t,n,a),e=e.sibling}function Bi(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),Vi(e,a),_e=!0;else if(l!==4&&(l===27&&(Vi(e,a),a=null,sa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bi(e,t,n,a),e=e.sibling;e!==null;)Bi(e,t,n,a),e=e.sibling}function v0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);rt(t,a,n),t[lt]=e,t[_t]=n}catch(u){Oe(e,e.return,u)}}var Li=!1,Ct=null;function y0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Li=!0)}var fn=null;function g0(){var e=fn;return fn=null,e}var At=0;function vl(e,t,n,a,l){return At=0,p0(e.child,t,n,a,l)}function p0(e,t,n,a,l){for(var u=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(a!==null){var o=kr(s);a.push(o),o.view&&(u=!0)}else u||kr(s).view&&(u=!0);Li=!0,gm(s,At===0?t:t+"_"+At,n),At++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||p0(e.child,t,n,a,l)&&(u=!0));e=e.sibling}return u}function on(e,t){for(;e!==null;)e.tag===5?pm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||on(e.child,t)),e=e.sibling}function Gi(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Gi(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(c(544));var n=t.name;t=Nn(t.default,t.share),t!=="none"&&(vl(e,n,t,null,!1)||on(e.child,!1))}e=e.sibling}}function or(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=xn(a,n),u=Nn(a.default,n.paired?a.share:a.enter);u!=="none"?vl(e,l,u,null,!1)?(Gi(e),n.paired||t||Sl(e,a.onEnter)):on(e.child,!1):Gi(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)or(e,t),e=e.sibling;else Gi(e)}function mr(e){if(Ct!==null&&Ct.size!==0){var t=Ct;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var u=Nn(n.default,n.share);if(u!=="none"&&(vl(e,a,u,null,!1)?(u=e.stateNode,l.paired=u,u.paired=l,Sl(e,n.onShare)):on(e.child,!1)),t.delete(a),t.size===0)break}}}mr(e)}e=e.sibling}}}function hr(e){if(e.tag===30){var t=e.memoizedProps,n=xn(t,e.stateNode),a=Ct!==null?Ct.get(n):void 0,l=Nn(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(vl(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,Ct.delete(n),Sl(e,t.onShare)):Sl(e,t.onExit):on(e.child,!1)),Ct!==null&&mr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)hr(e),e=e.sibling;else Ct!==null&&mr(e)}function b0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=xn(t,e.stateNode);t=Nn(t.default,t.update),e.flags&=-5,t!=="none"&&vl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&b0(e);e=e.sibling}}function vr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,on(e.child,!1))}vr(e)}e=e.sibling}}function Qi(e){if(e.tag===30)e.stateNode.paired=null,on(e.child,!1),vr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Qi(e),e=e.sibling;else vr(e)}function _0(e){for(e=e.child;e!==null;)e.tag===30?on(e.child,!1):(e.subtreeFlags&33554432)!==0&&_0(e),e=e.sibling}function yr(e,t,n,a,l,u,s){for(var o=!1;t!==null;){if(t.tag===5){var h=t.stateNode;if(u!==null&&At<u.length){var T=u[At],N=kr(h);(T.view||N.view)&&(o=!0);var M;if(M=(e.flags&4)===0)if(N.clip)M=!0;else{M=T.rect;var b=N.rect;M=M.y!==b.y||M.x!==b.x||M.height!==b.height||M.width!==b.width}M&&(e.flags|=4),N.abs?N=!T.abs:(T=T.rect,N=N.rect,N=T.height!==N.height||T.width!==N.width),N&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&gm(h,At===0?n:n+"_"+At,l),o&&(e.flags&4)!==0||(fn===null&&(fn=[]),fn.push(h,At===0?a:a+"_"+At,t.memoizedProps)),At++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:yr(e,t.child,n,a,l,u,s)&&(o=!0));t=t.sibling}return o}function T0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=xn(n,a),u=Nn(n.default,n.update),s;s=e.memoizedState,e.memoizedState=null,a=e;var o=e.child;At=0,l=yr(a,o,l,l,u,s,!1),(e.flags&4)!==0&&l&&Sl(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&T0(e);e=e.sibling}}var et=!1,xe=!1,mn=!1,gr=!1,A0=typeof WeakSet=="function"?WeakSet:Set,tt=null,hn=!1,Au=!1,Xi=!1,pr=!1;function y1(e,t,n){if(e=e.containerInfo,Lr=Dl,e=xf(e),lc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var u=l.anchorOffset,s=l.focusNode;l=l.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var o=0,h=-1,T=-1,N=0,M=0,b=e,E=null;t:for(;;){for(var Y;b!==a||u!==0&&b.nodeType!==3||(h=o+u),b!==s||l!==0&&b.nodeType!==3||(T=o+l),b.nodeType===3&&(o+=b.nodeValue.length),(Y=b.firstChild)!==null;)E=b,b=Y;for(;;){if(b===e)break t;if(E===a&&++N===u&&(h=o),E===s&&++M===l&&(T=o),(Y=b.nextSibling)!==null)break;b=E,E=b.parentNode}b=Y}a=h===-1||T===-1?null:{start:h,end:T}}else a=null}a=a||{start:0,end:0}}else a=null;for(Gr={focusedElem:e,selectionRange:a},Dl=!1,n=(n&335544064)===n,tt=t,t=n?9270:1024;tt!==null;){if(e=tt,n&&(a=e.deletions,a!==null))for(u=0;u<a.length;u++)n&&hr(a[u]);if(e.alternate===null&&(e.flags&2)!==0)n&&y0(e),Ki(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&hr(a),Ki(n);continue}else if(a!==null&&a.memoizedState!==null){n&&y0(e),Ki(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,tt=a):(n&&b0(e),Ki(n))}}Ct=null}function Ki(e){for(;tt!==null;){var t=tt,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var u=t.stateNode;try{var s=Ua(t.type,l);n=u.getSnapshotBeforeUpdate(s,a),u.__reactInternalSnapshotBeforeUpdate=n}catch(o){Oe(t,t.return,o)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Fr(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Fr(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=xn(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=Nn(l.default,l.update),l!=="none"&&vl(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(c(163))}if(a=t.sibling,a!==null){a.return=t.return,tt=a;break}tt=t.return}}function S0(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:vn(e,n),a&4&&_u(5,n);break;case 1:if(vn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(s){Oe(n,n.return,s)}else{var l=Ua(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Oe(n,n.return,s)}}a&64&&f0(n),a&512&&dn(n,n.return);break;case 3:if(vn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Pf(e,t)}catch(s){Oe(n,n.return,s)}}break;case 27:t===null&&a&4&&v0(n);case 26:case 5:vn(e,n),t===null&&a&4&&cr(n),a&512&&dn(n,n.return);break;case 12:vn(e,n);break;case 31:vn(e,n),a&4&&O0(e,n);break;case 13:vn(e,n),a&4&&j0(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=j1.bind(null,n),r2(e,n))));break;case 22:if(a=n.memoizedState!==null||et,!a){var u=t!==null&&t.memoizedState!==null||xe;t=et,l=xe,et=a,(xe=u)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Pt(e,n,a)):vn(e,n),et=t,xe=l}break;case 30:vn(e,n),a&512&&dn(n,n.return);break;case 7:a&512&&dn(n,n.return);default:vn(e,n)}}function br(e,t){for(e=e.child;e!==null;)E0(e,t),e=e.sibling}function E0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,u=e.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(h){Oe(e,e.return,h)}_r(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,_e=!0}catch(h){Oe(e,e.return,h)}break;case 18:try{var o=e.stateNode;t?ym(o,!0):ym(e.stateNode,!1)}catch(h){Oe(e,e.return,h)}break;case 22:case 23:e.memoizedState===null&&br(e,t);break;default:br(e,t)}}function _r(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:E0(n,a);break e;case 22:n.memoizedState===null&&_r(n,a);break e;default:_r(n,a)}}e=e.sibling}}function x0(e){var t=e.alternate;t!==null&&(e.alternate=null,x0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Wu(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ue=null,St=!1;function Ft(e,t,n){for(n=n.child;n!==null;)N0(e,t,n),n=n.sibling}function N0(e,t,n){if(Ot&&typeof Ot.onCommitFiberUnmount=="function")try{Ot.onCommitFiberUnmount(Ql,n)}catch{}switch(n.tag){case 26:xe||ct(n,t),Ft(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!xe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:xe||ct(n,t),Tu(n);var a=Ue,l=St;sa(n.type)&&(Ue=n.stateNode,St=!1),Ft(e,t,n),Rm(n.stateNode,n.type,n.memoizedProps),Ue=a,St=l;break;case 5:xe||ct(n,t),Tu(n);case 6:if(n.tag===6&&Tu(n),a=Ue,l=St,Ue=null,Ft(e,t,n),Ue=a,St=l,Ue!==null)if(St)try{(Ue.nodeType===9?Ue.body:Ue.nodeName==="HTML"?Ue.ownerDocument.body:Ue).removeChild(n.stateNode),_e=!0}catch(u){Oe(n,t,u)}else try{Ue.removeChild(n.stateNode),_e=!0}catch(u){Oe(n,t,u)}break;case 18:Ue!==null&&(St?(e=Ue,vm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ql(e)):vm(Ue,n.stateNode));break;case 4:a=Ue,l=St,Ue=n.stateNode.containerInfo,St=!0,Ft(e,t,n),Ue=a,St=l;break;case 0:case 11:case 14:case 15:ea(2,n,t),xe||ea(4,n,t),Ft(e,t,n);break;case 1:xe||(ct(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&o0(n,t,a)),Ft(e,t,n);break;case 21:Ft(e,t,n);break;case 22:xe=(a=xe)||n.memoizedState!==null,Ft(e,t,n),xe=a;break;case 30:ct(n,t),Ft(e,t,n);break;case 7:xe||ct(n,t),Ft(e,t,n);break;default:Ft(e,t,n)}}function O0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ql(e)}catch(n){Oe(t,t.return,n)}}}function j0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ql(e)}catch(n){Oe(t,t.return,n)}}function g1(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new A0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new A0),t;default:throw Error(c(435,e.tag))}}function ki(e,t){var n=g1(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=M1.bind(null,e,a);a.then(l,l)}})}function gt(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var u=a[l],s=e,o=t,h=o;e:for(;h!==null;){switch(h.tag){case 27:if(sa(h.type)){Ue=h.stateNode,St=!1;break e}break;case 5:Ue=h.stateNode,St=!1;break e;case 3:case 4:Ue=h.stateNode.containerInfo,St=!0;break e}h=h.return}if(Ue===null)throw Error(c(160));N0(s,o,u),Ue=null,St=!1,s=u.alternate,s!==null&&(s.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)M0(t,e,n),t=t.sibling}var Wt=null;function M0(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var u=0;u<a.length;u++){var s=a[u];s.ref.impl=s.nextImpl}gt(t,e,n),pt(e),l&4&&(ea(3,e,e.return),_u(3,e),ea(5,e,e.return));break;case 1:gt(t,e,n),pt(e),l&512&&(xe||a===null||ct(a,a.return)),l&64&&et&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(u=Wt,gt(t,e,n),pt(e),l&512&&(xe||a===null||ct(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(et)e.stateNode=om(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=u.ownerDocument||u;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[kl]||a[lt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),rt(a,t,n),a[lt]=e,We(a),t=a;break e;case"link":if(u=Ym("link","href",l).get(t+(n.href||""))){for(s=0;s<u.length;s++)if(a=u[s],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){u.splice(s,1);break t}}a=l.createElement(t),rt(a,t,n),l.head.appendChild(a);break;case"meta":if(u=Ym("meta","content",l).get(t+(n.content||""))){for(s=0;s<u.length;s++)if(a=u[s],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){u.splice(s,1);break t}}a=l.createElement(t),rt(a,t,n),l.head.appendChild(a);break;default:throw Error(c(468,t))}a[lt]=e,We(a),t=a}e.stateNode=t}else et||ld(u,e.type,e.stateNode);else e.stateNode=Zm(u,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||xe||t.parentNode.removeChild(t)):l.count--,n===null?et||ld(u,e.type,e.stateNode):Zm(u,n,e.memoizedProps)):n===null&&e.stateNode!==null&&rr(e,e.memoizedProps,a.memoizedProps);break;case 27:gt(t,e,n),pt(e),l&512&&(xe||a===null||ct(a,a.return)),a!==null&&l&4&&rr(e,e.memoizedProps,a.memoizedProps);break;case 5:if(u=mn,mn=!1,gt(t,e,n),mn=u,pt(e),l&512&&(xe||a===null||ct(a,a.return)),e.flags&32){t=e.stateNode;try{Fa(t,""),_e=!0}catch(N){Oe(e,e.return,N)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,rr(e,t,a!==null?a.memoizedProps:t)),l&1024&&(gr=!0);break;case 6:if(gt(t,e,n),pt(e),l&4){if(e.stateNode===null)throw Error(c(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,_e=!0}catch(N){Oe(e,e.return,N)}}break;case 3:if(_e=!1,rs=null,u=Wt,Wt=zu(t.containerInfo),gt(t,e,n),Wt=u,pt(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{ql(t.containerInfo)}catch(N){Oe(e,e.return,N)}gr&&(gr=!1,R0(e)),_e=!1;break;case 4:l=mn,mn=et,a=kd(),u=Wt,Wt=zu(e.stateNode.containerInfo),gt(t,e,n),pt(e),Wt=u,_e&&Au&&(Xi=!0),_e=a,mn=l;break;case 12:gt(t,e,n),pt(e);break;case 31:gt(t,e,n),pt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ki(e,t)));break;case 13:gt(t,e,n),pt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Fi=Nt()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ki(e,t)));break;case 22:u=e.memoizedState!==null,s=a!==null&&a.memoizedState!==null;var o=et,h=xe,T=mn;et=o||u,mn=T||u,xe=h||s,gt(t,e,n),xe=h,mn=T,et=o,pt(e),l&8192&&(t=e.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,!u||a===null||s||et||xe||(t=s||xe,n=et,a=xe,et=u||et,xe=t,ta(e,2),et=n,xe=a),!u&&mn||br(e,u)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ki(e,n))));break;case 19:gt(t,e,n),pt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ki(e,t)));break;case 30:l&512&&(xe||a===null||ct(a,a.return)),l=kd(),u=Au,s=(n&335544064)===n,o=e.memoizedProps,Au=s&&Nn(o.default,o.update)!=="none",gt(t,e,n),pt(e),s&&a!==null&&_e&&(e.flags|=4),Au=u,_e=l;break;case 21:break;case 7:l&512&&(xe||a===null||ct(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:gt(t,e,n),pt(e)}}function pt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(h0(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(sr(l)){var u=l.stateNode;a===null?a=[u]:a.push(u)}if(ir(l))break;l=l.return}var s=a;if(n==null)throw Error(c(160));switch(n.tag){case 27:var o=n.stateNode,h=dr(e);Bi(e,h,o,s);break;case 5:var T=n.stateNode;n.flags&32&&(Fa(T,""),n.flags&=-33);var N=dr(e);Bi(e,N,T,s);break;case 3:case 4:var M=n.stateNode.containerInfo,b=dr(e);fr(e,b,M,s);break;default:throw Error(c(161))}}catch(E){Oe(e,e.return,E)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function R0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;R0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Dl=!0,t.reset(),Dl=!1),e=e.sibling}}function yl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)z0(t,e),t=t.sibling;else T0(t)}function z0(e,t){var n=e.alternate;if(n===null)or(e,!1);else switch(e.tag){case 3:if(pr=hn=!1,g0(),yl(t,e),!hn&&!Xi){if(e=fn,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];pm(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),pr=!0}fn=null;break;case 5:yl(t,e);break;case 4:a=hn,hn=!1,yl(t,e),hn&&(Xi=!0),hn=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?or(e,!1):yl(t,e));break;case 30:a=hn,l=g0(),hn=!1,yl(t,e),hn&&(e.flags|=4);var u=e.memoizedProps,s=e.stateNode;t=xn(u,s),s=xn(n.memoizedProps,s);var o=Nn(u.default,u.update);o==="none"?t=!1:(u=n.memoizedState,n.memoizedState=null,n=e.child,At=0,t=yr(e,n,t,s,o,u,!0),At!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Sl(e,e.memoizedProps.onUpdate),fn=l):l!==null&&(l.push.apply(l,fn),fn=l),hn=(e.flags&32)!==0?!0:a;break;default:yl(t,e)}}function vn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)S0(e,t.alternate,t),t=t.sibling}function ta(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:ea(4,n,n.return),ta(n,a);break;case 1:ct(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&o0(n,n.return,l),ta(n,a);break;case 27:(a&2)!==0&&Rm(n.stateNode,n.type,n.memoizedProps);case 5:ct(n,n.return),n.tag!==5&&n.tag!==27||Tu(n),ta(n,a);break;case 6:Tu(n);break;case 26:ct(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||xe||l.parentNode.removeChild(l),ta(n,a);break;case 22:n.memoizedState===null&&ta(n,a);break;case 30:ct(n,n.return),ta(n,a);break;case 7:ct(n,n.return);default:ta(n,a)}e=e.sibling}}function Pt(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,u=t,s=u.flags,o=(n&1)!==0;switch(u.tag){case 0:case 11:case 15:Pt(l,u,n),_u(4,u);break;case 1:if(Pt(l,u,n),a=u,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(N){Oe(a,a.return,N)}if(a=u,l=a.updateQueue,l!==null){var h=a.stateNode;try{var T=l.shared.hiddenCallbacks;if(T!==null)for(l.shared.hiddenCallbacks=null,l=0;l<T.length;l++)Wf(T[l],h)}catch(N){Oe(a,a.return,N)}}o&&s&64&&f0(u),dn(u,u.return);break;case 27:(n&2)!==0&&v0(u);case 5:u.tag!==5&&u.tag!==27||m0(u),Pt(l,u,n),o&&a===null&&s&4&&cr(u),dn(u,u.return);break;case 6:m0(u);break;case 26:h=u.stateNode,u.memoizedState!==null||h===null||et||ld(zu(h.ownerDocument),u.type,h),Pt(l,u,n),o&&a===null&&s&4&&cr(u),dn(u,u.return);break;case 12:Pt(l,u,n);break;case 31:Pt(l,u,n),o&&s&4&&O0(l,u);break;case 13:Pt(l,u,n),o&&s&4&&j0(l,u);break;case 22:u.memoizedState===null&&Pt(l,u,n),dn(u,u.return);break;case 30:Pt(l,u,n),dn(u,u.return);break;case 7:dn(u,u.return);default:Pt(l,u,n)}t=t.sibling}}function Tr(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&su(n))}function Ar(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&su(e))}function Qt(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)C0(e,t,n,a),t=t.sibling;else l&&_0(t)}function C0(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Qi(t);var u=t.flags;switch(t.tag){case 0:case 11:case 15:Qt(e,t,n,a),u&2048&&_u(9,t);break;case 1:Qt(e,t,n,a);break;case 3:Qt(e,t,n,a),l&&pr&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,t.alternate!==null&&(u=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==u&&(t.refCount++,u!=null&&su(u)));break;case 12:if(u&2048){Qt(e,t,n,a),u=t.stateNode;try{var s=t.memoizedProps,o=s.id,h=s.onPostCommit;typeof h=="function"&&h(o,t.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(T){Oe(t,t.return,T)}}else Qt(e,t,n,a);break;case 31:Qt(e,t,n,a);break;case 13:Qt(e,t,n,a);break;case 23:break;case 22:s=t.stateNode,o=t.alternate,t.memoizedState!==null?(l&&o!==null&&o.memoizedState===null&&Qi(o),s._visibility&2?Qt(e,t,n,a):Su(e,t)):(l&&o!==null&&o.memoizedState!==null&&Qi(t),s._visibility&2?Qt(e,t,n,a):(s._visibility|=2,gl(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),u&2048&&Tr(o,t);break;case 24:Qt(e,t,n,a),u&2048&&Ar(t.alternate,t);break;case 30:l&&(u=t.alternate,u!==null&&(on(u.child,!0),on(t.child,!0))),Qt(e,t,n,a);break;default:Qt(e,t,n,a)}}function gl(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=e,s=t,o=n,h=a,T=s.flags;switch(s.tag){case 0:case 11:case 15:gl(u,s,o,h,l),_u(8,s);break;case 23:break;case 22:var N=s.stateNode;s.memoizedState!==null?N._visibility&2?gl(u,s,o,h,l):Su(u,s):(N._visibility|=2,gl(u,s,o,h,l)),l&&T&2048&&Tr(s.alternate,s);break;case 24:gl(u,s,o,h,l),l&&T&2048&&Ar(s.alternate,s);break;default:gl(u,s,o,h,l)}t=t.sibling}}function Su(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:Su(n,a),l&2048&&Tr(a.alternate,a);break;case 24:Su(n,a),l&2048&&Ar(a.alternate,a);break;default:Su(n,a)}t=t.sibling}}var Ha=8192;function Ia(e,t,n){if(e.subtreeFlags&Ha)for(e=e.child;e!==null;)D0(e,t,n),e=e.sibling}function D0(e,t,n){switch(e.tag){case 26:Ia(e,t,n),e.flags&Ha&&(e.memoizedState!==null?S2(n,Wt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&wm(n,e)));break;case 5:Ia(e,t,n),e.flags&Ha&&(e=e.stateNode,(t&335544128)===t&&wm(n,e));break;case 3:case 4:var a=Wt;Wt=zu(e.stateNode.containerInfo),Ia(e,t,n),Wt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Ha,Ha=16777216,Ia(e,t,n),Ha=a):Ia(e,t,n));break;case 30:if((e.flags&Ha)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,Ct===null&&(Ct=new Map),Ct.set(a,l)}Ia(e,t,n);break;default:Ia(e,t,n)}}function q0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Eu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];tt=a,Y0(a,e)}q0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Z0(e),e=e.sibling}function Z0(e){switch(e.tag){case 0:case 11:case 15:Eu(e),e.flags&2048&&ea(9,e,e.return);break;case 3:Eu(e);break;case 12:Eu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ji(e)):Eu(e);break;default:Eu(e)}}function Ji(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];tt=a,Y0(a,e)}q0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ea(8,t,t.return),Ji(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ji(t));break;default:Ji(t)}e=e.sibling}}function Y0(e,t){for(;tt!==null;){var n=tt;switch(n.tag){case 0:case 11:case 15:ea(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:su(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,tt=a;else e:for(n=e;tt!==null;){a=tt;var l=a.sibling,u=a.return;if(x0(a),a===n){tt=null;break e}if(l!==null){l.return=u,tt=l;break e}tt=u}}}var p1={getCacheForType:function(e){var t=ut(Ge),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ut(Ge).controller.signal}},b1=typeof WeakMap=="function"?WeakMap:Map,Se=0,Ce=null,de=null,oe=0,Ne=0,Dt=null,na=!1,pl=!1,Sr=!1,Zn=0,Ve=0,aa=0,wa=0,$i=0,qt=0,bl=0,xu=null,Et=null,Er=!1,Fi=0,U0=0,Wi=1/0,Pi=null,la=null,Ie=0,en=null,Va=null,yn=0,xr=0,Nr=null,H0=null,_l=null,Tl=null,Al=null,Nu=0,es=null;function Zt(){return(Se&2)!==0&&oe!==0?oe&-oe:Q.T!==null?Yr():Id()}function I0(){if(qt===0)if((oe&536870912)===0||ce){var e=ku;ku<<=1,(ku&3932160)===0&&(ku=262144),qt=e}else qt=536870912;return e=it.current,e!==null&&(e.flags|=32),qt}function Sl(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=bm(xn(e.memoizedProps,n))),Tl===null&&(Tl=[]),Tl.push(t.bind(null,a))}}function xt(e,t,n){(e===Ce&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(El(e,0),ua(e,oe,qt,!1)),Kl(e,n),((Se&2)===0||e!==Ce)&&(e===Ce&&((Se&2)===0&&(wa|=n),Ve===4&&ua(e,oe,qt,!1)),gn(e))}function w0(e,t,n){if((Se&6)!==0)throw Error(c(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Xl(e,t),l=a?A1(e,t):jr(e,t,!0),u=a;do{if(l===0){pl&&!a&&ua(e,t,0,!1);break}else{if(n=e.current.alternate,u&&!_1(n)){l=jr(e,t,!1),u=!1;continue}if(l===2){if(u=t,e.errorRecoveryDisabledLanes&u)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var o=e;l=xu;var h=o.current.memoizedState.isDehydrated;if(h&&(El(o,s).flags|=256),s=jr(o,s,!1),s!==2&&s!==6){if(Sr&&!h){o.errorRecoveryDisabledLanes|=u,wa|=u,l=4;break e}u=Et,Et=l,u!==null&&(Et===null?Et=u:Et.push.apply(Et,u))}l=s}if(u=!1,l!==2)continue}}if(l===1){El(e,0),ua(e,t,0,!0);break}e:{switch(a=e,u=l,u){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ua(a,t,qt,!na);break e;case 2:Et=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(l=Fi+300-Nt(),10<l)){if(ua(a,t,qt,!na),$u(a,0,!0)!==0)break e;yn=t,a.timeoutHandle=Kr(V0.bind(null,a,n,Et,Pi,Er,t,qt,wa,bl,na,u,"Throttled",-0,0),l);break e}V0(a,n,Et,Pi,Er,t,qt,wa,bl,na,u,null,-0,0)}}break}while(!0);gn(e)}function V0(e,t,n,a,l,u,s,o,h,T,N,M,b,E){e.timeoutHandle=-1;var Y=t.subtreeFlags,B=(u&335544064)===u;if(M=null,(B||Y&8192||(Y&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:sn},Ct=null,D0(t,u,M),B&&(Y=M,B=e.containerInfo,B=(B.nodeType===9?B:B.ownerDocument).__reactViewTransition,B!=null&&(Y.count++,Y.waitingForViewTransition=!0,Y=qu.bind(Y),B.finished.then(Y,Y))),Y=(u&62914560)===u?Fi-Nt():(u&4194048)===u?U0-Nt():0,Y=E2(M,Y),Y!==null)){yn=u,e.cancelPendingCommit=Y(J0.bind(null,e,t,u,n,a,l,s,o,h,T,N,M,null,b,E)),ua(e,u,s,!T);return}J0(e,t,u,n,a,l,s,o,h,T,N,M)}function _1(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],u=l.getSnapshot;l=l.value;try{if(!Rt(u(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ua(e,t,n,a){t=qd(e,t),t&=~$i,t&=~wa,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var u=31-jt(l),s=1<<u;a[u]=-1,l&=~s}n!==0&&Yd(e,n,t)}function ts(){return(Se&6)===0?(Ou(0),!1):!0}function Or(){if(de!==null){if(Ne===0)var e=de.return;else e=de,Mn=ja=null,Zc(e),dl=null,du=0,e=de;for(;e!==null;)d0(e.alternate,e),e=e.return;de=null}}function El(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,G1(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),yn=0,Or(),Ce=e,de=n=On(e.current,null),oe=t,Ne=0,Dt=null,na=!1,pl=Xl(e,t),Sr=!1,bl=qt=$i=wa=aa=Ve=0,Et=xu=null,Er=!1,Zn=qd(e,t),ri(),n}function B0(e,t){ie=null,Q.H=qi,t===rl||t===_i?(t=kf(),Ne=3):t===Ac?(t=kf(),Ne=4):Ne=t===$c?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Dt=t,de===null&&(Ve=1,Zi(e,Vt(t,e.current)))}function L0(){var e=it.current;return e===null?!0:(oe&4194048)===oe?ht===null:(oe&62914560)===oe||(oe&536870912)!==0?e===ht:!1}function G0(){var e=Q.H;return Q.H=qi,e===null?qi:e}function Q0(){var e=Q.A;return Q.A=p1,e}function ns(){Ve=4,na||(oe&4194048)!==oe&&it.current!==null||(pl=!0),(aa&134217727)===0&&(wa&134217727)===0||Ce===null||ua(Ce,oe,qt,!1)}function jr(e,t,n){var a=Se;Se|=2;var l=G0(),u=Q0();(Ce!==e||oe!==t)&&(Pi=null,El(e,t)),t=!1;var s=Ve;e:do try{if(Ne!==0&&de!==null){var o=de,h=Dt;switch(Ne){case 8:Or(),s=6;break e;case 3:case 2:case 9:case 6:it.current===null&&(t=!0);var T=Ne;if(Ne=0,Dt=null,xl(e,o,h,T),n&&pl){s=0;break e}break;default:T=Ne,Ne=0,Dt=null,xl(e,o,h,T)}}T1(),s=Ve;break}catch(N){B0(e,N)}while(!0);return t&&e.shellSuspendCounter++,Mn=ja=null,Se=a,Q.H=l,Q.A=u,de===null&&(Ce=null,oe=0,ri()),s}function T1(){for(;de!==null;)X0(de)}function A1(e,t){var n=Se;Se|=2;var a=G0(),l=Q0();Ce!==e||oe!==t?(Pi=null,Wi=Nt()+500,El(e,t)):pl=Xl(e,t);e:do try{if(Ne!==0&&de!==null){t=de;var u=Dt;t:switch(Ne){case 1:Ne=0,Dt=null,xl(e,t,u,1);break;case 2:case 9:if(Xf(u)){Ne=0,Dt=null,K0(t);break}t=function(){Ne!==2&&Ne!==9||Ce!==e||(Ne=7),gn(e)},u.then(t,t);break e;case 3:Ne=7;break e;case 4:Ne=5;break e;case 7:Xf(u)?(Ne=0,Dt=null,K0(t)):(Ne=0,Dt=null,xl(e,t,u,7));break;case 5:var s=null;switch(de.tag){case 26:s=de.memoizedState;case 5:case 27:var o=de;if(s?Hm(s):o.stateNode.complete){Ne=0,Dt=null;var h=o.sibling;if(h!==null)de=h;else{var T=o.return;T!==null?(de=T,as(T)):de=null}break t}}Ne=0,Dt=null,xl(e,t,u,5);break;case 6:Ne=0,Dt=null,xl(e,t,u,6);break;case 8:Or(),Ve=6;break e;default:throw Error(c(462))}}S1();break}catch(N){B0(e,N)}while(!0);return Mn=ja=null,Q.H=a,Q.A=l,Se=n,de!==null?0:(Ce=null,oe=0,ri(),Ve)}function S1(){for(;de!==null&&!wh();)X0(de)}function X0(e){var t=c0(e.alternate,e,Zn);e.memoizedProps=e.pendingProps,t===null?as(e):de=t}function K0(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=t0(n,t,t.pendingProps,t.type,void 0,oe);break;case 11:t=t0(n,t,t.pendingProps,t.type.render,t.ref,oe);break;case 5:Zc(t);var a=t;a===Pe&&(ce?(vi(a),a.tag===5&&a.stateNode!=null&&(qe=a.stateNode)):(vi(a),ce=!0));default:d0(n,t),t=de=Zf(t,Zn),t=c0(n,t,Zn)}e.memoizedProps=e.pendingProps,t===null?as(e):de=t}function xl(e,t,n,a){Mn=ja=null,Zc(t),dl=null,du=0;var l=t.return;try{if(d1(e,l,t,n,oe)){Ve=1,Zi(e,Vt(n,e.current)),de=null;return}}catch(u){if(l!==null)throw de=l,u;Ve=1,Zi(e,Vt(n,e.current)),de=null;return}t.flags&32768?(ce||a===1?e=!0:pl||(oe&536870912)!==0?e=!1:(na=e=!0,(a===2||a===9||a===3||a===6)&&(a=it.current,a!==null&&a.tag===13&&(a.flags|=16384))),k0(t,e)):as(t)}function as(e){var t=e;do{if((t.flags&32768)!==0){k0(t,na);return}e=t.return;var n=h1(t.alternate,t,Zn);if(n!==null){de=n;return}if(t=t.sibling,t!==null){de=t;return}de=t=e}while(t!==null);Ve===0&&(Ve=5)}function k0(e,t){do{var n=v1(e.alternate,e);if(n!==null){n.flags&=32767,de=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){de=e;return}de=e=n}while(e!==null);Ve=6,de=null}function J0(e,t,n,a,l,u,s,o,h,T,N,M){e.cancelPendingCommit=null;do ls();while(Ie!==0);if((Se&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));e===Ce&&(de=Ce=null,oe=0),Va=t,en=e,yn=n,Nr=l,H0=a,E1(e,t,n,s,o,h,M)}}function E1(e,t,n,a,l,u,s){var o=t.lanes|t.childLanes;if(xr=o,o|=rc,$h(e,n,o,a,l,u),Tl=null,(n&335544064)===n?(Al=Wv(e),a=10262):(Al=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,R1(Xu,function(){return Cr(),null})):(e.callbackNode=null,e.callbackPriority=0),Li=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=Q.T,Q.T=null,l=te.p,te.p=2,u=Se,Se|=4;try{y1(e,t,n)}finally{Se=u,te.p=l,Q.T=a}}Ie=1,Li?_l=$1(s,e.containerInfo,Al,Mr,Rr,N1,zr,Cr,x1):(Mr(),Rr(),zr())}function x1(e){if(Ie!==0){var t=en.onRecoverableError;t(e,{componentStack:null})}}function N1(){Ie===3&&(Ie=0,z0(Va,en),Ie=4)}function Mr(){if(Ie===1){Ie=0;var e=en,t=Va,n=yn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=Q.T,Q.T=null;var l=te.p;te.p=2;var u=Se;Se|=4;try{Au=Xi=!1,M0(t,e,n),n=Gr;var s=xf(e.containerInfo),o=n.focusedElem,h=n.selectionRange;if(s!==o&&o&&o.ownerDocument&&Ef(o.ownerDocument.documentElement,o)){if(h!==null&&lc(o)){var T=h.start,N=h.end;if(N===void 0&&(N=T),"selectionStart"in o)o.selectionStart=T,o.selectionEnd=Math.min(N,o.value.length);else{var M=o.ownerDocument||document,b=M&&M.defaultView||window;if(b.getSelection){var E=b.getSelection(),Y=o.textContent.length,B=Math.min(h.start,Y),se=h.end===void 0?B:Math.min(h.end,Y);!E.extend&&B>se&&(s=se,se=B,B=s);var _=Sf(o,B),v=Sf(o,se);if(_&&v&&(E.rangeCount!==1||E.anchorNode!==_.node||E.anchorOffset!==_.offset||E.focusNode!==v.node||E.focusOffset!==v.offset)){var S=M.createRange();S.setStart(_.node,_.offset),E.removeAllRanges(),B>se?(E.addRange(S),E.extend(v.node,v.offset)):(S.setEnd(v.node,v.offset),E.addRange(S))}}}}for(M=[],E=o;E=E.parentNode;)E.nodeType===1&&M.push({element:E,left:E.scrollLeft,top:E.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<M.length;o++){var j=M[o];j.element.scrollLeft=j.left,j.element.scrollTop=j.top}}Dl=!!Lr,Gr=Lr=null}finally{Se=u,te.p=l,Q.T=a}}e.current=t,Ie=2}}function Rr(){if(Ie===2){Ie=0;var e=en,t=Va,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Q.T,Q.T=null;var a=te.p;te.p=2;var l=Se;Se|=4;try{S0(e,t.alternate,t)}finally{Se=l,te.p=a,Q.T=n}}Ie=3}}function zr(){if(Ie===4||Ie===3){Ie=0;var e=_l;_l=null,Vh();var t=en,n=Va,a=yn,l=H0,u=(a&335544064)===a?10262:10256;if((n.subtreeFlags&u)!==0||(n.flags&u)!==0?Ie=5:(Ie=0,Va=en=null,$0(t,t.pendingLanes)),u=t.pendingLanes,u===0&&(la=null),ws(a),n=n.stateNode,Ot&&typeof Ot.onCommitFiberRoot=="function")try{Ot.onCommitFiberRoot(Ql,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=Q.T,u=te.p,te.p=2,Q.T=null;try{for(var s=t.onRecoverableError,o=0;o<l.length;o++){var h=l[o];s(h.value,{componentStack:h.stack})}}finally{Q.T=n,te.p=u}}if(l=Tl,s=Al,Al=null,l!==null&&(Tl=null,s===null&&(s=[]),e!==null))for(h=0;h<l.length;h++)n=(0,l[h])(s),n!==void 0&&e.finished.finally(n);(yn&3)!==0&&ls(),gn(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===es?Nu++:(Nu=0,es=t):(Nu=0,es=null),Ou(0)}}function $0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,su(t)))}function ls(){return _l!==null&&(_l.skipTransition(),_l=null),Mr(),Rr(),zr(),Cr()}function Cr(){if(Ie!==5)return!1;var e=en,t=xr;xr=0;var n=ws(yn),a=Q.T,l=te.p;try{te.p=32>n?32:n,Q.T=null,n=Nr,Nr=null;var u=en,s=yn;if(Ie=0,Va=en=null,yn=0,(Se&6)!==0)throw Error(c(331));var o=Se;if(Se|=4,Z0(u.current),C0(u,u.current,s,n),Se=o,Ou(0,!1),Ot&&typeof Ot.onPostCommitFiberRoot=="function")try{Ot.onPostCommitFiberRoot(Ql,u)}catch{}return!0}finally{te.p=l,Q.T=a,$0(e,t)}}function F0(e,t,n){t=Vt(n,t),t=Jc(e.stateNode,t,2),e=$n(e,t,2),e!==null&&(Kl(e,2),gn(e))}function Oe(e,t,n){if(e.tag===3)F0(e,e,n);else for(;t!==null;){if(t.tag===3){F0(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(la===null||!la.has(a))){e=Vt(n,e),n=Ko(2),a=$n(t,n,2),a!==null&&(ko(n,a,t,e),Kl(a,2),gn(a));break}}t=t.return}}function Dr(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new b1;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Sr=!0,l.add(n),e=O1.bind(null,e,t,n),t.then(e,e))}function O1(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ce===e&&(oe&n)===n&&((Ve===4||Ve===3&&(oe&62914560)===oe&&300>Nt()-Fi)&&(Se&2)===0?El(e,0):$i|=n,bl===oe&&(bl=0)),gn(e)}function W0(e,t){t===0&&(t=Zd()),e=xa(e,t),e!==null&&(Kl(e,t),gn(e))}function j1(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),W0(e,n)}function M1(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(c(314))}a!==null&&a.delete(t),W0(e,n)}function R1(e,t){return Ys(e,t)}var Nl=null,Ol=null,qr=!1,us=!1,Zr=!1,ia=0;function gn(e){e!==Ol&&e.next===null&&(Ol===null?Nl=Ol=e:Ol=Ol.next=e),us=!0,qr||(qr=!0,C1())}function Ou(e,t){if(!Zr&&us){Zr=!0;do for(var n=!1,a=Nl;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var u=0;else{var s=a.suspendedLanes,o=a.pingedLanes;u=(1<<31-jt(42|e)+1)-1,u&=l&~(s&~o),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,nm(a,u))}else u=oe,u=$u(a,a===Ce?u:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(u&3)===0||Xl(a,u)||(n=!0,nm(a,u));a=a.next}while(n);Zr=!1}}function z1(){P0()}function P0(){us=qr=!1;var e=0;ia!==0&&L1()&&(e=ia);for(var t=Nt(),n=null,a=Nl;a!==null;){var l=a.next,u=em(a,t);u===0?(a.next=null,n===null?Nl=l:n.next=l,l===null&&(Ol=n)):(n=a,(e!==0||(u&3)!==0)&&(us=!0)),a=l}Ie!==0&&Ie!==5||Ou(e),ia!==0&&(ia=0)}function em(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var s=31-jt(u),o=1<<s,h=l[s];h===-1?((o&n)===0||(o&a)!==0)&&(l[s]=Jh(o,t)):h<=t&&(e.expiredLanes|=o),u&=~o}if(t=Ce,n=oe,n=$u(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Us(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Xl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&Us(a),ws(n)){case 2:case 8:n=Cd;break;case 32:n=Xu;break;case 268435456:n=Dd;break;default:n=Xu}return a=tm.bind(null,e),n=Ys(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&Us(a),e.callbackPriority=2,e.callbackNode=null,2}function tm(e,t){if(Ie!==0&&Ie!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ls()&&e.callbackNode!==n)return null;var a=oe;return a=$u(e,e===Ce?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(w0(e,a,t),em(e,Nt()),e.callbackNode!=null&&e.callbackNode===n?tm.bind(null,e):null)}function nm(e,t){if(ls())return null;w0(e,t,!0)}function C1(){Q1(function(){(Se&6)!==0?Ys(zd,z1):P0()})}function Yr(){if(ia===0){var e=za;e===0&&(e=Ku,Ku<<=1,(Ku&261888)===0&&(Ku=256)),ia=e}return ia}function am(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ti(e)}function D1(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var u=am((l[_t]||null).action),s=a.submitter;s&&(t=(t=s[_t]||null)?am(t.formAction):s.getAttribute("formAction"),t!==null&&(u=t,s=null));var o=new ui("action","action",null,a,l);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ia!==0){var h=new FormData(l,s);Gc(n,{pending:!0,data:h,method:l.method,action:u},null,h)}}else typeof u=="function"&&(o.preventDefault(),h=new FormData(l,s),Gc(n,{pending:!0,data:h,method:l.method,action:u},u,h))},currentTarget:l}]})}}for(var Ur=0;Ur<cc.length;Ur++){var Hr=cc[Ur],q1=Hr.toLowerCase(),Z1=Hr[0].toUpperCase()+Hr.slice(1);$t(q1,"on"+Z1)}$t(jf,"onAnimationEnd"),$t(Mf,"onAnimationIteration"),$t(Rf,"onAnimationStart"),$t("dblclick","onDoubleClick"),$t("focusin","onFocus"),$t("focusout","onBlur"),$t(Gv,"onTransitionRun"),$t(Qv,"onTransitionStart"),$t(Xv,"onTransitionCancel"),$t(zf,"onTransitionEnd"),Ja("onMouseEnter",["mouseout","mouseover"]),Ja("onMouseLeave",["mouseout","mouseover"]),Ja("onPointerEnter",["pointerout","pointerover"]),Ja("onPointerLeave",["pointerout","pointerover"]),Aa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Aa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Aa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Aa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ju="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Y1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ju));function lm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var u=void 0;if(t)for(var s=a.length-1;0<=s;s--){var o=a[s],h=o.instance,T=o.currentTarget;if(o=o.listener,h!==u&&l.isPropagationStopped())break e;u=o,l.currentTarget=T;try{u(l)}catch(N){ci(N)}l.currentTarget=null,u=h}else for(s=0;s<a.length;s++){if(o=a[s],h=o.instance,T=o.currentTarget,o=o.listener,h!==u&&l.isPropagationStopped())break e;u=o,l.currentTarget=T;try{u(l)}catch(N){ci(N)}l.currentTarget=null,u=h}}}}function fe(e,t){var n=t[Vd];n===void 0&&(n=t[Vd]=new Set);var a=e+"__bubble";n.has(a)||(um(t,e,2,!1),n.add(a))}function Ir(e,t,n){var a=0;t&&(a|=4),um(n,e,a,t)}var is="_reactListening"+Math.random().toString(36).slice(2);function wr(e){if(!e[is]){e[is]=!0,Gd.forEach(function(n){n!=="selectionchange"&&(Y1.has(n)||Ir(n,!1,e),Ir(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[is]||(t[is]=!0,Ir("selectionchange",!1,t))}}function um(e,t,n,a){switch(km(t)){case 2:var l=j2;break;case 8:l=M2;break;default:l=id}n=l.bind(null,t,n,e),l=void 0,!ks||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Vr(e,t,n,a,l){var u=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var o=a.stateNode.containerInfo;if(o===l)break;if(s===4)for(s=a.return;s!==null;){var h=s.tag;if((h===3||h===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;o!==null;){if(s=Ta(o),s===null)return;if(h=s.tag,h===5||h===6||h===26||h===27){a=u=s;continue e}o=o.parentNode}}a=a.return}af(function(){var T=u,N=Xs(n),M=[];e:{var b=Cf.get(e);if(b!==void 0){var E=ui,Y=e;switch(e){case"keypress":if(ai(n)===0)break e;case"keydown":case"keyup":E=_v;break;case"focusin":Y="focus",E=Ws;break;case"focusout":Y="blur",E=Ws;break;case"beforeblur":case"afterblur":E=Ws;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=sf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=cv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=xv;break;case jf:case Mf:case Rf:E=fv;break;case zf:E=Ov;break;case"scroll":case"scrollend":E=iv;break;case"wheel":E=Mv;break;case"copy":case"cut":case"paste":E=mv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=rf;break;case"submit":E=Sv;break;case"toggle":case"beforetoggle":E=zv}var B=(t&4)!==0,se=!B&&(e==="scroll"||e==="scrollend"),_=B?b!==null?b+"Capture":null:b;B=[];for(var v=T,S;v!==null;){var j=v;if(S=j.stateNode,j=j.tag,j!==5&&j!==26&&j!==27||S===null||_===null||(j=$l(v,_),j!=null&&B.push(Mu(v,j,S))),se)break;v=v.return}0<B.length&&(b=new E(b,Y,null,n,N),M.push({event:b,listeners:B}))}}if((t&7)===0){e:{if(E=e==="mouseover"||e==="pointerover",b=e==="mouseout"||e==="pointerout",E&&n!==Qs&&(Y=n.relatedTarget||n.fromElement)&&(Ta(Y)||Y[Xa]))break e;(b||E)&&(Y=N.window===N?N:(E=N.ownerDocument)?E.defaultView||E.parentWindow:window,b?(E=n.relatedTarget||n.toElement,b=T,E=E?Ta(E):null,E!==null&&(se=m(E),B=E.tag,E!==se||B!==5&&B!==27&&B!==6)&&(E=null)):(b=null,E=T),b!==E&&(B=sf,j="onMouseLeave",_="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(B=rf,j="onPointerLeave",_="onPointerEnter",v="pointer"),se=b==null?Y:Jl(b),S=E==null?Y:Jl(E),Y=new B(j,v+"leave",b,n,N),Y.target=se,Y.relatedTarget=S,j=null,Ta(N)===T&&(B=new B(_,v+"enter",E,n,N),B.target=S,B.relatedTarget=se,j=B),se=j,B=b&&E?ae(b,E,U1):null,b!==null&&im(M,Y,b,B,!1),E!==null&&se!==null&&im(M,se,E,B,!0)))}e:{if(b=T?Jl(T):window,E=b.nodeName&&b.nodeName.toLowerCase(),E==="select"||E==="input"&&b.type==="file")var w=gf;else if(vf(b))if(pf)w=Vv;else{w=Iv;var me=Hv}else E=b.nodeName,!E||E.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?T&&Gs(T.elementType)&&(w=gf):w=wv;if(w&&(w=w(e,T))){yf(M,w,n,N);break e}me&&me(e,b,T)}switch(me=T?Jl(T):window,e){case"focusin":(vf(me)||me.contentEditable==="true")&&(tl=me,uc=T,lu=null);break;case"focusout":lu=uc=tl=null;break;case"mousedown":ic=!0;break;case"contextmenu":case"mouseup":case"dragend":ic=!1,Nf(M,n,N);break;case"selectionchange":if(Lv)break;case"keydown":case"keyup":Nf(M,n,N)}var K;if(ec)e:{switch(e){case"compositionstart":var W="onCompositionStart";break e;case"compositionend":W="onCompositionEnd";break e;case"compositionupdate":W="onCompositionUpdate";break e}W=void 0}else el?mf(e,n)&&(W="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(W="onCompositionStart");W&&(df&&n.locale!=="ko"&&(el||W!=="onCompositionStart"?W==="onCompositionEnd"&&el&&(K=lf()):(Vn=N,Js="value"in Vn?Vn.value:Vn.textContent,el=!0)),me=ss(T,W),0<me.length&&(W=new cf(W,e,null,n,N),M.push({event:W,listeners:me}),K?W.data=K:(K=hf(n),K!==null&&(W.data=K)))),(K=Dv?qv(e,n):Zv(e,n))&&(W=ss(T,"onBeforeInput"),0<W.length&&(me=new cf("onBeforeInput","beforeinput",null,n,N),M.push({event:me,listeners:W}),me.data=K)),D1(M,e,T,n,N)}lm(M,t)})}function Mu(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ss(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=$l(e,n),l!=null&&a.unshift(Mu(e,l,u)),l=$l(e,t),l!=null&&a.push(Mu(e,l,u))),e.tag===3)return a;e=e.return}return[]}function U1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function im(e,t,n,a,l){for(var u=t._reactName,s=[];n!==null&&n!==a;){var o=n,h=o.alternate,T=o.stateNode;if(o=o.tag,h!==null&&h===a)break;o!==5&&o!==26&&o!==27||T===null||(h=T,l?(T=$l(n,u),T!=null&&s.unshift(Mu(n,T,h))):l||(T=$l(n,u),T!=null&&s.push(Mu(n,T,h)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var H1=/\r\n?/g,I1=/\u0000|\uFFFD/g;function sm(e){return(typeof e=="string"?e:""+e).replace(H1,`
`).replace(I1,"")}function cm(e,t){return t=sm(t),sm(e)===t}function je(e,t,n,a,l,u){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Fa(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Fa(e,""+a);else return;break;case"className":ei(e,"class",a);break;case"tabIndex":ei(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ei(e,n,a);break;case"style":tf(e,a,u);return;case"data":if(t!=="object"){ei(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ti(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(t!=="input"&&je(e,t,"name",l.name,l,null),je(e,t,"formEncType",l.formEncType,l,null),je(e,t,"formMethod",l.formMethod,l,null),je(e,t,"formTarget",l.formTarget,l,null)):(je(e,t,"encType",l.encType,l,null),je(e,t,"method",l.method,l,null),je(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ti(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=sn);return;case"onScroll":a!=null&&fe("scroll",e);return;case"onScrollEnd":a!=null&&fe("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(c(60));u?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=ti(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":fe("beforetoggle",e),fe("toggle",e),Pu(e,"popover",a);break;case"xlinkActuate":Sn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Sn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Sn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Sn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Sn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Sn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Sn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Sn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Sn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Pu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=lv.get(n)||n,Pu(e,n,a);else return}_e=!0}function Br(e,t,n,a,l,u){switch(n){case"style":tf(e,a,u);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(c(60));u?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Fa(e,a);else if(typeof a=="number"||typeof a=="bigint")Fa(e,""+a);else return;break;case"onScroll":a!=null&&fe("scroll",e);return;case"onScrollEnd":a!=null&&fe("scrollend",e);return;case"onClick":a!=null&&(e.onclick=sn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Qd.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),u=n.slice(2,l?n.length-7:void 0),t=e[_t]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(u,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(u,a,l);break e}_e=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Pu(e,n,a)}return}_e=!0}function rt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":fe("error",e),fe("load",e);var a=!1,l=!1,u;for(u in n)if(n.hasOwnProperty(u)){var s=n[u];if(s!=null)switch(u){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:je(e,t,u,s,n,null)}}l&&je(e,t,"srcSet",n.srcSet,n,null),a&&je(e,t,"src",n.src,n,null);return;case"input":fe("invalid",e);var o=u=s=l=null,h=null,T=null;for(a in n)if(n.hasOwnProperty(a)){var N=n[a];if(N!=null)switch(a){case"name":l=N;break;case"type":s=N;break;case"checked":h=N;break;case"defaultChecked":T=N;break;case"value":u=N;break;case"defaultValue":o=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(c(137,t));break;default:je(e,t,a,N,n,null)}}Fd(e,u,o,h,T,s,l,!1);return;case"select":fe("invalid",e),a=s=u=null;for(l in n)if(n.hasOwnProperty(l)&&(o=n[l],o!=null))switch(l){case"value":u=o;break;case"defaultValue":s=o;break;case"multiple":a=o;default:je(e,t,l,o,n,null)}t=u,n=s,e.multiple=!!a,t!=null?$a(e,!!a,t,!1):n!=null&&$a(e,!!a,n,!0);return;case"textarea":fe("invalid",e),u=l=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":l=o;break;case"children":u=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(c(91));break;default:je(e,t,s,o,n,null)}Pd(e,a,l,u);return;case"option":for(h in n)n.hasOwnProperty(h)&&(a=n[h],a!=null)&&(h==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":je(e,t,h,a,n,null));return;case"dialog":fe("beforetoggle",e),fe("toggle",e),fe("cancel",e),fe("close",e);break;case"iframe":case"object":fe("load",e);break;case"video":case"audio":for(a=0;a<ju.length;a++)fe(ju[a],e);break;case"image":fe("error",e),fe("load",e);break;case"details":fe("toggle",e);break;case"embed":case"source":case"link":fe("error",e),fe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(T in n)if(n.hasOwnProperty(T)&&(a=n[T],a!=null))switch(T){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:je(e,t,T,a,n,null)}return;default:if(Gs(t)){for(N in n)n.hasOwnProperty(N)&&(a=n[N],a!==void 0&&Br(e,t,N,a,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(a=n[o],a!=null&&je(e,t,o,a,n,null))}var w1={};function V1(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,s=null,o=null,h=null,T=null,N=null;for(E in n){var M=n[E];if(n.hasOwnProperty(E)&&M!=null)switch(E){case"checked":break;case"value":break;case"defaultValue":h=M;default:a.hasOwnProperty(E)||je(e,t,E,null,a,M)}}for(var b in a){var E=a[b];if(M=n[b],a.hasOwnProperty(b)&&(E!=null||M!=null))switch(b){case"type":E!==M&&(_e=!0),u=E;break;case"name":E!==M&&(_e=!0),l=E;break;case"checked":E!==M&&(_e=!0),T=E;break;case"defaultChecked":E!==M&&(_e=!0),N=E;break;case"value":E!==M&&(_e=!0),s=E;break;case"defaultValue":E!==M&&(_e=!0),o=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(c(137,t));break;default:E!==M&&je(e,t,b,E,a,M)}}Bs(e,s,o,h,T,N,u,l);return;case"select":E=s=o=b=null;for(u in n)if(h=n[u],n.hasOwnProperty(u)&&h!=null)switch(u){case"value":break;case"multiple":E=h;default:a.hasOwnProperty(u)||je(e,t,u,null,a,h)}for(l in a)if(u=a[l],h=n[l],a.hasOwnProperty(l)&&(u!=null||h!=null))switch(l){case"value":u!==h&&(_e=!0),b=u;break;case"defaultValue":u!==h&&(_e=!0),o=u;break;case"multiple":u!==h&&(_e=!0),s=u;default:u!==h&&je(e,t,l,u,a,h)}t=o,n=s,a=E,b!=null?$a(e,!!n,b,!1):!!a!=!!n&&(t!=null?$a(e,!!n,t,!0):$a(e,!!n,n?[]:"",!1));return;case"textarea":E=b=null;for(o in n)if(l=n[o],n.hasOwnProperty(o)&&l!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:je(e,t,o,null,a,l)}for(s in a)if(l=a[s],u=n[s],a.hasOwnProperty(s)&&(l!=null||u!=null))switch(s){case"value":l!==u&&(_e=!0),b=l;break;case"defaultValue":l!==u&&(_e=!0),E=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(c(91));break;default:l!==u&&je(e,t,s,l,a,u)}Wd(e,b,E);return;case"option":for(var Y in n)b=n[Y],n.hasOwnProperty(Y)&&b!=null&&!a.hasOwnProperty(Y)&&(Y==="selected"?e.selected=!1:je(e,t,Y,null,a,b));for(h in a)b=a[h],E=n[h],a.hasOwnProperty(h)&&b!==E&&(b!=null||E!=null)&&(h==="selected"?(b!==E&&(_e=!0),e.selected=b&&typeof b!="function"&&typeof b!="symbol"):je(e,t,h,b,a,E));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var B in n)b=n[B],n.hasOwnProperty(B)&&b!=null&&!a.hasOwnProperty(B)&&je(e,t,B,null,a,b);for(T in a)if(b=a[T],E=n[T],a.hasOwnProperty(T)&&b!==E&&(b!=null||E!=null))switch(T){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(c(137,t));break;default:je(e,t,T,b,a,E)}return;default:if(Gs(t)){for(var se in n)b=n[se],n.hasOwnProperty(se)&&b!==void 0&&!a.hasOwnProperty(se)&&Br(e,t,se,void 0,a,b);for(N in a)b=a[N],E=n[N],!a.hasOwnProperty(N)||b===E||b===void 0&&E===void 0||Br(e,t,N,b,a,E);return}}for(var _ in n)b=n[_],n.hasOwnProperty(_)&&b!=null&&!a.hasOwnProperty(_)&&je(e,t,_,null,a,b);for(M in a)b=a[M],E=n[M],!a.hasOwnProperty(M)||b===E||b==null&&E==null||je(e,t,M,b,a,E)}function rm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function B1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],u=l.transferSize,s=l.initiatorType,o=l.duration;if(u&&o&&rm(s)){for(s=0,o=l.responseEnd,a+=1;a<n.length;a++){var h=n[a],T=h.startTime;if(T>o)break;var N=h.transferSize,M=h.initiatorType;N&&rm(M)&&(h=h.responseEnd,s+=N*(h<o?1:(o-T)/(h-T)))}if(--a,t+=8*(u+s)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Lr=null,Gr=null;function Ru(e){return e.nodeType===9?e:e.ownerDocument}function dm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function fm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function om(e,t,n,a){return n=Ru(n).createElement(e),n[lt]=a,n[_t]=t,rt(n,e,t),We(n),n}function Qr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Xr=null;function L1(){var e=window.event;return e&&e.type==="popstate"?e===Xr?!1:(Xr=e,!0):(Xr=null,!1)}var Kr=typeof setTimeout=="function"?setTimeout:void 0,G1=typeof clearTimeout=="function"?clearTimeout:void 0,mm=typeof Promise=="function"?Promise:void 0,hm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kr,Q1=typeof queueMicrotask=="function"?queueMicrotask:typeof mm<"u"?function(e){return mm.resolve(null).then(e).catch(X1)}:Kr;function X1(e){setTimeout(function(){throw e})}function sa(e){return e==="head"}function vm(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),ql(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")td(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,td(n);for(var u=n.firstChild;u;){var s=u.nextSibling,o=u.nodeName;u[kl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=s}}else n==="body"&&td(e.ownerDocument.body);n=l}while(n);ql(t)}function ym(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function gm(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var u=t[l];0<u.width&&0<u.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function pm(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function K1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function kr(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return K1(t,n,e)}function k1(e){return e.documentElement.clientHeight}function J1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function $1(e,t,n,a,l,u,s,o,h){var T=t.nodeType===9?t:t.ownerDocument;try{var N=T.startViewTransition({update:function(){var b=T.defaultView,E=b.navigation&&b.navigation.transition,Y=T.fonts.status;a();var B=[];if(Y==="loaded"&&(k1(T),T.fonts.status==="loading"&&B.push(T.fonts.ready)),Y=B.length,e!==null)for(var se=e.suspenseyImages,_=0,v=0;v<se.length;v++){var S=se[v];if(!S.complete){var j=S.getBoundingClientRect();if(0<j.bottom&&0<j.right&&j.top<b.innerHeight&&j.left<b.innerWidth){if(_+=Im(S),_>ds){B.length=Y;break}S=new Promise(J1.bind(S)),B.push(S)}}}if(0<B.length)return b=Promise.race([Promise.all(B),new Promise(function(w){return setTimeout(w,500)})]).then(l,l),(E?Promise.allSettled([E.finished,b]):b).then(u,u);if(l(),E)return E.finished.then(u,u);u()},types:n});T.__reactViewTransition=N;var M=[];return N.ready.then(function(){for(var b=T.documentElement.getAnimations({subtree:!0}),E=0;E<b.length;E++){var Y=b[E],B=Y.effect,se=B.pseudoElement;if(se!=null&&se.startsWith("::view-transition")){M.push(Y),Y=B.getKeyframes();for(var _=se=void 0,v=!0,S=0;S<Y.length;S++){var j=Y[S],w=j.width;if(se===void 0)se=w;else if(se!==w){v=!1;break}if(w=j.height,_===void 0)_=w;else if(_!==w){v=!1;break}delete j.width,delete j.height,j.transform==="none"&&delete j.transform}v&&se!==void 0&&_!==void 0&&(B.setKeyframes(Y),v=getComputedStyle(B.target,B.pseudoElement),v.width!==se||v.height!==_)&&(v=Y[0],v.width=se,v.height=_,v=Y[Y.length-1],v.width=se,v.height=_,B.setKeyframes(Y))}}s()},function(b){T.__reactViewTransition===N&&(T.__reactViewTransition=null);try{typeof b=="object"&&b!==null&&b.name==="InvalidStateError"&&(b.message==="View transition was skipped because document visibility state is hidden."||b.message==="Skipping view transition because document visibility state has become hidden."||b.message==="Skipping view transition because viewport size changed."||b.message==="Transition was aborted because of invalid state")&&(b=null),b!==null&&h(b)}finally{a(),l(),s()}}),N.finished.finally(function(){for(var b=0;b<M.length;b++)M[b].cancel();T.__reactViewTransition===N&&(T.__reactViewTransition=null),o()}),N}catch{return a(),l(),s(),null}}function Ba(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ba.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:V({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Ba.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var u=n[l].effect;u!==null&&u.target===e&&u.pseudoElement===t&&a.push(n[l])}return a},Ba.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function bm(e){return{name:e,group:new Ba("group",e),imagePair:new Ba("image-pair",e),old:new Ba("old",e),new:new Ba("new",e)}}function Yt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Yt.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Tm(u,e,t,n)===-1){var s=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(h){s.removeEventListener(e,t,n),typeof t=="function"?t.call(this,h):t.handleEvent(h)}),a!==null&&(l=s.removeEventListener.bind(s,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=jl(n),u.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:l}),p(this._fragmentFiber.child,!1,F1,e,o,a)}this._eventListeners=u}};function F1(e,t,n,a){return k(e).addEventListener(t,n,a),!1}Yt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=Tm(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var u=l.cleanup;l=jl(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,W1,e,n,l),a.splice(t,1),u!==null&&u()}};function W1(e,t,n,a){return k(e).removeEventListener(t,n,a),!1}function jl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function _m(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Tm(e,t,n,a){if(e.length===0)return-1;a=_m(a);for(var l=0;l<e.length;l++){var u=e[l];if(u.type===t&&u.listener===n&&_m(u.optionsOrUseCapture)===a)return l}return-1}Yt.prototype.dispatchEvent=function(e){var t=z(this._fragmentFiber);if(t===null)return!0;t=k(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var u=n[l];a.addEventListener(u.type,u.attachedListener,jl(u.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)u=n[l],a.removeEventListener(u.type,u.attachedListener,jl(u.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)},Yt.prototype.focus=function(e){p(this._fragmentFiber.child,!0,Am,e,void 0,void 0)};function Am(e,t){return e.tag===6?!1:(e=k(e),d2(e,t))}Yt.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,Jr,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Am(t[n],e);n--);};function Jr(e,t){return t.push(e),!1}Yt.prototype.blur=function(){var e=z(this._fragmentFiber);e!==null&&(e=k(e),e=Ru(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,P1,e,void 0,void 0))};function P1(e,t){return e.tag===6?!1:(e=k(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Yt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,e2,e,void 0,void 0)};function e2(e,t){return e.tag===6||(e=k(e),t.observe(e)),!1}Yt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,t2,e,void 0,void 0);for(var n=t=0;n<tn.length;n++){var a=tn[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):tn[t++]=a}tn.length=t}};function t2(e,t){return e.tag===6||(e=k(e),t.unobserve(e)),!1}var tn=[],$r=!1;function n2(e,t,n){tn.push({fragmentInstance:e,observer:t,instance:n}),$r||($r=!0,f2(function(){$r=!1;var a=tn;tn=[];for(var l=0;l<a.length;l++){var u=a[l];u.observer.unobserve(u.instance)}}))}Yt.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,a2,e,void 0,void 0),e};function a2(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=k(e),t.push.apply(t,e.getClientRects());return!1}Yt.prototype.getRootNode=function(e){var t=z(this._fragmentFiber);return t===null?this:k(t).getRootNode(e)},Yt.prototype.compareDocumentPosition=function(e){var t=z(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,Jr,n,void 0,void 0);var a=k(t);if(n.length===0){if(n=a,X(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=J(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=k(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=k(n[0]),l=k(n[n.length-1]);var u=X(this._fragmentFiber)?t.parentElement:a;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=u.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),o=l.compareDocumentPosition(e),h=s&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&u&&s&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||u&&l===e||h||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!u&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||l2(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function l2(e,t,n,a,l){var u=Ta(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===t||u.alternate===t)){n=!0;break e}u=u.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;e:{for(u=t,t=z(t);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==t&&u.alternate!==t)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!u)&&!(t=u===n)&&(t=ae(n,u,D),t===null?t=!1:(p(t,!0,an,u,n),u=Ye,Ye=null,t=u!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!u)&&!(t=u===a)&&(t=ae(a,u,D),t===null?t=!1:(p(t,!0,Ht,u,a),u=Ye,he=Ye=null,t=u!==null)),t):!1}function Sm(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Yt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var t=[];p(this._fragmentFiber.child,!1,Jr,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=J(this._fragmentFiber);if(a=n?a[1]||a[0]||z(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=k(a),Sm(e,n);return}if(a=k(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=k(l),Sm(l,n)):k(l).scrollIntoView(e),a+=n?-1:1}};function u2(e,t){return e=k(e),Em(e,t),!1}function Em(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function xm(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,jl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(u){for(var s=0,o=0;o<tn.length;o++){var h=tn[o];(h.fragmentInstance!==t||h.observer!==u||h.instance!==e)&&(tn[s++]=h)}tn.length=s,u.observe(e)}),Em(e,t))}function i2(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,jl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(u){typeof u.rootMargin=="string"?n2(t,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Fr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Fr(n),Wu(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function s2(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[kl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=Xt(e.nextSibling),e===null)break}return null}function c2(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Xt(e.nextSibling),e===null))return null;return e}function Nm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Xt(e.nextSibling),e===null))return null;return e}function Wr(e){return e.data==="$?"||e.data==="$~"}function Pr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function r2(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Xt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var ed=null;function Om(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Xt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function jm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function d2(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function f2(e){hm(function(){hm(function(t){return e(t)})})}function Mm(e,t,n){switch(t=Ru(n),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Rm(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&je(e,t,a,null,w1,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===sn&&(e.onclick=null),Wu(e)}function td(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Wu(e)}var Kt=new Map,zm=new Set;function zu(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Yn=te.d;te.d={f:o2,r:m2,D:h2,C:v2,L:y2,m:g2,X:b2,S:p2,M:_2};function o2(){var e=Yn.f(),t=ts();return e||t}function m2(e){var t=Ka(e);t!==null&&t.tag===5&&t.type==="form"?Do(t):Yn.r(e)}var Ml=typeof document>"u"?null:document;function Cm(e,t,n){var a=Ml;if(a&&typeof t=="string"&&t){var l=It(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),zm.has(l)||(zm.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),rt(t,"link",e),We(t),a.head.appendChild(t)))}}function h2(e){Yn.D(e),Cm("dns-prefetch",e,null)}function v2(e,t){Yn.C(e,t),Cm("preconnect",e,t)}function y2(e,t,n){Yn.L(e,t,n);var a=Ml;if(a&&e&&t){var l='link[rel="preload"][as="'+It(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+It(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+It(n.imageSizes)+'"]')):l+='[href="'+It(e)+'"]';var u=l;switch(t){case"style":u=Rl(e);break;case"script":u=zl(e)}if(!(Kt.has(u)||(e=V({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Kt.set(u,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(Cu(u))||t==="script"&&a.querySelector(Du(u))))){var s=a.createElement("link");rt(s,"link",e),t==="style"&&(s[Fu]=!0,s.onload=s.onerror=function(){Ld(s)}),We(s),a.head.appendChild(s)}}}function g2(e,t){Yn.m(e,t);var n=Ml;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+It(a)+'"][href="'+It(e)+'"]',u=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=zl(e)}if(!Kt.has(u)&&(e=V({rel:"modulepreload",href:e},t),Kt.set(u,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Du(u)))return}a=n.createElement("link"),rt(a,"link",e),We(a),n.head.appendChild(a)}}}function p2(e,t,n){Yn.S(e,t,n);var a=Ml;if(a&&e){var l=ka(a).hoistableStyles,u=Rl(e);t=t||"default";var s=l.get(u);if(!s){var o={loading:0,preload:null};if(s=a.querySelector(Cu(u)))o.loading=5;else{e=V({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Kt.get(u))&&nd(e,n);var h=s=a.createElement("link");We(h),rt(h,"link",e),h._p=new Promise(function(T,N){h.onload=T,h.onerror=N}),h.addEventListener("load",function(){o.loading|=1}),h.addEventListener("error",function(){o.loading|=2}),o.loading|=4,cs(s,t,a)}s={type:"stylesheet",instance:s,count:1,state:o},l.set(u,s)}}}function b2(e,t){Yn.X(e,t);var n=Ml;if(n&&e){var a=ka(n).hoistableScripts,l=zl(e),u=a.get(l);u||(u=n.querySelector(Du(l)),u||(e=V({src:e,async:!0},t),(t=Kt.get(l))&&ad(e,t),u=n.createElement("script"),We(u),rt(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(l,u))}}function _2(e,t){Yn.M(e,t);var n=Ml;if(n&&e){var a=ka(n).hoistableScripts,l=zl(e),u=a.get(l);u||(u=n.querySelector(Du(l)),u||(e=V({src:e,async:!0,type:"module"},t),(t=Kt.get(l))&&ad(e,t),u=n.createElement("script"),We(u),rt(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(l,u))}}function Dm(e,t,n,a){var l=(l=Hn.current)?zu(l):null;if(!l)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Rl(n.href),t=ka(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Rl(n.href);var u=ka(l).hoistableStyles,s=u.get(e);if(s||(l=l.ownerDocument||l,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,s),(u=l.querySelector(Cu(e)))?u._p||(s.instance=u,s.state.loading=5):(u=Kt.get(e),u||(u={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Kt.set(e,u)),T2(l,e,u,s.state))),t&&a===null)throw Error(c(528,""));return s}if(t&&a!==null)throw Error(c(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=zl(n),t=ka(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Rl(e){return'href="'+It(e)+'"'}function Cu(e){return'link[rel="stylesheet"]['+e+"]"}function qm(e){return V({},e,{"data-precedence":e.precedence,precedence:null})}function T2(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Fu]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Fu]=!0,t.onload=t.onerror=Ld.bind(null,t),rt(t,"link",n),We(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function zl(e){return'[src="'+It(e)+'"]'}function Du(e){return"script[async]"+e}function Zm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+It(n.href)+'"]');if(a)return t.instance=a,We(a),a;var l=V({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),We(a),rt(a,"style",l),cs(a,n.precedence,e),t.instance=a;case"stylesheet":l=Rl(n.href);var u=e.querySelector(Cu(l));if(u)return t.state.loading|=4,t.instance=u,We(u),u;a=qm(n),(l=Kt.get(l))&&nd(a,l),u=(e.ownerDocument||e).createElement("link"),We(u);var s=u;return s._p=new Promise(function(o,h){s.onload=o,s.onerror=h}),rt(u,"link",a),t.state.loading|=4,cs(u,n.precedence,e),t.instance=u;case"script":return u=zl(n.src),(l=e.querySelector(Du(u)))?(t.instance=l,We(l),l):(a=n,(l=Kt.get(u))&&(a=V({},n),ad(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),We(l),rt(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,cs(a,n.precedence,e));return t.instance}function cs(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,u=l,s=0;s<a.length;s++){var o=a[s];if(o.dataset.precedence===t)u=o;else if(u!==l)break}u?u.parentNode.insertBefore(e,u.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function nd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function ad(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var rs=null;function Ym(e,t,n){if(rs===null){var a=new Map,l=rs=new Map;l.set(n,a)}else l=rs,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var u=n[l];if(!(u[kl]||u[lt]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var s=u.getAttribute(t)||"";s=e+s;var o=a.get(s);o?o.push(u):a.set(s,[u])}}return a}function ld(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function A2(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Um(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Hm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Im(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function wm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Im(t),e.suspenseyImages.push(t)),e=x2.bind(e),t.decode().then(e,e))}function S2(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=Rl(a.href),u=t.querySelector(Cu(l));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=qu.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=u,We(u);return}u=t.ownerDocument||t,a=qm(a),(l=Kt.get(l))&&nd(a,l),u=u.createElement("link"),We(u);var s=u;s._p=new Promise(function(o,h){s.onload=o,s.onerror=h}),rt(u,"link",a),n.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=qu.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ds=0;function E2(e,t){return e.stylesheets&&e.count===0&&os(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&os(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+t);0<e.imgBytes&&ds===0&&(ds=62500*B1());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&os(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>ds?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Vm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)os(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function qu(){this.count--,Vm(this)}function x2(){this.imgCount--,Vm(this)}var fs=null;function os(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,fs=new Map,t.forEach(N2,e),fs=null,qu.call(e))}function N2(e,t){if(!(t.state.loading&4)){var n=fs.get(e);if(n)var a=n.get(null);else{n=new Map,fs.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var s=l[u];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(n.set(s.dataset.precedence,s),a=s)}a&&n.set(null,a)}l=t.instance,s=l.getAttribute("data-precedence"),u=n.get(s)||a,u===a&&n.set(null,l),n.set(s,l),this.count++,a=qu.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),u?u.parentNode.insertBefore(l,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Cl={$$typeof:Fe,Provider:null,Consumer:null,_currentValue:Tn,_currentValue2:Tn,_threadCount:0};function O2(e,t,n,a,l,u,s,o,h){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Hs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hs(0),this.hiddenUpdates=Hs(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.transitionTypes=null,this.incompleteTransitions=new Map}function Bm(e,t,n,a,l,u,s,o,h,T,N,M){return e=new O2(e,t,n,s,h,T,N,M,o),t=1,u===!0&&(t|=24),u=Tt(3,null,null,t),e.current=u,u.stateNode=e,t=bc(),t.refCount++,e.pooledCache=t,t.refCount++,u.memoizedState={element:a,isDehydrated:n,cache:t},Sc(u),e}function Lm(e){return e?(e=ll,e):ll}function Gm(e,t,n,a,l,u){l=Lm(l),a.context===null?a.context=l:a.pendingContext=l,a=Jn(t),a.payload={element:n},u=u===void 0?null:u,u!==null&&(a.callback=u),n=$n(e,a,t),n!==null&&(xt(n,e,t),fu(n,e,t))}function Qm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ud(e,t){Qm(e,t),(e=e.alternate)&&Qm(e,t)}function Xm(e){if(e.tag===13||e.tag===31){var t=xa(e,67108864);t!==null&&xt(t,e,67108864),ud(e,67108864)}}function Km(e){if(e.tag===13||e.tag===31){var t=Zt();t=Is(t);var n=xa(e,t);n!==null&&xt(n,e,t),ud(e,t)}}var Dl=!0;function j2(e,t,n,a){var l=Q.T;Q.T=null;var u=te.p;try{te.p=2,id(e,t,n,a)}finally{te.p=u,Q.T=l}}function M2(e,t,n,a){var l=Q.T;Q.T=null;var u=te.p;try{te.p=8,id(e,t,n,a)}finally{te.p=u,Q.T=l}}function id(e,t,n,a){if(Dl){var l=sd(a);if(l===null)Vr(e,t,a,ms,n),Jm(e,a);else if(z2(l,e,t,n,a))a.stopPropagation();else if(Jm(e,a),t&4&&-1<R2.indexOf(e)){for(;l!==null;){var u=Ka(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var s=_a(u.pendingLanes);if(s!==0){var o=u;for(o.pendingLanes|=2,o.entangledLanes|=2;s;){var h=1<<31-jt(s);o.entanglements[1]|=h,s&=~h}gn(u),(Se&6)===0&&(Wi=Nt()+500,Ou(0))}}break;case 31:case 13:o=xa(u,2),o!==null&&xt(o,u,2),ts(),ud(u,2)}if(u=sd(a),u===null&&Vr(e,t,a,ms,n),u===l)break;l=u}l!==null&&a.stopPropagation()}else Vr(e,t,a,null,n)}}function sd(e){return e=Xs(e),cd(e)}var ms=null;function cd(e){if(ms=null,e=Ta(e),e!==null){var t=m(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=y(t),e!==null)return e;e=null}else if(n===31){if(e=A(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ms=e,null}function km(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Bh()){case zd:return 2;case Cd:return 8;case Xu:case Lh:return 32;case Dd:return 268435456;default:return 32}default:return 32}}var rd=!1,ca=null,ra=null,da=null,Zu=new Map,Yu=new Map,fa=[],R2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Jm(e,t){switch(e){case"focusin":case"focusout":ca=null;break;case"dragenter":case"dragleave":ra=null;break;case"mouseover":case"mouseout":da=null;break;case"pointerover":case"pointerout":Zu.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yu.delete(t.pointerId)}}function Uu(e,t,n,a,l,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:u,targetContainers:[l]},t!==null&&(t=Ka(t),t!==null&&Xm(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function z2(e,t,n,a,l){switch(t){case"focusin":return ca=Uu(ca,e,t,n,a,l),!0;case"dragenter":return ra=Uu(ra,e,t,n,a,l),!0;case"mouseover":return da=Uu(da,e,t,n,a,l),!0;case"pointerover":var u=l.pointerId;return Zu.set(u,Uu(Zu.get(u)||null,e,t,n,a,l)),!0;case"gotpointercapture":return u=l.pointerId,Yu.set(u,Uu(Yu.get(u)||null,e,t,n,a,l)),!0}return!1}function $m(e){var t=Ta(e.target);if(t!==null){var n=m(t);if(n!==null){if(t=n.tag,t===13){if(t=y(n),t!==null){e.blockedOn=t,wd(e.priority,function(){Km(n)});return}}else if(t===31){if(t=A(n),t!==null){e.blockedOn=t,wd(e.priority,function(){Km(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function hs(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=sd(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Qs=a,n.target.dispatchEvent(a),Qs=null}else return t=Ka(n),t!==null&&Xm(t),e.blockedOn=n,!1;t.shift()}return!0}function Fm(e,t,n){hs(e)&&n.delete(t)}function C2(){rd=!1,ca!==null&&hs(ca)&&(ca=null),ra!==null&&hs(ra)&&(ra=null),da!==null&&hs(da)&&(da=null),Zu.forEach(Fm),Yu.forEach(Fm)}function vs(e,t){e.blockedOn===t&&(e.blockedOn=null,rd||(rd=!0,d.unstable_scheduleCallback(d.unstable_NormalPriority,C2)))}var ys=null;function Wm(e){ys!==e&&(ys=e,d.unstable_scheduleCallback(d.unstable_NormalPriority,function(){ys===e&&(ys=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(cd(a||n)===null)continue;break}var u=Ka(n);u!==null&&(e.splice(t,3),t-=3,Gc(u,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function ql(e){function t(h){return vs(h,e)}ca!==null&&vs(ca,e),ra!==null&&vs(ra,e),da!==null&&vs(da,e),Zu.forEach(t),Yu.forEach(t);for(var n=0;n<fa.length;n++){var a=fa[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<fa.length&&(n=fa[0],n.blockedOn===null);)$m(n),n.blockedOn===null&&fa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],u=n[a+1],s=l[_t]||null;if(typeof u=="function")s||Wm(n);else if(s){var o=null;if(u&&u.hasAttribute("formAction")){if(l=u,s=u[_t]||null)o=s.formAction;else if(cd(l)!==null)continue}else o=s.action;typeof o=="function"?n[a+1]=o:(n.splice(a,3),a-=3),Wm(n)}}}function Pm(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function dd(e){this._internalRoot=e}gs.prototype.render=dd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var n=t.current,a=Zt();Gm(n,a,e,t,null,null)},gs.prototype.unmount=dd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Gm(e.current,2,null,e,null,null),ts(),t[Xa]=null}};function gs(e){this._internalRoot=e}gs.prototype.unstable_scheduleHydration=function(e){if(e){var t=Id();e={blockedOn:null,target:e,priority:t};for(var n=0;n<fa.length&&t!==0&&t<fa[n].priority;n++);fa.splice(n,0,e),n===0&&$m(e)}};var eh=i.version;if(eh!=="19.3.1")throw Error(c(527,eh,"19.3.1"));te.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=R(t),e=e!==null?C(e):null,e=e===null?null:e.stateNode,e};var D2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ps=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ps.isDisabled&&ps.supportsFiber)try{Ql=ps.inject(D2),Ot=ps}catch{}}return Iu.createRoot=function(e,t){if(!f(e))throw Error(c(299));var n=!1,a="",l=Lo,u=Go,s=Qo;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Bm(e,1,!1,null,null,n,a,null,l,u,s,Pm),e[Xa]=t.current,wr(e),new dd(t)},Iu.hydrateRoot=function(e,t,n){if(!f(e))throw Error(c(299));var a=!1,l="",u=Lo,s=Go,o=Qo,h=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(s=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(h=n.formState)),t=Bm(e,1,!0,t,n??null,a,l,h,u,s,o,Pm),t.context=Lm(null),n=t.current,a=Zt(),a=Is(a),l=Jn(a),l.callback=null,$n(n,l,a),n=a,t.current.lanes=n,Kl(t,n),gn(t),e[Xa]=t.current,wr(e),new gs(t)},Iu.version="19.3.1",Iu}var dh;function L2(){if(dh)return md.exports;dh=1;function d(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d)}catch(i){console.error(i)}}return d(),md.exports=B2(),md.exports}var G2=L2();const Q2=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "08fc85af-bd06-4af7-8180-674cb24dea4e",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "293db09f-73e4-4f7b-896a-9344d27c5077",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:24.444Z",
    "finishedAt": "2026-12-16T00:45:24.648Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:1e2690d39a5e7e44d129fcc0a5fa48e45683ae6683a32189d950cf62aa5767ed"
  },
  "records": [
    {
      "evidenceId": "293db09f-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.630Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 6
    },
    {
      "evidenceId": "293db09f-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.634Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "293db09f-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.636Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "293db09f-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.644Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 8
    },
    {
      "evidenceId": "293db09f-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.645Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "293db09f-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.645Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "293db09f-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.645Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "293db09f-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.645Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 3
    },
    {
      "evidenceId": "293db09f-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.645Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "293db09f-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.645Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "293db09f-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.645Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "293db09f-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.645Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,X2=`{
  "scenario": "A-single-origin",
  "description": "One execution source supports all three requirements.",
  "environment": "controlled-test",
  "targetRevision": "5e778ba8047b0fca9c7466d8541f512396cb1850",
  "requirements": [
    "PAY-1",
    "PAY-2",
    "PAY-3"
  ],
  "attachments": [
    {
      "issueKey": "PAY-10",
      "attachmentId": "70001",
      "file": "run-all.echolock.json"
    }
  ]
}
`,K2=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "9ff3b43d-fe86-4c02-836a-ada5c0e7307d",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "e6e95ca7-eda1-49db-bdd3-d6f98dca832f",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:24.985Z",
    "finishedAt": "2026-12-16T00:45:25.108Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:744675438e93c940fe2be22b25e1b60a005b15953ef36539320cda403338ff04"
  },
  "records": [
    {
      "evidenceId": "e6e95ca7-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.100Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "e6e95ca7-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.101Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "e6e95ca7-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.101Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,k2=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "e80256ea-6bd9-4d9d-befa-047d8ac5e41f",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "9e4f1d1b-2604-43a5-885c-9b6ac6da402a",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:24.689Z",
    "finishedAt": "2026-12-16T00:45:24.813Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:bf011cc7f6351ba50b00fe46e07ebc8407d0ea865779da292f99d69dcdced13c"
  },
  "records": [
    {
      "evidenceId": "9e4f1d1b-001",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.805Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "9e4f1d1b-002",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.806Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "9e4f1d1b-003",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.806Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "9e4f1d1b-004",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.807Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 3
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,J2=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "0355ff9f-4814-4a03-9bea-20c2bbb94789",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "9346a89d-e56b-4192-a1d8-a07c6a966cb4",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:24.840Z",
    "finishedAt": "2026-12-16T00:45:24.955Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:e48cbc26c97ea903794b2d87138136576c9751333768ecbca0b816143726d238"
  },
  "records": [
    {
      "evidenceId": "9346a89d-001",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.947Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "9346a89d-002",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.948Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "9346a89d-003",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.948Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "9346a89d-004",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.948Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "9346a89d-005",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:24.948Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,$2=`{
  "scenario": "B-three-origins",
  "description": "Three separate executions, each supporting one requirement.",
  "environment": "controlled-test",
  "targetRevision": "5e778ba8047b0fca9c7466d8541f512396cb1850",
  "requirements": [
    "PAY-1",
    "PAY-2",
    "PAY-3"
  ],
  "attachments": [
    {
      "issueKey": "PAY-10",
      "attachmentId": "70002",
      "file": "run-auth.echolock.json"
    },
    {
      "issueKey": "PAY-10",
      "attachmentId": "70003",
      "file": "run-payments.echolock.json"
    },
    {
      "issueKey": "PAY-10",
      "attachmentId": "70004",
      "file": "run-audit.echolock.json"
    }
  ]
}
`,F2=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "6450f4e5-577d-4e8d-9986-8c8d5ef11832",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "063eb849-212b-4e1d-909b-82c849e33866",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:25.136Z",
    "finishedAt": "2026-12-16T00:45:25.258Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:a93a6037b3c695c584244d97ba8841f763a63f38d82d63d5ec42c06cc3a1845f"
  },
  "records": [
    {
      "evidenceId": "063eb849-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.248Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "063eb849-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.249Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "063eb849-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.249Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "063eb849-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.255Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "063eb849-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.255Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "063eb849-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.255Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "063eb849-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.255Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "063eb849-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.256Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "063eb849-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.256Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "063eb849-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.256Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "063eb849-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.256Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "063eb849-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.256Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,W2=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "729a7d35-0fe8-400b-b3b7-26932aa79f0f",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "4fd2f20d-55c1-47c3-8c89-a7db812e660e",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:25.291Z",
    "finishedAt": "2026-12-16T00:45:25.403Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:b1597389eff681612c31931b45c7c086e39287bc456b0447d41a4080444d7439"
  },
  "records": [
    {
      "evidenceId": "4fd2f20d-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.393Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "4fd2f20d-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.395Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "4fd2f20d-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.396Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "4fd2f20d-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.400Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "4fd2f20d-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.400Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "4fd2f20d-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.400Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "4fd2f20d-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.400Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "4fd2f20d-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.400Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "4fd2f20d-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.400Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "4fd2f20d-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.400Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "4fd2f20d-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.401Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "4fd2f20d-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.401Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,P2=`{
  "scenario": "C-redundant",
  "description": "Two usable execution sources per requirement.",
  "environment": "controlled-test",
  "targetRevision": "5e778ba8047b0fca9c7466d8541f512396cb1850",
  "requirements": [
    "PAY-1",
    "PAY-2",
    "PAY-3"
  ],
  "attachments": [
    {
      "issueKey": "PAY-10",
      "attachmentId": "70005",
      "file": "run-all-1.echolock.json"
    },
    {
      "issueKey": "PAY-10",
      "attachmentId": "70006",
      "file": "run-all-2.echolock.json"
    }
  ]
}
`,ey=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "bc4733c9-6d71-4b6f-937d-5a034e57c2ad",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "a87d663e-d66c-4a8e-9400-ddf8c686af6d",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:25.432Z",
    "finishedAt": "2026-12-16T00:45:25.562Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:9bf7aa571a095d22c9ee10b0466559b01ea697447b115aba16281bc8fc09224e"
  },
  "records": [
    {
      "evidenceId": "a87d663e-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.549Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "a87d663e-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.551Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.551Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.555Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "a87d663e-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.555Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.555Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.555Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.558Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "a87d663e-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.559Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.559Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.559Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.559Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,ty=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "bc4733c9-6d71-4b6f-937d-5a034e57c2ad",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "a87d663e-d66c-4a8e-9400-ddf8c686af6d",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:25.432Z",
    "finishedAt": "2026-12-16T00:45:25.562Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:9bf7aa571a095d22c9ee10b0466559b01ea697447b115aba16281bc8fc09224e"
  },
  "records": [
    {
      "evidenceId": "a87d663e-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.549Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "a87d663e-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.551Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.551Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.555Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "a87d663e-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.555Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.555Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.555Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.558Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "a87d663e-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.559Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.559Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.559Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "a87d663e-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.559Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,ny=`{
  "scenario": "D-identical-copies",
  "description": "Identical artifact copies attached to two work items (exact byte copy).",
  "environment": "controlled-test",
  "targetRevision": "5e778ba8047b0fca9c7466d8541f512396cb1850",
  "requirements": [
    "PAY-1",
    "PAY-2",
    "PAY-3"
  ],
  "attachments": [
    {
      "issueKey": "PAY-10",
      "attachmentId": "70007",
      "file": "run-all.echolock.json"
    },
    {
      "issueKey": "PAY-11",
      "attachmentId": "70008",
      "file": "run-all-copy.echolock.json"
    }
  ]
}
`,ay=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "1b75ed0a-c4b6-418f-bbdd-0a49eb69d215",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "e42ef15f-45c5-49b5-b7de-a8b9bbb1603d",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:25.590Z",
    "finishedAt": "2026-12-16T00:45:25.714Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:fb13e2de5973276c21e243757fed0ba7feb779d0c35598dc6776ca246884157a"
  },
  "records": [
    {
      "evidenceId": "e42ef15f-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.703Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "e42ef15f-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.704Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "e42ef15f-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.705Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence.",
    "Split view (audit) of execution e42ef15f-45c5-49b5-b7de-a8b9bbb1603d."
  ]
}
`,ly=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "65f9d91c-6c84-46ce-92c0-370429c26bce",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "e42ef15f-45c5-49b5-b7de-a8b9bbb1603d",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:25.590Z",
    "finishedAt": "2026-12-16T00:45:25.714Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:fb13e2de5973276c21e243757fed0ba7feb779d0c35598dc6776ca246884157a"
  },
  "records": [
    {
      "evidenceId": "e42ef15f-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.709Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "e42ef15f-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.709Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "e42ef15f-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.709Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "e42ef15f-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.709Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "e42ef15f-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.711Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "e42ef15f-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.711Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "e42ef15f-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.712Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "e42ef15f-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.712Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "e42ef15f-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.712Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence.",
    "Split view (auth+payments) of execution e42ef15f-45c5-49b5-b7de-a8b9bbb1603d."
  ]
}
`,uy=`{
  "scenario": "E-same-execution-artifacts",
  "description": "Different artifacts derived from the same execution.",
  "environment": "controlled-test",
  "targetRevision": "5e778ba8047b0fca9c7466d8541f512396cb1850",
  "requirements": [
    "PAY-1",
    "PAY-2",
    "PAY-3"
  ],
  "attachments": [
    {
      "issueKey": "PAY-10",
      "attachmentId": "70009",
      "file": "run-auth-payments-view.echolock.json"
    },
    {
      "issueKey": "PAY-12",
      "attachmentId": "70010",
      "file": "run-audit-view.echolock.json"
    }
  ]
}
`,iy=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "b913e8e0-2161-4871-8eb8-bdeb68dbc04b",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "db9b02d5-9552-4f29-bcee-b4a65929b234",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:25.834Z",
    "finishedAt": "2026-12-16T00:45:25.953Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "49dea1b130f6505d0292712607c43f491a092c53"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:9a43f3f7279ce05ec76d4b71b851c47a913222c0647710ed71158585d0fd9874"
  },
  "records": [
    {
      "evidenceId": "db9b02d5-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.944Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "db9b02d5-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.945Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "db9b02d5-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.945Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "db9b02d5-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.950Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "db9b02d5-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.950Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "db9b02d5-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.950Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "db9b02d5-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.950Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "db9b02d5-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.950Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "db9b02d5-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.950Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "db9b02d5-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.950Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "db9b02d5-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:25.950Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,sy=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "dde56b5b-ff2d-4656-b2a2-411609f54820",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "cd22b45b-de28-47a7-a655-2a62bcd0c099",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:25.983Z",
    "finishedAt": "2026-12-16T00:45:26.105Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:12ed01a2ab7db0150f5c42049cb1b4aa77413353d56fb81bb12513240c0db79e"
  },
  "records": [
    {
      "evidenceId": "cd22b45b-001",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.097Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "cd22b45b-002",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.098Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "cd22b45b-003",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.098Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "cd22b45b-004",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.098Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "cd22b45b-005",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.101Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "cd22b45b-006",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.101Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "cd22b45b-007",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.101Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "cd22b45b-008",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.102Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "cd22b45b-009",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.102Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,cy=`{
  "scenario": "F-stale",
  "description": "Audit evidence only exists for the previous revision 49dea1b130f6; auth and payments were re-run at the target.",
  "environment": "controlled-test",
  "targetRevision": "5e778ba8047b0fca9c7466d8541f512396cb1850",
  "requirements": [
    "PAY-1",
    "PAY-2",
    "PAY-3"
  ],
  "attachments": [
    {
      "issueKey": "PAY-10",
      "attachmentId": "70011",
      "file": "run-all-previous-rev.echolock.json"
    },
    {
      "issueKey": "PAY-10",
      "attachmentId": "70012",
      "file": "run-auth-payments-current.echolock.json"
    }
  ],
  "previousRevision": "49dea1b130f6505d0292712607c43f491a092c53"
}
`,ry=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "200d6817-3f8f-4812-bbe4-79b0495dd6d5",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "317c7b39-2bde-4ee5-be31-5f7ff83b67aa",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:26.152Z",
    "finishedAt": "2026-12-16T00:45:26.290Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:a8d80effb1e45852a6ff9d00e9ea98a9fee68705a5bd28357ec844db7c2c61f8"
  },
  "records": [
    {
      "evidenceId": "317c7b39-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "failed",
      "executedAt": "2026-12-16T00:45:26.282Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 3
    },
    {
      "evidenceId": "317c7b39-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.283Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "317c7b39-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.283Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "317c7b39-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.287Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "317c7b39-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.287Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "317c7b39-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.287Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "317c7b39-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.287Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "317c7b39-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.287Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "317c7b39-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.287Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "317c7b39-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.287Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "317c7b39-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.287Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "317c7b39-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.287Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence.",
    "Run with DEMO_INJECT_DEFECT=audit (controlled defect)."
  ]
}
`,dy=`{
  "scenario": "G-failed",
  "description": "A failed test result (audit correlation ID missing).",
  "environment": "controlled-test",
  "targetRevision": "5e778ba8047b0fca9c7466d8541f512396cb1850",
  "requirements": [
    "PAY-1",
    "PAY-2",
    "PAY-3"
  ],
  "attachments": [
    {
      "issueKey": "PAY-10",
      "attachmentId": "70013",
      "file": "run-all-defect.echolock.json"
    }
  ]
}
`,fy=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "16861a38-fef6-47e1-b90c-f8d49323dee1",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": null,
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:26.317Z",
    "finishedAt": "2026-12-16T00:45:26.435Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:5b056298024dfc75b6d777600e9d077ede0022e9aab0a93708934ae4ecd918f5"
  },
  "records": [
    {
      "evidenceId": "f186b14f-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.422Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "f186b14f-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.423Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "f186b14f-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.423Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "f186b14f-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.430Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 3
    },
    {
      "evidenceId": "f186b14f-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.430Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "f186b14f-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.430Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "f186b14f-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.430Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "f186b14f-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.432Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 3
    },
    {
      "evidenceId": "f186b14f-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.432Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "f186b14f-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.432Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "f186b14f-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.432Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "f186b14f-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.432Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence.",
    "Producer did not record an execution ID."
  ]
}
`,oy=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "8dbfd3b3-6a2e-4aeb-85a4-a41390d59b37",
  "environment": "controlled-test",
  "producer": {
    "namespace": "local:echolock-demo/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "88518be3-7d05-434d-bbb5-ccbb1b190e5c",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:26.462Z",
    "finishedAt": "2026-12-16T00:45:26.566Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:4dbb16173ae3f69b6440f5a7374e4d7d705837b9332ac81fb2c5cf2325355108"
  },
  "records": [
    {
      "evidenceId": "88518be3-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.559Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "88518be3-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.560Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.560Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.563Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "88518be3-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.563Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.563Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.563Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "88518be3-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence."
  ]
}
`,my=`{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "773cb278-d283-437b-bd58-6434f15b0100",
  "environment": "controlled-test",
  "producer": {
    "namespace": "ci:spoofed/payment-service",
    "tool": "echolock-evidence-generator",
    "toolVersion": "0.1.0"
  },
  "execution": {
    "id": "063d4663-a4a1-491a-bc5c-6ce7b79b717f",
    "originType": "local-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T00:45:26.462Z",
    "finishedAt": "2026-12-16T00:45:26.566Z"
  },
  "subject": {
    "repository": "echolock/demo/payment-service",
    "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850"
  },
  "sourceArtifact": {
    "name": "node-test-events.jsonl",
    "digest": "sha256:4dbb16173ae3f69b6440f5a7374e4d7d705837b9332ac81fb2c5cf2325355108"
  },
  "records": [
    {
      "evidenceId": "88518be3-001",
      "testId": "audit.test.js::audit: every payment decision produces an entry with a correlation ID",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.559Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "88518be3-002",
      "testId": "audit.test.js::audit: the log is hash-chained and verifiable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.560Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-003",
      "testId": "audit.test.js::audit: entries are immutable",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.560Z",
      "requirements": [
        "PAY-3"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-004",
      "testId": "auth.test.js::auth: a fresh session validates",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.563Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 2
    },
    {
      "evidenceId": "88518be3-005",
      "testId": "auth.test.js::auth: an expired session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.563Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-006",
      "testId": "auth.test.js::auth: a tampered session is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.563Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-007",
      "testId": "auth.test.js::auth: invalid user ids are refused",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.563Z",
      "requirements": [
        "PAY-1"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-008",
      "testId": "payments.test.js::payments: a valid payment is accepted",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 1
    },
    {
      "evidenceId": "88518be3-009",
      "testId": "payments.test.js::payments: fractional amounts are rejected, not rounded",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-010",
      "testId": "payments.test.js::payments: zero, negative and over-limit amounts are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-011",
      "testId": "payments.test.js::payments: unsupported currency and bad references are rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    },
    {
      "evidenceId": "88518be3-012",
      "testId": "payments.test.js::payments: a missing body is rejected",
      "result": "passed",
      "executedAt": "2026-12-16T00:45:26.564Z",
      "requirements": [
        "PAY-2"
      ],
      "durationMs": 0
    }
  ],
  "parserWarnings": [],
  "limitations": [
    "CONTROLLED TEST ENVIRONMENT: demo service, not production evidence.",
    "DERIVED FOR VALIDATION: provenance deliberately altered; same source artifact digest as another manifest."
  ]
}
`,hy=`{
  "scenario": "H-missing-and-conflicting-origin",
  "description": "One manifest without an execution ID; two manifests claiming the same source artifact with different origins.",
  "environment": "controlled-test",
  "targetRevision": "5e778ba8047b0fca9c7466d8541f512396cb1850",
  "requirements": [
    "PAY-1",
    "PAY-2",
    "PAY-3"
  ],
  "attachments": [
    {
      "issueKey": "PAY-10",
      "attachmentId": "70014",
      "file": "run-no-execution-id.echolock.json"
    },
    {
      "issueKey": "PAY-10",
      "attachmentId": "70015",
      "file": "run-real.echolock.json"
    },
    {
      "issueKey": "PAY-13",
      "attachmentId": "70016",
      "file": "run-spoofed-origin.echolock.json"
    }
  ]
}
`;var Te;(function(d){d.assertEqual=f=>{};function i(f){}d.assertIs=i;function r(f){throw new Error}d.assertNever=r,d.arrayToEnum=f=>{const m={};for(const y of f)m[y]=y;return m},d.getValidEnumValues=f=>{const m=d.objectKeys(f).filter(A=>typeof f[f[A]]!="number"),y={};for(const A of m)y[A]=f[A];return d.objectValues(y)},d.objectValues=f=>d.objectKeys(f).map(function(m){return f[m]}),d.objectKeys=typeof Object.keys=="function"?f=>Object.keys(f):f=>{const m=[];for(const y in f)Object.prototype.hasOwnProperty.call(f,y)&&m.push(y);return m},d.find=(f,m)=>{for(const y of f)if(m(y))return y},d.isInteger=typeof Number.isInteger=="function"?f=>Number.isInteger(f):f=>typeof f=="number"&&Number.isFinite(f)&&Math.floor(f)===f;function c(f,m=" | "){return f.map(y=>typeof y=="string"?`'${y}'`:y).join(m)}d.joinValues=c,d.jsonStringifyReplacer=(f,m)=>typeof m=="bigint"?m.toString():m})(Te||(Te={}));var fh;(function(d){d.mergeShapes=(i,r)=>({...i,...r})})(fh||(fh={}));const L=Te.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),ma=d=>{switch(typeof d){case"undefined":return L.undefined;case"string":return L.string;case"number":return Number.isNaN(d)?L.nan:L.number;case"boolean":return L.boolean;case"function":return L.function;case"bigint":return L.bigint;case"symbol":return L.symbol;case"object":return Array.isArray(d)?L.array:d===null?L.null:d.then&&typeof d.then=="function"&&d.catch&&typeof d.catch=="function"?L.promise:typeof Map<"u"&&d instanceof Map?L.map:typeof Set<"u"&&d instanceof Set?L.set:typeof Date<"u"&&d instanceof Date?L.date:L.object;default:return L.unknown}},Z=Te.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class Un extends Error{get errors(){return this.issues}constructor(i){super(),this.issues=[],this.addIssue=c=>{this.issues=[...this.issues,c]},this.addIssues=(c=[])=>{this.issues=[...this.issues,...c]};const r=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,r):this.__proto__=r,this.name="ZodError",this.issues=i}format(i){const r=i||function(m){return m.message},c={_errors:[]},f=m=>{for(const y of m.issues)if(y.code==="invalid_union")y.unionErrors.map(f);else if(y.code==="invalid_return_type")f(y.returnTypeError);else if(y.code==="invalid_arguments")f(y.argumentsError);else if(y.path.length===0)c._errors.push(r(y));else{let A=c,O=0;for(;O<y.path.length;){const R=y.path[O];O===y.path.length-1?(A[R]=A[R]||{_errors:[]},A[R]._errors.push(r(y))):A[R]=A[R]||{_errors:[]},A=A[R],O++}}};return f(this),c}static assert(i){if(!(i instanceof Un))throw new Error(`Not a ZodError: ${i}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,Te.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(i=r=>r.message){const r={},c=[];for(const f of this.issues)if(f.path.length>0){const m=f.path[0];r[m]=r[m]||[],r[m].push(i(f))}else c.push(i(f));return{formErrors:c,fieldErrors:r}}get formErrors(){return this.flatten()}}Un.create=d=>new Un(d);const bd=(d,i)=>{let r;switch(d.code){case Z.invalid_type:d.received===L.undefined?r="Required":r=`Expected ${d.expected}, received ${d.received}`;break;case Z.invalid_literal:r=`Invalid literal value, expected ${JSON.stringify(d.expected,Te.jsonStringifyReplacer)}`;break;case Z.unrecognized_keys:r=`Unrecognized key(s) in object: ${Te.joinValues(d.keys,", ")}`;break;case Z.invalid_union:r="Invalid input";break;case Z.invalid_union_discriminator:r=`Invalid discriminator value. Expected ${Te.joinValues(d.options)}`;break;case Z.invalid_enum_value:r=`Invalid enum value. Expected ${Te.joinValues(d.options)}, received '${d.received}'`;break;case Z.invalid_arguments:r="Invalid function arguments";break;case Z.invalid_return_type:r="Invalid function return type";break;case Z.invalid_date:r="Invalid date";break;case Z.invalid_string:typeof d.validation=="object"?"includes"in d.validation?(r=`Invalid input: must include "${d.validation.includes}"`,typeof d.validation.position=="number"&&(r=`${r} at one or more positions greater than or equal to ${d.validation.position}`)):"startsWith"in d.validation?r=`Invalid input: must start with "${d.validation.startsWith}"`:"endsWith"in d.validation?r=`Invalid input: must end with "${d.validation.endsWith}"`:Te.assertNever(d.validation):d.validation!=="regex"?r=`Invalid ${d.validation}`:r="Invalid";break;case Z.too_small:d.type==="array"?r=`Array must contain ${d.exact?"exactly":d.inclusive?"at least":"more than"} ${d.minimum} element(s)`:d.type==="string"?r=`String must contain ${d.exact?"exactly":d.inclusive?"at least":"over"} ${d.minimum} character(s)`:d.type==="number"?r=`Number must be ${d.exact?"exactly equal to ":d.inclusive?"greater than or equal to ":"greater than "}${d.minimum}`:d.type==="bigint"?r=`Number must be ${d.exact?"exactly equal to ":d.inclusive?"greater than or equal to ":"greater than "}${d.minimum}`:d.type==="date"?r=`Date must be ${d.exact?"exactly equal to ":d.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(d.minimum))}`:r="Invalid input";break;case Z.too_big:d.type==="array"?r=`Array must contain ${d.exact?"exactly":d.inclusive?"at most":"less than"} ${d.maximum} element(s)`:d.type==="string"?r=`String must contain ${d.exact?"exactly":d.inclusive?"at most":"under"} ${d.maximum} character(s)`:d.type==="number"?r=`Number must be ${d.exact?"exactly":d.inclusive?"less than or equal to":"less than"} ${d.maximum}`:d.type==="bigint"?r=`BigInt must be ${d.exact?"exactly":d.inclusive?"less than or equal to":"less than"} ${d.maximum}`:d.type==="date"?r=`Date must be ${d.exact?"exactly":d.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(d.maximum))}`:r="Invalid input";break;case Z.custom:r="Invalid input";break;case Z.invalid_intersection_types:r="Intersection results could not be merged";break;case Z.not_multiple_of:r=`Number must be a multiple of ${d.multipleOf}`;break;case Z.not_finite:r="Number must be finite";break;default:r=i.defaultError,Te.assertNever(d)}return{message:r}};let vy=bd;function yy(){return vy}const gy=d=>{const{data:i,path:r,errorMaps:c,issueData:f}=d,m=[...r,...f.path||[]],y={...f,path:m};if(f.message!==void 0)return{...f,path:m,message:f.message};let A="";const O=c.filter(R=>!!R).slice().reverse();for(const R of O)A=R(y,{data:i,defaultError:A}).message;return{...f,path:m,message:A}};function I(d,i){const r=yy(),c=gy({issueData:i,data:d.data,path:d.path,errorMaps:[d.common.contextualErrorMap,d.schemaErrorMap,r,r===bd?void 0:bd].filter(f=>!!f)});d.common.issues.push(c)}class Ut{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(i,r){const c=[];for(const f of r){if(f.status==="aborted")return le;f.status==="dirty"&&i.dirty(),c.push(f.value)}return{status:i.value,value:c}}static async mergeObjectAsync(i,r){const c=[];for(const f of r){const m=await f.key,y=await f.value;c.push({key:m,value:y})}return Ut.mergeObjectSync(i,c)}static mergeObjectSync(i,r){const c={};for(const f of r){const{key:m,value:y}=f;if(m.status==="aborted"||y.status==="aborted")return le;m.status==="dirty"&&i.dirty(),y.status==="dirty"&&i.dirty(),m.value!=="__proto__"&&(typeof y.value<"u"||f.alwaysSet)&&(c[m.value]=y.value)}return{status:i.value,value:c}}}const le=Object.freeze({status:"aborted"}),wu=d=>({status:"dirty",value:d}),kt=d=>({status:"valid",value:d}),oh=d=>d.status==="aborted",mh=d=>d.status==="dirty",Il=d=>d.status==="valid",Ss=d=>typeof Promise<"u"&&d instanceof Promise;var G;(function(d){d.errToObj=i=>typeof i=="string"?{message:i}:i||{},d.toString=i=>typeof i=="string"?i:i?.message})(G||(G={}));class ga{constructor(i,r,c,f){this._cachedPath=[],this.parent=i,this.data=r,this._path=c,this._key=f}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const hh=(d,i)=>{if(Il(i))return{success:!0,data:i.value};if(!d.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const r=new Un(d.common.issues);return this._error=r,this._error}}};function re(d){if(!d)return{};const{errorMap:i,invalid_type_error:r,required_error:c,description:f}=d;if(i&&(r||c))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return i?{errorMap:i,description:f}:{errorMap:(y,A)=>{const{message:O}=d;return y.code==="invalid_enum_value"?{message:O??A.defaultError}:typeof A.data>"u"?{message:O??c??A.defaultError}:y.code!=="invalid_type"?{message:A.defaultError}:{message:O??r??A.defaultError}},description:f}}class pe{get description(){return this._def.description}_getType(i){return ma(i.data)}_getOrReturnCtx(i,r){return r||{common:i.parent.common,data:i.data,parsedType:ma(i.data),schemaErrorMap:this._def.errorMap,path:i.path,parent:i.parent}}_processInputParams(i){return{status:new Ut,ctx:{common:i.parent.common,data:i.data,parsedType:ma(i.data),schemaErrorMap:this._def.errorMap,path:i.path,parent:i.parent}}}_parseSync(i){const r=this._parse(i);if(Ss(r))throw new Error("Synchronous parse encountered promise.");return r}_parseAsync(i){const r=this._parse(i);return Promise.resolve(r)}parse(i,r){const c=this.safeParse(i,r);if(c.success)return c.data;throw c.error}safeParse(i,r){const c={common:{issues:[],async:r?.async??!1,contextualErrorMap:r?.errorMap},path:r?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:i,parsedType:ma(i)},f=this._parseSync({data:i,path:c.path,parent:c});return hh(c,f)}"~validate"(i){const r={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:i,parsedType:ma(i)};if(!this["~standard"].async)try{const c=this._parseSync({data:i,path:[],parent:r});return Il(c)?{value:c.value}:{issues:r.common.issues}}catch(c){c?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),r.common={issues:[],async:!0}}return this._parseAsync({data:i,path:[],parent:r}).then(c=>Il(c)?{value:c.value}:{issues:r.common.issues})}async parseAsync(i,r){const c=await this.safeParseAsync(i,r);if(c.success)return c.data;throw c.error}async safeParseAsync(i,r){const c={common:{issues:[],contextualErrorMap:r?.errorMap,async:!0},path:r?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:i,parsedType:ma(i)},f=this._parse({data:i,path:c.path,parent:c}),m=await(Ss(f)?f:Promise.resolve(f));return hh(c,m)}refine(i,r){const c=f=>typeof r=="string"||typeof r>"u"?{message:r}:typeof r=="function"?r(f):r;return this._refinement((f,m)=>{const y=i(f),A=()=>m.addIssue({code:Z.custom,...c(f)});return typeof Promise<"u"&&y instanceof Promise?y.then(O=>O?!0:(A(),!1)):y?!0:(A(),!1)})}refinement(i,r){return this._refinement((c,f)=>i(c)?!0:(f.addIssue(typeof r=="function"?r(c,f):r),!1))}_refinement(i){return new Bl({schema:this,typeName:ue.ZodEffects,effect:{type:"refinement",refinement:i}})}superRefine(i){return this._refinement(i)}constructor(i){this.spa=this.safeParseAsync,this._def=i,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:r=>this["~validate"](r)}}optional(){return va.create(this,this._def)}nullable(){return Ll.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return bn.create(this)}promise(){return Os.create(this,this._def)}or(i){return xs.create([this,i],this._def)}and(i){return Ns.create(this,i,this._def)}transform(i){return new Bl({...re(this._def),schema:this,typeName:ue.ZodEffects,effect:{type:"transform",transform:i}})}default(i){const r=typeof i=="function"?i:()=>i;return new Ad({...re(this._def),innerType:this,defaultValue:r,typeName:ue.ZodDefault})}brand(){return new wy({typeName:ue.ZodBranded,type:this,...re(this._def)})}catch(i){const r=typeof i=="function"?i:()=>i;return new Sd({...re(this._def),innerType:this,catchValue:r,typeName:ue.ZodCatch})}describe(i){const r=this.constructor;return new r({...this._def,description:i})}pipe(i){return jd.create(this,i)}readonly(){return Ed.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const py=/^c[^\s-]{8,}$/i,by=/^[0-9a-z]+$/,_y=/^[0-9A-HJKMNP-TV-Z]{26}$/i,Ty=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,Ay=/^[a-z0-9_-]{21}$/i,Sy=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,Ey=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,xy=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,Ny="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let gd;const Oy=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,jy=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,My=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Ry=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,zy=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Cy=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Mh="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Dy=new RegExp(`^${Mh}$`);function Rh(d){let i="[0-5]\\d";d.precision?i=`${i}\\.\\d{${d.precision}}`:d.precision==null&&(i=`${i}(\\.\\d+)?`);const r=d.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${i})${r}`}function qy(d){return new RegExp(`^${Rh(d)}$`)}function Zy(d){let i=`${Mh}T${Rh(d)}`;const r=[];return r.push(d.local?"Z?":"Z"),d.offset&&r.push("([+-]\\d{2}:?\\d{2})"),i=`${i}(${r.join("|")})`,new RegExp(`^${i}$`)}function Yy(d,i){return!!((i==="v4"||!i)&&Oy.test(d)||(i==="v6"||!i)&&My.test(d))}function Uy(d,i){if(!Sy.test(d))return!1;try{const[r]=d.split(".");if(!r)return!1;const c=r.replace(/-/g,"+").replace(/_/g,"/").padEnd(r.length+(4-r.length%4)%4,"="),f=JSON.parse(atob(c));return!(typeof f!="object"||f===null||"typ"in f&&f?.typ!=="JWT"||!f.alg||i&&f.alg!==i)}catch{return!1}}function Hy(d,i){return!!((i==="v4"||!i)&&jy.test(d)||(i==="v6"||!i)&&Ry.test(d))}class ha extends pe{_parse(i){if(this._def.coerce&&(i.data=String(i.data)),this._getType(i)!==L.string){const m=this._getOrReturnCtx(i);return I(m,{code:Z.invalid_type,expected:L.string,received:m.parsedType}),le}const c=new Ut;let f;for(const m of this._def.checks)if(m.kind==="min")i.data.length<m.value&&(f=this._getOrReturnCtx(i,f),I(f,{code:Z.too_small,minimum:m.value,type:"string",inclusive:!0,exact:!1,message:m.message}),c.dirty());else if(m.kind==="max")i.data.length>m.value&&(f=this._getOrReturnCtx(i,f),I(f,{code:Z.too_big,maximum:m.value,type:"string",inclusive:!0,exact:!1,message:m.message}),c.dirty());else if(m.kind==="length"){const y=i.data.length>m.value,A=i.data.length<m.value;(y||A)&&(f=this._getOrReturnCtx(i,f),y?I(f,{code:Z.too_big,maximum:m.value,type:"string",inclusive:!0,exact:!0,message:m.message}):A&&I(f,{code:Z.too_small,minimum:m.value,type:"string",inclusive:!0,exact:!0,message:m.message}),c.dirty())}else if(m.kind==="email")xy.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"email",code:Z.invalid_string,message:m.message}),c.dirty());else if(m.kind==="emoji")gd||(gd=new RegExp(Ny,"u")),gd.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"emoji",code:Z.invalid_string,message:m.message}),c.dirty());else if(m.kind==="uuid")Ty.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"uuid",code:Z.invalid_string,message:m.message}),c.dirty());else if(m.kind==="nanoid")Ay.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"nanoid",code:Z.invalid_string,message:m.message}),c.dirty());else if(m.kind==="cuid")py.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"cuid",code:Z.invalid_string,message:m.message}),c.dirty());else if(m.kind==="cuid2")by.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"cuid2",code:Z.invalid_string,message:m.message}),c.dirty());else if(m.kind==="ulid")_y.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"ulid",code:Z.invalid_string,message:m.message}),c.dirty());else if(m.kind==="url")try{new URL(i.data)}catch{f=this._getOrReturnCtx(i,f),I(f,{validation:"url",code:Z.invalid_string,message:m.message}),c.dirty()}else m.kind==="regex"?(m.regex.lastIndex=0,m.regex.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"regex",code:Z.invalid_string,message:m.message}),c.dirty())):m.kind==="trim"?i.data=i.data.trim():m.kind==="includes"?i.data.includes(m.value,m.position)||(f=this._getOrReturnCtx(i,f),I(f,{code:Z.invalid_string,validation:{includes:m.value,position:m.position},message:m.message}),c.dirty()):m.kind==="toLowerCase"?i.data=i.data.toLowerCase():m.kind==="toUpperCase"?i.data=i.data.toUpperCase():m.kind==="startsWith"?i.data.startsWith(m.value)||(f=this._getOrReturnCtx(i,f),I(f,{code:Z.invalid_string,validation:{startsWith:m.value},message:m.message}),c.dirty()):m.kind==="endsWith"?i.data.endsWith(m.value)||(f=this._getOrReturnCtx(i,f),I(f,{code:Z.invalid_string,validation:{endsWith:m.value},message:m.message}),c.dirty()):m.kind==="datetime"?Zy(m).test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{code:Z.invalid_string,validation:"datetime",message:m.message}),c.dirty()):m.kind==="date"?Dy.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{code:Z.invalid_string,validation:"date",message:m.message}),c.dirty()):m.kind==="time"?qy(m).test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{code:Z.invalid_string,validation:"time",message:m.message}),c.dirty()):m.kind==="duration"?Ey.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"duration",code:Z.invalid_string,message:m.message}),c.dirty()):m.kind==="ip"?Yy(i.data,m.version)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"ip",code:Z.invalid_string,message:m.message}),c.dirty()):m.kind==="jwt"?Uy(i.data,m.alg)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"jwt",code:Z.invalid_string,message:m.message}),c.dirty()):m.kind==="cidr"?Hy(i.data,m.version)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"cidr",code:Z.invalid_string,message:m.message}),c.dirty()):m.kind==="base64"?zy.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"base64",code:Z.invalid_string,message:m.message}),c.dirty()):m.kind==="base64url"?Cy.test(i.data)||(f=this._getOrReturnCtx(i,f),I(f,{validation:"base64url",code:Z.invalid_string,message:m.message}),c.dirty()):Te.assertNever(m);return{status:c.value,value:i.data}}_regex(i,r,c){return this.refinement(f=>i.test(f),{validation:r,code:Z.invalid_string,...G.errToObj(c)})}_addCheck(i){return new ha({...this._def,checks:[...this._def.checks,i]})}email(i){return this._addCheck({kind:"email",...G.errToObj(i)})}url(i){return this._addCheck({kind:"url",...G.errToObj(i)})}emoji(i){return this._addCheck({kind:"emoji",...G.errToObj(i)})}uuid(i){return this._addCheck({kind:"uuid",...G.errToObj(i)})}nanoid(i){return this._addCheck({kind:"nanoid",...G.errToObj(i)})}cuid(i){return this._addCheck({kind:"cuid",...G.errToObj(i)})}cuid2(i){return this._addCheck({kind:"cuid2",...G.errToObj(i)})}ulid(i){return this._addCheck({kind:"ulid",...G.errToObj(i)})}base64(i){return this._addCheck({kind:"base64",...G.errToObj(i)})}base64url(i){return this._addCheck({kind:"base64url",...G.errToObj(i)})}jwt(i){return this._addCheck({kind:"jwt",...G.errToObj(i)})}ip(i){return this._addCheck({kind:"ip",...G.errToObj(i)})}cidr(i){return this._addCheck({kind:"cidr",...G.errToObj(i)})}datetime(i){return typeof i=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:i}):this._addCheck({kind:"datetime",precision:typeof i?.precision>"u"?null:i?.precision,offset:i?.offset??!1,local:i?.local??!1,...G.errToObj(i?.message)})}date(i){return this._addCheck({kind:"date",message:i})}time(i){return typeof i=="string"?this._addCheck({kind:"time",precision:null,message:i}):this._addCheck({kind:"time",precision:typeof i?.precision>"u"?null:i?.precision,...G.errToObj(i?.message)})}duration(i){return this._addCheck({kind:"duration",...G.errToObj(i)})}regex(i,r){return this._addCheck({kind:"regex",regex:i,...G.errToObj(r)})}includes(i,r){return this._addCheck({kind:"includes",value:i,position:r?.position,...G.errToObj(r?.message)})}startsWith(i,r){return this._addCheck({kind:"startsWith",value:i,...G.errToObj(r)})}endsWith(i,r){return this._addCheck({kind:"endsWith",value:i,...G.errToObj(r)})}min(i,r){return this._addCheck({kind:"min",value:i,...G.errToObj(r)})}max(i,r){return this._addCheck({kind:"max",value:i,...G.errToObj(r)})}length(i,r){return this._addCheck({kind:"length",value:i,...G.errToObj(r)})}nonempty(i){return this.min(1,G.errToObj(i))}trim(){return new ha({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new ha({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new ha({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(i=>i.kind==="datetime")}get isDate(){return!!this._def.checks.find(i=>i.kind==="date")}get isTime(){return!!this._def.checks.find(i=>i.kind==="time")}get isDuration(){return!!this._def.checks.find(i=>i.kind==="duration")}get isEmail(){return!!this._def.checks.find(i=>i.kind==="email")}get isURL(){return!!this._def.checks.find(i=>i.kind==="url")}get isEmoji(){return!!this._def.checks.find(i=>i.kind==="emoji")}get isUUID(){return!!this._def.checks.find(i=>i.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(i=>i.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(i=>i.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(i=>i.kind==="cuid2")}get isULID(){return!!this._def.checks.find(i=>i.kind==="ulid")}get isIP(){return!!this._def.checks.find(i=>i.kind==="ip")}get isCIDR(){return!!this._def.checks.find(i=>i.kind==="cidr")}get isBase64(){return!!this._def.checks.find(i=>i.kind==="base64")}get isBase64url(){return!!this._def.checks.find(i=>i.kind==="base64url")}get minLength(){let i=null;for(const r of this._def.checks)r.kind==="min"&&(i===null||r.value>i)&&(i=r.value);return i}get maxLength(){let i=null;for(const r of this._def.checks)r.kind==="max"&&(i===null||r.value<i)&&(i=r.value);return i}}ha.create=d=>new ha({checks:[],typeName:ue.ZodString,coerce:d?.coerce??!1,...re(d)});function Iy(d,i){const r=(d.toString().split(".")[1]||"").length,c=(i.toString().split(".")[1]||"").length,f=r>c?r:c,m=Number.parseInt(d.toFixed(f).replace(".","")),y=Number.parseInt(i.toFixed(f).replace(".",""));return m%y/10**f}class wl extends pe{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(i){if(this._def.coerce&&(i.data=Number(i.data)),this._getType(i)!==L.number){const m=this._getOrReturnCtx(i);return I(m,{code:Z.invalid_type,expected:L.number,received:m.parsedType}),le}let c;const f=new Ut;for(const m of this._def.checks)m.kind==="int"?Te.isInteger(i.data)||(c=this._getOrReturnCtx(i,c),I(c,{code:Z.invalid_type,expected:"integer",received:"float",message:m.message}),f.dirty()):m.kind==="min"?(m.inclusive?i.data<m.value:i.data<=m.value)&&(c=this._getOrReturnCtx(i,c),I(c,{code:Z.too_small,minimum:m.value,type:"number",inclusive:m.inclusive,exact:!1,message:m.message}),f.dirty()):m.kind==="max"?(m.inclusive?i.data>m.value:i.data>=m.value)&&(c=this._getOrReturnCtx(i,c),I(c,{code:Z.too_big,maximum:m.value,type:"number",inclusive:m.inclusive,exact:!1,message:m.message}),f.dirty()):m.kind==="multipleOf"?Iy(i.data,m.value)!==0&&(c=this._getOrReturnCtx(i,c),I(c,{code:Z.not_multiple_of,multipleOf:m.value,message:m.message}),f.dirty()):m.kind==="finite"?Number.isFinite(i.data)||(c=this._getOrReturnCtx(i,c),I(c,{code:Z.not_finite,message:m.message}),f.dirty()):Te.assertNever(m);return{status:f.value,value:i.data}}gte(i,r){return this.setLimit("min",i,!0,G.toString(r))}gt(i,r){return this.setLimit("min",i,!1,G.toString(r))}lte(i,r){return this.setLimit("max",i,!0,G.toString(r))}lt(i,r){return this.setLimit("max",i,!1,G.toString(r))}setLimit(i,r,c,f){return new wl({...this._def,checks:[...this._def.checks,{kind:i,value:r,inclusive:c,message:G.toString(f)}]})}_addCheck(i){return new wl({...this._def,checks:[...this._def.checks,i]})}int(i){return this._addCheck({kind:"int",message:G.toString(i)})}positive(i){return this._addCheck({kind:"min",value:0,inclusive:!1,message:G.toString(i)})}negative(i){return this._addCheck({kind:"max",value:0,inclusive:!1,message:G.toString(i)})}nonpositive(i){return this._addCheck({kind:"max",value:0,inclusive:!0,message:G.toString(i)})}nonnegative(i){return this._addCheck({kind:"min",value:0,inclusive:!0,message:G.toString(i)})}multipleOf(i,r){return this._addCheck({kind:"multipleOf",value:i,message:G.toString(r)})}finite(i){return this._addCheck({kind:"finite",message:G.toString(i)})}safe(i){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:G.toString(i)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:G.toString(i)})}get minValue(){let i=null;for(const r of this._def.checks)r.kind==="min"&&(i===null||r.value>i)&&(i=r.value);return i}get maxValue(){let i=null;for(const r of this._def.checks)r.kind==="max"&&(i===null||r.value<i)&&(i=r.value);return i}get isInt(){return!!this._def.checks.find(i=>i.kind==="int"||i.kind==="multipleOf"&&Te.isInteger(i.value))}get isFinite(){let i=null,r=null;for(const c of this._def.checks){if(c.kind==="finite"||c.kind==="int"||c.kind==="multipleOf")return!0;c.kind==="min"?(r===null||c.value>r)&&(r=c.value):c.kind==="max"&&(i===null||c.value<i)&&(i=c.value)}return Number.isFinite(r)&&Number.isFinite(i)}}wl.create=d=>new wl({checks:[],typeName:ue.ZodNumber,coerce:d?.coerce||!1,...re(d)});class Vu extends pe{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(i){if(this._def.coerce)try{i.data=BigInt(i.data)}catch{return this._getInvalidInput(i)}if(this._getType(i)!==L.bigint)return this._getInvalidInput(i);let c;const f=new Ut;for(const m of this._def.checks)m.kind==="min"?(m.inclusive?i.data<m.value:i.data<=m.value)&&(c=this._getOrReturnCtx(i,c),I(c,{code:Z.too_small,type:"bigint",minimum:m.value,inclusive:m.inclusive,message:m.message}),f.dirty()):m.kind==="max"?(m.inclusive?i.data>m.value:i.data>=m.value)&&(c=this._getOrReturnCtx(i,c),I(c,{code:Z.too_big,type:"bigint",maximum:m.value,inclusive:m.inclusive,message:m.message}),f.dirty()):m.kind==="multipleOf"?i.data%m.value!==BigInt(0)&&(c=this._getOrReturnCtx(i,c),I(c,{code:Z.not_multiple_of,multipleOf:m.value,message:m.message}),f.dirty()):Te.assertNever(m);return{status:f.value,value:i.data}}_getInvalidInput(i){const r=this._getOrReturnCtx(i);return I(r,{code:Z.invalid_type,expected:L.bigint,received:r.parsedType}),le}gte(i,r){return this.setLimit("min",i,!0,G.toString(r))}gt(i,r){return this.setLimit("min",i,!1,G.toString(r))}lte(i,r){return this.setLimit("max",i,!0,G.toString(r))}lt(i,r){return this.setLimit("max",i,!1,G.toString(r))}setLimit(i,r,c,f){return new Vu({...this._def,checks:[...this._def.checks,{kind:i,value:r,inclusive:c,message:G.toString(f)}]})}_addCheck(i){return new Vu({...this._def,checks:[...this._def.checks,i]})}positive(i){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:G.toString(i)})}negative(i){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:G.toString(i)})}nonpositive(i){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:G.toString(i)})}nonnegative(i){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:G.toString(i)})}multipleOf(i,r){return this._addCheck({kind:"multipleOf",value:i,message:G.toString(r)})}get minValue(){let i=null;for(const r of this._def.checks)r.kind==="min"&&(i===null||r.value>i)&&(i=r.value);return i}get maxValue(){let i=null;for(const r of this._def.checks)r.kind==="max"&&(i===null||r.value<i)&&(i=r.value);return i}}Vu.create=d=>new Vu({checks:[],typeName:ue.ZodBigInt,coerce:d?.coerce??!1,...re(d)});class vh extends pe{_parse(i){if(this._def.coerce&&(i.data=!!i.data),this._getType(i)!==L.boolean){const c=this._getOrReturnCtx(i);return I(c,{code:Z.invalid_type,expected:L.boolean,received:c.parsedType}),le}return kt(i.data)}}vh.create=d=>new vh({typeName:ue.ZodBoolean,coerce:d?.coerce||!1,...re(d)});class Es extends pe{_parse(i){if(this._def.coerce&&(i.data=new Date(i.data)),this._getType(i)!==L.date){const m=this._getOrReturnCtx(i);return I(m,{code:Z.invalid_type,expected:L.date,received:m.parsedType}),le}if(Number.isNaN(i.data.getTime())){const m=this._getOrReturnCtx(i);return I(m,{code:Z.invalid_date}),le}const c=new Ut;let f;for(const m of this._def.checks)m.kind==="min"?i.data.getTime()<m.value&&(f=this._getOrReturnCtx(i,f),I(f,{code:Z.too_small,message:m.message,inclusive:!0,exact:!1,minimum:m.value,type:"date"}),c.dirty()):m.kind==="max"?i.data.getTime()>m.value&&(f=this._getOrReturnCtx(i,f),I(f,{code:Z.too_big,message:m.message,inclusive:!0,exact:!1,maximum:m.value,type:"date"}),c.dirty()):Te.assertNever(m);return{status:c.value,value:new Date(i.data.getTime())}}_addCheck(i){return new Es({...this._def,checks:[...this._def.checks,i]})}min(i,r){return this._addCheck({kind:"min",value:i.getTime(),message:G.toString(r)})}max(i,r){return this._addCheck({kind:"max",value:i.getTime(),message:G.toString(r)})}get minDate(){let i=null;for(const r of this._def.checks)r.kind==="min"&&(i===null||r.value>i)&&(i=r.value);return i!=null?new Date(i):null}get maxDate(){let i=null;for(const r of this._def.checks)r.kind==="max"&&(i===null||r.value<i)&&(i=r.value);return i!=null?new Date(i):null}}Es.create=d=>new Es({checks:[],coerce:d?.coerce||!1,typeName:ue.ZodDate,...re(d)});class yh extends pe{_parse(i){if(this._getType(i)!==L.symbol){const c=this._getOrReturnCtx(i);return I(c,{code:Z.invalid_type,expected:L.symbol,received:c.parsedType}),le}return kt(i.data)}}yh.create=d=>new yh({typeName:ue.ZodSymbol,...re(d)});class gh extends pe{_parse(i){if(this._getType(i)!==L.undefined){const c=this._getOrReturnCtx(i);return I(c,{code:Z.invalid_type,expected:L.undefined,received:c.parsedType}),le}return kt(i.data)}}gh.create=d=>new gh({typeName:ue.ZodUndefined,...re(d)});class ph extends pe{_parse(i){if(this._getType(i)!==L.null){const c=this._getOrReturnCtx(i);return I(c,{code:Z.invalid_type,expected:L.null,received:c.parsedType}),le}return kt(i.data)}}ph.create=d=>new ph({typeName:ue.ZodNull,...re(d)});class bh extends pe{constructor(){super(...arguments),this._any=!0}_parse(i){return kt(i.data)}}bh.create=d=>new bh({typeName:ue.ZodAny,...re(d)});class _h extends pe{constructor(){super(...arguments),this._unknown=!0}_parse(i){return kt(i.data)}}_h.create=d=>new _h({typeName:ue.ZodUnknown,...re(d)});class pa extends pe{_parse(i){const r=this._getOrReturnCtx(i);return I(r,{code:Z.invalid_type,expected:L.never,received:r.parsedType}),le}}pa.create=d=>new pa({typeName:ue.ZodNever,...re(d)});class Th extends pe{_parse(i){if(this._getType(i)!==L.undefined){const c=this._getOrReturnCtx(i);return I(c,{code:Z.invalid_type,expected:L.void,received:c.parsedType}),le}return kt(i.data)}}Th.create=d=>new Th({typeName:ue.ZodVoid,...re(d)});class bn extends pe{_parse(i){const{ctx:r,status:c}=this._processInputParams(i),f=this._def;if(r.parsedType!==L.array)return I(r,{code:Z.invalid_type,expected:L.array,received:r.parsedType}),le;if(f.exactLength!==null){const y=r.data.length>f.exactLength.value,A=r.data.length<f.exactLength.value;(y||A)&&(I(r,{code:y?Z.too_big:Z.too_small,minimum:A?f.exactLength.value:void 0,maximum:y?f.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:f.exactLength.message}),c.dirty())}if(f.minLength!==null&&r.data.length<f.minLength.value&&(I(r,{code:Z.too_small,minimum:f.minLength.value,type:"array",inclusive:!0,exact:!1,message:f.minLength.message}),c.dirty()),f.maxLength!==null&&r.data.length>f.maxLength.value&&(I(r,{code:Z.too_big,maximum:f.maxLength.value,type:"array",inclusive:!0,exact:!1,message:f.maxLength.message}),c.dirty()),r.common.async)return Promise.all([...r.data].map((y,A)=>f.type._parseAsync(new ga(r,y,r.path,A)))).then(y=>Ut.mergeArray(c,y));const m=[...r.data].map((y,A)=>f.type._parseSync(new ga(r,y,r.path,A)));return Ut.mergeArray(c,m)}get element(){return this._def.type}min(i,r){return new bn({...this._def,minLength:{value:i,message:G.toString(r)}})}max(i,r){return new bn({...this._def,maxLength:{value:i,message:G.toString(r)}})}length(i,r){return new bn({...this._def,exactLength:{value:i,message:G.toString(r)}})}nonempty(i){return this.min(1,i)}}bn.create=(d,i)=>new bn({type:d,minLength:null,maxLength:null,exactLength:null,typeName:ue.ZodArray,...re(i)});function Yl(d){if(d instanceof ke){const i={};for(const r in d.shape){const c=d.shape[r];i[r]=va.create(Yl(c))}return new ke({...d._def,shape:()=>i})}else return d instanceof bn?new bn({...d._def,type:Yl(d.element)}):d instanceof va?va.create(Yl(d.unwrap())):d instanceof Ll?Ll.create(Yl(d.unwrap())):d instanceof La?La.create(d.items.map(i=>Yl(i))):d}class ke extends pe{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const i=this._def.shape(),r=Te.objectKeys(i);return this._cached={shape:i,keys:r},this._cached}_parse(i){if(this._getType(i)!==L.object){const R=this._getOrReturnCtx(i);return I(R,{code:Z.invalid_type,expected:L.object,received:R.parsedType}),le}const{status:c,ctx:f}=this._processInputParams(i),{shape:m,keys:y}=this._getCached(),A=[];if(!(this._def.catchall instanceof pa&&this._def.unknownKeys==="strip"))for(const R in f.data)y.includes(R)||A.push(R);const O=[];for(const R of y){const C=m[R],p=f.data[R];O.push({key:{status:"valid",value:R},value:C._parse(new ga(f,p,f.path,R)),alwaysSet:R in f.data})}if(this._def.catchall instanceof pa){const R=this._def.unknownKeys;if(R==="passthrough")for(const C of A)O.push({key:{status:"valid",value:C},value:{status:"valid",value:f.data[C]}});else if(R==="strict")A.length>0&&(I(f,{code:Z.unrecognized_keys,keys:A}),c.dirty());else if(R!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const R=this._def.catchall;for(const C of A){const p=f.data[C];O.push({key:{status:"valid",value:C},value:R._parse(new ga(f,p,f.path,C)),alwaysSet:C in f.data})}}return f.common.async?Promise.resolve().then(async()=>{const R=[];for(const C of O){const p=await C.key,z=await C.value;R.push({key:p,value:z,alwaysSet:C.alwaysSet})}return R}).then(R=>Ut.mergeObjectSync(c,R)):Ut.mergeObjectSync(c,O)}get shape(){return this._def.shape()}strict(i){return G.errToObj,new ke({...this._def,unknownKeys:"strict",...i!==void 0?{errorMap:(r,c)=>{const f=this._def.errorMap?.(r,c).message??c.defaultError;return r.code==="unrecognized_keys"?{message:G.errToObj(i).message??f}:{message:f}}}:{}})}strip(){return new ke({...this._def,unknownKeys:"strip"})}passthrough(){return new ke({...this._def,unknownKeys:"passthrough"})}extend(i){return new ke({...this._def,shape:()=>({...this._def.shape(),...i})})}merge(i){return new ke({unknownKeys:i._def.unknownKeys,catchall:i._def.catchall,shape:()=>({...this._def.shape(),...i._def.shape()}),typeName:ue.ZodObject})}setKey(i,r){return this.augment({[i]:r})}catchall(i){return new ke({...this._def,catchall:i})}pick(i){const r={};for(const c of Te.objectKeys(i))i[c]&&this.shape[c]&&(r[c]=this.shape[c]);return new ke({...this._def,shape:()=>r})}omit(i){const r={};for(const c of Te.objectKeys(this.shape))i[c]||(r[c]=this.shape[c]);return new ke({...this._def,shape:()=>r})}deepPartial(){return Yl(this)}partial(i){const r={};for(const c of Te.objectKeys(this.shape)){const f=this.shape[c];i&&!i[c]?r[c]=f:r[c]=f.optional()}return new ke({...this._def,shape:()=>r})}required(i){const r={};for(const c of Te.objectKeys(this.shape))if(i&&!i[c])r[c]=this.shape[c];else{let m=this.shape[c];for(;m instanceof va;)m=m._def.innerType;r[c]=m}return new ke({...this._def,shape:()=>r})}keyof(){return zh(Te.objectKeys(this.shape))}}ke.create=(d,i)=>new ke({shape:()=>d,unknownKeys:"strip",catchall:pa.create(),typeName:ue.ZodObject,...re(i)});ke.strictCreate=(d,i)=>new ke({shape:()=>d,unknownKeys:"strict",catchall:pa.create(),typeName:ue.ZodObject,...re(i)});ke.lazycreate=(d,i)=>new ke({shape:d,unknownKeys:"strip",catchall:pa.create(),typeName:ue.ZodObject,...re(i)});class xs extends pe{_parse(i){const{ctx:r}=this._processInputParams(i),c=this._def.options;function f(m){for(const A of m)if(A.result.status==="valid")return A.result;for(const A of m)if(A.result.status==="dirty")return r.common.issues.push(...A.ctx.common.issues),A.result;const y=m.map(A=>new Un(A.ctx.common.issues));return I(r,{code:Z.invalid_union,unionErrors:y}),le}if(r.common.async)return Promise.all(c.map(async m=>{const y={...r,common:{...r.common,issues:[]},parent:null};return{result:await m._parseAsync({data:r.data,path:r.path,parent:y}),ctx:y}})).then(f);{let m;const y=[];for(const O of c){const R={...r,common:{...r.common,issues:[]},parent:null},C=O._parseSync({data:r.data,path:r.path,parent:R});if(C.status==="valid")return C;C.status==="dirty"&&!m&&(m={result:C,ctx:R}),R.common.issues.length&&y.push(R.common.issues)}if(m)return r.common.issues.push(...m.ctx.common.issues),m.result;const A=y.map(O=>new Un(O));return I(r,{code:Z.invalid_union,unionErrors:A}),le}}get options(){return this._def.options}}xs.create=(d,i)=>new xs({options:d,typeName:ue.ZodUnion,...re(i)});function _d(d,i){const r=ma(d),c=ma(i);if(d===i)return{valid:!0,data:d};if(r===L.object&&c===L.object){const f=Te.objectKeys(i),m=Te.objectKeys(d).filter(A=>f.indexOf(A)!==-1),y={...d,...i};for(const A of m){const O=_d(d[A],i[A]);if(!O.valid)return{valid:!1};y[A]=O.data}return{valid:!0,data:y}}else if(r===L.array&&c===L.array){if(d.length!==i.length)return{valid:!1};const f=[];for(let m=0;m<d.length;m++){const y=d[m],A=i[m],O=_d(y,A);if(!O.valid)return{valid:!1};f.push(O.data)}return{valid:!0,data:f}}else return r===L.date&&c===L.date&&+d==+i?{valid:!0,data:d}:{valid:!1}}class Ns extends pe{_parse(i){const{status:r,ctx:c}=this._processInputParams(i),f=(m,y)=>{if(oh(m)||oh(y))return le;const A=_d(m.value,y.value);return A.valid?((mh(m)||mh(y))&&r.dirty(),{status:r.value,value:A.data}):(I(c,{code:Z.invalid_intersection_types}),le)};return c.common.async?Promise.all([this._def.left._parseAsync({data:c.data,path:c.path,parent:c}),this._def.right._parseAsync({data:c.data,path:c.path,parent:c})]).then(([m,y])=>f(m,y)):f(this._def.left._parseSync({data:c.data,path:c.path,parent:c}),this._def.right._parseSync({data:c.data,path:c.path,parent:c}))}}Ns.create=(d,i,r)=>new Ns({left:d,right:i,typeName:ue.ZodIntersection,...re(r)});class La extends pe{_parse(i){const{status:r,ctx:c}=this._processInputParams(i);if(c.parsedType!==L.array)return I(c,{code:Z.invalid_type,expected:L.array,received:c.parsedType}),le;if(c.data.length<this._def.items.length)return I(c,{code:Z.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),le;!this._def.rest&&c.data.length>this._def.items.length&&(I(c,{code:Z.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),r.dirty());const m=[...c.data].map((y,A)=>{const O=this._def.items[A]||this._def.rest;return O?O._parse(new ga(c,y,c.path,A)):null}).filter(y=>!!y);return c.common.async?Promise.all(m).then(y=>Ut.mergeArray(r,y)):Ut.mergeArray(r,m)}get items(){return this._def.items}rest(i){return new La({...this._def,rest:i})}}La.create=(d,i)=>{if(!Array.isArray(d))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new La({items:d,typeName:ue.ZodTuple,rest:null,...re(i)})};class Ah extends pe{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(i){const{status:r,ctx:c}=this._processInputParams(i);if(c.parsedType!==L.map)return I(c,{code:Z.invalid_type,expected:L.map,received:c.parsedType}),le;const f=this._def.keyType,m=this._def.valueType,y=[...c.data.entries()].map(([A,O],R)=>({key:f._parse(new ga(c,A,c.path,[R,"key"])),value:m._parse(new ga(c,O,c.path,[R,"value"]))}));if(c.common.async){const A=new Map;return Promise.resolve().then(async()=>{for(const O of y){const R=await O.key,C=await O.value;if(R.status==="aborted"||C.status==="aborted")return le;(R.status==="dirty"||C.status==="dirty")&&r.dirty(),A.set(R.value,C.value)}return{status:r.value,value:A}})}else{const A=new Map;for(const O of y){const R=O.key,C=O.value;if(R.status==="aborted"||C.status==="aborted")return le;(R.status==="dirty"||C.status==="dirty")&&r.dirty(),A.set(R.value,C.value)}return{status:r.value,value:A}}}}Ah.create=(d,i,r)=>new Ah({valueType:i,keyType:d,typeName:ue.ZodMap,...re(r)});class Bu extends pe{_parse(i){const{status:r,ctx:c}=this._processInputParams(i);if(c.parsedType!==L.set)return I(c,{code:Z.invalid_type,expected:L.set,received:c.parsedType}),le;const f=this._def;f.minSize!==null&&c.data.size<f.minSize.value&&(I(c,{code:Z.too_small,minimum:f.minSize.value,type:"set",inclusive:!0,exact:!1,message:f.minSize.message}),r.dirty()),f.maxSize!==null&&c.data.size>f.maxSize.value&&(I(c,{code:Z.too_big,maximum:f.maxSize.value,type:"set",inclusive:!0,exact:!1,message:f.maxSize.message}),r.dirty());const m=this._def.valueType;function y(O){const R=new Set;for(const C of O){if(C.status==="aborted")return le;C.status==="dirty"&&r.dirty(),R.add(C.value)}return{status:r.value,value:R}}const A=[...c.data.values()].map((O,R)=>m._parse(new ga(c,O,c.path,R)));return c.common.async?Promise.all(A).then(O=>y(O)):y(A)}min(i,r){return new Bu({...this._def,minSize:{value:i,message:G.toString(r)}})}max(i,r){return new Bu({...this._def,maxSize:{value:i,message:G.toString(r)}})}size(i,r){return this.min(i,r).max(i,r)}nonempty(i){return this.min(1,i)}}Bu.create=(d,i)=>new Bu({valueType:d,minSize:null,maxSize:null,typeName:ue.ZodSet,...re(i)});class Sh extends pe{get schema(){return this._def.getter()}_parse(i){const{ctx:r}=this._processInputParams(i);return this._def.getter()._parse({data:r.data,path:r.path,parent:r})}}Sh.create=(d,i)=>new Sh({getter:d,typeName:ue.ZodLazy,...re(i)});class Td extends pe{_parse(i){if(i.data!==this._def.value){const r=this._getOrReturnCtx(i);return I(r,{received:r.data,code:Z.invalid_literal,expected:this._def.value}),le}return{status:"valid",value:i.data}}get value(){return this._def.value}}Td.create=(d,i)=>new Td({value:d,typeName:ue.ZodLiteral,...re(i)});function zh(d,i){return new Vl({values:d,typeName:ue.ZodEnum,...re(i)})}class Vl extends pe{_parse(i){if(typeof i.data!="string"){const r=this._getOrReturnCtx(i),c=this._def.values;return I(r,{expected:Te.joinValues(c),received:r.parsedType,code:Z.invalid_type}),le}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(i.data)){const r=this._getOrReturnCtx(i),c=this._def.values;return I(r,{received:r.data,code:Z.invalid_enum_value,options:c}),le}return kt(i.data)}get options(){return this._def.values}get enum(){const i={};for(const r of this._def.values)i[r]=r;return i}get Values(){const i={};for(const r of this._def.values)i[r]=r;return i}get Enum(){const i={};for(const r of this._def.values)i[r]=r;return i}extract(i,r=this._def){return Vl.create(i,{...this._def,...r})}exclude(i,r=this._def){return Vl.create(this.options.filter(c=>!i.includes(c)),{...this._def,...r})}}Vl.create=zh;class Eh extends pe{_parse(i){const r=Te.getValidEnumValues(this._def.values),c=this._getOrReturnCtx(i);if(c.parsedType!==L.string&&c.parsedType!==L.number){const f=Te.objectValues(r);return I(c,{expected:Te.joinValues(f),received:c.parsedType,code:Z.invalid_type}),le}if(this._cache||(this._cache=new Set(Te.getValidEnumValues(this._def.values))),!this._cache.has(i.data)){const f=Te.objectValues(r);return I(c,{received:c.data,code:Z.invalid_enum_value,options:f}),le}return kt(i.data)}get enum(){return this._def.values}}Eh.create=(d,i)=>new Eh({values:d,typeName:ue.ZodNativeEnum,...re(i)});class Os extends pe{unwrap(){return this._def.type}_parse(i){const{ctx:r}=this._processInputParams(i);if(r.parsedType!==L.promise&&r.common.async===!1)return I(r,{code:Z.invalid_type,expected:L.promise,received:r.parsedType}),le;const c=r.parsedType===L.promise?r.data:Promise.resolve(r.data);return kt(c.then(f=>this._def.type.parseAsync(f,{path:r.path,errorMap:r.common.contextualErrorMap})))}}Os.create=(d,i)=>new Os({type:d,typeName:ue.ZodPromise,...re(i)});class Bl extends pe{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===ue.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(i){const{status:r,ctx:c}=this._processInputParams(i),f=this._def.effect||null,m={addIssue:y=>{I(c,y),y.fatal?r.abort():r.dirty()},get path(){return c.path}};if(m.addIssue=m.addIssue.bind(m),f.type==="preprocess"){const y=f.transform(c.data,m);if(c.common.async)return Promise.resolve(y).then(async A=>{if(r.value==="aborted")return le;const O=await this._def.schema._parseAsync({data:A,path:c.path,parent:c});return O.status==="aborted"?le:O.status==="dirty"||r.value==="dirty"?wu(O.value):O});{if(r.value==="aborted")return le;const A=this._def.schema._parseSync({data:y,path:c.path,parent:c});return A.status==="aborted"?le:A.status==="dirty"||r.value==="dirty"?wu(A.value):A}}if(f.type==="refinement"){const y=A=>{const O=f.refinement(A,m);if(c.common.async)return Promise.resolve(O);if(O instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return A};if(c.common.async===!1){const A=this._def.schema._parseSync({data:c.data,path:c.path,parent:c});return A.status==="aborted"?le:(A.status==="dirty"&&r.dirty(),y(A.value),{status:r.value,value:A.value})}else return this._def.schema._parseAsync({data:c.data,path:c.path,parent:c}).then(A=>A.status==="aborted"?le:(A.status==="dirty"&&r.dirty(),y(A.value).then(()=>({status:r.value,value:A.value}))))}if(f.type==="transform")if(c.common.async===!1){const y=this._def.schema._parseSync({data:c.data,path:c.path,parent:c});if(!Il(y))return le;const A=f.transform(y.value,m);if(A instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:r.value,value:A}}else return this._def.schema._parseAsync({data:c.data,path:c.path,parent:c}).then(y=>Il(y)?Promise.resolve(f.transform(y.value,m)).then(A=>({status:r.value,value:A})):le);Te.assertNever(f)}}Bl.create=(d,i,r)=>new Bl({schema:d,typeName:ue.ZodEffects,effect:i,...re(r)});Bl.createWithPreprocess=(d,i,r)=>new Bl({schema:i,effect:{type:"preprocess",transform:d},typeName:ue.ZodEffects,...re(r)});class va extends pe{_parse(i){return this._getType(i)===L.undefined?kt(void 0):this._def.innerType._parse(i)}unwrap(){return this._def.innerType}}va.create=(d,i)=>new va({innerType:d,typeName:ue.ZodOptional,...re(i)});class Ll extends pe{_parse(i){return this._getType(i)===L.null?kt(null):this._def.innerType._parse(i)}unwrap(){return this._def.innerType}}Ll.create=(d,i)=>new Ll({innerType:d,typeName:ue.ZodNullable,...re(i)});class Ad extends pe{_parse(i){const{ctx:r}=this._processInputParams(i);let c=r.data;return r.parsedType===L.undefined&&(c=this._def.defaultValue()),this._def.innerType._parse({data:c,path:r.path,parent:r})}removeDefault(){return this._def.innerType}}Ad.create=(d,i)=>new Ad({innerType:d,typeName:ue.ZodDefault,defaultValue:typeof i.default=="function"?i.default:()=>i.default,...re(i)});class Sd extends pe{_parse(i){const{ctx:r}=this._processInputParams(i),c={...r,common:{...r.common,issues:[]}},f=this._def.innerType._parse({data:c.data,path:c.path,parent:{...c}});return Ss(f)?f.then(m=>({status:"valid",value:m.status==="valid"?m.value:this._def.catchValue({get error(){return new Un(c.common.issues)},input:c.data})})):{status:"valid",value:f.status==="valid"?f.value:this._def.catchValue({get error(){return new Un(c.common.issues)},input:c.data})}}removeCatch(){return this._def.innerType}}Sd.create=(d,i)=>new Sd({innerType:d,typeName:ue.ZodCatch,catchValue:typeof i.catch=="function"?i.catch:()=>i.catch,...re(i)});class xh extends pe{_parse(i){if(this._getType(i)!==L.nan){const c=this._getOrReturnCtx(i);return I(c,{code:Z.invalid_type,expected:L.nan,received:c.parsedType}),le}return{status:"valid",value:i.data}}}xh.create=d=>new xh({typeName:ue.ZodNaN,...re(d)});class wy extends pe{_parse(i){const{ctx:r}=this._processInputParams(i),c=r.data;return this._def.type._parse({data:c,path:r.path,parent:r})}unwrap(){return this._def.type}}class jd extends pe{_parse(i){const{status:r,ctx:c}=this._processInputParams(i);if(c.common.async)return(async()=>{const m=await this._def.in._parseAsync({data:c.data,path:c.path,parent:c});return m.status==="aborted"?le:m.status==="dirty"?(r.dirty(),wu(m.value)):this._def.out._parseAsync({data:m.value,path:c.path,parent:c})})();{const f=this._def.in._parseSync({data:c.data,path:c.path,parent:c});return f.status==="aborted"?le:f.status==="dirty"?(r.dirty(),{status:"dirty",value:f.value}):this._def.out._parseSync({data:f.value,path:c.path,parent:c})}}static create(i,r){return new jd({in:i,out:r,typeName:ue.ZodPipeline})}}class Ed extends pe{_parse(i){const r=this._def.innerType._parse(i),c=f=>(Il(f)&&(f.value=Object.freeze(f.value)),f);return Ss(r)?r.then(f=>c(f)):c(r)}unwrap(){return this._def.innerType}}Ed.create=(d,i)=>new Ed({innerType:d,typeName:ue.ZodReadonly,...re(i)});var ue;(function(d){d.ZodString="ZodString",d.ZodNumber="ZodNumber",d.ZodNaN="ZodNaN",d.ZodBigInt="ZodBigInt",d.ZodBoolean="ZodBoolean",d.ZodDate="ZodDate",d.ZodSymbol="ZodSymbol",d.ZodUndefined="ZodUndefined",d.ZodNull="ZodNull",d.ZodAny="ZodAny",d.ZodUnknown="ZodUnknown",d.ZodNever="ZodNever",d.ZodVoid="ZodVoid",d.ZodArray="ZodArray",d.ZodObject="ZodObject",d.ZodUnion="ZodUnion",d.ZodDiscriminatedUnion="ZodDiscriminatedUnion",d.ZodIntersection="ZodIntersection",d.ZodTuple="ZodTuple",d.ZodRecord="ZodRecord",d.ZodMap="ZodMap",d.ZodSet="ZodSet",d.ZodFunction="ZodFunction",d.ZodLazy="ZodLazy",d.ZodLiteral="ZodLiteral",d.ZodEnum="ZodEnum",d.ZodEffects="ZodEffects",d.ZodNativeEnum="ZodNativeEnum",d.ZodOptional="ZodOptional",d.ZodNullable="ZodNullable",d.ZodDefault="ZodDefault",d.ZodCatch="ZodCatch",d.ZodPromise="ZodPromise",d.ZodBranded="ZodBranded",d.ZodPipeline="ZodPipeline",d.ZodReadonly="ZodReadonly"})(ue||(ue={}));const ya=ha.create,Vy=wl.create;pa.create;const Ts=bn.create,Ul=ke.create;xs.create;Ns.create;La.create;const By=Td.create,Ms=Vl.create;Os.create;va.create;Ll.create;const Ly="echolock.evidence/v1",ot={maxManifestBytes:512*1024,maxRecordsPerManifest:2e3,maxRequirementsPerRecord:50,maxJsonDepth:12,maxStringLength:512,maxWarningsPerManifest:100,maxAttachmentsPerScan:200,maxTotalRecordsPerScan:2e4,maxRequirementsPerScan:1e3,futureSkewMs:300*1e3},Ch=/^[A-Z][A-Z0-9_]{0,9}-[1-9][0-9]{0,8}$/,Dh=/^[0-9a-f]{40}$/,Nh=/^sha256:[0-9a-f]{64}$/,Gy=/^[A-Za-z0-9._:/@+-]{1,200}$/,Qy=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?Z$/,Zl=ya().max(ot.maxStringLength),As=ya().regex(Gy,"invalid identifier characters or length"),xd=ya().regex(Qy,"timestamp must be RFC 3339 UTC with Z suffix").refine(d=>!Number.isNaN(Date.parse(d)),"unparseable timestamp"),Xy=Ms(["passed","failed","error","skipped"]),Ky=Ms(["ci-run","local-run","manual","unknown"]),ky=Ms(["declared","authenticated","unknown"]),Jy=Ms(["controlled-test","ci","unspecified"]),$y=Ul({evidenceId:As,testId:ya().min(1).max(ot.maxStringLength),result:Xy,executedAt:xd,requirements:Ts(ya().regex(Ch,"requirement must be a Jira issue key")).max(ot.maxRequirementsPerRecord),durationMs:Vy().int().nonnegative().max(864e5).optional()}).strict(),Fy=Ul({schemaVersion:By(Ly),manifestId:As,environment:Jy,producer:Ul({namespace:As.nullable().optional(),tool:Zl.optional(),toolVersion:Zl.optional()}).strict(),execution:Ul({id:As.nullable().optional(),originType:Ky,provenanceStatus:ky,startedAt:xd,finishedAt:xd}).strict(),subject:Ul({repository:Zl.optional(),revision:ya().regex(Dh,"revision must be a full 40-hex git SHA").nullable(),artifactDigest:ya().regex(Nh).nullable().optional()}).strict(),sourceArtifact:Ul({name:Zl,digest:ya().regex(Nh)}).strict().nullable().optional(),records:Ts($y).min(1).max(ot.maxRecordsPerManifest),parserWarnings:Ts(Zl).max(ot.maxWarningsPerManifest).default([]),limitations:Ts(Zl).max(ot.maxWarningsPerManifest).default([])}).strict(),Wy=new Set(["__proto__","constructor","prototype"]);function Py(d){try{let i=new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!1}).decode(d);return i.charCodeAt(0)===65279&&(i=i.slice(1)),{ok:!0,value:i}}catch{return{ok:!1,error:"attachment is not valid UTF-8"}}}function eg(d){let i=0,r=0,c=!1;for(let f=0;f<d.length;f++){const m=d.charCodeAt(f);if(c){m===92?f++:m===34&&(c=!1);continue}m===34?c=!0:m===123||m===91?(i++,i>r&&(r=i)):(m===125||m===93)&&i--}return r}function tg(d,i){if(eg(d)>i)return{ok:!1,error:`JSON nesting deeper than ${i}`};try{return{ok:!0,value:JSON.parse(d,function(f,m){if(Wy.has(f))throw new Error(`forbidden key "${f}"`);return m})}}catch(r){const c=r instanceof Error?r.message:"invalid JSON";return{ok:!1,error:c.startsWith("forbidden key")?c:"invalid JSON"}}}function ng(d){if(d.byteLength>ot.maxManifestBytes)return{ok:!1,error:`manifest exceeds ${ot.maxManifestBytes} bytes`};const i=Py(d);if(!i.ok)return i;const r=tg(i.value,ot.maxJsonDepth);if(!r.ok)return r;const c=Fy.safeParse(r.value);if(!c.success){const f=c.error.issues[0];return{ok:!1,error:`schema violation at ${f?.path.join(".")||"(root)"}: ${f?.message??"invalid"}`.slice(0,300)}}return{ok:!0,value:c.data}}const ag="0.1.0",lg={id:"positive-evidence/v1",description:"A requirement is supported when at least one usable evidence unit references it. Usable = passed, at the target revision, with a resolved recorded origin and consistent metadata."};class bs extends Error{constructor(i,r){super(r),this.code=i,this.name="EngineInputError"}code}const nn=(d,i)=>d<i?-1:d>i?1:0,ft=d=>[...new Set(d)].sort(nn),ug={SCAN_INCOMPLETE:"critical",PROVENANCE_CONFLICT:"critical",CONTRADICTORY_METADATA:"critical",RESULT_CONFLICT:"critical",FAILED_EVIDENCE:"critical",CRITICAL_ORIGIN:"warning",SINGLE_ORIGIN_DEPENDENCY:"warning",STALE_EVIDENCE:"warning",UNRESOLVED_PROVENANCE:"warning",INVALID_MANIFEST:"warning",NO_EVIDENCE:"warning",REVISION_UNCHECKED:"warning",AUTHENTICATION_CLAIM_UNVERIFIED:"warning",UNMAPPED_REQUIREMENT:"warning",DUPLICATE_ARTIFACT:"info",SHARED_ORIGIN_ARTIFACTS:"info"},Oh={critical:0,warning:1,info:2};function nt(d,i,r,c){const f={code:d,severity:ug[d],target:i,message:r};return c&&c.length&&(f.related=ft(c)),f}function ig(d){if(Number.isNaN(Date.parse(d.evaluatedAt)))throw new bs("INVALID_EVALUATED_AT","evaluatedAt must be an ISO timestamp");if(d.targetRevision!==null&&!Dh.test(d.targetRevision))throw new bs("INVALID_TARGET_REVISION","targetRevision must be a full 40-hex git SHA or null");if(d.requirements.length>ot.maxRequirementsPerScan)throw new bs("TOO_MANY_REQUIREMENTS",`at most ${ot.maxRequirementsPerScan} requirements per scan`);for(const i of d.requirements)if(!Ch.test(i.key))throw new bs("INVALID_REQUIREMENT_KEY","invalid requirement key")}function sg(d,i){const r=[],c=Date.parse(d.execution.startedAt),f=Date.parse(d.execution.finishedAt),m=i+ot.futureSkewMs;f<c&&r.push("execution finished before it started"),(c>m||f>m)&&r.push("execution timestamp is in the future");const y=new Set,A=new Map;for(const O of d.records){const R=Date.parse(O.executedAt);R>m&&r.push(`record ${O.evidenceId} executedAt is in the future`),(R<c||R>f)&&r.push(`record ${O.evidenceId} executedAt is outside the execution window`),y.has(O.evidenceId)&&r.push(`duplicate evidenceId ${O.evidenceId}`),y.add(O.evidenceId);const C=A.get(O.testId);C!==void 0&&C!==O.result&&r.push(`test ${O.testId} has conflicting results in one manifest`),A.set(O.testId,O.result)}return ft(r)}function cg(d,i){ig(d);const r=[],c=Date.parse(d.evaluatedAt),f=ft(d.requirements.map(D=>D.key)),m=new Set(f);let y=d.access.complete;const A=[...d.attachments].sort((D,ae)=>nn(`${D.issueKey}/${D.attachmentId}`,`${ae.issueKey}/${ae.attachmentId}`));A.length>ot.maxAttachmentsPerScan&&(y=!1);const O=new Map,R=[];let C=0,p=0,z=0;for(const D of A.slice(0,ot.maxAttachmentsPerScan)){const ae=`${D.issueKey}/${D.attachmentId}`;if(D.fetchStatus==="too_large"||D.bytes&&D.bytes.byteLength>ot.maxManifestBytes){C++,r.push(nt("INVALID_MANIFEST",`att:${ae}`,`Attachment ${ae} exceeds the ${ot.maxManifestBytes}-byte manifest limit and was not evaluated.`));continue}if(D.fetchStatus!=="ok"||!D.bytes){y=!1;continue}const V=`sha256:${i.sha256Hex(D.bytes)}`,U=O.get(V);if(U){p++,r.push(nt("DUPLICATE_ARTIFACT",`att:${ae}`,`Attachment ${ae} is a byte-identical copy of ${U}; it adds no evidence.`,[`att:${U}`]));continue}O.set(V,ae);const Re=ng(D.bytes);if(!Re.ok){C++,r.push(nt("INVALID_MANIFEST",`att:${ae}`,`Attachment ${ae} was rejected: ${Re.error}.`));continue}const He=Re.value;if(z+He.records.length>ot.maxTotalRecordsPerScan){y=!1;continue}z+=He.records.length;const mt=He.producer.namespace??null,Le=He.execution.id??null,Je=!mt||!Le||He.execution.provenanceStatus==="unknown",bt=Je?null:`${mt}#${Le}`;R.push({ref:ae,manifest:He,declaredOrigin:bt,originKeys:bt?[bt]:[],contradictions:sg(He,c),claimedAuthenticated:He.execution.provenanceStatus==="authenticated",unresolved:Je})}const X=new Map;for(const D of R){const ae=D.manifest.sourceArtifact?.digest;if(!ae)continue;const V=X.get(ae)??[];V.push(D),X.set(ae,V)}for(const[D,ae]of[...X.entries()].sort((V,U)=>nn(V[0],U[0]))){const V=ft(ae.flatMap(U=>U.declaredOrigin?[U.declaredOrigin]:[]));if(!(V.length<2)){for(const U of ae)U.declaredOrigin&&(U.originKeys=V);r.push(nt("PROVENANCE_CONFLICT",`digest:${D}`,`Source artifact ${D.slice(0,19)}… is claimed by ${V.length} different origins. Its evidence is counted once and is lost if any claimed origin is withdrawn.`,[...V.map(U=>`origin:${U}`),...ae.map(U=>`att:${U.ref}`)]))}}d.targetRevision===null&&r.push(nt("REVISION_UNCHECKED","scope","No target revision is configured, so no evidence can be matched to the release being decided."));const J=new Map,ve=new Map,k=new Set;for(const D of R){const ae=D.manifest,V=ae.subject.revision;if(D.declaredOrigin){const U=ve.get(D.declaredOrigin)??[];U.push(D.ref),ve.set(D.declaredOrigin,U)}D.contradictions.length&&r.push(nt("CONTRADICTORY_METADATA",`att:${D.ref}`,`Manifest ${D.ref} has contradictory metadata: ${D.contradictions.join("; ")}.`)),D.unresolved&&r.push(nt("UNRESOLVED_PROVENANCE",`att:${D.ref}`,`Manifest ${D.ref} has no resolvable recorded origin (namespace, execution ID or provenance status missing). Its evidence stays UNKNOWN.`)),D.claimedAuthenticated&&r.push(nt("AUTHENTICATION_CLAIM_UNVERIFIED",`att:${D.ref}`,`Manifest ${D.ref} claims authenticated provenance; Phase 0 cannot verify signatures, so it is treated as declared.`)),d.targetRevision!==null&&V===null&&r.push(nt("REVISION_UNCHECKED",`att:${D.ref}`,`Manifest ${D.ref} does not state a subject revision.`)),d.targetRevision!==null&&V!==null&&V!==d.targetRevision&&r.push(nt("STALE_EVIDENCE",`att:${D.ref}`,`Manifest ${D.ref} is for revision ${V.slice(0,12)}, not the target ${d.targetRevision.slice(0,12)}.`));for(const U of ae.records){for(const bt of U.requirements)m.has(bt)||k.add(bt);let Re;D.contradictions.length?Re={kind:"uncertain",reason:"CONTRADICTORY_METADATA"}:D.unresolved?Re={kind:"uncertain",reason:"UNRESOLVED_PROVENANCE"}:d.targetRevision===null||V===null?Re={kind:"uncertain",reason:"REVISION_UNCHECKED"}:V!==d.targetRevision?Re={kind:"not_usable",reason:"STALE"}:U.result==="failed"?Re={kind:"not_usable",reason:"FAILED"}:U.result==="error"?Re={kind:"not_usable",reason:"ERROR"}:U.result==="skipped"?Re={kind:"not_usable",reason:"SKIPPED"}:Re={kind:"usable"};const He=Re.kind==="usable"?"usable":`${Re.kind}:${Re.reason}`,Le=[D.originKeys.length?D.originKeys.join("+"):`unresolved@${D.ref}`,U.testId,V??"none",U.result,He].join("|"),Je=J.get(Le);Je?(Je.requirements=ft([...Je.requirements,...U.requirements]),Je.sources=ft([...Je.sources,D.ref]),Je.evidenceIds=ft([...Je.evidenceIds,U.evidenceId])):J.set(Le,{unitId:Le,testId:U.testId,result:U.result,revision:V,originKeys:[...D.originKeys],requirements:ft(U.requirements),sources:[D.ref],evidenceIds:[U.evidenceId],state:Re})}}const Ye=[...J.values()].sort((D,ae)=>nn(D.unitId,ae.unitId)),he=new Map;for(const D of Ye){if(!(D.state.kind==="usable"||D.state.kind==="not_usable"&&(D.state.reason==="FAILED"||D.state.reason==="ERROR")))continue;const V=`${D.testId}\0${D.revision}`,U=he.get(V)??[];U.push(D),he.set(V,U)}const an=new Set;for(const D of he.values()){const ae=D.some(U=>U.result==="passed"),V=D.some(U=>U.result==="failed"||U.result==="error");if(ae&&V){for(const U of D)U.state={kind:"uncertain",reason:"RESULT_CONFLICT"};an.add(D[0].testId)}}for(const D of ft(an))r.push(nt("RESULT_CONFLICT",`test:${D}`,`Test "${D}" both passed and failed at the same revision; its evidence is UNKNOWN until the conflict is resolved.`));for(const D of Ye)(D.result==="failed"||D.result==="error")&&r.push(nt("FAILED_EVIDENCE",`att:${D.sources[0]}#${D.testId}`,`Test "${D.testId}" ${D.result==="error"?"errored":"failed"} (${D.sources[0]}).`,D.requirements));for(const[D,ae]of ve)ae.length>=2&&r.push(nt("SHARED_ORIGIN_ARTIFACTS",`origin:${D}`,`${ae.length} different artifacts come from the same recorded execution ${D}; together they count as one origin.`,ae.map(V=>`att:${V}`)));for(const D of ft(k))r.push(nt("UNMAPPED_REQUIREMENT",`ref:${D}`,`Evidence references ${D}, which is not a verification requirement in this scope (or is not visible to you).`));y||r.push(nt("SCAN_INCOMPLETE","scope","Some Jira data in scope could not be read. Requirements without usable evidence are UNKNOWN, not FAIL."));const Ht=ft([...Ye.flatMap(D=>D.originKeys),...R.flatMap(D=>D.declaredOrigin?[D.declaredOrigin]:[])]);return{scanComplete:y,requirements:f,units:Ye,manifests:R,origins:Ht,findings:r,attachmentsSeen:d.attachments.length,manifestsRejected:C,duplicateArtifacts:p}}function qh(d,i,r,c=new Set){const f=new Map;for(const m of i)for(const y of m.requirements){const A=f.get(y)??[];A.push(m),f.set(y,A)}return[...d].sort(nn).map(m=>{const y=f.get(m)??[],A=y.filter(z=>z.originKeys.some(X=>c.has(X))),O=y.filter(z=>!z.originKeys.some(X=>c.has(X))),R=O.filter(z=>z.state.kind==="usable"),C=new Set;let p;if(R.length)p="PASS";else{for(const z of O)z.state.kind!=="usable"&&C.add(z.state.reason);for(const z of A)for(const X of z.originKeys)c.has(X)&&C.add(`WITHDRAWN:${X}`);y.length===0&&C.add("NO_EVIDENCE"),O.some(z=>z.state.kind==="uncertain")?p="UNKNOWN":r?p="FAIL":(p="UNKNOWN",C.add("SCAN_INCOMPLETE"))}return{key:m,status:p,supportingOrigins:ft(R.flatMap(z=>z.originKeys)),usableUnits:R.length,reasons:ft(C)}})}function Nd(d,i){return Math.round(d/i*1e3)/10}function rg(d,i,r){const c=qh(d.requirements,d.units,d.scanComplete,new Set([r])),f=new Map(i.map(R=>[R.key,R.status])),m=i.filter(R=>R.status==="PASS").map(R=>R.key),y=[],A=[];for(const R of c)f.get(R.key)==="PASS"&&(R.status==="FAIL"?y.push(R.key):R.status==="UNKNOWN"&&A.push(R.key));const O=y.length+A.length;return{originKey:r,after:c,toFail:y,toUnknown:A,blastRadius:{count:O,denominator:m.length,percent:m.length?Nd(O,m.length):null}}}function pd(d){return d?d.slice(0,12):"the target revision"}function dg(d,i,r,c){const f=[],m=y=>d.units.filter(A=>A.requirements.includes(y));for(const y of r)for(const A of[...y.toFail,...y.toUnknown]){const O=ft(m(A).filter(R=>R.state.kind==="usable"&&R.originKeys.includes(y.originKey)).map(R=>R.testId));f.push({requirement:A,originKey:y.originKey,action:"REEXECUTE_IN_SEPARATE_ORIGIN",tests:O,message:`${A} depends on ${y.originKey}. Re-execute ${O.join(", ")} in a separate recorded execution at ${pd(c)} and attach its manifest. A separate execution may still share the pipeline, test suite and infrastructure; ECHOLOCK only models recorded execution origin.`})}for(const y of i){if(y.status==="PASS")continue;const A=m(y.key),O=J=>ft(A.filter(J).map(ve=>ve.testId)),R=(J,ve,k)=>f.push({requirement:y.key,originKey:null,action:J,tests:ve,message:k});y.reasons.includes("NO_EVIDENCE")&&R("ADD_EVIDENCE",[],`${y.key} has no evidence. Map at least one test to ${y.key} and attach a manifest from an execution at ${pd(c)}.`);const C=O(J=>J.state.kind==="not_usable"&&J.state.reason==="STALE");C.length&&R("RERUN_AT_TARGET_REVISION",C,`Re-run ${C.join(", ")} at ${pd(c)}; existing evidence is for an older revision.`);const p=O(J=>J.state.kind==="not_usable"&&(J.state.reason==="FAILED"||J.state.reason==="ERROR"));p.length&&R("FIX_FAILING_TEST",p,`Fix and re-run ${p.join(", ")}; the recorded result did not pass.`);const z=O(J=>J.state.kind==="uncertain"&&(J.state.reason==="UNRESOLVED_PROVENANCE"||J.state.reason==="REVISION_UNCHECKED"));z.length&&R("RESOLVE_PROVENANCE",z,`Record the producer namespace, execution ID and subject revision for ${z.join(", ")} (or configure the scope's target revision).`);const X=O(J=>J.state.kind==="uncertain"&&(J.state.reason==="RESULT_CONFLICT"||J.state.reason==="CONTRADICTORY_METADATA"));X.length&&R("INVESTIGATE_CONFLICT",X,`Investigate ${X.join(", ")}: results or metadata contradict each other.`),y.reasons.includes("SCAN_INCOMPLETE")&&R("RESTORE_ACCESS",[],`Some in-scope Jira data could not be read; re-scan with access to all work items before concluding on ${y.key}.`)}return f.sort((y,A)=>nn(y.requirement,A.requirement)||nn(y.action,A.action)||nn(y.originKey??"",A.originKey??""))}const fg=["Evaluates policy satisfaction for recorded evidence only. It is not a statement of software safety, security, regulatory compliance or evidence authenticity.","The only failure dimension modelled is the recorded execution origin (producer namespace + execution ID). Shared test suites, pipelines, infrastructure, credentials and operators are NOT modelled; different origins are not assumed independent.","Provenance is declared by the manifest producer and is not cryptographically verified in Phase 0.","Resilience is a deterministic coverage measure, not a probability of failure.","Simulation is counterfactual and read-only. No Jira data is changed."];function og(d,i){const r=cg(d,i),c=qh(r.requirements,r.units,r.scanComplete),f={pass:c.filter(p=>p.status==="PASS").length,fail:c.filter(p=>p.status==="FAIL").length,unknown:c.filter(p=>p.status==="UNKNOWN").length,total:c.length},m=r.origins.map(p=>rg(r,c,p)),y=[...r.findings];for(const p of c)r.units.some(z=>z.requirements.includes(p.key))||y.push(nt("NO_EVIDENCE",p.key,`${p.key} has no evidence in scope.`));const A=new Map;for(const p of m)if(p.blastRadius.count!==0){y.push(nt("CRITICAL_ORIGIN",`origin:${p.originKey}`,`Withdrawing ${p.originKey} removes support from ${p.blastRadius.count} of ${p.blastRadius.denominator} supported requirements.`,[...p.toFail,...p.toUnknown]));for(const z of[...p.toFail,...p.toUnknown])A.set(z,[...A.get(z)??[],p.originKey])}for(const[p,z]of[...A.entries()].sort((X,J)=>nn(X[0],J[0])))y.push(nt("SINGLE_ORIGIN_DEPENDENCY",p,`${p} loses support if ${z.length===1?"origin":"any of the origins"} ${z.join(", ")} is withdrawn.`,z.map(X=>`origin:${X}`)));y.sort((p,z)=>Oh[p.severity]-Oh[z.severity]||nn(p.code,z.code)||nn(p.target,z.target));let O;if(f.pass===0||r.origins.length===0)O={available:!1,unavailableReason:f.pass===0?"No requirement is supported at baseline.":"No resolved recorded origins to withdraw.",worstOrigins:[],maxBlastRadius:null,n1ResiliencePercent:null};else{const p=Math.max(...m.map(X=>X.blastRadius.count)),z=Nd(p,f.pass);O={available:!0,unavailableReason:null,worstOrigins:p>0?m.filter(X=>X.blastRadius.count===p).map(X=>X.originKey):[],maxBlastRadius:{count:p,denominator:f.pass,percent:z},n1ResiliencePercent:Math.round((100-p/f.pass*100)*10)/10}}const R=r.origins.map(p=>{const z=r.manifests.filter(he=>he.declaredOrigin===p),[X,J]=[p.slice(0,p.indexOf("#")),p.slice(p.indexOf("#")+1)],ve=r.units.filter(he=>he.originKeys.includes(p)),k=ve.filter(he=>he.state.kind==="usable"),Ye=z[0]?.manifest;return{originKey:p,producerNamespace:X,executionId:J,originType:Ye?.execution.originType??"unknown",provenanceStatus:"declared",attachments:ft(r.manifests.filter(he=>he.originKeys.includes(p)).map(he=>he.ref)),unitCount:ve.length,usableUnitCount:k.length,supports:ft(k.flatMap(he=>he.requirements).filter(he=>r.requirements.includes(he)))}}),C=[...fg];return r.scanComplete||C.unshift("This scan is INCOMPLETE: some in-scope Jira data could not be read. Results are partial."),{engineVersion:ag,policy:lg,scope:d.scope,targetRevision:d.targetRevision,evaluatedAt:d.evaluatedAt,scan:{complete:r.scanComplete,attachmentsSeen:r.attachmentsSeen,manifestsParsed:r.manifests.length,manifestsRejected:r.manifestsRejected,duplicateArtifacts:r.duplicateArtifacts,problems:[...d.access.problems]},baseline:{requirements:c,counts:f,coveragePercent:f.total?Nd(f.pass,f.total):null},units:r.units,origins:R,withdrawals:m,resilience:O,findings:y,remediation:dg(r,c,m,d.targetRevision),limitations:C}}const mg=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function hg(d){const i=d.length*8,r=new Uint8Array(d.length+9+63>>6<<6);r.set(d),r[d.length]=128;const c=new DataView(r.buffer);c.setUint32(r.length-8,Math.floor(i/2**32)),c.setUint32(r.length-4,i>>>0);const f=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),m=new Uint32Array(64),y=(A,O)=>A>>>O|A<<32-O;for(let A=0;A<r.length;A+=64){for(let k=0;k<16;k++)m[k]=c.getUint32(A+k*4);for(let k=16;k<64;k++){const Ye=y(m[k-15],7)^y(m[k-15],18)^m[k-15]>>>3,he=y(m[k-2],17)^y(m[k-2],19)^m[k-2]>>>10;m[k]=m[k-16]+Ye+m[k-7]+he>>>0}let[O,R,C,p,z,X,J,ve]=f;for(let k=0;k<64;k++){const Ye=ve+(y(z,6)^y(z,11)^y(z,25))+(z&X^~z&J)+mg[k]+m[k]>>>0,he=(y(O,2)^y(O,13)^y(O,22))+(O&R^O&C^R&C)>>>0;ve=J,J=X,X=z,z=p+Ye>>>0,p=C,C=R,R=O,O=Ye+he>>>0}f[0]+=O,f[1]+=R,f[2]+=C,f[3]+=p,f[4]+=z,f[5]+=X,f[6]+=J,f[7]+=ve}return Array.from(f,A=>A.toString(16).padStart(8,"0")).join("")}const Hl=Object.assign({"../../../../fixtures/evidence/generated/A-single-origin/run-all.echolock.json":Q2,"../../../../fixtures/evidence/generated/A-single-origin/scenario.json":X2,"../../../../fixtures/evidence/generated/B-three-origins/run-audit.echolock.json":K2,"../../../../fixtures/evidence/generated/B-three-origins/run-auth.echolock.json":k2,"../../../../fixtures/evidence/generated/B-three-origins/run-payments.echolock.json":J2,"../../../../fixtures/evidence/generated/B-three-origins/scenario.json":$2,"../../../../fixtures/evidence/generated/C-redundant/run-all-1.echolock.json":F2,"../../../../fixtures/evidence/generated/C-redundant/run-all-2.echolock.json":W2,"../../../../fixtures/evidence/generated/C-redundant/scenario.json":P2,"../../../../fixtures/evidence/generated/D-identical-copies/run-all-copy.echolock.json":ey,"../../../../fixtures/evidence/generated/D-identical-copies/run-all.echolock.json":ty,"../../../../fixtures/evidence/generated/D-identical-copies/scenario.json":ny,"../../../../fixtures/evidence/generated/E-same-execution-artifacts/run-audit-view.echolock.json":ay,"../../../../fixtures/evidence/generated/E-same-execution-artifacts/run-auth-payments-view.echolock.json":ly,"../../../../fixtures/evidence/generated/E-same-execution-artifacts/scenario.json":uy,"../../../../fixtures/evidence/generated/F-stale/run-all-previous-rev.echolock.json":iy,"../../../../fixtures/evidence/generated/F-stale/run-auth-payments-current.echolock.json":sy,"../../../../fixtures/evidence/generated/F-stale/scenario.json":cy,"../../../../fixtures/evidence/generated/G-failed/run-all-defect.echolock.json":ry,"../../../../fixtures/evidence/generated/G-failed/scenario.json":dy,"../../../../fixtures/evidence/generated/H-missing-and-conflicting-origin/run-no-execution-id.echolock.json":fy,"../../../../fixtures/evidence/generated/H-missing-and-conflicting-origin/run-real.echolock.json":oy,"../../../../fixtures/evidence/generated/H-missing-and-conflicting-origin/run-spoofed-origin.echolock.json":my,"../../../../fixtures/evidence/generated/H-missing-and-conflicting-origin/scenario.json":hy}),vg=new TextEncoder,Zh=[...new Set(Object.keys(Hl).map(d=>d.split("/").at(-2)))].sort();let js=Zh[0];function yg(d){js=d}function gg(){return JSON.parse(Hl[Object.keys(Hl).find(d=>d.includes(`/${js}/scenario.json`))]).targetRevision}async function Yh(d,i){if(d!=="scan")throw new Error("unknown resolver");const r=Object.keys(Hl).find(A=>A.includes(`/${js}/scenario.json`)),c=JSON.parse(Hl[r]),f=r.slice(0,r.lastIndexOf("/")),m=performance.now();return{ok:!0,analysis:og({scope:{kind:"project",key:"PAY",label:`Preview: ${js}`},targetRevision:i.targetRevision,requirements:c.requirements.map(A=>({key:A,summary:{"PAY-1":"Authentication and session validation","PAY-2":"Payment input validation","PAY-3":"Audit-log generation"}[A]})),attachments:c.attachments.map(A=>{const O=vg.encode(Hl[`${f}/${A.file}`]);return{issueKey:A.issueKey,attachmentId:A.attachmentId,filename:A.file,size:O.byteLength,fetchStatus:"ok",bytes:O}}),access:{complete:!0,problems:[]},evaluatedAt:new Date().toISOString()},{sha256Hex:hg}),stats:{requests:0,retries:0,elapsedMs:0,requirementPages:0,evidencePages:0,engineMs:Math.round((performance.now()-m)*10)/10}}}const pg={getContext:async()=>({accountId:"preview",extension:{project:{key:"PAY"}}})},Uh={open:async d=>console.info("[preview] router.open",d)},bg=Object.freeze(Object.defineProperty({__proto__:null,PREVIEW_SCENARIOS:Zh,invoke:Yh,previewTargetRevision:gg,router:Uh,setPreviewScenario:yg,view:pg},Symbol.toStringTag,{value:"Module"})),_s=bg;function _g({onScenario:d}){const[i,r]=pn.useState(_s.PREVIEW_SCENARIOS[0]);return pn.useEffect(()=>{_s.setPreviewScenario(i),d(_s.previewTargetRevision())},[i]),x.jsxs("div",{className:"banner warning preview",role:"note",children:[x.jsx("strong",{children:"LOCAL PREVIEW — not connected to Jira."})," Runs the real engine in this browser on controlled-test evidence generated from the demo service.",x.jsxs("label",{children:[" Scenario"," ",x.jsx("select",{value:i,onChange:c=>r(c.target.value),children:_s.PREVIEW_SCENARIOS.map(c=>x.jsx("option",{value:c,children:c},c))})]})]})}const Tg=/^[0-9a-f]{40}$/;function jh({status:d}){return x.jsxs("span",{className:`status status-${d.toLowerCase()}`,children:[x.jsx("span",{className:"dot","aria-hidden":"true"}),d]})}function Hh({k:d}){return x.jsx("a",{href:`/browse/${d}`,className:"mono",onClick:i=>{i.preventDefault(),Uh.open(`/browse/${d}`)},children:d})}function Ag(){const[d,i]=pn.useState(""),[r,c]=pn.useState(!1),[f,m]=pn.useState(null),[y,A]=pn.useState(null),[O,R]=pn.useState(null),C=d===""||Tg.test(d);async function p(){c(!0),A(null);const J=performance.now();try{const ve=await Yh("scan",{targetRevision:d===""?null:d});m(ve)}catch(ve){m({ok:!1,error:{code:"INVOKE_FAILED",message:ve instanceof Error?ve.message:"Scan failed",requestId:"-"}})}finally{R(Math.round(performance.now()-J)),c(!1)}}const z=f?.ok?f.analysis:null,X=pn.useMemo(()=>z&&y?z.withdrawals.find(J=>J.originKey===y)??null:null,[z,y]);return pn.useEffect(()=>{!f&&d&&p()},[d]),x.jsxs("main",{className:"page",children:[x.jsx(_g,{onScenario:J=>{m(null),i(J)}}),x.jsx("header",{className:"head",children:x.jsxs("div",{children:[x.jsxs("h1",{children:["ECHOLOCK ",x.jsx("span",{className:"tag",children:"Phase 0 validation build"})]}),x.jsx("p",{className:"sub",children:"Stress-test the evidence behind a release decision. Read-only: nothing in Jira is changed."})]})}),x.jsxs("section",{className:"panel","aria-labelledby":"scope-h",children:[x.jsx("h2",{id:"scope-h",children:"Scope"}),x.jsxs("form",{className:"scope",onSubmit:J=>{J.preventDefault(),C&&p()},children:[x.jsx("label",{htmlFor:"rev",children:"Target revision (full 40-character git SHA)"}),x.jsxs("div",{className:"row",children:[x.jsx("input",{id:"rev",className:"mono",value:d,onChange:J=>i(J.target.value.trim()),placeholder:"e.g. 5e778ba8047b0fca9c7466d8541f512396cb1850","aria-invalid":!C,"aria-describedby":"rev-help",spellCheck:!1}),x.jsx("button",{type:"submit",className:"primary",disabled:r||!C,children:r?"Scanning…":"Scan project"})]}),x.jsx("p",{id:"rev-help",className:"help",children:C?"Leave empty to scan without revision matching (all evidence becomes UNKNOWN).":"Enter all 40 hex characters, or leave empty."})]})]}),f&&!f.ok&&x.jsxs("div",{className:"banner danger",role:"alert",children:[x.jsx("strong",{children:f.error.code}),": ",f.error.message," ",x.jsxs("span",{className:"muted",children:["(request ",f.error.requestId,")"]})]}),z&&x.jsxs(x.Fragment,{children:[!z.scan.complete&&x.jsxs("div",{className:"banner danger",role:"alert",children:[x.jsx("strong",{children:"Incomplete scan."})," Some Jira data in scope could not be read (",z.scan.problems.length," problem",z.scan.problems.length===1?"":"s","). Requirements without usable evidence are shown as UNKNOWN, not FAIL."]}),x.jsx(Sg,{analysis:z}),x.jsx(Eg,{analysis:z,withdrawn:y,onWithdraw:A}),x.jsx("div",{"aria-live":"polite",className:"sr-live",children:X&&x.jsxs("div",{className:"banner info",children:[x.jsxs("span",{children:[x.jsxs("strong",{children:["Simulating withdrawal of ",x.jsx("span",{className:"mono",children:X.originKey}),"."]})," Counterfactual only — no Jira data changed."," ",X.blastRadius.count," of ",X.blastRadius.denominator," supported requirements lose support (",X.toFail.length," → FAIL, ",X.toUnknown.length," → UNKNOWN)."]}),x.jsx("button",{type:"button",onClick:()=>A(null),children:"Restore baseline"})]})}),x.jsx(xg,{analysis:z,simulation:X}),x.jsx(Ng,{analysis:z}),x.jsx(Og,{analysis:z}),x.jsx(jg,{analysis:z,stats:f?.ok?f.stats:null,clientMs:O})]})]})}function Sg({analysis:d}){const i=d.resilience;return x.jsxs("section",{className:"summary","aria-label":"Summary",children:[x.jsxs("div",{className:"metric",children:[x.jsx("div",{className:"label",children:"Baseline coverage"}),x.jsxs("div",{className:"value",children:[d.baseline.counts.pass,"/",d.baseline.counts.total]}),x.jsx("div",{className:"note",children:d.baseline.coveragePercent===null?"No requirements in scope":`${d.baseline.coveragePercent}% supported · ${d.baseline.counts.fail} FAIL · ${d.baseline.counts.unknown} UNKNOWN`})]}),x.jsxs("div",{className:"metric",children:[x.jsx("div",{className:"label",children:"N−1 evidence resilience"}),x.jsx("div",{className:"value",children:i.available?`${i.n1ResiliencePercent}%`:"Unavailable"}),x.jsx("div",{className:"note",children:i.available?"Share of supported requirements that survive the worst single-origin withdrawal":i.unavailableReason})]}),x.jsxs("div",{className:"metric",children:[x.jsx("div",{className:"label",children:"Worst single-origin blast radius"}),x.jsx("div",{className:"value",children:i.maxBlastRadius?`${i.maxBlastRadius.count}/${i.maxBlastRadius.denominator}`:"—"}),x.jsx("div",{className:"note",children:i.worstOrigins.length?x.jsxs(x.Fragment,{children:["Origin",i.worstOrigins.length>1?"s":"",": ",x.jsx("span",{className:"mono",children:i.worstOrigins.join(", ")})]}):i.available?"No single origin is critical":"—"})]}),x.jsxs("div",{className:"metric",children:[x.jsx("div",{className:"label",children:"Recorded origins"}),x.jsx("div",{className:"value",children:d.origins.length}),x.jsxs("div",{className:"note",children:[d.scan.manifestsParsed," manifests · ",d.scan.duplicateArtifacts," duplicate · ",d.scan.manifestsRejected," rejected"]})]}),x.jsx("p",{className:"disclaimer",children:"Resilience is a deterministic coverage measure under one failure dimension (recorded execution origin). It is not a probability, a safety claim or a compliance claim."})]})}function Eg({analysis:d,withdrawn:i,onWithdraw:r}){return x.jsxs("section",{className:"panel","aria-labelledby":"orig-h",children:[x.jsx("h2",{id:"orig-h",children:"Recorded evidence origins"}),d.origins.length===0?x.jsx("p",{className:"muted",children:"No resolved recorded origins. Evidence without a producer namespace and execution ID cannot be withdrawn or credited."}):x.jsxs("table",{children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{scope:"col",children:"Origin (namespace#execution)"}),x.jsx("th",{scope:"col",children:"Type"}),x.jsx("th",{scope:"col",children:"Artifacts"}),x.jsx("th",{scope:"col",children:"Supports"}),x.jsx("th",{scope:"col",children:"Blast radius"}),x.jsx("th",{scope:"col",children:x.jsx("span",{className:"sr-only",children:"Action"})})]})}),x.jsx("tbody",{children:d.origins.map(c=>{const f=d.withdrawals.find(y=>y.originKey===c.originKey),m=i===c.originKey;return x.jsxs("tr",{className:m?"active":"",children:[x.jsxs("td",{className:"mono wrap",children:[c.originKey,x.jsxs("div",{className:"muted small",children:[c.provenanceStatus," provenance (not verified)"]})]}),x.jsx("td",{children:c.originType}),x.jsx("td",{children:c.attachments.length}),x.jsx("td",{children:c.supports.length?c.supports.map(y=>x.jsx("span",{className:"chip mono",children:y},y)):x.jsx("span",{className:"muted",children:"none"})}),x.jsxs("td",{children:[f.blastRadius.count,"/",f.blastRadius.denominator,f.blastRadius.count>0&&x.jsxs("div",{className:"muted small",children:[f.toFail.length," → FAIL · ",f.toUnknown.length," → UNKNOWN"]})]}),x.jsx("td",{children:x.jsx("button",{type:"button","aria-pressed":m,onClick:()=>r(m?null:c.originKey),children:m?"Restore":"Withdraw"})})]},c.originKey)})})]})]})}function xg({analysis:d,simulation:i}){const r=new Map((i?.after??[]).map(c=>[c.key,c]));return x.jsxs("section",{className:"panel","aria-labelledby":"req-h",children:[x.jsx("h2",{id:"req-h",children:"Verification requirements"}),d.baseline.requirements.length===0?x.jsxs("p",{className:"muted",children:["No work items labelled ",x.jsx("span",{className:"mono",children:"echolock-requirement"})," are visible to you in this project."]}):x.jsxs("table",{children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{scope:"col",children:"Work item"}),x.jsx("th",{scope:"col",children:"Baseline"}),i&&x.jsx("th",{scope:"col",children:"After withdrawal"}),x.jsx("th",{scope:"col",children:"Supporting origins"}),x.jsx("th",{scope:"col",children:"Reasons"})]})}),x.jsx("tbody",{children:d.baseline.requirements.map(c=>{const f=r.get(c.key),m=f&&f.status!==c.status,y=f??c;return x.jsxs("tr",{className:m?"changed":"",children:[x.jsx("td",{children:x.jsx(Hh,{k:c.key})}),x.jsx("td",{children:x.jsx(jh,{status:c.status})}),i&&x.jsxs("td",{children:[f&&x.jsx(jh,{status:f.status}),m&&x.jsx("span",{className:"sr-only",children:" (changed)"})]}),x.jsx("td",{className:"mono small wrap",children:y.supportingOrigins.join(", ")||"—"}),x.jsx("td",{className:"small",children:y.reasons.join(", ")||"—"})]},c.key)})})]})]})}function Ng({analysis:d}){return x.jsxs("section",{className:"panel","aria-labelledby":"find-h",children:[x.jsxs("h2",{id:"find-h",children:["Findings (",d.findings.length,")"]}),d.findings.length===0?x.jsx("p",{className:"muted",children:"No findings."}):x.jsx("ul",{className:"findings",children:d.findings.map((i,r)=>x.jsxs("li",{children:[x.jsxs("span",{className:`sev sev-${i.severity}`,children:[x.jsx("span",{className:"dot","aria-hidden":"true"}),i.severity]}),x.jsx("span",{className:"mono code",children:i.code}),x.jsx("span",{children:i.message})]},`${i.code}-${i.target}-${r}`))})]})}function Og({analysis:d}){return d.remediation.length?x.jsxs("section",{className:"panel","aria-labelledby":"rem-h",children:[x.jsx("h2",{id:"rem-h",children:"Targeted remediation"}),x.jsx("ol",{className:"remediation",children:d.remediation.map((i,r)=>x.jsxs("li",{children:[x.jsx(Hh,{k:i.requirement})," ",x.jsx("span",{className:"mono small",children:i.action})," — ",i.message]},r))})]}):null}function jg({analysis:d,stats:i,clientMs:r}){return x.jsxs("section",{className:"panel","aria-labelledby":"comp-h",children:[x.jsx("h2",{id:"comp-h",children:"Scan completeness and limitations"}),x.jsxs("dl",{className:"facts",children:[x.jsxs("div",{children:[x.jsx("dt",{children:"Scan"}),x.jsx("dd",{children:d.scan.complete?"Complete":"INCOMPLETE"})]}),x.jsxs("div",{children:[x.jsx("dt",{children:"Attachments seen"}),x.jsx("dd",{children:d.scan.attachmentsSeen})]}),x.jsxs("div",{children:[x.jsx("dt",{children:"Jira requests"}),x.jsx("dd",{children:i?`${i.requests} (${i.retries} retries)`:"—"})]}),x.jsxs("div",{children:[x.jsx("dt",{children:"Collection time"}),x.jsx("dd",{children:i?`${i.elapsedMs} ms`:"—"})]}),x.jsxs("div",{children:[x.jsx("dt",{children:"Engine time"}),x.jsx("dd",{children:i?`${i.engineMs} ms`:"—"})]}),x.jsxs("div",{children:[x.jsx("dt",{children:"End-to-end (browser)"}),x.jsx("dd",{children:r!==null?`${r} ms`:"—"})]}),x.jsxs("div",{children:[x.jsx("dt",{children:"Policy"}),x.jsx("dd",{className:"mono small",children:d.policy.id})]}),x.jsxs("div",{children:[x.jsx("dt",{children:"Engine"}),x.jsx("dd",{className:"mono small",children:d.engineVersion})]})]}),d.scan.problems.length>0&&x.jsx("ul",{className:"problems",children:d.scan.problems.map((c,f)=>x.jsxs("li",{children:[x.jsxs("span",{className:"mono",children:[c.kind," ",c.ref]}),": ",c.status,c.detail?` (${c.detail})`:""]},f))}),x.jsx("ul",{className:"limits",children:d.limitations.map((c,f)=>x.jsx("li",{children:c},f))})]})}G2.createRoot(document.getElementById("root")).render(x.jsx(pn.StrictMode,{children:x.jsx(Ag,{})}));
