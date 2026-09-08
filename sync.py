#!/usr/bin/env python3
"""
sync.py — kopiuje shared/js/ do każdego brands/*/js/
Uruchom przed lokalnym deweloperem lub w CI przed deployem.
"""
import shutil, os

BRANDS = ['flowair', 'luvaq']
SHARED = ['app.js', 'calculator.js']
# brand.js i devices-data.js są brand-specific — NIE kopiuj ich z shared/
# Synchronizowane są tylko: app.js, calculator.js

for brand in BRANDS:
    brand_js = f'brands/{brand}/js'
    os.makedirs(brand_js, exist_ok=True)
    for fname in SHARED:
        src = f'shared/js/{fname}'
        dst = f'{brand_js}/{fname}'
        if os.path.exists(src):
            shutil.copy2(src, dst)
            print(f'  {src} → {dst}')

print('sync OK')
