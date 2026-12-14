import base64, os, re, sys
B = os.path.dirname(os.path.abspath(__file__))
FS = os.path.join(B, 'node_modules/@fontsource/manrope/files')
IC = os.path.join(B, 'node_modules/@phosphor-icons/core/assets')
CYR = 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116'
LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2190-21FF,U+2212,U+2215'

def face(sub, w, rng):
    d = base64.b64encode(open(os.path.join(FS, 'manrope-%s-%d-normal.woff2' % (sub, w)), 'rb').read()).decode()
    return "@font-face{font-family:Manrope;font-weight:%d;font-style:normal;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}" % (w, d, rng)

def icon(name, weight='regular', cls='ic'):
    sub = weight if weight != 'regular' else 'regular'
    fn = name if weight == 'regular' else '%s-%s' % (name, weight)
    s = open(os.path.join(IC, sub, fn + '.svg')).read().strip()
    return s.replace('<svg ', '<svg class="%s" aria-hidden="true" ' % cls, 1)

T = 'https://t.me/+380506051080'
CARDS = [
 ('red','roses','#FBE3E7','Червоні троянди','Класика, яка говорить сама за себе.',0),
 ('pink','roses','#FCEAF0','Ніжно рожеві троянди','Для мами, подруги чи просто так.',0.6),
 ('peony','peony','#FBE4EC','Півонієва хмара','Пишні півонії з ароматом літа.',0),
 ('tulips','tulips','#FFF1DC','Весняні тюльпани','Яскраві кольори та свіжість.',0),
 ('mix','peony field','#EEF4E8','Авторський мікс','Сезонні квіти під ваш привід.',1.2),
 ('field','field','#F2F6E9','Польовий букет','Ромашки та легкість, як на прогулянці.',0),
 ('white','roses peony','#F6F1EC','Білий шепіт','Делікатні світлі відтінки.',0.4),
 ('coral','peony roses','#FFE7DD','Коралова мрія','Теплі персикові півонії й троянди.',0),
]
def cards():
    out = []
    for k, cat, c, name, desc, ry in CARDS:
        out.append('<article class="card rise" data-cat="%s"><div class="ph" style="--c:%s"><img data-set="%s" data-ry="%s" alt="Букет: %s"><span class="sk" aria-hidden="true"></span></div>'
                   '<div class="cb"><h3 class="title-2">%s</h3><p class="body-6 ink2">%s</p>'
                   '<a class="btn btn-line btn-sm button-sm" href="%s" target="_blank" rel="noopener">Дізнатися ціну</a></div></article>'
                   % (cat, c, k, ry, name, name, desc, T))
    return '\n   '.join(out)

def reviews():
    star = icon('star', 'fill')
    one = ('<div class="rc rise"><div class="stars" aria-label="Оцінка">%s</div><p class="body-3 ph-text">Місце для відгуку вашого клієнта: кілька речень про букет, доставку і враження.</p>'
           '<span class="ph-chip caption-4">%sЗамінимо на справжній відгук</span></div>') % (star * 5, icon('sparkle'))
    return '\n   '.join([one] * 3)


FLOWERS = [
 # type, base, tip, edge, x, y, w, rot, mx, my, mw, delay   (листя спершу, далі квіти: пізніші зверху)
 ('leaves','','','','64%','30%','300px','-35deg','24%','30%','200px','0s'),
 ('leaves','','','','96%','70%','320px','140deg','84%','76%','210px','-3s'),
 ('leaves','','','','70%','86%','260px','200deg','30%','86%','180px','-5s'),
 ('leaves','','','','92%','14%','240px','60deg','86%','14%','170px','-2s'),
 ('chrys','#d8cfc4','#ffffff','','98%','40%','200px','-6deg','96%','44%','140px','-6s'),
 ('chrys','#d99a1e','#ffd36b','','86%','16%','210px','10deg','76%','12%','140px','-2s'),
 ('peony','#d24f35','#fb9a7e','#ffc6b3','90%','74%','250px','6deg','74%','78%','170px','-3s'),
 ('rose','#bf4a70','#f59cb5','','64%','78%','190px','-14deg','22%','74%','140px','-2.5s'),
 ('chrys','#b8436f','#f28bb0','','60%','52%','190px','-12deg','10%','50%','130px','-1s'),
 ('peony','#c4426e','#f39ab4','#fbd2de','74%','36%','300px','-8deg','40%','34%','210px','0s'),
 ('rose','#9c1234','#e23a5e','','84%','56%','230px','14deg','62%','56%','170px','-4s'),
 ('peony','#e0d2c6','#fffaf3','#ffffff','72%','64%','200px','20deg','46%','72%','150px','-1.2s'),
 ('daisy','','','','62%','22%','120px','0deg','58%','14%','90px','-5s'),
 ('daisy','','','','94%','92%','110px','20deg','92%','94%','80px','-1.5s'),
 ('daisy','','','','78%','8%','100px','-10deg','8%','16%','80px','-3.5s'),
]
def flowers():
    out=[]
    for t,b,tp,e,x,y,w,r,mx,my,mw,d in FLOWERS:
        attrs='data-flower="%s"'%t+(' data-base="%s" data-tip="%s"'%(b,tp) if b else '')+(' data-edge="%s"'%e if e else '')
        out.append('<img class="fl" %s alt="" style="--x:%s;--y:%s;--w:%s;--r:%s;--mx:%s;--my:%s;--mw:%s;--d:%s">'%(attrs,x,y,w,r,mx,my,mw,d))
    return ''.join(out)

FAQ = [
 ('Чи можна замовити букет уночі?', 'Так. Замовлення приймаємо цілодобово в Telegram і Viber.', False),
 ('Як оформити замовлення?', 'Напишіть нам у Telegram або Viber чи зателефонуйте за номером 050 605 10 80. Флорист уточнить деталі.', False),
 ('Чи можна зібрати букет за моїм описом?', 'Так. Опишіть кольори, улюблені квіти, привід і бюджет, і флорист запропонує варіанти.', False),
 ('Скільки коштує букет?', 'Ціна залежить від складу і розміру. Напишіть нам, і ми назвемо точну вартість.', False),
 ('Як можна оплатити?', None, True),
 ('Скільки часу займає доставка?', None, True),
]
def faq():
    out = []
    for q, a, unknown in FAQ:
        ans = a if not unknown else '<span class="ph-chip caption-4">%sУточнимо з вами</span>' % icon('sparkle')
        out.append('<details><summary class="title-3">%s%s</summary><p class="body-6 ink2">%s</p></details>' % (q, icon('plus'), ans))
    return '\n   '.join(out)

s = open(os.path.join(B, 'src/page2.html'), encoding='utf-8').read()
s = s.replace('{{cards}}', cards()).replace('{{reviews}}', reviews()).replace('{{faq}}', faq()).replace('{{flowers}}', flowers())
s = re.sub(r'\{\{i:([a-z\-]+)\}\}', lambda m: icon(m.group(1)), s)
fonts = ''.join(face(sub, w, rng) for w in (400, 500, 600, 700) for sub, rng in (('cyrillic', CYR), ('latin', LAT)))
s = s.replace('/*FONTS*/', fonts)
s = s.replace('/*THREE*/', open(os.path.join(B, 'node_modules/three/build/three.min.js'), encoding='utf-8').read())
s = s.replace('/*FLORA*/', open(os.path.join(B, 'src/flora.js'), encoding='utf-8').read())
s = s.replace('/*APP*/', open(os.path.join(B, 'src/app2.js'), encoding='utf-8').read())
assert '{{' not in s, re.findall(r'\{\{[^}]*\}\}', s)[:3]
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(B, 'dist2/index.html')
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(s)
print(out, round(len(s.encode()) / 1024), 'KB')
