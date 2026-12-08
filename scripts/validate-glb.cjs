const fs = require('fs');
const dir = process.argv[2];
let bad = 0;
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.glb'))) {
  const b = fs.readFileSync(require('path').join(dir, f));
  const magic = b.slice(0, 4).toString();
  let ok = magic === 'glTF';
  let note = '';
  if (ok) {
    const jl = b.readUInt32LE(12);
    try {
      const g = JSON.parse(b.slice(20, 20 + jl).toString());
      note = `mesh=${g.meshes?.length||0} mat=${g.materials?.length||0} anim=${g.animations?.length||0}`;
      // 记录可能需要的扩展
      const ext = [...(g.extensionsUsed||[])];
      if (ext.length) note += ' ext=' + ext.join(',');
    } catch (e) { ok = false; note = 'JSON parse fail'; }
  }
  if (!ok) bad++;
  console.log(`${ok?'OK  ':'BAD '} ${f.padEnd(18)} ${(b.length/1024).toFixed(0)}KB ${note}`);
}
console.log(bad === 0 ? 'ALL VALID' : `${bad} BAD`);
