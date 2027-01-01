"""Assemble une proposition en une seule page : python3 assembler.py a "Titre" "police Google"."""
import re,sys
dos,titre,police=sys.argv[1:4]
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
defs='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+''.join(f'<g id="{k}" fill="currentColor">{v}</g>' for k,v in out.items())+'</defs></svg>'
# var() n'est permis que dans style=
defs=re.sub(r'(fill|stroke)="(var[^"]+)"( stroke="var[^"]+")?',lambda m:f'style="{m[1]}:{m[2]}'+(f';stroke:{J}' if m[3] else '')+'"',defs)
corps=(open(dos+'/hero.html').read()+open('suite.html').read())
nb='\u00a0'
corps=re.sub(r'(?<=[^\s>]) ([:?!»$])',nb+r'\1',corps).replace('« ','«'+nb)
corps=re.sub(r'(\d) (avril|mai|mars)',r'\1'+nb+r'\2',corps)
ico="data:image/svg+xml,"+__import__('urllib.parse').parse.quote('<svg xmlns="http://www.w3.org/2000/svg" viewBox="70 1180 1210 1210"><rect x="70" y="1180" width="1210" height="1210" fill="#000"/>'+out['sax'].replace(J,'#fbbf49').replace('stroke-width="24"','stroke-width="60"')+'</svg>')
open(dos+'/index.html','w').write(f'''<!DOCTYPE html>
<html lang="fr-CA"><head><meta charset="utf-8">
<title>{titre}</title>
<meta name="claude:search" content="Proposition de haut de page pour le site LC Jazz Pop : plein écran animé, chiffres du programme et spectacles, avec les instruments du logo.">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#000000"><meta name="robots" content="noindex">
<link rel="icon" href="{ico}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{police}&display=swap">
<style>
{open('commun.css').read()+open(dos+'/style.css').read()}</style>
<script>document.documentElement.classList.add('js')</script></head><body>
{defs}
{corps}
<script>
{open('commun.js').read()+open(dos+'/script.js').read()}</script>
</body></html>
''')
