import {readFile,writeFile} from "node:fs/promises";
const root=new URL("../dist/",import.meta.url);
let html=await readFile(new URL("index.html",root),"utf8");
for(const match of html.matchAll(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/g)){
 const js=await readFile(new URL(match[1].replace(/^\//,""),root),"utf8");
 html=html.replace(match[0],()=>'<script type="module">'+js.replace(/<\/script/gi,"<\\/script")+"</script>");
}
for(const match of html.matchAll(/<link\b[^>]*href="([^"]+\.css)"[^>]*>/g)){
 const css=await readFile(new URL(match[1].replace(/^\//,""),root),"utf8");
 html=html.replace(match[0],()=>"<style>"+css+"</style>");
}
const policy="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'";
html=html.replace("<head>",()=>'<head><meta http-equiv="Content-Security-Policy" content="'+policy+'"><link rel="icon" href="data:,">');
const license=await readFile(new URL("../THIRD_PARTY_NOTICES.txt",import.meta.url),"utf8");
const standalone=html+"\n<!-- React, React DOM, Scheduler\n"+license+"-->";
for(const name of ["Chip_to_Board.html","Packaging_Lab_M4.html"]) await writeFile(new URL(name,root),standalone);
