(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.j0(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.K(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.e7(b)
return new s(c,this)}:function(){if(s===null)s=A.e7(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.e7(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
ef(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ea(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ed==null){A.iL()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.d(A.eG("Return interceptor for "+A.f(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.cI
if(o==null)o=$.cI=A.dq(n)
p=q[o]}if(p!=null)return p
p=A.iQ(a)
if(p!=null)return p
if(typeof a=="function")return B.w
s=Object.getPrototypeOf(a)
if(s==null)return B.l
if(s===Object.prototype)return B.l
if(typeof q=="function"){o=$.cI
if(o==null)o=$.cI=A.dq(n)
Object.defineProperty(q,o,{value:B.i,enumerable:false,writable:true,configurable:true})
return B.i}return B.i},
dU(a,b){if(a<0)throw A.d(A.az("Length must be a non-negative integer: "+a,null))
return A.K(new Array(a),b.h("q<0>"))},
ew(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
fU(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.ew(r))break;++b}return b},
fV(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.i(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.ew(q))break}return b},
bl(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aI.prototype
return J.bB.prototype}if(typeof a=="string")return J.ak.prototype
if(a==null)return J.aJ.prototype
if(typeof a=="boolean")return J.bA.prototype
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a4.prototype
if(typeof a=="symbol")return J.aN.prototype
if(typeof a=="bigint")return J.aL.prototype
return a}if(a instanceof A.m)return a
return J.ea(a)},
e8(a){if(typeof a=="string")return J.ak.prototype
if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a4.prototype
if(typeof a=="symbol")return J.aN.prototype
if(typeof a=="bigint")return J.aL.prototype
return a}if(a instanceof A.m)return a
return J.ea(a)},
e9(a){if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a4.prototype
if(typeof a=="symbol")return J.aN.prototype
if(typeof a=="bigint")return J.aL.prototype
return a}if(a instanceof A.m)return a
return J.ea(a)},
fB(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.iO(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.e8(a).n(a,b)},
el(a,b){return J.e9(a).A(a,b)},
W(a){return J.e9(a).gv(a)},
fC(a){return J.e9(a).ga6(a)},
c7(a){return J.e8(a).gm(a)},
fD(a){return J.bl(a).gl(a)},
ay(a){return J.bl(a).i(a)},
by:function by(){},
bA:function bA(){},
aJ:function aJ(){},
aM:function aM(){},
a5:function a5(){},
bO:function bO(){},
b_:function b_(){},
a4:function a4(){},
aL:function aL(){},
aN:function aN(){},
q:function q(a){this.$ti=a},
bz:function bz(){},
cc:function cc(a){this.$ti=a},
aA:function aA(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aK:function aK(){},
aI:function aI(){},
bB:function bB(){},
ak:function ak(){}},A={dV:function dV(){},
bE(a){return new A.a9("Local '"+a+"' has not been initialized.")},
f6(a,b,c){return a},
ee(a){var s,r
for(s=$.H.length,r=0;r<s;++r)if(a===$.H[r])return!0
return!1},
aH(a,b,c){return new A.aF(a,b,c.h("aF<0>"))},
Q(){return new A.aX("No element")},
ap:function ap(){},
aC:function aC(a,b){this.a=a
this.$ti=b},
b2:function b2(){},
X:function X(a,b){this.a=a
this.$ti=b},
a9:function a9(a){this.a=a},
aa:function aa(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aG:function aG(a,b,c){this.a=a
this.b=b
this.$ti=c},
aF:function aF(a,b,c){this.a=a
this.b=b
this.$ti=c},
y:function y(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
B:function B(){},
bh:function bh(){},
ff(a){var s=A.fe(a)
if(s!=null)return s
return"minified:"+a},
iO(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.p.b(a)},
f(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ay(a)
return s},
bP(a){var s,r,q,p
if(a instanceof A.m)return A.G(A.bm(a),null)
s=J.bl(a)
if(s===B.v||s===B.x||t.B.b(a)){r=B.j(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.G(A.bm(a),null)},
ez(a){var s,r,q
if(a==null||typeof a=="number"||A.e4(a))return J.ay(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.a3)return a.i(0)
if(a instanceof A.b9)return a.a3(!0)
s=$.fz()
for(r=0;r<1;++r){q=s[r].aM(a)
if(q!=null)return q}return"Instance of '"+A.bP(a)+"'"},
h5(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.d.a2(s,10)|55296)>>>0,s&1023|56320)}throw A.d(A.aU(a,0,1114111,null,null))},
an(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
ey(a){var s=A.an(a).getFullYear()+0
return s},
h3(a){var s=A.an(a).getMonth()+1
return s},
h_(a){var s=A.an(a).getDate()+0
return s},
h0(a){var s=A.an(a).getHours()+0
return s},
h2(a){var s=A.an(a).getMinutes()+0
return s},
h4(a){var s=A.an(a).getSeconds()+0
return s},
h1(a){var s=A.an(a).getMilliseconds()+0
return s},
fZ(a){var s=a.$thrownJsError
if(s==null)return null
return A.au(s)},
h6(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.x(a,s)
a.$thrownJsError=s
s.stack=""}},
f9(a){throw A.d(A.f4(a))},
i(a,b){if(a==null)J.c7(a)
throw A.d(A.dn(a,b))},
dn(a,b){var s,r="index"
if(!A.eZ(b))return new A.M(!0,b,r,null)
s=A.p(J.c7(a))
if(b<0||b>=s)return A.eu(b,s,a,r)
return new A.aT(null,null,!0,b,r,"Value not in range")},
iF(a,b,c){if(a>c)return A.aU(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.aU(b,a,c,"end",null)
return new A.M(!0,b,"end",null)},
f4(a){return new A.M(!0,a,null,null)},
iB(a){return a},
d(a){return A.x(a,new Error())},
x(a,b){var s
if(a==null)a=new A.Y()
b.dartException=a
s=A.j1
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
j1(){return J.ay(this.dartException)},
C(a,b){throw A.x(a,b==null?new Error():b)},
ax(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.C(A.hL(a,b,c),s)},
hL(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.d.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.b0("'"+s+"': Cannot "+o+" "+l+k+n)},
a1(a){throw A.d(A.c8(a))},
Z(a){var s,r,q,p,o,n
a=A.iW(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.K([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.cj(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
ck(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
eF(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
dW(a,b){var s=b==null,r=s?null:b.method
return new A.bD(a,r,s?null:b.receiver)},
bn(a){if(a==null)return new A.cf(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.ah(a,a.dartException)
return A.iu(a)},
ah(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
iu(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.d.a2(r,16)&8191)===10)switch(q){case 438:return A.ah(a,A.dW(A.f(s)+" (Error "+q+")",null))
case 445:case 5007:A.f(s)
return A.ah(a,new A.aS())}}if(a instanceof TypeError){p=$.fj()
o=$.fk()
n=$.fl()
m=$.fm()
l=$.fp()
k=$.fq()
j=$.fo()
$.fn()
i=$.fs()
h=$.fr()
g=p.q(s)
if(g!=null)return A.ah(a,A.dW(A.t(s),g))
else{g=o.q(s)
if(g!=null){g.method="call"
return A.ah(a,A.dW(A.t(s),g))}else if(n.q(s)!=null||m.q(s)!=null||l.q(s)!=null||k.q(s)!=null||j.q(s)!=null||m.q(s)!=null||i.q(s)!=null||h.q(s)!=null){A.t(s)
return A.ah(a,new A.aS())}}return A.ah(a,new A.bU(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.aW()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.ah(a,new A.M(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.aW()
return a},
au(a){var s
if(a==null)return new A.bb(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.bb(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
hX(a,b,c,d,e,f){t.Z.a(a)
switch(A.p(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.cw("Unsupported number of arguments for wrapped closure"))},
bk(a,b){var s=a.$identity
if(!!s)return s
s=A.iD(a,b)
a.$identity=s
return s},
iD(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.hX)},
fK(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.bR().constructor.prototype):Object.create(new A.aB(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.er(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.fG(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.er(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
fG(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.fE)}throw A.d("Error in functionType of tearoff")},
fH(a,b,c,d){var s=A.eq
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
er(a,b,c,d){if(c)return A.fJ(a,b,d)
return A.fH(b.length,d,a,b)},
fI(a,b,c,d){var s=A.eq,r=A.fF
switch(b?-1:a){case 0:throw A.d(new A.bQ("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
fJ(a,b,c){var s,r
if($.eo==null)$.eo=A.en("interceptor")
if($.ep==null)$.ep=A.en("receiver")
s=b.length
r=A.fI(s,c,a,b)
return r},
e7(a){return A.fK(a)},
fE(a,b){return A.bg(v.typeUniverse,A.bm(a.a),b)},
eq(a){return a.a},
fF(a){return a.b},
en(a){var s,r,q,p=new A.aB("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.d(A.az("Field name "+a+" not found.",null))},
dq(a){return v.getIsolateTag(a)},
fd(){return v.G},
iQ(a){var s,r,q,p,o,n=A.t($.f8.$1(a)),m=$.dp[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.du[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.a7($.f3.$2(a,n))
if(q!=null){m=$.dp[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.du[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.dv(s)
$.dp[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.du[n]=s
return s}if(p==="-"){o=A.dv(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.fa(a,s)
if(p==="*")throw A.d(A.eG(n))
if(v.leafTags[n]===true){o=A.dv(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.fa(a,s)},
fa(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.ef(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
dv(a){return J.ef(a,!1,null,!!a.$iE)},
iS(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.dv(s)
else return J.ef(s,c,null,null)},
iL(){if(!0===$.ed)return
$.ed=!0
A.iM()},
iM(){var s,r,q,p,o,n,m,l
$.dp=Object.create(null)
$.du=Object.create(null)
A.iK()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.fc.$1(o)
if(n!=null){m=A.iS(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
iK(){var s,r,q,p,o,n,m=B.m()
m=A.as(B.n,A.as(B.o,A.as(B.k,A.as(B.k,A.as(B.p,A.as(B.q,A.as(B.r(B.j),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.f8=new A.dr(p)
$.f3=new A.ds(o)
$.fc=new A.dt(n)},
as(a,b){return a(b)||b},
iE(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
ex(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.d(new A.cb("Illegal RegExp pattern ("+String(o)+")",a))},
iG(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
iW(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
j_(a,b,c){var s,r=b.gan()
r.lastIndex=0
s=a.replace(r,A.iG(c))
return s},
O:function O(a,b){this.a=a
this.b=b},
c1:function c1(a,b,c){this.a=a
this.b=b
this.c=c},
ba:function ba(a){this.a=a},
bt:function bt(){},
aE:function aE(a,b,c){this.a=a
this.b=b
this.$ti=c},
aV:function aV(){},
cj:function cj(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aS:function aS(){},
bD:function bD(a,b,c){this.a=a
this.b=b
this.c=c},
bU:function bU(a){this.a=a},
cf:function cf(a){this.a=a},
bb:function bb(a){this.a=a
this.b=null},
a3:function a3(){},
bq:function bq(){},
br:function br(){},
bS:function bS(){},
bR:function bR(){},
aB:function aB(a,b){this.a=a
this.b=b},
bQ:function bQ(a){this.a=a},
dr:function dr(a){this.a=a},
ds:function ds(a){this.a=a},
dt:function dt(a){this.a=a},
b9:function b9(){},
cJ:function cJ(){},
cK:function cK(){},
cL:function cL(){},
bC:function bC(a,b){var _=this
_.a=a
_.b=b
_.e=_.c=null},
j0(a){throw A.x(new A.a9("Field '"+a+"' has been assigned during initialization."),new Error())},
cu(){var s=new A.ct()
return s.b=s},
ct:function ct(){this.b=null},
ad(a,b,c){if(a>>>0!==a||a>=c)throw A.d(A.dn(b,a))},
hJ(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.d(A.iF(a,b,c))
if(b==null)return c
return b},
al:function al(){},
aQ:function aQ(){},
bF:function bF(){},
am:function am(){},
aO:function aO(){},
aP:function aP(){},
bG:function bG(){},
bH:function bH(){},
bI:function bI(){},
bJ:function bJ(){},
bK:function bK(){},
bL:function bL(){},
bM:function bM(){},
aR:function aR(){},
bN:function bN(){},
b5:function b5(){},
b6:function b6(){},
b7:function b7(){},
b8:function b8(){},
dX(a,b){var s=b.c
return s==null?b.c=A.be(a,"ai",[b.x]):s},
eC(a){var s=a.w
if(s===6||s===7)return A.eC(a.x)
return s===11||s===12},
h8(a){return a.as},
iU(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
at(a){return A.cQ(v.typeUniverse,a,!1)},
ae(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.ae(a1,s,a3,a4)
if(r===s)return a2
return A.eO(a1,r,!0)
case 7:s=a2.x
r=A.ae(a1,s,a3,a4)
if(r===s)return a2
return A.eN(a1,r,!0)
case 8:q=a2.y
p=A.ar(a1,q,a3,a4)
if(p===q)return a2
return A.be(a1,a2.x,p)
case 9:o=a2.x
n=A.ae(a1,o,a3,a4)
m=a2.y
l=A.ar(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.e_(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.ar(a1,j,a3,a4)
if(i===j)return a2
return A.eP(a1,k,i)
case 11:h=a2.x
g=A.ae(a1,h,a3,a4)
f=a2.y
e=A.ip(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.eM(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.ar(a1,d,a3,a4)
o=a2.x
n=A.ae(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.e0(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.d(A.bp("Attempted to substitute unexpected RTI kind "+a0))}},
ar(a,b,c,d){var s,r,q,p,o=b.length,n=A.cS(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.ae(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
iq(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.cS(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.ae(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
ip(a,b,c,d){var s,r=b.a,q=A.ar(a,r,c,d),p=b.b,o=A.ar(a,p,c,d),n=b.c,m=A.iq(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.c0()
s.a=q
s.b=o
s.c=m
return s},
K(a,b){a[v.arrayRti]=b
return a},
f7(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.iJ(s)
return a.$S()}return null},
iN(a,b){var s
if(A.eC(b))if(a instanceof A.a3){s=A.f7(a)
if(s!=null)return s}return A.bm(a)},
bm(a){if(a instanceof A.m)return A.T(a)
if(Array.isArray(a))return A.a_(a)
return A.e3(J.bl(a))},
a_(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
T(a){var s=a.$ti
return s!=null?s:A.e3(a)},
e3(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.hU(a,s)},
hU(a,b){var s=a instanceof A.a3?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.hy(v.typeUniverse,s.name)
b.$ccache=r
return r},
iJ(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.cQ(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
iI(a){return A.af(A.T(a))},
e6(a){var s
if(a instanceof A.b9)return A.iH(a.$r,a.G())
s=a instanceof A.a3?A.f7(a):null
if(s!=null)return s
if(t.R.b(a))return J.fD(a).a
if(Array.isArray(a))return A.a_(a)
return A.bm(a)},
af(a){var s=a.r
return s==null?a.r=new A.cP(a):s},
iH(a,b){var s,r,q=b,p=q.length
if(p===0)return t.e
if(0>=p)return A.i(q,0)
s=A.bg(v.typeUniverse,A.e6(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.i(q,r)
s=A.eR(v.typeUniverse,s,A.e6(q[r]))}return A.bg(v.typeUniverse,s,a)},
V(a){return A.af(A.cQ(v.typeUniverse,a,!1))},
hT(a){var s=this
s.b=A.im(s)
return s.b(a)},
im(a){var s,r,q,p,o
if(a===t.K)return A.i2
if(A.ag(a))return A.i6
s=a.w
if(s===6)return A.hQ
if(s===1)return A.f0
if(s===7)return A.hY
r=A.il(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.ag)){a.f="$i"+q
if(q==="j")return A.i0
if(a===t.m)return A.i_
return A.i5}}else if(s===10){p=A.iE(a.x,a.y)
o=p==null?A.f0:p
return o==null?A.cT(o):o}return A.hO},
il(a){if(a.w===8){if(a===t.S)return A.eZ
if(a===t.i||a===t.o)return A.i1
if(a===t.N)return A.i4
if(a===t.y)return A.e4}return null},
hS(a){var s=this,r=A.hN
if(A.ag(s))r=A.hE
else if(s===t.K)r=A.cT
else if(A.av(s)){r=A.hP
if(s===t.t)r=A.hC
else if(s===t.u)r=A.a7
else if(s===t.k)r=A.hA
else if(s===t.w)r=A.eU
else if(s===t.I)r=A.hB
else if(s===t.A)r=A.F}else if(s===t.S)r=A.p
else if(s===t.N)r=A.t
else if(s===t.y)r=A.A
else if(s===t.o)r=A.hD
else if(s===t.i)r=A.w
else if(s===t.m)r=A.a
s.a=r
return s.a(a)},
hO(a){var s=this
if(a==null)return A.av(s)
return A.iP(v.typeUniverse,A.iN(a,s),s)},
hQ(a){if(a==null)return!0
return this.x.b(a)},
i5(a){var s,r=this
if(a==null)return A.av(r)
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.bl(a)[s]},
i0(a){var s,r=this
if(a==null)return A.av(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.bl(a)[s]},
i_(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.m)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
f_(a){if(typeof a=="object"){if(a instanceof A.m)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hN(a){var s=this
if(a==null){if(A.av(s))return a}else if(s.b(a))return a
throw A.x(A.eW(a,s),new Error())},
hP(a){var s=this
if(a==null||s.b(a))return a
throw A.x(A.eW(a,s),new Error())},
eW(a,b){return new A.bc("TypeError: "+A.eI(a,A.G(b,null)))},
eI(a,b){return A.ca(a)+": type '"+A.G(A.e6(a),null)+"' is not a subtype of type '"+b+"'"},
J(a,b){return new A.bc("TypeError: "+A.eI(a,b))},
hY(a){var s=this
return s.x.b(a)||A.dX(v.typeUniverse,s).b(a)},
i2(a){return a!=null},
cT(a){if(a!=null)return a
throw A.x(A.J(a,"Object"),new Error())},
i6(a){return!0},
hE(a){return a},
f0(a){return!1},
e4(a){return!0===a||!1===a},
A(a){if(!0===a)return!0
if(!1===a)return!1
throw A.x(A.J(a,"bool"),new Error())},
hA(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.x(A.J(a,"bool?"),new Error())},
w(a){if(typeof a=="number")return a
throw A.x(A.J(a,"double"),new Error())},
hB(a){if(typeof a=="number")return a
if(a==null)return a
throw A.x(A.J(a,"double?"),new Error())},
eZ(a){return typeof a=="number"&&Math.floor(a)===a},
p(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.x(A.J(a,"int"),new Error())},
hC(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.x(A.J(a,"int?"),new Error())},
i1(a){return typeof a=="number"},
hD(a){if(typeof a=="number")return a
throw A.x(A.J(a,"num"),new Error())},
eU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.x(A.J(a,"num?"),new Error())},
i4(a){return typeof a=="string"},
t(a){if(typeof a=="string")return a
throw A.x(A.J(a,"String"),new Error())},
a7(a){if(typeof a=="string")return a
if(a==null)return a
throw A.x(A.J(a,"String?"),new Error())},
a(a){if(A.f_(a))return a
throw A.x(A.J(a,"JSObject"),new Error())},
F(a){if(a==null)return a
if(A.f_(a))return a
throw A.x(A.J(a,"JSObject?"),new Error())},
f1(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.G(a[q],b)
return s},
id(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.f1(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.G(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
eX(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.K([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.p(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.i(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.G(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.G(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.G(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.G(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.G(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
G(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.G(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.G(a.x,b)+">"
if(l===8){p=A.it(a.x)
o=a.y
return o.length>0?p+("<"+A.f1(o,b)+">"):p}if(l===10)return A.id(a,b)
if(l===11)return A.eX(a,b,null)
if(l===12)return A.eX(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.i(b,n)
return b[n]}return"?"},
it(a){var s=A.fe(a)
if(s!=null)return s
return"minified:"+a},
hz(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
hy(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.cQ(a,b,!1)
else if(typeof m=="number"){s=m
r=A.bf(a,5,"#")
q=A.cS(s)
for(p=0;p<s;++p)q[p]=r
o=A.be(a,b,q)
n[b]=o
return o}else return m},
hx(a,b){return A.eS(a.tR,b)},
hw(a,b){return A.eS(a.eT,b)},
cQ(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.eQ(a,null,b,!1)
r.set(b,s)
return s},
bg(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.eQ(a,b,c,!0)
q.set(c,r)
return r},
eR(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.e_(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
eQ(a,b,c,d){return A.ho(A.hi(a,b,c,d))},
a6(a,b){b.a=A.hS
b.b=A.hT
return b},
bf(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.N(null,null)
s.w=b
s.as=c
r=A.a6(a,s)
a.eC.set(c,r)
return r},
eO(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.hu(a,b,r,c)
a.eC.set(r,s)
return s},
hu(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.ag(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.av(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.N(null,null)
q.w=6
q.x=b
q.as=c
return A.a6(a,q)},
eN(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.hs(a,b,r,c)
a.eC.set(r,s)
return s},
hs(a,b,c,d){var s,r
if(d){s=b.w
if(A.ag(b)||b===t.K)return b
else if(s===1)return A.be(a,"ai",[b])
else if(b===t.P||b===t.T)return t.V}r=new A.N(null,null)
r.w=7
r.x=b
r.as=c
return A.a6(a,r)},
hv(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.N(null,null)
s.w=13
s.x=b
s.as=q
r=A.a6(a,s)
a.eC.set(q,r)
return r},
bd(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
hr(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
be(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.bd(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.N(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.a6(a,r)
a.eC.set(p,q)
return q},
e_(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.bd(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.N(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.a6(a,o)
a.eC.set(q,n)
return n},
eP(a,b,c){var s,r,q="+"+(b+"("+A.bd(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.N(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.a6(a,s)
a.eC.set(q,r)
return r},
eM(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.bd(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.bd(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.hr(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.N(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.a6(a,p)
a.eC.set(r,o)
return o},
e0(a,b,c,d){var s,r=b.as+("<"+A.bd(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.ht(a,b,c,r,d)
a.eC.set(r,s)
return s},
ht(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.cS(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.ae(a,b,r,0)
m=A.ar(a,c,r,0)
return A.e0(a,n,m,c!==m)}}l=new A.N(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.a6(a,l)},
hi(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
ho(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.hk(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.eK(a,r,l,k,!1)
else if(q===46)r=A.eK(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.ac(a.u,a.e,k.pop()))
break
case 94:k.push(A.hv(a.u,k.pop()))
break
case 35:k.push(A.bf(a.u,5,"#"))
break
case 64:k.push(A.bf(a.u,2,"@"))
break
case 126:k.push(A.bf(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.hm(a,k)
break
case 38:A.hl(a,k)
break
case 63:p=a.u
k.push(A.eO(p,A.ac(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.eN(p,A.ac(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.hj(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.eL(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.hp(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.ac(a.u,a.e,m)},
hk(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
eK(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.hz(s,o.x)[p]
if(n==null)A.C('No "'+p+'" in "'+A.h8(o)+'"')
d.push(A.bg(s,o,n))}else d.push(p)
return m},
hm(a,b){var s,r=a.u,q=A.eJ(a,b),p=b.pop()
if(typeof p=="string")b.push(A.be(r,p,q))
else{s=A.ac(r,a.e,p)
switch(s.w){case 11:b.push(A.e0(r,s,q,a.n))
break
default:b.push(A.e_(r,s,q))
break}}},
hj(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.eJ(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.ac(p,a.e,o)
q=new A.c0()
q.a=s
q.b=n
q.c=m
b.push(A.eM(p,r,q))
return
case-4:b.push(A.eP(p,b.pop(),s))
return
default:throw A.d(A.bp("Unexpected state under `()`: "+A.f(o)))}},
hl(a,b){var s=b.pop()
if(0===s){b.push(A.bf(a.u,1,"0&"))
return}if(1===s){b.push(A.bf(a.u,4,"1&"))
return}throw A.d(A.bp("Unexpected extended operation "+A.f(s)))},
eJ(a,b){var s=b.splice(a.p)
A.eL(a.u,a.e,s)
a.p=b.pop()
return s},
ac(a,b,c){if(typeof c=="string")return A.be(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.hn(a,b,c)}else return c},
eL(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.ac(a,b,c[s])},
hp(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.ac(a,b,c[s])},
hn(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.d(A.bp("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.d(A.bp("Bad index "+c+" for "+b.i(0)))},
iP(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.u(a,b,null,c,null)
r.set(c,s)}return s},
u(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.ag(d))return!0
s=b.w
if(s===4)return!0
if(A.ag(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.u(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.u(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.u(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.u(a,b.x,c,d,e))return!1
return A.u(a,A.dX(a,b),c,d,e)}if(s===6)return A.u(a,p,c,d,e)&&A.u(a,b.x,c,d,e)
if(q===7){if(A.u(a,b,c,d.x,e))return!0
return A.u(a,b,c,A.dX(a,d),e)}if(q===6)return A.u(a,b,c,p,e)||A.u(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.L)return!0
if(q===12){if(b===t.g)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.u(a,j,c,i,e)||!A.u(a,i,e,j,c))return!1}return A.eY(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.eY(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.hZ(a,b,c,d,e)}if(o&&q===10)return A.i3(a,b,c,d,e)
return!1},
eY(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.u(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.u(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.u(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.u(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.u(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
hZ(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.bg(a,b,r[o])
return A.eT(a,p,null,c,d.y,e)}return A.eT(a,b.y,null,c,d.y,e)},
eT(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.u(a,b[s],d,e[s],f))return!1
return!0},
i3(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.u(a,r[s],c,q[s],e))return!1
return!0},
av(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.ag(a))if(s!==6)r=s===7&&A.av(a.x)
return r},
ag(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
eS(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
cS(a){return a>0?new Array(a):v.typeUniverse.sEA},
N:function N(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
c0:function c0(){this.c=this.b=this.a=null},
cP:function cP(a){this.a=a},
bZ:function bZ(){},
bc:function bc(a){this.a=a},
he(){var s,r,q
if(self.scheduleImmediate!=null)return A.iy()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.bk(new A.cq(s),1)).observe(r,{childList:true})
return new A.cp(s,r,q)}else if(self.setImmediate!=null)return A.iz()
return A.iA()},
hf(a){self.scheduleImmediate(A.bk(new A.cr(t.M.a(a)),0))},
hg(a){self.setImmediate(A.bk(new A.cs(t.M.a(a)),0))},
hh(a){t.M.a(a)
A.hq(0,a)},
hq(a,b){var s=new A.cN()
s.ad(a,b)
return s},
dR(a){var s
if(t.C.b(a)){s=a.gE()
if(s!=null)return s}return B.f},
hV(a,b){var s=$.r
if(s===B.c)return null
s.ak(s,a,b)
return null},
hW(a,b){if($.r!==B.c)A.hV(a,b)
if(t.C.b(a)){b=a.gE()
if(b==null){A.h6(a,B.f)
b=B.f}}else b=B.f
return new A.P(a,b)},
dZ(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.h9()
b.Y(new A.P(new A.M(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.a_(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.B()
b.F(n.a)
A.ab(b,p)
return}b.a^=2
o=b.b
o.C(o,new A.cA(n,b))},
ab(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.N(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.ab(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.r
if(h!==i)$.r=i
else h=null
d=d.c
if((d&15)===8)new A.cE(q,e,n).$0()
else if(o){if((d&1)!==0)new A.cD(q,j).$0()}else if((d&2)!==0)new A.cC(e,q).$0()
if(h!=null)$.r=h
d=q.c
if(d instanceof A.D){p=q.a.$ti
p=p.h("ai<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.H(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.dZ(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.H(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
ie(a,b){var s=t.Q
if(s.b(a))return b.ao(b,s.a(a),t.z,t.K,t.l)
s=t.v
if(s.b(a))return b.P(b,s.a(a),t.z,t.K)
throw A.d(A.em(a,"onError",u.c))},
i9(){var s,r
for(s=$.aq;s!=null;s=$.aq){$.bj=null
r=s.b
$.aq=r
if(r==null)$.bi=null
s.a.$0()}},
io(){$.e5=!0
try{A.i9()}finally{$.bj=null
$.e5=!1
if($.aq!=null)$.eg().$1(A.f5())}},
f2(a){var s=new A.bW(a),r=$.bi
if(r==null){$.aq=$.bi=s
if(!$.e5)$.eg().$1(A.f5())}else $.bi=r.b=s},
ij(a){var s,r,q,p=$.aq
if(p==null){A.f2(a)
$.bj=$.bi
return}s=new A.bW(a)
r=$.bj
if(r==null){s.b=p
$.aq=$.bj=s}else{q=r.b
s.b=q
$.bj=r.b=s
if(q==null)$.bi=s}},
ih(a,b){A.ij(new A.d6(a,b))},
ii(a,b){if(B.c!==a)b=a.aw(b,t.H)
A.f2(b)},
cq:function cq(a){this.a=a},
cp:function cp(a,b,c){this.a=a
this.b=b
this.c=c},
cr:function cr(a){this.a=a},
cs:function cs(a){this.a=a},
cN:function cN(){},
cO:function cO(a,b){this.a=a
this.b=b},
P:function P(a,b){this.a=a
this.b=b},
bX:function bX(){},
b1:function b1(a,b){this.a=a
this.$ti=b},
b4:function b4(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
D:function D(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
cx:function cx(a,b){this.a=a
this.b=b},
cB:function cB(a,b){this.a=a
this.b=b},
cA:function cA(a,b){this.a=a
this.b=b},
cz:function cz(a,b){this.a=a
this.b=b},
cy:function cy(a,b){this.a=a
this.b=b},
cE:function cE(a,b,c){this.a=a
this.b=b
this.c=c},
cF:function cF(a,b){this.a=a
this.b=b},
cG:function cG(a){this.a=a},
cD:function cD(a,b){this.a=a
this.b=b},
cC:function cC(a,b){this.a=a
this.b=b},
bW:function bW(a){this.a=a
this.b=null},
aY:function aY(){},
ch:function ch(a,b){this.a=a
this.b=b},
ci:function ci(a,b){this.a=a
this.b=b},
cm:function cm(){},
cn:function cn(a,b,c){this.a=a
this.b=b
this.c=c},
co:function co(a,b,c){this.a=a
this.b=b
this.c=c},
d6:function d6(a,b){this.a=a
this.b=b},
fY(a){var s,r
if(A.ee(a))return"{...}"
s=new A.aZ("")
try{r={}
B.a.p($.H,a)
s.a+="{"
r.a=!0
a.T(0,new A.cd(r,s))
s.a+="}"}finally{if(0>=$.H.length)return A.i($.H,-1)
$.H.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
k:function k(){},
cd:function cd(a,b){this.a=a
this.b=b},
aD:function aD(){},
bu:function bu(){},
bw:function bw(){},
bV:function bV(){},
cl:function cl(){},
cR:function cR(a){this.b=0
this.c=a},
fM(a,b){a=A.x(a,new Error())
if(a==null)a=A.cT(a)
a.stack=b.i(0)
throw a},
fW(a,b,c){var s,r,q
if(a>4294967295)A.C(A.aU(a,0,4294967295,"length",null))
s=A.K(new Array(a),c.h("q<0>"))
s.$flags=1
r=s
if(a!==0)for(s=r.length,q=0;q<s;++q)r[q]=b
return r},
fX(a,b,c){var s,r,q=A.K([],c.h("q<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a1)(a),++r)B.a.p(q,c.a(a[r]))
q.$flags=1
return q},
eB(a){return new A.bC(a,A.ex(a,!1,!0,!1,!1,""))},
eE(a,b,c){var s=J.W(b)
if(!s.j())return a
if(c.length===0){do a+=A.f(s.gk())
while(s.j())}else{a+=A.f(s.gk())
while(s.j())a=a+c+A.f(s.gk())}return a},
e1(a,b,c,d){var s,r,q,p,o,n="0123456789ABCDEF"
if(c===B.e){s=$.ft()
s=s.b.test(b)}else s=!1
if(s)return b
r=B.t.aB(b)
for(s=r.length,q=0,p="";q<s;++q){o=r[q]
if(o<128&&("\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u03f6\x00\u0404\u03f4 \u03f4\u03f6\u01f6\u01f6\u03f6\u03fc\u01f4\u03ff\u03ff\u0584\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u05d4\u01f4\x00\u01f4\x00\u0504\u05c4\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0400\x00\u0400\u0200\u03f7\u0200\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0200\u0200\u0200\u03f7\x00".charCodeAt(o)&a)!==0)p+=A.h5(o)
else p=p+"%"+n[o>>>4&15]+n[o&15]}return p.charCodeAt(0)==0?p:p},
h9(){return A.au(new Error())},
fL(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
es(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bv(a){if(a>=10)return""+a
return"0"+a},
ca(a){if(typeof a=="number"||A.e4(a)||a==null)return J.ay(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ez(a)},
fN(a,b){A.f6(a,"error",t.K)
A.f6(b,"stackTrace",t.l)
A.fM(a,b)},
bp(a){return new A.bo(a)},
az(a,b){return new A.M(!1,null,b,a)},
em(a,b,c){return new A.M(!0,a,b,c)},
aU(a,b,c,d,e){return new A.aT(b,c,!0,a,d,"Invalid value")},
eA(a,b,c){if(0>a||a>c)throw A.d(A.aU(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.aU(b,a,c,"end",null))
return b}return c},
h7(a,b){return a},
eu(a,b,c,d){return new A.bx(b,!0,a,d,"Index out of range")},
eH(a){return new A.b0(a)},
eG(a){return new A.bT(a)},
eD(a){return new A.aX(a)},
c8(a){return new A.bs(a)},
fT(a,b,c){var s,r
if(A.ee(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.K([],t.s)
B.a.p($.H,a)
try{A.i7(a,s)}finally{if(0>=$.H.length)return A.i($.H,-1)
$.H.pop()}r=A.eE(b,t.U.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ev(a,b,c){var s,r
if(A.ee(a))return b+"..."+c
s=new A.aZ(b)
B.a.p($.H,a)
try{r=s
r.a=A.eE(r.a,a,", ")}finally{if(0>=$.H.length)return A.i($.H,-1)
$.H.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
i7(a,b){var s,r,q,p,o,n,m,l=a.gv(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.j())return
s=A.f(l.gk())
B.a.p(b,s)
k+=s.length+2;++j}if(!l.j()){if(j<=5)return
if(0>=b.length)return A.i(b,-1)
r=b.pop()
if(0>=b.length)return A.i(b,-1)
q=b.pop()}else{p=l.gk();++j
if(!l.j()){if(j<=4){B.a.p(b,A.f(p))
return}r=A.f(p)
if(0>=b.length)return A.i(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gk();++j
for(;l.j();p=o,o=n){n=l.gk();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.i(b,-1)
k-=b.pop().length+2;--j}B.a.p(b,"...")
return}}q=A.f(p)
r=A.f(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.i(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.p(b,m)
B.a.p(b,q)
B.a.p(b,r)},
c9:function c9(a,b,c){this.a=a
this.b=b
this.c=c},
n:function n(){},
bo:function bo(a){this.a=a},
Y:function Y(){},
M:function M(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aT:function aT(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bx:function bx(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
b0:function b0(a){this.a=a},
bT:function bT(a){this.a=a},
aX:function aX(a){this.a=a},
bs:function bs(a){this.a=a},
aW:function aW(){},
cw:function cw(a){this.a=a},
cb:function cb(a,b){this.a=a
this.b=b},
h:function h(){},
v:function v(){},
m:function m(){},
c4:function c4(){},
aZ:function aZ(a){this.a=a},
ha(a){return a},
ce:function ce(a){this.a=a},
S(a){var s
if(typeof a=="function")throw A.d(A.az("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.hG,a)
s[$.dO()]=a
return s},
e2(a){var s
if(typeof a=="function")throw A.d(A.az("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d,e){return b(c,d,e,arguments.length)}}(A.hH,a)
s[$.dO()]=a
return s},
hG(a,b,c){t.Z.a(a)
if(A.p(c)>=1)return a.$1(b)
return a.$0()},
hH(a,b,c,d){t.Z.a(a)
A.p(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
eb(a,b,c){return c.a(a[b])},
hR(a,b){return a[b]},
dm(a,b,c,d){return d.a(a[b].apply(a,c))},
eV(a,b,c,d){return d.a(a[b](c))},
hF(a,b,c){return c.a(new a(b))},
iV(a,b){var s=new A.D($.r,b.h("D<0>")),r=new A.b1(s,b.h("b1<0>"))
a.then(A.bk(new A.dw(r,b),1),A.bk(new A.dx(r),1))
return s},
dw:function dw(a,b){this.a=a
this.b=b},
dx:function dx(a){this.a=a},
cH:function cH(){},
iX(){var s,r,q,p,o,n={},m=t.m,l=A.z("#orb",m),k=A.z("#orbText",m),j=A.z("#breathNote",m),i=A.z("#dust",m),h=J.dU(170,t.G)
for(s=0;s<170;++s){m=B.d.a9(s,5)
r=$.ek()
h[s]=new A.c2(m,r.t()*6.283185307179586,r.t()*2-1,r.t()*2-1,r.t()*6.283185307179586,1+r.t()*2)}n.a=n.b=!1
q=n.c=n.d=n.e=n.f=0
p=new A.dG(n,k)
o=new A.dF(n,k)
l.addEventListener("pointerdown",A.S(new A.dy(l,p)))
for(m=["pointerup","pointercancel","lostpointercapture","blur"],r=m.length;q<r;++q)l.addEventListener(m[q],A.S(new A.dz(o)))
m=t.a
r=m.h("~(1)?")
m=m.c
A.R(l,"contextmenu",r.a(new A.dA()),!1,m)
A.R(l,"keydown",r.a(new A.dB(p)),!1,m)
A.R(l,"keyup",r.a(new A.dC(o)),!1,m)
A.fh(i,new A.dD(n,k,j,l,i,h))},
c2:function c2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dG:function dG(a,b){this.a=a
this.b=b},
dF:function dF(a,b){this.a=a
this.b=b},
dy:function dy(a,b){this.a=a
this.b=b},
dz:function dz(a){this.a=a},
dA:function dA(){},
dB:function dB(a){this.a=a},
dC:function dC(a){this.a=a},
dD:function dD(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dE:function dE(a){this.a=a},
iY(){var s,r,q
for(s=A.L("[data-name]",null),r=s.length,q=0;q<s.length;s.length===r||(0,A.a1)(s),++q)s[q].textContent="Universe Within"
A.z("#year",t.m).textContent=""+A.ey(new A.c9(Date.now(),0,!1))
A.ic()
A.hI()
B.a.T(A.L("form",null),A.iC())
A.ir()},
ic(){var s,r,q,p,o,n,m,l,k,j,i
for(s=A.L("[data-photo]",null),r=s.length,q=t.a,p=q.h("~(1)?"),q=q.c,o=v.G,n=0;n<s.length;s.length===r||(0,A.a1)(s),++n){m=s[n]
l=B.A.n(0,A.a7(m.getAttribute("data-photo")))
if(l==null)l=""
if(l.length===0)continue
k=A.F(m.firstElementChild)
k.toString
j=A.a(A.a(o.document).createElement("img"))
i=A.a7(m.getAttribute("data-alt"))
if(i==null)i=""
j.alt=i
j.src=l
A.R(j,"error",p.a(new A.d4(j,k)),!1,q)
k.replaceWith(j)}},
hI(){var s=$.dQ()
if(s.length!==0)new A.cU().$3$newTab("https://wa.me/"+s,"Message us on WhatsApp",!0)},
hM(a){var s,r,q={}
A.a(a)
s=A.F(a.querySelector(".send"))
s.toString
r=A.F(a.querySelector(".status"))
r.toString
q.a=""
s=new A.cV(q,s)
if($.dQ().length!==0)s.$2("whatsapp","Send on WhatsApp")
if(q.a.length===0)s.$2("none","Send message")
a.addEventListener("submit",A.S(new A.cW(a,q.a,r)))},
iv(a){var s
switch(A.t(a.tagName)){case"SELECT":s=A.t(a.value)
break
case"TEXTAREA":s=A.t(a.value)
break
default:s=A.t(a.value)
break}return B.h.aL(s)},
ir(){var s,r,q,p,o,n,m,l,k,j,i=A.L("[role=tab]",null),h=new A.di(i)
for(s=A.aH(i,0,t.m),r=J.W(s.a),q=s.b,s=new A.y(r,q,A.T(s).h("y<1>")),p=t.a,o=p.h("~(1)?"),p=p.c;s.j();){n={}
m=s.c
m=m>=0?new A.O(q+m,r.gk()):A.C(A.Q())
n.a=n.b=null
n.b=m.a
l=m.b
n.a=l
A.R(l,"click",o.a(new A.df(n,h)),!1,p)
A.R(n.a,"keydown",o.a(new A.dg(n,i,h)),!1,p)}for(s=A.L("[data-tab]",null),r=s.length,k=0;k<s.length;s.length===r||(0,A.a1)(s),++k){j=s[k]
A.R(j,"click",o.a(new A.dh(h,j)),!1,p)}},
d4:function d4(a,b){this.a=a
this.b=b},
cU:function cU(){},
cV:function cV(a,b){this.a=a
this.b=b},
cW:function cW(a,b,c){this.a=a
this.b=b
this.c=c},
di:function di(a){this.a=a},
df:function df(a,b){this.a=a
this.b=b},
dg:function dg(a,b,c){this.a=a
this.b=b
this.c=c},
dh:function dh(a,b){this.a=a
this.b=b},
z(a,b){var s=A.F(A.a(v.G.document).querySelector(a))
s.toString
return b.a(s)},
L(a,b){var s,r,q,p=b==null?null:A.a(b.querySelectorAll(a))
if(p==null)p=A.a(A.a(v.G.document).querySelectorAll(a))
s=A.K([],t.O)
for(r=0;r<A.p(p.length);++r){q=A.F(p.item(r))
q.toString
s.push(q)}return s},
aw(a,b,c){var s=B.b.D((a-b)/(c-b),0,1)
return s*s*(3-2*s)},
fb(a){var s,r=Math.min(A.w(A.a(v.G.window).devicePixelRatio),2),q=A.p(a.clientWidth),p=A.p(a.clientHeight),o=B.b.a7(q*r),n=B.b.a7(p*r)
if(A.p(a.width)!==o||A.p(a.height)!==n){a.width=o
a.height=n}s=A.F(a.getContext("2d"))
s.toString
A.dm(s,"setTransform",[r,0,0,r,0,0],t.H)
s.clearRect(0,0,q,p)
return new A.c1(s,q,p)},
dS(a,b,c,d,e){a.fillStyle=e
a.beginPath()
A.dm(a,"arc",[b,c,d,0,6.283185307179586],t.H)
a.fill()},
et(a,b,c,d,e){a.beginPath()
A.dm(a,"ellipse",[0,0,b,c,0,d,e],t.H)
a.stroke()},
fh(a,b){var s,r={}
r.a=0
s=A.cu()
s.sa5(A.S(new A.dM(r,b,s)))
A.a(new v.G.IntersectionObserver(A.e2(new A.dN(r,s)))).observe(a)},
dM:function dM(a,b,c){this.a=a
this.b=b
this.c=c},
dN:function dN(a,b){this.a=a
this.b=b},
iZ(a){A.fh($.ei(),new A.dH(a))},
hK(a,b,c,d,e){var s,r,q,p,o,n,m,l,k
A.dS(a,c,d,e,"#eceaff")
for(s=0;s<2;++s){r=B.z[s]
a.save()
a.translate(c,d)
q=r.a
a.rotate(q[6])
a.strokeStyle="rgba(90,84,214,.4)"
a.lineWidth=1.5
p=q[2]
o=q[3]
a.beginPath()
a.ellipse.apply(a,[0,0,e*p,e*o,0,0,6.283185307179586])
a.stroke()
o=q[5]
n=o+($.a2()?0:b/q[1])
p=Math.cos(n)
o=q[2]
m=Math.sin(n)
l=q[3]
k=q[4]
a.fillStyle=q[0]
a.beginPath()
a.arc.apply(a,[p*e*o,m*e*l,k,0,6.283185307179586])
a.fill()
a.restore()}},
ib(a,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
a.fillStyle="#17153f"
a.fillRect(0,0,a1,a2)
s=new A.d3(a,a1,a2)
a.globalAlpha=1-A.aw($.U,0.8,1)
r=a5*190*(1+a6*3.2)
s.$4(a3-r*0.35,a4+r*0.1,r*1.1,"rgba(98,90,230,.75)")
s.$4(a3+r*0.4,a4-r*0.3,r*0.7,"rgba(255,150,120,.32)")
q=Math.max(a1,a2)*0.62
for(p=$.fA(),o=1+a6*0.5,n=a0/900,m=a1+5,l=a2+5,k=0;k<620;++k){j=p[k]
i=q*(1+a6*j.c*1.3)
h=a3+j.a*i
g=a4+j.b*i
if(h<-5||g<-5||h>m||g>l)continue
f=$.a2()?0.85:0.6+0.4*Math.sin(n+j.e)
a.globalAlpha=f
f=j.d
e=f>1.75?"#ffb25c":"#fff"
a.fillStyle=e
a.beginPath()
a.arc.apply(a,[h,g,f*o,0,6.283185307179586])
a.fill()}a.globalAlpha=1
d=1+a6*a6*13
p=$.U
c=p>0.4?Math.pow(1+(p-0.4)*4,3):1
b=a5*46*(1+a6*1.6)
a.save()
a.translate(a3-a5*8*d*c,a4-a5*10*d*c)
a.rotate(-0.4)
a.strokeStyle="#d9d8ff"
a.lineWidth=b*0.11
p=b*1.85
o=b*0.5
A.et(a,p,o,3.141592653589793,6.283185307179586)
A.dS(a,0,0,b,"#ffb25c")
A.et(a,p,o,0,3.141592653589793)
a.restore()
A.dS(a,a3+a5*82*d,a4+a5*62*d,a5*15*(1+a6),"#8f8af5")},
iw(a){var s,r,q,p,o,n,m,l,k=new A.dl(),j=1-A.aw($.U,0.03,0.16),i=$.fu()
k.$2(i,j)
A.a(i.style).transform="translateY("+A.f(-(1-j)*60)+"px)"
k.$2($.fy(),A.aw($.U,0.56,0.72))
for(i=A.aH($.fv(),0,t.m),s=J.W(i.a),r=i.b,i=new A.y(s,r,A.T(i).h("y<1>")),q=a/2300,p=a/2700;i.j();){o=i.c
o=o>=0?new A.O(r+o,s.gk()):A.C(A.Q())
n=o.a
m=Math.sin(q+n*2)
l=Math.cos(p+n)
A.a(o.b.style).transform="translate("+A.f(m*8)+"px,"+A.f(l*10)+"px)"}},
c3:function c3(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dH:function dH(a){this.a=a},
d3:function d3(a,b,c){this.a=a
this.b=b
this.c=c},
dl:function dl(){},
ia(){var s,r,q,p,o,n,m
for(s=A.L(".motion",null),r=s.length,q=t.a,p=q.h("~(1)?"),q=q.c,o=0;o<s.length;s.length===r||(0,A.a1)(s),++o){n=s[o]
m=$.a2()?"Turn on animation":"Turn off animation"
n.textContent=m
A.R(n,"click",p.a(new A.d2()),!1,q)}},
i8(){var s,r,q,p=A.z("#menuBtn",t.m),o=new A.d0(),n=new A.d1(p),m=t.a,l=m.h("~(1)?")
m=m.c
A.R(p,"click",l.a(new A.cX(n,o)),!1,m)
for(s=A.L("#nav a",null),r=s.length,q=0;q<s.length;s.length===r||(0,A.a1)(s),++q)A.R(s[q],"click",l.a(new A.cY(n)),!1,m)
m=v.G
A.a(m.document).addEventListener("keydown",A.S(new A.cZ(o,n,p)))
A.a(m.document).addEventListener("click",A.S(new A.d_(o,n)))},
is(){var s,r,q,p,o,n=A.a(A.a(v.G.document).querySelectorAll("#planet svg")),m=A.L("#topicList details",null),l=new A.X(m,A.a_(m).h("X<1,e>")),k=new A.dk(n)
k.$1(0)
for(m=A.aH(l,0,t.m),s=J.W(m.a),r=m.b,m=new A.y(s,r,A.T(m).h("y<1>"));m.j();){q={}
p=m.c
p=p>=0?new A.O(r+p,s.gk()):A.C(A.Q())
q.a=q.b=null
q.b=p.a
o=p.b
q.a=o
o.addEventListener("toggle",A.S(new A.dj(q,l,k)))}},
ig(){var s,r,q,p=A.cu(),o=v.G
p.sa5(A.a(new o.IntersectionObserver(A.e2(new A.d5(p)),{threshold:0.08})))
s=A.a(A.a(o.document).querySelectorAll(".rise,.orbits"))
for(r=0;r<A.p(s.length);++r){o=p.b
if(o===p)A.C(A.bE(""))
q=A.F(s.item(r))
q.toString
o.observe(q)}},
fg(){var s,r,q,p,o,n,m,l,k,j=new A.dJ(),i=new A.dI()
if($.a2())$.c5=A.w(A.a(A.z("#inside",t.m).getBoundingClientRect()).top)<=40
s=j.$1(40)
r=v.G
q=j.$1(A.p(A.a(r.window).innerHeight)/2)
p=A.t(s.id)==="top"
o=$.c6()
n=A.a(o.classList)
A.A(n.toggle("on-dark",i.$1(s)))
m=p&&!$.ec
A.A(n.toggle("in-hero",m))
A.A(n.toggle("scrolled",A.w(A.a(r.window).scrollY)>20))
o=A.a(o.style)
if(p)r=$.c5?"#17153f":"#d9d8ff"
else r=A.t(A.a(A.a(r.window).getComputedStyle(s)).backgroundColor)
o.setProperty("--bg",r)
A.A(A.a($.ej().classList).toggle("on-dark",i.$1(q)))
for(r=A.aH($.eh(),0,t.m),o=J.W(r.a),n=r.b,r=new A.y(o,n,A.T(r).h("y<1>"));r.j();){m=r.c
m=m>=0?new A.O(n+m,o.gk()):A.C(A.Q())
l=m.a
k=m.b
m=$.dP()
if(!(l>=0&&l<m.length))return A.i(m,l)
if(m[l]===q)k.setAttribute("aria-current","true")
else k.removeAttribute("aria-current")}},
ik(){var s,r,q={},p=t.m,o=A.z("#path",p),n=A.z("#drawn",p),m=A.L("li",o),l=A.L("b",o)
A.a(n.style).strokeDasharray="1"
s=new A.dc(o,l,m)
q.a=!1
q=new A.dd(q,new A.db(o,n,m,l))
r=v.G
A.a(new r.ResizeObserver(A.e2(new A.d7(s)))).observe(o)
A.iV(A.a(A.a(A.a(r.document).fonts).ready),p).aK(new A.d8(s),t.H)
A.a(r.window).addEventListener("scroll",A.S(new A.d9(q)),{passive:!0})
A.a(r.window).addEventListener("resize",A.S(new A.da(q)))
q.$0()},
d2:function d2(){},
d0:function d0(){},
d1:function d1(a){this.a=a},
cX:function cX(a,b){this.a=a
this.b=b},
cY:function cY(a){this.a=a},
cZ:function cZ(a,b,c){this.a=a
this.b=b
this.c=c},
d_:function d_(a,b){this.a=a
this.b=b},
dk:function dk(a){this.a=a},
dj:function dj(a,b,c){this.a=a
this.b=b
this.c=c},
d5:function d5(a){this.a=a},
dJ:function dJ(){},
dK:function dK(a){this.a=a},
dL:function dL(){},
dI:function dI(){},
dc:function dc(a,b,c){this.a=a
this.b=b
this.c=c},
db:function db(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dd:function dd(a,b){this.a=a
this.b=b},
de:function de(a,b){this.a=a
this.b=b},
d7:function d7(a){this.a=a},
d8:function d8(a){this.a=a},
d9:function d9(a){this.a=a},
da:function da(a){this.a=a},
R(a,b,c,d,e){var s=A.ix(new A.cv(c),t.m)
s=s==null?null:A.S(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.c_(a,b,s,!1,e.h("c_<0>"))},
ix(a,b){var s=$.r
if(s===B.c)return a
return s.az(a,b)},
dT:function dT(a,b){this.a=a
this.$ti=b},
b3:function b3(){},
bY:function bY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
c_:function c_(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
cv:function cv(a){this.a=a},
fe(a){return v.mangledGlobalNames[a]},
iR(){A.iY()
A.ia()
A.i8()
A.is()
A.ig()
A.ik()
A.iZ(A.iT())
A.iX()}},B={}
var w=[A,J,B]
var $={}
A.dV.prototype={}
J.by.prototype={
i(a){return"Instance of '"+A.bP(a)+"'"},
gl(a){return A.af(A.e3(this))}}
J.bA.prototype={
i(a){return String(a)},
gl(a){return A.af(t.y)},
$il:1,
$iI:1}
J.aJ.prototype={
i(a){return"null"},
$il:1}
J.aM.prototype={$ie:1}
J.a5.prototype={
i(a){return String(a)}}
J.bO.prototype={}
J.b_.prototype={}
J.a4.prototype={
i(a){var s=a[$.fi()]
if(s==null)s=a[$.dO()]
if(s==null)return this.ac(a)
return"JavaScript function for "+J.ay(s)},
$ia8:1}
J.aL.prototype={
i(a){return String(a)}}
J.aN.prototype={
i(a){return String(a)}}
J.q.prototype={
p(a,b){A.a_(a).c.a(b)
a.$flags&1&&A.ax(a,29)
a.push(b)},
T(a,b){var s,r
A.a_(a).h("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.d(A.c8(a))}},
aF(a,b){var s,r=A.fW(a.length,"",t.N)
for(s=0;s<a.length;++s)this.K(r,s,A.f(a[s]))
return r.join(b)},
aG(a,b,c){var s,r,q,p=A.a_(a)
p.h("I(1)").a(b)
p.h("1()?").a(c)
s=a.length
for(r=s-1;r>=0;--r){q=a[r]
if(b.$1(q))return q
if(s!==a.length)throw A.d(A.c8(a))}if(c!=null)return c.$0()
throw A.d(A.Q())},
A(a,b){if(!(b>=0&&b<a.length))return A.i(a,b)
return a[b]},
gaC(a){if(a.length>0)return a[0]
throw A.d(A.Q())},
ga6(a){var s=a.length
if(s>0)return a[s-1]
throw A.d(A.Q())},
i(a){return A.ev(a,"[","]")},
gv(a){return new J.aA(a,a.length,A.a_(a).h("aA<1>"))},
gm(a){return a.length},
n(a,b){if(!(b>=0&&b<a.length))throw A.d(A.dn(a,b))
return a[b]},
K(a,b,c){A.a_(a).c.a(c)
a.$flags&2&&A.ax(a)
if(!(b>=0&&b<a.length))throw A.d(A.dn(a,b))
a[b]=c},
$ih:1,
$ij:1}
J.bz.prototype={
aM(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.bP(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.cc.prototype={}
J.aA.prototype={
gk(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.a1(q)
throw A.d(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iaj:1}
J.aK.prototype={
S(a,b){var s
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=B.d.gV(b)
if(this.gV(a)===s)return 0
if(this.gV(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gV(a){return a===0?1/a<0:a<0},
a7(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.d(A.eH(""+a+".round()"))},
D(a,b,c){if(B.d.S(b,c)>0)throw A.d(A.f4(b))
if(this.S(a,b)<0)return b
if(this.S(a,c)>0)return c
return a},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
a9(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
a2(a,b){var s
if(a>0)s=this.au(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
au(a,b){return b>31?0:a>>>b},
gl(a){return A.af(t.o)},
$ic:1,
$ia0:1}
J.aI.prototype={
gl(a){return A.af(t.S)},
$il:1,
$ib:1}
J.bB.prototype={
gl(a){return A.af(t.i)},
$il:1}
J.ak.prototype={
aI(a,b,c){return A.j_(a,b,c)},
ab(a,b,c){return a.substring(b,A.eA(b,c,a.length))},
aL(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.i(p,0)
if(p.charCodeAt(0)===133){s=J.fU(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.i(p,r)
q=p.charCodeAt(r)===133?J.fV(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
i(a){return a},
gl(a){return A.af(t.N)},
gm(a){return a.length},
$il:1,
$icg:1,
$io:1}
A.ap.prototype={
gv(a){return new A.aC(J.W(this.gJ()),A.T(this).h("aC<1,2>"))},
gm(a){return J.c7(this.gJ())},
A(a,b){return A.T(this).y[1].a(J.el(this.gJ(),b))},
i(a){return J.ay(this.gJ())}}
A.aC.prototype={
j(){return this.a.j()},
gk(){return this.$ti.y[1].a(this.a.gk())},
$iaj:1}
A.b2.prototype={
n(a,b){return this.$ti.y[1].a(J.fB(this.a,b))},
$ij:1}
A.X.prototype={
gJ(){return this.a}}
A.a9.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.aa.prototype={
gk(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=J.e8(q),o=p.gm(q)
if(r.b!==o)throw A.d(A.c8(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.A(q,s);++r.c
return!0},
$iaj:1}
A.aG.prototype={
gm(a){return J.c7(this.a)},
A(a,b){return new A.O(b.aN(0,this.b),J.el(this.a,b))},
gv(a){return new A.y(J.W(this.a),this.b,A.T(this).h("y<1>"))}}
A.aF.prototype={}
A.y.prototype={
j(){if(++this.c>=0&&this.a.j())return!0
this.c=-2
return!1},
gk(){var s=this.c
return s>=0?new A.O(this.b+s,this.a.gk()):A.C(A.Q())},
$iaj:1}
A.B.prototype={}
A.bh.prototype={}
A.O.prototype={$r:"+(1,2)",$s:1}
A.c1.prototype={$r:"+(1,2,3)",$s:2}
A.ba.prototype={$r:"+colour,pace,rx,ry,size,start,tilt(1,2,3,4,5,6,7)",$s:3}
A.bt.prototype={
i(a){return A.fY(this)}}
A.aE.prototype={
gm(a){return this.b.length},
aA(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
n(a,b){if(!this.aA(b))return null
return this.b[this.a[b]]},
T(a,b){var s,r,q,p,o=this
o.$ti.h("~(1,2)").a(b)
s=o.$keys
if(s==null){s=Object.keys(o.a)
o.$keys=s}s=s
r=o.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])}}
A.aV.prototype={}
A.cj.prototype={
q(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.aS.prototype={
i(a){return"Null check operator used on a null value"}}
A.bD.prototype={
i(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.bU.prototype={
i(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.cf.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bb.prototype={
i(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iao:1}
A.a3.prototype={
i(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.ff(r==null?"unknown":r)+"'"},
$ia8:1,
gaO(){return this},
$C:"$1",
$R:1,
$D:null}
A.bq.prototype={$C:"$0",$R:0}
A.br.prototype={$C:"$2",$R:2}
A.bS.prototype={}
A.bR.prototype={
i(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.ff(s)+"'"}}
A.aB.prototype={
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bP(this.a)+"'")}}
A.bQ.prototype={
i(a){return"RuntimeError: "+this.a}}
A.dr.prototype={
$1(a){return this.a(a)},
$S:11}
A.ds.prototype={
$2(a,b){return this.a(a,b)},
$S:12}
A.dt.prototype={
$1(a){return this.a(A.t(a))},
$S:13}
A.b9.prototype={
i(a){return this.a3(!1)},
a3(a){var s,r,q,p,o,n=this.al(),m=this.G(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.i(m,q)
o=m[q]
l=a?l+A.ez(o):l+A.f(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
al(){var s,r=this.$s
while($.cM.length<=r)B.a.p($.cM,null)
s=$.cM[r]
if(s==null){s=this.aj()
B.a.K($.cM,r,s)}return s},
aj(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.dU(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.K(j,q,r[s])}}j=A.fX(j,!1,k)
j.$flags=3
return j}}
A.cJ.prototype={
G(){return[this.a,this.b]}}
A.cK.prototype={
G(){return[this.a,this.b,this.c]}}
A.cL.prototype={
G(){return this.a}}
A.bC.prototype={
i(a){return"RegExp/"+this.a+"/"+this.b.flags},
gan(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.ex(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
$icg:1}
A.ct.prototype={
a0(){var s=this.b
if(s===this)throw A.d(new A.a9("Local '' has not been initialized."))
return s},
sa5(a){if(this.b!==this)throw A.d(new A.a9("Local '' has already been initialized."))
this.b=a}}
A.al.prototype={
gl(a){return B.E},
$il:1}
A.aQ.prototype={}
A.bF.prototype={
gl(a){return B.F},
$il:1}
A.am.prototype={
gm(a){return a.length},
$iE:1}
A.aO.prototype={
n(a,b){A.ad(b,a,a.length)
return a[b]},
$ih:1,
$ij:1}
A.aP.prototype={$ih:1,$ij:1}
A.bG.prototype={
gl(a){return B.G},
$il:1}
A.bH.prototype={
gl(a){return B.H},
$il:1}
A.bI.prototype={
gl(a){return B.I},
n(a,b){A.ad(b,a,a.length)
return a[b]},
$il:1}
A.bJ.prototype={
gl(a){return B.J},
n(a,b){A.ad(b,a,a.length)
return a[b]},
$il:1}
A.bK.prototype={
gl(a){return B.K},
n(a,b){A.ad(b,a,a.length)
return a[b]},
$il:1}
A.bL.prototype={
gl(a){return B.L},
n(a,b){A.ad(b,a,a.length)
return a[b]},
$il:1}
A.bM.prototype={
gl(a){return B.M},
n(a,b){A.ad(b,a,a.length)
return a[b]},
$il:1}
A.aR.prototype={
gl(a){return B.N},
gm(a){return a.length},
n(a,b){A.ad(b,a,a.length)
return a[b]},
$il:1}
A.bN.prototype={
gl(a){return B.O},
gm(a){return a.length},
n(a,b){A.ad(b,a,a.length)
return a[b]},
$il:1,
$idY:1}
A.b5.prototype={}
A.b6.prototype={}
A.b7.prototype={}
A.b8.prototype={}
A.N.prototype={
h(a){return A.bg(v.typeUniverse,this,a)},
u(a){return A.eR(v.typeUniverse,this,a)}}
A.c0.prototype={}
A.cP.prototype={
i(a){return A.G(this.a,null)}}
A.bZ.prototype={
i(a){return this.a}}
A.bc.prototype={$iY:1}
A.cq.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:5}
A.cp.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:14}
A.cr.prototype={
$0(){this.a.$0()},
$S:6}
A.cs.prototype={
$0(){this.a.$0()},
$S:6}
A.cN.prototype={
ad(a,b){if(self.setTimeout!=null)self.setTimeout(A.bk(new A.cO(this,b),0),a)
else throw A.d(A.eH("`setTimeout()` not found."))}}
A.cO.prototype={
$0(){this.b.$0()},
$S:0}
A.P.prototype={
i(a){return A.f(this.a)},
$in:1,
gE(){return this.b}}
A.bX.prototype={
a4(a){var s=this.a
if((s.a&30)!==0)throw A.d(A.eD("Future already completed"))
s.Y(A.hW(a,null))}}
A.b1.prototype={}
A.b4.prototype={
aH(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.I(s,t.q.a(this.d),a.a,t.y,t.K)},
aE(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.aq(l,q,m,a.b,o,n,t.l)
else p=l.I(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.f.b(A.bn(s))){if((r.c&1)!==0)throw A.d(A.az("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.d(A.az("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.D.prototype={
a8(a,b,c){var s,r,q,p=this.$ti
p.u(c).h("1/(2)").a(a)
s=$.r
if(s===B.c){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.d(A.em(b,"onError",u.c))}else{r=p.c
a=s.P(s,c.h("@<0/>").u(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.ie(b,s)}q=new A.D(s,c.h("D<0>"))
r=b==null?1:3
this.X(new A.b4(q,r,a,b,p.h("@<1>").u(c).h("b4<1,2>")))
return q},
aK(a,b){return this.a8(a,null,b)},
ar(a){this.a=this.a&1|16
this.c=a},
F(a){this.a=a.a&30|this.a&1
this.c=a.c},
X(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.X(a)
return}r.F(s)}q=r.b
q.C(q,new A.cx(r,a))}},
a_(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.a_(a)
return}m.F(n)}l.a=m.H(a)
s=m.b
s.C(s,new A.cB(l,m))}},
B(){var s=t.F.a(this.c)
this.c=null
return this.H(s)},
H(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
ai(a){var s,r=this
r.$ti.c.a(a)
s=r.B()
r.a=8
r.c=a
A.ab(r,s)},
ah(a){var s=this.B()
this.F(a)
A.ab(this,s)},
Z(a){var s=this.B()
this.ar(a)
A.ab(this,s)},
ae(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("ai<1>").b(a)){this.ag(a)
return}this.af(a)},
af(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.C(s,new A.cz(r,a))},
ag(a){A.dZ(this.$ti.h("ai<1>").a(a),this,!1)
return},
Y(a){var s
this.a^=2
s=this.b
s.C(s,new A.cy(this,a))},
$iai:1}
A.cx.prototype={
$0(){A.ab(this.a,this.b)},
$S:0}
A.cB.prototype={
$0(){A.ab(this.b,this.a.a)},
$S:0}
A.cA.prototype={
$0(){A.dZ(this.a.a,this.b,!0)},
$S:0}
A.cz.prototype={
$0(){this.a.ai(this.b)},
$S:0}
A.cy.prototype={
$0(){this.a.Z(this.b)},
$S:0}
A.cE.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.a1(p,t.W.a(q.d),t.z)}catch(o){s=A.bn(o)
r=A.au(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.dR(q)
n=k.a
n.c=new A.P(q,p)
q=n}q.b=!0
return}if(j instanceof A.D&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.D){m=k.b.a
l=new A.D(m.b,m.$ti)
j.a8(new A.cF(l,m),new A.cG(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.cF.prototype={
$1(a){this.a.ah(this.b)},
$S:5}
A.cG.prototype={
$2(a,b){A.cT(a)
t.l.a(b)
this.a.Z(new A.P(a,b))},
$S:15}
A.cD.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.I(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.bn(k)
r=A.au(k)
q=s
p=r
if(p==null)p=A.dR(q)
o=this.a
o.c=new A.P(q,p)
o.b=!0}},
$S:0}
A.cC.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.aH(s)&&p.a.e!=null){p.c=p.a.aE(s)
p.b=!1}}catch(o){r=A.bn(o)
q=A.au(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.dR(p)
m=l.b
m.c=new A.P(p,n)
p=m}p.b=!0}},
$S:0}
A.bW.prototype={}
A.aY.prototype={
gm(a){var s,r,q=this,p={},o=new A.D($.r,t.h)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.ch(p,q))
t.Y.a(new A.ci(p,o))
A.R(q.a,q.b,r,!1,s.c)
return o}}
A.ch.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.ci.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.B()
r.c.a(q)
s.a=8
s.c=q
A.ab(s,p)},
$S:0}
A.cm.prototype={
aJ(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.I(o,a,b,t.H,c)
return q}catch(p){s=A.bn(p)
r=A.au(p)
o.N(o,s,r)}},
aw(a,b){return new A.cn(this,this.ap(this,b.h("0()").a(a),b),b)},
az(a,b){return new A.co(this,this.P(this,b.h("~(0)").a(a),t.H,b),b)},
N(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.ih(b,c)
return}r=s.gW()
q=r.gaP()
p=$.r
try{$.r=q
s.aD(r,r.gO(),a,b,c)
$.r=p}catch(m){o=A.bn(m)
n=A.au(m)
$.r=p
l=b===o?c:n
q.N(r,o,l)}},
a1(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.r
if(r===a)return b.$0()
s=r
$.r=a
try{r=b.$0()
return r}finally{$.r=s}q=null.gW()
return null.aQ(q,q.gO(),a,b)},
I(a,b,c,d,e){var s,r,q
d.h("@<0>").u(e).h("1(2)").a(b)
e.a(c)
r=$.r
if(r===a)return b.$1(c)
s=r
$.r=a
try{r=b.$1(c)
return r}finally{$.r=s}q=null.gW()
return null.aD(q,q.gO(),a,b,c)},
aq(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").u(f).u(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.r
if(r===a)return b.$2(c,d)
s=r
$.r=a
try{r=b.$2(c,d)
return r}finally{$.r=s}q=null.gW()
return null.aR(q,q.gO(),a,b,c,d)},
ap(a,b,c){c.h("0()").a(b)
return b},
P(a,b,c,d){c.h("@<0>").u(d).h("1(2)").a(b)
return b},
ao(a,b,c,d,e){c.h("@<0>").u(d).u(e).h("1(2,3)").a(b)
return b},
ak(a,b,c){return null},
C(a,b){A.ii(a,t.M.a(b))
return}}
A.cn.prototype={
$0(){var s=this.a
return s.a1(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.co.prototype={
$1(a){var s=this.c
return this.a.aJ(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.d6.prototype={
$0(){A.fN(this.a,this.b)},
$S:0}
A.k.prototype={
gv(a){return new A.aa(a,this.gm(a),A.bm(a).h("aa<k.E>"))},
A(a,b){return this.n(a,b)},
ga6(a){if(this.gm(a)===0)throw A.d(A.Q())
return this.n(a,this.gm(a)-1)},
i(a){return A.ev(a,"[","]")}}
A.cd.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.f(a)
r.a=(r.a+=s)+": "
s=A.f(b)
r.a+=s},
$S:16}
A.aD.prototype={}
A.bu.prototype={}
A.bw.prototype={}
A.bV.prototype={}
A.cl.prototype={
aB(a){var s,r,q,p,o=a.length,n=A.eA(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.cR(r)
if(q.am(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.i(a,p)
q.R()}return new Uint8Array(r.subarray(0,A.hJ(0,q.b,s)))}}
A.cR.prototype={
R(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.ax(q)
s=q.length
if(!(p<s))return A.i(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.i(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.i(q,p)
q[p]=189},
av(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.ax(r)
o=r.length
if(!(q<o))return A.i(r,q)
r[q]=s>>>18|240
q=n.b=p+1
if(!(p<o))return A.i(r,p)
r[p]=s>>>12&63|128
p=n.b=q+1
if(!(q<o))return A.i(r,q)
r[q]=s>>>6&63|128
n.b=p+1
if(!(p<o))return A.i(r,p)
r[p]=s&63|128
return!0}else{n.R()
return!1}},
am(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.i(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.i(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.ax(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.i(a,m)
if(k.av(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.R()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.ax(s)
if(!(m<q))return A.i(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.ax(s)
if(!(m<q))return A.i(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.i(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.i(s,m)
s[m]=n&63|128}}}return o}}
A.c9.prototype={
i(a){var s=this,r=A.fL(A.ey(s)),q=A.bv(A.h3(s)),p=A.bv(A.h_(s)),o=A.bv(A.h0(s)),n=A.bv(A.h2(s)),m=A.bv(A.h4(s)),l=A.es(A.h1(s)),k=s.b,j=k===0?"":A.es(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j}}
A.n.prototype={
gE(){return A.fZ(this)}}
A.bo.prototype={
i(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.ca(s)
return"Assertion failed"}}
A.Y.prototype={}
A.M.prototype={
gM(){return"Invalid argument"+(!this.a?"(s)":"")},
gL(){return""},
i(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+p,n=s.gM()+q+o
if(!s.a)return n
return n+s.gL()+": "+A.ca(s.gU())},
gU(){return this.b}}
A.aT.prototype={
gU(){return A.eU(this.b)},
gM(){return"RangeError"},
gL(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.f(q):""
else if(q==null)s=": Not greater than or equal to "+A.f(r)
else if(q>r)s=": Not in inclusive range "+A.f(r)+".."+A.f(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.f(r)
return s}}
A.bx.prototype={
gU(){return A.p(this.b)},
gM(){return"RangeError"},
gL(){if(A.p(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.b0.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.bT.prototype={
i(a){return"UnimplementedError: "+this.a}}
A.aX.prototype={
i(a){return"Bad state: "+this.a}}
A.bs.prototype={
i(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.ca(s)+"."}}
A.aW.prototype={
i(a){return"Stack Overflow"},
gE(){return null},
$in:1}
A.cw.prototype={
i(a){return"Exception: "+this.a}}
A.cb.prototype={
i(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(q.length>78)q=B.h.ab(q,0,75)+"..."
return r+"\n"+q}}
A.h.prototype={
gm(a){var s,r=this.gv(this)
for(s=0;r.j();)++s
return s},
A(a,b){var s,r
A.h7(b,"index")
s=this.gv(this)
for(r=b;s.j();)r=r.aa(0,1)
throw A.d(A.eu(b,b.aa(0,r),this,"index"))},
i(a){return A.fT(this,"(",")")}}
A.v.prototype={
i(a){return"null"}}
A.m.prototype={$im:1,
i(a){return"Instance of '"+A.bP(this)+"'"},
gl(a){return A.iI(this)},
toString(){return this.i(this)}}
A.c4.prototype={
i(a){return""},
$iao:1}
A.aZ.prototype={
gm(a){return this.a.length},
i(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.ce.prototype={
i(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.dw.prototype={
$1(a){var s=this.a,r=s.$ti
a=r.h("1/?").a(this.b.h("0/?").a(a))
s=s.a
if((s.a&30)!==0)A.C(A.eD("Future already completed"))
s.ae(r.h("1/").a(a))
return null},
$S:7}
A.dx.prototype={
$1(a){if(a==null)return this.a.a4(new A.ce(a===undefined))
return this.a.a4(a)},
$S:7}
A.cH.prototype={
t(){return Math.random()}}
A.c2.prototype={}
A.dG.prototype={
$0(){var s=this.a
if(s.b)return
s.b=!0
this.b.textContent="Breathe in"},
$S:0}
A.dF.prototype={
$0(){var s,r=this.a
if(!r.b)return
r.b=!1
s=r.a
if(s)++r.f
s=s?"Breathe out":"Hold a little longer"
this.b.textContent=s
r.a=!1},
$S:0}
A.dy.prototype={
$1(a){A.a(a)
if(A.p(a.button)!==0)return
this.a.setPointerCapture(A.p(a.pointerId))
this.b.$0()},
$S:2}
A.dz.prototype={
$1(a){A.a(a)
return this.a.$0()},
$S:1}
A.dA.prototype={
$1(a){return a.preventDefault()},
$S:1}
A.dB.prototype={
$1(a){if(A.t(a.key)!==" "&&A.t(a.key)!=="Enter")return
a.preventDefault()
this.a.$0()},
$S:1}
A.dC.prototype={
$1(a){if(A.t(a.key)===" "||A.t(a.key)==="Enter")this.a.$0()},
$S:1}
A.dD.prototype={
$1(b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=a8.a,b0=Math.min(0.05,(b1-a9.c)/1000)
a9.c=b1
s=a9.e
r=a9.e=B.b.D(s+(a9.b?b0/4:-b0/5),0,1)
q=a9.b
if(q&&r>=0.7)a9.a=!0
if(q&&r===1&&s<1)a8.b.textContent="Now let go slowly"
if(!a9.b&&s>0&&a9.e===0){a8.b.textContent="Hold to breathe in"
a8.c.textContent=B.a.n(B.y,Math.min(a9.f,3))}p=Math.min(1,a9.f*0.34)
q=a9.d
o=q+(Math.max(p,a9.e*0.8)-q)*Math.min(1,b0*2)
a9.d=o
n=A.aw(o,0,1)
q=A.a(a8.d.style)
q.transform="scale("+A.f($.a2()?1:1+A.aw(a9.e,0,1)*0.25)+")"
m=A.fb(a8.e)
l=m.a
k=m.b
j=m.c
i=k/2
h=j/2
g=new A.dE(Math.min(k,j)/2-8)
l.strokeStyle="rgba(188,184,255,"+A.f(n*0.35)+")"
l.lineWidth=1
l.save()
l.translate(i,h)
for(f=0;f<5;++f){a9=g.$1(f)
q=g.$1(f)
l.beginPath()
l.ellipse.apply(l,[0,0,a9,q,0,0,6.283185307179586])
l.stroke()}l.restore()
a9=$.a2()
e=a9?0:(1-n)*16
for(q=a8.f,d=b1/260,c=b1/310,b=0;b<170;++b){a=q[b]
a0=a9?0:b1/(14e3+a.a*5000)
a1=a.b+a0
a0=a.e
a2=i+a.c*k*0.49+Math.sin(d+a0)*e
a3=h+a.d*j*0.49+Math.cos(c+a0*2)*e
a0=Math.cos(a1)
a4=a.a
a5=g.$1(a4)
if(typeof a5!=="number")return A.f9(a5)
a6=Math.sin(a1)
a7=g.$1(a4)
if(typeof a7!=="number")return A.f9(a7)
a8=a4===2?"#ffb25c":"#fff"
l.fillStyle=a8
l.beginPath()
l.arc.apply(l,[a2+(i+a0*a5-a2)*n,a3+(h+a6*a7-a3)*n,a.f,0,6.283185307179586])
l.fill()}},
$S:8}
A.dE.prototype={
$1(a){return this.a*(0.7+a*0.075)},
$S:17}
A.d4.prototype={
$1(a){return this.a.replaceWith(this.b)},
$S:1}
A.cU.prototype={
$3$newTab(a,b,c){var s,r,q=v.G,p=A.a(A.a(q.document).createElement("a"))
p.href=a
p.textContent=b
if(c){p.target="_blank"
p.rel="noopener"}s=A.z("#channels",t.m)
r=A.a(A.a(q.document).createElement("li"))
r.append(p)
s.append(r)},
$2(a,b){return this.$3$newTab(a,b,!1)},
$S:18}
A.cV.prototype={
$2(a,b){var s,r=this.a
if(r.a.length===0)r.a=a
s=A.a(A.a(v.G.document).createElement("button"))
s.className="btn"
s.value=a
s.textContent=b
this.b.append(s)},
$S:19}
A.cW.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j
A.a(a)
a.preventDefault()
s=A.F(a.submitter)
r=this.a
q=A.a7(r.getAttribute("data-subject"))
q.toString
p=A.K([],t.s)
for(r=A.L("[name]",r),o=r.length,n=0;n<r.length;r.length===o||(0,A.a1)(r),++n){m=r[n]
l=A.iv(m)
if(l.length!==0)p.push(A.f(A.a7(m.getAttribute("name")))+": "+l)}k=B.a.aF(p,"\n")
r=s==null?null:A.t(s.value)
if(r==null)r=this.b
p=this.c
switch(r){case"whatsapp":j=A.e1(2,q+"\n\n"+k,B.e,!1)
A.F(A.a(v.G.window).open("https://wa.me/"+$.dQ()+"?text="+j,"_blank","noopener"))
p.textContent="WhatsApp should now be open with your message. Press send there to finish."
break
case"email":A.a(A.a(v.G.window).location).href="mailto:?subject="+A.e1(2,q,B.e,!1)+"&body="+A.e1(2,k,B.e,!1)
p.textContent="Your email app should now be open with your message. Press send there to finish."
break
default:p.textContent="Your message was not sent. Online messages are opening soon, so please check back."}},
$S:2}
A.di.prototype={
$1(a){var s,r,q,p,o,n,m
for(s=this.a,r=s.length,q=v.G,p=0;p<s.length;s.length===r||(0,A.a1)(s),++p){o=s[p]
n=o===a
o.setAttribute("aria-selected",""+n)
m=n?0:-1
o.tabIndex=m
m=A.a7(o.getAttribute("aria-controls"))
A.A(A.F(A.a(q.document).querySelector("#"+A.f(m))).toggleAttribute("hidden",!n))}},
$S:1}
A.df.prototype={
$1(a){return this.b.$1(this.a.a)},
$S:1}
A.dg.prototype={
$1(a){var s,r,q
if(A.t(a.key)!=="ArrowRight"&&A.t(a.key)!=="ArrowLeft")return
s=this.b
r=1-this.a.b
if(!(r>=0&&r<s.length))return A.i(s,r)
q=s[r]
this.c.$1(q)
q.focus()},
$S:1}
A.dh.prototype={
$1(a){return this.a.$1(A.z("#t-"+A.f(A.a7(this.b.getAttribute("data-tab"))),t.m))},
$S:1}
A.dM.prototype={
$1(a){this.b.$1(A.w(a))
this.a.a=A.p(A.a(v.G.window).requestAnimationFrame(this.c.a0()))},
$S:9}
A.dN.prototype={
$2(a,b){var s,r
t.c.a(a)
A.a(b)
s=v.G
r=this.a
A.a(s.window).cancelAnimationFrame(r.a)
if(A.A(J.fC(t.j.b(a)?a:new A.X(a,A.a_(a).h("X<1,e>"))).isIntersecting))r.a=A.p(A.a(s.window).requestAnimationFrame(this.b.a0()))},
$S:3}
A.c3.prototype={}
A.dH.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=$.a2()
if(b)s=0
else{r=$.fx()
s=B.b.D(-A.w(A.a(r.getBoundingClientRect()).top)/(A.p(r.offsetHeight)-A.p(A.a(v.G.window).innerHeight)),0,1)}r=$.U
r+=(s-r)*0.1
$.U=r
if(Math.abs(s-r)<0.0005)$.U=s
q=A.fb($.ei())
p=q.a
o=q.b
n=q.c
m=o<=900
l=A.aw($.U,0.06,0.62)
k=B.b.D(($.U-0.06)/0.94,0,1)
j=m?Math.min(o*0.76,n*0.44)/330:Math.min(n*0.84/480,o*0.42/400)
i=j*Math.pow(26,l)
r=m?o*0.5:o*0.73
h=1-l
g=r*h+o*0.5*l
f=(m?n-j*235:n*0.47)*h+n*0.5*l
if(l<0.98)A.hK(p,a,g,f+20,j*285*(1+l*1.5))
p.save()
if(l<0.995){e=b?0:Math.sin(a/2600)*4*h
p.translate(g,f+e)
p.scale(i,i)
p.translate(-195,-180)
p.clip($.fw())
p.translate(195,180)
r=1/i
p.scale(r,r)
p.translate(-g,-f-e)}A.ib(p,a,o,n,g,f,j,k)
p.restore()
if(!b)A.iw(a)
if(b)return
d=A.aw($.U,0.06,0.62)>0.5
c=$.U>0.06&&!d
if(d!==$.c5||c!==$.ec){$.c5=d
$.ec=c
this.a.$0()}},
$S:8}
A.d3.prototype={
$4(a,b,c,d){var s=this.a,r=A.dm(s,"createRadialGradient",[a,b,0,a,b,c],t.m)
r.addColorStop(0,d)
r.addColorStop(1,"rgba(23,21,63,0)")
s.fillStyle=r
s.fillRect(0,0,this.b,this.c)},
$S:20}
A.dl.prototype={
$2(a,b){var s,r=A.a(a.style)
r.opacity=A.f(b)
s=b<0.02?"hidden":"visible"
r.visibility=s},
$S:21}
A.d2.prototype={
$1(a){var s,r,q
try{s=A.a(A.a(v.G.window).localStorage)
r=$.a2()?"on":"off"
s.setItem("motion",r)}catch(q){return}s=v.G
A.a(A.a(s.window).history).scrollRestoration="manual"
A.a(A.a(s.window).location).reload()},
$S:1}
A.d0.prototype={
$0(){return A.A(A.a($.c6().classList).contains("open"))},
$S:22}
A.d1.prototype={
$1(a){var s,r
A.A(A.a($.c6().classList).toggle("open",a))
s=this.a
s.setAttribute("aria-expanded",""+a)
r=a?"Close":"Menu"
s.textContent=r},
$S:23}
A.cX.prototype={
$1(a){return this.a.$1(!this.b.$0())},
$S:1}
A.cY.prototype={
$1(a){return this.a.$1(!1)},
$S:1}
A.cZ.prototype={
$1(a){if(A.t(A.a(a).key)!=="Escape"||!this.a.$0())return
this.b.$1(!1)
this.c.focus()},
$S:2}
A.d_.prototype={
$1(a){A.a(a)
if(this.a.$0()&&!A.A($.c6().contains(A.F(a.target))))this.b.$1(!1)},
$S:2}
A.dk.prototype={
$1(a){var s,r
for(s=this.a,r=0;r<A.p(s.length);++r)A.A(A.a(A.F(s.item(r)).classList).toggle("on",r===a))},
$S:24}
A.dj.prototype={
$1(a){var s,r,q,p
A.a(a)
s=this.a
if(!A.A(s.a.open))return
for(r=this.b,q=r.$ti,r=new A.aa(r,r.gm(0),q.h("aa<k.E>")),q=q.h("k.E");r.j();){p=r.d
if(p==null)p=q.a(p)
if(p!==s.a)p.open=!1}this.c.$1(s.b)},
$S:2}
A.d5.prototype={
$2(a,b){var s,r,q,p
t.c.a(a)
A.a(b)
s=J.W(t.j.b(a)?a:new A.X(a,A.a_(a).h("X<1,e>")))
r=this.a
while(s.j()){q=s.gk()
p=A.a(q.target)
if(A.A(p.matches(".rise:not(.person)"))){if(!A.A(q.isIntersecting))continue
A.a(p.classList).add("see")
q=r.b
if(q===r)A.C(A.bE(""))
q.unobserve(p)}else A.A(A.a(p.classList).toggle("see",A.A(q.isIntersecting)))}},
$S:3}
A.dJ.prototype={
$1(a){return B.a.aG($.dP(),new A.dK(a),new A.dL())},
$S:25}
A.dK.prototype={
$1(a){return A.w(A.a(A.a(a).getBoundingClientRect()).top)<=this.a},
$S:10}
A.dL.prototype={
$0(){return B.a.gaC($.dP())},
$S:26}
A.dI.prototype={
$1(a){return A.t(a.id)==="top"?$.c5:A.a7(a.getAttribute("data-tone"))==="dark"},
$S:10}
A.dc.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this.a,d=A.a(e.getBoundingClientRect()),c=new A.aZ(""),b=A.cu(),a=A.cu()
for(s=A.aH(this.b,0,t.m),r=J.W(s.a),q=s.b,s=new A.y(r,q,A.T(s).h("y<1>")),p=this.c;s.j();){o=s.c
o=o>=0?new A.O(q+o,r.gk()):A.C(A.Q())
n=o.a
m=A.a(o.b.getBoundingClientRect())
l=A.w(m.left)+A.w(m.width)/2-A.w(d.left)
k=A.w(m.top)+A.w(m.height)/2-A.w(d.top)
if(n===0){o=A.f(l)
c.a+="M"+o+" 0L"+o+" "+A.f(k)}else{o=a.b
if(o===a)A.C(A.bE(""))
j=Math.min(A.iB(o),k-40)
o=b.b
if(o===b)A.C(A.bE(""))
o=A.f(o)
i=b.b
if(i===b)A.C(A.bE(""))
h=A.f((j+k)/2)
g=A.f(l)
g="L"+o+" "+A.f(j)+"C"+A.f(i)+" "+h+" "+g+" "+h+" "+g+" "+A.f(k)
c.a+=g}b.b=l
if(!(n>=0&&n<p.length))return A.i(p,n)
a.b=A.w(A.a(p[n].getBoundingClientRect()).bottom)-A.w(d.top)-24}f=A.a(e.querySelectorAll("path"))
for(n=0;n<A.p(f.length);++n){e=A.F(f.item(n))
e.toString
e.setAttribute("d",c.i(0))}},
$S:0}
A.db.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=A.a(k.a.getBoundingClientRect()),i=$.a2(),h=i?1:B.b.D((A.p(A.a(v.G.window).innerHeight)*0.62-A.w(j.top))/A.w(j.height),0,1),g=A.a(k.b.style)
g.strokeDashoffset=A.f(1-h)
s=h>0?"1":"0"
g.opacity=s
for(g=A.aH(k.c,0,t.m),s=J.W(g.a),r=g.b,g=new A.y(s,r,A.T(g).h("y<1>")),q=k.d,p=v.G;g.j();){o=g.c
o=o>=0?new A.O(r+o,s.gk()):A.C(A.Q())
n=o.a
if(!(n>=0&&n<q.length))return A.i(q,n)
m=A.a(q[n].getBoundingClientRect())
o=A.a(o.b.classList)
l=i||A.w(m.top)+A.w(m.height)/2<A.p(A.a(p.window).innerHeight)*0.62
A.A(o.toggle("lit",l))}},
$S:0}
A.dd.prototype={
$0(){var s=this.a
if(s.a)return
s.a=!0
A.p(A.a(v.G.window).requestAnimationFrame(A.S(new A.de(s,this.b))))},
$S:0}
A.de.prototype={
$1(a){A.w(a)
this.a.a=!1
A.fg()
this.b.$0()},
$S:9}
A.d7.prototype={
$2(a,b){t.c.a(a)
A.a(b)
this.a.$0()},
$S:3}
A.d8.prototype={
$1(a){A.a(a)
return this.a.$0()},
$S:1}
A.d9.prototype={
$1(a){A.a(a)
return this.a.$0()},
$S:1}
A.da.prototype={
$1(a){A.a(a)
return this.a.$0()},
$S:1}
A.dT.prototype={}
A.b3.prototype={}
A.bY.prototype={}
A.c_.prototype={}
A.cv.prototype={
$1(a){return this.a.$1(A.a(a))},
$S:1};(function aliases(){var s=J.a5.prototype
s.ac=s.i})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0
s(A,"iy","hf",4)
s(A,"iz","hg",4)
s(A,"iA","hh",4)
r(A,"f5","io",0)
s(A,"iC","hM",1)
r(A,"iT","fg",0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.m,null)
q(A.m,[A.dV,J.by,A.aV,J.aA,A.h,A.aC,A.n,A.aa,A.y,A.B,A.b9,A.bt,A.cj,A.cf,A.bb,A.a3,A.bC,A.ct,A.N,A.c0,A.cP,A.cN,A.P,A.bX,A.b4,A.D,A.bW,A.aY,A.cm,A.k,A.aD,A.bu,A.cR,A.c9,A.aW,A.cw,A.cb,A.v,A.c4,A.aZ,A.ce,A.cH,A.c2,A.c3,A.dT,A.c_])
q(J.by,[J.bA,J.aJ,J.aM,J.aL,J.aN,J.aK,J.ak])
q(J.aM,[J.a5,J.q,A.al,A.aQ])
q(J.a5,[J.bO,J.b_,J.a4])
r(J.bz,A.aV)
r(J.cc,J.q)
q(J.aK,[J.aI,J.bB])
q(A.h,[A.ap,A.aG])
r(A.bh,A.ap)
r(A.b2,A.bh)
r(A.X,A.b2)
q(A.n,[A.a9,A.Y,A.bD,A.bU,A.bQ,A.bZ,A.bo,A.M,A.b0,A.bT,A.aX,A.bs])
r(A.aF,A.aG)
q(A.b9,[A.cJ,A.cK,A.cL])
r(A.O,A.cJ)
r(A.c1,A.cK)
r(A.ba,A.cL)
r(A.aE,A.bt)
r(A.aS,A.Y)
q(A.a3,[A.bq,A.br,A.bS,A.dr,A.dt,A.cq,A.cp,A.cF,A.ch,A.co,A.dw,A.dx,A.dy,A.dz,A.dA,A.dB,A.dC,A.dD,A.dE,A.d4,A.cU,A.cW,A.di,A.df,A.dg,A.dh,A.dM,A.dH,A.d3,A.d2,A.d1,A.cX,A.cY,A.cZ,A.d_,A.dk,A.dj,A.dJ,A.dK,A.dI,A.de,A.d8,A.d9,A.da,A.cv])
q(A.bS,[A.bR,A.aB])
q(A.br,[A.ds,A.cG,A.cd,A.cV,A.dN,A.dl,A.d5,A.d7])
q(A.aQ,[A.bF,A.am])
q(A.am,[A.b5,A.b7])
r(A.b6,A.b5)
r(A.aO,A.b6)
r(A.b8,A.b7)
r(A.aP,A.b8)
q(A.aO,[A.bG,A.bH])
q(A.aP,[A.bI,A.bJ,A.bK,A.bL,A.bM,A.aR,A.bN])
r(A.bc,A.bZ)
q(A.bq,[A.cr,A.cs,A.cO,A.cx,A.cB,A.cA,A.cz,A.cy,A.cE,A.cD,A.cC,A.ci,A.cn,A.d6,A.dG,A.dF,A.d0,A.dL,A.dc,A.db,A.dd])
r(A.b1,A.bX)
r(A.bw,A.aD)
r(A.bV,A.bw)
r(A.cl,A.bu)
q(A.M,[A.aT,A.bx])
r(A.b3,A.aY)
r(A.bY,A.b3)
s(A.bh,A.k)
s(A.b5,A.k)
s(A.b6,A.B)
s(A.b7,A.k)
s(A.b8,A.B)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",c:"double",a0:"num",o:"String",I:"bool",v:"Null",j:"List",m:"Object",j6:"Map",e:"JSObject"},mangledNames:{},types:["~()","~(e)","v(e)","v(q<m?>,e)","~(~())","v(@)","v()","~(@)","~(c)","v(c)","I(e)","@(@)","@(@,o)","@(o)","v(~())","v(m,ao)","~(m?,m?)","c(b)","~(o,o{newTab:I})","~(o,o)","~(c,c,c,o)","~(e,c)","I()","~(I)","~(b)","e(a0)","e()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.O&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.c1&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"7;colour,pace,rx,ry,size,start,tilt":a=>b=>b instanceof A.ba&&A.iU(a,b.a)}}
A.hx(v.typeUniverse,JSON.parse('{"bO":"a5","b_":"a5","a4":"a5","j7":"al","q":{"j":["1"],"e":[],"h":["1"]},"bA":{"I":[],"l":[]},"aJ":{"l":[]},"aM":{"e":[]},"a5":{"e":[]},"bz":{"aV":[]},"cc":{"q":["1"],"j":["1"],"e":[],"h":["1"]},"aA":{"aj":["1"]},"aK":{"c":[],"a0":[]},"aI":{"c":[],"b":[],"a0":[],"l":[]},"bB":{"c":[],"a0":[],"l":[]},"ak":{"o":[],"cg":[],"l":[]},"ap":{"h":["2"]},"aC":{"aj":["2"]},"b2":{"k":["2"],"j":["2"],"ap":["1","2"],"h":["2"]},"X":{"b2":["1","2"],"k":["2"],"j":["2"],"ap":["1","2"],"h":["2"],"k.E":"2"},"a9":{"n":[]},"aa":{"aj":["1"]},"aG":{"h":["+(b,1)"]},"aF":{"aG":["1"],"h":["+(b,1)"]},"y":{"aj":["+(b,1)"]},"aE":{"bt":["1","2"]},"aS":{"Y":[],"n":[]},"bD":{"n":[]},"bU":{"n":[]},"bb":{"ao":[]},"a3":{"a8":[]},"bq":{"a8":[]},"br":{"a8":[]},"bS":{"a8":[]},"bR":{"a8":[]},"aB":{"a8":[]},"bQ":{"n":[]},"bC":{"cg":[]},"al":{"e":[],"l":[]},"aQ":{"e":[]},"bF":{"e":[],"l":[]},"am":{"E":["1"],"e":[]},"aO":{"k":["c"],"j":["c"],"E":["c"],"e":[],"h":["c"],"B":["c"]},"aP":{"k":["b"],"j":["b"],"E":["b"],"e":[],"h":["b"],"B":["b"]},"bG":{"k":["c"],"j":["c"],"E":["c"],"e":[],"h":["c"],"B":["c"],"l":[],"k.E":"c"},"bH":{"k":["c"],"j":["c"],"E":["c"],"e":[],"h":["c"],"B":["c"],"l":[],"k.E":"c"},"bI":{"k":["b"],"j":["b"],"E":["b"],"e":[],"h":["b"],"B":["b"],"l":[],"k.E":"b"},"bJ":{"k":["b"],"j":["b"],"E":["b"],"e":[],"h":["b"],"B":["b"],"l":[],"k.E":"b"},"bK":{"k":["b"],"j":["b"],"E":["b"],"e":[],"h":["b"],"B":["b"],"l":[],"k.E":"b"},"bL":{"k":["b"],"j":["b"],"E":["b"],"e":[],"h":["b"],"B":["b"],"l":[],"k.E":"b"},"bM":{"k":["b"],"j":["b"],"E":["b"],"e":[],"h":["b"],"B":["b"],"l":[],"k.E":"b"},"aR":{"k":["b"],"j":["b"],"E":["b"],"e":[],"h":["b"],"B":["b"],"l":[],"k.E":"b"},"bN":{"dY":[],"k":["b"],"j":["b"],"E":["b"],"e":[],"h":["b"],"B":["b"],"l":[],"k.E":"b"},"bZ":{"n":[]},"bc":{"Y":[],"n":[]},"P":{"n":[]},"b1":{"bX":["1"]},"D":{"ai":["1"]},"bw":{"aD":["o","j<b>"]},"bV":{"aD":["o","j<b>"]},"c":{"a0":[]},"b":{"a0":[]},"j":{"h":["1"]},"o":{"cg":[]},"bo":{"n":[]},"Y":{"n":[]},"M":{"n":[]},"aT":{"n":[]},"bx":{"n":[]},"b0":{"n":[]},"bT":{"n":[]},"aX":{"n":[]},"bs":{"n":[]},"aW":{"n":[]},"c4":{"ao":[]},"b3":{"aY":["1"]},"bY":{"b3":["1"],"aY":["1"]},"fS":{"j":["b"],"h":["b"]},"dY":{"j":["b"],"h":["b"]},"hd":{"j":["b"],"h":["b"]},"fQ":{"j":["b"],"h":["b"]},"hb":{"j":["b"],"h":["b"]},"fR":{"j":["b"],"h":["b"]},"hc":{"j":["b"],"h":["b"]},"fO":{"j":["c"],"h":["c"]},"fP":{"j":["c"],"h":["c"]}}'))
A.hw(v.typeUniverse,JSON.parse('{"bh":2,"am":1,"bu":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.at
return{n:s("P"),C:s("n"),Z:s("a8"),U:s("h<@>"),O:s("q<e>"),s:s("q<o>"),b:s("q<@>"),c:s("q<m?>"),T:s("aJ"),m:s("e"),g:s("a4"),p:s("E<@>"),j:s("j<e>"),d:s("j<@>"),P:s("v"),K:s("m"),L:s("j8"),e:s("+()"),l:s("ao"),N:s("o"),R:s("l"),f:s("Y"),B:s("b_"),a:s("bY<e>"),_:s("D<@>"),h:s("D<b>"),G:s("c2"),y:s("I"),q:s("I(m)"),i:s("c"),z:s("@"),W:s("@()"),v:s("@(m)"),Q:s("@(m,ao)"),S:s("b"),V:s("ai<v>?"),A:s("e?"),X:s("m?"),u:s("o?"),F:s("b4<@,@>?"),k:s("I?"),I:s("c?"),t:s("b?"),w:s("a0?"),Y:s("~()?"),o:s("a0"),H:s("~"),M:s("~()")}})();(function constants(){var s=hunkHelpers.makeConstList
B.v=J.by.prototype
B.a=J.q.prototype
B.d=J.aI.prototype
B.b=J.aK.prototype
B.h=J.ak.prototype
B.w=J.a4.prototype
B.x=J.aM.prototype
B.l=J.bO.prototype
B.i=J.b_.prototype
B.j=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.m=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.r=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.n=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.q=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.p=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.o=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.k=function(hooks) { return hooks; }

B.e=new A.bV()
B.t=new A.cl()
B.c=new A.cm()
B.u=new A.cH()
B.f=new A.c4()
B.y=s(["\xa0","That was one. Try another.","Two. Notice your shoulders.","Three slow breaths. The noise has found its place."],t.s)
B.C=new A.ba(["#ffb25c",9000,1.12,0.38,9,0,-0.3])
B.D=new A.ba(["#5a54d6",14e3,1.3,0.5,12,2.4,0.25])
B.z=s([B.C,B.D],A.at("q<+colour,pace,rx,ry,size,start,tilt(o,b,c,c,c,c,c)>"))
B.B={sugandhya:0,shanika:1}
B.A=new A.aE(B.B,["images/sugandhya.webp","images/shanika.webp"],A.at("aE<o,o>"))
B.E=A.V("j2")
B.F=A.V("j3")
B.G=A.V("fO")
B.H=A.V("fP")
B.I=A.V("fQ")
B.J=A.V("fR")
B.K=A.V("fS")
B.L=A.V("hb")
B.M=A.V("hc")
B.N=A.V("hd")
B.O=A.V("dY")})();(function staticFields(){$.cI=null
$.H=A.K([],A.at("q<m>"))
$.ep=null
$.eo=null
$.f8=null
$.f3=null
$.fc=null
$.dp=null
$.du=null
$.ed=null
$.cM=A.K([],A.at("q<j<m>?>"))
$.aq=null
$.bi=null
$.bj=null
$.e5=!1
$.r=B.c
$.U=0
$.c5=!1
$.ec=!1})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"j5","fi",()=>A.dq("_$dart_dartClosure"))
s($,"j4","dO",()=>A.dq("_$dart_dartClosure_dartJSInterop"))
s($,"js","fz",()=>A.K([new J.bz()],A.at("q<aV>")))
s($,"j9","fj",()=>A.Z(A.ck({
toString:function(){return"$receiver$"}})))
s($,"ja","fk",()=>A.Z(A.ck({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"jb","fl",()=>A.Z(A.ck(null)))
s($,"jc","fm",()=>A.Z(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"jf","fp",()=>A.Z(A.ck(void 0)))
s($,"jg","fq",()=>A.Z(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"je","fo",()=>A.Z(A.eF(null)))
s($,"jd","fn",()=>A.Z(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"ji","fs",()=>A.Z(A.eF(void 0)))
s($,"jh","fr",()=>A.Z(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"jj","eg",()=>A.he())
s($,"jk","ft",()=>A.eB("^[\\-\\.0-9A-Z_a-z~]*$"))
s($,"jx","dQ",()=>B.h.aI("",A.eB("\\D"),""))
s($,"jz","a2",()=>{var r=t.m,q=A.eb(A.eb(A.fd(),"document",r),"documentElement",t.A)
q.toString
return A.eV(A.eb(q,"classList",r),"contains","still",t.y)})
s($,"jy","ek",()=>B.u)
s($,"jp","fx",()=>A.z("#top",t.m))
s($,"ju","ei",()=>A.z("#sky",t.m))
s($,"jm","fu",()=>A.z("#heroCopy",t.m))
s($,"jq","fy",()=>A.z("#inside",t.m))
s($,"jn","fv",()=>A.L(".feelings i",null))
s($,"jo","fw",()=>A.hF(A.hR(A.fd(),"Path2D"),A.ha("M110 480C118 430 120 390 100 350C60 310 40 250 45 190C52 90 130 25 215 25C290 25 335 75 338 135C339 155 333 165 335 178C342 200 362 222 372 240C377 250 368 256 352 258C348 266 352 272 358 280C361 287 356 291 346 293C354 297 358 304 353 312C349 319 342 320 342 326C344 340 346 356 334 368C318 382 285 378 262 374C246 390 244 430 262 480C275 505 330 520 380 545C440 575 470 620 480 760L-60 760C-50 620 -30 570 20 540C70 525 105 510 110 480Z"),t.m))
s($,"jv","fA",()=>{var r,q,p=J.dU(620,A.at("c3"))
for(r=0;r<620;++r){q=$.ek()
p[r]=new A.c3(q.t()*2-1,q.t()*2-1,0.3+q.t()*0.9,0.5+q.t()*1.5,q.t()*7)}return p})
s($,"jl","c6",()=>A.z("#bar",t.m))
s($,"jw","ej",()=>A.z("#track",t.m))
s($,"jr","eh",()=>A.L("a",$.ej()))
s($,"jt","dP",()=>{var r,q,p,o,n,m,l=A.K([],t.O)
for(r=$.eh(),q=r.length,p=t.u,o=t.m,n=0;n<r.length;r.length===q||(0,A.a1)(r),++n){m=A.eV(r[n],"getAttribute","href",p)
m.toString
l.push(A.z(m,o))}return l})})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.al,SharedArrayBuffer:A.al,ArrayBufferView:A.aQ,DataView:A.bF,Float32Array:A.bG,Float64Array:A.bH,Int16Array:A.bI,Int32Array:A.bJ,Int8Array:A.bK,Uint16Array:A.bL,Uint32Array:A.bM,Uint8ClampedArray:A.aR,CanvasPixelArray:A.aR,Uint8Array:A.bN})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.am.$nativeSuperclassTag="ArrayBufferView"
A.b5.$nativeSuperclassTag="ArrayBufferView"
A.b6.$nativeSuperclassTag="ArrayBufferView"
A.aO.$nativeSuperclassTag="ArrayBufferView"
A.b7.$nativeSuperclassTag="ArrayBufferView"
A.b8.$nativeSuperclassTag="ArrayBufferView"
A.aP.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.iR
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()