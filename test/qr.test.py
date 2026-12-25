# python test/qr.test.py  (opencv lazımdır): öz QR kodumuzu müstəqil oxuyucu ilə yoxlayır
import json, subprocess, os, numpy as np, cv2
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
L = ['https://ferzi254.github.io/basa-sal/#otaq=K7MPQ2', 'http://localhost:5178/#otaq=ABCDEF', 'x' * 78, 'Salam', 'https://example.com/?a=1&b=2']
out = subprocess.run(['node', '-e', "require('./js/qr.js');console.log(JSON.stringify(JSON.parse(process.argv[1]).map(x=>QR.matris(x))))", json.dumps(L)], capture_output=True, text=True).stdout
ok = 0
for t, m in zip(L, json.loads(out)):
    a = np.pad(1 - np.array(m, np.uint8), 4, constant_values=1) * 255
    r = cv2.QRCodeDetector().detectAndDecode(cv2.resize(a, None, fx=10, fy=10, interpolation=cv2.INTER_NEAREST))[0]
    ok += r == t
    if r != t: print('OXUNMADI', t, '->', r)
print(f'QR {ok}/{len(L)}'); raise SystemExit(ok != len(L))
