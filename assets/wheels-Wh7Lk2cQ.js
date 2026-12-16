import{r as e,t}from"./jsx-runtime-BkSabwWG.js";import{O as n,t as r}from"./link-BLGej3fo.js";
/* Wheels & Center Locks: product page for release 01 (Center Lock and Wheel Package). */
var R=e(n()),j=t(),x=j.jsx,y=j.jsxs;
var VIEWS=[
{src:`/assets/wheel-face.webp`,w:1024,h:1024,alt:`Upscale Division forged wheel, face on, polished finish with center lock`,label:`Wheel face`},
{src:`/assets/wheel-three-quarter.webp`,w:1024,h:1024,alt:`Upscale Division forged wheel, three-quarter view`,label:`Wheel three-quarter`},
{src:`/assets/wheel-barrel.webp`,w:1024,h:1024,alt:`Upscale Division forged wheel, barrel and spoke profile`,label:`Wheel barrel`},
{src:`/assets/c6-gtx-rear-arch.webp`,w:1472,h:1104,alt:`Forged multi-spoke wheel with center lock nut, red caliper and drilled rotor`,label:`Wheel detail`},
{src:`/assets/c6-gtx-rear-quarter.webp`,w:1472,h:1104,alt:`Rear quarter of the C6 GTX on the wheel package`,label:`Rear quarter`},
{src:`/assets/c6-gtx-profile.webp`,w:2000,h:667,alt:`C6 GTX side profile on the staggered wheel package`,label:`Side profile`},
{src:`/assets/c6-gtx-three-quarter.webp`,w:1760,h:880,alt:`C6 GTX front and rear three-quarter on the wheel package`,label:`Three-quarter`}];
var PACKAGES=[
{id:`complete`,name:`Complete package`,text:`Forged wheels with the center lock conversion, ready to fit.`},
{id:`conversion`,name:`Conversion only`,text:`Center lock hubs, drive pins and nuts for your own center lock wheels.`}];
var HIGHLIGHTS=[
{code:`CL-01`,name:`Center lock conversion`,text:`Replaces the factory five-lug hubs with a single central nut and drive pins, motorsport style. Faster wheel changes, cleaner look.`},
{code:`WH-02`,name:`Forged wheels`,text:`Split multi-spoke forged design in polished or satin black, with a staggered fitment that fills the widened arches.`},
{code:`FT-03`,name:`Made for the C6`,text:`Developed on the C6 GTX widebody and fitted around factory hardpoints. Bolts on, no cutting.`}];
var PARTS=[
[`01`,`Hub adapters`,`Machined hubs that replace the five-lug pattern with a center lock spline.`],
[`02`,`Drive pins`,`Hardened pins transfer torque between hub and wheel, so the nut only clamps.`],
[`03`,`Center lock nuts`,`One nut per corner, colour-coded left and right so each side tightens the right way.`],
[`04`,`Safety retainers`,`A spring clip through each nut, a second lock in case the nut ever backs off.`],
[`05`,`Torque socket`,`Matching socket for the center nuts, included with every package.`]];
var SPECS=[
[`Vehicle`,`C6 Corvette, 2005–2013`],
[`Developed on`,`C6 GTX widebody`],
[`Construction`,`Forged, multi-spoke`],
[`Finish`,`Polished, satin black`],
[`Fitment`,`Staggered front / rear`],
[`Diameter & width`,`To be confirmed`],
[`Retention`,`Center lock, single nut`],
[`In the box`,`Wheels, hubs, drive pins, nuts, retainers, socket`],
[`Release`,`Q1 2027`],
[`Price`,`Announced at release`]];
var MAIL=`mailto:upscaledivision@gmail.com?subject=Center%20lock%20and%20wheel%20package%20interest`;
function Preview(){let[i,s]=(0,R.useState)(0),v=VIEWS[i];return y(`div`,{className:`wh-preview`,children:[
x(`div`,{className:`wh-stage`,children:x(`img`,{src:v.src,alt:v.alt,width:v.w,height:v.h,fetchPriority:i===0?`high`:`auto`,className:v.w===v.h?`wh-sq`:v.w/v.h>2?`wh-wide`:``},v.src)}),
x(`div`,{className:`wh-thumbs`,role:`group`,"aria-label":`Choose a view`,children:VIEWS.map((t,k)=>y(`button`,{type:`button`,onClick:()=>s(k),"aria-pressed":k===i,className:`wh-thumb`,children:[x(`img`,{src:t.src,alt:``,loading:`lazy`,decoding:`async`}),x(`span`,{className:`label-mono`,children:t.label})]},t.src))})]})}
function Buy(){let[p,s]=(0,R.useState)(PACKAGES[0].id),c=PACKAGES.find(e=>e.id===p);return y(`div`,{className:`wh-buy`,children:[
x(r,{to:`/automotive`,className:`label-mono text-muted-foreground`,children:`← Automotive / Release 01`}),
x(`h1`,{className:`display wh-h1`,children:`Wheels & Center Locks`}),
x(`p`,{className:`label-mono mt-3 text-muted-foreground`,children:`C6 Corvette · Center Lock and Wheel Package`}),
y(`div`,{className:`wh-status`,children:[x(`span`,{className:`wh-dot`}),x(`span`,{className:`label-mono`,children:`Pre-release · Q1 2027`})]}),
x(`p`,{className:`mt-6 text-sm text-muted-foreground`,children:`The first Upscale Division release. A purpose-built center lock conversion paired with a bespoke forged wheel, developed on the C6 GTX and ready for any C6.`}),
x(`p`,{className:`label-mono mt-10`,children:`Package`}),
x(`div`,{className:`wh-opts`,children:PACKAGES.map(e=>x(`button`,{type:`button`,onClick:()=>s(e.id),"aria-pressed":p===e.id,className:`wh-opt`,children:e.name},e.id))}),
x(`p`,{className:`wh-opt-text text-sm text-muted-foreground`,children:c.text}),
x(`div`,{className:`wh-cta`,children:x(`a`,{href:MAIL,className:`label-mono wh-btn`,children:`Register interest`})}),
x(`p`,{className:`label-mono mt-4 text-muted-foreground`,children:`Price announced at release`})]})}
function o(){return y(`div`,{className:`auto bg-background text-foreground`,children:[
x(`section`,{className:`wh-top`,children:y(`div`,{className:`wh-top-in`,children:[x(Preview,{}),x(Buy,{})]})}),
x(`section`,{className:`wh-sec`,children:y(`div`,{className:`wh-in`,children:[
x(`p`,{className:`label-mono text-muted-foreground`,children:`What it is`}),
x(`div`,{className:`wh-hl`,children:HIGHLIGHTS.map(e=>y(`div`,{className:`wh-hl-item`,children:[x(`p`,{className:`label-mono text-accent`,children:e.code}),x(`h3`,{className:`display wh-h3`,children:e.name}),x(`p`,{className:`mt-4 text-sm text-muted-foreground`,children:e.text})]},e.code))})]})}),
x(`section`,{className:`wh-sec`,children:y(`div`,{className:`wh-in`,children:[y(`div`,{className:`c6g-head`,children:[x(`p`,{className:`label-mono text-muted-foreground`,children:`The wheel`}),x(`p`,{className:`label-mono text-accent`,children:`Studio renders`})]}),x(`h2`,{className:`display wh-h2`,children:`Forged. Split-spoke. Center lock.`}),x(`div`,{className:`wh-wgrid`,children:[y(`figure`,{className:`wh-wfig`,children:[x(`img`,{src:`/assets/wheel-face.webp`,alt:`Forged wheel face on, polished finish`,width:1024,height:1024,loading:`lazy`,decoding:`async`}),y(`figcaption`,{className:`label-mono`,children:[x(`span`,{className:`text-accent`,children:`01`}),x(`span`,{children:`Face`})]})]}),y(`figure`,{className:`wh-wfig`,children:[x(`img`,{src:`/assets/wheel-three-quarter.webp`,alt:`Forged wheel three-quarter view`,width:1024,height:1024,loading:`lazy`,decoding:`async`}),y(`figcaption`,{className:`label-mono`,children:[x(`span`,{className:`text-accent`,children:`02`}),x(`span`,{children:`Three-quarter`})]})]}),y(`figure`,{className:`wh-wfig`,children:[x(`img`,{src:`/assets/wheel-barrel.webp`,alt:`Forged wheel barrel and spoke profile`,width:1024,height:1024,loading:`lazy`,decoding:`async`}),y(`figcaption`,{className:`label-mono`,children:[x(`span`,{className:`text-accent`,children:`03`}),x(`span`,{children:`Barrel`})]})]})]})]})}),y(`section`,{className:`wh-split`,children:[
x(`img`,{src:`/assets/c6-gtx-rear-quarter.webp`,alt:`Center lock nut and forged wheel on the C6 GTX rear quarter`,width:1472,height:1104,loading:`lazy`,decoding:`async`}),
y(`div`,{className:`wh-split-text`,children:[
x(`p`,{className:`label-mono text-accent`,children:`The conversion`}),
x(`h2`,{className:`display wh-h2`,children:`One nut. Five parts.`}),
x(`ol`,{className:`wh-parts`,children:PARTS.map(([n,t,d])=>y(`li`,{children:[x(`span`,{className:`label-mono text-accent`,children:n}),y(`div`,{children:[x(`p`,{className:`wh-part-name`,children:t}),x(`p`,{className:`text-sm text-muted-foreground`,children:d})]})]},n))})]})]}),
x(`section`,{className:`wh-sec`,children:y(`div`,{className:`wh-in wh-spec-grid`,children:[
y(`div`,{children:[x(`p`,{className:`label-mono text-muted-foreground`,children:`Specification`}),x(`h2`,{className:`display wh-h2`,children:`The details`}),x(`p`,{className:`mt-6 text-sm text-muted-foreground wh-note`,children:`Preliminary. Final sizes, offsets and pricing are confirmed at release; everyone who registers interest hears first.`})]}),
x(`dl`,{className:`wh-specs`,children:SPECS.map(([e,t])=>y(`div`,{children:[x(`dt`,{className:`label-mono text-muted-foreground`,children:e}),x(`dd`,{children:t})]},e))})]})}),
x(`section`,{className:`wh-sec`,children:y(`div`,{className:`wh-in`,children:[
y(`div`,{className:`c6g-head`,children:[x(`p`,{className:`label-mono text-muted-foreground`,children:`On the car`}),x(`p`,{className:`label-mono text-accent`,children:`C6 GTX`})]}),
y(`figure`,{className:`c6g-fig`,children:[x(`img`,{src:`/assets/c6-gtx-profile.webp`,alt:`C6 GTX side profile showing the staggered wheel package`,width:2000,height:667,loading:`lazy`,decoding:`async`}),y(`figcaption`,{className:`label-mono`,children:[x(`span`,{className:`text-accent`,children:`01`}),x(`span`,{children:`Staggered stance, side profile`})]})]}),
y(`figure`,{className:`c6g-fig`,children:[x(`img`,{src:`/assets/c6-gtx-three-quarter.webp`,alt:`C6 GTX front and rear three-quarter on the wheel package`,width:1760,height:880,loading:`lazy`,decoding:`async`}),y(`figcaption`,{className:`label-mono`,children:[x(`span`,{className:`text-accent`,children:`02`}),x(`span`,{children:`Front & rear three-quarter`})]})]})]})}),
x(`section`,{className:`wh-sec`,children:y(`div`,{className:`wh-in wh-end`,children:[
y(`div`,{children:[x(`p`,{className:`label-mono text-accent`,children:`Release 01 · Q1 2027`}),x(`h2`,{className:`display wh-h2`,children:`Be first in line.`}),x(`p`,{className:`mt-6 text-sm text-muted-foreground wh-note`,children:`The first run is limited. Register interest and we'll contact you before allocations open.`})]}),
y(`div`,{className:`wh-end-actions`,children:[x(`div`,{className:`wh-cta`,children:x(`a`,{href:MAIL,className:`label-mono wh-btn`,children:`Register interest`})}),x(r,{to:`/c6-gtx`,className:`label-mono wh-link`,children:`See the C6 GTX →`})]})]})})]})}
export{o as component};
