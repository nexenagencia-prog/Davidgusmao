import {mkdir,writeFile,readFile} from "node:fs/promises";
const source="https://althea-ortho.framer.website/";
const response=await fetch(source,{signal:AbortSignal.timeout(25000),headers:{"User-Agent":"Mozilla/5.0"}});
if(!response.ok)throw Error("Template unavailable: "+response.status);
let html=await response.text();
if(!html.includes("data-framer-hydrate-v2")||!html.includes("Funnel Display")||html.length<100000)throw Error("Reference HTML not valid");
html=html.replace(/<html lang="en"/,'<html lang="pt-BR"').replace(/<title>[\s\S]*?<\/title>/,'<title>Dr. David Gusmão</title>').replace(/<link rel="canonical"[^>]*>/i,'<link rel="canonical" href="https://davidgusmao.vercel.app/">').replace(/<meta property="og:url"[^>]*>/i,'<meta property="og:url" content="https://davidgusmao.vercel.app/">').replace(/<meta (?:name|property)="(?:description|og:description|twitter:description)"[^>]*>/gi,'').replace(/<meta (?:name|property)="(?:og:title|twitter:title)"[^>]*>/gi,'').replace(/<script\b[^>]*src="https:\/\/events\.framer\.com\/[^"]*"[^>]*>[\s\S]*?<\/script>/gi,'');
html=html.replace('</head>','<meta name="description" content="Dr. David Gusmão, médico ortopedista focado em quadril e cartilagem. Porto Alegre, São Paulo e telemedicina."><meta property="og:title" content="Dr. David Gusmão"><style>html:not(.dg-ready) body{visibility:hidden}a[aria-disabled=true]{cursor:default}a[hidden]{display:none!important}</style></head>');
html=html.replace('</body>','<script src="/david-content.js"></script></body>');
await mkdir("dist",{recursive:true});

const logoUrl="https://framerusercontent.com/images/h8tJi8CO0cOdMGfjD1xhx7LFt0.png?width=118&height=112";
const logoResponse=await fetch(logoUrl,{signal:AbortSignal.timeout(20000)});
if(!logoResponse.ok||!logoResponse.headers.get("content-type")?.includes("image/png"))throw Error("Menu logo unavailable");
const logo=Buffer.from(await logoResponse.arrayBuffer());
if(logo.length<100||logo.readUInt32BE(0)!==0x89504e47)throw Error("Invalid menu logo PNG");
await writeFile("dist/favicon.png",logo);
html=html.replace(/<link\b[^>]*\brel=["'](?:icon|shortcut icon|apple-touch-icon)["'][^>]*>/gi,"");
html=html.replace("</head>",'<link rel="icon" type="image/png" href="/favicon.png?v=dg1"><link rel="apple-touch-icon" href="/favicon.png?v=dg1"></head>');

await writeFile("dist/index.html",html);await writeFile("dist/david-content.js",await readFile("david-content.js"));console.log("Original Althea source preserved: "+html.length+" characters; native Framer style and runtime retained.");

await writeFile("dist/hero-quadril.webp",await readFile("hero-quadril.webp"));

await writeFile("dist/david-retrato.webp",await readFile("david-retrato.webp"));

await writeFile("dist/david-retrato-hd.webp",await readFile("david-retrato-hd.webp"));
await writeFile("dist/hero-quadril.gif",await readFile("hero-quadril.gif"));

await writeFile("dist/diagnostico-quadril.webp",await readFile("diagnostico-quadril.webp"));

await writeFile("dist/diagnostico-lateral.webp",await readFile("diagnostico-lateral.webp"));

await writeFile("dist/diagnostico-quadril.gif",await readFile("diagnostico-quadril.gif"));
await writeFile("dist/diagnostico-poster.webp",await readFile("diagnostico-poster.webp"));

await writeFile("dist/recuperacao-quadril.gif",await readFile("recuperacao-quadril.gif"));
await writeFile("dist/recuperacao-poster.webp",await readFile("recuperacao-poster.webp"));

await writeFile("dist/telemedicina.webp",await readFile("telemedicina.webp"));

await writeFile("dist/artigo-protese-quadril.webp",await readFile("artigo-protese-quadril.webp"));
await writeFile("dist/artigo-infiltracao-joelho.webp",await readFile("artigo-infiltracao-joelho.webp"));
await writeFile("dist/artigo-artrose.webp",await readFile("artigo-artrose.webp"));

await mkdir("dist/artigos",{recursive:true});
for (const file of ["estilo.css","protese-de-quadril.html","infiltracoes-no-joelho.html","anti-inflamatorios-artrose.html"]) await writeFile("dist/artigos/"+file,await readFile("artigos/"+file));

await writeFile("dist/condicao-joelho.webp",await readFile("condicao-joelho.webp"));
await writeFile("dist/condicao-quadril.webp",await readFile("condicao-quadril.webp"));
await writeFile("dist/condicao-cartilagem.webp",await readFile("condicao-cartilagem.webp"));
await writeFile("dist/mapa-3d.webp",await readFile("mapa-3d.webp"));

await writeFile("dist/mapa-real.html",await readFile("mapa-real.html"));

// Publicly licensed city photographs. Store locally for reliable loading.
const cityPhotos=[{"file":"formacao-bologna.jpg","url":"https://upload.wikimedia.org/wikipedia/commons/a/af/Piazza_Maggiore_-_Panoramica.jpg"},{"file":"formacao-exeter.jpg","url":"https://upload.wikimedia.org/wikipedia/commons/9/94/Exeter_-_Cathedral_western_fa%C3%A7ade_01.jpg"},{"file":"formacao-eua.jpg","url":"https://upload.wikimedia.org/wikipedia/commons/9/97/Chicago_Skyline_Illinois.jpg"}];
for(const city of cityPhotos){try{const res=await fetch(city.url,{signal:AbortSignal.timeout(20000),headers:{"User-Agent":"DavidGusmaoWebsite/1.0 (https://davidgusmao.vercel.app/; city photo attribution)"}});if(!res.ok||!res.headers.get("content-type")?.includes("image/jpeg"))throw Error("Photo HTTP "+res.status);const bytes=Buffer.from(await res.arrayBuffer());if(bytes.length<1000||bytes[0]!==255||bytes[1]!==216)throw Error("Invalid JPEG");await writeFile("dist/"+city.file,bytes);console.log("City photo: "+city.file+" "+bytes.length)}catch(err){console.warn("Local image unavailable; browser uses original URL: "+city.file+" "+err.message)}}
