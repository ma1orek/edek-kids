(()=>{
if(document.documentElement.lang!=='en')return
const words={
 'Turbo Gol | Gra solo i we dwoje | EDEK Kids':'Turbo Goal | Solo and multiplayer | Edek Kids',
 'Kolorowy Szał | Gra solo i we dwoje | EDEK Kids':'Colour Rush | Solo and multiplayer | Edek Kids',
 'Wyspy Przyjaźni | Gra solo i we dwoje | EDEK Kids':'Friendship Islands | Solo and multiplayer | Edek Kids',
 'Przygotowuję grę…':'Getting ready…','‹ Gry':'‹ Games','Gry':'Games','Liga Edka':'Edek League','Liga':'League','Dźwięk':'Sound','Pauza':'Pause','Gol!':'Goal!','Poziom komputera':'Computer difficulty','Poziom':'Level','Łatwy':'Easy','Normalny':'Normal','Trudny':'Hard','Z komputerem':'Play solo','We dwoje':'Two players','Jak grać?':'How to play','ZRYW':'DASH','SKOK':'JUMP',
 'Pchnij piłkę do bramki rywala. Zryw daje mocny strzał. Gracie do 5 goli lub końca czasu.':'Push the ball into the other net. Dash to hit it harder. First to five goals wins, or take the lead before time runs out.',
 'Gra z komputerem':'Solo play','Jesteś niebieskim Edkiem. Użyj strzałek lub WASD oraz spacji.':'You are the blue Edek. Use the arrow keys or WASD and Space.',
 'W A S D + spacja':'W A S D + Space','A D + spacja':'A D + Space','Pod wynikiem widać zapas energii do zrywu. Na ekranie dotykowym użyjcie swoich drążków i przycisku „Zryw”. Solo sterujesz drążkiem po lewej i przyciskiem po prawej.':'The bar under your score shows your dash energy. On touchscreens, use the stick and Dash. In solo mode, steer on the left and dash on the right.',
 'Wracamy':'Resume','Od nowa':'Restart','Udostępnij wynik':'Share score',
 'Wyspy':'Friendship','Przyjaźni':'Islands','Pomarańczowy Edek pomoże Ci w grze solo':'Orange Edek helps you in solo mode',
 'Zbierajcie gwiazdki. Każdy włącza most w swoim kolorze. Skocz drugi raz w powietrzu, aby doskoczyć dalej. Portal czeka na was oboje.':'Collect stars. Each of you activates the bridge of your color. Jump again in the air to go further. Reach the portal together.',
 'Jesteś niebieskim Edkiem. Użyj strzałek lub WASD oraz spacji. Pomarańczowy Edek pomoże Ci przejść wyspy.':'You are the blue Edek. Use arrow keys or WASD and Space. Orange Edek will help you cross the islands.',
 'Pod wynikiem widać zapas skoków. Na ekranie dotykowym użyjcie swoich drążków i przycisku „Skok”. Solo sterujesz drążkiem po lewej i przyciskiem po prawej.':'Your jumps are shown below your score. On touchscreens use the stick and Jump. In solo mode, steer on the left and jump on the right.',
 'Kolorowy':'Colour','Szał!':'Rush!','Pomalujcie pola, przebiegając po nich. Tęczowa puszka maluje całe sąsiedztwo. W ostatnich 10 sekundach zryw ładuje się dwa razy szybciej i maluje szerzej.':'Run across tiles to paint them. A rainbow can paints every nearby tile. In the last ten seconds, dashes recharge twice as fast and paint a wider path.'
}
for(const i of [1,2])for(const [k,v] of [['Gracz ','Player '],['Ruch gracza ','Move player '],['Zryw gracza ','Dash player '],['Skok gracza ','Jump player ']])words[k+i]=v+i
const walk=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT)
while(walk.nextNode()){
 const n=walk.currentNode
 if(n.parentElement.matches('script,style'))continue
 const key=n.nodeValue.trim().replace(/\s+/g,' ')
 if(Object.hasOwn(words,key))n.nodeValue=n.nodeValue.replace(n.nodeValue.trim(),words[key])
}
for(const el of document.querySelectorAll('[aria-label]')){
 const s=el.getAttribute('aria-label')
 if(words[s])el.setAttribute('aria-label',words[s])
}
})()
