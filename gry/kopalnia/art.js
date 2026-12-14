// Enamel and jewelled silhouettes shared by the shop, scanner and controls.
const paths={
 gold:'M32 3 49 9 60 24 59 43 45 58 26 61 10 54 3 37 7 19 18 7Z',
 spark:'M37 3 9 37 28 37 24 61 55 23 36 23 43 3Z',
 gem:'M15 10 48 10 61 27 33 56 3 27Z',
 wheel:'M5 30 18 26 28 37 57 43 43 50 14 48Z'
}
const cut=(d,c,w=0,s='#241631')=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const orb=(x,y,r,c,w=0,s='#241631')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const gleam=(x,y)=>'<g transform="translate('+x+' '+y+')">'+cut('M0 -8 2 -2 8 0 2 2 0 8 -2 2 -8 0 -2 -2Z','#fff')+'</g>'
const bolt=cut(paths.spark,'#ffb300',5)+cut('M37 4 9 37 29 31 24 60 53 24 32 27 42 4','#ffef72')+cut('M37 4 11 35 38 12 42 4','#fff')
const wheel=x=>orb(x,51,10,'#4e5474',4)+orb(x,51,6,'#141726')+orb(x,50,3,'#c7edff')
const draw={
 gold:cut(paths.gold,'#fb810f',3)+orb(31,29,25,'#ffcc2c')+orb(31,29,19,'#fff78b')+orb(32,31,18,'#e8820a')+orb(32,34,15,'#ffae14')+cut('M32 14 37 24 48 26 40 34 41 45 32 40 22 45 24 34 16 26 27 24Z','#fff89a')+gleam(13,15),
 cart:cut('M6 22 12 8 22 10 31 3 42 9 48 7 57 26Z','#10d6fd',3)+cut('M13 11 19 13 24 25 13 27 M31 4 34 19 43 10 36 20 48 9 52 21 41 27','#c4fffc')+cut('M6 21 58 21 51 48 13 48Z','#f33d44',4)+cut('M7 25 55 25 12 41','#ff7452')+cut('M40 23 56 23 51 45 37 45Z','#b61b41')+cut('M4 17H60V24H4Z M11 41H54V47H11Z','#ffd249',3)+cut('M18 26 21 40 M45 26 43 40','none',5,'#482243')+wheel(19)+wheel(45)+gleam(24,12),
 forge:cut('M5 53 40 16 48 24 13 61 5 61Z','#984328',4)+cut('M7 53 42 18 44 21 8 58Z','#ffa842')+cut('M19 48 13 42 26 28 33 35Z','#28c7c7',2)+cut('M13 9Q47 -2 59 50L46 36 35 23 26 17Z','#759ac1',4)+cut('M14 9Q48 1 58 46L41 21 29 13Z','#dcfbff')+cut('M34 22 38 10 48 16 44 31 36 29Z','#ffa512',3)+cut('M35 21 39 11 45 15 39 26','#fff684')+gleam(21,9),
 motor:cut('M3 19H31V24H3Z M6 30H23V35H6Z M12 42H29V47H12Z','#f7a22a',3)+orb(38,33,23,'#e05026',4)+orb(36,31,19,'#ffb320',2)+orb(36,31,15,'#43183a',3)+orb(36,31,11,'#181838')+'<g transform="translate(6 0)">'+bolt+'</g>'+gleam(24,16),
 coil:orb(32,32,28,'#221342',4)+orb(32,32,25,'#6040bb',3,'#a980ff')+orb(32,32,18,'#211955',3,'#63dcff')+orb(32,32,11,'#b069ff',3,'#f3d9ff')+cut(paths.spark,'#52d7ff',3)+cut('M37 4 10 36 32 32 24 61 54 23 33 26 41 4','#cbffff')+gleam(16,12),
 core:cut('M32 3 52 15 61 33 42 57 24 60 3 32 11 13Z','#ff9e14',4)+cut('M32 7 50 16 56 32 32 53 8 32 15 16Z','#321339',3)+cut('M32 10 52 30 32 49 12 30Z','#ff3587')+cut('M32 10V30L12 30Z M32 30 52 30 32 49Z','#ffbbdb')+cut('M32 10 52 30 32 30Z','#ec104d')+gleam(33,22),
 cup:cut('M21 15H5Q5 34 24 34 M44 15H59Q59 34 40 34','none',6,'#fa9e18')+cut('M14 6H50Q50 36 36 39L39 49H48L51 58H13L16 49H25L28 39Q14 36 14 6Z','#ffb40a',4)+cut('M17 8H31V37Q17 33 17 8 M17 51H46V54H17Z','#ffe970')+cut('M32 12 36 19 43 21 37 26 39 32 32 28 26 32 27 25 21 21 29 19Z','#ed6020')+gleam(16,9),
 map:cut('M4 10 23 16 42 6 60 13 58 53 42 48 22 59 4 51Z','#71dfff',4)+cut('M23 17 41 8 41 46 23 56Z','#1b9cc9')+cut('M12 41 21 32 31 37 47 20','none',4,'#124474')+orb(47,20,7,'#ff3353',3)+orb(12,41,4,'#fee88f',2),
 book:cut('M11 5H54V52L49 59H10L6 53V11Z','#6684fc',4)+cut('M14 7H20V46H14Z','#acd6ff')+cut('M10 48H53L49 57H10Z','#ffe5be',3)+cut('M28 21C28 10 45 11 45 21Q45 26 36 30V32','none',5,'white')+orb(36,39,3,'white')
}
const palette=[['#ff7218','#ffc531','#fff680','#af3619'],['#1176f4','#24dcff','#c6ffff','#135cce'],['#e31559','#ff466d','#ffc7de','#a91459']]
for(let i=0;i<3;i++){
 const [a,b,c,d]=palette[i]
 draw[i]=cut(paths.gem,a,5)+cut('M4 27 15 10 48 10 60 27Z',b)+cut('M15 10 23 27 4 27 M23 27 32 11 42 27 M23 27 33 56 4 27',c)+cut('M42 27 60 27 33 56Z',d)+cut('M42 27 23 27 33 56Z',b)+gleam(18,13)
}
export const art=k=>'<svg class="art '+(typeof k==='number'?'oreIcon':k)+'" viewBox="0 0 64 64" aria-hidden="true">'+draw[k]+'</svg>'
