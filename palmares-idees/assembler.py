"""Assemble la page d'accueil en un seul fichier : cd palmares-idees && python3 assembler.py"""
import re,sys
src=open("../logo/LogoFondTransparent_InstrumentsNoirs.svg").read()
ids={'Timbale_-_copie_3':'timbale','Guitare_-_copie_3':'guitare','Drum_-_copie_4':'drum','Drum_-_copie_4-2':'drum2','Portee_-_copie_3':'portee','Lettres_-_copie_3':'lettres','Trompette_-_copie_3':'trompette','Trombonne_-_copie_3':'trombone','_Sax_-_copie_3':'sax'}
J='var(--j,#fbbf49)';N='fill="none" '
at={'cls-2':N+f'stroke="{J}" stroke-width="30" stroke-linecap="round"','cls-3':f'fill="none" stroke="{J}" stroke-width="24" stroke-linejoin="bevel" pathLength="1"',
'cls-4':N+'stroke="currentColor" stroke-width="9"','cls-5':N+'stroke="currentColor" stroke-width="36"','cls-6':N+'stroke="currentColor" stroke-width="16" stroke-linecap="round"','cls-7':N+'stroke="currentColor" stroke-width="15" stroke-linecap="round"',
'cls-8':f'fill="{J}"','cls-9':f'fill="{J}" stroke="{J}"','cls-10':f'fill="{J}" stroke="{J}"','cls-11':f'fill="{J}"'}
out={}
for m in re.finditer(r'\n    <g id="([^"]+)"[^>]*>(.*?)\n    </g>',src,re.S):
    out[ids[m[1]]]=re.sub(r'\s*\n\s*','',re.sub(r'class="(cls-\d+)"',lambda c:at[c[1]],m[2]))
out['drum']+=out.pop('drum2')
assert len(out)==8,out.keys()
# Instruments complétés : dans le logo, d'autres dessins cachent leur base. Le logo garde les originaux.
out['guitare-pleine']=out['guitare']+'<path d="M452 1398C520 1436 610 1426 690 1380C775 1330 822 1250 806 1182C799 1150 778 1126 753 1106L742 1126L600 1232L440 1380Z"/>'
tom=re.sub(r'<path d="M667\.17,902\.79[^>]*/>','<path d="M655 930Q650 902 676 900L915 870Q941 872 943 891L948 943L841 1028L785 1142C735 1128 680 1090 664 1046Q655 1020 655 930Z"/>',out['timbale'])
assert tom!=out['timbale']
def trait(d,l):return f'<path d="{d}" fill="none" stroke="currentColor" stroke-width="{l}" stroke-linecap="round"/>'
out['batterie-pleine']=tom+trait('M782.5 1204.4a283.7 283.7 0 1 0 567.4 0a283.7 283.7 0 1 0-567.4 0',40)+trait('M1315 1057L1346 1038M817 1057L786 1038M1032 881L1036 920M1315 1352L1346 1370M817 1352L786 1370',36)+trait('M868 1440L812 1540M1264 1440L1320 1540',26)
defs='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+''.join(f'<g id="{k}" fill="currentColor">{v}</g>' for k,v in out.items())+'</defs></svg>'
# var() n'est permis que dans style=
defs=re.sub(r'(fill|stroke)="(var[^"]+)"( stroke="var[^"]+")?',lambda m:f'style="{m[1]}:{m[2]}'+(f';stroke:{J}' if m[3] else '')+'"',defs)
corps=open('corps.html').read()
nb='\u00a0'
corps=re.sub(r'(?<=[^\s>]) ([:?!»$])',nb+r'\1',corps).replace('« ','«'+nb)
corps=re.sub(r'(\d) (avril|mai|mars|novembre|décembre)',r'\1'+nb+r'\2',corps)
ico="data:image/svg+xml,"+__import__('urllib.parse').parse.quote('<svg xmlns="http://www.w3.org/2000/svg" viewBox="70 1180 1210 1210"><rect x="70" y="1180" width="1210" height="1210" fill="#000"/>'+out['sax'].replace(J,'#fbbf49').replace('stroke-width="24"','stroke-width="60"')+'</svg>')
open('index.html','w').write(f'''<!DOCTYPE html>
<html lang="fr-CA"><head><meta charset="utf-8">
<title>LC Jazz Pop, idées pour le palmarès</title>
<meta name="claude:search" content="Trois idées de présentation du palmarès pour le site LC Jazz Pop : l’album, l’affiche et la grande phrase.">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#000000"><meta name="robots" content="noindex">
<link rel="icon" href="{ico}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Outfit:wght@400..700&display=swap">
<style>
{open('../accueil/style.css').read()+open('album.css').read()+open('style.css').read()}</style>
<script>document.documentElement.classList.add('js')</script></head><body>
{defs}
{corps}
<script>
{open('script.js').read()}</script>
</body></html>
''')
