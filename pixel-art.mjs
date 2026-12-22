// Original 1-bit letter masks with three-tone faces and stepped extrusion.
// Run node pixel-art.mjs to re-render the checked-in SVG files.
import {writeFileSync} from "node:fs"
const masks={
 G:[62,127,99,96,111,99,99,127,62],
 E:[127,127,96,124,124,96,96,127,127],
 R:[126,127,99,99,126,124,110,103,99],
 O:[62,127,99,99,99,99,99,127,62],
 V:[99,99,99,99,99,119,62,28,8],
 A:[62,127,99,99,127,127,99,99,99],
 M:[99,119,127,107,107,99,99,99,99],
 S:[63,127,96,124,62,7,3,127,126],
 W:[99,99,99,99,107,107,127,127,54],
 C:[62,127,99,96,96,96,99,127,62],
 K:[99,103,110,124,120,124,110,103,99],
 T:[127,127,28,28,28,28,28,28,28],
}
function svg(filename,w,h,title,art){
 writeFileSync(filename,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" shape-rendering="crispEdges"><title>'+title+'</title>'+art+'</svg>\n')
}
function ink(rows,colors){
 const paths={}
 for(const [y,row] of rows.entries()){
   for(let x=0;x<row.length;){
     const key=row[x],color=colors[key]
     let end=x+1
     while(row[end]===key)end++
     if(color)paths[color]=(paths[color]||'')+'M'+x+' '+y+'h'+(end-x)+'v1H'+x+'z'
     x=end
   }
 }
 return Object.entries(paths).map(([fill,d])=>'<path fill="'+fill+'" d="'+d+'"/>').join('')
}
// Gold arcade pad, inset midnight face, luminous eyes, wing grips and a floating crown.
const pad=[
'           ww         ww           ',
'      yy   yy   www   yy   yy      ',
'      yyyooyyyoyyyyyooyyyoyyy      ',
'       yyyooyyyyyyyyyyyoooyy       ',
'       ooyyyyyyyyyyyyyyyyyo        ',
'        ooorrrooooorrroooo         ',
'   kkkkkkk            kkkkkkk      ',
'  kbbbbbbbkkkkkkkkkkkkbbbbbbbk     ',
'  kwwwwwwwwwwwwwwwwwwwwwwwwwwk     ',
' kwwyyyyyyyyyyyyyyyyyyyyyyyyyyk    ',
' kwyyyooooooooooooooooooooyyyyk    ',
' kwyyovvvvvvvvvvvvvvvvvvvvoyyyk    ',
'kwwyovvkkkkkkkkkkkkkkkkkkvvoyyyk   ',
'kwyyovkkkbbkkkkkkkkkkbbkkkvoyyyk   ',
'kwyookkkkcckkkkkkkkkkcckkkkoyyyk   ',
'kyyookkkkwwkkkkkkkkkkwwkkkkooyyk   ',
'kyyookkkkcckkkkkkkkkkcckkkkooyyk   ',
'kyyoovkkkkkkkcttttckkkkkkkvooyyk   ',
'kyyoovvkkkkkkkcccckkkkkkkvvooyyk   ',
'kyyoorovvvvvvvvvvvvvvvvvvoorooyk   ',
'kyyorrroooooooooooooooooorrrroyk   ',
'kyyorrryyyyyyyyyyyyyyyyyyrrrooyk   ',
'kyyooryyooooooooooooooooyyrooo yk  ',
'kyyyooyorrrrrrrrrrrrrrrroyoooyyk   ',
'kyyyoorkkkkkkkkkkkkkkkkkkrooooyk   ',
'koyyorkk                kkroyyok   ',
'korrrkk                  kkrrrok   ',
' kkkkk                    kkkkk    '
]
// Keep the controller symmetric, including the small glints on its gold bezel.
const sprite=pad.map((r,y)=>{
 if(y<6)return r.slice(1,33)
 const left=r.slice(0,16)
 return left+[...left].reverse().join('')
})
svg('pad.svg',32,28,'Gerov Games',ink(sprite,{k:'#0a0c22',b:'#374573',v:'#28345b',c:'#57efff',w:'#fff8c6',y:'#ffcc32',o:'#f8861b',r:'#b14223',t:'#a0fff9'}))
function letters(words,label,filename,split){
 const line=words.join(' ')
 const width=split?41:85
 const rows=Array.from({length:split?24:12},()=>Array(width).fill('.'))
 for(let side=0;side<2;side++){
   for(let [pos,l] of [...words[side]].entries()){
     let xx=1+(split?0:side*44)+pos*8,yy=split?side*12:0
     for(let dz of [2,1,0])masks[l].forEach((bits,y)=>{
       for(let x=0;x<7;x++)if(bits&(64>>x))
        rows[yy+y+dz][xx+x]=dz===2?'d':dz?'e':(side?'yrm':'wcf')[y===0?0:y<6?1:2]
     })
   }
 }
 svg(filename,width,rows.length,label,ink(rows,{d:split?'#601b32':'#27234a',e:split?'#c73a1e':'#ac4c19',w:'#fff',c:'#fff8de',f:'#f9dfb1',y:'#fff094',r:'#ffcc38',m:'#ff9328'}))
}
letters(['GEROV','GAMES'],'Gerov Games','wordmark.svg',false)
letters(['WRECK','MATES'],'Wreckmates','wreckmates.svg',true)
