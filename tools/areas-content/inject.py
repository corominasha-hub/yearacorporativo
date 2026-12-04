import sys, re, json, html as H
sys.path.insert(0, '/home/claude/yv_areas')
from content_es import AREAS_ES
from content_en import AREAS_EN
from extra2 import WHY, DOCS_T, EXTRA
from extra3 import PARA_T, NEXT, PARA
for _d in (AREAS_ES, AREAS_EN):
    for _k,_v in _d.items():
        _v['docs']=EXTRA[_k]['docs']; _v['para']=PARA[_k]; _v['faq']=_v['faq']+EXTRA[_k]['faq']
ROOT = '/home/claude/yearacorporativo/'
L = {
 'es': dict(cuando="¿Cuándo nos necesita?", como="Cómo trabajamos", entregables="Qué recibe", marco="Marco legal de referencia",
            errores="Errores frecuentes que evitamos", caso="Caso tipo", faq="Preguntas frecuentes",
            nota="Esta página ofrece información general y no constituye asesoría legal para un caso concreto. Las normas citadas pueden haber sido modificadas; confirme su situación con nuestros abogados."),
 'en': dict(cuando="When do you need us?", como="How we work", entregables="What you receive", marco="Legal framework",
            errores="Common mistakes we help you avoid", caso="Typical case", faq="Frequently asked questions",
            nota="This page provides general information and is not legal advice for a specific matter. The laws cited may have been amended; confirm your situation with our lawyers."),
}
e = H.escape
def block(d, lang):
    t = L[lang]; out = ['<!-- area-extra:start -->']
    out.append(f'<h2>{t["cuando"]}</h2><ul>' + ''.join(f'<li>{e(x)}</li>' for x in d['cuando']) + '</ul>')
    out.append(f'<h2>{PARA_T[lang]}</h2><ul>' + ''.join(f'<li>{e(x)}</li>' for x in d['para']) + '</ul>')
    out.append(f'<h2>{t["como"]}</h2><ol class="area-steps">' + ''.join(f'<li><strong>{e(a)}.</strong> {e(b)}</li>' for a,b in d['como']) + '</ol>')
    out.append(f'<h2>{t["entregables"]}</h2><ul>' + ''.join(f'<li>{e(x)}</li>' for x in d['entregables']) + '</ul>')
    out.append(f'<h2>{t["errores"]}</h2><ul>' + ''.join(f'<li>{e(x)}</li>' for x in d['errores']) + '</ul>')
    out.append(f'<h2>{DOCS_T[lang]}</h2><ul class="area-docs">' + ''.join(f'<li>{e(x)}</li>' for x in d['docs']) + '</ul>')
    wt, wl = WHY[lang]
    out.append(f'<h2>{wt}</h2><ul>' + ''.join(f'<li>{e(x)}</li>' for x in wl) + '</ul>')
    out.append(f'<h2>{t["caso"]}</h2><p class="area-case">{e(d["caso"])}</p>')
    out.append(f'<h2>{t["marco"]}</h2><ul class="area-laws">' + ''.join(f'<li><strong>{e(a)}</strong>: {e(b)}</li>' for a,b in d['marco']) + '</ul>')
    out.append(f'<h2>{t["faq"]}</h2><div class="rc-faq area-faq">' + ''.join(f'<details class="rc-faq-item"><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q,a in d['faq']) + '</div>')
    nt, nx = NEXT[lang]
    out.append(f'<h2>{nt}</h2><p>{e(nx)}</p>')
    out.append(f'<p class="area-note">{t["nota"]}</p>')
    out.append('<!-- area-extra:end -->')
    return '\n'.join(out)
def ld(d):
    return '<script type="application/ld+json" id="area-faq-ld">' + json.dumps({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in d['faq']]}, ensure_ascii=False) + '</script>'
for lang, data, folder in [('es', AREAS_ES, 'areas'), ('en', AREAS_EN, 'en/practice-areas')]:
    for slug, d in data.items():
        f = f'{ROOT}{folder}/{slug}.html'; s = open(f, encoding='utf-8').read()
        s = re.sub(r'\s*<!-- area-extra:start -->.*?<!-- area-extra:end -->', '', s, flags=re.S)
        s = re.sub(r'\s*<script type="application/ld\+json" id="area-faq-ld">.*?</script>', '', s, flags=re.S)
        i = s.index('</article>')
        s = s[:i] + block(d, lang) + '\n                ' + s[i:]
        s = s.replace('</head>', '    ' + ld(d) + '\n</head>', 1)
        open(f, 'w', encoding='utf-8').write(s)
        print('ok', folder, slug)
