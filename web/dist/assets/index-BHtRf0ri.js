(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();const yf=!1;var Fi=Array.isArray,Wm=Array.prototype.indexOf,fr=Array.prototype.includes,Ha=Array.from,wf=Object.defineProperty,ms=Object.getOwnPropertyDescriptor,bf=Object.getOwnPropertyDescriptors,Ud=Object.prototype,$m=Array.prototype,Oc=Object.getPrototypeOf,ql=Object.isExtensible,Hm=Object.prototype.hasOwnProperty;const Vm=()=>{};function jm(t){return t()}function Gl(t){for(var e=0;e<t.length;e++)t[e]()}function zm(){var t,e,n=new Promise((s,i)=>{t=s,e=i});return{promise:n,resolve:t,reject:e}}function Qr(t,e){if(Array.isArray(t))return t;if(e===void 0)return Array.from(t);if(!(Symbol.iterator in Object(t))){const s=Math.min(e,t.length);return Array.from({length:s},(i,r)=>t[r])}const n=[];for(const s of t)if(n.push(s),n.length===e)break;return n}const ze=2,ki=4,Km=1<<24,zn=16,En=32,wn=64,Ef=128,oa=256,bn=512,at=2048,sn=4096,Jt=8192,Rt=16384,ii=32768,aa=1<<25,tr=65536,Yl=1<<17,mo=1<<19,kt=1<<28,qm=1<<20,Jr=1<<21,nr=1<<22,xn=1<<23,Gm=1<<27,Rn=1<<26,bi=Symbol("$state"),If=Symbol("component"),Sf=Symbol("attributes"),Ql=Symbol("class"),Ym=Symbol("style"),Jl=Symbol("text"),qo=Symbol("form reset"),tN=Symbol("hmr anchor"),Qm=1,Jm=2,kf=4,Xm=8,Zm=16,Cf=1,Tf={},Qt=Symbol("uninitialized"),eg="http://www.w3.org/1999/xhtml";function tg(t){console.warn("https://svelte.dev/e/derived_inert")}function ng(t){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function sg(t){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function Af(t){return t===this.v}function ig(t,e){return t!=t?e==e:t!==e||t!==null&&typeof t=="object"||typeof t=="function"}function Nf(t){return!ig(t,this.v)}function xf(t){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function rg(t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function og(t){throw new Error("https://svelte.dev/e/effect_in_teardown")}function ag(t){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function lg(t){throw new Error("https://svelte.dev/e/effect_orphan")}function cg(t){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Rf(t){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function ug(t){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function dg(t){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function hg(t){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function fg(t){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let sr=!1,go=!1,pg=!1,Pf=!1;function vg(){go=!0}let yi=[];function Mf(){var t=yi;yi=[],Gl(t)}function Lc(t){if(yi.length===0&&!Ur){var e=yi;queueMicrotask(()=>{e===yi&&Mf()})}yi.push(t)}function _g(){for(;yi.length>0;)Mf()}const mg=-6145;function rn(t,e){t.f=t.f&mg|e}function yo(t){(t.f&bn)!==0||t.edges===null?rn(t,0):rn(t,sn)}let ut=null;function la(t){ut=t}function fn(t,e=!1,n){ut={p:ut,i:!1,c:null,e:null,s:t,x:null,r:Qe,l:go&&!e?{s:null,u:null,$:[]}:null}}function pn(t){var e=ut,n=e.e;if(n!==null){e.e=null;for(var s of n)Jf(s)}return e.i=!0,ut=e.p,Df(t)}function Df(t={}){return wf(t,If,{value:!0}),t}function wo(){return!go||ut!==null&&ut.l===null}let Of=null;function gg(t,e,n,s){var i=e.map(wo()?Va:Ci);{s(i);return}}function yg(t){for(;t.merged!==null;)t=t.merged;return t}function Va(t){var e=ze|at;return Qe!==null&&(Qe.f|=mo),{ctx:ut,deps:null,dv:null,edges:null,effects:null,equals:Af,f:e,fn:t,reactions:null,mv:0,rv:0,v:Qt,wv:0,parent:Qe,ac:null}}function Q(t){const e=Va(t);return ap(e),e}function Ci(t){const e=Va(t);return e.equals=Nf,e}function wg(t){var e=t.effects;if(e!==null){t.effects=null;for(var n=0;n<e.length;n+=1)Kn(e[n])}}function Fc(t){var e=Qe,n=t.parent;if(!ls&&n!==null&&t.v!==Qt&&(n.f&(Rt|Jt))!==0)return tg(),yo(t),t.v;oi(n);try{return wg(t),vp(t)}finally{oi(e)}}function ca(t){var e=t;if(Gc(e)){var n=Pt?.records,s=n?.get(e),i=s===void 0?null:fp(e);if(s!==void 0&&sc(s.deps,s.dv,i)){if(Ai(i))return;n.delete(e),mp(e,s)}else Fc(e)}}function bg(t){if(t.effects!==null)for(const e of t.effects)(e.teardown||(e.f&Gm)!==0)&&(e.teardown?.(),e.fn!==null&&(e.teardown=Vm),Yc(e),Vc(e))}function Lf(t){if(t.effects!==null)for(const e of t.effects)e.teardown&&e.fn!==null&&no(e)}let Ti=null,Hi=null,st=null,Bo=null,bt=null;function Xl(t){bt=t}function ua(t){var e=bt={reverted_values:new Map(bt?.reverted_values),derived_cache:null,parent:bt};for(const[n,s]of t??[])e.reverted_values.set(n,s);return e}function Uc(t,e){for(var n=bt;n!==null;n=n.parent){var s=n.reverted_values;if(e!==void 0){var i=s.get(t);if(i===void 0||i.v===Pr(t))continue;s.set(e,{v:e.v,wv:qc(),e:!1,assigned:!1})}s.delete(t),n.derived_cache?.clear()}}let is=null;function Pr(t){return t.v}let Pt=null,Zl=null;var Eg=new Set;let Ur=!1,Br=null,Go=null;var Bd=0,Yo=0;function Bc(){return++Yo}let Ig=1,wl=null,Sg=0;const ec=[],da=[];function kg(t){for(let e=da.length-1;e>=0;e--)t.wv>=da[e]&&ec[e].push(t)}class rs{id=Ig++;started=!1;linked=!0;prev=null;next=null;async_deriveds=null;current=new Map;previous=new Map;records=null;folded=[];#n=null;#l=null;#e=null;#s=[];#i=null;#r=null;#t=[];#o=null;#a=null;is_fork=!1;merged=null;merge_requests=null;#k=!1;#u=!1;constructor(){Hi===null?Ti=Hi=this:(Hi.next=this,this.prev=Hi),Hi=this}#y(){return!1}#d(e){if(this.#o?.has(e))return!0;if(this.#a?.has(e))return!1;if((e.f&kt)!==0)return!0;for(var n=this.folded.length-1;n>=0;n--){var s=this.folded[n];if(s.#o?.has(e))return!0;if(s.#a?.has(e))return!1}return!1}is_skipped(e){for(var n=e;n!==null;n=n.parent)if(this.#d(n))return!0;return!1}is_blocked_by(e,n=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){(this.#o??=new Set).add(e),this.#a?.delete(e)}unskip_effect(e){(this.#o?.delete(e)||!this.#a?.has(e)&&((e.f&kt)!==0||sr))&&this.revalidate_branch(e),(this.#a??=new Set).add(e)}get has_skipped_branches(){return this.#o!==null&&this.#o.size>0}unskip_new_effect(e){(this.#a??=new Set).add(e)}revalidate_branch(e){for(var n=e.first;n!==null;n=n.next){var s=n.f;(s&(Rt|Jt))===0&&!this.#d(n)&&((s&(En|wn|Yl))===0&&n.fn!==null&&this.schedule(n,sn),this.revalidate_branch(n))}}#p(e){var n=[];for(const o of this.#t)if(!((o.f&(Rt|Jt))!==0||(o.f&(at|sn))===0)){for(var s=o,i=!1;s.parent!==null;){s=s.parent;var r=s.f;if((r&(wn|En))!==0){if(s.wv===e){i=!0;break}s.wv=e}}i||n.push(s)}return this.#t=[],n}#h(){for(var e=this;e!==null;)e=e.#w()}#w(){if(st=Bo=this,this.#e!==null&&this.#s.length>0){for(const x of this.#s){var e=this.#e.get(x)??0;e<=1?this.#e.delete(x):this.#e.set(x,e-1)}this.#s.length=0}if(bt?.derived_cache?.clear(),this.started=!0,wl=this.id,this.#r!==null){for(const[x,R]of this.#r)this.#g(x,R);this.#r.clear()}this.activate();for(var n=Br=[],s=[],i=Go=[];this.#t.length>0;){Bd++>1e3&&(this.#f(),Ng());var r=++Sg,o=this.#p(r);ec.push(o),da.push(r);try{for(let x=0;x<o.length;x++){var a=o[x];(a.f&Rt)===0&&this.#_(a,n,s,r)}}catch(x){const R=this.#y();if(R)this.#c(s),this.#c(n),this.#c(this.#t),this.#c(i);else{for(const O of this.#t)rn(O,0);for(const O of i)rn(O,0)}this.#t=[];for(const O of o)Ff(O);throw R||this.discard(),x}finally{ec.pop(),da.pop()}if(this.#t.length>0){for(const x of s)this.#t.push(x);for(const x of n)this.#t.push(x);s.length=0,n.length=0}}if(st=null,i.length>0){var c=rs.ensure();for(const x of i)(x.f&(at|sn))!==0&&c.schedule(x,sn)}if(Br=null,Go=null,this.merge_requests!==null&&this.merge_requests.size>0){const x=Array.from(this.merge_requests,yg).filter(R=>R!==this&&R.linked&&!R.is_fork).sort((R,O)=>R.id-O.id);if(this.merge_requests.clear(),x.length>0){this.#c(s),this.#c(n);for(var u=this,d=x.length;d--;){var f=x[d];f!==u&&(f.#E(u),u=f)}return u}}const v=this.#b();if(v)return this.#c(s),this.#c(n),v.#E(this),v;this.#S(!0),this.#I(this.#n);var g=Wo,b=Gi;try{Wo=!0;var A=Wd(s);Wd(n,A)}finally{Wo=g,Gi=b}this.#i?.resolve();var E=st;if(!this.#e?.size&&(this.#t.length===0||E!==null)&&this.#f(),E!==null&&bt!==null)for(const[x,R]of bt.reverted_values)E.previous.get(x)?.wv!==R.wv&&bt.reverted_values.delete(x);return E}#v(e){}#_(e,n,s,i){e.wv=i-1;for(var r=e.first;r!==null;){var o=r.f,a=(o&(En|wn))!==0,c=a&&r.wv<i,u=c||(o&(Jt|Yl))!==0||this.#d(r);if(!u&&r.fn!==null){a?(o&wn)!==0&&(r.wv=i-1):(o&ki)!==0?n.push(r):(o&qm)!==0?s.push(r):Gc(r)&&no(r);var d=r.first;if(d!==null){r=d;continue}}for(;r!==null;){var f=r.next;if(f!==null){r=f;break}r=r.parent}}}#b(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#C(e))return e;return null}#C(e){for(const n of this.current.keys())if(e.current.has(n))return!0;return!1}#E(e){if(e.merge_requests!==null){for(const s of e.merge_requests)(this.merge_requests??=new Set).add(s);e.merge_requests.clear()}for(const[s,i]of e.current){if(!this.previous.has(s)){const r=e.previous.get(s);r&&this.previous.set(s,r)}this.current.set(s,i)}for(const[s,i]of e.records??[])(s.f&zn)===0&&(this.records?.get(s),(this.records??=new Map).set(s,i),e.records?.delete(s));if(e.#s.length>0){for(const s of e.#s)this.#s.push(s);e.#s.length=0}if(e.#r!==null){for(const[s,i]of e.#r)this.#m(s,i);e.#r.clear()}const n=()=>e.discard();this.oncommit(n),this.ondiscard(n),e.merged=this,e.#f()}#m(e,n){(n===at||this.#r?.get(e)!==at)&&(this.#r??=new Map).set(e,n)}#c(e){for(var n=0;n<e.length;n+=1){var s=e[n],i=s.f&(at|sn);i!==0&&(this.#m(s,s.dv===null?sn:i),rn(s,0))}}capture(e,n,s,i=!1,r=null){var o=this.previous.get(e),a=Rg(this,e);o===void 0&&(o=a?.previous.get(e),o===void 0&&(e.v!==Qt||(e.f&(ze|nr))===0)&&(o={v:e.v,wv:e.wv,e:(e.f&xn)!==0,assigned:(e.f&Rn)!==0}),o!==void 0&&this.previous.set(e,o)),ls?Uc(e):o!==void 0&&(bt?.reverted_values.set(e,o),bt?.derived_cache?.clear());var c={v:n,wv:s?e.wv:qc(),e:i,assigned:(e.f&ze)!==0,async:(e.f&nr)!==0};this.current.set(e,c),Wo&&(Gi??=new Set).add(e),s&&Kc(),!this.is_fork&&a!==null&&a.previous.set(e,c),!this.is_fork&&!s&&a===null&&Pg(e,c),s||(Yo++,this.mark(e,at,r))}deactivate(){st=Bo=Pt=null}flush(){var e=ua(this.previous);try{this.#h(),sr&&Eg.size>0}finally{Bd=0,Zl=null,Br=null,Go=null,bt=e.parent,this.deactivate()}}discard(){this.#I(this.#l),this.#f(),this.#i?.resolve()}#T(){}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#n??=new Map).set(e,Gs?.size?Gs:null)}ondiscard(e){(this.#l??=new Map).set(e,Gs?.size?Gs:null)}#I(e){e===null||e.size===0||(pr(()=>{for(const[s,i]of e){if(i===null){s(this);continue}var n=ua();for(const[r,o]of i)n.reverted_values.has(r)&&n.reverted_values.set(r,o);try{s(this)}finally{bt=n.parent}}}),e.clear())}settled(){return(this.#i??=zm()).promise}static ensure(){if(st===null){const e=st=new rs;Bo===null&&!Ur&&Lc(()=>{e.started||e.flush()})}return st}activate(){st=this,Pt=this,wl!==this.id&&(wl=null)}with_view(e){return Pt===this?e():Dg(()=>(this.activate(),e()))}get_record(e){var n=this.records?.get(e);return n}mark(e,n,s=null){var i=e.reactions;if(i!==null)for(var r=wo(),o=i.length,a=0;a<o;a++){var c=i[a],u=c.f;if(!(!r&&c===Qe)){var d=(u&at)===0;if((u&ze)!==0){d&&rn(c,n);var f=c;f.mv!==Yo&&(f.mv=Yo,this.mark(f,sn,s))}else if(d){var v=c;(u&zn)!==0&&gs!==null&&(rn(v,n),gs.add(v)),s!==null?(rn(v,n),s.push(v)):this.schedule(v,n)}}}}schedule(e,n){if(Zl=e,Bo===this||!this.started&&!this.is_fork&&e===We){this.#g(e,n);return}if(!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&Pt===null){this.#g(e,n);return}(e.f&Jr)===0&&(n=sn),this.#m(e,n)}#g(e,n){(e.f&at)===0&&rn(e,n),this.#t.push(e)}#S(e=!1){var n=this.records;if(n!==null){this.records=null;for(const[i,r]of n)if((i.f&(ze|Rt))===0){var s=!1;e&&!s&&mp(i,r),fy(i)}}}#A(){}#f(){if(this.linked){var e=this.prev,n=this.next;e===null?Ti=n:e.next=n,n===null?Hi=e:n.prev=e,this.linked=!1,this.#S()}}}let Cg=null;function Tg(t){return Ag(t)}function Ag(t){var e=Ur,n=Pt!==st?Pt:null;Ur=!0;try{for(var s;;){if(_g(),st===null)return s;st.flush()}}finally{Ur=e,Pt=n}}function Ng(){try{cg()}catch(t){za(t,Zl)}}var Wo=!1,Gi=null;let gs=null,Gs=null;function xg(t){if((t.f&(ki|ii))!==ki)return!1;for(var e=t.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(t),!0;return!1}function Wd(t,e=null){var n=t.length;if(n===0)return e;for(var s=0;s<n;){var i=t[s++];if((i.f&(Rt|Jt))===0&&!st?.is_skipped(i)&&!xg(i)&&Gc(i)){gs=new Set;var r=eo;if(no(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&Ka(i),gs?.size>0){var o=bt;e!==null&&ua(e);var a=Gs;Gs=new Map(e);try{for(const u of gs){if((u.f&(Rt|Jt))!==0||st?.is_skipped(u))continue;const d=[u];let f=u.parent;for(;f!==null;)gs.has(f)&&(gs.delete(f),d.push(f)),f=f.parent;for(let v=d.length-1;v>=0;v--){const g=d[v];(g.f&(Rt|Jt))!==0||st?.is_skipped(g)||no(g)}}}finally{Gs=a,gs?.clear(),bt=o}}if(eo!==r&&st!==null&&Gi!==null)for(const u of Gi){var c=st.current.get(u);c!==void 0&&c.wv>r&&(e??=new Map).set(u,c)}}Gi?.clear()}return gs=null,e}function Rg(t,e){for(var n=t.next;n!==null&&(n.is_fork||!n.current.has(e));)n=n.next;return n}function Pg(t,e){Kc(),t.v=e.v,t.wv=e.wv,t.f=e.e?t.f|xn:t.f&~xn,(t.f&ze)!==0&&(t.f|=Rn,yo(t))}let Mg=!1;function Dg(t){var e=Pt;Pt=null;try{return t()}finally{Pt=e}}function Ff(t,e){rn(t,0);for(var n=t.first;n!==null;)Ff(n),n=n.next}function Xr(t,e){var n={f:0,v:t,reactions:null,equals:Af,rv:0,wv:0};return n}function V(t,e){const n=Xr(t);return ap(n),n}function Og(t,e=!1,n=!0){const s=Xr(t);return e||(s.equals=Nf),go&&n&&ut!==null&&ut.l!==null&&(ut.l.s??=[]).push(s),s}function Qo(t){if(We!==null){var e=We.f;((e&Yl)!==0||!es&&(e&(ze|zn|nr))!==0)&&wo()&&(ts===null||!ts.has(t))&&hg()}}function w(t,e,n=!1){return Qo(t),Hs(t,e,n)}function Hs(t,e,n=!1){let s=n?Nt(e):e;return tc(t,s,Go)}function tc(t,e,n=null){var s=t.equals(e)&&(t.f&xn)===0,i=is?.get(t);if(!s||i!==void 0){var r=rs.ensure();(t.f&(ze|at|Rn))===(ze|at)&&Fc(t),r.capture(t,e,s,!1,n),wo()&&Qe!==null&&(Qe.f&(at|sn|En|wn))===0&&oy(t)}else ls&&Uc(t);return e}function $d(t){Hs(t,t.v+1)}function Hd(t){var e=ls&&t.wv<=qa?bt?.reverted_values.get(t):void 0;return(e??is?.get(t)??t).v}function Nt(t){if(typeof t!="object"||t===null||bi in t||If in t)return t;const e=Oc(t);if(e!==Ud&&e!==$m)return t;var n=new Map,s=Fi(t),i=V(0),r=Ei,o=u=>{if(Ei===r)return u();var d=We,f=Ei;os(null),zd(r);var v=u();return os(d),zd(f),v},a=t;s&&n.set("length",V(t.length));var c=(u,d)=>o(()=>{var f=d?.writable?d.value:Qt,v=V(f);try{v.v=Nt(f)}catch{}return v});return new Proxy(a,{defineProperty(u,d,f){(!("value"in f)||f.configurable===!1||f.enumerable===!1||f.writable===!1)&&ug(),Qo(i);var v=n.get(d);return v===void 0?o(()=>{var g=V(f.value);return n.set(d,g),g}):Hs(v,f.value,!0),!0},deleteProperty(u,d){Qo(i);var f=n.get(d);if(f===void 0){var v=ms(u,d);if(v===void 0)return!0;f=c(d,v),n.set(d,f)}else if(Pr(f)===Qt)return ls&&Uc(f,i),!0;return Hs(f,Qt),$d(i),!0},get(u,d,f){if(d===bi)return t;var v=n.get(d);if(v===void 0){var g=d in u,b=g?ms(u,d):void 0;(!g||b?.writable||!b&&We!==null)&&(v=o(()=>{var E=b?Nt(u[d]):Qt,x=V(E);return x}),n.set(d,v))}if(v!==void 0){var A=l(v);return A!==Qt?A:Reflect.get(e,d,f)}return Reflect.get(u,d,f)},getOwnPropertyDescriptor(u,d){this.has?.(u,d);var f=Reflect.getOwnPropertyDescriptor(u,d),v=n.get(d);if(v===void 0&&f===void 0&&We!==null&&(v=c(d,f),n.set(d,v)),v!==void 0){var g=l(v);if(g===Qt)return;if(f&&"value"in f)f.value=g;else return{enumerable:!0,configurable:!0,value:g,writable:!0}}return f},has(u,d){if(d===bi)return!0;var f=n.get(d),v=f===void 0&&Reflect.has(u,d);if(f!==void 0||(Qe!==null||We!==null)&&(!v||ms(u,d)?.writable)){f===void 0&&(f=o(()=>{var b=v?Nt(u[d]):Qt,A=V(b);return A}),n.set(d,f));var g=l(f);return g!==Qt||d in e}return v},set(u,d,f,v){Qo(i);var g=n.get(d),b=ms(u,d),A=g===void 0?b!==void 0:Pr(g)!==Qt;if(!A&&b===void 0&&d in u){var E=ms(e,d)??ms(Ud,d);if(!E?.writable||!ql(u))return!0}if(s&&d==="length")for(var x=f;x<Pr(g);x+=1){var R=n.get(x+"");R===void 0&&x in u&&(R=c(x+"",ms(u,x)),n.set(x+"",R)),R!==void 0&&Hs(R,Qt)}if(g===void 0)(!A||b?.writable)&&(g=c(d,b),Hs(g,Nt(f)),n.set(d,g));else{var O=o(()=>Nt(f));Hs(g,O)}if(b?.set&&b.set.call(v,f),!A){if(s&&typeof d=="string"){var K=n.get("length"),k=Number(d);Number.isInteger(k)&&k>=Pr(K)&&Hs(K,k+1)}$d(i)}return!0},ownKeys(u){l(i);var d=Reflect.ownKeys(u).filter(g=>{var b=n.get(g);return b===void 0||Hd(b)!==Qt});for(var[f,v]of n)Hd(v)!==Qt&&!Hm.call(u,f)&&d.push(f);return d},setPrototypeOf(){dg()}})}function ha(t){try{if(t!==null&&typeof t=="object"&&bi in t)return t[bi]}catch{}return t}function Uf(t,e){return Object.is(ha(t),ha(e))}var nc,Bf=Rf,Wf=Rf;function Lg(){if(nc===void 0){nc=window;var t=Element.prototype,e=Node.prototype,n=Text.prototype;Bf=ms(e,"firstChild").get,Wf=ms(e,"nextSibling").get,ql(t)&&(t[Ql]=void 0,t[Sf]=null,t[Ym]=void 0,t.__e=void 0),ql(n)&&(n[Jl]=void 0)}}function Fg(t){return document.createTextNode(t)}function ir(){return document.createTextNode("")}function Zn(t){return Bf.call(t)}function bo(t){return Wf.call(t)}function _(t,e){return Zn(t)}function lt(t,e=!1){{var n=Zn(t);return $g(n)&&Kf(n)===""?bo(n):n}}function M(t,e=!1){return Zn(t)}function p(t,e=1,n=!1){let s=t;for(;e--;)s=bo(s);return s}function Ug(t){t.textContent=""}function $f(){if(Gs===null)return!1;var t=Qe.f;return(t&ii)!==0}function Bg(t,e,n){return n?document.createElement(t,{is:n}):document.createElement(t)}function Zr(){return document.createDocumentFragment()}function Wg(t=""){return document.createComment(t)}function Hf(t,e,n=""){if(e.startsWith("xlink:")){t.setAttributeNS("http://www.w3.org/1999/xlink",e,n);return}return t.setAttribute(e,n)}function $g(t){return t instanceof Comment}function Vf(t){return t.nodeName}function Wc(t){return t.lastChild}function jf(t){return t.parentNode}function ks(t,e){return t.appendChild(e)}function ja(t,e){t.before(e)}function zf(t){t.remove()}function Hg(t,e){return t.removeChild(e)}function Vg(t,e){t.nodeValue=e}function Kf(t){return t.nodeValue}function jg(t,e){t.value=e??""}function zg(t,e){t.checked=e}function Kg(t,e){return t.getAttribute(e)}function $c(t,e){t.removeAttribute(e)}function qg(t,e){return t.hasAttribute(e)}function Gg(t,e){t.innerHTML=e}function qf(t,e){return document.importNode(t,e)}function Gf(t,e,n,s){t.addEventListener(e,n,s)}function Yg(t,e,n,s){t.removeEventListener(e,n,s)}function Qg(t,e,n){t.classList.toggle(e,n)}function Jg(t){var e=Qe;if(e===null)return t;if((e.f&ii)===0&&(e.f&ki)===0)throw t;za(t,e)}function za(t,e){if(t===Tf)throw t;if(!(e!==null&&(e.f&Rt)!==0)){for(;e!==null;){if((e.f&Ef)!==0&&(e.f&(Rt|aa))===0){if((e.f&ii)===0)throw t;try{e.b.error(t);return}catch(n){t=n}}e=e.parent}throw t}}function Yf(t){Qe===null&&(We===null&&lg(),ag()),ls&&og()}function Xg(t,e){var n=e.last;n===null?e.last=e.first=t:(n.next=t,t.prev=n,e.last=t)}function Ns(t,e){var n=Qe;n!==null&&(n.f&Jt)!==0&&(t|=Jt);var s={ctx:ut,deps:null,dv:null,edges:null,nodes:null,f:t|at|bn,first:null,fn:e,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:Of},i=s;if((t&ki)!==0)Br!==null?Br.push(s):rs.ensure().schedule(s,at);else if(e!==null){try{no(s)}catch(o){throw Kn(s),o}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&(i.f&mo)===0&&(i=i.first,(t&zn)!==0&&(t&tr)!==0&&i!==null&&(i.f|=tr))}if(i!==null&&(i.parent=n,n!==null&&Xg(i,n),We!==null&&(We.f&ze)!==0&&(t&wn)===0)){var r=We;(r.effects??=[]).push(i)}return s}function Zg(){return We!==null&&!es}function Qf(t){const e=Ns(0,null);return rn(e,0),e.teardown=t,e}function ri(t){Yf();var e=Qe.f,n=!We&&(e&En)!==0&&ut!==null&&!ut.i;if(n){var s=ut;(s.e??=[]).push(t)}else return Jf(t)}function Jf(t){return Ns(ki,t)}function ey(t){return Yf(),Ns(0,t)}function ty(t){rs.ensure();const e=Ns(wn|mo,t);return(n={})=>new Promise(s=>{n.outro?rr(e,()=>{Kn(e),s(void 0)}):(Kn(e),s(void 0))})}function ny(t){return Ns(ki,t)}function Xf(t,e=0){return Ns(e,t)}function j(t,e=[],n=[],s=[]){gg(s,e,n,i=>{Ns(0,()=>{t(...i.map(l))})})}function Hc(t,e=0){var n=Ns(zn|e,t);return n}function Qs(t){return Ns(En|mo,t)}function Zf(t){var e=t.teardown;if(e!==null){t.teardown=null;const n=ls,s=qa,i=bt,r=We;jd(!0),os(null);try{e.call(null)}catch(o){za(o,t.parent)}finally{jd(n,s),Xl(i),os(r)}}}function Vc(t,e=!1,n=null){var s=n===null?t.first:n.next;for(n===null&&(t.first=t.last=null);s!==null;){var i=s.next;(s.f&wn)!==0?(n!==null&&Ka(s),ep(s)):Kn(s,e),s=i}}function sy(t){for(var e=t.first;e!==null;){var n=e.next;(e.f&wn)!==0?(Ka(e),ep(e)):(e.f&En)===0&&Kn(e),e=n}}function ep(t){t.parent=t.prev=t.next=null,kg(t)}function Kn(t,e=!0){var n=!1;try{e&&t.nodes!==null&&t.nodes.end!==null&&(iy(t.nodes.start,t.nodes.end),n=!0),t.f|=aa,Vc(t,e&&!n),Yc(t);var s=t.nodes&&t.nodes.t;if(s!==null)for(const r of s)r.stop();Zf(t)}finally{}t.f^=aa,t.f|=Rt;var i=t.parent;i!==null&&i.first!==null&&Ka(t),t.next=t.prev=t.teardown=t.ctx=t.deps=t.dv=t.edges=t.fn=t.nodes=t.ac=t.b=t.r=null}function iy(t,e){for(;t!==null;){var n=t===e?null:bo(t);zf(t),t=n}}function Ka(t){var e=t.parent,n=t.prev,s=t.next;n!==null&&(n.next=s),s!==null&&(s.prev=n),e!==null&&(e.first===t&&(e.first=s),e.last===t&&(e.last=n))}function rr(t,e,n=!0){var s=[];t.f|=oa,tp(t,s,!0);var i=()=>{n&&Kn(t),e&&e()},r=s.length;if(r>0){var o=bt,a=()=>{if(!--r){var u=bt;try{o&&(o.derived_cache?.clear(),Xl(o)),i()}finally{o&&Xl(u)}}};for(var c of s)c.out(a)}else i()}function tp(t,e,n){if((t.f&Jt)===0){t.f^=Jt;var s=t.nodes&&t.nodes.t;if(s!==null)for(const a of s)(a.is_global||n)&&e.push(a);for(var i=t.first;i!==null;){var r=i.next;if((i.f&(wn|kt))===0){var o=(i.f&tr)!==0||(i.f&En)!==0&&(t.f&zn)!==0;tp(i,e,o?n:!1)}i=r}}}function Js(t){if((t.f&(oa|Jt))!==0){var e=(t.f&kt)===0;e&&(t.f&=~oa),np(t,!0,e)}}function np(t,e,n){t.f&=~Jt;var s=sr;((t.f&(at|sn))!==0||s)&&rs.ensure().schedule(t,sn);for(var i=t.first;i!==null;){var r=i.next,o=(i.f&tr)!==0||(i.f&En)!==0;(i.f&(oa|wn|kt))===0&&np(i,o?e:!1,n),i=r}var a=t.nodes&&t.nodes.t;if(n&&a!==null)for(const c of a)(c.is_global||e)&&c.in()}function sp(t,e){if(t.nodes)try{for(var n=t.nodes.start,s=t.nodes.end;n!==null;){var i=n===s?null:bo(n);ks(e,n),n=i}}finally{}}let Vd=!1;function ry(){Vd||(Vd=!0,Gf(document,"reset",t=>{if(!(t.target instanceof HTMLFormElement))return;const e=t.target;Promise.resolve().then(function n(){if(t.eventPhase!==Event.NONE){setTimeout(n);return}if(!t.defaultPrevented){var s=Reflect.get(HTMLFormElement.prototype,"elements",e);for(const i of s)i[qo]?.()}})},{capture:!0}))}function ip(t){var e=We,n=Qe;os(null),oi(null);try{return t()}finally{os(e),oi(n)}}function jc(t,e,n,s=n){t.addEventListener(e,()=>ip(n));const i=t[qo];i?t[qo]=()=>{i(),s(!0)}:t[qo]=()=>s(!0),ry()}function rp(t,e){return e!==null&&typeof e=="object"?t.some(n=>n===e||ha(n)===e):t.includes(e)}function bl(t,e){if(Fi(t)&&e.some(o=>o!==null&&typeof o=="object")){var n=new Map;for(var s of t){var i=ha(s);i!==s&&n.set(i,s)}for(var r=0;r<e.length;r++)e[r]=n.get(e[r])??e[r]}return Nt(e)}let ls=!1,qa=0;function jd(t,e=eo){ls=t,qa=e}let op={v:void 0,wv:0,e:!1,assigned:!1},We=null,Jo=null,es=!1;function os(t){We=t}let Qe=null;function oi(t){Qe=t}let ts=null;function ap(t){We!==null&&((We.f&Jr)!==0||(We.f&ze)!==0)&&(ts??=new Set).add(t)}let ht=null,Wr=null,Xn=null;function oy(t){Jo!==null&&(Xn??=[]).push(t)}let eo=1;const lp=[];let Tn=1,Yi=1;function zc(){return Yi-Tn-(ht===null?0:ht.length)}let ay=0,Ei=0;function zd(t){Ei=t}let to=0,cp=null,fa=0;function Kc(){(to!==0||is!==null)&&(cp?.clear(),fa=Bc())}function ly(){to=0,cp=null}function qc(t=!1){return t||Kc(),++eo}function up(t){return ca(t),t.wv}function sc(t,e,n=null){if(t!==null)for(var s=0;s<e.length;s++){var i=up(t[s]);if(Ai(n))return!0;if(i!==e[s])return!1}return!0}function dp(t,e,n=null,s=null){if(t!==null)for(var i=0;i<t.length;i++){if(Ai(n))return!1;var r=t[i];if((r.f&ze)===0){if(up(r)>e)return!0;continue}var o=r;if(ca(r),Ai(n))return!1;if(o.wv>e){var a=o===r?(r.f&Rn)!==0:!("dv"in o);if(a)return!0;if(s===null)s=new Set;else if(s.has(o))continue;if(dp(o.deps,e,n,s))return!0;s.add(o)}}return!1}function hp(t){return(t.f&(zn|nr))!==0&&Pt?.get_record(t)||t}function fp(t){var e=(t.f&ze)!==0?t.parent:t;return Ai(e)?null:e}function Ai(t){return t!==null&&(t.f&Rt)!==0}function Gc(t){var e=t.f;if((e&(at|sn))===0)return!1;if((e&(at|Rn))===at)return!0;var n=fp(t);if((e&Rn)!==0){if(dp(t.deps,t.wv,n))return!0}else{var s=hp(t),i=s.deps,r=s.dv;if(r===null)return!0;if(to!==0&&(e&(bn|ze))===ze&&is===null){var o=t,a=fa;if(o.mv===a)return!1;if(!sc(i,r,n))return!0;a===fa&&!Ai(n)&&(o.mv=a)}else if(!sc(i,r,n))return!0}return Ai(n)||(e&bn)!==0&&rn(t,0),!1}function pp(t,e,n,s=at){var i=t.reactions;if(i!==null&&!(ts!==null&&ts.has(t)))for(var r=0;r<i.length;r++){var o=i[r];if((o.f&ze)!==0){var a=o;if(a.mv===n)continue;a.mv=n,pp(a,e,n,sn)}else e===o&&rs.ensure().schedule(e,s)}}let zi=null;function cy(t){return(t&nr)===0&&(t&(zn|ii))!==(zn|ii)?!1:Pt!==null&&Pt===st}function vp(t){var e=ht,n=Tn,s=Wr,i=Xn,r=We,o=Jo,a=ts,c=ut,u=es,d=Ei,f=t.f,v=t.deps;Tn=Yi,ht=null,Wr=null,Xn=null,We=(f&(En|wn))===0?t:null,ts=null,Jo=t,la(t.ctx),es=!1,Ei=++ay;var g=zi;zi=null;try{t.f|=Jr;var b=t.fn,A=b();if(t.f|=ii,qd(t,f,A,!1),Xn!==null&&wo()&&!es&&Yi>Tn&&(t.f&(ze|sn|at))===0)for(var E=Bc(),x=0;x<Xn.length;x++)pp(Xn[x],t,E);return Xn!==null&&r!==null&&r===o&&r!==t&&(i===null?i=Xn:i.push(...Xn)),A}catch(O){var R=O;try{Mg&&f&ze,R=Jg(O)}finally{qd(t,f,R,R===O)}return R}finally{zi?.signal,ht!==null&&Kd(ht,ht.length),v!==null&&Kd(v,zc()),t.f^=Jr,Yi=Tn,Tn=n,ht=e,Wr=s,Xn=i,We=r,Jo=o,ts=a,la(c),es=u,Ei=d,zi=g}}function Kd(t,e){if(Tn===1)for(let n=0;n<e;n++)t[n].rv=0;else for(let n=e-1;n>=0;n--)t[n].rv=lp.pop()}function qd(t,e,n,s){var i=t.deps,r=Yi-Tn,o=t.dv;if((t.f&Rt)===0){if((e&ze)!==0&&ls){_y(i,r,e,n,s);return}if((e&ze)!==0&&is===null&&Ti!==null&&Ti.next!==null&&dy(t,e),ht===null&&is===null&&o!==null&&r===i?.length&&t.edges===i&&(e&(zn|nr))===0){for(var a=0;a<r;a++)o[a]=i[a].wv;o.length!==r&&(o.length=r),(e&ze)!==0&&_p(t,n,s);return}uy(t,e,r,n,s)}}function _p(t,e,n){var s=t.f&~Rn;(n||(s&xn)!==0||!t.equals(e))&&(t.v=e,t.wv=qc(!0),s=n?s|xn:s&~xn),t.f=s,yo(t)}function uy(t,e,n,s,i){var r=cy(e),o=t.deps,a=o,c=zc();(ht!==null||c!==o?.length)&&(a=c===0?ht:o.slice(0,c).concat(ht??[]));for(var u=(!r&&is===null?t.dv:Wr)??[],d,f=0;f<n;f++)u[f]=a[f].wv;u.length!==n&&(u.length=n);var v=r||gp(t),g=Zg()&&(t.f&bn)!==0,b=t.edges;if(r&&b!==null){if(ht!==null){t.edges=b=b.slice();for(d of ht)fr.call(b,d)||(b.push(d),g&&(d.reactions??=[]).push(t))}}else if(!v&&b===o){if(b!==null)for(f=c;f<b.length;f++)pa(t,b[f]);if(g&&ht!==null)for(d of ht)(d.reactions??=[]).push(t);t.edges=a}else{var A=new Set(a);if(v)for(var E=Ti;E!==null;E=E.next)for(d of E.records?.get(t)?.deps??[])A.add(d);var x=v?Array.from(A):a;for(d of b??[])A.delete(d)||pa(t,d);if(g)for(d of A)(d.reactions??=[]).push(t);t.edges=x}if(r){var R=Pt;(R.records??=new Map).set(t,(e&ze)!==0?{deps:a,dv:u,v:s,e:i,wv:hy(t),ac:zi}:{deps:a,dv:u,ac:zi})}else t.deps=a,t.dv=u,(e&ze)!==0&&(_p(t,s,i),Pt?.records?.delete(t))}function dy(t,e){var n=t.dv;if(!(n===null||n.length===0||(e&Rn)!==0))for(var s,i=Ti;i!==null;i=i.next)i!==Pt&&!i.records?.has(t)&&(s??={deps:t.deps,dv:n.slice(),v:t.v,wv:t.wv,e:(e&xn)!==0},(i.records??=new Map).set(t,s))}function hy(t,e,n,s){return t.wv}function mp(t,e){if(t.deps=e.deps,t.dv=(t.f&ze)!==0?e.dv.slice():e.dv,(t.f&ze)!==0){var n=t;n.v=e.v,n.wv=e.wv,n.f=(e.e?n.f|xn:n.f&~xn)&~Rn,yo(n)}t.ac=e.ac??null,e.ac=null}function gp(t){for(var e=Ti;e!==null;e=e.next)if(e.records?.has(t))return!0;return!1}function fy(t){var e=t.edges,n=t.deps;if(!(e===n||gp(t))){for(var s of e)(n===null||!fr.call(n,s))&&pa(t,s);t.edges=n}}function yp(t,e){var n=t.reactions??=[];fr.call(n,e)||n.push(e)}function pa(t,e){let n=e.reactions;if(n!==null){var s=Wm.call(n,t);if(s!==-1){var i=n.length-1;i===0?n=e.reactions=null:(n[s]=n[i],n.pop())}}if(n===null&&(e.f&ze)!==0&&(ht===null||!fr.call(ht,e))){var r=e;(r.f&bn)!==0&&(r.f^=bn),r.v!==Qt&&yo(r),bg(r),Yc(r)}}function Yc(t){var e=t.edges;if(e!==null)for(var n=0;n<e.length;n++)pa(t,e[n])}function no(t){var e=t.f;if((e&Rt)===0){rn(t,0);var n=Qe;Qe=t;try{if((e&(zn|Km))!==0?sy(t):Vc(t),Zf(t),(t.f&Rt)!==0)return;var s=vp(t);t.teardown=typeof s=="function"?s:null,(e&(En|wn))===0&&(t.wv=eo);var i;yf&&pg&&(t.f&at)!==0&&t.edges}finally{Qe=n}}}async function py(){await Promise.resolve(),Tg()}function l(t){var e=t.f,n=(e&ze)!==0,s=!1,i=null,r=!1;if(We!==null&&!es){var o=Qe!==null&&(Qe.f&Rt)!==0;if(!o&&(ts===null||!ts.has(t))){s=n&&(t.f&bn)===0&&(We.f&bn)!==0;var a=We.deps;if((We.f&Jr)!==0)t.rv<Tn&&(Tn!==1&&lp.push(t.rv),t.rv=Yi++,ht!==null?ht.push(t):(a===null||a[t.rv-Tn]!==t)&&(ht=[t])),r=!0;else{i=We;var c=We.edges;(c===null||!fr.call(c,t))&&(We.edges=c===null?[t]:[...c,t]),yp(t,We)}}}if(ls){var u=bp(t);if(u!==void 0){if(u.e)throw u.v;return u.v}}var d;if(n){var f=t,v=(e&ii)===0&&f.edges===null;if(s&&(f.f|=bn),(e&bn)===0&&!v){var g=to===0;g&&(to=1,fa=Bc());try{is===null&&ca(f)}finally{g&&ly(),s&&(Lf(f),wp(f))}}else ca(f);if(d!==void 0&&r){var b=t.rv-Tn,A=Wr??=new Array(b+1),E=A[b];E===void 0?A[b]=d.wv:E!==d.wv&&(A[b]=-1)}}if(i!==null&&vy(i,t,d===void 0?t.wv:d.wv),d!==void 0&&d!==t){if(d.e)throw d.v;return d.v}if((t.f&xn)!==0)throw t.v;return t.v}function vy(t,e,n){var s=hp(t),i=s.deps;s.dv!==null&&(i===null||!fr.call(i,e))&&(s.deps=i===null?[e]:[...i,e],s.dv.push(n))}function wp(t){if(t.f|=bn,t.edges!==null)for(const e of t.edges)yp(e,t),(e.f&ze)!==0&&(e.f&bn)===0&&(Lf(e),wp(e))}function _y(t,e,n,s,i){for(var r=0,o=zc(),a=0;a<e;a++){var c=a<o?t[a]:ht[a-o];r=Math.max(r,Ep(c))}op={v:s,wv:r,e:i,assigned:(n&Rn)!==0}}function bp(t){var e=t.wv>qa?void 0:bt?.reverted_values.get(t);if((t.f&ze)===0)return e;var n=t,s=(bt??ua()).derived_cache??=new Map,i=s.get(n);if(i!==void 0)return i;var r=e??is?.get(n),o=r===void 0?(n.f&Rn)!==0:r.assigned,a=r===void 0&&!o?n.dv:null,c=n.deps??[],u=o||a!==null,d=a?.length??c.length;r??={v:n.v,wv:n.wv,e:(n.f&xn)!==0,assigned:(n.f&Rn)!==0};for(var f=0;u&&f<d;f++){var v=Ep(c[f]);u=a===null?v<=r.wv:v===a[f]}return u?i=r:(Fc(n),i=op,r.wv<i.wv&&!r.e&&!i.e&&n.equals.call(r,i.v)&&(i.wv=r.wv)),s.set(n,i),i}function Ep(t){return(bp(t)??is?.get(t)??t).wv}function pr(t){var e=es;try{return es=!0,t()}finally{es=e}}function my(t){if(!(typeof t!="object"||!t||t instanceof EventTarget)){if(bi in t)ic(t);else if(!Array.isArray(t))for(let e in t){const n=t[e];typeof n=="object"&&n&&bi in n&&ic(n)}}}function ic(t,e=new Set){if(typeof t=="object"&&t!==null&&!(t instanceof EventTarget)&&!e.has(t)){e.add(t),t instanceof Date&&t.getTime();for(let s in t)try{ic(t[s],e)}catch{}const n=Oc(t);if(n!==Object.prototype&&n!==Array.prototype&&n!==Map.prototype&&n!==Set.prototype&&n!==Date.prototype){const s=bf(n);for(let i in s){const r=s[i].get;if(r)try{r.call(t)}catch{}}}}}const gy=["touchstart","touchmove"];function yy(t){return gy.includes(t)}const Mr=Symbol("events"),Xo=Symbol("propagation stopped at"),Ip=new Set,rc=new Set;function wy(t,e,n,s={}){function i(...r){var o=r[0];if(s.capture||oc.call(e,o),s.capture||o[Xo]!==e)return ip(()=>n?.call(this,o))}return Gf(e,t,i,s),i}function Sp(t,e,n,s,i){var r={capture:s,passive:i},o=wy(t,e,n,r);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&Qf(()=>{Yg(e,t,o,r)})}function $(t,e,n){(e[Mr]??={})[t]=n}function Gn(t){for(var e=0;e<t.length;e++)Ip.add(t[e]);for(var n of rc)n(t)}const $o=new Map;function by(t){var e=new Set,n=s=>{for(var i=0;i<s.length;i++){var r=s[i];if(!e.has(r)){e.add(r);var o=yy(r);for(const u of[t,document]){var a=$o.get(u);a===void 0&&(a=new Map,$o.set(u,a));var c=a.get(r);c===void 0?(u.addEventListener(r,oc,{passive:o}),a.set(r,1)):a.set(r,c+1)}}}};return n(Ha(Ip)),rc.add(n),()=>{for(var s of e)for(const o of[t,document]){var i=$o.get(o),r=i.get(s);--r==0?(o.removeEventListener(s,oc),i.delete(s),i.size===0&&$o.delete(o)):i.set(s,r)}rc.delete(n)}}let El=null,Il=!1;function oc(t){var e=this,n=t.cancelBubble;if(!(n&&t[Xo]===e)){n||delete t[Xo];var s=e.ownerDocument,i=t.type,r=t.composedPath?.()||[],o=r[0]||t.target;El=t,Il||(Il=!0,setTimeout(()=>{Il=!1,El=null}));var a=0,c=El===t&&t[Mr];if(c){var u=r.indexOf(c);if(u!==-1&&(e===document||e===window)){t[Mr]=e;return}var d=r.indexOf(e);if(d===-1)return;u<=d&&(a=u)}if(o=r[a]||t.target,o!==e){wf(t,"currentTarget",{configurable:!0,get(){return o||s}});var f=We,v=Qe;os(null),oi(null);try{for(var g,b=[];o!==null&&o!==e;){try{var A=o[Mr]?.[i];A!=null&&(!o.disabled||t.target===o)&&A.call(o,t)}catch(E){g?b.push(E):g=E}if(t.cancelBubble){n||(t[Xo]=e);break}a++,o=a<r.length?r[a]:null}if(g){for(let E of b)queueMicrotask(()=>{throw E});throw g}}finally{o=null,t[Mr]=e,delete t.currentTarget,os(f),oi(v)}}}}const Ey=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:t=>t});function Iy(t){return Ey?.createHTML(t)??t}function kp(t){var e=Bg("template");return Gg(e,Iy(t.replaceAll("<!>","<!---->"))),e.content}function or(t,e){var n=Qe;n.nodes===null&&(n.nodes={start:t,end:e,a:null,t:null})}function C(t,e){var n=(e&Cf)!==0,s,i=!t.startsWith("<!>");return()=>{s===void 0&&(s=kp(i?t:"<!>"+t),n||(s=Zn(s)));var r=qf(s,!0);if(n){var o=Zn(r),a=Wc(r);or(o,a)}else or(r,r);return r}}function Sy(t,e,n="svg"){var s=!t.startsWith("<!>"),i=(e&Cf)!==0,r=`<${n}>${s?t:"<!>"+t}</${n}>`,o;return()=>{if(!o){var a=kp(r),c=Zn(a);if(i)for(o=Zr();Zn(c);)ks(o,Zn(c));else o=Zn(c)}var u=qf(o,!0);if(i){var d=Zn(u),f=Wc(u);or(d,f)}else or(u,u);return u}}function Bt(t,e){return Sy(t,e,"svg")}function Zo(t=""){{var e=Fg(t+"");return or(e,e),e}}function $n(){var t=Zr(),e=Wg(""),n=ir();return ks(t,e),ks(t,n),or(e,n),t}function y(t,e){t!==null&&ja(t,e)}var ky=tr|mo;class Cy{parent;is_pending=!1;transform_error;#n;#l=null;#e;#s;#i;#r=null;#t=null;#o=null;#a=null;local_pending_count=0;#k=!1;#u=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,n,s,i){this.#n=e,this.#e=n,this.#s=r=>{var o=Qe;o.b=this,o.f|=Ef,s(r)},this.parent=Qe.b,this.transform_error=i??this.parent?.transform_error??(r=>r),this.#i=Hc(()=>{this.#v()},ky)}#y(){try{this.#r=Qs(()=>this.#s(this.#n))}catch(e){this.error(e)}}#d(e){const n=this.#e.failed,{reset:s,invoke_onerror:i}=this.#p(e);Lc(i),n&&(this.#o=Qs(()=>{n(this.#n,()=>e,()=>s)}))}#p(e){var n=!1,s=!1;const i=()=>{if(!this.#h()){if(n){sg();return}n=!0,s&&fg(),this.#o!==null&&rr(this.#o,()=>{this.#o=null}),this.#_(()=>{this.#v()})}};return{reset:i,invoke_onerror:()=>{if(!this.#h())try{s=!0,this.#e.onerror?.(e,i),s=!1}catch(o){za(o,this.#i&&this.#i.parent)}}}}#h(){return(this.#i.f&(Rt|aa))!==0}#w(){this.#e.pending}#v(){try{this.local_pending_count=0,this.#r=Qs(()=>{this.#s(this.#n)});const s=sr?this.#e.pending:void 0;var e=rs.ensure(),n;s&&this.is_ready(e)}catch(s){this.error(s)}}defer_effect(e){this.#u.push(e)}#_(e){var n=Qe,s=We,i=ut;oi(this.#i),os(this.#i),la(this.#i.ctx);try{return rs.ensure().with_view(e)}finally{oi(n),os(s),la(i)}}is_ready(e){return e.is_boundary_ready(this.#r)}reveal(){if(this.is_pending=!1,this.#t&&rr(this.#t,()=>{this.#t=null}),this.#a)try{ja(this.#n,this.#a),this.#a=null}finally{}}queue_effects(e){for(const n of this.#u)rn(n,at),e.push(n);this.#u.length=0}update_effect_pending(e){}error(e){throw e}#b(e){}}function S(t,e){var n=e==null?"":typeof e=="object"?`${e}`:e;n!==(t[Jl]??=Kf(t))&&(t[Jl]=n,Vg(t,`${n}`))}function Ty(t,e){return Ay(t,e)}function Ay(t,e){try{return Ny(t,e)}finally{}}function Ny(t,{target:e,anchor:n,props:s={},events:i,context:r,intro:o=!0,transformError:a,renderer:c}){var u=void 0,d=ty(()=>{var f=n??ks(e,ir());new Cy(f,{pending:()=>{}},g=>{fn({});var b=ut;r&&(b.c=r),i&&(s.$$events=i),u=t(g,s)||Df(),pn()},a);var v=c?null:by(e);return()=>{if(v?.(),f!==n){var g=jf(f);g&&Hg(g,f)}}});return xy.set(u,d),u}let xy=new WeakMap;class Ry{anchor;#n=new Map;#l=new Map;#e=new Map;#s=new Set;#i=!0;#r=null;#t=null;constructor(e,n=!0){this.anchor=e,this.#i=n,this.#r=Of}#o(e,n){if(this.#n.has(n)){if(e&&n.is_skipped(e)){rn(e,at),this.#a(n);return}try{var s=this.#n.get(n),i=this.#l.get(s);if(i)Js(i),this.#s.delete(s);else{var r=this.#e.get(s);r&&(this.#l.set(s,r.effect),this.#e.delete(s),zf(Wc(r.fragment)),ja(this.anchor,r.fragment),i=r.effect,i.f&=~kt,Js(i))}this.#a(n);for(const[o,a]of this.#l){if(o===s||this.#s.has(o))continue;const c=()=>{if(Array.from(this.#n.values()).includes(o)){var d=Zr();sp(a,d),a.f|=kt,Js(a),ks(d,ir()),this.#e.set(o,{effect:a,fragment:d})}else Kn(a);this.#s.delete(o),this.#l.delete(o)};this.#i||!i?(this.#s.add(o),rr(a,c,!1)):c()}}finally{}}}#a=e=>{for(const s of this.#n.keys())(s===e||!s.linked)&&this.#n.delete(s);const n=Array.from(this.#n.values());for(const[s,i]of this.#e)n.includes(s)||(Kn(i.effect),this.#e.delete(s))};ensure(e,n){var s=st,i=$f();if(n&&!this.#l.has(e)&&!this.#e.has(e))if(i){var r=Zr(),o=ir();ks(r,o);var a=Qs(()=>n(o));a.f|=kt,s.unskip_new_effect(a),this.#e.set(e,{effect:a,fragment:r})}else this.#l.set(e,Qs(()=>n(this.anchor)));if(this.#n.set(s,e),i||sr){for(const[u,d]of this.#l)u===e?s.unskip_effect(d):s.skip_effect(d);for(const[u,d]of this.#e)u===e?s.unskip_effect(d.effect):s.skip_effect(d.effect);this.#t??=this.#o.bind(this,Qe),s.oncommit(this.#t),s.ondiscard(this.#a)}else if(this.#o(null,s),s!==null&&s.has_skipped_branches){var c=this.#l.get(e);c!==void 0&&s.unskip_effect(c)}}}function G(t,e,n=!1){var s=new Ry(t),i=n?tr:0;function r(o,a){s.ensure(o,a)}Hc(()=>{var o=!1;e((a,c=0)=>{o=!0,r(c,a)}),o||r(-1,null)},i)}function Py(t){return typeof t=="object"?My(t):t??""}const va=/[ \t\n\r\f\v\u00a0\ufeff]+/;function My(t){var e=[],n=new Map;function s(o){var a=e.length;if(e.push(o),!va.test(o)){var c=n.get(o);c?c.push(a):n.set(o,[a])}}function i(){for(e.pop();e[e.length-1]==="";)e.pop()}function r(o){if(o){if(typeof o=="string"||typeof o=="number"){e.length&&s(" ");for(var a of(""+o).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g)||[])s(a)}else if(Fi(o))for(var c=0;c<o.length;c++)r(o[c]);else if(typeof o=="object")for(var u in o){var d=o[u];if(d&&u)r(u);else if(d===!1)for(var f of u.split(va)){var v=n.get(f);if(v){n.delete(f);for(var g of v)g<e.length-2?e[g]=e[g+1]="":(i(),i())}}}}}return r(t),e.join("")}function Dy(t,e){for(var n=0;(n=t.indexOf(e,n))>=0;){var s=n+e.length;if((n===0||va.test(t[n-1]))&&(s===t.length||va.test(t[s]))){if(s===t.length)return t.substring(0,n-1);t=t.substring(0,n)+t.substring(s+1)}else n=s}return t}function Oy(t,e,n){var s=t==null?"":""+t;if(e&&(s=s?s+" "+e:e),n)for(var i of Object.keys(n))n[i]?s=s?s+" "+i:i:s.length&&(s=Dy(s,i));return s===""?null:s}function gn(t,e){return e}function Ly(t,e,n){for(var s=[],i=e.length,r,o=0;o<i;o++){let d=e[o];rr(d,()=>{if(r){if(r.pending.delete(d),r.done.add(d),r.pending.size===0){var f=t.outrogroups;ac(t,Ha(r.done)),f.delete(r),f.size===0&&(t.outrogroups=null)}}else s.push(d)},!1)}if(s.length===i){var a=n!==null&&t.pending.size===0;if(a){var c=n,u=jf(c);Ug(u),ks(u,c),t.items.clear()}ac(t,e,!a)}else{r={pending:new Set(e),done:new Set(s)};for(const d of s)r.pending.delete(d);(t.outrogroups??=new Set).add(r)}}function Cp(t){var e=new Set;for(const n of t.pending.values())for(const s of n)e.add(t.items.get(s).e);return e}function ac(t,e,n=!0){for(var s=t.pending.size>0?Cp(t):void 0,i=0;i<e.length;i++){var r=e[i];if(s?.has(r)){r.f|=kt;const o=Zr();sp(r,o),Js(r),r!==t.effect.last&&(Bn(t,r.prev,r.next),Bn(t,t.effect.last,r),Bn(t,r,null))}else Kn(e[i],n)}}function Fy(t,e){if(t.outrogroups!==null){for(const n of t.outrogroups)if(n.pending.has(e)||n.done.has(e))return!0}return!1}var Gd=new WeakMap,Yd={};function Qd(){var t=Gd.get(Yd);if(t)return t;var e=ir();return Gd.set(Yd,e),e}function Ve(t,e,n,s,i,r=null){var o=t,a=new Map,c=(e&kf)!==0;if(c){var u=t;o=ks(u,ir())}var d=null,f=Ci(()=>{var O=n();return Fi(O)?O:O==null?[]:Ha(O)}),v=new Map,g=0;function b(O){if((R.effect.f&Rt)===0){try{if(R.pending.delete(O),g===1)return;var K=l(f);R.fallback=d,Uy(R,K,o,e,s),d!==null&&(K.length===0?(d.f&kt)===0?Js(d):(d.f^=kt,Dr(d,null,o)):rr(d,()=>{d=null}))}finally{}E()}}function A(O){R.pending.delete(O),(R.effect.f&Rt)===0&&E()}function E(){for(var O,K=R.effect.last;K!==null;){var k=K.prev;if((K.f&En)!==0&&K!==d){if((K.f&kt)===0)break;O??=Cp(R),!O.has(K)&&!Fy(R,K)&&Kn(K)}K=k}}var x=Hc(()=>{for(var O=++g===1,K=l(f),k=K.length,L=new Set,ie=st,T=$f()||sr,Z=0;Z<k;Z+=1){var H=K[Z],J=s(H,Z),re=O?null:a.get(J);re?(re.v&&tc(re.v,H),re.i&&tc(re.i,Z),T&&ie.unskip_effect(re.e)):(re=By(a,O?o:Qd(),H,J,Z,i,e,n),O||(re.e.f|=kt),T&&ie.unskip_new_effect(re.e),a.set(J,re)),L.add(J)}if(k===0&&r&&!d&&(O?d=Qs(()=>r(o)):(d=Qs(()=>r(Qd())),d.f|=kt,T&&ie.unskip_new_effect(d))),T&&d!==null&&(k===0?ie.unskip_effect(d):ie.skip_effect(d)),k>L.size&&rg(),!O||T){if(v.set(ie,L),T){if(a.size!==L.size)for(const[N,F]of a)L.has(N)||ie.skip_effect(F.e);ie.oncommit(b),ie.ondiscard(A)}else if(b(ie),ie!==null&&ie.has_skipped_branches){for(const N of L){var ee=a.get(N);ee!==void 0&&ie.unskip_effect(ee.e)}k===0&&d!==null&&ie.unskip_effect(d)}}l(f)}),R={effect:x,flags:e,items:a,pending:v,outrogroups:null,fallback:d}}function Tr(t){for(;t!==null&&(t.f&En)===0;)t=t.next;return t}function Uy(t,e,n,s,i){var r=(s&Xm)!==0,o=e.length,a=t.items,c=Tr(t.effect.first),u,d=null,f,v=[],g=[],b,A,E,x;if(r)for(x=0;x<o;x+=1)b=e[x],A=i(b,x),E=a.get(A).e,(E.f&kt)===0&&(E.nodes?.a?.measure(),(f??=new Set).add(E));for(x=0;x<o;x+=1){if(b=e[x],A=i(b,x),E=a.get(A).e,t.outrogroups!==null)for(const J of t.outrogroups)J.pending.delete(E),J.done.delete(E);if((E.f&Jt)!==0&&(Js(E),r&&(E.nodes?.a?.unfix(),(f??=new Set).delete(E))),(E.f&kt)!==0)if(E.f^=kt,r&&E.nodes?.a?.unfix(),E===c)Dr(E,null,n),Js(E);else{var R=d?d.next:c;E===t.effect.last&&(t.effect.last=E.prev),E.prev&&(E.prev.next=E.next),E.next&&(E.next.prev=E.prev),Bn(t,d,E),Bn(t,E,R),Dr(E,R,n),Js(E),d=E,v=[],g=[],c=Tr(d.next);continue}if(E!==c){if(u!==void 0&&u.has(E)){if(v.length<g.length){var O=g[0],K;d=O.prev;var k=v[0],L=v[v.length-1];for(K=0;K<v.length;K+=1)Dr(v[K],O,n);for(K=0;K<g.length;K+=1)u.delete(g[K]);Bn(t,k.prev,L.next),Bn(t,d,k),Bn(t,L,O),c=O,d=L,x-=1,v=[],g=[]}else u.delete(E),Dr(E,c,n),Bn(t,E.prev,E.next),Bn(t,E,d===null?t.effect.first:d.next),Bn(t,d,E),d=E;continue}for(v=[],g=[];c!==null&&c!==E;)(u??=new Set).add(c),g.push(c),c=Tr(c.next);if(c===null)continue}(E.f&kt)===0&&v.push(E),d=E,c=Tr(E.next)}if(t.outrogroups!==null){for(const J of t.outrogroups)J.pending.size===0&&(ac(t,Ha(J.done)),t.outrogroups?.delete(J));t.outrogroups.size===0&&(t.outrogroups=null)}if(c!==null||u!==void 0){var ie=[];if(u!==void 0)for(E of u)(E.f&Jt)===0&&ie.push(E);for(;c!==null;)(c.f&(Jt|kt))===0&&c!==t.fallback&&ie.push(c),c=Tr(c.next);var T=ie.length;if(T>0){var Z=(s&kf)!==0&&o===0?n:null;if(r){for(x=0;x<T;x+=1){var H=ie[x].nodes?.a;H?.measure(),H?.capture_size()}for(x=0;x<T;x+=1)ie[x].nodes?.a?.set_position();for(x=0;x<T;x+=1)ie[x].nodes?.a?.set_transform()}Ly(t,ie,Z)}}r&&Lc(()=>{if(f!==void 0)for(E of f)E.nodes?.a?.apply()})}function By(t,e,n,s,i,r,o,a){var c=(o&Qm)!==0?(o&Zm)===0?Og(n,!1,!1):Xr(n):null,u=(o&Jm)!==0?Xr(i):null;return{v:c,i:u,e:Qs(()=>(r(e,c??n,u??i,a),()=>{t.delete(s)}))}}function Dr(t,e,n){if(t.nodes)for(var s=t.nodes.start,i=t.nodes.end,r=e&&(e.f&kt)===0?e.nodes.start:n;s!==null;){var o=bo(s);if(ja(r,s),s===i)return;s=o}}function Bn(t,e,n){e===null?t.effect.first=n:e.next=n,n===null?t.effect.last=e:n.prev=e}function Fe(t,e,n,s,i,r){var o=t[Ql];if(o!==n||o===void 0||Pf){var a=Oy(n,s,r);a==null?$c(t,"class"):t.className=a,t[Ql]=n}else if(r&&i!==r)for(var c in r){var u=!!r[c];(i==null||u!==!!i[c])&&Qg(t,c,u)}return r}function Wy(t,e){e?qg(t,"selected")||Hf(t,"selected",""):$c(t,"selected")}function $y(t,e){var n=t.__defaultValue,s=t.multiple,i=s?n??[]:null;if(!(s&&!Fi(i))){t.selectedIndex;for(var r of t.options){var o=Qi(r);Wy(r,s?rp(i,o):Uf(o,n))}}}function Qc(t,e,n=!1){if(t.multiple){if(e==null)return;if(!Fi(e))return ng();for(var s of t.options)s.selected=rp(e,Qi(s));return}for(s of t.options){var i=Qi(s);if(Uf(i,e)){t.size>1&&!s.selected?t.selectedIndex=s.index:s.selected=!0;return}}(!n||e!==void 0)&&(t.selectedIndex=-1)}function ea(t){var e=new MutationObserver(n=>{n.every(Hy)||("__defaultValue"in t&&$y(t),"__value"in t&&Qc(t,t.__value))});e.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),Qf(()=>{e.disconnect()})}function Sl(t,e,n=e){var s=new WeakSet,i=!0;jc(t,"change",r=>{var o=r?"[selected]":":checked",a;if(t.multiple)a=[].map.call(t.querySelectorAll(o),Qi);else{var c=t.querySelector(o)??t.querySelector("option:not([disabled])");a=c&&Qi(c)}n(a),t.__value=a,st!==null&&s.add(st)}),ny(()=>{var r=e();if(t===document.activeElement&&s.has(Pt)){if(t.multiple&&Fi(r))for(let a=0;a<r.length;a++)r[a];return}if(Qc(t,r,i),i&&r===void 0){var o=t.querySelector(":checked");o!==null&&(r=Qi(o),n(r))}t.__value=r,i=!1})}function Qi(t){return"__value"in t?t.__value:t.value}function Hy(t){if(t.target.closest("selectedcontent")!==null)return!0;if(t.type==="childList"){var e=[...t.addedNodes,...t.removedNodes];return e.length>0&&e.every(n=>n.nodeName==="SELECTEDCONTENT")}return!1}const Vy=Symbol("is custom element"),jy=Symbol("is html");function _a(t,e){var n=Jc(t);n.value===(n.value=e??void 0)||typeof e=="string"&&t.value===e||jg(t,e)}function Vs(t,e){var n=Jc(t);n.checked!==(n.checked=e??void 0)&&zg(t,e)}function yn(t,e,n,s){var i=Jc(t),r=i[e];r!==(i[e]=n)&&(n==null?$c(t,e):typeof n!="string"&&zy(t).has(e)?t[e]=n:Hf(t,e,n))}function Jc(t){return t[Sf]??={[Vy]:Vf(t).includes("-"),[jy]:t.namespaceURI===eg}}var Jd=new Map;function zy(t){var e=Kg(t,"is"),n=e||Vf(t),s=Jd.get(n);if(s)return s;s=new Set,(!customElements||!(e||n.includes("-"))||customElements.get(e||n.toLowerCase()))&&Jd.set(n,s);for(var i,r=t,o=Element.prototype;o!==r;){i=bf(r);for(var a in i)i[a].set&&a!=="innerHTML"&&a!=="textContent"&&a!=="innerText"&&s.add(a);r=Oc(r)}return s}function et(t,e,n=e){var s=new WeakSet;jc(t,"input",async i=>{var r=i?t.defaultValue:t.value;if(r=Cl(t)?Tl(r):r,n(r),st!==null&&s.add(st),await py(),r!==(r=e())){var o=t.selectionStart,a=t.selectionEnd,c=t.value.length;if(t.value=r??"",a!==null){var u=t.value.length;o===a&&a===c&&u>c?(t.selectionStart=u,t.selectionEnd=u):(t.selectionStart=o,t.selectionEnd=Math.min(a,u))}}}),pr(e)==null&&t.value&&(n(Cl(t)?Tl(t.value):t.value),st!==null&&s.add(st)),Xf(()=>{var i=e();t===document.activeElement&&s.has(Pt)||Cl(t)&&i===Tl(t.value)||t.type==="date"&&!i&&!t.value||i!==t.value&&(t.value=i??"")})}function kl(t,e,n=e){jc(t,"change",s=>{var i=s?t.defaultChecked:t.checked;n(i)}),pr(e)==null&&n(t.checked),Xf(()=>{var s=e();t.checked=!!s})}function Cl(t){var e=t.type;return e==="number"||e==="range"}function Tl(t){return t===""?null:+t}function Xc(t=!1){const e=ut,n=e.l.u;if(!n)return;let s=()=>my(e.s);if(t){let i=0,r={};const o=Va(()=>{let a=!1;const c=e.s;for(const u in c)c[u]!==r[u]&&(r[u]=c[u],a=!0);return a&&i++,i});s=()=>l(o)}n.b.length&&ey(()=>{Xd(e,s),Gl(n.b)}),ri(()=>{const i=pr(()=>n.m.map(jm));return()=>{for(const r of i)typeof r=="function"&&r()}}),n.a.length&&ri(()=>{Xd(e,s),Gl(n.a)})}function Xd(t,e){if(t.l.s)for(const n of t.l.s)l(n);e()}function Ky(t){var e=Xr(0);return function(){return arguments.length===1?(w(e,l(e)+1),arguments[0]):(l(e),t())}}function Tp(t,e,n,s){var i=s,r=!0,o=()=>(r&&(r=!1,i=s),i),a;a=t[e],a===void 0&&s!==void 0&&(a=o());var c;return c=()=>{var u=t[e];return u===void 0?o():(r=!0,u)},c}function Ap(t){ut===null&&xf(),go&&ut.l!==null?qy(ut).m.push(t):ri(()=>{const e=pr(t);if(typeof e=="function")return e})}function Np(t){ut===null&&xf(),Ap(()=>()=>pr(t))}function qy(t){var e=t.l;return e.u??={a:[],b:[],m:[]}}Lg();const Gy="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add(Gy);vg();const Yy=()=>{};var Zd={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xp={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const q=function(t,e){if(!t)throw vr(e)},vr=function(t){return new Error("Firebase Database ("+xp.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rp=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Qy=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],c=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(c>>10)),e[s++]=String.fromCharCode(56320+(c&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},Zc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,c=i+2<t.length,u=c?t[i+2]:0,d=r>>2,f=(r&3)<<4|a>>4;let v=(a&15)<<2|u>>6,g=u&63;c||(g=64,o||(v=64)),s.push(n[d],n[f],n[v],n[g])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Rp(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Qy(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const u=i<t.length?n[t.charAt(i)]:64;++i;const f=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||u==null||f==null)throw new Jy;const v=r<<2|a>>4;if(s.push(v),u!==64){const g=a<<4&240|u>>2;if(s.push(g),f!==64){const b=u<<6&192|f;s.push(b)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Jy extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Pp=function(t){const e=Rp(t);return Zc.encodeByteArray(e,!0)},ma=function(t){return Pp(t).replace(/\./g,"")},ga=function(t){try{return Zc.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xy(t){return Mp(void 0,t)}function Mp(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!Zy(n)||(t[n]=Mp(t[n],e[n]));return t}function Zy(t){return t!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ew(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tw=()=>ew().__FIREBASE_DEFAULTS__,nw=()=>{if(typeof process>"u"||typeof Zd>"u")return;const t=Zd.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},sw=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&ga(t[1]);return e&&JSON.parse(e)},eu=()=>{try{return Yy()||tw()||nw()||sw()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Dp=t=>{var e,n;return(n=(e=eu())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},iw=t=>{const e=Dp(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Op=()=>{var t;return(t=eu())===null||t===void 0?void 0:t.config},Lp=t=>{var e;return(e=eu())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eo{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _r(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Fp(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rw(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},t);return[ma(JSON.stringify(n)),ma(JSON.stringify(o)),""].join(".")}const $r={};function ow(){const t={prod:[],emulator:[]};for(const e of Object.keys($r))$r[e]?t.emulator.push(e):t.prod.push(e);return t}function aw(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let eh=!1;function Up(t,e){if(typeof window>"u"||typeof document>"u"||!_r(window.location.host)||$r[t]===e||$r[t]||eh)return;$r[t]=e;function n(v){return`__firebase__banner__${v}`}const s="__firebase__banner",r=ow().prod.length>0;function o(){const v=document.getElementById(s);v&&v.remove()}function a(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function c(v,g){v.setAttribute("width","24"),v.setAttribute("id",g),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function u(){const v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{eh=!0,o()},v}function d(v,g){v.setAttribute("id",g),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function f(){const v=aw(s),g=n("text"),b=document.getElementById(g)||document.createElement("span"),A=n("learnmore"),E=document.getElementById(A)||document.createElement("a"),x=n("preprendIcon"),R=document.getElementById(x)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){const O=v.element;a(O),d(E,A);const K=u();c(R,x),O.append(R,b,E,K),document.body.appendChild(O)}r?(b.innerText="Preview backend disconnected.",R.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(R.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,b.innerText="Preview backend running in this workspace."),b.setAttribute("id",g)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ln(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function tu(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ln())}function lw(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function cw(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Bp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function uw(){const t=ln();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function dw(){return xp.NODE_ADMIN===!0}function hw(){try{return typeof indexedDB=="object"}catch{return!1}}function fw(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pw="FirebaseError";class di extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=pw,Object.setPrototypeOf(this,di.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Io.prototype.create)}}class Io{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?vw(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new di(i,a,s)}}function vw(t,e){return t.replace(_w,(n,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const _w=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function so(t){return JSON.parse(t)}function xt(t){return JSON.stringify(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wp=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=so(ga(r[0])||""),n=so(ga(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},mw=function(t){const e=Wp(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},gw=function(t){const e=Wp(t).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cs(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function ar(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function lc(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function ya(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function Ni(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(th(r)&&th(o)){if(!Ni(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function th(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mr(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Or(t){const e={};return t.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[i,r]=s.split("=");e[decodeURIComponent(i)]=decodeURIComponent(r)}}),e}function Lr(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yw{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let f=0;f<16;f++)s[f]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let f=0;f<16;f++)s[f]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let f=16;f<80;f++){const v=s[f-3]^s[f-8]^s[f-14]^s[f-16];s[f]=(v<<1|v>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],c=this.chain_[4],u,d;for(let f=0;f<80;f++){f<40?f<20?(u=a^r&(o^a),d=1518500249):(u=r^o^a,d=1859775393):f<60?(u=r&o|a&(r|o),d=2400959708):(u=r^o^a,d=3395469782);const v=(i<<5|i>>>27)+u+c+d+s[f]&4294967295;c=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=v}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+c&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function ww(t,e){const n=new bw(t,e);return n.subscribe.bind(n)}class bw{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");Ew(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=Al),i.error===void 0&&(i.error=Al),i.complete===void 0&&(i.complete=Al);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Ew(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Al(){}function Ga(t,e){return`${t} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Iw=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,q(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Ya=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xt(t){return t&&t._delegate?t._delegate:t}class xi{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mi="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sw{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Eo;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e?.identifier),i=(n=e?.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Cw(e))try{this.getOrInitializeService({instanceIdentifier:mi})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=mi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=mi){return this.instances.has(e)}getOptions(e=mi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){var s;const i=this.normalizeInstanceIdentifier(n),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);const o=this.instances.get(i);return o&&e(o,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:kw(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=mi){return this.component?this.component.multipleInstances?e:mi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function kw(t){return t===mi?void 0:t}function Cw(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tw{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new Sw(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ye;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Ye||(Ye={}));const Aw={debug:Ye.DEBUG,verbose:Ye.VERBOSE,info:Ye.INFO,warn:Ye.WARN,error:Ye.ERROR,silent:Ye.SILENT},Nw=Ye.INFO,xw={[Ye.DEBUG]:"log",[Ye.VERBOSE]:"log",[Ye.INFO]:"info",[Ye.WARN]:"warn",[Ye.ERROR]:"error"},Rw=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=xw[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class nu{constructor(e){this.name=e,this._logLevel=Nw,this._logHandler=Rw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ye))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Aw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ye.DEBUG,...e),this._logHandler(this,Ye.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ye.VERBOSE,...e),this._logHandler(this,Ye.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ye.INFO,...e),this._logHandler(this,Ye.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ye.WARN,...e),this._logHandler(this,Ye.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ye.ERROR,...e),this._logHandler(this,Ye.ERROR,...e)}}const Pw=(t,e)=>e.some(n=>t instanceof n);let nh,sh;function Mw(){return nh||(nh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Dw(){return sh||(sh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const $p=new WeakMap,cc=new WeakMap,Hp=new WeakMap,Nl=new WeakMap,su=new WeakMap;function Ow(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(Xs(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&$p.set(n,t)}).catch(()=>{}),su.set(e,t),e}function Lw(t){if(cc.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});cc.set(t,e)}let uc={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return cc.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Hp.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Xs(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Fw(t){uc=t(uc)}function Uw(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(xl(this),e,...n);return Hp.set(s,e.sort?e.sort():[e]),Xs(s)}:Dw().includes(t)?function(...e){return t.apply(xl(this),e),Xs($p.get(this))}:function(...e){return Xs(t.apply(xl(this),e))}}function Bw(t){return typeof t=="function"?Uw(t):(t instanceof IDBTransaction&&Lw(t),Pw(t,Mw())?new Proxy(t,uc):t)}function Xs(t){if(t instanceof IDBRequest)return Ow(t);if(Nl.has(t))return Nl.get(t);const e=Bw(t);return e!==t&&(Nl.set(t,e),su.set(e,t)),e}const xl=t=>su.get(t);function Ww(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=Xs(o);return s&&o.addEventListener("upgradeneeded",c=>{s(Xs(o.result),c.oldVersion,c.newVersion,Xs(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{r&&c.addEventListener("close",()=>r()),i&&c.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),a}const $w=["get","getKey","getAll","getAllKeys","count"],Hw=["put","add","delete","clear"],Rl=new Map;function ih(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Rl.get(e))return Rl.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=Hw.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||$w.includes(n)))return;const r=async function(o,...a){const c=this.transaction(o,i?"readwrite":"readonly");let u=c.store;return s&&(u=u.index(a.shift())),(await Promise.all([u[n](...a),i&&c.done]))[0]};return Rl.set(e,r),r}Fw(t=>({...t,get:(e,n,s)=>ih(e,n)||t.get(e,n,s),has:(e,n)=>!!ih(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(jw(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function jw(t){const e=t.getComponent();return e?.type==="VERSION"}const dc="@firebase/app",rh="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cs=new nu("@firebase/app"),zw="@firebase/app-compat",Kw="@firebase/analytics-compat",qw="@firebase/analytics",Gw="@firebase/app-check-compat",Yw="@firebase/app-check",Qw="@firebase/auth",Jw="@firebase/auth-compat",Xw="@firebase/database",Zw="@firebase/data-connect",eb="@firebase/database-compat",tb="@firebase/functions",nb="@firebase/functions-compat",sb="@firebase/installations",ib="@firebase/installations-compat",rb="@firebase/messaging",ob="@firebase/messaging-compat",ab="@firebase/performance",lb="@firebase/performance-compat",cb="@firebase/remote-config",ub="@firebase/remote-config-compat",db="@firebase/storage",hb="@firebase/storage-compat",fb="@firebase/firestore",pb="@firebase/ai",vb="@firebase/firestore-compat",_b="firebase",mb="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hc="[DEFAULT]",gb={[dc]:"fire-core",[zw]:"fire-core-compat",[qw]:"fire-analytics",[Kw]:"fire-analytics-compat",[Yw]:"fire-app-check",[Gw]:"fire-app-check-compat",[Qw]:"fire-auth",[Jw]:"fire-auth-compat",[Xw]:"fire-rtdb",[Zw]:"fire-data-connect",[eb]:"fire-rtdb-compat",[tb]:"fire-fn",[nb]:"fire-fn-compat",[sb]:"fire-iid",[ib]:"fire-iid-compat",[rb]:"fire-fcm",[ob]:"fire-fcm-compat",[ab]:"fire-perf",[lb]:"fire-perf-compat",[cb]:"fire-rc",[ub]:"fire-rc-compat",[db]:"fire-gcs",[hb]:"fire-gcs-compat",[fb]:"fire-fst",[vb]:"fire-fst-compat",[pb]:"fire-vertex","fire-js":"fire-js",[_b]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wa=new Map,yb=new Map,fc=new Map;function oh(t,e){try{t.container.addComponent(e)}catch(n){Cs.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function lr(t){const e=t.name;if(fc.has(e))return Cs.debug(`There were multiple attempts to register component ${e}.`),!1;fc.set(e,t);for(const n of wa.values())oh(n,t);for(const n of yb.values())oh(n,t);return!0}function iu(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function An(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Zs=new Io("app","Firebase",wb);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bb{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new xi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Zs.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gr=mb;function Vp(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:hc,automaticDataCollectionEnabled:!0},e),i=s.name;if(typeof i!="string"||!i)throw Zs.create("bad-app-name",{appName:String(i)});if(n||(n=Op()),!n)throw Zs.create("no-options");const r=wa.get(i);if(r){if(Ni(n,r.options)&&Ni(s,r.config))return r;throw Zs.create("duplicate-app",{appName:i})}const o=new Tw(i);for(const c of fc.values())o.addComponent(c);const a=new bb(n,s,o);return wa.set(i,a),a}function jp(t=hc){const e=wa.get(t);if(!e&&t===hc&&Op())return Vp();if(!e)throw Zs.create("no-app",{appName:t});return e}function ei(t,e,n){var s;let i=(s=gb[t])!==null&&s!==void 0?s:t;n&&(i+=`-${n}`);const r=i.match(/\s|\//),o=e.match(/\s|\//);if(r||o){const a=[`Unable to register library "${i}" with version "${e}":`];r&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Cs.warn(a.join(" "));return}lr(new xi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Eb="firebase-heartbeat-database",Ib=1,io="firebase-heartbeat-store";let Pl=null;function zp(){return Pl||(Pl=Ww(Eb,Ib,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(io)}catch(n){console.warn(n)}}}}).catch(t=>{throw Zs.create("idb-open",{originalErrorMessage:t.message})})),Pl}async function Sb(t){try{const n=(await zp()).transaction(io),s=await n.objectStore(io).get(Kp(t));return await n.done,s}catch(e){if(e instanceof di)Cs.warn(e.message);else{const n=Zs.create("idb-get",{originalErrorMessage:e?.message});Cs.warn(n.message)}}}async function ah(t,e){try{const s=(await zp()).transaction(io,"readwrite");await s.objectStore(io).put(e,Kp(t)),await s.done}catch(n){if(n instanceof di)Cs.warn(n.message);else{const s=Zs.create("idb-set",{originalErrorMessage:n?.message});Cs.warn(s.message)}}}function Kp(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kb=1024,Cb=30;class Tb{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Nb(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=lh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>Cb){const o=xb(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){Cs.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=lh(),{heartbeatsToSend:s,unsentEntries:i}=Ab(this._heartbeatsCache.heartbeats),r=ma(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return Cs.warn(n),""}}}function lh(){return new Date().toISOString().substring(0,10)}function Ab(t,e=kb){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),ch(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),ch(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class Nb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return hw()?fw().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Sb(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return ah(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return ah(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function ch(t){return ma(JSON.stringify({version:2,heartbeats:t})).length}function xb(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rb(t){lr(new xi("platform-logger",e=>new Vw(e),"PRIVATE")),lr(new xi("heartbeat",e=>new Tb(e),"PRIVATE")),ei(dc,rh,t),ei(dc,rh,"esm2017"),ei("fire-js","")}Rb("");function ru(t,e){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(n[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(t);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(t,s[i])&&(n[s[i]]=t[s[i]]);return n}function qp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Pb=qp,Gp=new Io("auth","Firebase",qp());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ba=new nu("@firebase/auth");function Mb(t,...e){ba.logLevel<=Ye.WARN&&ba.warn(`Auth (${gr}): ${t}`,...e)}function ta(t,...e){ba.logLevel<=Ye.ERROR&&ba.error(`Auth (${gr}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qn(t,...e){throw ou(t,...e)}function ns(t,...e){return ou(t,...e)}function Yp(t,e,n){const s=Object.assign(Object.assign({},Pb()),{[e]:n});return new Io("auth","Firebase",s).create(e,{appName:t.name})}function Is(t){return Yp(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ou(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return Gp.create(t,...e)}function _e(t,e,...n){if(!t)throw ou(e,...n)}function ws(t){const e="INTERNAL ASSERTION FAILED: "+t;throw ta(e),new Error(e)}function Ts(t,e){t||ws(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pc(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function Db(){return uh()==="http:"||uh()==="https:"}function uh(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ob(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Db()||cw()||"connection"in navigator)?navigator.onLine:!0}function Lb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class So{constructor(e,n){this.shortDelay=e,this.longDelay=n,Ts(n>e,"Short delay should be less than long delay!"),this.isMobile=tu()||Bp()}get(){return Ob()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function au(t,e){Ts(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qp{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ws("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ws("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ws("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ub=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Bb=new So(3e4,6e4);function hi(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function fi(t,e,n,s,i={}){return Jp(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=mr(Object.assign({key:t.config.apiKey},o)).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const u=Object.assign({method:e,headers:c},r);return lw()||(u.referrerPolicy="no-referrer"),t.emulatorConfig&&_r(t.emulatorConfig.host)&&(u.credentials="include"),Qp.fetch()(await Xp(t,t.config.apiHost,n,a),u)})}async function Jp(t,e,n){t._canInitEmulator=!1;const s=Object.assign(Object.assign({},Fb),e);try{const i=new $b(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Ho(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[c,u]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ho(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Ho(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw Ho(t,"user-disabled",o);const d=s[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw Yp(t,d,u);qn(t,d)}}catch(i){if(i instanceof di)throw i;qn(t,"network-request-failed",{message:String(i)})}}async function ko(t,e,n,s,i={}){const r=await fi(t,e,n,s,i);return"mfaPendingCredential"in r&&qn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function Xp(t,e,n,s){const i=`${e}${n}?${s}`,r=t,o=r.config.emulator?au(t.config,i):`${t.config.apiScheme}://${i}`;return Ub.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}function Wb(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class $b{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(ns(this.auth,"network-request-failed")),Bb.get())})}}function Ho(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=ns(t,e,s);return i.customData._tokenResponse=n,i}function dh(t){return t!==void 0&&t.enterprise!==void 0}class Hb{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return Wb(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Vb(t,e){return fi(t,"GET","/v2/recaptchaConfig",hi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jb(t,e){return fi(t,"POST","/v1/accounts:delete",e)}async function Ea(t,e){return fi(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hr(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function zb(t,e=!1){const n=Xt(t),s=await n.getIdToken(e),i=lu(s);_e(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r?.sign_in_provider;return{claims:i,token:s,authTime:Hr(Ml(i.auth_time)),issuedAtTime:Hr(Ml(i.iat)),expirationTime:Hr(Ml(i.exp)),signInProvider:o||null,signInSecondFactor:r?.sign_in_second_factor||null}}function Ml(t){return Number(t)*1e3}function lu(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return ta("JWT malformed, contained fewer than 3 sections"),null;try{const i=ga(n);return i?JSON.parse(i):(ta("Failed to decode base64 JWT payload"),null)}catch(i){return ta("Caught error parsing JWT payload as JSON",i?.toString()),null}}function hh(t){const e=lu(t);return _e(e,"internal-error"),_e(typeof e.exp<"u","internal-error"),_e(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ro(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof di&&Kb(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function Kb({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qb{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vc{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Hr(this.lastLoginAt),this.creationTime=Hr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ia(t){var e;const n=t.auth,s=await t.getIdToken(),i=await ro(t,Ea(n,{idToken:s}));_e(i?.users.length,n,"internal-error");const r=i.users[0];t._notifyReloadListener(r);const o=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?Zp(r.providerUserInfo):[],a=Yb(t.providerData,o),c=t.isAnonymous,u=!(t.email&&r.passwordHash)&&!a?.length,d=c?u:!1,f={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new vc(r.createdAt,r.lastLoginAt),isAnonymous:d};Object.assign(t,f)}async function Gb(t){const e=Xt(t);await Ia(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Yb(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Zp(t){return t.map(e=>{var{providerId:n}=e,s=ru(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qb(t,e){const n=await Jp(t,{},async()=>{const s=mr({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=await Xp(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:a,body:s};return t.emulatorConfig&&_r(t.emulatorConfig.host)&&(c.credentials="include"),Qp.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Jb(t,e){return fi(t,"POST","/v2/accounts:revokeToken",hi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ji{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){_e(e.idToken,"internal-error"),_e(typeof e.idToken<"u","internal-error"),_e(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):hh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){_e(e.length!==0,"internal-error");const n=hh(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(_e(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await Qb(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Ji;return s&&(_e(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(_e(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(_e(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ji,this.toJSON())}_performRefresh(){return ws("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Us(t,e){_e(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Hn{constructor(e){var{uid:n,auth:s,stsTokenManager:i}=e,r=ru(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new qb(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new vc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const n=await ro(this,this.stsTokenManager.getToken(this.auth,e));return _e(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return zb(this,e)}reload(){return Gb(this)}_assign(e){this!==e&&(_e(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Hn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){_e(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await Ia(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(An(this.auth.app))return Promise.reject(Is(this.auth));const e=await this.getIdToken();return await ro(this,jb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,i,r,o,a,c,u,d;const f=(s=n.displayName)!==null&&s!==void 0?s:void 0,v=(i=n.email)!==null&&i!==void 0?i:void 0,g=(r=n.phoneNumber)!==null&&r!==void 0?r:void 0,b=(o=n.photoURL)!==null&&o!==void 0?o:void 0,A=(a=n.tenantId)!==null&&a!==void 0?a:void 0,E=(c=n._redirectEventId)!==null&&c!==void 0?c:void 0,x=(u=n.createdAt)!==null&&u!==void 0?u:void 0,R=(d=n.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:O,emailVerified:K,isAnonymous:k,providerData:L,stsTokenManager:ie}=n;_e(O&&ie,e,"internal-error");const T=Ji.fromJSON(this.name,ie);_e(typeof O=="string",e,"internal-error"),Us(f,e.name),Us(v,e.name),_e(typeof K=="boolean",e,"internal-error"),_e(typeof k=="boolean",e,"internal-error"),Us(g,e.name),Us(b,e.name),Us(A,e.name),Us(E,e.name),Us(x,e.name),Us(R,e.name);const Z=new Hn({uid:O,auth:e,email:v,emailVerified:K,displayName:f,isAnonymous:k,photoURL:b,phoneNumber:g,tenantId:A,stsTokenManager:T,createdAt:x,lastLoginAt:R});return L&&Array.isArray(L)&&(Z.providerData=L.map(H=>Object.assign({},H))),E&&(Z._redirectEventId=E),Z}static async _fromIdTokenResponse(e,n,s=!1){const i=new Ji;i.updateFromServerResponse(n);const r=new Hn({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await Ia(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];_e(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?Zp(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!r?.length,a=new Ji;a.updateFromIdToken(s);const c=new Hn({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new vc(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!r?.length};return Object.assign(c,u),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fh=new Map;function bs(t){Ts(t instanceof Function,"Expected a class definition");let e=fh.get(t);return e?(Ts(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,fh.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ev{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}ev.type="NONE";const ph=ev;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function na(t,e,n){return`firebase:${t}:${e}:${n}`}class Xi{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:i,name:r}=this.auth;this.fullUserKey=na(this.userKey,i.apiKey,r),this.fullPersistenceKey=na("persistence",i.apiKey,r),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Ea(this.auth,{idToken:e}).catch(()=>{});return n?Hn._fromGetAccountInfoResponse(this.auth,n,e):null}return Hn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new Xi(bs(ph),e,s);const i=(await Promise.all(n.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let r=i[0]||bs(ph);const o=na(s,e.config.apiKey,e.name);let a=null;for(const u of n)try{const d=await u._get(o);if(d){let f;if(typeof d=="string"){const v=await Ea(e,{idToken:d}).catch(()=>{});if(!v)break;f=await Hn._fromGetAccountInfoResponse(e,v,d)}else f=Hn._fromJSON(e,d);u!==r&&(a=f),r=u;break}}catch{}const c=i.filter(u=>u._shouldAllowMigration);return!r._shouldAllowMigration||!c.length?new Xi(r,e,s):(r=c[0],a&&await r._set(o,a.toJSON()),await Promise.all(n.map(async u=>{if(u!==r)try{await u._remove(o)}catch{}})),new Xi(r,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vh(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(iv(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(tv(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ov(e))return"Blackberry";if(av(e))return"Webos";if(nv(e))return"Safari";if((e.includes("chrome/")||sv(e))&&!e.includes("edge/"))return"Chrome";if(rv(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if(s?.length===2)return s[1]}return"Other"}function tv(t=ln()){return/firefox\//i.test(t)}function nv(t=ln()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function sv(t=ln()){return/crios\//i.test(t)}function iv(t=ln()){return/iemobile/i.test(t)}function rv(t=ln()){return/android/i.test(t)}function ov(t=ln()){return/blackberry/i.test(t)}function av(t=ln()){return/webos/i.test(t)}function cu(t=ln()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Xb(t=ln()){var e;return cu(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Zb(){return uw()&&document.documentMode===10}function lv(t=ln()){return cu(t)||rv(t)||av(t)||ov(t)||/windows phone/i.test(t)||iv(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cv(t,e=[]){let n;switch(t){case"Browser":n=vh(ln());break;case"Worker":n=`${vh(ln())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${gr}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eE{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const c=e(r);o(c)}catch(c){a(c)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tE(t,e={}){return fi(t,"GET","/v2/passwordPolicy",hi(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nE=6;class sE{constructor(e){var n,s,i,r;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:nE,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(r=e.forceUpgradeOnSignin)!==null&&r!==void 0?r:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,s,i,r,o,a;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(n=c.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),c.isValid&&(c.isValid=(s=c.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(i=c.containsLowercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(r=c.containsUppercaseLetter)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(o=c.containsNumericCharacter)!==null&&o!==void 0?o:!0),c.isValid&&(c.isValid=(a=c.containsNonAlphanumericCharacter)!==null&&a!==void 0?a:!0),c}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iE{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new _h(this),this.idTokenSubscription=new _h(this),this.beforeStateQueue=new eE(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Gp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=bs(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted&&(this.persistenceManager=await Xi.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Ea(this,{idToken:e}),s=await Hn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(An(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=i?._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&c?.user&&(i=c.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return _e(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Ia(e)}catch(n){if(n?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Lb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(An(this.app))return Promise.reject(Is(this));const n=e?Xt(e):null;return n&&_e(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&_e(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return An(this.app)?Promise.reject(Is(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return An(this.app)?Promise.reject(Is(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(bs(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await tE(this),n=new sE(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Io("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await Jb(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&bs(e)||this._popupRedirectResolver;_e(n,this,"argument-error"),this.redirectPersistenceManager=await Xi.create(this,[bs(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(_e(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,s,i);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return _e(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=cv(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const i=await this._getAppCheckToken();return i&&(n["X-Firebase-AppCheck"]=i),n}async _getAppCheckToken(){var e;if(An(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n?.error&&Mb(`Error while retrieving App Check token: ${n.error}`),n?.token}}function Ui(t){return Xt(t)}class _h{constructor(e){this.auth=e,this.observer=null,this.addObserver=ww(n=>this.observer=n)}get next(){return _e(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Qa={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function rE(t){Qa=t}function uv(t){return Qa.loadJS(t)}function oE(){return Qa.recaptchaEnterpriseScript}function aE(){return Qa.gapiScript}function lE(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class cE{constructor(){this.enterprise=new uE}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class uE{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const dE="recaptcha-enterprise",dv="NO_RECAPTCHA";class hE{constructor(e){this.type=dE,this.auth=Ui(e)}async verify(e="verify",n=!1){async function s(r){if(!n){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(o,a)=>{Vb(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const u=new Hb(c);return r.tenantId==null?r._agentRecaptchaConfig=u:r._tenantRecaptchaConfigs[r.tenantId]=u,o(u.siteKey)}}).catch(c=>{a(c)})})}function i(r,o,a){const c=window.grecaptcha;dh(c)?c.enterprise.ready(()=>{c.enterprise.execute(r,{action:e}).then(u=>{o(u)}).catch(()=>{o(dv)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new cE().execute("siteKey",{action:"verify"}):new Promise((r,o)=>{s(this.auth).then(a=>{if(!n&&dh(window.grecaptcha))i(a,r,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=oE();c.length!==0&&(c+=a),uv(c).then(()=>{i(a,r,o)}).catch(u=>{o(u)})}}).catch(a=>{o(a)})})}}async function mh(t,e,n,s=!1,i=!1){const r=new hE(t);let o;if(i)o=dv;else try{o=await r.verify(n)}catch{o=await r.verify(n,!0)}const a=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const c=a.phoneEnrollmentInfo.phoneNumber,u=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return s?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function _c(t,e,n,s,i){var r;if(!((r=t._getRecaptchaConfig())===null||r===void 0)&&r.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await mh(t,e,n,n==="getOobCode");return s(t,o)}else return s(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await mh(t,e,n,n==="getOobCode");return s(t,a)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fE(t,e){const n=iu(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(Ni(r,e??{}))return i;qn(i,"already-initialized")}return n.initialize({options:e})}function pE(t,e){const n=e?.persistence||[],s=(Array.isArray(n)?n:[n]).map(bs);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e?.popupRedirectResolver)}function vE(t,e,n){const s=Ui(t);_e(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=hv(e),{host:o,port:a}=_E(e),c=a===null?"":`:${a}`,u={url:`${r}//${o}${c}/`},d=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){_e(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),_e(Ni(u,s.config.emulator)&&Ni(d,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=u,s.emulatorConfig=d,s.settings.appVerificationDisabledForTesting=!0,_r(o)?(Fp(`${r}//${o}${c}`),Up("Auth",!0)):mE()}function hv(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function _E(t){const e=hv(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:gh(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:gh(o)}}}function gh(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function mE(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uu{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return ws("not implemented")}_getIdTokenResponse(e){return ws("not implemented")}_linkToIdToken(e,n){return ws("not implemented")}_getReauthenticationResolver(e){return ws("not implemented")}}async function gE(t,e){return fi(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yE(t,e){return ko(t,"POST","/v1/accounts:signInWithPassword",hi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wE(t,e){return ko(t,"POST","/v1/accounts:signInWithEmailLink",hi(t,e))}async function bE(t,e){return ko(t,"POST","/v1/accounts:signInWithEmailLink",hi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oo extends uu{constructor(e,n,s,i=null){super("password",s),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new oo(e,n,"password")}static _fromEmailAndCode(e,n,s=null){return new oo(e,n,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n?.email&&n?.password){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return _c(e,n,"signInWithPassword",yE);case"emailLink":return wE(e,{email:this._email,oobCode:this._password});default:qn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const s={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return _c(e,s,"signUpPassword",gE);case"emailLink":return bE(e,{idToken:n,email:this._email,oobCode:this._password});default:qn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zi(t,e){return ko(t,"POST","/v1/accounts:signInWithIdp",hi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const EE="http://localhost";class Ri extends uu{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Ri(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):qn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=n,r=ru(n,["providerId","signInMethod"]);if(!s||!i)return null;const o=new Ri(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Zi(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,Zi(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Zi(e,n)}buildRequest(){const e={requestUri:EE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=mr(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IE(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function SE(t){const e=Or(Lr(t)).link,n=e?Or(Lr(e)).deep_link_id:null,s=Or(Lr(t)).deep_link_id;return(s?Or(Lr(s)).link:null)||s||n||e||t}class du{constructor(e){var n,s,i,r,o,a;const c=Or(Lr(e)),u=(n=c.apiKey)!==null&&n!==void 0?n:null,d=(s=c.oobCode)!==null&&s!==void 0?s:null,f=IE((i=c.mode)!==null&&i!==void 0?i:null);_e(u&&d&&f,"argument-error"),this.apiKey=u,this.operation=f,this.code=d,this.continueUrl=(r=c.continueUrl)!==null&&r!==void 0?r:null,this.languageCode=(o=c.lang)!==null&&o!==void 0?o:null,this.tenantId=(a=c.tenantId)!==null&&a!==void 0?a:null}static parseLink(e){const n=SE(e);try{return new du(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yr{constructor(){this.providerId=yr.PROVIDER_ID}static credential(e,n){return oo._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const s=du.parseLink(n);return _e(s,"argument-error"),oo._fromEmailAndCode(e,s.code,s.tenantId)}}yr.PROVIDER_ID="password";yr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";yr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fv{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Co extends fv{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class js extends Co{constructor(){super("facebook.com")}static credential(e){return Ri._fromParams({providerId:js.PROVIDER_ID,signInMethod:js.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return js.credentialFromTaggedObject(e)}static credentialFromError(e){return js.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return js.credential(e.oauthAccessToken)}catch{return null}}}js.FACEBOOK_SIGN_IN_METHOD="facebook.com";js.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zs extends Co{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Ri._fromParams({providerId:zs.PROVIDER_ID,signInMethod:zs.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return zs.credentialFromTaggedObject(e)}static credentialFromError(e){return zs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return zs.credential(n,s)}catch{return null}}}zs.GOOGLE_SIGN_IN_METHOD="google.com";zs.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ks extends Co{constructor(){super("github.com")}static credential(e){return Ri._fromParams({providerId:Ks.PROVIDER_ID,signInMethod:Ks.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ks.credentialFromTaggedObject(e)}static credentialFromError(e){return Ks.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ks.credential(e.oauthAccessToken)}catch{return null}}}Ks.GITHUB_SIGN_IN_METHOD="github.com";Ks.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qs extends Co{constructor(){super("twitter.com")}static credential(e,n){return Ri._fromParams({providerId:qs.PROVIDER_ID,signInMethod:qs.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return qs.credentialFromTaggedObject(e)}static credentialFromError(e){return qs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return qs.credential(n,s)}catch{return null}}}qs.TWITTER_SIGN_IN_METHOD="twitter.com";qs.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kE(t,e){return ko(t,"POST","/v1/accounts:signUp",hi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pi{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await Hn._fromIdTokenResponse(e,s,i),o=yh(s);return new Pi({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=yh(s);return new Pi({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function yh(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sa extends di{constructor(e,n,s,i){var r;super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,Sa.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new Sa(e,n,s,i)}}function pv(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?Sa._fromErrorAndOperation(t,r,e,s):r})}async function CE(t,e,n=!1){const s=await ro(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Pi._forOperation(t,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function TE(t,e,n=!1){const{auth:s}=t;if(An(s.app))return Promise.reject(Is(s));const i="reauthenticate";try{const r=await ro(t,pv(s,i,e,t),n);_e(r.idToken,s,"internal-error");const o=lu(r.idToken);_e(o,s,"internal-error");const{sub:a}=o;return _e(t.uid===a,s,"user-mismatch"),Pi._forOperation(t,i,r)}catch(r){throw r?.code==="auth/user-not-found"&&qn(s,"user-mismatch"),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vv(t,e,n=!1){if(An(t.app))return Promise.reject(Is(t));const s="signIn",i=await pv(t,s,e),r=await Pi._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}async function AE(t,e){return vv(Ui(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _v(t){const e=Ui(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function NE(t,e,n){if(An(t.app))return Promise.reject(Is(t));const s=Ui(t),o=await _c(s,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",kE).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&_v(t),c}),a=await Pi._fromIdTokenResponse(s,"signIn",o);return await s._updateCurrentUser(a.user),a}function xE(t,e,n){return An(t.app)?Promise.reject(Is(t)):AE(Xt(t),yr.credential(e,n)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&_v(t),s})}function RE(t,e,n,s){return Xt(t).onIdTokenChanged(e,n,s)}function PE(t,e,n){return Xt(t).beforeAuthStateChanged(e,n)}function ME(t,e,n,s){return Xt(t).onAuthStateChanged(e,n,s)}function DE(t){return Xt(t).signOut()}const ka="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mv{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(ka,"1"),this.storage.removeItem(ka),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OE=1e3,LE=10;class gv extends mv{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=lv(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);Zb()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,LE):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},OE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}gv.type="LOCAL";const FE=gv;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yv extends mv{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}yv.type="SESSION";const wv=yv;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function UE(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ja{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new Ja(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!o?.size)return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async u=>u(n.origin,r)),c=await UE(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ja.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hu(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,c)=>{const u=hu("",20);i.port1.start();const d=setTimeout(()=>{c(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(f){const v=f;if(v.data.eventId===u)switch(v.data.status){case"ack":clearTimeout(d),r=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(v.data.response);break;default:clearTimeout(d),clearTimeout(r),c(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ss(){return window}function WE(t){ss().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bv(){return typeof ss().WorkerGlobalScope<"u"&&typeof ss().importScripts=="function"}async function $E(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function HE(){var t;return((t=navigator?.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function VE(){return bv()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ev="firebaseLocalStorageDb",jE=1,Ca="firebaseLocalStorage",Iv="fbase_key";class To{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Xa(t,e){return t.transaction([Ca],e?"readwrite":"readonly").objectStore(Ca)}function zE(){const t=indexedDB.deleteDatabase(Ev);return new To(t).toPromise()}function mc(){const t=indexedDB.open(Ev,jE);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(Ca,{keyPath:Iv})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(Ca)?e(s):(s.close(),await zE(),e(await mc()))})})}async function wh(t,e,n){const s=Xa(t,!0).put({[Iv]:e,value:n});return new To(s).toPromise()}async function KE(t,e){const n=Xa(t,!1).get(e),s=await new To(n).toPromise();return s===void 0?null:s.value}function bh(t,e){const n=Xa(t,!0).delete(e);return new To(n).toPromise()}const qE=800,GE=3;class Sv{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await mc(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>GE)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return bv()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ja._getInstance(VE()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await $E(),!this.activeServiceWorker)return;this.sender=new BE(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||HE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await mc();return await wh(e,ka,"1"),await bh(e,ka),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>wh(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>KE(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>bh(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const r=Xa(i,!1).getAll();return new To(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;if(e.length!==0)for(const{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),qE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Sv.type="LOCAL";const YE=Sv;new So(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QE(t,e){return e?bs(e):(_e(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fu extends uu{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Zi(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Zi(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Zi(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function JE(t){return vv(t.auth,new fu(t),t.bypassAuthState)}function XE(t){const{auth:e,user:n}=t;return _e(n,e,"internal-error"),TE(n,new fu(t),t.bypassAuthState)}async function ZE(t){const{auth:e,user:n}=t;return _e(n,e,"internal-error"),CE(n,new fu(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kv{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return JE;case"linkViaPopup":case"linkViaRedirect":return ZE;case"reauthViaPopup":case"reauthViaRedirect":return XE;default:qn(this.auth,"internal-error")}}resolve(e){Ts(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ts(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eI=new So(2e3,1e4);class Ki extends kv{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,Ki.currentPopupAction&&Ki.currentPopupAction.cancel(),Ki.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return _e(e,this.auth,"internal-error"),e}async onExecution(){Ts(this.filter.length===1,"Popup operations only handle one event");const e=hu();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(ns(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ns(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Ki.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ns(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,eI.get())};e()}}Ki.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tI="pendingRedirect",sa=new Map;class nI extends kv{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=sa.get(this.auth._key());if(!e){try{const s=await sI(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}sa.set(this.auth._key(),e)}return this.bypassAuthState||sa.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function sI(t,e){const n=oI(e),s=rI(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function iI(t,e){sa.set(t._key(),e)}function rI(t){return bs(t._redirectPersistence)}function oI(t){return na(tI,t.config.apiKey,t.name)}async function aI(t,e,n=!1){if(An(t.app))return Promise.reject(Is(t));const s=Ui(t),i=QE(s,e),o=await new nI(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lI=600*1e3;class cI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!uI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Cv(e)){const i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(ns(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=lI&&this.cachedEventUids.clear(),this.cachedEventUids.has(Eh(e))}saveEventToCache(e){this.cachedEventUids.add(Eh(e)),this.lastProcessedEventTime=Date.now()}}function Eh(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Cv({type:t,error:e}){return t==="unknown"&&e?.code==="auth/no-auth-event"}function uI(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Cv(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dI(t,e={}){return fi(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hI=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,fI=/^https?/;async function pI(t){if(t.config.emulator)return;const{authorizedDomains:e}=await dI(t);for(const n of e)try{if(vI(n))return}catch{}qn(t,"unauthorized-domain")}function vI(t){const e=pc(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!fI.test(n))return!1;if(hI.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _I=new So(3e4,6e4);function Ih(){const t=ss().___jsl;if(t?.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function mI(t){return new Promise((e,n)=>{var s,i,r;function o(){Ih(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ih(),n(ns(t,"network-request-failed"))},timeout:_I.get()})}if(!((i=(s=ss().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=ss().gapi)===null||r===void 0)&&r.load)o();else{const a=lE("iframefcb");return ss()[a]=()=>{gapi.load?o():n(ns(t,"network-request-failed"))},uv(`${aE()}?onload=${a}`).catch(c=>n(c))}}).catch(e=>{throw ia=null,e})}let ia=null;function gI(t){return ia=ia||mI(t),ia}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yI=new So(5e3,15e3),wI="__/auth/iframe",bI="emulator/auth/iframe",EI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},II=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function SI(t){const e=t.config;_e(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?au(e,bI):`https://${t.config.authDomain}/${wI}`,s={apiKey:e.apiKey,appName:t.name,v:gr},i=II.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${mr(s).slice(1)}`}async function kI(t){const e=await gI(t),n=ss().gapi;return _e(n,t,"internal-error"),e.open({where:document.body,url:SI(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:EI,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=ns(t,"network-request-failed"),a=ss().setTimeout(()=>{r(o)},yI.get());function c(){ss().clearTimeout(a),i(s)}s.ping(c).then(c,()=>{r(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CI={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},TI=500,AI=600,NI="_blank",xI="http://localhost";class Sh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function RI(t,e,n,s=TI,i=AI){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const c=Object.assign(Object.assign({},CI),{width:s.toString(),height:i.toString(),top:r,left:o}),u=ln().toLowerCase();n&&(a=sv(u)?NI:n),tv(u)&&(e=e||xI,c.scrollbars="yes");const d=Object.entries(c).reduce((v,[g,b])=>`${v}${g}=${b},`,"");if(Xb(u)&&a!=="_self")return PI(e||"",a),new Sh(null);const f=window.open(e||"",a,d);_e(f,t,"popup-blocked");try{f.focus()}catch{}return new Sh(f)}function PI(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MI="__/auth/handler",DI="emulator/auth/handler",OI=encodeURIComponent("fac");async function kh(t,e,n,s,i,r){_e(t.config.authDomain,t,"auth-domain-config-required"),_e(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:gr,eventId:i};if(e instanceof fv){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",lc(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,f]of Object.entries({}))o[d]=f}if(e instanceof Co){const d=e.getScopes().filter(f=>f!=="");d.length>0&&(o.scopes=d.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const d of Object.keys(a))a[d]===void 0&&delete a[d];const c=await t._getAppCheckToken(),u=c?`#${OI}=${encodeURIComponent(c)}`:"";return`${LI(t)}?${mr(a).slice(1)}${u}`}function LI({config:t}){return t.emulator?au(t,DI):`https://${t.authDomain}/${MI}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dl="webStorageSupport";class FI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=wv,this._completeRedirectFn=aI,this._overrideRedirectResult=iI}async _openPopup(e,n,s,i){var r;Ts((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");const o=await kh(e,n,s,pc(),i);return RI(e,o,hu())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await kh(e,n,s,pc(),i);return WE(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(Ts(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await kI(e),s=new cI(e);return n.register("authEvent",i=>(_e(i?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Dl,{type:Dl},i=>{var r;const o=(r=i?.[0])===null||r===void 0?void 0:r[Dl];o!==void 0&&n(!!o),qn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=pI(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return lv()||nv()||cu()}}const UI=FI;var Ch="@firebase/auth",Th="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){_e(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WI(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function $I(t){lr(new xi("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;_e(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:cv(t)},u=new iE(s,i,r,c);return pE(u,n),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),lr(new xi("auth-internal",e=>{const n=Ui(e.getProvider("auth").getImmediate());return(s=>new BI(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),ei(Ch,Th,WI(t)),ei(Ch,Th,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HI=300,VI=Lp("authIdTokenMaxAge")||HI;let Ah=null;const jI=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>VI)return;const i=n?.token;Ah!==i&&(Ah=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function zI(t=jp()){const e=iu(t,"auth");if(e.isInitialized())return e.getImmediate();const n=fE(t,{popupRedirectResolver:UI,persistence:[YE,FE,wv]}),s=Lp("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const o=jI(r.toString());PE(n,o,()=>o(n.currentUser)),RE(n,a=>o(a))}}const i=Dp("auth");return i&&vE(n,`http://${i}`),n}function KI(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}rE({loadJS(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=i=>{const r=ns("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",KI().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});$I("Browser");var Nh={};const xh="@firebase/database",Rh="1.0.20";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Tv="";function qI(t){Tv=t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GI{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),xt(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:so(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YI{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return cs(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Av=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new GI(e)}}catch{}return new YI},wi=Av("localStorage"),QI=Av("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const er=new nu("@firebase/database"),JI=(function(){let t=1;return function(){return t++}})(),Nv=function(t){const e=Iw(t),n=new yw;n.update(e);const s=n.digest();return Zc.encodeByteArray(s)},Ao=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=Ao.apply(null,s):typeof s=="object"?e+=xt(s):e+=s,e+=" "}return e};let Vr=null,Ph=!0;const XI=function(t,e){q(!0,"Can't turn on custom loggers persistently."),er.logLevel=Ye.VERBOSE,Vr=er.log.bind(er)},zt=function(...t){if(Ph===!0&&(Ph=!1,Vr===null&&QI.get("logging_enabled")===!0&&XI()),Vr){const e=Ao.apply(null,t);Vr(e)}},No=function(t){return function(...e){zt(t,...e)}},gc=function(...t){const e="FIREBASE INTERNAL ERROR: "+Ao(...t);er.error(e)},As=function(...t){const e=`FIREBASE FATAL ERROR: ${Ao(...t)}`;throw er.error(e),new Error(e)},an=function(...t){const e="FIREBASE WARNING: "+Ao(...t);er.warn(e)},ZI=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&an("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},pu=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},e1=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Mi="[MIN_NAME]",ai="[MAX_NAME]",Bi=function(t,e){if(t===e)return 0;if(t===Mi||e===ai)return-1;if(e===Mi||t===ai)return 1;{const n=Mh(t),s=Mh(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},t1=function(t,e){return t===e?0:t<e?-1:1},Ar=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+xt(e))},vu=function(t){if(typeof t!="object"||t===null)return xt(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=xt(e[s]),n+=":",n+=vu(t[e[s]]);return n+="}",n},xv=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function Kt(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const Rv=function(t){q(!pu(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,a,c;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=a+s,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const u=[];for(c=n;c;c-=1)u.push(o%2?1:0),o=Math.floor(o/2);for(c=e;c;c-=1)u.push(r%2?1:0),r=Math.floor(r/2);u.push(i?1:0),u.reverse();const d=u.join("");let f="";for(c=0;c<64;c+=8){let v=parseInt(d.substr(c,8),2).toString(16);v.length===1&&(v="0"+v),f=f+v}return f.toLowerCase()},n1=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},s1=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function i1(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}const r1=new RegExp("^-?(0*)\\d{1,10}$"),o1=-2147483648,a1=2147483647,Mh=function(t){if(r1.test(t)){const e=Number(t);if(e>=o1&&e<=a1)return e}return null},wr=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw an("Exception was thrown by user callback.",n),e},Math.floor(0))}},l1=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},jr=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class c1{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,An(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n?.getImmediate({optional:!0}),this.appCheck||n?.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)===null||n===void 0||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){an(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u1{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(zt("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',an(e)}}class ra{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}ra.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _u="5",Pv="v",Mv="s",Dv="r",Ov="f",Lv=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Fv="ls",Uv="p",yc="ac",Bv="websocket",Wv="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $v{constructor(e,n,s,i,r=!1,o="",a=!1,c=!1,u=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=c,this.emulatorOptions=u,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=wi.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&wi.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function d1(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function Hv(t,e,n){q(typeof e=="string","typeof type must == string"),q(typeof n=="object","typeof params must == object");let s;if(e===Bv)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===Wv)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);d1(t)&&(n.ns=t.namespace);const i=[];return Kt(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h1{constructor(){this.counters_={}}incrementCounter(e,n=1){cs(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return Xy(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ol={},Ll={};function mu(t){const e=t.toString();return Ol[e]||(Ol[e]=new h1),Ol[e]}function f1(t,e){const n=t.toString();return Ll[n]||(Ll[n]=e()),Ll[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p1{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&wr(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dh="start",v1="close",_1="pLPCommand",m1="pRTLPCB",Vv="id",jv="pw",zv="ser",g1="cb",y1="seg",w1="ts",b1="d",E1="dframe",Kv=1870,qv=30,I1=Kv-qv,S1=25e3,k1=3e4;class qi{constructor(e,n,s,i,r,o,a){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=No(e),this.stats_=mu(n),this.urlFn=c=>(this.appCheckToken&&(c[yc]=this.appCheckToken),Hv(n,Wv,c))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new p1(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(k1)),e1(()=>{if(this.isClosed_)return;this.scriptTagHolder=new gu((...r)=>{const[o,a,c,u,d]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===Dh)this.id=a,this.password=c;else if(o===v1)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[Dh]="t",s[zv]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[g1]=this.scriptTagHolder.uniqueCallbackIdentifier),s[Pv]=_u,this.transportSessionId&&(s[Mv]=this.transportSessionId),this.lastSessionId&&(s[Fv]=this.lastSessionId),this.applicationId&&(s[Uv]=this.applicationId),this.appCheckToken&&(s[yc]=this.appCheckToken),typeof location<"u"&&location.hostname&&Lv.test(location.hostname)&&(s[Dv]=Ov);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){qi.forceAllow_=!0}static forceDisallow(){qi.forceDisallow_=!0}static isAvailable(){return qi.forceAllow_?!0:!qi.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!n1()&&!s1()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=xt(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Pp(n),i=xv(s,I1);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[E1]="t",s[Vv]=e,s[jv]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=xt(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class gu{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=JI(),window[_1+this.uniqueCallbackIdentifier]=e,window[m1+this.uniqueCallbackIdentifier]=n,this.myIFrame=gu.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){zt("frame writing exception"),a.stack&&zt(a.stack),zt(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||zt("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Vv]=this.myID,e[jv]=this.myPW,e[zv]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+qv+s.length<=Kv;){const o=this.pendingSegs.shift();s=s+"&"+y1+i+"="+o.seg+"&"+w1+i+"="+o.ts+"&"+b1+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(S1)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{zt("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C1=16384,T1=45e3;let Ta=null;typeof MozWebSocket<"u"?Ta=MozWebSocket:typeof WebSocket<"u"&&(Ta=WebSocket);class Wn{constructor(e,n,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=No(this.connId),this.stats_=mu(n),this.connURL=Wn.connectionURL_(n,o,a,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[Pv]=_u,typeof location<"u"&&location.hostname&&Lv.test(location.hostname)&&(o[Dv]=Ov),n&&(o[Mv]=n),s&&(o[Fv]=s),i&&(o[yc]=i),r&&(o[Uv]=r),Hv(e,Bv,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,wi.set("previous_websocket_failure",!0);try{let s;dw(),this.mySock=new Ta(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){Wn.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&Ta!==null&&!Wn.forceDisallow_}static previouslyFailed(){return wi.isInMemoryStorage||wi.get("previous_websocket_failure")===!0}markConnectionHealthy(){wi.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=so(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(q(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=xt(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=xv(n,C1);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(T1))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Wn.responsesRequiredToBeHealthy=2;Wn.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ao{static get ALL_TRANSPORTS(){return[qi,Wn]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=Wn&&Wn.isAvailable();let s=n&&!Wn.previouslyFailed();if(e.webSocketOnly&&(n||an("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Wn];else{const i=this.transports_=[];for(const r of ao.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);ao.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}ao.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A1=6e4,N1=5e3,x1=10*1024,R1=100*1024,Fl="t",Oh="d",P1="s",Lh="r",M1="e",Fh="o",Uh="a",Bh="n",Wh="p",D1="h";class O1{constructor(e,n,s,i,r,o,a,c,u,d){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=c,this.onKill_=u,this.lastSessionId=d,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=No("c:"+this.id+":"),this.transportManager_=new ao(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=jr(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>R1?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>x1?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Fl in e){const n=e[Fl];n===Uh?this.upgradeIfSecondaryHealthy_():n===Lh?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===Fh&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=Ar("t",e),s=Ar("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Wh,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Uh,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Bh,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=Ar("t",e),s=Ar("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=Ar(Fl,e);if(Oh in e){const s=e[Oh];if(n===D1){const i=Object.assign({},s);this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===Bh){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===P1?this.onConnectionShutdown_(s):n===Lh?this.onReset_(s):n===M1?gc("Server Error: "+s):n===Fh?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):gc("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),_u!==s&&an("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),jr(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(A1))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):jr(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(N1))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Wh,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(wi.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gv{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yv{constructor(e){this.allowedEvents_=e,this.listeners_={},q(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){q(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Aa extends Yv{static getInstance(){return new Aa}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!tu()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return q(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $h=32,Hh=768;class Ke{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function $e(){return new Ke("")}function Ae(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function li(t){return t.pieces_.length-t.pieceNum_}function nt(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new Ke(t.pieces_,e)}function yu(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function L1(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function lo(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function Qv(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new Ke(e,0)}function vt(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof Ke)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new Ke(n,0)}function Ne(t){return t.pieceNum_>=t.pieces_.length}function on(t,e){const n=Ae(t),s=Ae(e);if(n===null)return e;if(n===s)return on(nt(t),nt(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function F1(t,e){const n=lo(t,0),s=lo(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=Bi(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function wu(t,e){if(li(t)!==li(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function Nn(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(li(t)>li(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class U1{constructor(e,n){this.errorPrefix_=n,this.parts_=lo(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=Ya(this.parts_[s]);Jv(this)}}function B1(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=Ya(e),Jv(t)}function W1(t){const e=t.parts_.pop();t.byteLength_-=Ya(e),t.parts_.length>0&&(t.byteLength_-=1)}function Jv(t){if(t.byteLength_>Hh)throw new Error(t.errorPrefix_+"has a key path longer than "+Hh+" bytes ("+t.byteLength_+").");if(t.parts_.length>$h)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+$h+") or object contains a cycle "+gi(t))}function gi(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bu extends Yv{static getInstance(){return new bu}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return q(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nr=1e3,$1=300*1e3,Vh=30*1e3,H1=1.3,V1=3e4,j1="server_kill",jh=3;class Ss extends Gv{constructor(e,n,s,i,r,o,a,c){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=c,this.id=Ss.nextPersistentConnectionId_++,this.log_=No("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Nr,this.maxReconnectDelay_=$1,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,c)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");bu.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Aa.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(xt(r)),q(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new Eo,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),q(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),q(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const c=a.d,u=a.s;Ss.warnOnListenWarnings_(c,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),u!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(u,c))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&cs(e,"w")){const s=ar(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();an(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||gw(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Vh)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=mw(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),q(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+xt(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):gc("Unrecognized action received from server: "+xt(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){q(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Nr,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Nr,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>V1&&(this.reconnectDelay_=Nr),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*H1)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+Ss.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const c=function(){a?a.close():(o=!0,s())},u=function(f){q(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(f)};this.realtime_={close:c,sendRequest:u};const d=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[f,v]=await Promise.all([this.authTokenProvider_.getToken(d),this.appCheckTokenProvider_.getToken(d)]);o?zt("getToken() completed but was canceled"):(zt("getToken() completed. Creating connection."),this.authToken_=f&&f.accessToken,this.appCheckToken_=v&&v.token,a=new O1(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,g=>{an(g+" ("+this.repoInfo_.toString()+")"),this.interrupt(j1)},r))}catch(f){this.log_("Failed to get token: "+f),o||(this.repoInfo_.nodeAdmin&&an(f),c())}}}interrupt(e){zt("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){zt("Resuming connection for reason: "+e),delete this.interruptReasons_[e],lc(this.interruptReasons_)&&(this.reconnectDelay_=Nr,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>vu(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new Ke(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){zt("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=jh&&(this.reconnectDelay_=Vh,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){zt("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=jh&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+Tv.replace(/\./g,"-")]=1,tu()?e["framework.cordova"]=1:Bp()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=Aa.getInstance().currentlyOnline();return lc(this.interruptReasons_)&&e}}Ss.nextPersistentConnectionId_=0;Ss.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xe{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new xe(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Za{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new xe(Mi,e),i=new xe(Mi,n);return this.compare(s,i)!==0}minPost(){return xe.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Vo;class Xv extends Za{static get __EMPTY_NODE(){return Vo}static set __EMPTY_NODE(e){Vo=e}compare(e,n){return Bi(e.name,n.name)}isDefinedOn(e){throw vr("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return xe.MIN}maxPost(){return new xe(ai,Vo)}makePost(e,n){return q(typeof e=="string","KeyIndex indexValue must always be a string."),new xe(e,Vo)}toString(){return".key"}}const Ii=new Xv;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jo{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Ut{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Ut.RED,this.left=i??hn.EMPTY_NODE,this.right=r??hn.EMPTY_NODE}copy(e,n,s,i,r){return new Ut(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return hn.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return hn.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Ut.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Ut.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Ut.RED=!0;Ut.BLACK=!1;class z1{copy(e,n,s,i,r){return this}insert(e,n,s){return new Ut(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class hn{constructor(e,n=hn.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new hn(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Ut.BLACK,null,null))}remove(e){return new hn(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Ut.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new jo(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new jo(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new jo(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new jo(this.root_,null,this.comparator_,!0,e)}}hn.EMPTY_NODE=new z1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K1(t,e){return Bi(t.name,e.name)}function Eu(t,e){return Bi(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let wc;function q1(t){wc=t}const Zv=function(t){return typeof t=="number"?"number:"+Rv(t):"string:"+t},e_=function(t){if(t.isLeafNode()){const e=t.val();q(typeof e=="string"||typeof e=="number"||typeof e=="object"&&cs(e,".sv"),"Priority must be a string or number.")}else q(t===wc||t.isEmpty(),"priority of unexpected type.");q(t===wc||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let zh;class Ft{static set __childrenNodeConstructor(e){zh=e}static get __childrenNodeConstructor(){return zh}constructor(e,n=Ft.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,q(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),e_(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new Ft(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:Ft.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return Ne(e)?this:Ae(e)===".priority"?this.priorityNode_:Ft.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:Ft.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=Ae(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(q(s!==".priority"||li(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,Ft.__childrenNodeConstructor.EMPTY_NODE.updateChild(nt(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+Zv(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Rv(this.value_):e+=this.value_,this.lazyHash_=Nv(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===Ft.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof Ft.__childrenNodeConstructor?-1:(q(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=Ft.VALUE_TYPE_ORDER.indexOf(n),r=Ft.VALUE_TYPE_ORDER.indexOf(s);return q(i>=0,"Unknown leaf type: "+n),q(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Ft.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let t_,n_;function G1(t){t_=t}function Y1(t){n_=t}class Q1 extends Za{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?Bi(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return xe.MIN}maxPost(){return new xe(ai,new Ft("[PRIORITY-POST]",n_))}makePost(e,n){const s=t_(e);return new xe(n,new Ft("[PRIORITY-POST]",s))}toString(){return".priority"}}const ct=new Q1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J1=Math.log(2);class X1{constructor(e){const n=r=>parseInt(Math.log(r)/J1,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const Na=function(t,e,n,s){t.sort(e);const i=function(c,u){const d=u-c;let f,v;if(d===0)return null;if(d===1)return f=t[c],v=n?n(f):f,new Ut(v,f.node,Ut.BLACK,null,null);{const g=parseInt(d/2,10)+c,b=i(c,g),A=i(g+1,u);return f=t[g],v=n?n(f):f,new Ut(v,f.node,Ut.BLACK,b,A)}},r=function(c){let u=null,d=null,f=t.length;const v=function(b,A){const E=f-b,x=f;f-=b;const R=i(E+1,x),O=t[E],K=n?n(O):O;g(new Ut(K,O.node,A,null,R))},g=function(b){u?(u.left=b,u=b):(d=b,u=b)};for(let b=0;b<c.count;++b){const A=c.nextBitIsOne(),E=Math.pow(2,c.count-(b+1));A?v(E,Ut.BLACK):(v(E,Ut.BLACK),v(E,Ut.RED))}return d},o=new X1(t.length),a=r(o);return new hn(s||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ul;const Vi={};class Es{static get Default(){return q(Vi&&ct,"ChildrenNode.ts has not been loaded"),Ul=Ul||new Es({".priority":Vi},{".priority":ct}),Ul}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=ar(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof hn?n:null}hasIndex(e){return cs(this.indexSet_,e.toString())}addIndex(e,n){q(e!==Ii,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(xe.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=Na(s,e.getCompare()):a=Vi;const c=e.toString(),u=Object.assign({},this.indexSet_);u[c]=e;const d=Object.assign({},this.indexes_);return d[c]=a,new Es(d,u)}addToIndexes(e,n){const s=ya(this.indexes_,(i,r)=>{const o=ar(this.indexSet_,r);if(q(o,"Missing index implementation for "+r),i===Vi)if(o.isDefinedOn(e.node)){const a=[],c=n.getIterator(xe.Wrap);let u=c.getNext();for(;u;)u.name!==e.name&&a.push(u),u=c.getNext();return a.push(e),Na(a,o.getCompare())}else return Vi;else{const a=n.get(e.name);let c=i;return a&&(c=c.remove(new xe(e.name,a))),c.insert(e,e.node)}});return new Es(s,this.indexSet_)}removeFromIndexes(e,n){const s=ya(this.indexes_,i=>{if(i===Vi)return i;{const r=n.get(e.name);return r?i.remove(new xe(e.name,r)):i}});return new Es(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let xr;class me{static get EMPTY_NODE(){return xr||(xr=new me(new hn(Eu),null,Es.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&e_(this.priorityNode_),this.children_.isEmpty()&&q(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||xr}updatePriority(e){return this.children_.isEmpty()?this:new me(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?xr:n}}getChild(e){const n=Ae(e);return n===null?this:this.getImmediateChild(n).getChild(nt(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(q(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new xe(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?xr:this.priorityNode_;return new me(i,o,r)}}updateChild(e,n){const s=Ae(e);if(s===null)return n;{q(Ae(e)!==".priority"||li(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(nt(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(ct,(o,a)=>{n[o]=a.val(e),s++,r&&me.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+Zv(this.getPriority().val())+":"),this.forEachChild(ct,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":Nv(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new xe(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new xe(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new xe(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,xe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,xe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===xo?-1:0}withIndex(e){if(e===Ii||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new me(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===Ii||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(ct),i=n.getIterator(ct);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===Ii?null:this.indexMap_.get(e.toString())}}me.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class Z1 extends me{constructor(){super(new hn(Eu),me.EMPTY_NODE,Es.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return me.EMPTY_NODE}isEmpty(){return!1}}const xo=new Z1;Object.defineProperties(xe,{MIN:{value:new xe(Mi,me.EMPTY_NODE)},MAX:{value:new xe(ai,xo)}});Xv.__EMPTY_NODE=me.EMPTY_NODE;Ft.__childrenNodeConstructor=me;q1(xo);Y1(xo);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const e0=!0;function At(t,e=null){if(t===null)return me.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),q(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new Ft(n,At(e))}if(!(t instanceof Array)&&e0){const n=[];let s=!1;if(Kt(t,(o,a)=>{if(o.substring(0,1)!=="."){const c=At(a);c.isEmpty()||(s=s||!c.getPriority().isEmpty(),n.push(new xe(o,c)))}}),n.length===0)return me.EMPTY_NODE;const r=Na(n,K1,o=>o.name,Eu);if(s){const o=Na(n,ct.getCompare());return new me(r,At(e),new Es({".priority":o},{".priority":ct}))}else return new me(r,At(e),Es.Default)}else{let n=me.EMPTY_NODE;return Kt(t,(s,i)=>{if(cs(t,s)&&s.substring(0,1)!=="."){const r=At(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(At(e))}}G1(At);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iu extends Za{constructor(e){super(),this.indexPath_=e,q(!Ne(e)&&Ae(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?Bi(e.name,n.name):r}makePost(e,n){const s=At(e),i=me.EMPTY_NODE.updateChild(this.indexPath_,s);return new xe(n,i)}maxPost(){const e=me.EMPTY_NODE.updateChild(this.indexPath_,xo);return new xe(ai,e)}toString(){return lo(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t0 extends Za{compare(e,n){const s=e.node.compareTo(n.node);return s===0?Bi(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return xe.MIN}maxPost(){return xe.MAX}makePost(e,n){const s=At(e);return new xe(n,s)}toString(){return".value"}}const s_=new t0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function i_(t){return{type:"value",snapshotNode:t}}function cr(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function co(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function uo(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function n0(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Su{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){q(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(co(n,a)):q(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(cr(n,s)):o.trackChildChange(uo(n,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(ct,(i,r)=>{n.hasChild(i)||s.trackChildChange(co(i,r))}),n.isLeafNode()||n.forEachChild(ct,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(uo(i,r,o))}else s.trackChildChange(cr(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?me.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ho{constructor(e){this.indexedFilter_=new Su(e.getIndex()),this.index_=e.getIndex(),this.startPost_=ho.getStartPost_(e),this.endPost_=ho.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new xe(n,s))||(s=me.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=me.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(me.EMPTY_NODE);const r=this;return n.forEachChild(ct,(o,a)=>{r.matches(new xe(o,a))||(i=i.updateImmediateChild(o,me.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s0{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new ho(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new xe(n,s))||(s=me.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=me.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=me.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(me.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,me.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const f=this.index_.getCompare();o=(v,g)=>f(g,v)}else o=this.index_.getCompare();const a=e;q(a.numChildren()===this.limit_,"");const c=new xe(n,s),u=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),d=this.rangedFilter_.matches(c);if(a.hasChild(n)){const f=a.getImmediateChild(n);let v=i.getChildAfterChild(this.index_,u,this.reverse_);for(;v!=null&&(v.name===n||a.hasChild(v.name));)v=i.getChildAfterChild(this.index_,v,this.reverse_);const g=v==null?1:o(v,c);if(d&&!s.isEmpty()&&g>=0)return r?.trackChildChange(uo(n,s,f)),a.updateImmediateChild(n,s);{r?.trackChildChange(co(n,f));const A=a.updateImmediateChild(n,me.EMPTY_NODE);return v!=null&&this.rangedFilter_.matches(v)?(r?.trackChildChange(cr(v.name,v.node)),A.updateImmediateChild(v.name,v.node)):A}}else return s.isEmpty()?e:d&&o(u,c)>=0?(r!=null&&(r.trackChildChange(co(u.name,u.node)),r.trackChildChange(cr(n,s))),a.updateImmediateChild(n,s).updateImmediateChild(u.name,me.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ku{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=ct}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return q(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return q(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Mi}hasEnd(){return this.endSet_}getIndexEndValue(){return q(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return q(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:ai}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return q(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===ct}copy(){const e=new ku;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function i0(t){return t.loadsAllData()?new Su(t.getIndex()):t.hasLimit()?new s0(t):new ho(t)}function r0(t,e){const n=t.copy();return n.limitSet_=!0,n.limit_=e,n.viewFrom_="r",n}function o0(t,e){const n=t.copy();return n.index_=e,n}function Kh(t){const e={};if(t.isDefault())return e;let n;if(t.index_===ct?n="$priority":t.index_===s_?n="$value":t.index_===Ii?n="$key":(q(t.index_ instanceof Iu,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=xt(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=xt(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+xt(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=xt(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+xt(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function qh(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==ct&&(e.i=t.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xa extends Gv{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(q(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=No("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=xa.getListenId_(e,s),a={};this.listens_[o]=a;const c=Kh(e._queryParams);this.restRequest_(r+".json",c,(u,d)=>{let f=d;if(u===404&&(f=null,u=null),u===null&&this.onDataUpdate_(r,f,!1,s),ar(this.listens_,o)===a){let v;u?u===401?v="permission_denied":v="rest_error:"+u:v="ok",i(v,null)}})}unlisten(e,n){const s=xa.getListenId_(e,n);delete this.listens_[s]}get(e){const n=Kh(e._queryParams),s=e._path.toString(),i=new Eo;return this.restRequest_(s+".json",n,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+mr(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let c=null;if(a.status>=200&&a.status<300){try{c=so(a.responseText)}catch{an("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,c)}else a.status!==401&&a.status!==404&&an("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a0{constructor(){this.rootNode_=me.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ra(){return{value:null,children:new Map}}function r_(t,e,n){if(Ne(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=Ae(e);t.children.has(s)||t.children.set(s,Ra());const i=t.children.get(s);e=nt(e),r_(i,e,n)}}function bc(t,e,n){t.value!==null?n(e,t.value):l0(t,(s,i)=>{const r=new Ke(e.toString()+"/"+s);bc(i,r,n)})}function l0(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class c0{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n=Object.assign({},e);return this.last_&&Kt(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gh=10*1e3,u0=30*1e3,d0=300*1e3;class h0{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new c0(e);const s=Gh+(u0-Gh)*Math.random();jr(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;Kt(e,(i,r)=>{r>0&&cs(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),jr(this.reportStats_.bind(this),Math.floor(Math.random()*2*d0))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vn;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Vn||(Vn={}));function Cu(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Tu(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Au(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pa{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=Vn.ACK_USER_WRITE,this.source=Cu()}operationForChild(e){if(Ne(this.path)){if(this.affectedTree.value!=null)return q(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new Ke(e));return new Pa($e(),n,this.revert)}}else return q(Ae(this.path)===e,"operationForChild called for unrelated child."),new Pa(nt(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fo{constructor(e,n){this.source=e,this.path=n,this.type=Vn.LISTEN_COMPLETE}operationForChild(e){return Ne(this.path)?new fo(this.source,$e()):new fo(this.source,nt(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Di{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=Vn.OVERWRITE}operationForChild(e){return Ne(this.path)?new Di(this.source,$e(),this.snap.getImmediateChild(e)):new Di(this.source,nt(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ur{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=Vn.MERGE}operationForChild(e){if(Ne(this.path)){const n=this.children.subtree(new Ke(e));return n.isEmpty()?null:n.value?new Di(this.source,$e(),n.value):new ur(this.source,$e(),n)}else return q(Ae(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new ur(this.source,nt(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ci{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(Ne(e))return this.isFullyInitialized()&&!this.filtered_;const n=Ae(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f0{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function p0(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(n0(o.childName,o.snapshotNode))}),Rr(t,i,"child_removed",e,s,n),Rr(t,i,"child_added",e,s,n),Rr(t,i,"child_moved",r,s,n),Rr(t,i,"child_changed",e,s,n),Rr(t,i,"value",e,s,n),i}function Rr(t,e,n,s,i,r){const o=s.filter(a=>a.type===n);o.sort((a,c)=>_0(t,a,c)),o.forEach(a=>{const c=v0(t,a,r);i.forEach(u=>{u.respondsTo(a.type)&&e.push(u.createEvent(c,t.query_))})})}function v0(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function _0(t,e,n){if(e.childName==null||n.childName==null)throw vr("Should only compare child_ events.");const s=new xe(e.childName,e.snapshotNode),i=new xe(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function el(t,e){return{eventCache:t,serverCache:e}}function zr(t,e,n,s){return el(new ci(e,n,s),t.serverCache)}function o_(t,e,n,s){return el(t.eventCache,new ci(e,n,s))}function Ma(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function Oi(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Bl;const m0=()=>(Bl||(Bl=new hn(t1)),Bl);class tt{static fromObject(e){let n=new tt(null);return Kt(e,(s,i)=>{n=n.set(new Ke(s),i)}),n}constructor(e,n=m0()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:$e(),value:this.value};if(Ne(e))return null;{const s=Ae(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(nt(e),n);return r!=null?{path:vt(new Ke(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(Ne(e))return this;{const n=Ae(e),s=this.children.get(n);return s!==null?s.subtree(nt(e)):new tt(null)}}set(e,n){if(Ne(e))return new tt(n,this.children);{const s=Ae(e),r=(this.children.get(s)||new tt(null)).set(nt(e),n),o=this.children.insert(s,r);return new tt(this.value,o)}}remove(e){if(Ne(e))return this.children.isEmpty()?new tt(null):new tt(null,this.children);{const n=Ae(e),s=this.children.get(n);if(s){const i=s.remove(nt(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new tt(null):new tt(this.value,r)}else return this}}get(e){if(Ne(e))return this.value;{const n=Ae(e),s=this.children.get(n);return s?s.get(nt(e)):null}}setTree(e,n){if(Ne(e))return n;{const s=Ae(e),r=(this.children.get(s)||new tt(null)).setTree(nt(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new tt(this.value,o)}}fold(e){return this.fold_($e(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(vt(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,$e(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(Ne(e))return null;{const r=Ae(e),o=this.children.get(r);return o?o.findOnPath_(nt(e),vt(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,$e(),n)}foreachOnPath_(e,n,s){if(Ne(e))return this;{this.value&&s(n,this.value);const i=Ae(e),r=this.children.get(i);return r?r.foreachOnPath_(nt(e),vt(n,i),s):new tt(null)}}foreach(e){this.foreach_($e(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(vt(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jn{constructor(e){this.writeTree_=e}static empty(){return new jn(new tt(null))}}function Kr(t,e,n){if(Ne(e))return new jn(new tt(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=on(i,e);return r=r.updateChild(o,n),new jn(t.writeTree_.set(i,r))}else{const i=new tt(n),r=t.writeTree_.setTree(e,i);return new jn(r)}}}function Ec(t,e,n){let s=t;return Kt(n,(i,r)=>{s=Kr(s,vt(e,i),r)}),s}function Yh(t,e){if(Ne(e))return jn.empty();{const n=t.writeTree_.setTree(e,new tt(null));return new jn(n)}}function Ic(t,e){return Wi(t,e)!=null}function Wi(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(on(n.path,e)):null}function Qh(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(ct,(s,i)=>{e.push(new xe(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new xe(s,i.value))}),e}function ti(t,e){if(Ne(e))return t;{const n=Wi(t,e);return n!=null?new jn(new tt(n)):new jn(t.writeTree_.subtree(e))}}function Sc(t){return t.writeTree_.isEmpty()}function dr(t,e){return a_($e(),t.writeTree_,e)}function a_(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(q(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=a_(vt(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(vt(t,".priority"),s)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tl(t,e){return d_(e,t)}function g0(t,e,n,s,i){q(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Kr(t.visibleWrites,e,n)),t.lastWriteId=s}function y0(t,e,n,s){q(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=Ec(t.visibleWrites,e,n),t.lastWriteId=s}function w0(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function b0(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);q(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&E0(a,s.path)?i=!1:Nn(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return I0(t),!0;if(s.snap)t.visibleWrites=Yh(t.visibleWrites,s.path);else{const a=s.children;Kt(a,c=>{t.visibleWrites=Yh(t.visibleWrites,vt(s.path,c))})}return!0}else return!1}function E0(t,e){if(t.snap)return Nn(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&Nn(vt(t.path,n),e))return!0;return!1}function I0(t){t.visibleWrites=l_(t.allWrites,S0,$e()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function S0(t){return t.visible}function l_(t,e,n){let s=jn.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let a;if(r.snap)Nn(n,o)?(a=on(n,o),s=Kr(s,a,r.snap)):Nn(o,n)&&(a=on(o,n),s=Kr(s,$e(),r.snap.getChild(a)));else if(r.children){if(Nn(n,o))a=on(n,o),s=Ec(s,a,r.children);else if(Nn(o,n))if(a=on(o,n),Ne(a))s=Ec(s,$e(),r.children);else{const c=ar(r.children,Ae(a));if(c){const u=c.getChild(nt(a));s=Kr(s,$e(),u)}}}else throw vr("WriteRecord should have .snap or .children")}}return s}function c_(t,e,n,s,i){if(!s&&!i){const r=Wi(t.visibleWrites,e);if(r!=null)return r;{const o=ti(t.visibleWrites,e);if(Sc(o))return n;if(n==null&&!Ic(o,$e()))return null;{const a=n||me.EMPTY_NODE;return dr(o,a)}}}else{const r=ti(t.visibleWrites,e);if(!i&&Sc(r))return n;if(!i&&n==null&&!Ic(r,$e()))return null;{const o=function(u){return(u.visible||i)&&(!s||!~s.indexOf(u.writeId))&&(Nn(u.path,e)||Nn(e,u.path))},a=l_(t.allWrites,o,e),c=n||me.EMPTY_NODE;return dr(a,c)}}}function k0(t,e,n){let s=me.EMPTY_NODE;const i=Wi(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(ct,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=ti(t.visibleWrites,e);return n.forEachChild(ct,(o,a)=>{const c=dr(ti(r,new Ke(o)),a);s=s.updateImmediateChild(o,c)}),Qh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=ti(t.visibleWrites,e);return Qh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function C0(t,e,n,s,i){q(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=vt(e,n);if(Ic(t.visibleWrites,r))return null;{const o=ti(t.visibleWrites,r);return Sc(o)?i.getChild(n):dr(o,i.getChild(n))}}function T0(t,e,n,s){const i=vt(e,n),r=Wi(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=ti(t.visibleWrites,i);return dr(o,s.getNode().getImmediateChild(n))}else return null}function A0(t,e){return Wi(t.visibleWrites,e)}function N0(t,e,n,s,i,r,o){let a;const c=ti(t.visibleWrites,e),u=Wi(c,$e());if(u!=null)a=u;else if(n!=null)a=dr(c,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const d=[],f=o.getCompare(),v=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let g=v.getNext();for(;g&&d.length<i;)f(g,s)!==0&&d.push(g),g=v.getNext();return d}else return[]}function x0(){return{visibleWrites:jn.empty(),allWrites:[],lastWriteId:-1}}function Da(t,e,n,s){return c_(t.writeTree,t.treePath,e,n,s)}function Nu(t,e){return k0(t.writeTree,t.treePath,e)}function Jh(t,e,n,s){return C0(t.writeTree,t.treePath,e,n,s)}function Oa(t,e){return A0(t.writeTree,vt(t.treePath,e))}function R0(t,e,n,s,i,r){return N0(t.writeTree,t.treePath,e,n,s,i,r)}function xu(t,e,n){return T0(t.writeTree,t.treePath,e,n)}function u_(t,e){return d_(vt(t.treePath,e),t.writeTree)}function d_(t,e){return{treePath:t,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P0{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;q(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),q(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,uo(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,co(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,cr(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,uo(s,e.snapshotNode,i.oldSnap));else throw vr("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M0{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const h_=new M0;class Ru{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new ci(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return xu(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Oi(this.viewCache_),r=R0(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D0(t){return{filter:t}}function O0(t,e){q(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),q(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function L0(t,e,n,s,i){const r=new P0;let o,a;if(n.type===Vn.OVERWRITE){const u=n;u.source.fromUser?o=kc(t,e,u.path,u.snap,s,i,r):(q(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered()&&!Ne(u.path),o=La(t,e,u.path,u.snap,s,i,a,r))}else if(n.type===Vn.MERGE){const u=n;u.source.fromUser?o=U0(t,e,u.path,u.children,s,i,r):(q(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered(),o=Cc(t,e,u.path,u.children,s,i,a,r))}else if(n.type===Vn.ACK_USER_WRITE){const u=n;u.revert?o=$0(t,e,u.path,s,i,r):o=B0(t,e,u.path,u.affectedTree,s,i,r)}else if(n.type===Vn.LISTEN_COMPLETE)o=W0(t,e,n.path,s,r);else throw vr("Unknown operation type: "+n.type);const c=r.getChanges();return F0(e,o,c),{viewCache:o,changes:c}}function F0(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=Ma(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(i_(Ma(e)))}}function f_(t,e,n,s,i,r){const o=e.eventCache;if(Oa(s,n)!=null)return e;{let a,c;if(Ne(n))if(q(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const u=Oi(e),d=u instanceof me?u:me.EMPTY_NODE,f=Nu(s,d);a=t.filter.updateFullNode(e.eventCache.getNode(),f,r)}else{const u=Da(s,Oi(e));a=t.filter.updateFullNode(e.eventCache.getNode(),u,r)}else{const u=Ae(n);if(u===".priority"){q(li(n)===1,"Can't have a priority with additional path components");const d=o.getNode();c=e.serverCache.getNode();const f=Jh(s,n,d,c);f!=null?a=t.filter.updatePriority(d,f):a=o.getNode()}else{const d=nt(n);let f;if(o.isCompleteForChild(u)){c=e.serverCache.getNode();const v=Jh(s,n,o.getNode(),c);v!=null?f=o.getNode().getImmediateChild(u).updateChild(d,v):f=o.getNode().getImmediateChild(u)}else f=xu(s,u,e.serverCache);f!=null?a=t.filter.updateChild(o.getNode(),u,f,d,i,r):a=o.getNode()}}return zr(e,a,o.isFullyInitialized()||Ne(n),t.filter.filtersNodes())}}function La(t,e,n,s,i,r,o,a){const c=e.serverCache;let u;const d=o?t.filter:t.filter.getIndexedFilter();if(Ne(n))u=d.updateFullNode(c.getNode(),s,null);else if(d.filtersNodes()&&!c.isFiltered()){const g=c.getNode().updateChild(n,s);u=d.updateFullNode(c.getNode(),g,null)}else{const g=Ae(n);if(!c.isCompleteForPath(n)&&li(n)>1)return e;const b=nt(n),E=c.getNode().getImmediateChild(g).updateChild(b,s);g===".priority"?u=d.updatePriority(c.getNode(),E):u=d.updateChild(c.getNode(),g,E,b,h_,null)}const f=o_(e,u,c.isFullyInitialized()||Ne(n),d.filtersNodes()),v=new Ru(i,f,r);return f_(t,f,n,i,v,a)}function kc(t,e,n,s,i,r,o){const a=e.eventCache;let c,u;const d=new Ru(i,e,r);if(Ne(n))u=t.filter.updateFullNode(e.eventCache.getNode(),s,o),c=zr(e,u,!0,t.filter.filtersNodes());else{const f=Ae(n);if(f===".priority")u=t.filter.updatePriority(e.eventCache.getNode(),s),c=zr(e,u,a.isFullyInitialized(),a.isFiltered());else{const v=nt(n),g=a.getNode().getImmediateChild(f);let b;if(Ne(v))b=s;else{const A=d.getCompleteChild(f);A!=null?yu(v)===".priority"&&A.getChild(Qv(v)).isEmpty()?b=A:b=A.updateChild(v,s):b=me.EMPTY_NODE}if(g.equals(b))c=e;else{const A=t.filter.updateChild(a.getNode(),f,b,v,d,o);c=zr(e,A,a.isFullyInitialized(),t.filter.filtersNodes())}}}return c}function Xh(t,e){return t.eventCache.isCompleteForChild(e)}function U0(t,e,n,s,i,r,o){let a=e;return s.foreach((c,u)=>{const d=vt(n,c);Xh(e,Ae(d))&&(a=kc(t,a,d,u,i,r,o))}),s.foreach((c,u)=>{const d=vt(n,c);Xh(e,Ae(d))||(a=kc(t,a,d,u,i,r,o))}),a}function Zh(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function Cc(t,e,n,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let c=e,u;Ne(n)?u=s:u=new tt(null).setTree(n,s);const d=e.serverCache.getNode();return u.children.inorderTraversal((f,v)=>{if(d.hasChild(f)){const g=e.serverCache.getNode().getImmediateChild(f),b=Zh(t,g,v);c=La(t,c,new Ke(f),b,i,r,o,a)}}),u.children.inorderTraversal((f,v)=>{const g=!e.serverCache.isCompleteForChild(f)&&v.value===null;if(!d.hasChild(f)&&!g){const b=e.serverCache.getNode().getImmediateChild(f),A=Zh(t,b,v);c=La(t,c,new Ke(f),A,i,r,o,a)}}),c}function B0(t,e,n,s,i,r,o){if(Oa(i,n)!=null)return e;const a=e.serverCache.isFiltered(),c=e.serverCache;if(s.value!=null){if(Ne(n)&&c.isFullyInitialized()||c.isCompleteForPath(n))return La(t,e,n,c.getNode().getChild(n),i,r,a,o);if(Ne(n)){let u=new tt(null);return c.getNode().forEachChild(Ii,(d,f)=>{u=u.set(new Ke(d),f)}),Cc(t,e,n,u,i,r,a,o)}else return e}else{let u=new tt(null);return s.foreach((d,f)=>{const v=vt(n,d);c.isCompleteForPath(v)&&(u=u.set(d,c.getNode().getChild(v)))}),Cc(t,e,n,u,i,r,a,o)}}function W0(t,e,n,s,i){const r=e.serverCache,o=o_(e,r.getNode(),r.isFullyInitialized()||Ne(n),r.isFiltered());return f_(t,o,n,s,h_,i)}function $0(t,e,n,s,i,r){let o;if(Oa(s,n)!=null)return e;{const a=new Ru(s,e,i),c=e.eventCache.getNode();let u;if(Ne(n)||Ae(n)===".priority"){let d;if(e.serverCache.isFullyInitialized())d=Da(s,Oi(e));else{const f=e.serverCache.getNode();q(f instanceof me,"serverChildren would be complete if leaf node"),d=Nu(s,f)}d=d,u=t.filter.updateFullNode(c,d,r)}else{const d=Ae(n);let f=xu(s,d,e.serverCache);f==null&&e.serverCache.isCompleteForChild(d)&&(f=c.getImmediateChild(d)),f!=null?u=t.filter.updateChild(c,d,f,nt(n),a,r):e.eventCache.getNode().hasChild(d)?u=t.filter.updateChild(c,d,me.EMPTY_NODE,nt(n),a,r):u=c,u.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Da(s,Oi(e)),o.isLeafNode()&&(u=t.filter.updateFullNode(u,o,r)))}return o=e.serverCache.isFullyInitialized()||Oa(s,$e())!=null,zr(e,u,o,t.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H0{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new Su(s.getIndex()),r=i0(s);this.processor_=D0(r);const o=n.serverCache,a=n.eventCache,c=i.updateFullNode(me.EMPTY_NODE,o.getNode(),null),u=r.updateFullNode(me.EMPTY_NODE,a.getNode(),null),d=new ci(c,o.isFullyInitialized(),i.filtersNodes()),f=new ci(u,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=el(f,d),this.eventGenerator_=new f0(this.query_)}get query(){return this.query_}}function V0(t){return t.viewCache_.serverCache.getNode()}function j0(t){return Ma(t.viewCache_)}function z0(t,e){const n=Oi(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!Ne(e)&&!n.getImmediateChild(Ae(e)).isEmpty())?n.getChild(e):null}function ef(t){return t.eventRegistrations_.length===0}function K0(t,e){t.eventRegistrations_.push(e)}function tf(t,e,n){const s=[];if(n){q(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function nf(t,e,n,s){e.type===Vn.MERGE&&e.source.queryId!==null&&(q(Oi(t.viewCache_),"We should always have a full cache before handling merges"),q(Ma(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=L0(t.processor_,i,e,n,s);return O0(t.processor_,r.viewCache),q(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,p_(t,r.changes,r.viewCache.eventCache.getNode(),null)}function q0(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(ct,(r,o)=>{s.push(cr(r,o))}),n.isFullyInitialized()&&s.push(i_(n.getNode())),p_(t,s,n.getNode(),e)}function p_(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return p0(t.eventGenerator_,e,n,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Fa;class v_{constructor(){this.views=new Map}}function G0(t){q(!Fa,"__referenceConstructor has already been defined"),Fa=t}function Y0(){return q(Fa,"Reference.ts has not been loaded"),Fa}function Q0(t){return t.views.size===0}function Pu(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return q(r!=null,"SyncTree gave us an op for an invalid query."),nf(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(nf(o,e,n,s));return r}}function __(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let a=Da(n,i?s:null),c=!1;a?c=!0:s instanceof me?(a=Nu(n,s),c=!1):(a=me.EMPTY_NODE,c=!1);const u=el(new ci(a,c,!1),new ci(s,i,!1));return new H0(e,u)}return o}function J0(t,e,n,s,i,r){const o=__(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),K0(o,n),q0(o,n)}function X0(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const a=ui(t);if(i==="default")for(const[c,u]of t.views.entries())o=o.concat(tf(u,n,s)),ef(u)&&(t.views.delete(c),u.query._queryParams.loadsAllData()||r.push(u.query));else{const c=t.views.get(i);c&&(o=o.concat(tf(c,n,s)),ef(c)&&(t.views.delete(i),c.query._queryParams.loadsAllData()||r.push(c.query)))}return a&&!ui(t)&&r.push(new(Y0())(e._repo,e._path)),{removed:r,events:o}}function m_(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function ni(t,e){let n=null;for(const s of t.views.values())n=n||z0(s,e);return n}function g_(t,e){if(e._queryParams.loadsAllData())return nl(t);{const s=e._queryIdentifier;return t.views.get(s)}}function y_(t,e){return g_(t,e)!=null}function ui(t){return nl(t)!=null}function nl(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ua;function Z0(t){q(!Ua,"__referenceConstructor has already been defined"),Ua=t}function eS(){return q(Ua,"Reference.ts has not been loaded"),Ua}let tS=1;class sf{constructor(e){this.listenProvider_=e,this.syncPointTree_=new tt(null),this.pendingWriteTree_=x0(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function w_(t,e,n,s,i){return g0(t.pendingWriteTree_,e,n,s,i),i?br(t,new Di(Cu(),e,n)):[]}function nS(t,e,n,s){y0(t.pendingWriteTree_,e,n,s);const i=tt.fromObject(n);return br(t,new ur(Cu(),e,i))}function Ys(t,e,n=!1){const s=w0(t.pendingWriteTree_,e);if(b0(t.pendingWriteTree_,e)){let r=new tt(null);return s.snap!=null?r=r.set($e(),!0):Kt(s.children,o=>{r=r.set(new Ke(o),!0)}),br(t,new Pa(s.path,r,n))}else return[]}function Ro(t,e,n){return br(t,new Di(Tu(),e,n))}function sS(t,e,n){const s=tt.fromObject(n);return br(t,new ur(Tu(),e,s))}function iS(t,e){return br(t,new fo(Tu(),e))}function rS(t,e,n){const s=Du(t,n);if(s){const i=Ou(s),r=i.path,o=i.queryId,a=on(r,e),c=new fo(Au(o),a);return Lu(t,r,c)}else return[]}function Ba(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||y_(o,e))){const c=X0(o,e,n,s);Q0(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const u=c.removed;if(a=c.events,!i){const d=u.findIndex(v=>v._queryParams.loadsAllData())!==-1,f=t.syncPointTree_.findOnPath(r,(v,g)=>ui(g));if(d&&!f){const v=t.syncPointTree_.subtree(r);if(!v.isEmpty()){const g=lS(v);for(let b=0;b<g.length;++b){const A=g[b],E=A.query,x=S_(t,A);t.listenProvider_.startListening(qr(E),po(t,E),x.hashFn,x.onComplete)}}}!f&&u.length>0&&!s&&(d?t.listenProvider_.stopListening(qr(e),null):u.forEach(v=>{const g=t.queryToTagMap.get(sl(v));t.listenProvider_.stopListening(qr(v),g)}))}cS(t,u)}return a}function b_(t,e,n,s){const i=Du(t,s);if(i!=null){const r=Ou(i),o=r.path,a=r.queryId,c=on(o,e),u=new Di(Au(a),c,n);return Lu(t,o,u)}else return[]}function oS(t,e,n,s){const i=Du(t,s);if(i){const r=Ou(i),o=r.path,a=r.queryId,c=on(o,e),u=tt.fromObject(n),d=new ur(Au(a),c,u);return Lu(t,o,d)}else return[]}function Tc(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(v,g)=>{const b=on(v,i);r=r||ni(g,b),o=o||ui(g)});let a=t.syncPointTree_.get(i);a?(o=o||ui(a),r=r||ni(a,$e())):(a=new v_,t.syncPointTree_=t.syncPointTree_.set(i,a));let c;r!=null?c=!0:(c=!1,r=me.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((g,b)=>{const A=ni(b,$e());A&&(r=r.updateImmediateChild(g,A))}));const u=y_(a,e);if(!u&&!e._queryParams.loadsAllData()){const v=sl(e);q(!t.queryToTagMap.has(v),"View does not exist, but we have a tag");const g=uS();t.queryToTagMap.set(v,g),t.tagToQueryMap.set(g,v)}const d=tl(t.pendingWriteTree_,i);let f=J0(a,e,n,d,r,c);if(!u&&!o&&!s){const v=g_(a,e);f=f.concat(dS(t,e,v))}return f}function Mu(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,a)=>{const c=on(o,e),u=ni(a,c);if(u)return u});return c_(i,e,r,n,!0)}function aS(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(u,d)=>{const f=on(u,n);s=s||ni(d,f)});let i=t.syncPointTree_.get(n);i?s=s||ni(i,$e()):(i=new v_,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new ci(s,!0,!1):null,a=tl(t.pendingWriteTree_,e._path),c=__(i,e,a,r?o.getNode():me.EMPTY_NODE,r);return j0(c)}function br(t,e){return E_(e,t.syncPointTree_,null,tl(t.pendingWriteTree_,$e()))}function E_(t,e,n,s){if(Ne(t.path))return I_(t,e,n,s);{const i=e.get($e());n==null&&i!=null&&(n=ni(i,$e()));let r=[];const o=Ae(t.path),a=t.operationForChild(o),c=e.children.get(o);if(c&&a){const u=n?n.getImmediateChild(o):null,d=u_(s,o);r=r.concat(E_(a,c,u,d))}return i&&(r=r.concat(Pu(i,t,s,n))),r}}function I_(t,e,n,s){const i=e.get($e());n==null&&i!=null&&(n=ni(i,$e()));let r=[];return e.children.inorderTraversal((o,a)=>{const c=n?n.getImmediateChild(o):null,u=u_(s,o),d=t.operationForChild(o);d&&(r=r.concat(I_(d,a,c,u)))}),i&&(r=r.concat(Pu(i,t,s,n))),r}function S_(t,e){const n=e.query,s=po(t,n);return{hashFn:()=>(V0(e)||me.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?rS(t,n._path,s):iS(t,n._path);{const r=i1(i,n);return Ba(t,n,null,r)}}}}function po(t,e){const n=sl(e);return t.queryToTagMap.get(n)}function sl(t){return t._path.toString()+"$"+t._queryIdentifier}function Du(t,e){return t.tagToQueryMap.get(e)}function Ou(t){const e=t.indexOf("$");return q(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new Ke(t.substr(0,e))}}function Lu(t,e,n){const s=t.syncPointTree_.get(e);q(s,"Missing sync point for query tag that we're tracking");const i=tl(t.pendingWriteTree_,e);return Pu(s,n,i,null)}function lS(t){return t.fold((e,n,s)=>{if(n&&ui(n))return[nl(n)];{let i=[];return n&&(i=m_(n)),Kt(s,(r,o)=>{i=i.concat(o)}),i}})}function qr(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(eS())(t._repo,t._path):t}function cS(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=sl(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function uS(){return tS++}function dS(t,e,n){const s=e._path,i=po(t,e),r=S_(t,n),o=t.listenProvider_.startListening(qr(e),i,r.hashFn,r.onComplete),a=t.syncPointTree_.subtree(s);if(i)q(!ui(a.value),"If we're adding a query, it shouldn't be shadowed");else{const c=a.fold((u,d,f)=>{if(!Ne(u)&&d&&ui(d))return[nl(d).query];{let v=[];return d&&(v=v.concat(m_(d).map(g=>g.query))),Kt(f,(g,b)=>{v=v.concat(b)}),v}});for(let u=0;u<c.length;++u){const d=c[u];t.listenProvider_.stopListening(qr(d),po(t,d))}}return o}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fu{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Fu(n)}node(){return this.node_}}class Uu{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=vt(this.path_,e);return new Uu(this.syncTree_,n)}node(){return Mu(this.syncTree_,this.path_)}}const hS=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},rf=function(t,e,n){if(!t||typeof t!="object")return t;if(q(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return fS(t[".sv"],e,n);if(typeof t[".sv"]=="object")return pS(t[".sv"],e);q(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},fS=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:q(!1,"Unexpected server value: "+t)}},pS=function(t,e,n){t.hasOwnProperty("increment")||q(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&q(!1,"Unexpected increment value: "+s);const i=e.node();if(q(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},k_=function(t,e,n,s){return Bu(e,new Uu(n,t),s)},C_=function(t,e,n){return Bu(t,new Fu(e),n)};function Bu(t,e,n){const s=t.getPriority().val(),i=rf(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,a=rf(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new Ft(a,At(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new Ft(i))),o.forEachChild(ct,(a,c)=>{const u=Bu(c,e.getImmediateChild(a),n);u!==c&&(r=r.updateImmediateChild(a,u))}),r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wu{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function $u(t,e){let n=e instanceof Ke?e:new Ke(e),s=t,i=Ae(n);for(;i!==null;){const r=ar(s.node.children,i)||{children:{},childCount:0};s=new Wu(i,s,r),n=nt(n),i=Ae(n)}return s}function Er(t){return t.node.value}function T_(t,e){t.node.value=e,Ac(t)}function A_(t){return t.node.childCount>0}function vS(t){return Er(t)===void 0&&!A_(t)}function il(t,e){Kt(t.node.children,(n,s)=>{e(new Wu(n,t,s))})}function N_(t,e,n,s){n&&e(t),il(t,i=>{N_(i,e,!0)})}function _S(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function Po(t){return new Ke(t.parent===null?t.name:Po(t.parent)+"/"+t.name)}function Ac(t){t.parent!==null&&mS(t.parent,t.name,t)}function mS(t,e,n){const s=vS(n),i=cs(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,Ac(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,Ac(t))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gS=/[\[\].#$\/\u0000-\u001F\u007F]/,yS=/[\[\].#$\u0000-\u001F\u007F]/,Wl=10*1024*1024,Hu=function(t){return typeof t=="string"&&t.length!==0&&!gS.test(t)},x_=function(t){return typeof t=="string"&&t.length!==0&&!yS.test(t)},wS=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),x_(t)},Nc=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!pu(t)||t&&typeof t=="object"&&cs(t,".sv")},bS=function(t,e,n,s){rl(Ga(t,"value"),e,n)},rl=function(t,e,n){const s=n instanceof Ke?new U1(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+gi(s));if(typeof e=="function")throw new Error(t+"contains a function "+gi(s)+" with contents = "+e.toString());if(pu(e))throw new Error(t+"contains "+e.toString()+" "+gi(s));if(typeof e=="string"&&e.length>Wl/3&&Ya(e)>Wl)throw new Error(t+"contains a string greater than "+Wl+" utf8 bytes "+gi(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(Kt(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Hu(o)))throw new Error(t+" contains an invalid key ("+o+") "+gi(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);B1(s,o),rl(t,a,s),W1(s)}),i&&r)throw new Error(t+' contains ".value" child '+gi(s)+" in addition to actual children.")}},ES=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=lo(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Hu(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(F1);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&Nn(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},IS=function(t,e,n,s){const i=Ga(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];Kt(e,(o,a)=>{const c=new Ke(o);if(rl(i,a,vt(n,c)),yu(c)===".priority"&&!Nc(a))throw new Error(i+"contains an invalid value for '"+c.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(c)}),ES(i,r)},Vu=function(t,e,n,s){if(!x_(n))throw new Error(Ga(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},SS=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Vu(t,e,n)},R_=function(t,e){if(Ae(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},kS=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Hu(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!wS(n))throw new Error(Ga(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CS{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function ol(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!wu(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function P_(t,e,n){ol(t,n),M_(t,s=>wu(s,e))}function Pn(t,e,n){ol(t,n),M_(t,s=>Nn(s,e)||Nn(e,s))}function M_(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(TS(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function TS(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();Vr&&zt("event: "+n.toString()),wr(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const AS="repo_interrupt",NS=25;class xS{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new CS,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Ra(),this.transactionQueueTree_=new Wu,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function RS(t,e,n){if(t.stats_=mu(t.repoInfo_),t.forceRestClient_||l1())t.server_=new xa(t.repoInfo_,(s,i,r,o)=>{of(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>af(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{xt(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new Ss(t.repoInfo_,e,(s,i,r,o)=>{of(t,s,i,r,o)},s=>{af(t,s)},s=>{MS(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=f1(t.repoInfo_,()=>new h0(t.stats_,t.server_)),t.infoData_=new a0,t.infoSyncTree_=new sf({startListening:(s,i,r,o)=>{let a=[];const c=t.infoData_.getNode(s._path);return c.isEmpty()||(a=Ro(t.infoSyncTree_,s._path,c),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),ju(t,"connected",!1),t.serverSyncTree_=new sf({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(a,c)=>{const u=o(a,c);Pn(t.eventQueue_,s._path,u)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function PS(t){const n=t.infoData_.getNode(new Ke(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function al(t){return hS({timestamp:PS(t)})}function of(t,e,n,s,i){t.dataUpdateCount++;const r=new Ke(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const c=ya(n,u=>At(u));o=oS(t.serverSyncTree_,r,c,i)}else{const c=At(n);o=b_(t.serverSyncTree_,r,c,i)}else if(s){const c=ya(n,u=>At(u));o=sS(t.serverSyncTree_,r,c)}else{const c=At(n);o=Ro(t.serverSyncTree_,r,c)}let a=r;o.length>0&&(a=hr(t,r)),Pn(t.eventQueue_,a,o)}function af(t,e){ju(t,"connected",e),e===!1&&FS(t)}function MS(t,e){Kt(e,(n,s)=>{ju(t,n,s)})}function ju(t,e,n){const s=new Ke("/.info/"+e),i=At(n);t.infoData_.updateSnapshot(s,i);const r=Ro(t.infoSyncTree_,s,i);Pn(t.eventQueue_,s,r)}function zu(t){return t.nextWriteId_++}function DS(t,e,n){const s=aS(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=At(i).withIndex(e._queryParams.getIndex());Tc(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=Ro(t.serverSyncTree_,e._path,r);else{const a=po(t.serverSyncTree_,e);o=b_(t.serverSyncTree_,e._path,r,a)}return Pn(t.eventQueue_,e._path,o),Ba(t.serverSyncTree_,e,n,null,!0),r},i=>(Mo(t,"get for query "+xt(e)+" failed: "+i),Promise.reject(new Error(i))))}function OS(t,e,n,s,i){Mo(t,"set",{path:e.toString(),value:n,priority:s});const r=al(t),o=At(n,s),a=Mu(t.serverSyncTree_,e),c=C_(o,a,r),u=zu(t),d=w_(t.serverSyncTree_,e,c,u,!0);ol(t.eventQueue_,d),t.server_.put(e.toString(),o.val(!0),(v,g)=>{const b=v==="ok";b||an("set at "+e+" failed: "+v);const A=Ys(t.serverSyncTree_,u,!b);Pn(t.eventQueue_,e,A),xc(t,i,v,g)});const f=qu(t,e);hr(t,f),Pn(t.eventQueue_,f,[])}function LS(t,e,n,s){Mo(t,"update",{path:e.toString(),value:n});let i=!0;const r=al(t),o={};if(Kt(n,(a,c)=>{i=!1,o[a]=k_(vt(e,a),At(c),t.serverSyncTree_,r)}),i)zt("update() called with empty data.  Don't do anything."),xc(t,s,"ok",void 0);else{const a=zu(t),c=nS(t.serverSyncTree_,e,o,a);ol(t.eventQueue_,c),t.server_.merge(e.toString(),n,(u,d)=>{const f=u==="ok";f||an("update at "+e+" failed: "+u);const v=Ys(t.serverSyncTree_,a,!f),g=v.length>0?hr(t,e):e;Pn(t.eventQueue_,g,v),xc(t,s,u,d)}),Kt(n,u=>{const d=qu(t,vt(e,u));hr(t,d)}),Pn(t.eventQueue_,e,[])}}function FS(t){Mo(t,"onDisconnectEvents");const e=al(t),n=Ra();bc(t.onDisconnect_,$e(),(i,r)=>{const o=k_(i,r,t.serverSyncTree_,e);r_(n,i,o)});let s=[];bc(n,$e(),(i,r)=>{s=s.concat(Ro(t.serverSyncTree_,i,r));const o=qu(t,i);hr(t,o)}),t.onDisconnect_=Ra(),Pn(t.eventQueue_,$e(),s)}function US(t,e,n){let s;Ae(e._path)===".info"?s=Tc(t.infoSyncTree_,e,n):s=Tc(t.serverSyncTree_,e,n),P_(t.eventQueue_,e._path,s)}function lf(t,e,n){let s;Ae(e._path)===".info"?s=Ba(t.infoSyncTree_,e,n):s=Ba(t.serverSyncTree_,e,n),P_(t.eventQueue_,e._path,s)}function BS(t){t.persistentConnection_&&t.persistentConnection_.interrupt(AS)}function Mo(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),zt(n,...e)}function xc(t,e,n,s){e&&wr(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function D_(t,e,n){return Mu(t.serverSyncTree_,e,n)||me.EMPTY_NODE}function Ku(t,e=t.transactionQueueTree_){if(e||ll(t,e),Er(e)){const n=L_(t,e);q(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&WS(t,Po(e),n)}else A_(e)&&il(e,n=>{Ku(t,n)})}function WS(t,e,n){const s=n.map(u=>u.currentWriteId),i=D_(t,e,s);let r=i;const o=i.hash();for(let u=0;u<n.length;u++){const d=n[u];q(d.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),d.status=1,d.retryCount++;const f=on(e,d.path);r=r.updateChild(f,d.currentOutputSnapshotRaw)}const a=r.val(!0),c=e;t.server_.put(c.toString(),a,u=>{Mo(t,"transaction put response",{path:c.toString(),status:u});let d=[];if(u==="ok"){const f=[];for(let v=0;v<n.length;v++)n[v].status=2,d=d.concat(Ys(t.serverSyncTree_,n[v].currentWriteId)),n[v].onComplete&&f.push(()=>n[v].onComplete(null,!0,n[v].currentOutputSnapshotResolved)),n[v].unwatcher();ll(t,$u(t.transactionQueueTree_,e)),Ku(t,t.transactionQueueTree_),Pn(t.eventQueue_,e,d);for(let v=0;v<f.length;v++)wr(f[v])}else{if(u==="datastale")for(let f=0;f<n.length;f++)n[f].status===3?n[f].status=4:n[f].status=0;else{an("transaction at "+c.toString()+" failed: "+u);for(let f=0;f<n.length;f++)n[f].status=4,n[f].abortReason=u}hr(t,e)}},o)}function hr(t,e){const n=O_(t,e),s=Po(n),i=L_(t,n);return $S(t,i,s),s}function $S(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const c=e[a],u=on(n,c.path);let d=!1,f;if(q(u!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),c.status===4)d=!0,f=c.abortReason,i=i.concat(Ys(t.serverSyncTree_,c.currentWriteId,!0));else if(c.status===0)if(c.retryCount>=NS)d=!0,f="maxretry",i=i.concat(Ys(t.serverSyncTree_,c.currentWriteId,!0));else{const v=D_(t,c.path,o);c.currentInputSnapshot=v;const g=e[a].update(v.val());if(g!==void 0){rl("transaction failed: Data returned ",g,c.path);let b=At(g);typeof g=="object"&&g!=null&&cs(g,".priority")||(b=b.updatePriority(v.getPriority()));const E=c.currentWriteId,x=al(t),R=C_(b,v,x);c.currentOutputSnapshotRaw=b,c.currentOutputSnapshotResolved=R,c.currentWriteId=zu(t),o.splice(o.indexOf(E),1),i=i.concat(w_(t.serverSyncTree_,c.path,R,c.currentWriteId,c.applyLocally)),i=i.concat(Ys(t.serverSyncTree_,E,!0))}else d=!0,f="nodata",i=i.concat(Ys(t.serverSyncTree_,c.currentWriteId,!0))}Pn(t.eventQueue_,n,i),i=[],d&&(e[a].status=2,(function(v){setTimeout(v,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(f==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(f),!1,null))))}ll(t,t.transactionQueueTree_);for(let a=0;a<s.length;a++)wr(s[a]);Ku(t,t.transactionQueueTree_)}function O_(t,e){let n,s=t.transactionQueueTree_;for(n=Ae(e);n!==null&&Er(s)===void 0;)s=$u(s,n),e=nt(e),n=Ae(e);return s}function L_(t,e){const n=[];return F_(t,e,n),n.sort((s,i)=>s.order-i.order),n}function F_(t,e,n){const s=Er(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);il(e,i=>{F_(t,i,n)})}function ll(t,e){const n=Er(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,T_(e,n.length>0?n:void 0)}il(e,s=>{ll(t,s)})}function qu(t,e){const n=Po(O_(t,e)),s=$u(t.transactionQueueTree_,e);return _S(s,i=>{$l(t,i)}),$l(t,s),N_(s,i=>{$l(t,i)}),n}function $l(t,e){const n=Er(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3||(n[o].status===1?(q(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):(q(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(Ys(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null))));r===-1?T_(e,void 0):n.length=r+1,Pn(t.eventQueue_,Po(e),i);for(let o=0;o<s.length;o++)wr(s[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HS(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function VS(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):an(`Invalid query segment '${n}' in query '${t}'`)}return e}const cf=function(t,e){const n=jS(t),s=n.namespace;n.domain==="firebase.com"&&As(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&As("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||ZI();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new $v(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new Ke(n.pathString)}},jS=function(t){let e="",n="",s="",i="",r="",o=!0,a="https",c=443;if(typeof t=="string"){let u=t.indexOf("//");u>=0&&(a=t.substring(0,u-1),t=t.substring(u+2));let d=t.indexOf("/");d===-1&&(d=t.length);let f=t.indexOf("?");f===-1&&(f=t.length),e=t.substring(0,Math.min(d,f)),d<f&&(i=HS(t.substring(d,f)));const v=VS(t.substring(Math.min(t.length,f)));u=e.indexOf(":"),u>=0?(o=a==="https"||a==="wss",c=parseInt(e.substring(u+1),10)):u=e.length;const g=e.slice(0,u);if(g.toLowerCase()==="localhost")n="localhost";else if(g.split(".").length<=2)n=g;else{const b=e.indexOf(".");s=e.substring(0,b).toLowerCase(),n=e.substring(b+1),r=s}"ns"in v&&(r=v.ns)}return{host:e,port:c,domain:n,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zS{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+xt(this.snapshot.exportVal())}}class KS{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U_{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return q(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Do{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return Ne(this._path)?null:yu(this._path)}get ref(){return new xs(this._repo,this._path)}get _queryIdentifier(){const e=qh(this._queryParams),n=vu(e);return n==="{}"?"default":n}get _queryObject(){return qh(this._queryParams)}isEqual(e){if(e=Xt(e),!(e instanceof Do))return!1;const n=this._repo===e._repo,s=wu(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+L1(this._path)}}function qS(t,e){if(t._orderByCalled===!0)throw new Error(e+": You can't combine multiple orderBy calls.")}function GS(t){let e=null,n=null;if(t.hasStart()&&(e=t.getIndexStartValue()),t.hasEnd()&&(n=t.getIndexEndValue()),t.getIndex()===Ii){const s="Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().",i="Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";if(t.hasStart()){if(t.getIndexStartName()!==Mi)throw new Error(s);if(typeof e!="string")throw new Error(i)}if(t.hasEnd()){if(t.getIndexEndName()!==ai)throw new Error(s);if(typeof n!="string")throw new Error(i)}}else if(t.getIndex()===ct){if(e!=null&&!Nc(e)||n!=null&&!Nc(n))throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).")}else if(q(t.getIndex()instanceof Iu||t.getIndex()===s_,"unknown index type."),e!=null&&typeof e=="object"||n!=null&&typeof n=="object")throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.")}class xs extends Do{constructor(e,n){super(e,n,new ku,!1)}get parent(){const e=Qv(this._path);return e===null?null:new xs(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class vo{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new Ke(e),s=Rc(this.ref,e);return new vo(this._node.getChild(n),s,ct)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new vo(i,Rc(this.ref,s),ct)))}hasChild(e){const n=new Ke(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function ft(t,e){return t=Xt(t),t._checkNotDeleted("ref"),e!==void 0?Rc(t._root,e):t._root}function Rc(t,e){return t=Xt(t),Ae(t._path)===null?SS("child","path",e):Vu("child","path",e),new xs(t._repo,vt(t._path,e))}function Gu(t){return R_("remove",t._path),Ir(t,null)}function Ir(t,e){t=Xt(t),R_("set",t._path),bS("set",e,t._path);const n=new Eo;return OS(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function Yu(t,e){IS("update",e,t._path);const n=new Eo;return LS(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function Wa(t){t=Xt(t);const e=new U_(()=>{}),n=new cl(e);return DS(t._repo,t,n).then(s=>new vo(s,new xs(t._repo,t._path),t._queryParams.getIndex()))}class cl{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new zS("value",this,new vo(e.snapshotNode,new xs(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new KS(this,e,n):null}matches(e){return e instanceof cl?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function YS(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const c=n,u=(d,f)=>{lf(t._repo,t,a),c(d,f)};u.userCallback=n.userCallback,u.context=n.context,n=u}const o=new U_(n,r||void 0),a=new cl(o);return US(t._repo,t,a),()=>lf(t._repo,t,a)}function $s(t,e,n,s){return YS(t,"value",e,n,s)}class B_{}class QS extends B_{constructor(e){super(),this._limit=e,this.type="limitToLast"}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToLast: Limit was already set (by another call to limitToFirst or limitToLast).");return new Do(e._repo,e._path,r0(e._queryParams,this._limit),e._orderByCalled)}}function Hl(t){if(typeof t!="number"||Math.floor(t)!==t||t<=0)throw new Error("limitToLast: First argument must be a positive integer.");return new QS(t)}class JS extends B_{constructor(e){super(),this._path=e,this.type="orderByChild"}_apply(e){qS(e,"orderByChild");const n=new Ke(this._path);if(Ne(n))throw new Error("orderByChild: cannot pass in empty path. Use orderByValue() instead.");const s=new Iu(n),i=o0(e._queryParams,s);return GS(i),new Do(e._repo,e._path,i,!0)}}function Vl(t){if(t==="$key")throw new Error('orderByChild: "$key" is invalid.  Use orderByKey() instead.');if(t==="$priority")throw new Error('orderByChild: "$priority" is invalid.  Use orderByPriority() instead.');if(t==="$value")throw new Error('orderByChild: "$value" is invalid.  Use orderByValue() instead.');return Vu("orderByChild","path",t),new JS(t)}function jl(t,...e){let n=Xt(t);for(const s of e)n=s._apply(n);return n}G0(xs);Z0(xs);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XS="FIREBASE_DATABASE_EMULATOR_HOST",Pc={};let ZS=!1;function ek(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=_r(r);t.repoInfo_=new $v(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function tk(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||As("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),zt("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=cf(r,i),a=o.repoInfo,c;typeof process<"u"&&Nh&&(c=Nh[XS]),c?(r=`http://${c}?ns=${a.namespace}`,o=cf(r,i),a=o.repoInfo):o.repoInfo.secure;const u=new u1(t.name,t.options,e);kS("Invalid Firebase Database URL",o),Ne(o.path)||As("Database URL must point to the root of a Firebase Database (not including a child path).");const d=sk(a,t,u,new c1(t,n));return new ik(d,t)}function nk(t,e){const n=Pc[e];(!n||n[t.key]!==t)&&As(`Database ${e}(${t.repoInfo_}) has already been deleted.`),BS(t),delete n[t.key]}function sk(t,e,n,s){let i=Pc[e.name];i||(i={},Pc[e.name]=i);let r=i[t.toURLString()];return r&&As("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new xS(t,ZS,n,s),i[t.toURLString()]=r,r}class ik{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(RS(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new xs(this._repo,$e())),this._rootInternal}_delete(){return this._rootInternal!==null&&(nk(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&As("Cannot call "+e+" on a deleted database.")}}function rk(t=jp(),e){const n=iu(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=iw("database");s&&ok(n,...s)}return n}function ok(t,e,n,s={}){t=Xt(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&Ni(s,r.repoInfo_.emulatorOptions))return;As("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&As('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new ra(ra.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:rw(s.mockUserToken,t.app.options.projectId);o=new ra(a)}_r(e)&&(Fp(e),Up("Database",!0)),ek(r,i,s,o)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ak(t){qI(gr),lr(new xi("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return tk(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),ei(xh,Rh,t),ei(xh,Rh,"esm2017")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lk={".sv":"timestamp"};function as(){return lk}Ss.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};Ss.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};ak();var ck="firebase",uk="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ei(ck,uk,"app");const dk={},ji=dk??{},hk={apiKey:ji.VITE_FIREBASE_API_KEY||"AIzaSyApiJhMKgnDLgJ3SP8GFIgoaq4AyG1SIk0",authDomain:ji.VITE_FIREBASE_AUTH_DOMAIN||"guardpulse-laptop-sg.firebaseapp.com",databaseURL:ji.VITE_FIREBASE_DATABASE_URL||"https://guardpulse-laptop-sg-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:ji.VITE_FIREBASE_PROJECT_ID||"guardpulse-laptop-sg",appId:ji.VITE_FIREBASE_APP_ID||void 0},fk=ji.VITE_UPDATE_MANIFEST_URL||"https://github.com/rohan-js/guardpulse-laptop/releases/latest/download/manifest.json",W_=Vp(hk),zo=zI(W_),pt=rk(W_),Be={SYNC_PROTOCOL_VERSION:2,MAX_DAILY_LIMIT_MINUTES:1440,MAX_CUSTOM_DOMAINS:100,WINDOWS_TASK_MANAGER:"guardpulse.windows.taskmgr",WINDOWS_COMMAND_LINE:"guardpulse.windows.commandline",WINDOWS_REGISTRY_EDITOR:"guardpulse.windows.registry",WINDOWS_SETTINGS:"guardpulse.windows.settings",WINDOWS_INSTALLERS:"guardpulse.windows.installers",COMMAND_RESCAN_APPS:"rescanApps",COMMAND_RESET_TODAY:"resetToday",COMMAND_UNPAIR:"unpair",COMMAND_OPEN_SETUP:"openSetup",COMMAND_FETCH_LOGS:"fetchLogs",COMMAND_CAPTURE_SNAPSHOT:"captureSnapshot",COMMAND_GRANT_BONUS:"grantBonus",COMMAND_CHECK_UPDATE:"checkUpdate",UNLOCK_PENDING:"pending",UNLOCK_APPROVED:"approved",UNLOCK_DENIED:"denied",UNLOCK_EXPIRED:"expired",UNLOCK_APPROVAL_ONE_VISIT:"oneVisit",UNLOCK_APPROVAL_TIMED:"timed",SYNC_STATUS_APPLIED:"applied",SYNC_STATUS_FAILED:"failed",UNLOCK_15:9e5,UNLOCK_30:18e5},Fr=["mon","tue","wed","thu","fri","sat","sun"],$_=[{pkg:"com.guardpulse.policy.settings_apps",label:"Settings: Apps"},{pkg:"com.guardpulse.policy.settings_developer_options",label:"Settings: Developer options"},{pkg:"com.guardpulse.policy.settings_security_restrictions",label:"Settings: Security & restrictions"},{pkg:"com.guardpulse.policy.settings_accessibility",label:"Settings: Accessibility"},{pkg:"com.guardpulse.policy.settings_reset",label:"Settings: Reset"}],pk=[Be.WINDOWS_TASK_MANAGER,Be.WINDOWS_COMMAND_LINE,Be.WINDOWS_REGISTRY_EDITOR,Be.WINDOWS_SETTINGS,Be.WINDOWS_INSTALLERS],vk=[...$_.map(t=>t.pkg),...pk],uf={[Be.WINDOWS_TASK_MANAGER]:"Task Manager",[Be.WINDOWS_COMMAND_LINE]:"Command Prompt & PowerShell",[Be.WINDOWS_REGISTRY_EDITOR]:"Registry Editor",[Be.WINDOWS_SETTINGS]:"Windows Settings",[Be.WINDOWS_INSTALLERS]:"Installers"};function Oo(t){if(uf[t])return uf[t];const e=$_.find(s=>s.pkg===t);if(e)return e.label;const n=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return n>=0?t.slice(n+1):t}function _k(t){return t===Be.COMMAND_OPEN_SETUP?6e4:t===Be.COMMAND_UNPAIR?6e5:3e5}function _o(t){let e="";for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Gr(t){let e=t.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";const n=atob(e),s=new Uint8Array(n.length);for(let i=0;i<n.length;i++)s[i]=n.charCodeAt(i);return s}function si(t){return _o(new TextEncoder().encode(t))}function ul(t){try{const e=Gr(t),n=new TextDecoder("utf-8",{fatal:!0}).decode(e);return/[\u0000-\u001f]/.test(n)?t:n}catch{return t}}function Lo(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,t=>{const e=Math.random()*16|0;return(t==="x"?e:e&3|8).toString(16)})}function ge(t){return typeof t=="string"?t.length?t:null:t!=null?String(t):null}function ve(t){if(t==null)return null;if(typeof t=="number")return Number.isFinite(t)?t:null;if(typeof t=="string"&&t.trim()!==""){const e=Number(t);return Number.isFinite(e)?e:null}return null}function je(t){if(t===!0||t===1)return!0;if(t===!1||t===0)return!1;if(typeof t=="string"){if(t==="true"||t==="1")return!0;if(t==="false"||t==="0")return!1}return null}const mk=["chrome","edge","brave","vivaldi","firefox"],gk={chrome:"Chrome",edge:"Edge",brave:"Brave",vivaldi:"Vivaldi",firefox:"Firefox"};function yk(t){return t==="protected"?"Protected":t==="basic"?"Basic Only":"Not Protected"}function H_(t){if(t===!0)return{level:"protected",rawStatus:"protected"};if(t===!1||t==null)return{level:"unprotected",rawStatus:"unprotected"};if(typeof t=="string"){const e=t.trim().toLowerCase().replace(/[\s-]+/g,"_");return e==="protected"||e==="full"||e==="extension"||e==="active"||e==="ok"?{level:"protected",rawStatus:t.trim()}:e==="basic"||e==="basic_only"||e==="basiconly"||e==="hosts"||e==="policy"||e==="partial"||e==="degraded"?{level:"basic",rawStatus:t.trim()}:{level:"unprotected",rawStatus:t.trim()||"unprotected"}}if(typeof t=="object"&&!Array.isArray(t)){const e=t,n=ge(e.status)??ge(e.level)??ge(e.state)??ge(e.mode);if(n)return H_(n);const s=je(e.extensionConnected),i=je(e.protected),r=je(e.basicOnly),o=je(e.policyApplied);return i===!0||s===!0?{level:"protected",rawStatus:"protected"}:r===!0||o===!0?{level:"basic",rawStatus:"basic"}:{level:"unprotected",rawStatus:"unprotected"}}return{level:"unprotected",rawStatus:"unprotected"}}function wk(t){if(!t||typeof t!="object"||Array.isArray(t))return[];const e=t,n=new Map;for(const[s,i]of Object.entries(e))n.set(s.trim().toLowerCase(),i);return mk.map(s=>{const{level:i,rawStatus:r}=H_(n.get(s));return{id:s,label:gk[s],level:i,badge:yk(i),rawStatus:r}})}function _s(t){const e=t.trim().replace(/^https?:\/\//i,""),n=e.indexOf("/"),s=e.indexOf("?");let i=-1;if(n>=0&&s>=0?i=Math.min(n,s):n>=0?i=n:s>=0&&(i=s),i<0)return e.toLowerCase();const r=e.slice(0,i).toLowerCase(),o=e.slice(i);return o.startsWith("?")?`${r}/${o}`:`${r}${o}`}function Yr(t){let e=String(t??"").trim();if(/^https?:\/\//i.test(e)&&(e=e.replace(/^https?:\/\//i,"")),e.indexOf("?")<0&&(e=e.replace(/\/+$/,"")),!e||e.length>253||e.includes("..")||e.startsWith("-")||e.startsWith("."))return null;const n=e.indexOf("/"),s=e.indexOf("?");let i=-1;n>=0&&s>=0?i=Math.min(n,s):n>=0?i=n:s>=0&&(i=s);const r=(i>=0?e.slice(0,i):e).toLowerCase();let o="";i>=0&&(o=e.charAt(i)==="/"?e.slice(i+1):e.slice(i));const a=r.split(".");if(a.length<2)return null;for(const u of a)if(!u||u.length>63||u.startsWith("-")||u.endsWith("-")||!/^[a-z0-9-]+$/.test(u))return null;const c=a[a.length-1];return!/^(?:xn--[a-z0-9-]{2,59}|[a-z]{2,})$/.test(c)||o&&!/^[A-Za-z0-9/\-_.?=&%]+$/.test(o)?null:o?`${r}/${o}`:r}function V_(t){if(!t)return[];let e;if(Array.isArray(t))e=t;else if(typeof t=="object"){const i=Object.entries(t);i.sort(([r],[o])=>(parseInt(r,10)||0)-(parseInt(o,10)||0)),e=i.map(([,r])=>r)}else return[];const n=new Set,s=[];for(const i of e){if(typeof i!="string")continue;const r=i.trim();if(!r)continue;const o=Yr(r)??r,a=_s(o);if(!n.has(a)&&(n.add(a),s.push(o),s.length>=Be.MAX_CUSTOM_DOMAINS))break}return s}function bk(t,e){if(!t||!e)return!1;const n=o=>o.trim().replace(/^v/i,"").split("-")[0].split(".").map(a=>parseInt(a,10)||0),s=n(t),i=n(e),r=Math.max(s.length,i.length);for(let o=0;o<r;o++){const a=s[o]??0,c=i[o]??0;if(a!==c)return a>c}return!1}function df(t){const e={};if(!t||typeof t!="object"||Array.isArray(t))return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s,r=ge(i.packageName);if(!r)throw new Error("App package is missing");if(si(r)!==n)throw new Error("App policy key does not match package");const o=ge(i.packageKey);if(o&&o!==n)throw new Error("App package key does not match policy key");const a=je(i.manualBlocked);if(a==null)throw new Error("App manualBlocked flag is missing");let c=null;if(i.dailyLimitMinutes!=null){const d=ve(i.dailyLimitMinutes);if(d==null)throw new Error("App daily limit is invalid");if(d<1||d>Be.MAX_DAILY_LIMIT_MINUTES)throw new Error("App daily limit is out of range");c=d}let u=null;if(i.sessionLimitMinutes!=null){const d=ve(i.sessionLimitMinutes);if(d==null)throw new Error("App session limit is invalid");if(d<1||d>Be.MAX_DAILY_LIMIT_MINUTES)throw new Error("App session limit is out of range");u=d}e[r]={packageKey:n,packageName:r,manualBlocked:a,dailyLimitMinutes:c,sessionLimitMinutes:u,updatedAt:ve(i.updatedAt)}}return e}function Qu(t){if(t==null||t===""||t==="null")return{status:"missing",snapshot:null,error:null};let e=t;if(typeof t=="string"){if(t.trim()===""||t.trim()==="null")return{status:"missing",snapshot:null,error:null};try{e=JSON.parse(t)}catch(r){return{status:"invalid",snapshot:null,error:"Control payload is not valid JSON: "+r.message}}}if(!e||typeof e!="object"||Array.isArray(e))return{status:"invalid",snapshot:null,error:"Control snapshot is not an object"};const n=e,s=ve(n.schemaVersion);if(s!==Be.SYNC_PROTOCOL_VERSION)return{status:"invalid",snapshot:null,error:`Unsupported control schema: ${s??"missing"}`};const i=ge(n.revisionId);if(!i)return{status:"invalid",snapshot:null,error:"Control revision is missing"};try{const r=df(n.apps),o={};if(n.modes&&typeof n.modes=="object"&&!Array.isArray(n.modes))for(const[T,Z]of Object.entries(n.modes)){if(!Z||typeof Z!="object")continue;const H=Z,J=ge(H.modeId)??T;if(!J||J!==T)continue;const re=(ge(H.name)||"").trim();re&&(o[J]={modeId:J,name:re,apps:df(H.apps),createdAt:ve(H.createdAt),updatedAt:ve(H.updatedAt)})}let a=null;if(n.activeMode&&typeof n.activeMode=="object"){const T=n.activeMode,Z=ge(T.modeId);Z&&o[Z]&&(a={modeId:Z,modeName:ge(T.modeName),activatedAt:ve(T.activatedAt)})}let c={enabled:!1,until:0,startedAt:null,startedBy:null};if(n.safeMode&&typeof n.safeMode=="object"){const T=n.safeMode,Z=je(T.enabled),H=ve(T.until);Z!=null&&H!=null&&!(Z&&H<=0)&&(c={enabled:Z,until:H,startedAt:ve(T.startedAt),startedBy:ge(T.startedBy)})}let u=null;if(n.pin&&typeof n.pin=="object"){const T=n.pin,Z=ge(T.salt),H=ge(T.hash),J=ve(T.version)??1,re=ge(T.algorithm),ee=ve(T.iterations);Z&&H&&(J===1||J===2)&&(J!==2||re==="PBKDF2WithHmacSHA256"&&ee!=null&&ee>=21e4&&ee<=1e6)&&(u={salt:Z,hash:H,version:J,algorithm:re,iterations:ee,updatedAt:ve(T.updatedAt)})}let d=null;if(n.schedule&&typeof n.schedule=="object"){const T=n.schedule,Z=je(T.enabled),H=ve(T.startMinute),J=ve(T.endMinute);if(Z==null||H==null||J==null)throw new Error("Schedule window is missing");if(H<0||H>1439||J<0||J>1439)throw new Error("Schedule window is out of range");let re=null;if(T.weeklyWindows&&typeof T.weeklyWindows=="object"&&!Array.isArray(T.weeklyWindows)){const ee=new Set(Fr),N={};for(const[F,ce]of Object.entries(T.weeklyWindows)){const X=F.trim().toLowerCase();if(!ee.has(X))continue;const le=Array.isArray(ce)?ce:ce&&typeof ce=="object"?Object.values(ce):null;if(!le)continue;const ye=[];for(const te of le){if(!te||typeof te!="object")continue;const de=te,be=ve(de.startMinute),Re=ve(de.endMinute);if(be==null||Re==null)throw new Error("Schedule window is missing");if(be<0||be>1439||Re<0||Re>1439)throw new Error("Schedule window is out of range");ye.push({startMinute:be,endMinute:Re})}ye.length&&(N[X]=ye)}Object.keys(N).length&&(re=N)}d={enabled:Z,startMinute:H,endMinute:J,weeklyWindows:re}}let f=null;if(n.budget&&typeof n.budget=="object"){const T=ve(n.budget.dailyLimitMinutes);if(T==null)throw new Error("Budget limit is missing");if(T<1||T>1440)throw new Error("Budget limit is out of range");f={dailyLimitMinutes:T}}let v=null;if(n.contentFilter&&typeof n.contentFilter=="object"){const T=n.contentFilter;v={social:je(T.social)===!0,gambling:je(T.gambling)===!0,adult:je(T.adult)===!0,gaming:je(T.gaming)===!0}}let g=null;if(n.allowlist&&typeof n.allowlist=="object"){const T=je(n.allowlist.enabled);if(T==null)throw new Error("Allowlist enabled flag is missing");g={enabled:T}}let b=null;if(n.exemptAdmins&&typeof n.exemptAdmins=="object"){const T=je(n.exemptAdmins.enabled);T!=null&&(b={enabled:T})}let A=null;if(n.disableTaskManager&&typeof n.disableTaskManager=="object"){const T=je(n.disableTaskManager.enabled);T!=null&&(A={enabled:T})}const E=V_(n.customBlockedDomains),x=E.length?E:null;let R=null;const O=Array.isArray(n.autoModes)?n.autoModes:n.autoModes&&typeof n.autoModes=="object"?Object.values(n.autoModes):null;if(O){const T=[];for(const Z of O){if(!Z||typeof Z!="object")continue;const H=Z,J=(ge(H.modeId)||"").trim();if(!J)continue;const re=Array.isArray(H.days)?H.days:H.days&&typeof H.days=="object"?Object.values(H.days):null;if(!re)continue;const ee=re.filter(ce=>typeof ce=="string").map(ce=>ce.trim().toLowerCase()).filter(Boolean);if(!ee.length)continue;const N=ve(H.startMinute),F=ve(H.endMinute);N==null||F==null||N<0||N>1439||F<0||F>1439||T.push({modeId:J,days:ee,startMinute:N,endMinute:F})}T.length&&(R=T)}let K=null;if(n.siteRules&&typeof n.siteRules=="object"&&!Array.isArray(n.siteRules)){const T={};for(const Z of Object.values(n.siteRules)){if(!Z||typeof Z!="object")continue;const H=Z,J=Yr(H.domain);if(!J)continue;const re=je(H.blocked)===!0,ee=je(H.exactHost)!==!1;let N=null;if(H.dailyLimitMinutes!=null){const ye=ve(H.dailyLimitMinutes);ye!=null&&ye>=1&&ye<=Be.MAX_DAILY_LIMIT_MINUTES&&(N=ye)}let F=null,ce=null;const X=ve(H.startMinute),le=ve(H.endMinute);X!=null&&le!=null&&X>=0&&X<=1439&&le>=0&&le<=1439&&(F=X,ce=le),T[J]={domain:J,blocked:re,exactHost:ee,dailyLimitMinutes:N,startMinute:F,endMinute:ce}}Object.keys(T).length&&(K=T)}let k=null;if(n.strictFocus&&typeof n.strictFocus=="object"&&!Array.isArray(n.strictFocus)){const T=n.strictFocus,Z=je(T.challengeRequired);k={enabled:je(T.enabled)===!0,until:ve(T.until)??0,challengeRequired:Z!==null?Z:!0}}let L=null;if(n.guardFlags&&typeof n.guardFlags=="object"&&!Array.isArray(n.guardFlags)){const T=n.guardFlags,Z=ve(T.pomodoroMinutes)??0;L={safeSearch:je(T.safeSearch)===!0,blockPortableApps:je(T.blockPortableApps)===!0,blockUsbExecution:je(T.blockUsbExecution)===!0,strictBrowserGuard:je(T.strictBrowserGuard)===!0,websiteAllowlistOnly:je(T.websiteAllowlistOnly)===!0,blockOtherExtensions:je(T.blockOtherExtensions)===!0,blockUnsupportedBrowsers:je(T.blockUnsupportedBrowsers)===!0,pomodoroMinutes:Z>=0&&Z<=240?Z:0}}let ie=null;if(n.bonus&&typeof n.bonus=="object"&&!Array.isArray(n.bonus)){const T=n.bonus,Z=ve(T.deviceBonusMinutes)??0,H=Z>=0&&Z<=Be.MAX_DAILY_LIMIT_MINUTES?Z:0;let J=null;if(T.appBonusMinutes&&typeof T.appBonusMinutes=="object"&&!Array.isArray(T.appBonusMinutes)){const re={};for(const[ee,N]of Object.entries(T.appBonusMinutes)){const F=ve(N);if(F==null||F<0||F>Be.MAX_DAILY_LIMIT_MINUTES)continue;const ce=ul(ee)||ee;re[ce]=F}Object.keys(re).length&&(J=re)}ie={deviceBonusMinutes:H,appBonusMinutes:J,dayKey:ge(T.dayKey)}}return{status:"valid",snapshot:{revisionId:i,updatedAt:ve(n.updatedAt),updatedBy:ge(n.updatedBy),apps:r,modes:o,activeMode:a,safeMode:c,pin:u,schedule:d,budget:f,contentFilter:v,allowlist:g,exemptAdmins:b,disableTaskManager:A,customDomains:x,autoModes:R,siteRules:K,strictFocus:k,guardFlags:L,bonus:ie},error:null}}catch(r){return{status:"invalid",snapshot:null,error:r.message}}}function Ek(t){let e={};t.activeMode&&t.modes[t.activeMode.modeId]?e={...t.modes[t.activeMode.modeId].apps}:e={...t.apps};for(const n of vk)n in e||(e[n]={packageName:n,manualBlocked:!0,dailyLimitMinutes:null,sessionLimitMinutes:null,updatedAt:null});return e}const Ik={SENDING:"Offline — changes queued",WAITING:"Waiting for laptop",APPLIED:"Applied",DELAYED:"Laptop connection delayed",OFFLINE_PENDING:"Laptop offline — change pending",FAILED:"Laptop rejected latest change",TV_UPDATE_REQUIRED:"Laptop update required",IDLE:"Synchronized"};function j_(t,e){if(!t)return"offline";const n=Math.max(0,e-t);return n>9e4?"offline":n>45e3?"delayed":"live"}function Sk(t,e,n,s,i,r){if(e==="invalid")return"FAILED";if(!t)return"SENDING";if(e==="valid"&&n<Be.SYNC_PROTOCOL_VERSION)return"TV_UPDATE_REQUIRED";const o=s&&ge(s.revisionId),a=i&&ge(i.revisionId);return o&&a===o&&i?.status===Be.SYNC_STATUS_FAILED?"FAILED":o&&a!==o&&r==="offline"?"OFFLINE_PENDING":o&&a!==o&&r==="delayed"?"DELAYED":o&&a!==o?"WAITING":o&&a===o?"APPLIED":r==="delayed"?"DELAYED":"IDLE"}function kk(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s,r=ge(i.packageName)||ul(n)||n;e.push({key:n,packageName:r,label:ge(i.label)||Oo(r),blockable:i.blockable===void 0?null:!!i.blockable,protectedReason:ge(i.protectedReason)})}return e}function Ck(t,e){const n=[];if(!t||typeof t!="object")return n;for(const[s,i]of Object.entries(t)){if(!i||typeof i!="object")continue;const r=i;let o=ve(r.usageMsToday);o==null&&(o=ve(r.usageMs)),o==null&&(o=(ve(r.usageMinutesToday)??ve(r.minutes)??0)*6e4);const a=ge(r.packageName)||ul(s)||s;n.push({key:s,packageName:a,label:e&&e[a]||Oo(a),minutes:Math.floor(o/6e4),ms:o,lockBlocked:r.lockBlocked===!0,lockReason:ge(r.lockReason),controlRevisionId:ge(r.controlRevisionId)})}return n}function Tk(t,e){const n={};for(const s of e)n[s.key]={key:s.key,packageName:s.packageName,label:s.label,blockable:s.blockable,protectedReason:s.protectedReason,blocked:!1,dailyLimitMinutes:null,sessionLimitMinutes:null};if(t)for(const[s,i]of Object.entries(Ek(t))){const r=si(s),o=n[r];n[r]={key:r,packageName:s,label:o?.label||Oo(s),blockable:o?o.blockable:null,protectedReason:o?o.protectedReason:null,blocked:!!i.manualBlocked,dailyLimitMinutes:i.dailyLimitMinutes,sessionLimitMinutes:i.sessionLimitMinutes}}return Object.values(n).sort((s,i)=>s.label.localeCompare(i.label,void 0,{sensitivity:"base"}))}function Ak(t){const e=[],n=t?.activeMode?.modeId??null;for(const[i,r]of Object.entries(t?.modes??{})){const o=Object.entries(r.apps||{}).map(([a,c])=>({key:si(a),packageName:a,label:Oo(a),blocked:!!c.manualBlocked,dailyLimitMinutes:c.dailyLimitMinutes,sessionLimitMinutes:c.sessionLimitMinutes}));e.push({modeId:i,name:r.name,createdAt:r.createdAt,updatedAt:r.updatedAt,appCount:o.length,apps:o})}const s=n&&t?.modes[n]?t.modes[n].name:null;return{modes:e,activeId:n,activeName:s}}function Nk(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,type:ge(i.type)||"app",appKey:ge(i.appKey),appLabel:ge(i.appLabel),title:ge(i.title),url:ge(i.url),startedAt:ve(i.startedAt)||0,endedAt:ve(i.endedAt)||0})}return e.sort((n,s)=>s.startedAt-n.startedAt)}function xk(t,e,n){const s=[];if(!t||typeof t!="object")return s;for(const[i,r]of Object.entries(t)){if(!r||typeof r!="object")continue;const o=r;if(o.status!==Be.UNLOCK_PENDING)continue;const a=ve(o.expiresAt);if(a!=null&&a<=n)continue;const c=ge(o.packageName)||"";s.push({requestId:i,packageName:c,label:e&&e[c]||Oo(c),reason:ge(o.reason),note:ge(o.note),createdAt:ve(o.createdAt),expiresAt:a})}return s.sort((i,r)=>(r.createdAt||0)-(i.createdAt||0)).slice(0,50)}function Rk(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,type:ge(i.type)||"event",message:ge(i.message),createdAt:ve(i.createdAt)})}return e.sort((n,s)=>(s.createdAt||0)-(n.createdAt||0)).slice(0,50)}function Pk(t){return!t||typeof t!="object"||Array.isArray(t)?[]:Object.entries(t).filter(([e,n])=>n===!0&&!!e).map(([e])=>e).sort()}function Mk(t){return!t||typeof t!="object"||typeof t.logs!="string"?null:{logs:t.logs,updatedAt:ve(t.updatedAt)}}function Dk(t){if(!t||typeof t!="object")return null;let e=[];return Array.isArray(t.vpnAdapters)?e=t.vpnAdapters.map(String):t.vpnAdapters&&typeof t.vpnAdapters=="object"?e=Object.values(t.vpnAdapters).map(String):typeof t.vpnAdapters=="string"&&t.vpnAdapters.trim()?e=[t.vpnAdapters.trim()]:typeof t.vpnAdapters=="number"&&t.vpnAdapters>0&&(e=[`${t.vpnAdapters} detected`]),{bitlocker:je(t.bitlocker),secureBoot:je(t.secureBoot),uacEnabled:je(t.uacEnabled),standardAccount:je(t.standardAccount),vpnAdapters:e,score:ve(t.score),updatedAt:ve(t.updatedAt)}}function Ok(t){if(!t||typeof t!="object")return null;const e=typeof t.imageBase64=="string"&&t.imageBase64.length>0,n=typeof t.enc=="string"&&t.enc.length>0;return!e&&!n?null:{imageBase64:e?t.imageBase64:void 0,enc:n?t.enc:void 0,iv:typeof t.iv=="string"?t.iv:void 0,epk:typeof t.epk=="string"?t.epk:void 0,kid:typeof t.kid=="string"?t.kid:void 0,alg:typeof t.alg=="string"?t.alg:void 0,v:ve(t.v)??void 0,capturedAt:ve(t.capturedAt),expiresAt:ve(t.expiresAt)}}function Lk(t){if(!t||typeof t!="object")return[];const e=[];for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,domain:ge(i.domain)||"",blocked:je(i.blocked)===!0,timestamp:ve(i.timestamp)||0,reason:ge(i.reason)||""})}return e.sort((n,s)=>s.timestamp-n.timestamp)}function hf(t){const e=t.trim();if(!e)return null;const n=e.indexOf("?");if(n<0)return null;const s=new URLSearchParams(e.slice(n+1)),i=s.get("deviceId"),r=s.get("secret");return!i||!r?null:{deviceId:i,secret:r}}function Bs(t){const e=Math.max(0,Math.min(1439,Number(t)||0));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function Ws(t){const e=/^(\d{1,2}):(\d{2})$/.exec(t.trim());if(!e)return null;const n=parseInt(e[1],10),s=parseInt(e[2],10);return n<0||n>23||s<0||s>59?null:n*60+s}function Fk(t){const e=new Date(t),n=(e.getDay()+6)%7,s=new Date(e.getFullYear(),e.getMonth(),e.getDate()-n).getTime();return s>t?s-7*864e5:s}function Mc(t){const e=new Date(t);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function ys(t){if(!t||t<1e3)return"0s";const e=Math.floor(t/1e3),n=Math.floor(e/3600),s=Math.floor(e%3600/60),i=e%60,r=[];return n&&r.push(`${n}h`),s&&r.push(`${s}m`),i&&r.push(`${i}s`),r.join(" ")||"0s"}function $a(t,e){if(!t)return"";const n=Math.max(0,e-t);if(n<6e4)return"just now";const s=Math.floor(n/6e4);return s<60?`${s} min ago`:`${Math.floor(s/60)}h ${s%60}m ago`}function ff(t,e){const n=t-e;return n<=0?"expiring…":`${ys(n)} left`}const Uk=new TextEncoder().encode("GuardPulse-E2EE-v1");async function Bk(){const t=await crypto.subtle.generateKey({name:"X25519"},!0,["deriveBits"]),e=new Uint8Array(await crypto.subtle.exportKey("raw",t.publicKey));return{publicKeyBase64:_o(e),keyPair:t}}async function Wk(t,e){const n=await crypto.subtle.deriveBits({name:"X25519",public:e},t,256),s=await crypto.subtle.importKey("raw",n,"HKDF",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(32),info:Uk},s,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function $k(t,e){const n=Gr(t.epk),s=Gr(t.iv),i=Gr(t.enc),r=await crypto.subtle.importKey("raw",new Uint8Array(n),{name:"X25519"},!1,[]),o=await Wk(e,r),a=await crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array(s)},o,new Uint8Array(i));return new Uint8Array(a)}async function Hk(t,e){if(!t)return{imageBase64:null,encrypted:!1,error:null};if(t.imageBase64)return{imageBase64:t.imageBase64,encrypted:!1,error:null};if(t.enc&&t.iv&&t.epk){if(!e)return{imageBase64:null,encrypted:!0,error:"Encrypted snapshot received, but no local decryption key is loaded."};try{const n=await $k({enc:t.enc,iv:t.iv,epk:t.epk,kid:t.kid,alg:t.alg,v:t.v},e);let s="";for(let i=0;i<n.length;i++)s+=String.fromCharCode(n[i]);return{imageBase64:btoa(s),encrypted:!0,error:null}}catch(n){return{imageBase64:null,encrypted:!0,error:"Failed to decrypt snapshot: "+n.message}}}return{imageBase64:null,encrypted:!1,error:null}}const Vk=6e5,jk="PBKDF2WithHmacSHA256",zl=16,zk=32,Kk=/^[-_A-Za-z0-9]{22}$/,qk=/^[-_A-Za-z0-9]{43}$/;function Gk(t){return Kk.test(t)}function Yk(t){return qk.test(t)}function z_(t){return/^\d{6}$/.test(t)}async function Qk(t,e){if(!z_(t))throw new Error("PIN must be exactly 6 digits.");const n=e?.iterations??Vk;if(n<21e4||n>1e6)throw new Error("PIN iterations must be between 210,000 and 1,000,000.");const s=crypto.getRandomValues(new Uint8Array(zl));if(s.length!==zl)throw new Error(`Salt must be exactly ${zl} bytes.`);const i=new Uint8Array(s),r=await crypto.subtle.importKey("raw",new TextEncoder().encode(t),"PBKDF2",!1,["deriveBits"]),o=await crypto.subtle.deriveBits({name:"PBKDF2",salt:i,iterations:n,hash:"SHA-256"},r,zk*8),a=_o(i),c=_o(new Uint8Array(o));if(!Gk(a)||!Yk(c))throw new Error("Derived PIN material failed format validation.");return{salt:a,hash:c,version:2,algorithm:jk,iterations:n}}function K_(t){return t===void 0?t:JSON.parse(JSON.stringify(t))}function q_(t,e){for(const[n,s]of Object.entries(e||{})){if(s===null){delete t[n];continue}s&&typeof s=="object"&&!Array.isArray(s)&&t[n]&&typeof t[n]=="object"&&!Array.isArray(t[n])?q_(t[n],s):t[n]=K_(s)}}function Jk(t,e){if(t.modes&&typeof t.modes=="object"){for(const[n,s]of Object.entries(t.modes))if(s&&typeof s=="object"&&!e.modes[n])return`Mode '${n}' was rejected: it needs a non-empty name and its id must match its key.`}if(t.activeMode&&typeof t.activeMode=="object"){const n=ge(t.activeMode.modeId);if(n&&(!e.activeMode||e.activeMode.modeId!==n))return`Cannot activate mode '${n}': no mode with that id exists.`}return null}function Xk(t,e,n){const s={};if(t==="appPolicy"){const i=e?.apps??{},r=n.apps??{};for(const o of Object.keys(i)){const a=r[o];s[`policy/apps/${o}`]=a===void 0?null:a}}else if(t==="modeCreate"||t==="modeUpdate"||t==="modeDelete"||t==="modePolicy"){const i=e?.modes??{},r=n.modes??{};for(const o of Object.keys(i)){const a=r[o];s[`policy/modes/${o}`]=a===void 0?null:a}}else t==="activeMode"?s["policy/activeMode"]=!e||e.activeMode===null||!n.activeMode?null:n.activeMode:t==="safeMode"?s["security/safeMode"]=n.safeMode??null:t==="pin"&&(s["security/pin"]=n.pin??null);return s}async function Si(t,e,n,s="appPolicy",i="",r){for(let o=0;o<3;o++){const a=ft(pt,`devices/${t}/control/v2`),c=await Wa(a);let u={};if(c.exists()){const A=c.val();A&&typeof A=="object"&&!Array.isArray(A)&&(u=K_(A))}q_(u,n);const d=Lo();u.schemaVersion=Be.SYNC_PROTOCOL_VERSION,u.revisionId=d,u.updatedAt=as(),u.updatedBy=e;const f=u.safeMode;(!f||typeof f!="object"||!("enabled"in f)||!("until"in f))&&(u.safeMode={enabled:!1,until:0});const v=Qu(u);if(v.status!=="valid"||!v.snapshot)return{ok:!1,error:v.error||"Invalid merged control snapshot (rejected by parser)"};const g=Jk(u,v.snapshot);if(g)return{ok:!1,error:g};const b={"control/v2":u,"sync/desired":{revisionId:d,kind:s,target:i||"",requestedAt:as(),requestedBy:e},...Xk(s,n,u)};if(r)for(const[A,E]of Object.entries(r))b[A]=E;try{await Yu(ft(pt,`devices/${t}`),b);const A=await Wa(ft(pt,`devices/${t}/control/v2/revisionId`));if(A.exists()&&A.val()===d)return{ok:!0,error:null,revisionId:d}}catch(A){return{ok:!1,error:A.message||"Firebase write failed"}}}return{ok:!1,error:"Control write conflicted with another writer. Refresh and try again."}}async function Li(t,e,n,s){const i=Lo(),r={type:n,requestedBy:e,createdAt:as(),ttlMs:_k(n),status:"pending"};return s&&(r.packageName=s),await Ir(ft(pt,`devices/${t}/commands/${i}`),r),i}async function Zk(t,e,n,s){const i=ft(pt,`devices/${t}/unlockRequests/${n}`),r=await Wa(i);if(!r.exists())throw new Error("Unlock request not found (it may have expired).");const o=r.val();if(o.status!==Be.UNLOCK_PENDING)throw new Error(`This request is no longer pending (status: ${String(o.status??"unknown")}).`);const a={status:Be.UNLOCK_APPROVED,updatedAt:as(),updatedBy:e};if(s==="approveOneVisit")a.approvalType=Be.UNLOCK_APPROVAL_ONE_VISIT;else if(s==="approve15")a.approvalType=Be.UNLOCK_APPROVAL_TIMED,a.approvalDurationMs=Be.UNLOCK_15;else if(s==="approve30")a.approvalType=Be.UNLOCK_APPROVAL_TIMED,a.approvalDurationMs=Be.UNLOCK_30;else if(s==="deny")a.status=Be.UNLOCK_DENIED;else throw new Error("Unknown unlock action.");await Yu(i,a)}async function eC(t,e,n){const i={...await Qk(n),updatedAt:as(),updatedBy:e};return await Si(t,e,{pin:i},"pin","pin")}async function tC(t,e,n,s){await Ir(ft(pt,`devices/${t}/e2eeKeys/${n}`),{pubKey:s,algorithm:"X25519-HKDF-SHA256-AES-256-GCM",version:1,updatedAt:as(),updatedBy:e})}async function nC(t,e,n){const s=n.trim();if(!s||s.length>500)throw new Error("Message must be 1–500 characters.");const i=Lo();return await Ir(ft(pt,`devices/${t}/messages/${i}`),{messageId:i,text:s,createdAt:as(),sentBy:e}),i}async function sC(t,e,n,s,i){const r=e.trim(),o=n.trim(),a=s.trim();if(!r||!o)throw new Error("Device ID and secret are required.");if(!/^\d{6}$/.test(a))throw new Error("Enter the 6-digit pairing code.");const c=Lo();return await Ir(ft(pt,`pairRequests/${r}/${c}`),{parentUid:t,secret:o,code:a,createdAt:as(),expiresAt:i+6e5,status:"pending"}),c}async function iC(t,e){const n=e.trim();if(!n||/[/.$#[\]]/.test(n))throw new Error("Invalid co-parent UID.");return await Ir(ft(pt,`devices/${t}/coOwners/${n}`),!0),n}async function rC(t,e){const n=e.trim();if(!n)throw new Error("Invalid co-parent UID.");await Gu(ft(pt,`devices/${t}/coOwners/${n}`))}async function oC(t,e){try{await Li(t,e,"unpair")}catch{}await Gu(ft(pt,`users/${e}/devices/${t}`))}async function aC(t){await Gu(ft(pt,`devices/${t}/diagnostics/snapshot`))}async function lC(t,e){const n=async f=>{const v=await Wa(ft(pt,f));return v.exists()?v.val():null},[s,i,r,o,a]=await Promise.all([n(`devices/${t}/policy/apps`),n(`devices/${t}/policy/modes`),n(`devices/${t}/policy/activeMode`),n(`devices/${t}/security/safeMode`),n(`devices/${t}/security/pin`)]),c=Lo(),u={schemaVersion:Be.SYNC_PROTOCOL_VERSION,revisionId:c,updatedAt:as(),updatedBy:e,apps:s&&typeof s=="object"?s:{},modes:i&&typeof i=="object"?i:{}};r&&typeof r=="object"&&u.modes[r.modeId]&&(u.activeMode=r),u.safeMode=o&&typeof o=="object"&&"enabled"in o?{enabled:!!o.enabled,until:ve(o.until)||0,startedAt:ve(o.startedAt),startedBy:ge(o.startedBy)}:{enabled:!1,until:0},a&&typeof a=="object"&&a.salt&&a.hash&&(u.pin=a);const d=Qu(u);return d.status!=="valid"?{ok:!1,error:d.error||"Rebuilt snapshot is invalid"}:(await Yu(ft(pt,`devices/${t}`),{"control/v2":u,"sync/desired":{revisionId:c,kind:"migration",target:"migration",requestedAt:as(),requestedBy:e}}),{ok:!0,error:null,revisionId:c})}class cC{#n=V(!1);get authReady(){return l(this.#n)}set authReady(e){w(this.#n,e,!0)}#l=V(null);get user(){return l(this.#l)}set user(e){w(this.#l,e,!0)}#e=V(!0);get connected(){return l(this.#e)}set connected(e){w(this.#e,e,!0)}#s=V(0);get serverOffsetMs(){return l(this.#s)}set serverOffsetMs(e){w(this.#s,e,!0)}#i=V(Nt(Date.now()));get nowMs(){return l(this.#i)}set nowMs(e){w(this.#i,e,!0)}#r=V(null);get activeDeviceId(){return l(this.#r)}set activeDeviceId(e){w(this.#r,e,!0)}#t=V(Nt([]));get devices(){return l(this.#t)}set devices(e){w(this.#t,e,!0)}#o=V(!1);get devicesLoading(){return l(this.#o)}set devicesLoading(e){w(this.#o,e,!0)}#a=V(null);get meta(){return l(this.#a)}set meta(e){w(this.#a,e,!0)}#k=V(null);get rawControl(){return l(this.#k)}set rawControl(e){w(this.#k,e,!0)}#u=V(null);get syncDesired(){return l(this.#u)}set syncDesired(e){w(this.#u,e,!0)}#y=V(null);get syncApplied(){return l(this.#y)}set syncApplied(e){w(this.#y,e,!0)}#d=V(null);get syncRuntime(){return l(this.#d)}set syncRuntime(e){w(this.#d,e,!0)}#p=V(null);get security(){return l(this.#p)}set security(e){w(this.#p,e,!0)}#h=V(null);get rawInventory(){return l(this.#h)}set rawInventory(e){w(this.#h,e,!0)}#w=V(null);get rawStateApps(){return l(this.#w)}set rawStateApps(e){w(this.#w,e,!0)}#v=V(null);get browser(){return l(this.#v)}set browser(e){w(this.#v,e,!0)}#_=V(null);get rawUnlocks(){return l(this.#_)}set rawUnlocks(e){w(this.#_,e,!0)}#b=V(null);get rawTamper(){return l(this.#b)}set rawTamper(e){w(this.#b,e,!0)}#C=V(null);get rawCustomSites(){return l(this.#C)}set rawCustomSites(e){w(this.#C,e,!0)}#E=V(null);get rawCoOwners(){return l(this.#E)}set rawCoOwners(e){w(this.#E,e,!0)}#m=V(null);get rawDiagLogs(){return l(this.#m)}set rawDiagLogs(e){w(this.#m,e,!0)}#c=V(null);get rawDiagHardening(){return l(this.#c)}set rawDiagHardening(e){w(this.#c,e,!0)}#T=V(null);get rawDiagSnapshot(){return l(this.#T)}set rawDiagSnapshot(e){w(this.#T,e,!0)}#I=V(null);get rawDiagDns(){return l(this.#I)}set rawDiagDns(e){w(this.#I,e,!0)}#g=V(null);get activity(){return l(this.#g)}set activity(e){w(this.#g,e,!0)}#S=V(null);get rawHistory(){return l(this.#S)}set rawHistory(e){w(this.#S,e,!0)}#A=V(null);get rawMessages(){return l(this.#A)}set rawMessages(e){w(this.#A,e,!0)}#f=V(null);get e2eePrivateKey(){return l(this.#f)}set e2eePrivateKey(e){w(this.#f,e,!0)}#N=V(null);get e2eeKeyId(){return l(this.#N)}set e2eeKeyId(e){w(this.#N,e,!0)}#x=V(null);get latestLaptopVersion(){return l(this.#x)}set latestLaptopVersion(e){w(this.#x,e,!0)}#R=V(null);get pendingRevision(){return l(this.#R)}set pendingRevision(e){w(this.#R,e,!0)}#P=V(null);get lastError(){return l(this.#P)}set lastError(e){w(this.#P,e,!0)}#M=V(null);get busyAction(){return l(this.#M)}set busyAction(e){w(this.#M,e,!0)}#D=V(Nt([]));get toasts(){return l(this.#D)}set toasts(e){w(this.#D,e,!0)}#O=V(null);get modal(){return l(this.#O)}set modal(e){w(this.#O,e,!0)}#L=V(Nt([]));get recentMessages(){return l(this.#L)}set recentMessages(e){w(this.#L,e,!0)}unsubs=[];deviceUnsubs=[];toastSeq=0;pendingTimer=null;clockTimer=null;started=!1;#F=Q(()=>this.nowMs+this.serverOffsetMs);get serverNow(){return l(this.#F)}set serverNow(e){w(this.#F,e)}#U=Q(()=>this.activeDeviceId?this.devices.find(e=>e.deviceId===this.activeDeviceId)??null:null);get activeSummary(){return l(this.#U)}set activeSummary(e){w(this.#U,e)}#B=Q(()=>Qu(this.rawControl));get parsedControl(){return l(this.#B)}set parsedControl(e){w(this.#B,e)}#W=Q(()=>this.parsedControl.status);get availability(){return l(this.#W)}set availability(e){w(this.#W,e)}#$=Q(()=>this.parsedControl.snapshot);get snapshot(){return l(this.#$)}set snapshot(e){w(this.#$,e)}#H=Q(()=>kk(this.rawInventory));get inventory(){return l(this.#H)}set inventory(e){w(this.#H,e)}#V=Q(()=>{const e={};for(const n of this.inventory)e[n.packageName]=n.label;return e});get labelByPkg(){return l(this.#V)}set labelByPkg(e){w(this.#V,e)}#j=Q(()=>Ck(this.rawStateApps,this.labelByPkg));get usage(){return l(this.#j)}set usage(e){w(this.#j,e)}#z=Q(()=>Tk(this.snapshot,this.inventory));get apps(){return l(this.#z)}set apps(e){w(this.#z,e)}#K=Q(()=>Ak(this.snapshot));get modesInfo(){return l(this.#K)}set modesInfo(e){w(this.#K,e)}#q=Q(()=>V_(this.rawCustomSites));get customSites(){return l(this.#q)}set customSites(e){w(this.#q,e)}#G=Q(()=>this.snapshot?.customDomains??[]);get customDomains(){return l(this.#G)}set customDomains(e){w(this.#G,e)}#Y=Q(()=>xk(this.rawUnlocks,this.labelByPkg,this.serverNow));get pendingUnlocks(){return l(this.#Y)}set pendingUnlocks(e){w(this.#Y,e)}#Q=Q(()=>wk(this.security?.browserProtection));get browserProtection(){return l(this.#Q)}set browserProtection(e){w(this.#Q,e)}#J=Q(()=>Rk(this.rawTamper));get tamperEvents(){return l(this.#J)}set tamperEvents(e){w(this.#J,e)}#X=Q(()=>Pk(this.rawCoOwners));get coOwners(){return l(this.#X)}set coOwners(e){w(this.#X,e)}#Z=Q(()=>Mk(this.rawDiagLogs));get diagnosticsLogs(){return l(this.#Z)}set diagnosticsLogs(e){w(this.#Z,e)}#ee=Q(()=>Dk(this.rawDiagHardening));get diagnosticsHardening(){return l(this.#ee)}set diagnosticsHardening(e){w(this.#ee,e)}#te=Q(()=>Ok(this.rawDiagSnapshot));get diagnosticsSnapshot(){return l(this.#te)}set diagnosticsSnapshot(e){w(this.#te,e)}#ne=Q(()=>Lk(this.rawDiagDns));get diagnosticsDnsQueries(){return l(this.#ne)}set diagnosticsDnsQueries(e){w(this.#ne,e)}#se=Q(()=>Nk(this.rawHistory));get history(){return l(this.#se)}set history(e){w(this.#se,e)}#ie=Q(()=>!this.rawMessages||typeof this.rawMessages!="object"?[]:Object.entries(this.rawMessages).map(([e,n])=>{const s=n||{};return{messageId:ge(s.messageId)||e,text:ge(s.text)||"",createdAt:ve(s.createdAt)||0,sentBy:ge(s.sentBy)||""}}).filter(e=>e.text.length>0).sort((e,n)=>n.createdAt-e.createdAt));get liveMessages(){return l(this.#ie)}set liveMessages(e){w(this.#ie,e)}#re=Q(()=>ve(this.syncRuntime?.protocolVersion)||0);get protocolVersion(){return l(this.#re)}set protocolVersion(e){w(this.#re,e)}#oe=Q(()=>j_(this.activeSummary?.lastSeen,this.serverNow));get syncFreshness(){return l(this.#oe)}set syncFreshness(e){w(this.#oe,e)}#ae=Q(()=>Sk(this.connected,this.availability,this.protocolVersion,this.syncDesired,this.syncApplied,this.syncFreshness));get syncState(){return l(this.#ae)}set syncState(e){w(this.#ae,e)}#le=Q(()=>ge(this.meta?.appVersion));get appVersion(){return l(this.#le)}set appVersion(e){w(this.#le,e)}#ce=Q(()=>bk(this.latestLaptopVersion,this.appVersion));get updateAvailable(){return l(this.#ce)}set updateAvailable(e){w(this.#ce,e)}#ue=Q(()=>!this.pendingRevision||!this.activeDeviceId?"idle":this.pendingRevision==="__timeout__"?"delayed":this.syncApplied?.status==="applied"&&this.syncApplied?.revisionId===this.pendingRevision?"idle":"waiting");get pendingStatus(){return l(this.#ue)}set pendingStatus(e){w(this.#ue,e)}start(){this.started||(this.started=!0,this.clockTimer=setInterval(()=>{this.nowMs=Date.now()},5e3),this.unsubs.push($s(ft(pt,".info/connected"),e=>{this.connected=e.val()===!0})),this.unsubs.push($s(ft(pt,".info/serverTimeOffset"),e=>{const n=ve(e.val());this.serverOffsetMs=n??0})),this.unsubs.push(ME(zo,e=>{this.user=e,this.authReady=!0,e?(this.subscribeDevices(e.uid),this.fetchLatestLaptopVersion()):(this.unsubscribeDevices(),this.selectDevice(null),this.devices=[])})))}destroy(){this.unsubs.forEach(e=>e()),this.unsubs=[],this.unsubscribeDevices(),this.unsubscribeActiveDevice(),this.clockTimer&&(clearInterval(this.clockTimer),this.clockTimer=null),this.pendingTimer&&(clearTimeout(this.pendingTimer),this.pendingTimer=null),this.started=!1}devicesUnsub=null;subscribeDevices(e){this.unsubscribeDevices(),this.devicesLoading=!0,this.devicesUnsub=$s(ft(pt,`users/${e}/devices`),n=>{const s=n.val()??{},i=this.loadUnpairMarks(),r=Object.entries(s).map(([o,a])=>({deviceId:o,label:a&&ge(a.label)||o,online:!!(a&&a.online===!0),lastSeen:a&&ve(a.lastSeen)||0,platform:a?ge(a.platform):null,enforcementMode:a?ge(a.enforcementMode):null,protectionHealthy:a&&a.protectionHealthy!==void 0?!!a.protectionHealthy:void 0,stoppedBy:a?ge(a.stoppedBy):null,waitingForLaptop:i.has(o)})).sort((o,a)=>o.label.localeCompare(a.label,void 0,{sensitivity:"base"}));this.devices=r,this.devicesLoading=!1},n=>{this.devicesLoading=!1,this.toast(`Device list error: ${n.message}`,"err")})}unsubscribeDevices(){this.devicesUnsub&&(this.devicesUnsub(),this.devicesUnsub=null)}unsubscribeActiveDevice(){this.deviceUnsubs.forEach(e=>e()),this.deviceUnsubs=[]}resetActiveDeviceSlices(){this.meta=null,this.rawControl=null,this.syncDesired=null,this.syncApplied=null,this.syncRuntime=null,this.security=null,this.rawInventory=null,this.rawStateApps=null,this.browser=null,this.rawUnlocks=null,this.rawTamper=null,this.rawCustomSites=null,this.rawCoOwners=null,this.rawDiagLogs=null,this.rawDiagHardening=null,this.rawDiagSnapshot=null,this.rawDiagDns=null,this.activity=null,this.rawHistory=null,this.rawMessages=null,this.e2eePrivateKey=null,this.e2eeKeyId=null,this.pendingRevision=null}selectDevice(e){if(this.unsubscribeActiveDevice(),this.resetActiveDeviceSlices(),this.activeDeviceId=e,!e){this.recentMessages=[];return}this.recentMessages=this.loadRecentMessages(e);const n=(s,i)=>{this.deviceUnsubs.push($s(ft(pt,s),r=>i(r.exists()?r.val():null),r=>{console.warn("[RTDB]",s,r.message)}))};n(`devices/${e}/meta`,s=>this.meta=s??null),n(`devices/${e}/control/v2`,s=>this.rawControl=s),n(`devices/${e}/sync/desired`,s=>this.syncDesired=s??null),n(`devices/${e}/sync/applied`,s=>{this.syncApplied=s??null,this.pendingRevision&&this.pendingRevision!=="__timeout__"&&this.syncApplied?.revisionId===this.pendingRevision&&this.syncApplied?.status==="applied"&&(this.pendingRevision=null,this.pendingTimer&&(clearTimeout(this.pendingTimer),this.pendingTimer=null))}),n(`devices/${e}/sync/runtime`,s=>this.syncRuntime=s??null),n(`devices/${e}/security/runtime`,s=>this.security=s??null),n(`devices/${e}/apps`,s=>this.rawInventory=s??null),n(`devices/${e}/state/apps`,s=>this.rawStateApps=s??null),n(`devices/${e}/state/browser`,s=>this.browser=s??null),n(`devices/${e}/unlockRequests`,s=>this.rawUnlocks=s??null),n(`devices/${e}/tamperEvents`,s=>this.rawTamper=s??null),n(`devices/${e}/customSites`,s=>this.rawCustomSites=s),n(`devices/${e}/coOwners`,s=>this.rawCoOwners=s??null),n(`devices/${e}/diagnostics/logs`,s=>this.rawDiagLogs=s??null),n(`devices/${e}/diagnostics/hardening`,s=>this.rawDiagHardening=s??null),n(`devices/${e}/diagnostics/snapshot`,s=>this.rawDiagSnapshot=s??null),n(`devices/${e}/activity/current`,s=>this.activity=s??null),this.deviceUnsubs.push($s(jl(ft(pt,`devices/${e}/activity/history`),Vl("startedAt"),Hl(500)),s=>this.rawHistory=s.exists()?s.val():null,s=>console.warn("[RTDB] history",s.message))),this.deviceUnsubs.push($s(jl(ft(pt,`devices/${e}/diagnostics/dnsQueries`),Vl("timestamp"),Hl(50)),s=>this.rawDiagDns=s.exists()?s.val():null,s=>console.warn("[RTDB] dnsQueries",s.message))),this.deviceUnsubs.push($s(jl(ft(pt,`devices/${e}/messages`),Vl("createdAt"),Hl(50)),s=>this.rawMessages=s.exists()?s.val():null,s=>console.warn("[RTDB] messages",s.message))),this.ensureE2eeKey(e)}async ensureE2eeKey(e){const n=this.user?.uid;if(!n||typeof crypto>"u"||!crypto.subtle||this.e2eePrivateKey&&this.e2eeKeyId)return;const s=`gp.e2ee.${n}`;try{let i=null,r="",o="";const a=localStorage.getItem(s);if(a){const c=JSON.parse(a);c.keyId&&c.pub&&c.pkcs8&&(i=await crypto.subtle.importKey("pkcs8",new Uint8Array(Gr(c.pkcs8)),{name:"X25519"},!1,["deriveBits"]),r=c.pub,o=c.keyId)}if(!i){const c=await Bk(),u=new Uint8Array(await crypto.subtle.exportKey("pkcs8",c.keyPair.privateKey));o=`web-${n.slice(0,8)}`,r=c.publicKeyBase64,i=c.keyPair.privateKey,localStorage.setItem(s,JSON.stringify({keyId:o,pub:r,pkcs8:_o(u)}))}this.e2eePrivateKey=i,this.e2eeKeyId=o,await tC(e,n,o,r)}catch(i){console.warn("[E2EE] X25519 key setup skipped:",i?.message||i)}}async fetchLatestLaptopVersion(){try{const e=await fetch(fk,{cache:"no-store"});if(!e.ok)return;const n=await e.json();typeof n.version=="string"&&n.version.trim()&&(this.latestLaptopVersion=n.version.trim())}catch{}}async signIn(e,n){await xE(zo,e.trim(),n)}async signUp(e,n){await NE(zo,e.trim(),n)}async signOut(){await DE(zo)}noteWritten(e){!e||!this.activeDeviceId||(this.pendingRevision=e,this.pendingTimer&&clearTimeout(this.pendingTimer),this.pendingTimer=setTimeout(()=>{this.pendingRevision&&(this.pendingRevision="__timeout__")},3e4))}async runBusy(e,n){if(this.busyAction){this.toast(`Please wait — "${this.busyAction}" is still running.`,"err");return}this.busyAction=e,this.lastError=null;try{return await n()}catch(s){const i=s?.message||String(s);this.lastError=`[${e}] ${i}`,this.toast(i.slice(0,160),"err");return}finally{this.busyAction=null}}toast(e,n="info"){const s=++this.toastSeq;this.toasts=[...this.toasts,{id:s,message:e,tone:n}],setTimeout(()=>{this.toasts=this.toasts.filter(i=>i.id!==s)},3400)}askConfirm(e,n,s="Confirm",i=!1){return new Promise(r=>{this.modal={title:e,body:n,okLabel:s,danger:i,resolve:o=>{this.modal=null,r(o===!0)}}})}askText(e,n,s="",i,r="Save"){return new Promise(o=>{this.modal={title:e,input:!0,inputLabel:n,initialValue:s,okLabel:r,validate:i,resolve:a=>{this.modal=null,o(typeof a=="string"?a:null)}}})}showHtmlInfo(e,n){this.modal={title:e,body:n,okLabel:"Close",hideCancel:!0,resolve:()=>{this.modal=null}}}loadUnpairMarks(){try{const n=JSON.parse(localStorage.getItem("gp.unpair_pending")||"[]").filter(s=>Date.now()-s.at<=7*864e5);return new Set(n.map(s=>s.deviceId))}catch{return new Set}}markUnpairPending(e,n){try{const s=JSON.parse(localStorage.getItem("gp.unpair_pending")||"[]");s.push({deviceId:e,label:n,at:Date.now()}),localStorage.setItem("gp.unpair_pending",JSON.stringify(s.slice(-20)))}catch{}}loadRecentMessages(e){try{const n=JSON.parse(localStorage.getItem(`gp.msg.${e}`)||"[]");return Array.isArray(n)?n:[]}catch{return[]}}rememberMessage(e,n){const s=[n,...this.loadRecentMessages(e).filter(i=>i!==n)].slice(0,5);this.recentMessages=s;try{localStorage.setItem(`gp.msg.${e}`,JSON.stringify(s))}catch{}}}const h=new cC;var uC=C('<p class="err-text small" role="alert" style="margin: -4px 0 12px;"> </p>'),dC=C('<div class="auth-wrap svelte-hu4xkx"><img src="/icon.svg" alt="GuardPulse logo" class="logo svelte-hu4xkx"/> <h1 class="svelte-hu4xkx">GuardPulse</h1> <p class="subtitle svelte-hu4xkx">Real-time parental control console for Windows laptops. Sign in to manage rules, monitor activity, and respond to requests from anywhere.</p> <form class="card auth-card svelte-hu4xkx"><div class="field"><label for="gp-email">Email</label> <input id="gp-email" type="email" autocomplete="username" placeholder="parent@example.com" class="svelte-hu4xkx"/></div> <div class="field"><label for="gp-password">Password</label> <input id="gp-password" type="password" autocomplete="current-password" placeholder="••••••••" class="svelte-hu4xkx"/></div> <!> <div class="row"><button type="submit" class="primary"> </button> <button type="button" class="ghost">Create account</button></div> <p class="faint small" style="margin: 16px 0 0;">Connected directly to Firebase Realtime Database (<span class="mono">guardpulse-laptop-sg</span>) over WebSockets.</p></form></div>');function hC(t,e){fn(e,!0);let n=V(""),s=V(""),i=V(""),r=V(!1);async function o(){if(w(i,""),!l(n).trim()||!l(s)){w(i,"Email and password are required.");return}w(r,!0);try{await h.signIn(l(n),l(s))}catch(K){w(i,K.message||"Sign-in failed.",!0)}finally{w(r,!1)}}async function a(){if(w(i,""),!l(n).trim()||l(s).length<6){w(i,"Enter an email and a password of at least 6 characters.");return}w(r,!0);try{await h.signUp(l(n),l(s))}catch(K){w(i,K.message||"Account creation failed.",!0)}finally{w(r,!1)}}var c=dC(),u=p(_(c),6),d=_(u),f=p(_(d),2),v=p(d,2),g=p(_(v),2),b=p(v,2);{var A=K=>{var k=uC(),L=M(k,!0);j(()=>S(L,l(i))),y(K,k)};G(b,K=>{l(i)&&K(A)})}var E=p(b,2),x=_(E),R=M(x,!0),O=p(x,2);j(()=>{f.disabled=l(r),g.disabled=l(r),x.disabled=l(r),S(R,l(r)?"Signing in…":"Sign in"),O.disabled=l(r)}),Sp("submit",u,K=>{K.preventDefault(),o()}),et(f,()=>l(n),K=>w(n,K)),et(g,()=>l(s),K=>w(s,K)),$("click",O,a),y(t,c),pn()}Gn(["click"]);var fC=Bt('<path d="M12 2l7 3v6c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V5l7-3z"></path><path d="M9 12l2 2 4-4"></path>',1),pC=Bt('<rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',1),vC=Bt('<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"></path><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',1),_C=Bt('<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect>',1),mC=Bt('<line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>',1),gC=Bt('<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>'),yC=Bt('<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',1),wC=Bt('<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',1),bC=Bt('<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',1),EC=Bt('<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',1),IC=Bt('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',1),SC=Bt('<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',1),kC=Bt('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',1),CC=Bt('<line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>',1),TC=Bt('<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>',1),AC=Bt('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',1),NC=Bt('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><!></svg>');function Te(t,e){let n=Tp(e,"size",3,16);var s=NC(),i=_(s);{var r=k=>{var L=fC();y(k,L)},o=k=>{var L=pC();y(k,L)},a=k=>{var L=vC();y(k,L)},c=k=>{var L=_C();y(k,L)},u=k=>{var L=mC();y(k,L)},d=k=>{var L=gC();y(k,L)},f=k=>{var L=yC();y(k,L)},v=k=>{var L=wC();y(k,L)},g=k=>{var L=bC();y(k,L)},b=k=>{var L=EC();y(k,L)},A=k=>{var L=IC();y(k,L)},E=k=>{var L=SC();y(k,L)},x=k=>{var L=kC();y(k,L)},R=k=>{var L=CC();y(k,L)},O=k=>{var L=TC();y(k,L)},K=k=>{var L=AC();y(k,L)};G(i,k=>{e.name==="shield"?k(r):e.name==="devices"?k(o,1):e.name==="sync"?k(a,2):e.name==="apps"?k(c,3):e.name==="modes"||e.name==="rules"?k(u,4):e.name==="activity"?k(d,5):e.name==="globe"?k(f,6):e.name==="clock"?k(v,7):e.name==="plus"?k(g,8):e.name==="search"?k(b,9):e.name==="check"?k(A,10):e.name==="warning"?k(E,11):e.name==="logout"?k(x,12):e.name==="back"?k(R,13):e.name==="pause"?k(O,14):e.name==="download"&&k(K,15)})}j(()=>{yn(s,"width",n()),yn(s,"height",n())}),y(t,s)}var xC=C('<span class="muted small"> </span>'),RC=C('<p class="small muted" style="margin: 10px 0 0;"> </p>'),PC=C('<div class="card" style="padding: 40px; text-align: center;"><p class="muted">Loading devices…</p></div>'),MC=C('<div class="empty-dash svelte-1cs4wva"><b>No devices paired yet.</b> <p class="muted small" style="margin: 6px 0 0;">Pair a Windows laptop above or from the Android parent app to see it here in real time.</p></div>'),DC=C('<div class="mini-banner warn svelte-1cs4wva">Waiting for laptop — removal completes when it confirms.</div>'),OC=C('<div class="mini-banner info svelte-1cs4wva">Removed with parent PIN — protection ended cleanly.</div>'),LC=C('<div class="mini-banner warn svelte-1cs4wva">Not reporting for over 24 hours.</div>'),FC=C('<div class="mini-banner bad svelte-1cs4wva">POSSIBLE REMOVAL — protection appears stopped on this device.</div>'),UC=C('<div class="dev-card svelte-1cs4wva" role="button" tabindex="0"><div></div> <div class="row" style="justify-content: flex-end;"><span><span class="dot"></span> </span></div> <!> <div class="dev-name svelte-1cs4wva"> </div> <div class="dev-id mono svelte-1cs4wva"> </div> <div class="tiles svelte-1cs4wva"><div class="tile svelte-1cs4wva"><span class="svelte-1cs4wva">Mode</span> <b class="svelte-1cs4wva"> </b></div> <div class="tile svelte-1cs4wva"><span class="svelte-1cs4wva">Health</span> <b class="svelte-1cs4wva"> </b></div> <div class="tile svelte-1cs4wva"><span class="svelte-1cs4wva">Platform</span> <b class="svelte-1cs4wva"> </b></div></div> <div class="row"><span class="faint small"> </span> <span class="spacer"></span> <button class="ghost danger mini">Remove</button></div></div>'),BC=C('<div class="dev-grid svelte-1cs4wva"></div>'),WC=C('<div class="devices-page"><div class="page-head svelte-1cs4wva"><h1 class="svelte-1cs4wva">Your devices</h1> <!></div> <div class="card" style="margin-bottom: 20px;"><div class="card-head"><h2><!> Pair a new laptop</h2></div> <div class="card-body"><p class="muted small" style="margin: 0 0 12px;">Open setup on the laptop and paste its pairing payload (<span class="mono">guardpulse://pair?deviceId=…&amp;secret=…</span>), or enter the fields manually with the 6-digit code.</p> <div class="row" style="margin-bottom: 8px;"><input placeholder="guardpulse://pair?deviceId=…&amp;secret=…" style="flex: 1; min-width: 260px;" aria-label="Pairing payload"/></div> <div class="row"><input placeholder="Device ID" style="flex: 1; min-width: 200px;" aria-label="Device ID"/> <input placeholder="Secret" style="flex: 1; min-width: 160px;" aria-label="Pairing secret"/> <input placeholder="123456" maxlength="6" inputmode="numeric" style="width: 112px; letter-spacing: 0.14em;" class="mono" aria-label="6-digit pairing code"/> <button class="primary">Connect</button></div> <!></div></div> <!></div>');function $C(t,e){fn(e,!0);let n=V(""),s=V(""),i=V(""),r=V(""),o=V(""),a=null;Np(()=>{a&&a()});function c(){const X=hf(l(n));X&&(w(s,X.deviceId,!0),w(i,X.secret,!0))}async function u(){const X=h.user?.uid;if(!X)return;const le=hf(l(n)),ye=(le?.deviceId||l(s)).trim(),te=(le?.secret||l(i)).trim(),de=l(r).trim();if(!ye||!te){h.toast("Device ID and secret are required.","err");return}if(!/^\d{6}$/.test(de)){h.toast("Enter the 6-digit pairing code shown on the laptop.","err");return}await h.runBusy("pairLaptop",async()=>{a&&(a(),a=null),w(o,"Sending pairing request…");const be=await sC(X,ye,te,de,h.serverNow);w(o,"Status: pending — waiting for laptop…"),h.toast("Pairing request sent."),a=$s(ft(pt,`pairRequests/${ye}/${be}`),Re=>{if(!Re.exists())return;const Me=Re.val(),he=String(Me.status||"pending").toLowerCase();he==="accepted"?(w(o,"Status: accepted — laptop paired!"),h.toast("Laptop paired!","ok"),w(n,""),w(s,""),w(i,""),w(r,""),a?.(),a=null):he==="rejected"||he==="expired"||he==="failed"?(w(o,`Status: ${he}${Me.error?` (${Me.error})`:""}`),h.toast(`Pairing ${he}`,"err"),a?.(),a=null):w(o,"Status: pending — waiting for laptop…")})})}async function d(X){const le=h.user?.uid;!le||!await h.askConfirm(`Remove ${X.label||X.deviceId}?`,"The laptop will be instructed to unpair the next time it checks in.","Remove",!0)||await h.runBusy("removeDevice",async()=>{await oC(X.deviceId,le),h.markUnpairPending(X.deviceId,X.label||X.deviceId),h.toast("Removal requested — completes when the laptop confirms.")})}var f=WC(),v=_(f),g=p(_(v),2);{var b=X=>{var le=xC(),ye=M(le);j(()=>S(ye,`· ${h.devices.length??""} paired`)),y(X,le)};G(g,X=>{h.devices.length>0&&X(b)})}var A=p(v,2),E=_(A),x=_(E),R=_(x);Te(R,{name:"plus",size:16});var O=p(E,2),K=p(_(O),2),k=_(K),L=p(K,2),ie=_(L),T=p(ie,2),Z=p(T,2),H=p(Z,2),J=p(L,2);{var re=X=>{var le=RC(),ye=M(le,!0);j(()=>S(ye,l(o))),y(X,le)};G(J,X=>{l(o)&&X(re)})}var ee=p(A,2);{var N=X=>{var le=PC();y(X,le)},F=X=>{var le=MC();y(X,le)},ce=X=>{var le=BC();Ve(le,21,()=>h.devices,ye=>ye.deviceId,(ye,te)=>{const de=Q(()=>l(te).protectionHealthy===void 0?"—":l(te).protectionHealthy?"Healthy":"Needs setup");var be=UC(),Re=_(be);let Me;var he=p(Re,2),U=_(he);let B;var pe=p(_(U),1,!0),Ce=p(he,2);{var Ee=Se=>{var Le=DC();y(Se,Le)},Oe=Se=>{var Le=OC();y(Se,Le)},qe=Se=>{var Le=LC();y(Se,Le)},it=Se=>{var Le=FC();y(Se,Le)};G(Ce,Se=>{l(te).waitingForLaptop?Se(Ee):l(te).stoppedBy==="parentPin"?Se(Oe,1):l(te).lastSeen&&h.serverNow-l(te).lastSeen>864e5?Se(qe,2):!l(te).online&&l(te).lastSeen&&Se(it,3)})}var rt=p(Ce,2),Et=M(rt,!0),_t=p(rt,2),Ct=M(_t,!0),Wt=p(_t,2),Zt=_(Wt),De=p(_(Zt),2),Je=M(De,!0),dt=p(Zt,2),Mt=p(_(dt),2),qt=M(Mt,!0),$t=p(dt,2),mt=p(_($t),2),gt=M(mt,!0),Ht=p(Wt,2),vn=_(Ht),yt=M(vn,!0),ae=p(vn,4);j(Se=>{Me=Fe(Re,1,"strip svelte-1cs4wva",null,Me,{on:l(te).online}),B=Fe(U,1,"pill",null,B,{on:l(te).online}),S(pe,l(te).online?"online":"offline"),S(Et,l(te).label||l(te).deviceId),S(Ct,l(te).deviceId),S(Je,l(te).enforcementMode||"—"),S(qt,l(de)),S(gt,l(te).platform||"—"),S(yt,Se)},[()=>l(te).lastSeen?`Last seen ${new Date(l(te).lastSeen).toLocaleString()}`:"Never seen"]),$("click",be,()=>h.selectDevice(l(te).deviceId)),$("keydown",be,Se=>Se.key==="Enter"&&h.selectDevice(l(te).deviceId)),$("click",ae,Se=>{Se.stopPropagation(),d(l(te))}),y(ye,be)}),y(X,le)};G(ee,X=>{h.devicesLoading?X(N):h.devices.length===0?X(F,1):X(ce,-1)})}j(()=>H.disabled=!!h.busyAction),$("input",k,c),et(k,()=>l(n),X=>w(n,X)),et(ie,()=>l(s),X=>w(s,X)),et(T,()=>l(i),X=>w(i,X)),et(Z,()=>l(r),X=>w(r,X)),$("click",H,u),y(t,f),pn()}Gn(["input","click","keydown"]);var nn=Ky(()=>h),HC=C('<div class="banner delayed" role="alert"><!> <span><b>Last Error:</b> </span> <span class="spacer"></span> <button class="mini ghost">Dismiss</button></div>'),VC=C('<div class="banner delayed"><!> <span>Device connection delayed — your change was written to Firebase but the laptop has not confirmed it yet. It will apply when the laptop reconnects.</span></div>'),jC=C('<div class="banner"><span class="spin"><!></span> <span>Waiting for the laptop to apply and confirm your change…</span></div>'),zC=C('<div class="banner update"><!> <span><b>Update Available:</b> Laptop is on <span class="mono"> </span>, latest release is <span class="mono"> </span>.</span> <span class="spacer"></span> <button class="mini" style="background: #fff; color: #0058be; border-color: #fff; font-weight: 700;">Update Now</button></div>'),KC=C("<!> <!> <!>",1);function qC(t,e){fn(e,!1);async function n(){const f=nn().activeDeviceId,v=nn().user?.uid;!f||!v||await nn().runBusy("checkUpdate",async()=>{await Li(f,v,"checkUpdate"),nn().toast("Update check sent to laptop.","ok")})}Xc();var s=KC(),i=lt(s);{var r=f=>{var v=HC(),g=_(v);Te(g,{name:"warning",size:18});var b=p(g,2),A=p(_(b)),E=p(b,4);j(()=>S(A,` ${nn().lastError??""}`)),$("click",E,()=>nn(nn().lastError=null)),y(f,v)};G(i,f=>{nn().lastError&&f(r)})}var o=p(i,2);{var a=f=>{var v=VC(),g=_(v);Te(g,{name:"warning",size:18}),y(f,v)},c=f=>{var v=jC(),g=_(v),b=_(g);Te(b,{name:"sync",size:17}),y(f,v)};G(o,f=>{nn().pendingStatus==="delayed"?f(a):nn().pendingStatus==="waiting"&&f(c,1)})}var u=p(o,2);{var d=f=>{var v=zC(),g=_(v);Te(g,{name:"download",size:18});var b=p(g,2),A=p(_(b),2),E=M(A),x=p(A,2),R=M(x),O=p(b,4);j(()=>{S(E,`v${nn().appVersion??""}`),S(R,`v${nn().latestLaptopVersion??""}`),O.disabled=!!nn().busyAction}),$("click",O,n),y(f,v)};G(u,f=>{nn().updateAvailable&&nn().latestLaptopVersion&&f(d)})}y(t,s),pn()}Gn(["click"]);var GC=C('<tr><td colspan="6" class="muted">No matching apps found.</td></tr>'),YC=C("<span> </span>"),QC=C('<span class="faint">—</span>'),JC=C('<tr><td><div class="app-cell"><span class="app-tile"> </span> <span class="app-label svelte-czbdva"> </span></div></td><td><span><span class="dot"></span> </span></td><td><div class="inline-edit svelte-czbdva"><input type="number" min="1" max="1440" placeholder="—" aria-label="Daily limit minutes" class="svelte-czbdva"/> <button class="mini">Set</button></div></td><td><div class="inline-edit svelte-czbdva"><input type="number" min="1" max="1440" placeholder="—" aria-label="Session limit minutes" class="svelte-czbdva"/> <button class="mini">Set</button></div></td><td><!></td><td style="text-align: right;"><div class="row" style="justify-content: flex-end; flex-wrap: nowrap;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label> <button class="mini ghost" title="+15m bonus">+15m</button> <button class="mini ghost" title="+30m bonus">+30m</button> <button class="mini ghost">Reset</button></div></td></tr>'),XC=C('<div class="card"><div class="card-head"><h2><!> Apps</h2> <span class="count"> </span> <span class="spacer"></span> <button class="mini"><!> Rescan apps</button></div> <div class="card-body" style="padding-bottom: 10px;"><div class="search-wrap svelte-czbdva"><!> <input placeholder="Search apps by name or path…" aria-label="Search apps" class="svelte-czbdva"/></div></div> <div class="table-wrap"><table><thead><tr><th>App</th><th>Status</th><th>Daily limit (min)</th><th>Session limit (min)</th><th>Used today</th><th style="text-align: right;">Actions</th></tr></thead><tbody><!><!></tbody></table></div> <div class="card-body" style="border-top: 1px solid var(--highest);"><div class="row"><input placeholder="Add executable path or package key…" style="flex: 1; max-width: 340px;" aria-label="Add app"/> <button>Add app</button></div></div></div>');function pf(t,e){fn(e,!0);let n=V(""),s=V(""),i=Nt({}),r=Nt({}),o=V(Nt({}));ri(()=>{h.snapshot?.revisionId,w(o,{},!0)});let a=Q(()=>{const U={};for(const B of h.usage)U[B.key]=B;return U}),c=Q(()=>{const U=l(n).trim().toLowerCase();return U?h.apps.filter(B=>B.label.toLowerCase().includes(U)||B.packageName.toLowerCase().includes(U)):h.apps});function u(U,B,pe,Ce){const Ee={packageKey:U.key,packageName:U.packageName,manualBlocked:B};return pe===null?Ee.dailyLimitMinutes=null:pe!==void 0&&(Ee.dailyLimitMinutes=pe),Ce===null?Ee.sessionLimitMinutes=null:Ce!==void 0&&(Ee.sessionLimitMinutes=Ce),{apps:{[U.key]:Ee}}}async function d(U,B){const pe=h.activeDeviceId,Ce=h.user?.uid;!pe||!Ce||await h.runBusy("appPolicy",async()=>{const Ee=await Si(pe,Ce,U,"appPolicy",B);Ee.ok?(h.noteWritten(Ee.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(Ee.error||"Failed to update app policy.","err")})}async function f(U){const pe=!(l(o)[U.key]??U.blocked);w(o,{...l(o),[U.key]:pe},!0);const Ce=h.activeDeviceId,Ee=h.user?.uid;!Ce||!Ee||await h.runBusy("appPolicy",async()=>{const Oe=await Si(Ce,Ee,u(U,pe),"appPolicy",U.packageName);if(Oe.ok)h.noteWritten(Oe.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok");else{const qe={...l(o)};delete qe[U.key],w(o,qe,!0),h.toast(Oe.error||"Failed to update app policy.","err")}})}async function v(U){const B=(i[U.key]??(U.dailyLimitMinutes!=null?String(U.dailyLimitMinutes):"")).trim();if(B!==""&&Number.isNaN(parseInt(B,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const pe=B===""?null:Math.max(1,Math.min(1440,parseInt(B,10)));await d(u(U,U.blocked,pe),U.packageName)}async function g(U){const B=(r[U.key]??(U.sessionLimitMinutes!=null?String(U.sessionLimitMinutes):"")).trim();if(B!==""&&Number.isNaN(parseInt(B,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const pe=B===""?null:Math.max(1,Math.min(1440,parseInt(B,10)));await d(u(U,U.blocked,void 0,pe),U.packageName)}async function b(U,B){const pe=h.activeDeviceId,Ce=h.user?.uid;!pe||!Ce||await h.runBusy("grantBonus",async()=>{const Ee=Mc(h.serverNow),Oe=h.snapshot?.bonus?.dayKey===Ee?h.snapshot.bonus:null,qe={};if(Oe?.appBonusMinutes)for(const[rt,Et]of Object.entries(Oe.appBonusMinutes))qe[si(rt)]=Et;qe[U.key]=Math.min(1440,(qe[U.key]||0)+B);const it=await Si(pe,Ce,{bonus:{deviceBonusMinutes:Oe?.deviceBonusMinutes??0,appBonusMinutes:qe,dayKey:Ee}},"bonus",U.packageName);it.ok?(h.noteWritten(it.revisionId),h.toast(`Granted +${B}m bonus to ${U.label}`,"ok")):h.toast(it.error||"Bonus write failed.","err")})}async function A(U){const B=h.activeDeviceId,pe=h.user?.uid;!B||!pe||!await h.askConfirm("Reset today?",`Clears today's usage for ${U.label} so its daily limit restarts.`,"Reset")||await h.runBusy("resetToday",async()=>{await Li(B,pe,"resetToday",U.packageName),h.toast(`Reset requested for ${U.label}.`,"ok")})}async function E(){const U=h.activeDeviceId,B=h.user?.uid;!U||!B||await h.runBusy("rescanApps",async()=>{await Li(U,B,"rescanApps"),h.toast("Rescan command sent.","ok")})}async function x(){const U=l(s).trim();if(!U)return;const B=si(U);await d({apps:{[B]:{packageKey:B,packageName:U,manualBlocked:!1}}},U),w(s,"")}function R(U,B){const pe=h.syncDesired?.revisionId,Ce=!!(B&&B.controlRevisionId&&pe&&B.controlRevisionId!==pe),Ee=B!==void 0?!!B.lockBlocked:!!U.blocked,Oe=!!U.protectedReason&&!Ee;return Ce?{label:"Waiting for laptop",tone:"warn"}:Oe?{label:"Protected",tone:"off"}:B?.lockBlocked&&B.lockReason==="dailyLimit"?{label:"Daily limit lock",tone:"bad"}:Ee?{label:U.blocked?"Locked by parent":"Locked",tone:"bad"}:{label:"Allowed",tone:"on"}}let O=Q(()=>!!h.busyAction);var K=XC(),k=_(K),L=_(k),ie=_(L);Te(ie,{name:"apps",size:16});var T=p(L,2),Z=M(T,!0),H=p(T,4),J=_(H);Te(J,{name:"sync",size:13});var re=p(k,2),ee=_(re),N=_(ee);Te(N,{name:"search",size:15});var F=p(N,2),ce=p(re,2),X=_(ce),le=p(_(X)),ye=_(le);{var te=U=>{var B=GC();y(U,B)};G(ye,U=>{l(c).length===0&&U(te)})}var de=p(ye);Ve(de,17,()=>l(c),U=>U.key,(U,B)=>{const pe=Q(()=>l(a)[l(B).key]),Ce=Q(()=>l(o)[l(B).key]??l(B).blocked),Ee=Q(()=>R({...l(B),blocked:l(Ce)},l(pe))),Oe=Q(()=>!!l(B).protectedReason&&!(l(pe)?l(pe).lockBlocked:l(Ce))),qe=Q(()=>l(pe)?l(pe).ms:0);var it=JC();let rt;var Et=_(it),_t=_(Et),Ct=_(_t),Wt=M(Ct,!0),Zt=p(Ct,2),De=M(Zt,!0),Je=p(Et),dt=_(Je);let Mt;var qt=p(_(dt),1,!0),$t=p(Je),mt=_($t),gt=_(mt),Ht=p(gt,2),vn=p($t),yt=_(vn),ae=_(yt),Se=p(ae,2),Le=p(vn),_n=_(Le);{var Vt=wt=>{var Yt=YC();let Mn;var Sn=M(Yt,!0);j(kn=>{Mn=Fe(Yt,1,"chip",null,Mn,{bad:l(pe)?.lockBlocked}),S(Sn,kn)},[()=>ys(l(qe))]),y(wt,Yt)},In=wt=>{var Yt=QC();y(wt,Yt)};G(_n,wt=>{l(qe)>=1e3?wt(Vt):wt(In,-1)})}var Gt=p(Le),cn=_(Gt),Dt=_(cn),un=_(Dt),en=p(Dt,2),dn=p(en,2),mn=p(dn,2);j(wt=>{rt=Fe(it,1,"",null,rt,{rowbad:l(Ee).tone==="bad"}),yn(_t,"title",l(B).packageName),S(Wt,wt),S(De,l(B).label),Mt=Fe(dt,1,"pill",null,Mt,{on:l(Ee).tone==="on",bad:l(Ee).tone==="bad",warn:l(Ee).tone==="warn"}),S(qt,l(Ee).label),_a(gt,i[l(B).key]??l(B).dailyLimitMinutes??""),Ht.disabled=l(O),_a(ae,r[l(B).key]??l(B).sessionLimitMinutes??""),Se.disabled=l(O),yn(Dt,"title",l(Oe)?l(B).protectedReason||"Protected":l(B).blocked?"Allow app":"Lock app"),Vs(un,!l(Ce)),un.disabled=l(Oe),yn(un,"aria-label",`Allow ${l(B).label??""}`),en.disabled=l(O),dn.disabled=l(O),mn.disabled=l(O)},[()=>(l(B).label||"?").charAt(0).toUpperCase()]),$("input",gt,wt=>i[l(B).key]=wt.currentTarget.value),$("click",Ht,()=>v(l(B))),$("input",ae,wt=>r[l(B).key]=wt.currentTarget.value),$("click",Se,()=>g(l(B))),$("change",un,()=>f(l(B))),$("click",en,()=>b(l(B),15)),$("click",dn,()=>b(l(B),30)),$("click",mn,()=>A(l(B))),y(U,it)});var be=p(ce,2),Re=_(be),Me=_(Re),he=p(Me,2);j(U=>{S(Z,h.apps.length),H.disabled=l(O),he.disabled=U},[()=>l(O)||!l(s).trim()]),$("click",H,E),et(F,()=>l(n),U=>w(n,U)),et(Me,()=>l(s),U=>w(s,U)),$("click",he,x),y(t,K),pn()}Gn(["click","input","change"]);var ZC=C('<p class="muted small">No modes created yet. Create a mode like “Homework” or “Weekend”.</p>'),eT=C('<span class="pill on"><span class="dot"></span>Active</span>'),tT=C('<button class="mini">Deactivate</button>'),nT=C('<button class="mini primary">Activate</button>'),sT=C('<tr><td colspan="6" class="muted">No app rules in this mode yet.</td></tr>'),vf=C('<button class="mini ghost">Clear</button>'),iT=C('<tr><td><div class="app-cell"><span class="app-tile"> </span> <span> </span></div></td><td><span><span class="dot"></span> </span></td><td><div class="row" style="flex-wrap: nowrap;"><input type="number" min="1" max="1440" style="width: 72px; padding: 5px 7px;"/> <button class="mini">Set</button> <!></div></td><td><div class="row" style="flex-wrap: nowrap;"><input type="number" min="1" max="1440" style="width: 72px; padding: 5px 7px;"/> <button class="mini">Set</button> <!></div></td><td><span> </span></td><td style="text-align: right;"><div class="row" style="justify-content: flex-end; flex-wrap: nowrap;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label> <button class="mini ghost danger">Remove</button></div></td></tr>'),rT=C("<option> </option>"),oT=C('<div class="row" style="margin-top: 12px;"><select></select> <button class="mini">Add app to mode</button></div>'),aT=C('<div class="modebody svelte-jvl7ki"><div class="table-wrap"><table><thead><tr><th>App</th><th>Status</th><th>Daily limit</th><th>Session limit</th><th>Used today</th><th style="text-align: right;">Actions</th></tr></thead><tbody><!><!></tbody></table></div> <!></div>'),lT=C('<div><div class="row"><b style="font-size: 15px; color: var(--primary);"> </b> <!> <span class="muted small"> </span> <span class="spacer"></span> <!> <button class="mini ghost"> </button> <button class="mini ghost">Rename</button> <button class="mini ghost danger">Delete</button></div> <!></div>'),cT=C('<div class="card"><div class="card-head"><h2><!> Modes</h2> <span class="count"> </span> <span class="spacer"></span> <button class="mini primary"><!> New mode</button></div> <div class="card-body"><p class="muted small" style="margin: 0 0 14px;">When a mode is active, listed apps follow the mode rules and unlisted apps are allowed.</p> <!> <div class="modes-list svelte-jvl7ki"></div></div></div>');function uT(t,e){fn(e,!0);let n=V(null),s=Nt({}),i=Nt({}),r=Nt({}),o=V(Nt({}));ri(()=>{h.snapshot?.revisionId,w(o,{},!0)});let a=Q(()=>{const N={};for(const F of h.usage)N[F.key]=F;return N}),c=Q(()=>!!h.busyAction);async function u(N,F,ce){const X=h.activeDeviceId,le=h.user?.uid;!X||!le||await h.runBusy(F,async()=>{const ye=await Si(X,le,N,F,ce);ye.ok?(h.noteWritten(ye.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(ye.error||"Mode update failed.","err")})}async function d(){const N=await h.askText("New mode","Mode name","",ce=>ce.trim()?null:"Mode name is required.");if(!N)return;const F="m_"+Date.now().toString(36);await u({modes:{[F]:{modeId:F,name:N.trim(),apps:{}}}},"modeCreate",F)}async function f(N){const F=await h.askText("Rename mode","Mode name",N.name,ce=>ce.trim()?null:"Mode name is required.");F&&await u({modes:{[N.modeId]:{modeId:N.modeId,name:F.trim()}}},"modeUpdate",N.modeId)}async function v(N){const F=h.modesInfo.activeId===N.modeId;if(!await h.askConfirm(`Delete mode "${N.name}"?`,"This removes the mode and all of its app rules."+(F?" It is currently active — the device will return to top-level rules.":""),"Delete",!0))return;const X={modes:{[N.modeId]:null}};F&&(X.activeMode=null),await u(X,"modeDelete",N.modeId)}async function g(N){await h.askConfirm(`Activate "${N.name}"?`,"Listed apps follow this mode’s rules; unlisted apps are allowed.","Activate")&&await u({activeMode:{modeId:N.modeId,modeName:N.name}},"activeMode","activeMode")}async function b(){await h.askConfirm("Deactivate mode?","The laptop will return to its normal (top-level) app rules.","Deactivate")&&await u({activeMode:null},"activeMode","activeMode")}async function A(N,F,ce,X,le,ye){const te={packageKey:F,packageName:ce,manualBlocked:X};le===null?te.dailyLimitMinutes=null:le!==void 0&&(te.dailyLimitMinutes=le),ye===null?te.sessionLimitMinutes=null:ye!==void 0&&(te.sessionLimitMinutes=ye),await u({modes:{[N]:{modeId:N,apps:{[F]:te}}}},"modePolicy",`${N}:${ce}`)}async function E(N,F){const ce=s[N.modeId]||F[0]?.key,X=F.find(le=>le.key===ce);X&&await A(N.modeId,X.key,X.packageName,!1)}async function x(N,F,ce){await u({modes:{[N]:{modeId:N,apps:{[F]:null}}}},"modePolicy",`${N}:${ce}`)}var R=cT(),O=_(R),K=_(O),k=_(K);Te(k,{name:"modes",size:16});var L=p(K,2),ie=M(L,!0),T=p(L,4),Z=_(T);Te(Z,{name:"plus",size:14});var H=p(O,2),J=p(_(H),2);{var re=N=>{var F=ZC();y(N,F)};G(J,N=>{h.modesInfo.modes.length===0&&N(re)})}var ee=p(J,2);Ve(ee,21,()=>h.modesInfo.modes,N=>N.modeId,(N,F)=>{const ce=Q(()=>h.modesInfo.activeId===l(F).modeId),X=Q(()=>l(n)===l(F).modeId),le=Q(()=>new Set(l(F).apps.map(De=>De.key))),ye=Q(()=>h.apps.filter(De=>!l(le).has(De.key))),te=Q(()=>l(F).apps.filter(De=>De.blocked).length),de=Q(()=>l(F).apps.filter(De=>De.dailyLimitMinutes!=null).length);var be=lT();let Re;var Me=_(be),he=_(Me),U=M(he,!0),B=p(he,2);{var pe=De=>{var Je=eT();y(De,Je)};G(B,De=>{l(ce)&&De(pe)})}var Ce=p(B,2),Ee=M(Ce),Oe=p(Ce,4);{var qe=De=>{var Je=tT();j(()=>Je.disabled=l(c)),$("click",Je,b),y(De,Je)},it=De=>{var Je=nT();j(()=>Je.disabled=l(c)),$("click",Je,()=>g(l(F))),y(De,Je)};G(Oe,De=>{l(ce)?De(qe):De(it,-1)})}var rt=p(Oe,2),Et=M(rt,!0),_t=p(rt,2),Ct=p(_t,2),Wt=p(Me,2);{var Zt=De=>{var Je=aT(),dt=_(Je),Mt=_(dt),qt=p(_(Mt)),$t=_(qt);{var mt=yt=>{var ae=sT();y(yt,ae)};G($t,yt=>{l(F).apps.length===0&&yt(mt)})}var gt=p($t);Ve(gt,17,()=>l(F).apps,yt=>yt.key,(yt,ae)=>{const Se=Q(()=>l(a)[l(ae).key]),Le=Q(()=>`${l(F).modeId}:${l(ae).key}`);var _n=iT(),Vt=_(_n),In=_(Vt),Gt=_(In),cn=M(Gt,!0),Dt=p(Gt,2),un=M(Dt,!0),en=p(Vt),dn=_(en);let mn;var wt=p(_(dn),1,!0),Yt=p(en),Mn=_(Yt),Sn=_(Mn),kn=p(Sn,2),Rs=p(kn,2);{var Ps=Y=>{var ue=vf();j(()=>ue.disabled=l(c)),$("click",ue,()=>A(l(F).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,null,void 0)),y(Y,ue)};G(Rs,Y=>{l(ae).dailyLimitMinutes&&Y(Ps)})}var us=p(Yt),Dn=_(us),Cn=_(Dn),ds=p(Cn,2),Yn=p(ds,2);{var Ms=Y=>{var ue=vf();j(()=>ue.disabled=l(c)),$("click",ue,()=>A(l(F).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,void 0,null)),y(Y,ue)};G(Yn,Y=>{l(ae).sessionLimitMinutes&&Y(Ms)})}var Qn=p(us),Jn=_(Qn);let On;var Ds=M(Jn,!0),Os=p(Qn),pi=_(Os),D=_(pi),W=_(D),ne=p(D,2);j((Y,ue)=>{S(cn,Y),S(un,l(ae).label),mn=Fe(dn,1,"pill",null,mn,{bad:l(ae).blocked,on:!l(ae).blocked}),S(wt,l(ae).blocked?"Locked":"Allowed"),_a(Sn,i[l(Le)]??l(ae).dailyLimitMinutes??""),kn.disabled=l(c),_a(Cn,r[l(Le)]??l(ae).sessionLimitMinutes??""),ds.disabled=l(c),On=Fe(Jn,1,"chip",null,On,{bad:l(Se)?.lockBlocked}),S(Ds,ue),Vs(W,!(l(o)[l(Le)]??l(ae).blocked)),yn(W,"aria-label",`Allow ${l(ae).label??""} in ${l(F).name??""}`),ne.disabled=l(c)},[()=>(l(ae).label||"?").charAt(0).toUpperCase(),()=>l(Se)?ys(l(Se).ms):"0s"]),$("input",Sn,Y=>i[l(Le)]=Y.currentTarget.value),$("click",kn,()=>{const Y=(i[l(Le)]??(l(ae).dailyLimitMinutes!=null?String(l(ae).dailyLimitMinutes):"")).trim();if(Y===""){A(l(F).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,null,void 0);return}const ue=parseInt(Y,10);Number.isNaN(ue)||A(l(F).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,Math.max(1,Math.min(1440,ue)),void 0)}),$("input",Cn,Y=>r[l(Le)]=Y.currentTarget.value),$("click",ds,()=>{const Y=(r[l(Le)]??(l(ae).sessionLimitMinutes!=null?String(l(ae).sessionLimitMinutes):"")).trim();if(Y===""){A(l(F).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,void 0,null);return}const ue=parseInt(Y,10);Number.isNaN(ue)||A(l(F).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,void 0,Math.max(1,Math.min(1440,ue)))}),$("change",W,()=>{const Y=!(l(o)[l(Le)]??l(ae).blocked);w(o,{...l(o),[l(Le)]:Y},!0),A(l(F).modeId,l(ae).key,l(ae).packageName,Y)}),$("click",ne,()=>x(l(F).modeId,l(ae).key,l(ae).packageName)),y(yt,_n)});var Ht=p(dt,2);{var vn=yt=>{var ae=oT(),Se=_(ae);Ve(Se,21,()=>l(ye),Vt=>Vt.key,(Vt,In)=>{var Gt=rT(),cn=M(Gt,!0),Dt={};j(()=>{S(cn,l(In).label),Dt!==(Dt=l(In).key)&&(Gt.value=(Gt.__value=Dt)??"")}),y(Vt,Gt)});var Le;ea(Se);var _n=p(Se,2);j(()=>{Le!==(Le=s[l(F).modeId]??l(ye)[0].key)&&(Se.value=(Se.__value=Le)??"",Qc(Se,Le)),_n.disabled=l(c)}),$("change",Se,Vt=>s[l(F).modeId]=Vt.currentTarget.value),$("click",_n,()=>E(l(F),l(ye))),y(yt,ae)};G(Ht,yt=>{l(ye).length>0&&yt(vn)})}y(De,Je)};G(Wt,De=>{l(X)&&De(Zt)})}j(()=>{Re=Fe(be,1,"modebox svelte-jvl7ki",null,Re,{active:l(ce)}),S(U,l(F).name),S(Ee,`${l(te)??""} locked · ${l(de)??""} limits`),S(Et,l(X)?"Close":"Edit rules"),_t.disabled=l(c),Ct.disabled=l(c)}),$("click",rt,()=>w(n,l(X)?null:l(F).modeId,!0)),$("click",_t,()=>f(l(F))),$("click",Ct,()=>v(l(F))),y(N,be)}),j(()=>{S(ie,h.modesInfo.modes.length),T.disabled=l(c)}),$("click",T,d),y(t,R),pn()}Gn(["click","input","change"]);var dT=C('<p class="muted small" style="margin: 0;">No per-browser status reported yet.</p>'),hT=C('<span role="listitem"><span class="dot"></span> </span>'),fT=C('<div class="bp-strip svelte-18d6pqf" role="list" aria-label="Per-browser protection status"></div>'),pT=C('<div class="status-row" role="listitem"><span class="label"> </span> <span><span class="dot"></span> </span></div>'),vT=C('<div class="bp-list svelte-18d6pqf" role="list" aria-label="Per-browser protection status"></div>');function Dc(t,e){fn(e,!0);let n=Tp(e,"compact",3,!1);function s(u){return u==="protected"?"on":u==="basic"?"warn":"bad"}var i=$n(),r=lt(i);{var o=u=>{var d=dT();y(u,d)},a=u=>{var d=fT();Ve(d,21,()=>e.entries,f=>f.id,(f,v)=>{var g=hT(),b=p(_(g));j(A=>{Fe(g,1,`pill ${A??""}`,"svelte-18d6pqf"),yn(g,"title",`${l(v).label??""}: ${l(v).badge??""}${l(v).rawStatus?` (${l(v).rawStatus})`:""}`),S(b,`${l(v).label??""}: ${l(v).badge??""}`)},[()=>s(l(v).level)]),y(f,g)}),y(u,d)},c=u=>{var d=vT();Ve(d,21,()=>e.entries,f=>f.id,(f,v)=>{var g=pT(),b=_(g),A=M(b,!0),E=p(b,2),x=p(_(E),1,!0);j(R=>{S(A,l(v).label),Fe(E,1,`pill ${R??""}`,"svelte-18d6pqf"),S(x,l(v).badge)},[()=>s(l(v).level)]),y(f,g)}),y(u,d)};G(r,u=>{e.entries.length===0?u(o):n()?u(a,1):u(c,-1)})}y(t,i),pn()}var _T=C('<p class="ok-text small" style="margin: 0 0 10px;">All locks paused until <b> </b> </p> <button class="danger">Resume now</button>',1),mT=C('<div class="row"><select><option>15 minutes</option><option>30 minutes</option><option>1 hour</option><option>2 hours</option></select> <input type="number" min="1" max="1440" placeholder="Custom min" style="width: 112px;"/> <button class="primary">Pause</button></div>'),Ko=C('<span class="muted small"> </span>'),Kl=C('<span class="chip"> </span>'),gT=C('<div class="row" style="margin-top: 8px;"><!> <!></div>'),_f=C('<div class="status-row"><span class="label"> </span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div>'),yT=C('<p class="ok-text small" style="margin: 0 0 8px;">Strict Focus active — <b> </b> remaining.</p> <button class="danger mini">End Strict Focus</button>',1),wT=C('<div class="row"><span class="small muted">Strict Focus:</span> <button class="mini primary">Start 45m</button> <button class="mini primary">Start 120m</button></div>'),bT=C('<span class="chip"> <button type="button" class="ghost mini" style="padding: 0 3px;">✕</button></span>'),ET=C('<div class="status-row" style="padding: 5px 0;"><span class="label"> </span> <span class="value" style="flex-wrap: wrap;"></span></div>'),mf=C("<option> </option>"),IT=C('<div class="status-row"><span><b> </b> </span> <button class="mini ghost danger">Remove</button></div>'),ST=C('<p class="muted small" style="margin: 0 0 10px;">No auto-scheduled modes configured.</p>'),kT=C("<option>(Create a mode first)</option>"),CT=C('<label class="small" style="display: inline-flex; align-items: center; gap: 3px;"><input type="checkbox"/> </label>'),TT=C('<span class="pill bad" style="margin-left: 6px;">Blocked</span>'),AT=C('<div class="status-row"><span><span class="mono small"> </span> <!> <!> <!></span> <span class="value" style="gap: 10px;"><button class="mini ghost danger">Remove</button></span></div>'),NT=C('<div style="margin-bottom: 12px;"></div>'),xT=C('<div class="status-row" style="padding: 6px 0;"><span><span class="mono small"> </span> <span style="margin-left: 6px;"> </span></span> <span class="value"><button class="mini ghost">✕</button> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></span></div>'),RT=C('<div style="margin: 8px 0;"></div>'),PT=C('<p class="muted small" style="margin: 6px 0 10px;">No custom sites yet.</p>'),MT=C('<button class="ghost danger">Clear all</button>'),DT=C('<div class="status-row" style="padding: 5px 0;"><span class="mono small"> </span> <button class="mini ghost danger">Remove</button></div>'),OT=C('<p class="muted small" style="margin: 0 0 10px;">No co-parents added.</p>'),LT=C('<pre class="logbox mono small svelte-1kvlg11"> </pre>'),FT=C('<p class="muted small" style="margin: 0;">No remote logs fetched yet.</p>'),UT=C('<div class="rules-grid svelte-1kvlg11"><div class="card"><div class="card-head"><h2><!> Safe Mode (Pause)</h2></div> <div class="card-body"><!></div></div> <div class="card"><div class="card-head"><h2><!> Daily Screen Budget</h2></div> <div class="card-body"><div class="row"><input type="number" min="1" max="1440" placeholder="min/day" style="width: 100px;"/> <button class="primary">Save</button> <button class="ghost">Clear</button> <button class="mini ghost">+15m</button> <button class="mini ghost">+30m</button></div> <!></div></div> <div class="card"><div class="card-head"><h2><!> System Controls</h2></div> <div class="card-body compact"><div class="status-row"><span class="label">Allowlist Mode</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div> <div class="status-row"><span class="label">Exempt Admin Accounts</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div> <div class="status-row"><span class="label">Disable Task Manager</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div></div></div> <div class="card"><div class="card-head"><h2><!> Device Unlock PIN</h2></div> <div class="card-body"><div class="row"><input type="password" maxlength="6" inputmode="numeric" placeholder="New 6-digit PIN" class="mono" style="width: 160px; letter-spacing: 0.18em;"/> <button class="primary"> </button></div> <p class="faint small" style="margin: 8px 0 0;">Hashed locally in the browser using PBKDF2-HMAC-SHA256 (600,000 iterations).</p></div></div> <div class="card"><div class="card-head"><h2><!> Guard Flags &amp; Pomodoro</h2></div> <div class="card-body compact"><!> <div class="row" style="padding: 10px 0 4px;"><span class="small muted">Pomodoro break (min)</span> <input type="number" min="0" max="240" style="width: 72px;"/> <button class="mini">Save</button></div></div></div> <div class="card"><div class="card-head"><h2><!> Content Filter &amp; Strict Focus</h2></div> <div class="card-body compact"><!> <div style="padding: 12px 0 4px; border-top: 1px dashed var(--highest); margin-top: 6px;"><!></div></div></div> <div class="card span2 svelte-1kvlg11"><div class="card-head"><h2><!> Allowed Hours &amp; Weekly Windows</h2></div> <div class="card-body"><div class="row" style="margin-bottom: 12px;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span> <span class="small">Enable schedule</span></label> <input type="time" aria-label="Schedule start"/> <span class="muted small">to</span> <input type="time" aria-label="Schedule end"/> <button class="primary mini">Save</button> <button class="ghost mini">Clear</button></div> <!> <div class="row" style="margin-top: 10px;"><select></select> <input type="time"/> <input type="time"/> <button class="mini">Add window</button></div></div></div> <div class="card span2 svelte-1kvlg11"><div class="card-head"><h2><!> Auto-Scheduled Modes</h2></div> <div class="card-body"><!> <div class="row" style="margin-top: 10px;"><select><!><!></select> <!> <input type="time"/> <input type="time"/> <button class="mini">Add</button></div></div></div> <div class="card span2 svelte-1kvlg11"><div class="card-head"><h2><!> Per-Website Rules &amp; Custom Blocked Sites</h2></div> <div class="card-body"><div class="bp-section svelte-1kvlg11"><span class="small muted" style="font-weight: 600;">Browser Protection Status</span> <!></div> <!> <div class="row" style="margin-bottom: 16px;"><input placeholder="youtube.com" style="width: 180px;"/> <input type="number" min="1" max="1440" placeholder="min/day" style="width: 90px;"/> <input type="time"/> <input type="time"/> <label class="small" style="display: inline-flex; align-items: center; gap: 4px;"><input type="checkbox"/> Blocked</label> <button class="mini">Save rule</button></div> <div style="border-top: 1px dashed var(--line); padding-top: 14px;"><b class="small" style="color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em;">Custom Sites Registry</b> <!> <div class="row"><input placeholder="example.com or youtube.com/shorts" style="flex: 1; max-width: 320px;"/> <button>Add</button> <!></div></div></div></div> <div class="card"><div class="card-head"><h2><!> Co-Parent Access</h2></div> <div class="card-body"><!> <div class="row" style="margin-top: 8px;"><input placeholder="Co-parent Firebase UID" style="flex: 1;"/> <button>Add</button></div></div></div> <div class="card"><div class="card-head"><h2><!> Remote Diagnostics</h2></div> <div class="card-body"><div class="row" style="margin-bottom: 10px;"><button class="mini">Fetch Logs</button> <button class="mini">Check Update</button> <button class="mini ghost">Open Setup</button></div> <div class="row" style="margin-bottom: 8px;"><!> <!> <!></div> <!> <div style="border-top: 1px dashed var(--line); margin-top: 12px; padding-top: 10px;"><b class="small" style="color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em;">Per-Browser Protection</b> <div style="margin-top: 6px;"><!></div></div></div></div></div>');function BT(t,e){fn(e,!0);let n=V(36e5),s=V(""),i=V(""),r=V(""),o=V(!1),a=V("07:00"),c=V("21:00"),u=V("mon"),d=V("08:00"),f=V("20:00"),v=V(""),g=Nt({mon:!1,tue:!1,wed:!1,thu:!1,fri:!1,sat:!1,sun:!1}),b=V("15:00"),A=V("18:00"),E=V(""),x=V(""),R=V(""),O=V(""),K=V(!1),k=V(!0),L=V("0"),ie=V(""),T=V(""),Z=V(null),H=V(!1),J=V(!1),re=V(!1);ri(()=>{const m=h.activeDeviceId,I=h.snapshot;m!==l(Z)&&(w(Z,m,!0),w(H,!1),w(J,!1),w(re,!1)),I&&(l(H)||w(i,I.budget?String(I.budget.dailyLimitMinutes):"",!0),!l(J)&&I.schedule&&(w(o,I.schedule.enabled,!0),w(a,Bs(I.schedule.startMinute),!0),w(c,Bs(I.schedule.endMinute),!0)),l(re)||w(L,String(I.guardFlags?.pomodoroMinutes??0),!0))});let ee=Q(()=>!!h.busyAction||h.pendingStatus==="waiting"),N=Q(()=>h.snapshot),F=Q(()=>l(N)?.bonus?.dayKey===Mc(h.serverNow)&&l(N).bonus.deviceBonusMinutes||0),ce=Q(()=>!!(l(N)?.safeMode?.enabled&&l(N).safeMode.until>h.serverNow)),X=Q(()=>!!(l(N)?.strictFocus?.enabled&&l(N).strictFocus.until>h.serverNow)),le=Q(()=>[...new Set([...h.customSites||[],...h.customDomains||[]])].sort((m,I)=>m.localeCompare(I))),ye=Q(()=>Object.values(l(N)?.siteRules||{}).sort((m,I)=>m.domain.localeCompare(I.domain)));async function te(m,I,P="",z){const se=h.activeDeviceId,fe=h.user?.uid;!se||!fe||await h.runBusy(I,async()=>{const Ie=await Si(se,fe,m,I,P||I,z);Ie.ok?(h.noteWritten(Ie.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(Ie.error||"Write failed.","err")})}async function de(){const m=parseInt(l(s),10),I=!Number.isNaN(m)&&m>0?Math.min(1440,m)*6e4:l(n);if(!await h.askConfirm("Pause device?",`All app locks will be paused for ${Math.round(I/6e4)} minutes.`,"Pause"))return;const z=h.user?.uid;z&&await te({safeMode:{enabled:!0,until:h.serverNow+I,startedAt:{".sv":"timestamp"},startedBy:z}},"safeMode")}async function be(){await te({safeMode:{enabled:!1,until:0,startedAt:null,startedBy:null}},"safeMode")}async function Re(){const m=l(i).trim();if(m!==""&&Number.isNaN(parseInt(m,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const I=m===""?null:Math.max(1,Math.min(1440,parseInt(m,10)));w(H,!1),await te({budget:I==null?null:{dailyLimitMinutes:I}},"budget")}async function Me(m){const I=Mc(h.serverNow),P=l(N)?.bonus?.dayKey===I?l(N).bonus:null,z={deviceBonusMinutes:Math.min(1440,(P?.deviceBonusMinutes??0)+m),dayKey:I};if(P?.appBonusMinutes){const se={};for(const[fe,Ie]of Object.entries(P.appBonusMinutes))se[si(fe)]=Ie;z.appBonusMinutes=se}await te({bonus:z},"bonus","budget")}async function he(){const m=!(l(N)?.allowlist?.enabled??!1);await h.askConfirm(`${m?"Enable":"Disable"} allowlist mode?`,m?"Every app without an explicit allow rule will be BLOCKED.":"Apps without rules return to normal allowed state.",m?"Enable":"Disable",m)&&await te({allowlist:{enabled:m}},"allowlist")}async function U(){const m=l(r).trim();if(!z_(m)){h.toast("PIN must be exactly 6 digits.","err");return}if(!await h.askConfirm(l(N)?.pin?"Change PIN?":"Set PIN?","Uses PBKDF2-HMAC-SHA256 (600,000 iterations) to protect the device unlock PIN.",l(N)?.pin?"Change":"Set"))return;const P=h.activeDeviceId,z=h.user?.uid;!P||!z||await h.runBusy("setPin",async()=>{const se=await eC(P,z,m);se.ok?(w(r,""),h.noteWritten(se.revisionId),h.toast("PIN updated (600k PBKDF2).","ok")):h.toast(se.error||"PIN update failed.","err")})}async function B(){const m=Ws(l(a)),I=Ws(l(c));if(m==null||I==null){h.toast("Enter valid HH:MM times.","err");return}const P={enabled:l(o),startMinute:m,endMinute:I};l(N)?.schedule?.weeklyWindows&&(P.weeklyWindows=l(N).schedule.weeklyWindows),w(J,!1),await te({schedule:P},"schedule")}async function pe(){const m=Ws(l(d)),I=Ws(l(f));if(m==null||I==null){h.toast("Enter valid HH:MM times.","err");return}const P=l(N)?.schedule??{enabled:!0,startMinute:420,endMinute:1260,weeklyWindows:null},z=JSON.parse(JSON.stringify(P.weeklyWindows||{}));z[l(u)]=[...z[l(u)]||[],{startMinute:m,endMinute:I}],await te({schedule:{enabled:P.enabled,startMinute:P.startMinute,endMinute:P.endMinute,weeklyWindows:z}},"schedule")}async function Ce(m,I){const P=l(N)?.schedule;if(!P?.weeklyWindows?.[m])return;const z=JSON.parse(JSON.stringify(P.weeklyWindows));z[m]=z[m].filter((se,fe)=>fe!==I),z[m].length||delete z[m],await te({schedule:{enabled:P.enabled,startMinute:P.startMinute,endMinute:P.endMinute,weeklyWindows:Object.keys(z).length?z:null}},"schedule")}async function Ee(){const m=l(v)||h.modesInfo.modes[0]?.modeId||"",I=Fr.filter(fe=>g[fe]),P=Ws(l(b)),z=Ws(l(A));if(!m||I.length===0||P==null||z==null){h.toast("Select a mode, at least one day, and valid times.","err");return}const se=[...l(N)?.autoModes||[],{modeId:m,days:I,startMinute:P,endMinute:z}];await te({autoModes:se},"autoModes")}async function Oe(m){const I=(l(N)?.autoModes||[]).filter((P,z)=>z!==m);await te({autoModes:I.length?I:null},"autoModes")}async function qe(){const m=Yr(l(E));if(!m){h.toast("Enter a valid domain (e.g. youtube.com).","err");return}const I={domain:m,blocked:l(K),exactHost:l(k)},P=parseInt(l(x),10);!Number.isNaN(P)&&P>=1&&P<=1440&&(I.dailyLimitMinutes=P);const z=Ws(l(R)),se=Ws(l(O));z!=null&&se!=null&&(I.startMinute=z,I.endMinute=se),await te({siteRules:{[si(m)]:I}},"siteRules",m),w(E,""),w(x,""),w(k,!0)}async function it(m){await te({siteRules:{[si(m)]:null}},"siteRules",m)}async function rt(m,I){const P=l(N)?.guardFlags??{safeSearch:!1,blockPortableApps:!1,blockUsbExecution:!1,strictBrowserGuard:!1,websiteAllowlistOnly:!1,blockOtherExtensions:!1,blockUnsupportedBrowsers:!1,pomodoroMinutes:0};await te({guardFlags:{...P,[m]:I}},"guardFlags")}async function Et(){const m=Math.max(0,Math.min(240,parseInt(l(L),10)||0)),I=l(N)?.guardFlags??{safeSearch:!1,blockPortableApps:!1,blockUsbExecution:!1,strictBrowserGuard:!1,websiteAllowlistOnly:!1,blockOtherExtensions:!1,blockUnsupportedBrowsers:!1,pomodoroMinutes:0};w(re,!1),await te({guardFlags:{...I,pomodoroMinutes:m}},"guardFlags")}async function _t(m,I){const P=l(N)?.contentFilter??{social:!1,gambling:!1,adult:!1,gaming:!1};await te({contentFilter:{...P,[m]:I}},"contentFilter")}function Ct(m){const I=new Set,P=[];for(const z of m){const se=z.trim();if(!se)continue;const fe=Yr(se)??se,Ie=_s(fe);I.has(Ie)||(I.add(Ie),P.push(fe))}return P}async function Wt(m,I){const P=Ct(I),z=Ct(m);if(P.length>100){h.toast("Maximum 100 custom sites.","err");return}await te({customBlockedDomains:z.length?z:null},"customBlockedDomains","customBlockedDomains",{customSites:P.length?P:null})}async function Zt(){const m=Yr(l(ie));if(!m){h.toast("Enter a valid domain or path (e.g. youtube.com/shorts).","err");return}const I=_s(m);if(l(le).some(P=>_s(P)===I)){h.toast("Already on the list.","err");return}w(ie,""),await Wt([...h.customDomains||[],m],[...h.customSites||[],m])}async function De(){const m=h.activeDeviceId;!m||!l(T).trim()||await h.runBusy("addCoOwner",async()=>{await iC(m,l(T)),w(T,""),h.toast("Co-parent added.","ok")})}async function Je(m){const I=h.activeDeviceId;!I||!await h.askConfirm("Remove co-parent?",`UID ${m} will lose access to this device.`,"Remove",!0)||await h.runBusy("removeCoOwner",async()=>{await rC(I,m),h.toast("Co-parent removed.","ok")})}async function dt(m,I){const P=h.activeDeviceId,z=h.user?.uid;!P||!z||await h.runBusy(m,async()=>{await Li(P,z,m),h.toast(`${I} sent.`,"ok")})}var Mt=UT(),qt=_(Mt),$t=_(qt),mt=_($t),gt=_(mt);Te(gt,{name:"pause",size:16});var Ht=p($t,2),vn=_(Ht);{var yt=m=>{var I=_T(),P=lt(I),z=p(_(P)),se=M(z,!0),fe=p(z),Ie=p(P,2);j((Xe,Ze)=>{S(se,Xe),S(fe,` (${Ze??""}).`),Ie.disabled=l(ee)},[()=>new Date(l(N).safeMode.until).toLocaleTimeString(),()=>ff(l(N).safeMode.until,h.serverNow)]),$("click",Ie,be),y(m,I)},ae=m=>{var I=mT(),P=_(I),z=_(P);z.value=z.__value=9e5;var se=p(z);se.value=se.__value=18e5;var fe=p(se);fe.value=fe.__value=36e5;var Ie=p(fe);Ie.value=Ie.__value=72e5,ea(P);var Xe=p(P,2),Ze=p(Xe,2);j(()=>Ze.disabled=l(ee)),Sl(P,()=>l(n),ot=>w(n,P.multiple?bl(l(n),ot):ot)),et(Xe,()=>l(s),ot=>w(s,ot)),$("click",Ze,de),y(m,I)};G(vn,m=>{l(ce)&&l(N)?m(yt):m(ae,-1)})}var Se=p(qt,2),Le=_(Se),_n=_(Le),Vt=_(_n);Te(Vt,{name:"clock",size:16});var In=p(Le,2),Gt=_(In),cn=_(Gt),Dt=p(cn,2),un=p(Dt,2),en=p(un,2),dn=p(en,2),mn=p(Gt,2);{var wt=m=>{var I=gT(),P=_(I);{var z=Ie=>{var Xe=Ko(),Ze=M(Xe);j(()=>S(Ze,`Current: ${l(N).budget.dailyLimitMinutes??""} min/day`)),y(Ie,Xe)};G(P,Ie=>{l(N)?.budget&&Ie(z)})}var se=p(P,2);{var fe=Ie=>{var Xe=Kl(),Ze=M(Xe);j(()=>S(Ze,`+${l(F)??""}m bonus today`)),y(Ie,Xe)};G(se,Ie=>{l(F)>0&&Ie(fe)})}y(m,I)};G(mn,m=>{(l(N)?.budget||l(F)>0)&&m(wt)})}var Yt=p(Se,2),Mn=_(Yt),Sn=_(Mn),kn=_(Sn);Te(kn,{name:"shield",size:16});var Rs=p(Mn,2),Ps=_(Rs),us=p(_(Ps),2),Dn=_(us),Cn=p(Ps,2),ds=p(_(Cn),2),Yn=_(ds),Ms=p(Cn,2),Qn=p(_(Ms),2),Jn=_(Qn),On=p(Yt,2),Ds=_(On),Os=_(Ds),pi=_(Os);Te(pi,{name:"check",size:16});var D=p(Ds,2),W=_(D),ne=_(W),Y=p(ne,2),ue=M(Y,!0),Ue=p(On,2),oe=_(Ue),we=_(oe),ke=_(we);Te(ke,{name:"shield",size:16});var Pe=p(oe,2),Ge=_(Pe);Ve(Ge,16,()=>[["safeSearch","SafeSearch & YouTube Restricted"],["blockPortableApps","Block Portable Apps"],["blockUsbExecution","Block USB Execution"]],gn,(m,I)=>{let P=Ci(()=>Qr(I,2)),z=()=>l(P)[0],se=()=>l(P)[1];var fe=_f(),Ie=_(fe),Xe=M(Ie,!0),Ze=p(Ie,2),ot=_(Ze);j(Lt=>{S(Xe,se()),Vs(ot,Lt),ot.disabled=l(ee)},[()=>!!l(N)?.guardFlags?.[z()]]),$("change",ot,Lt=>rt(z(),Lt.currentTarget.checked)),y(m,fe)});var Ot=p(Ge,2),Tt=p(_(Ot),2),It=p(Tt,2),He=p(Ue,2),St=_(He),Ln=_(St),Ls=_(Ln);Te(Ls,{name:"globe",size:16});var vi=p(St,2),Fo=_(vi);Ve(Fo,16,()=>[["social","Block Social"],["gambling","Block Gambling"],["adult","Block Adult"],["gaming","Block Gaming"]],gn,(m,I)=>{let P=Ci(()=>Qr(I,2)),z=()=>l(P)[0],se=()=>l(P)[1];var fe=_f(),Ie=_(fe),Xe=M(Ie,!0),Ze=p(Ie,2),ot=_(Ze);j(Lt=>{S(Xe,se()),Vs(ot,Lt),ot.disabled=l(ee)},[()=>!!l(N)?.contentFilter?.[z()]]),$("change",ot,Lt=>_t(z(),Lt.currentTarget.checked)),y(m,fe)});var dl=p(Fo,2),hs=_(dl);{var _i=m=>{var I=yT(),P=lt(I),z=p(_(P)),se=M(z,!0),fe=p(P,2);j(Ie=>{S(se,Ie),fe.disabled=l(ee)},[()=>ff(l(N).strictFocus.until,h.serverNow)]),$("click",fe,()=>te({strictFocus:{enabled:!1,until:0,challengeRequired:!0}},"strictFocus")),y(m,I)},hl=m=>{var I=wT(),P=p(_(I),2),z=p(P,2);j(()=>{P.disabled=l(ee),z.disabled=l(ee)}),$("click",P,()=>te({strictFocus:{enabled:!0,until:h.serverNow+27e5,challengeRequired:!0}},"strictFocus")),$("click",z,()=>te({strictFocus:{enabled:!0,until:h.serverNow+72e5,challengeRequired:!0}},"strictFocus")),y(m,I)};G(hs,m=>{l(X)&&l(N)?.strictFocus?m(_i):m(hl,-1)})}var Uo=p(He,2),Ju=_(Uo),Y_=_(Ju),Q_=_(Y_);Te(Q_,{name:"clock",size:16});var J_=p(Ju,2),Xu=_(J_),Zu=_(Xu),fl=_(Zu),pl=p(Zu,2),vl=p(pl,4),_l=p(vl,2),ed=p(_l,2),td=p(Xu,2);{var X_=m=>{var I=$n(),P=lt(I);Ve(P,17,()=>Fr,gn,(z,se)=>{const fe=Q(()=>l(N).schedule.weeklyWindows[l(se)]||[]);var Ie=$n(),Xe=lt(Ie);{var Ze=ot=>{var Lt=ET(),fs=_(Lt),Fs=M(fs,!0),ps=p(fs,2);Ve(ps,21,()=>l(fe),gn,(Fn,vs,jt)=>{var tn=bT(),Un=_(tn),$i=p(Un);j((Cr,Bm)=>{S(Un,`${Cr??""}–${Bm??""} `),$i.disabled=l(ee)},[()=>Bs(l(vs).startMinute),()=>Bs(l(vs).endMinute)]),$("click",$i,()=>Ce(l(se),jt)),y(Fn,tn)}),j(Fn=>S(Fs,Fn),[()=>l(se).toUpperCase()]),y(ot,Lt)};G(Xe,ot=>{l(fe).length>0&&ot(Ze)})}y(z,Ie)}),y(m,I)};G(td,m=>{l(N)?.schedule?.weeklyWindows&&m(X_)})}var Z_=p(td,2),Sr=_(Z_);Ve(Sr,21,()=>Fr,gn,(m,I)=>{var P=mf(),z=M(P,!0),se={};j(fe=>{S(z,fe),se!==(se=l(I))&&(P.value=(P.__value=se)??"")},[()=>l(I).toUpperCase()]),y(m,P)}),ea(Sr);var nd=p(Sr,2),sd=p(nd,2),id=p(sd,2),rd=p(Uo,2),od=_(rd),em=_(od),tm=_(em);Te(tm,{name:"modes",size:16});var nm=p(od,2),ad=_(nm);{var sm=m=>{var I=$n(),P=lt(I);Ve(P,17,()=>l(N)?.autoModes||[],gn,(z,se,fe)=>{const Ie=Q(()=>h.modesInfo.modes.find(ps=>ps.modeId===l(se).modeId)?.name||l(se).modeId);var Xe=IT(),Ze=_(Xe),ot=_(Ze),Lt=M(ot,!0),fs=p(ot),Fs=p(Ze,2);j((ps,Fn,vs)=>{S(Lt,l(Ie)),S(fs,` · ${ps??""} · ${Fn??""}–${vs??""}`),Fs.disabled=l(ee)},[()=>l(se).days.join(", ").toUpperCase(),()=>Bs(l(se).startMinute),()=>Bs(l(se).endMinute)]),$("click",Fs,()=>Oe(fe)),y(z,Xe)}),y(m,I)},im=m=>{var I=ST();y(m,I)};G(ad,m=>{(l(N)?.autoModes||[]).length>0?m(sm):m(im,-1)})}var rm=p(ad,2),kr=_(rm),ld=_(kr);{var om=m=>{var I=kT();I.value=I.__value="",y(m,I)};G(ld,m=>{h.modesInfo.modes.length===0&&m(om)})}var am=p(ld);Ve(am,17,()=>h.modesInfo.modes,m=>m.modeId,(m,I)=>{var P=mf(),z=M(P,!0),se={};j(()=>{S(z,l(I).name),se!==(se=l(I).modeId)&&(P.value=(P.__value=se)??"")}),y(m,P)}),ea(kr);var cd=p(kr,2);Ve(cd,17,()=>Fr,gn,(m,I)=>{var P=CT(),z=_(P),se=p(z,1,!0);j(fe=>S(se,fe),[()=>l(I).toUpperCase()]),kl(z,()=>g[l(I)],fe=>g[l(I)]=fe),y(m,P)});var ud=p(cd,2),dd=p(ud,2),hd=p(dd,2),fd=p(rd,2),pd=_(fd),lm=_(pd),cm=_(lm);Te(cm,{name:"globe",size:16});var um=p(pd,2),vd=_(um),dm=p(_(vd),2);Dc(dm,{get entries(){return h.browserProtection},compact:!0});var _d=p(vd,2);{var hm=m=>{var I=NT();Ve(I,21,()=>l(ye),P=>P.domain,(P,z)=>{var se=AT(),fe=_(se),Ie=_(fe),Xe=M(Ie,!0),Ze=p(Ie,2);{var ot=jt=>{var tn=TT();y(jt,tn)};G(Ze,jt=>{l(z).blocked&&jt(ot)})}var Lt=p(Ze,2);{var fs=jt=>{var tn=Ko(),Un=M(tn);j(()=>S(Un,`· ${l(z).dailyLimitMinutes??""} min/day`)),y(jt,tn)};G(Lt,jt=>{l(z).dailyLimitMinutes!=null&&jt(fs)})}var Fs=p(Lt,2);{var ps=jt=>{var tn=Ko(),Un=M(tn);j(($i,Cr)=>S(Un,`· ${$i??""}–${Cr??""}`),[()=>Bs(l(z).startMinute),()=>Bs(l(z).endMinute)]),y(jt,tn)};G(Fs,jt=>{l(z).startMinute!=null&&l(z).endMinute!=null&&jt(ps)})}var Fn=p(fe,2),vs=M(Fn);j(()=>{S(Xe,l(z).domain),vs.disabled=l(ee)}),$("click",vs,()=>it(l(z).domain)),y(P,se)}),y(m,I)};G(_d,m=>{l(ye).length>0&&m(hm)})}var md=p(_d,2),gd=_(md),yd=p(gd,2),wd=p(yd,2),bd=p(wd,2),Ed=p(bd,2),fm=_(Ed),Id=p(Ed,2),pm=p(md,2),Sd=p(_(pm),2);{var vm=m=>{var I=RT();Ve(I,20,()=>l(le),P=>P,(P,z)=>{const se=Q(()=>_s(z)),fe=Q(()=>h.customDomains.some(tn=>_s(tn)===l(se)));var Ie=xT(),Xe=_(Ie),Ze=_(Xe),ot=M(Ze,!0),Lt=p(Ze,2);let fs;var Fs=M(Lt,!0),ps=p(Xe,2),Fn=_(ps),vs=p(Fn,2),jt=_(vs);j(()=>{S(ot,z),fs=Fe(Lt,1,"small",null,fs,{"err-text":l(fe),muted:!l(fe)}),S(Fs,l(fe)?"Blocked":"Allowed"),Fn.disabled=l(ee),Vs(jt,!l(fe)),jt.disabled=l(ee)}),$("click",Fn,async()=>{await h.askConfirm(`Remove ${z}?`,"It will be forgotten and unblocked.","Remove",!0)&&await Wt(h.customDomains.filter(Un=>_s(Un)!==l(se)),h.customSites.filter(Un=>_s(Un)!==l(se)))}),$("change",jt,tn=>{const $i=tn.currentTarget.checked?h.customDomains.filter(Cr=>_s(Cr)!==l(se)):[...h.customDomains,z];Wt($i,l(le))}),y(P,Ie)}),y(m,I)},_m=m=>{var I=PT();y(m,I)};G(Sd,m=>{l(le).length>0?m(vm):m(_m,-1)})}var mm=p(Sd,2),kd=_(mm),ml=p(kd,2),gm=p(ml,2);{var ym=m=>{var I=MT();j(()=>I.disabled=l(ee)),$("click",I,async()=>{await h.askConfirm("Remove all custom sites?","Every saved site will be forgotten and unblocked.","Clear all",!0)&&await Wt([],[])}),y(m,I)};G(gm,m=>{l(le).length>0&&m(ym)})}var Cd=p(fd,2),Td=_(Cd),wm=_(Td),bm=_(wm);Te(bm,{name:"devices",size:16});var Em=p(Td,2),Ad=_(Em);{var Im=m=>{var I=$n(),P=lt(I);Ve(P,16,()=>h.coOwners,z=>z,(z,se)=>{var fe=DT(),Ie=_(fe),Xe=M(Ie,!0),Ze=p(Ie,2);j(()=>{S(Xe,se),Ze.disabled=l(ee)}),$("click",Ze,()=>Je(se)),y(z,fe)}),y(m,I)},Sm=m=>{var I=OT();y(m,I)};G(Ad,m=>{h.coOwners.length>0?m(Im):m(Sm,-1)})}var km=p(Ad,2),Nd=_(km),xd=p(Nd,2),Cm=p(Cd,2),Rd=_(Cm),Tm=_(Rd),Am=_(Tm);Te(Am,{name:"sync",size:16});var Nm=p(Rd,2),Pd=_(Nm),gl=_(Pd),yl=p(gl,2),Md=p(yl,2),Dd=p(Pd,2),Od=_(Dd);{var xm=m=>{var I=Kl(),P=M(I);j(()=>S(P,`Laptop v${h.appVersion??""}`)),y(m,I)};G(Od,m=>{h.appVersion&&m(xm)})}var Ld=p(Od,2);{var Rm=m=>{var I=Kl(),P=M(I);j(()=>S(P,`Latest v${h.latestLaptopVersion??""}`)),y(m,I)};G(Ld,m=>{h.latestLaptopVersion&&m(Rm)})}var Pm=p(Ld,2);{var Mm=m=>{var I=Ko(),P=M(I);j(z=>S(P,`Updated ${z??""}`),[()=>$a(h.diagnosticsLogs.updatedAt,h.serverNow)]),y(m,I)};G(Pm,m=>{h.diagnosticsLogs?.updatedAt&&m(Mm)})}var Fd=p(Dd,2);{var Dm=m=>{var I=LT(),P=M(I,!0);j(()=>S(P,h.diagnosticsLogs.logs)),y(m,I)},Om=m=>{var I=FT();y(m,I)};G(Fd,m=>{h.diagnosticsLogs?.logs?m(Dm):m(Om,-1)})}var Lm=p(Fd,2),Fm=p(_(Lm),2),Um=_(Fm);Dc(Um,{get entries(){return h.browserProtection}}),j(m=>{Dt.disabled=l(ee),un.disabled=l(ee),en.disabled=l(ee),dn.disabled=l(ee),Vs(Dn,!!l(N)?.allowlist?.enabled),Dn.disabled=l(ee),Vs(Yn,!!l(N)?.exemptAdmins?.enabled),Yn.disabled=l(ee),Vs(Jn,!!l(N)?.disableTaskManager?.enabled),Jn.disabled=l(ee),Y.disabled=l(ee),S(ue,l(N)?.pin?"Change PIN":"Set PIN"),It.disabled=l(ee),fl.disabled=l(ee),_l.disabled=l(ee),ed.disabled=l(ee),id.disabled=l(ee),hd.disabled=l(ee),Id.disabled=l(ee),ml.disabled=l(ee),xd.disabled=m,gl.disabled=l(ee),yl.disabled=l(ee),Md.disabled=l(ee)},[()=>l(ee)||!l(T).trim()]),$("input",cn,()=>w(H,!0)),et(cn,()=>l(i),m=>w(i,m)),$("click",Dt,Re),$("click",un,()=>te({budget:null},"budget")),$("click",en,()=>Me(15)),$("click",dn,()=>Me(30)),$("change",Dn,he),$("change",Yn,m=>te({exemptAdmins:{enabled:m.currentTarget.checked}},"exemptAdmins")),$("change",Jn,m=>te({disableTaskManager:{enabled:m.currentTarget.checked}},"disableTaskManager")),et(ne,()=>l(r),m=>w(r,m)),$("click",Y,U),$("input",Tt,()=>w(re,!0)),et(Tt,()=>l(L),m=>w(L,m)),$("click",It,Et),$("change",fl,()=>w(J,!0)),kl(fl,()=>l(o),m=>w(o,m)),$("input",pl,()=>w(J,!0)),et(pl,()=>l(a),m=>w(a,m)),$("input",vl,()=>w(J,!0)),et(vl,()=>l(c),m=>w(c,m)),$("click",_l,B),$("click",ed,()=>te({schedule:null},"schedule")),Sl(Sr,()=>l(u),m=>w(u,Sr.multiple?bl(l(u),m):m)),et(nd,()=>l(d),m=>w(d,m)),et(sd,()=>l(f),m=>w(f,m)),$("click",id,pe),Sl(kr,()=>l(v),m=>w(v,kr.multiple?bl(l(v),m):m)),et(ud,()=>l(b),m=>w(b,m)),et(dd,()=>l(A),m=>w(A,m)),$("click",hd,Ee),et(gd,()=>l(E),m=>w(E,m)),et(yd,()=>l(x),m=>w(x,m)),et(wd,()=>l(R),m=>w(R,m)),et(bd,()=>l(O),m=>w(O,m)),kl(fm,()=>l(K),m=>w(K,m)),$("click",Id,qe),et(kd,()=>l(ie),m=>w(ie,m)),$("click",ml,Zt),et(Nd,()=>l(T),m=>w(T,m)),$("click",xd,De),$("click",gl,()=>dt("fetchLogs","Fetch logs")),$("click",yl,()=>dt("checkUpdate","Check update")),$("click",Md,()=>dt("openSetup","Open setup")),y(t,Mt),pn()}Gn(["click","input","change"]);var WT=C('<p class="muted small">Waiting for laptop activity report.</p>'),$T=C('<div class="status-row"><span class="label">Overlay</span> <span class="pill bad"><span class="dot"></span>PIN Lock Wall</span></div>'),HT=C('<div class="status-row"><span class="label">Current App</span> <span class="value"> </span></div> <!> <div class="status-row"><span class="label">Session</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Updated</span> <span class="value"> </span></div>',1),VT=C('<div class="status-row"><span class="small"> </span> <span class="chip"> </span></div>'),jT=C('<span class="spacer"></span> <span> </span>',1),zT=C('<p class="muted small">Waiting for hardening report.</p>'),KT=C('<div class="status-row"><span class="label"> </span> <span><span class="dot"></span> </span></div>'),qT=C('<span class="pill warn"> </span>'),GT=C('<span class="pill on">None</span>'),YT=C('<!> <div class="status-row"><span class="label">VPN Adapters</span> <!></div>',1),QT=C('<button class="mini">View tabs</button>'),JT=C('<div class="status-row"><span class="label">URL</span> <span class="value mono small"> </span></div>'),XT=C('<div class="card col-6"><div class="card-head"><h2><!> Browser now</h2> <span class="count"> </span> <span><span class="dot"></span> </span> <span class="spacer"></span> <!></div> <div class="card-body compact"><div class="status-row"><span class="label">Browser</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Active Tab</span> <span class="value"> </span></div> <!></div></div>'),ZT=C('<p class="muted small">No site activity recorded today.</p>'),eA=C('<div class="status-row"><span class="mono small"> </span> <span class="chip"> </span></div>'),tA=C('<span class="pill info"> </span>'),nA=C('<img alt="Laptop screen snapshot" style="width: 100%; border-radius: 8px; border: 1px solid var(--line);"/> <div class="row" style="margin-top: 8px;"><span class="muted small"> </span> <!> <span class="spacer"></span> <button class="mini ghost danger">Clear</button></div>',1),sA=C('<p class="err-text small" style="margin: 0;"> </p>'),iA=C('<p class="muted small" style="margin: 0;">Opt-in snapshot on demand. Click Capture Screen to request one.</p>'),rA=C('<p class="muted small">No DNS queries logged yet.</p>'),oA=C('<br/><span class="faint small"> </span>',1),aA=C('<div class="status-row"><span><span class="mono small"> </span> <!></span> <span><span class="dot"></span> </span></div>'),lA=C("<button> </button>"),cA=Bt('<rect rx="2" fill="var(--accent)"><title> </title></rect>'),uA=C('<p class="muted small" style="margin: 0;">No activity recorded in this window.</p>'),dA=C('<span class="mono faint small"> </span>'),hA=C('<div class="status-row"><span style="text-align: left;"><b> </b> <!> <br/> <span class="faint small"> </span></span> <span class="chip"> </span></div>'),fA=C('<div style="max-height: 360px; overflow: auto;"></div>'),pA=C('<div class="overview-grid"><div class="card col-4"><div class="card-head"><h2><!> Now on laptop</h2> <span class="spacer"></span> <span><span class="dot"></span> </span></div> <div class="card-body compact"><!></div></div> <div class="card col-4"><div class="card-head"><h2><!> This week</h2> <span class="spacer"></span> <span class="faint small"> </span></div> <div class="card-body compact"><div class="status-row"><span class="label">Total Time</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Tamper Events</span> <span class="value"> </span></div> <!></div></div> <div class="card col-4"><div class="card-head"><h2><!> Hardening</h2> <!></div> <div class="card-body compact"><!></div></div> <!> <div><div class="card-head"><h2><!> Today by site</h2></div> <div class="card-body compact"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> Screen snapshot</h2> <span class="spacer"></span> <button class="mini primary">Capture Screen</button></div> <div class="card-body"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> DNS Query Log</h2> <span class="count"> </span></div> <div class="card-body compact" style="max-height: 290px; overflow: auto;"><!></div></div> <div class="card col-12"><div class="card-head"><h2><!> History</h2> <span class="spacer"></span> <!></div> <div class="card-body"><div class="muted small" style="margin-bottom: 6px;"> </div> <svg viewBox="0 0 320 76" style="width: 100%; max-height: 92px; display: block; margin-bottom: 14px;"></svg> <!></div></div></div>');function vA(t,e){fn(e,!0);let n=V("today"),s=V(null),i=V(null);ri(()=>{const D=h.diagnosticsSnapshot,W=h.e2eePrivateKey;if(!D){w(s,null),w(i,null);return}let ne=!1;return Hk(D,W).then(Y=>{ne||(w(s,Y.imageBase64,!0),w(i,Y.error||(Y.encrypted?"Decrypted with X25519 E2EE":null),!0))}),()=>{ne=!0}});let r=Q(()=>j_(h.activity?.updatedAt,h.serverNow)),o=Q(()=>!h.browser?.updatedAt||h.serverNow-h.browser.updatedAt>3e5),a=Q(()=>{const D=h.browser?.domainsToday;return!D||typeof D!="object"?[]:Object.entries(D).map(([W,ne])=>({domain:ul(W)||W,ms:Number(ne)||0})).sort((W,ne)=>ne.ms-W.ms).slice(0,15)}),c=Q(()=>Fk(h.serverNow)),u=Q(()=>h.history.filter(D=>D.startedAt>=l(c))),d=Q(()=>l(u).reduce((D,W)=>D+Math.max(0,(W.endedAt||0)-W.startedAt),0)),f=Q(()=>{const D={};for(const W of l(u)){const ne=W.appLabel||W.appKey||"?";D[ne]=(D[ne]||0)+Math.max(0,(W.endedAt||0)-W.startedAt)}return Object.entries(D).sort((W,ne)=>ne[1]-W[1]).slice(0,4)}),v=Q(()=>h.tamperEvents.filter(D=>(D.createdAt||0)>=l(c)).length),g=Q(()=>{const D=new Date(h.serverNow).setHours(0,0,0,0),W=l(n)==="today"?D:l(n)==="7d"?h.serverNow-7*864e5:h.serverNow-30*864e5;return h.history.filter(ne=>ne.startedAt>=W)}),b=Q(()=>l(n)==="30d"?30:7),A=Q(()=>{const D=new Date(h.serverNow);D.setHours(0,0,0,0);const W=[];for(let ne=l(b)-1;ne>=0;ne--){const Y=D.getTime()-ne*864e5,ue=Y+864e5,Ue=Math.round(h.history.filter(oe=>oe.startedAt>=Y&&oe.startedAt<ue).reduce((oe,we)=>oe+Math.max(0,(we.endedAt||0)-we.startedAt),0)/6e4);W.push({label:new Date(Y).toLocaleDateString(void 0,{month:"numeric",day:"numeric"}),mins:Ue})}return W}),E=Q(()=>Math.max(1,...l(A).map(D=>D.mins)));async function x(){const D=h.activeDeviceId,W=h.user?.uid;!D||!W||await h.runBusy("captureSnapshot",async()=>{await h.ensureE2eeKey(D),await Li(D,W,"captureSnapshot"),h.toast("Screen capture requested.","ok")})}async function R(){const D=h.activeDeviceId;D&&await h.runBusy("clearSnapshot",async()=>{await aC(D),h.toast("Snapshot cleared.","ok")})}function O(){const D=h.browser?.tabs||[];if(!D.length){h.toast("No open tabs reported.");return}const W=D.map((ne,Y)=>`${Y+1}. ${ne.title||"(untitled)"}${ne.url?`
   ${ne.url}`:""}`).join(`

`);h.showHtmlInfo(`Open browser tabs (${D.length})`,W)}var K=pA(),k=_(K),L=_(k),ie=_(L),T=_(ie);Te(T,{name:"clock",size:16});var Z=p(ie,4);let H;var J=p(_(Z),1,!0),re=p(L,2),ee=_(re);{var N=D=>{var W=WT();y(D,W)},F=D=>{var W=HT(),ne=lt(W),Y=p(_(ne),2),ue=M(Y,!0),Ue=p(ne,2);{var oe=It=>{var He=$T();y(It,He)};G(Ue,It=>{h.activity.overlayState==="locked"&&It(oe)})}var we=p(Ue,2),ke=p(_(we),2),Pe=M(ke,!0),Ge=p(we,2),Ot=p(_(Ge),2),Tt=M(Ot,!0);j((It,He)=>{S(ue,h.activity.appLabel),S(Pe,It),S(Tt,He)},[()=>h.activity.appStartedAt?ys(Math.max(0,h.serverNow-h.activity.appStartedAt)):"—",()=>$a(h.activity.updatedAt,h.serverNow)||"—"]),y(D,W)};G(ee,D=>{h.activity?.appLabel?D(F,-1):D(N)})}var ce=p(k,2),X=_(ce),le=_(X),ye=_(le);Te(ye,{name:"activity",size:16});var te=p(le,4),de=M(te),be=p(X,2),Re=_(be),Me=p(_(Re),2),he=M(Me,!0),U=p(Re,2),B=p(_(U),2),pe=M(B,!0),Ce=p(U,2);Ve(Ce,17,()=>l(f),gn,(D,W)=>{let ne=Ci(()=>Qr(l(W),2)),Y=()=>l(ne)[0],ue=()=>l(ne)[1];var Ue=VT(),oe=_(Ue),we=M(oe,!0),ke=p(oe,2),Pe=M(ke,!0);j(Ge=>{S(we,Y()),S(Pe,Ge)},[()=>ys(ue())]),y(D,Ue)});var Ee=p(ce,2),Oe=_(Ee),qe=_(Oe),it=_(qe);Te(it,{name:"shield",size:16});var rt=p(qe,2);{var Et=D=>{var W=jT(),ne=p(lt(W),2);let Y;var ue=M(ne);j(()=>{Y=Fe(ne,1,"pill",null,Y,{on:h.diagnosticsHardening.score>=80,warn:h.diagnosticsHardening.score>=50&&h.diagnosticsHardening.score<80,bad:h.diagnosticsHardening.score<50}),S(ue,`${h.diagnosticsHardening.score??""} / 100`)}),y(D,W)};G(rt,D=>{h.diagnosticsHardening?.score!=null&&D(Et)})}var _t=p(Oe,2),Ct=_(_t);{var Wt=D=>{var W=zT();y(D,W)},Zt=D=>{const W=Q(()=>h.diagnosticsHardening);var ne=YT(),Y=lt(ne);Ve(Y,17,()=>[["BitLocker",l(W).bitlocker],["Secure Boot",l(W).secureBoot],["UAC",l(W).uacEnabled],["Standard Account",l(W).standardAccount]],gn,(ke,Pe)=>{let Ge=Ci(()=>Qr(l(Pe),2)),Ot=()=>l(Ge)[0],Tt=()=>l(Ge)[1];var It=KT(),He=_(It),St=M(He,!0),Ln=p(He,2);let Ls;var vi=p(_(Ln),1,!0);j(()=>{S(St,Ot()),Ls=Fe(Ln,1,"pill",null,Ls,{on:Tt()===!0,warn:Tt()===!1}),S(vi,Tt()===!0?"Enabled":Tt()===!1?"Off":"—")}),y(ke,It)});var ue=p(Y,2),Ue=p(_(ue),2);{var oe=ke=>{var Pe=qT(),Ge=M(Pe,!0);j(Ot=>S(Ge,Ot),[()=>l(W).vpnAdapters.join(", ")]),y(ke,Pe)},we=ke=>{var Pe=GT();y(ke,Pe)};G(Ue,ke=>{l(W).vpnAdapters.length>0?ke(oe):ke(we,-1)})}y(D,ne)};G(Ct,D=>{h.diagnosticsHardening?D(Zt,-1):D(Wt)})}var De=p(Ee,2);{var Je=D=>{var W=XT(),ne=_(W),Y=_(ne),ue=_(Y);Te(ue,{name:"globe",size:16});var Ue=p(Y,2),oe=M(Ue,!0),we=p(Ue,2);let ke;var Pe=p(_(we),1,!0),Ge=p(we,4);{var Ot=hs=>{var _i=QT();$("click",_i,O),y(hs,_i)};G(Ge,hs=>{(h.browser.tabs?.length??0)>0&&hs(Ot)})}var Tt=p(ne,2),It=_(Tt),He=p(_(It),2),St=M(He,!0),Ln=p(It,2),Ls=p(_(Ln),2),vi=M(Ls,!0),Fo=p(Ln,2);{var dl=hs=>{var _i=JT(),hl=p(_(_i),2),Uo=M(hl,!0);j(()=>S(Uo,h.browser.activeUrl)),y(hs,_i)};G(Fo,hs=>{h.browser.activeUrl&&hs(dl)})}j(()=>{S(oe,h.browser.tabCount??h.browser.tabs?.length??0),ke=Fe(we,1,"pill",null,ke,{on:!l(o),warn:l(o)}),S(Pe,l(o)?"stale":"live"),S(St,h.browser.label||h.browser.browser||"—"),S(vi,h.browser.activeTab||"—")}),y(D,W)};G(De,D=>{h.browser&&D(Je)})}var dt=p(De,2);let Mt;var qt=_(dt),$t=_(qt),mt=_($t);Te(mt,{name:"globe",size:16});var gt=p(qt,2),Ht=_(gt);{var vn=D=>{var W=ZT();y(D,W)},yt=D=>{var W=$n(),ne=lt(W);Ve(ne,17,()=>l(a),Y=>Y.domain,(Y,ue)=>{var Ue=eA(),oe=_(Ue),we=M(oe,!0),ke=p(oe,2),Pe=M(ke,!0);j(Ge=>{S(we,l(ue).domain),S(Pe,Ge)},[()=>ys(l(ue).ms)]),y(Y,Ue)}),y(D,W)};G(Ht,D=>{l(a).length===0?D(vn):D(yt,-1)})}var ae=p(dt,2),Se=_(ae),Le=_(Se),_n=_(Le);Te(_n,{name:"devices",size:16});var Vt=p(Le,4),In=p(Se,2),Gt=_(In);{var cn=D=>{var W=nA(),ne=lt(W),Y=p(ne,2),ue=_(Y),Ue=M(ue,!0),oe=p(ue,2);{var we=Pe=>{var Ge=tA(),Ot=M(Ge,!0);j(()=>S(Ot,l(i))),y(Pe,Ge)};G(oe,Pe=>{l(i)&&Pe(we)})}var ke=p(oe,4);j(Pe=>{yn(ne,"src",`data:image/jpeg;base64,${l(s)??""}`),S(Ue,Pe)},[()=>h.diagnosticsSnapshot?.capturedAt?`Captured ${$a(h.diagnosticsSnapshot.capturedAt,h.serverNow)}`:""]),$("click",ke,R),y(D,W)},Dt=D=>{var W=sA(),ne=M(W,!0);j(()=>S(ne,l(i))),y(D,W)},un=D=>{var W=iA();y(D,W)};G(Gt,D=>{l(s)?D(cn):l(i)?D(Dt,1):D(un,-1)})}var en=p(ae,2),dn=_(en),mn=_(dn),wt=_(mn);Te(wt,{name:"globe",size:16});var Yt=p(mn,2),Mn=M(Yt,!0),Sn=p(dn,2),kn=_(Sn);{var Rs=D=>{var W=rA();y(D,W)},Ps=D=>{var W=$n(),ne=lt(W);Ve(ne,17,()=>h.diagnosticsDnsQueries,Y=>Y.id,(Y,ue)=>{var Ue=aA(),oe=_(Ue),we=_(oe),ke=M(we,!0),Pe=p(we,2);{var Ge=He=>{var St=oA(),Ln=p(lt(St)),Ls=M(Ln,!0);j(vi=>S(Ls,vi),[()=>new Date(l(ue).timestamp).toLocaleTimeString()]),y(He,St)};G(Pe,He=>{l(ue).timestamp&&He(Ge)})}var Ot=p(oe,2);let Tt;var It=p(_(Ot),1,!0);j(()=>{S(ke,l(ue).domain),Tt=Fe(Ot,1,"pill",null,Tt,{bad:l(ue).blocked,on:!l(ue).blocked}),S(It,l(ue).blocked?"Blocked":"Allowed")}),y(Y,Ue)}),y(D,W)};G(kn,D=>{h.diagnosticsDnsQueries.length===0?D(Rs):D(Ps,-1)})}var us=p(en,2),Dn=_(us),Cn=_(Dn),ds=_(Cn);Te(ds,{name:"activity",size:16});var Yn=p(Cn,4);Ve(Yn,16,()=>["today","7d","30d"],gn,(D,W)=>{var ne=lA();let Y;var ue=M(ne,!0);j(Ue=>{Y=Fe(ne,1,"mini",null,Y,{primary:l(n)===W,ghost:l(n)!==W}),S(ue,Ue)},[()=>W==="today"?"Today":W.toUpperCase()]),$("click",ne,()=>w(n,W,!0)),y(D,ne)});var Ms=p(Dn,2),Qn=_(Ms),Jn=M(Qn),On=p(Qn,2);Ve(On,21,()=>l(A),gn,(D,W,ne)=>{const Y=Q(()=>Math.floor(310/l(b))),ue=Q(()=>Math.max(1,Math.floor(l(Y)*.2))),Ue=Q(()=>Math.max(2,Math.round(l(W).mins/l(E)*54)));var oe=cA(),we=_(oe),ke=M(we);j(Pe=>{yn(oe,"x",5+ne*l(Y)),yn(oe,"y",58-l(Ue)),yn(oe,"width",Pe),yn(oe,"height",l(Ue)),S(ke,`${l(W).label??""}: ${l(W).mins??""} min`)},[()=>Math.max(2,l(Y)-l(ue))]),y(D,oe)});var Ds=p(On,2);{var Os=D=>{var W=uA();y(D,W)},pi=D=>{var W=fA();Ve(W,21,()=>l(g).slice(0,100),ne=>ne.id,(ne,Y)=>{var ue=hA(),Ue=_(ue),oe=_(Ue),we=M(oe,!0),ke=p(oe,2);{var Pe=He=>{var St=dA(),Ln=M(St,!0);j(()=>S(Ln,l(Y).url)),y(He,St)};G(ke,He=>{l(Y).url&&He(Pe)})}var Ge=p(ke,4),Ot=M(Ge,!0),Tt=p(Ue,2),It=M(Tt,!0);j((He,St)=>{S(we,l(Y).title||l(Y).appLabel||l(Y).appKey||"(activity)"),S(Ot,He),S(It,St)},[()=>l(Y).startedAt?new Date(l(Y).startedAt).toLocaleString():"",()=>ys(Math.max(0,(l(Y).endedAt||0)-l(Y).startedAt))]),y(ne,ue)}),y(D,W)};G(Ds,D=>{l(g).length===0?D(Os):D(pi,-1)})}j((D,W)=>{H=Fe(Z,1,"pill",null,H,{on:l(r)==="live",warn:l(r)==="delayed"}),S(J,l(r)),S(de,`since ${D??""}`),S(he,W),S(pe,l(v)),Mt=Fe(dt,1,"card",null,Mt,{"col-6":!!h.browser,"col-12":!h.browser}),Vt.disabled=!!h.busyAction,S(Mn,h.diagnosticsDnsQueries.length),S(Jn,`Daily screen time (${l(b)??""}d)`)},[()=>new Date(l(c)).toLocaleDateString(),()=>ys(l(d))]),$("click",Vt,x),y(t,K),pn()}Gn(["click"]);var _A=C('<p class="muted small" style="margin: 0;">No pending unlock requests.</p>'),mA=C('<div class="small" style="font-style: italic; margin-top: 4px;"> </div>'),gA=C('<div><div class="row" style="align-items: flex-start;"><span class="app-tile"> </span> <div><b> </b> <div class="muted small"> <!></div> <!></div></div> <div class="row" style="margin-top: 10px;"><button class="mini">One visit</button> <button class="mini">15 min</button> <button class="mini">30 min</button> <button class="mini ghost danger">Deny</button></div></div>'),yA=C('<span class="faint small"> </span>'),wA=C('<div class="status-row" style="padding: 5px 0;"><span class="small"> </span> <!></div>'),gf=C('<div class="faint small" style="margin: 12px 0 4px;">Recent messages</div> <!>',1),bA=C('<div class="status-row" style="padding: 5px 0;"><span class="small"> </span></div>'),EA=C('<p class="muted small" style="margin: 0;">No tamper or protection events reported.</p>'),IA=C('<div><div class="row" style="margin-bottom: 4px;"><span> </span> <span class="faint small"> </span></div> <div class="small"> </div></div>'),SA=C('<div class="overview-grid"><div class="card col-6"><div class="card-head"><h2><!> Pending unlock requests</h2> <span class="count"> </span></div> <div class="card-body"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> Message to laptop</h2></div> <div class="card-body"><div class="row"><input maxlength="500" placeholder="Shown as a toast on the laptop screen…" style="flex: 1;"/> <button class="primary">Send</button></div> <!></div></div> <div class="card col-12"><div class="card-head"><h2><!> Protection &amp; tamper events</h2> <span class="count"> </span></div> <div class="card-body"><!></div></div></div>');function kA(t,e){fn(e,!0);let n=V("");async function s(de,be){const Re=h.activeDeviceId,Me=h.user?.uid;!Re||!Me||await h.runBusy("unlock",async()=>{await Zk(Re,Me,de,be),h.toast("Unlock response sent.","ok")})}async function i(){const de=h.activeDeviceId,be=h.user?.uid;if(!de||!be)return;const Re=l(n).trim();Re&&await h.runBusy("sendMessage",async()=>{await nC(de,be,Re),h.rememberMessage(de,Re),w(n,""),h.toast("Message sent to laptop.","ok")})}var r=SA(),o=_(r),a=_(o),c=_(a),u=_(c);Te(u,{name:"apps",size:16});var d=p(c,2),f=M(d,!0),v=p(a,2),g=_(v);{var b=de=>{var be=_A();y(de,be)},A=de=>{var be=$n(),Re=lt(be);Ve(Re,17,()=>h.pendingUnlocks,Me=>Me.requestId,(Me,he)=>{const U=Q(()=>!!(l(he).expiresAt&&l(he).expiresAt-h.serverNow<12e4));var B=gA();let pe;var Ce=_(B),Ee=_(Ce),Oe=M(Ee,!0),qe=p(Ee,2),it=_(qe),rt=M(it,!0),Et=p(it,2),_t=_(Et),Ct=p(_t);{var Wt=mt=>{var gt=Zo();j(Ht=>S(gt,`· expires in ${Ht??""}`),[()=>ys(Math.max(0,l(he).expiresAt-h.serverNow))]),y(mt,gt)};G(Ct,mt=>{l(he).expiresAt&&mt(Wt)})}var Zt=p(Et,2);{var De=mt=>{var gt=mA(),Ht=M(gt);j(()=>S(Ht,`Note: ${l(he).note??""}`)),y(mt,gt)};G(Zt,mt=>{l(he).note&&mt(De)})}var Je=p(Ce,2),dt=_(Je),Mt=p(dt,2),qt=p(Mt,2),$t=p(qt,2);j((mt,gt)=>{pe=Fe(B,1,"reqrow",null,pe,{critical:l(U)}),S(Oe,mt),S(rt,l(he).label||l(he).packageName),S(_t,`${(l(he).reason||"")??""} · requested ${gt??""} `)},[()=>(l(he).label||"?").charAt(0).toUpperCase(),()=>$a(l(he).createdAt,h.serverNow)]),$("click",dt,()=>s(l(he).requestId,"approveOneVisit")),$("click",Mt,()=>s(l(he).requestId,"approve15")),$("click",qt,()=>s(l(he).requestId,"approve30")),$("click",$t,()=>s(l(he).requestId,"deny")),y(Me,B)}),y(de,be)};G(g,de=>{h.pendingUnlocks.length===0?de(b):de(A,-1)})}var E=p(o,2),x=_(E),R=_(x),O=_(R);Te(O,{name:"devices",size:16});var K=p(x,2),k=_(K),L=_(k),ie=p(L,2),T=p(k,2);{var Z=de=>{var be=gf(),Re=p(lt(be),2);Ve(Re,17,()=>h.liveMessages.slice(0,10),Me=>Me.messageId,(Me,he)=>{var U=wA(),B=_(U),pe=M(B,!0),Ce=p(B,2);{var Ee=Oe=>{var qe=yA(),it=M(qe,!0);j(rt=>S(it,rt),[()=>new Date(l(he).createdAt).toLocaleTimeString()]),y(Oe,qe)};G(Ce,Oe=>{l(he).createdAt&&Oe(Ee)})}j(()=>S(pe,l(he).text)),y(Me,U)}),y(de,be)},H=de=>{var be=gf(),Re=p(lt(be),2);Ve(Re,17,()=>h.recentMessages,gn,(Me,he)=>{var U=bA(),B=_(U),pe=M(B,!0);j(()=>S(pe,l(he))),y(Me,U)}),y(de,be)};G(T,de=>{h.liveMessages.length>0?de(Z):h.recentMessages.length>0&&de(H,1)})}var J=p(E,2),re=_(J),ee=_(re),N=_(ee);Te(N,{name:"warning",size:16});var F=p(ee,2),ce=M(F,!0),X=p(re,2),le=_(X);{var ye=de=>{var be=EA();y(de,be)},te=de=>{var be=$n(),Re=lt(be);Ve(Re,17,()=>h.tamperEvents,Me=>Me.id,(Me,he)=>{const U=Q(()=>/disabled|risky|killed|tamper/i.test(l(he).type));var B=IA();let pe;var Ce=_(B),Ee=_(Ce);let Oe;var qe=M(Ee,!0),it=p(Ee,2),rt=M(it,!0),Et=p(Ce,2),_t=M(Et,!0);j(Ct=>{pe=Fe(B,1,"reqrow",null,pe,{critical:l(U)}),Oe=Fe(Ee,1,"pill",null,Oe,{bad:l(U),warn:!l(U)}),S(qe,l(he).type),S(rt,Ct),S(_t,l(he).message||"")},[()=>l(he).createdAt?new Date(l(he).createdAt).toLocaleString():""]),y(Me,B)}),y(de,be)};G(le,de=>{h.tamperEvents.length===0?de(ye):de(te,-1)})}j(de=>{S(f,h.pendingUnlocks.length),ie.disabled=de,S(ce,h.tamperEvents.length)},[()=>!!h.busyAction||!l(n).trim()]),$("keydown",L,de=>de.key==="Enter"&&i()),et(L,()=>l(n),de=>w(n,de)),$("click",ie,i),y(t,r),pn()}Gn(["click","keydown"]);var CA=C('<span class="badge svelte-146pixd"> </span>'),TA=C('<button role="tab"><!> <!></button>'),AA=C('<div class="status-row"><span class="label">Pipeline Latency</span> <span class="chip"> <!></span></div>'),NA=C('<div class="status-row"><span class="label">Last Policy Apply</span> <span class="small"> </span></div>'),xA=C('<div class="status-row"><span class="label">Sync Error</span> <span class="err-text small"> </span></div>'),RA=C('<div class="status-row"><span class="label">Last Applied</span> <span class="small"> </span></div>'),PA=C('<div style="margin-top: 10px;"><button class="danger mini">Repair synchronized control</button></div>'),MA=C('<div style="padding: 8px 0; border-bottom: 1px dashed var(--highest);"><div class="label" style="color: var(--muted); font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">Browser Protection</div> <!></div>'),DA=C('<div class="overview-grid"><div class="card col-4"><div class="card-head"><h2><!> Synchronization</h2> <span class="spacer"></span> <button class="mini">Write test</button></div> <div class="card-body compact"><div class="status-row"><span class="label">Status</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Connection</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">WebSocket</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Protocol</span> <span class="value mono small"> </span></div> <!> <!> <!> <!> <!></div></div> <div class="card col-4"><div class="card-head"><h2><!> Device status</h2> <span class="spacer"></span> <button class="mini">Open setup</button></div> <div class="card-body compact"><div class="status-row"><span class="label">Online</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Agent Version</span> <span class="chip"> </span></div> <div class="status-row"><span class="label">Enforcement</span> <span class="mono small"> </span></div> <div class="status-row"><span class="label">Health</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Active Mode</span> <span class="value"> </span></div></div></div> <div class="card col-4"><div class="card-head"><h2><!> Protection health</h2></div> <div class="card-body compact"><div class="status-row"><span class="label">Parent PIN</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Safe Mode</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Allowlist</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Browser Extension</span> <span><span class="dot"></span> </span></div> <!> <div class="status-row"><span class="label">Foreground</span> <span class="mono small"> </span></div> <div class="status-row"><span class="label">Pending Unlocks</span> <span class="count"> </span></div></div></div> <div class="col-12"><!></div></div>'),OA=C('<!> <div class="tab-bar" role="tablist" aria-label="Device console sections"></div> <!>',1);function LA(t,e){fn(e,!0);let n=V("overview"),s=Q(()=>Ik[h.syncState]||"Synchronized"),i=Q(()=>h.syncState==="APPLIED"||h.syncState==="IDLE"&&h.syncFreshness==="live"?"on":h.syncState==="FAILED"||h.syncState==="TV_UPDATE_REQUIRED"?"bad":"warn");async function r(){const R=h.activeDeviceId,O=h.user?.uid;!R||!O||!await h.askConfirm("Repair synchronized control?","Rebuilds control/v2 from the legacy policy nodes.","Repair",!0)||await h.runBusy("repairControl",async()=>{const k=await lC(R,O);k.ok?(h.noteWritten(k.revisionId),h.toast("Control repaired from legacy nodes.","ok")):h.toast(k.error||"Repair failed.","err")})}async function o(){const R=h.activeDeviceId,O=h.user?.uid;!R||!O||await h.runBusy("writeTest",async()=>{const K=await Si(R,O,{},"migration","writeTest");K.ok?(h.noteWritten(K.revisionId),h.toast(`Write test sent (${K.revisionId?.slice(0,8)}…) — waiting for laptop…`,"ok")):h.toast(K.error||"Write test failed.","err")})}async function a(){const R=h.activeDeviceId,O=h.user?.uid;!R||!O||await h.runBusy("openSetup",async()=>{await Li(R,O,"openSetup"),h.toast("Setup request sent to laptop.","ok")})}var c=OA(),u=lt(c);qC(u,{});var d=p(u,2);Ve(d,20,()=>[["overview","Overview","devices"],["apps","Apps","apps"],["modes","Modes","modes"],["rules","Rules","rules"],["activity","Activity","activity"],["events","Events","warning"]],gn,(R,O)=>{let K=Ci(()=>Qr(O,3)),k=()=>l(K)[0],L=()=>l(K)[1],ie=()=>l(K)[2];var T=TA();let Z;var H=_(T);Te(H,{get name(){return ie()},size:15});var J=p(H),re=p(J);{var ee=N=>{var F=CA(),ce=M(F,!0);j(()=>S(ce,h.pendingUnlocks.length)),y(N,F)};G(re,N=>{k()==="events"&&h.pendingUnlocks.length>0&&N(ee)})}j(()=>{yn(T,"aria-selected",l(n)===k()),Z=Fe(T,1,"tab-btn",null,Z,{active:l(n)===k()}),S(J,` ${L()??""} `)}),$("click",T,()=>w(n,k(),!0)),y(R,T)});var f=p(d,2);{var v=R=>{var O=DA(),K=_(O),k=_(K),L=_(k),ie=_(L);Te(ie,{name:"sync",size:16});var T=p(L,4),Z=p(k,2),H=_(Z),J=p(_(H),2);let re;var ee=p(_(J),1,!0),N=p(H,2),F=p(_(N),2);let ce;var X=p(_(F),1,!0),le=p(N,2),ye=p(_(le),2);let te;var de=p(_(ye),1,!0),be=p(le,2),Re=p(_(be),2),Me=M(Re,!0),he=p(be,2);{var U=oe=>{var we=AA(),ke=p(_(we),2),Pe=_(ke),Ge=p(Pe);{var Ot=He=>{var St=Zo("(fast)");y(He,St)},Tt=He=>{var St=Zo("(normal)");y(He,St)},It=He=>{var St=Zo("(slow)");y(He,St)};G(Ge,He=>{h.syncRuntime.pipelineLatencyMs<2e3?He(Ot):h.syncRuntime.pipelineLatencyMs<6e3?He(Tt,1):He(It,-1)})}j(()=>S(Pe,`${h.syncRuntime.pipelineLatencyMs??""} ms `)),y(oe,we)};G(he,oe=>{h.syncRuntime?.pipelineLatencyMs!=null&&oe(U)})}var B=p(he,2);{var pe=oe=>{var we=NA(),ke=p(_(we),2),Pe=M(ke,!0);j(Ge=>S(Pe,Ge),[()=>new Date(h.syncRuntime.lastPolicyAppliedAt).toLocaleTimeString()]),y(oe,we)};G(B,oe=>{h.syncRuntime?.lastPolicyAppliedAt&&oe(pe)})}var Ce=p(B,2);{var Ee=oe=>{var we=xA(),ke=p(_(we),2),Pe=M(ke,!0);j(()=>S(Pe,h.syncRuntime.lastError)),y(oe,we)};G(Ce,oe=>{h.syncRuntime?.lastError&&oe(Ee)})}var Oe=p(Ce,2);{var qe=oe=>{var we=RA(),ke=p(_(we),2),Pe=M(ke,!0);j(Ge=>S(Pe,Ge),[()=>new Date(h.syncApplied.appliedAt).toLocaleTimeString()]),y(oe,we)};G(Oe,oe=>{h.syncApplied?.appliedAt&&oe(qe)})}var it=p(Oe,2);{var rt=oe=>{var we=PA(),ke=M(we);$("click",ke,r),y(oe,we)};G(it,oe=>{h.availability==="invalid"&&oe(rt)})}var Et=p(K,2),_t=_(Et),Ct=_(_t),Wt=_(Ct);Te(Wt,{name:"devices",size:16});var Zt=p(Ct,4),De=p(_t,2),Je=_(De),dt=p(_(Je),2);let Mt;var qt=p(_(dt),1,!0),$t=p(Je,2),mt=p(_($t),2),gt=M(mt,!0),Ht=p($t,2),vn=p(_(Ht),2),yt=M(vn,!0),ae=p(Ht,2),Se=p(_(ae),2);let Le;var _n=p(_(Se)),Vt=p(ae,2),In=p(_(Vt),2),Gt=M(In,!0),cn=p(Et,2),Dt=_(cn),un=_(Dt),en=_(un);Te(en,{name:"shield",size:16});var dn=p(Dt,2),mn=_(dn),wt=p(_(mn),2);let Yt;var Mn=p(_(wt),1,!0),Sn=p(mn,2),kn=p(_(Sn),2);let Rs;var Ps=p(_(kn)),us=p(Sn,2),Dn=p(_(us),2);let Cn;var ds=p(_(Dn),1,!0),Yn=p(us,2),Ms=p(_(Yn),2);let Qn;var Jn=p(_(Ms)),On=p(Yn,2);{var Ds=oe=>{var we=MA(),ke=p(_(we),2);Dc(ke,{get entries(){return h.browserProtection},compact:!0}),y(oe,we)};G(On,oe=>{h.browserProtection.length>0&&oe(Ds)})}var Os=p(On,2),pi=p(_(Os),2),D=M(pi,!0),W=p(Os,2),ne=p(_(W),2),Y=M(ne,!0),ue=p(cn,2),Ue=_(ue);pf(Ue,{}),j((oe,we,ke)=>{T.disabled=!!h.busyAction,re=Fe(J,1,"pill",null,re,{on:l(i)==="on",warn:l(i)==="warn",bad:l(i)==="bad"}),S(ee,l(s)),ce=Fe(F,1,"pill",null,ce,{on:h.syncFreshness==="live",warn:h.syncFreshness==="delayed"}),S(X,h.syncFreshness),te=Fe(ye,1,"pill",null,te,{on:h.connected,bad:!h.connected}),S(de,h.connected?"Live":"Disconnected"),S(Me,h.protocolVersion>=Be.SYNC_PROTOCOL_VERSION?"V2":`v${h.protocolVersion||0}`),Zt.disabled=!!h.busyAction,Mt=Fe(dt,1,"pill",null,Mt,{on:!!h.activeSummary?.online}),S(qt,h.activeSummary?.online?"Online":"Offline"),S(gt,h.appVersion?`v${h.appVersion}`:"—"),S(yt,h.activeSummary?.enforcementMode||"—"),Le=Fe(Se,1,"pill",null,Le,{on:h.activeSummary?.protectionHealthy===!0,warn:h.activeSummary?.protectionHealthy===!1}),S(_n,` ${h.activeSummary?.protectionHealthy===!0?"Healthy":h.activeSummary?.protectionHealthy===!1?"Needs setup":"—"}`),S(Gt,h.modesInfo.activeName||"Normal policy"),Yt=Fe(wt,1,"pill",null,Yt,{on:oe,warn:!h.snapshot?.pin}),S(Mn,h.snapshot?.pin?"Configured":"Missing"),Rs=Fe(kn,1,"pill",null,Rs,{warn:we,on:!(h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow)}),S(Ps,` ${h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow?"Paused":"Off"}`),Cn=Fe(Dn,1,"pill",null,Cn,{info:ke}),S(ds,h.snapshot?.allowlist?.enabled?"On":"Off"),Qn=Fe(Ms,1,"pill",null,Qn,{on:h.security?.browserExtensionConnected===!0,warn:h.security?.browserExtensionConnected!==!0}),S(Jn,` ${h.security?.browserExtensionConnected===!0?"Connected":"Not Installed"}`),S(D,h.security?.lastForegroundPackage||"—"),S(Y,h.pendingUnlocks.length)},[()=>!!h.snapshot?.pin,()=>!!(h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow),()=>!!h.snapshot?.allowlist?.enabled]),$("click",T,o),$("click",Zt,a),y(R,O)},g=R=>{pf(R,{})},b=R=>{uT(R,{})},A=R=>{BT(R,{})},E=R=>{vA(R,{})},x=R=>{kA(R,{})};G(f,R=>{l(n)==="overview"?R(v):l(n)==="apps"?R(g,1):l(n)==="modes"?R(b,2):l(n)==="rules"?R(A,3):l(n)==="activity"?R(E,4):l(n)==="events"&&R(x,5)})}y(t,c),pn()}Gn(["click"]);var FA=C('<p class="muted small" style="margin: 0 0 14px; white-space: pre-wrap;"> </p>'),UA=C('<label for="gp-modal-input"> </label>'),BA=C('<div class="field"><!> <input id="gp-modal-input"/></div>'),WA=C('<p class="err-text small" style="margin: -6px 0 12px;" role="alert"> </p>'),$A=C('<button class="ghost"> </button>'),HA=C('<div class="backdrop svelte-1bxxaoh" role="dialog" aria-modal="true" aria-labelledby="gp-modal-title"><div class="box svelte-1bxxaoh"><h3 id="gp-modal-title" class="svelte-1bxxaoh"> </h3> <!> <!> <!> <div class="row" style="justify-content: flex-end;"><!> <button> </button></div></div></div>');function VA(t,e){fn(e,!0);let n=V(""),s=V("");ri(()=>{h.modal&&(w(n,h.modal.initialValue??"",!0),w(s,""))});function i(){const d=h.modal;if(d)if(d.input){if(d.validate){const f=d.validate(l(n));if(f){w(s,f,!0);return}}d.resolve(l(n))}else d.resolve(!0)}function r(){h.modal?.resolve(null)}function o(d){d.key==="Escape"&&h.modal&&r()}var a=$n();Sp("keydown",nc,o);var c=lt(a);{var u=d=>{var f=HA(),v=_(f),g=_(v),b=M(g,!0),A=p(g,2);{var E=H=>{var J=FA(),re=M(J,!0);j(()=>S(re,h.modal.body)),y(H,J)};G(A,H=>{h.modal.body&&H(E)})}var x=p(A,2);{var R=H=>{var J=BA(),re=_(J);{var ee=F=>{var ce=UA(),X=M(ce,!0);j(()=>S(X,h.modal.inputLabel)),y(F,ce)};G(re,F=>{h.modal.inputLabel&&F(ee)})}var N=p(re,2);$("keydown",N,F=>F.key==="Enter"&&i()),et(N,()=>l(n),F=>w(n,F)),y(H,J)};G(x,H=>{h.modal.input&&H(R)})}var O=p(x,2);{var K=H=>{var J=WA(),re=M(J,!0);j(()=>S(re,l(s))),y(H,J)};G(O,H=>{l(s)&&H(K)})}var k=p(O,2),L=_(k);{var ie=H=>{var J=$A(),re=M(J,!0);j(()=>S(re,h.modal.cancelLabel||"Cancel")),$("click",J,r),y(H,J)};G(L,H=>{h.modal.hideCancel||H(ie)})}var T=p(L,2),Z=M(T,!0);j(()=>{S(b,h.modal.title),Fe(T,1,Py(h.modal.danger?"danger":"primary")),S(Z,h.modal.okLabel||"OK")}),$("click",T,i),y(d,f)};G(c,d=>{h.modal&&d(u)})}y(t,a),pn()}Gn(["keydown","click"]);var jA=C("<div> </div>"),zA=C('<div class="toast-stack svelte-1ig2a9j" aria-live="polite"></div>');function KA(t,e){fn(e,!1),Xc();var n=$n(),s=lt(n);{var i=r=>{var o=zA();Ve(o,5,()=>h.toasts,a=>a.id,(a,c)=>{var u=jA();let d;var f=M(u,!0);j(()=>{d=Fe(u,1,"toast svelte-1ig2a9j",null,d,{ok:l(c).tone==="ok",err:l(c).tone==="err"}),S(f,l(c).message)}),y(a,u)}),y(r,o)};G(s,r=>{h.toasts.length>0&&r(i)})}y(t,n),pn()}var qA=C('<span class="mono"> </span>'),GA=C('<span class="muted small" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"> <!></span>'),YA=C('<span title="Firebase Realtime Database WebSocket status"><span class="dot"></span> </span>'),QA=C('<button class="ghost mini"><!> Devices</button>'),JA=C('<button class="ghost mini"><!> Sign out</button>'),XA=C('<div style="text-align: center; padding: 80px 20px;"><p class="muted">Connecting to GuardPulse…</p></div>'),ZA=C('<header class="topbar"><span class="brand"><img src="/icon.svg" alt="" width="28" height="28" style="border-radius: 6px;"/> GuardPulse</span> <!> <span class="spacer"></span> <!> <!> <!></header> <main class="main-container"><!></main> <!> <!>',1);function eN(t,e){fn(e,!1),Ap(()=>{h.start()}),Np(()=>{h.destroy()});async function n(){await h.askConfirm("Sign out?","You will need to sign in again to control your devices.","Sign out")&&await h.signOut()}Xc();var s=ZA(),i=lt(s),r=p(_(i),2);{var o=k=>{var L=GA(),ie=_(L),T=p(ie);{var Z=H=>{var J=qA(),re=M(J);j(()=>S(re,`(v${h.appVersion??""})`)),y(H,J)};G(T,H=>{h.appVersion&&H(Z)})}j(()=>S(ie,`· ${(h.activeSummary?.label||h.activeDeviceId)??""} `)),y(k,L)};G(r,k=>{h.activeDeviceId&&k(o)})}var a=p(r,4);{var c=k=>{var L=YA();let ie;var T=p(_(L),1,!0);j(()=>{ie=Fe(L,1,"pill",null,ie,{on:h.connected,bad:!h.connected}),S(T,h.connected?"live":"offline")}),y(k,L)};G(a,k=>{h.user&&k(c)})}var u=p(a,2);{var d=k=>{var L=QA(),ie=_(L);Te(ie,{name:"back",size:14}),$("click",L,()=>h.selectDevice(null)),y(k,L)};G(u,k=>{h.activeDeviceId&&k(d)})}var f=p(u,2);{var v=k=>{var L=JA(),ie=_(L);Te(ie,{name:"logout",size:14}),$("click",L,n),y(k,L)};G(f,k=>{h.user&&k(v)})}var g=p(i,2),b=_(g);{var A=k=>{var L=XA();y(k,L)},E=k=>{hC(k,{})},x=k=>{$C(k,{})},R=k=>{LA(k,{})};G(b,k=>{h.authReady?h.user?h.activeDeviceId?k(R,-1):k(x,2):k(E,1):k(A)})}var O=p(g,2);VA(O,{});var K=p(O,2);KA(K,{}),y(t,s),pn()}Gn(["click"]);const G_=document.getElementById("app");if(!G_)throw new Error("Root #app element not found");Ty(eN,{target:G_});
