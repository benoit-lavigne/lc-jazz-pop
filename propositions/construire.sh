#!/bin/sh
# Assemble les deux propositions de style
cd "$(dirname "$0")"
python3 assembler.py a "LC Jazz Pop, proposition A" "family=Archivo:wdth,wght@62..125,400..900&family=Outfit:wght@400..700"
python3 assembler.py b "LC Jazz Pop, proposition B" "family=Shrikhand&family=Outfit:wght@400..700"
