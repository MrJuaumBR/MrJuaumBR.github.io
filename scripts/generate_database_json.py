import os, sys, json
from pathlib import Path

ROOT = Path(__file__).parent.parent
DATABASE = ROOT / 'database'

if not DATABASE.exists():
    print(f"Database directory does not exist: {DATABASE}")
    sys.exit(1)
else:
    print("Database Found. Starting Generation [1/4]")
    
DATABASE_DATA = DATABASE / 'data'

if not DATABASE_DATA.exists():
    print(f"Database data directory does not exist: {DATABASE_DATA}")
    sys.exit(1)
else:
    print("Database Data Found. Starting Indexing [2/4]")

index = []
for i, file in enumerate(os.walk(str(DATABASE_DATA))):
    print(f"[{i + 1}] Indexing: {file[0]}")
    for ii, ff in enumerate(file[2]):
        print(f"\t - [{ii + 1}] Indexing: {ff}")
        index.append({
            "path": str(Path(file[0]) / ff),
            "name": ff,
            "size": os.path.getsize(str(Path(file[0]) / ff)),
            "modified": os.path.getmtime(str(Path(file[0]) / ff))
        })

print("Indexing Complete. Writing to JSON [3/4]")
EXTRAS = [ROOT / 'universal-global.css', ROOT / 'universal-global.js', ROOT / 'skills' / 'skills.md']
print(f"\t [!] Including {len(EXTRAS)} extra files in the index.")
for extra in EXTRAS:
    index.append({
        "path": str(extra),
        "name": extra.name,
        "size": os.path.getsize(str(extra)),
        "modified": os.path.getmtime(str(extra))
    })

with open(str(DATABASE / 'index.json'), 'w+') as f:
    json.dump(index, f, indent=4)
    f.close()
    
print("Indexing Complete. JSON Written to Database [4/4]")