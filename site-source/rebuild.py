from pathlib import Path
import shutil,subprocess,tempfile
base=Path(__file__).resolve().parent
public=base.parent/'public'
with tempfile.TemporaryDirectory(dir=base) as tmp:
 work=Path(tmp)
 for file in base.iterdir():
  if file.is_file():shutil.copy(file,work/file.name)
 out=work/'anchored-web'
 shutil.copytree(public,out)
 shutil.copytree(base/'anchored-web',out,dirs_exist_ok=True)
 subprocess.run(['python3','build_anchored.py'],cwd=work,check=True)
 for file in [*out.rglob('index.html'),out/'international.html',out/'sitemap.xml']:
  target=public/file.relative_to(out)
  target.parent.mkdir(exist_ok=True,parents=True)
  shutil.copy(file,target)
