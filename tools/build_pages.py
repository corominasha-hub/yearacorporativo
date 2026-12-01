#!/usr/bin/env python3
"""
Genera las páginas estáticas del sitio (perfiles del equipo, áreas de práctica,
versiones en inglés y sitemap) a partir del contenido de app.js y recupera-i18n.js.

Uso (desde la raíz del sitio):
    node tools/extract.js && python3 tools/build_pages.py

Así cada texto existe en HTML puro, legible por Google, Bing y los rastreadores
de IA, que no ejecutan JavaScript.
"""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOMAIN = "https://yearacorporativo.com"
VERSION = "20261201d"
DATA = json.load(open(os.path.join(ROOT, "tools", "sitedata.json"), encoding="utf-8"))
T = DATA["translations"]
TEAM = DATA["teamBios"]
AREAS = DATA["areas"]

TEAM_ORDER = [
    ("ingrid", "ingrid-yeara-vidal"),
    ("alfredo", "alfredo-gonzalez"),
    ("karla", "karla-corominas-yeara"),
    ("lissette", "lissette-dotel"),
    ("francis", "francis-checo"),
    ("yordana", "yordana-cordero"),
]
AREA_ORDER = [
    ("finance", "banca-y-finanzas", "banking-and-finance", "area1"),
    ("corporate", "corporativo-y-societario", "corporate-law", "area2"),
    ("tax", "derecho-tributario", "tax-law", "area3"),
    ("realestate", "inmobiliaria-y-turismo", "real-estate-and-tourism", "area4"),
    ("litigation", "litigios-y-conflictos", "litigation-and-dispute-resolution", "area5"),
    ("business", "planificacion-de-negocios", "business-planning", "area6"),
    ("intellectual", "propiedad-intelectual", "intellectual-property", "area7"),
    ("regulation", "regulaciones-y-licencias", "regulatory-and-licensing", "area8"),
]


def url_team(slug, lang):
    return f"/equipo/{slug}.html" if lang == "es" else f"/en/team/{slug}.html"


def url_area(key, lang):
    for k, es, en, _ in AREA_ORDER:
        if k == key:
            return f"/areas/{es}.html" if lang == "es" else f"/en/practice-areas/{en}.html"
    raise KeyError(key)


def esc(s):
    return html.escape(s, quote=True)


# ---------------------------------------------------------------------------
# Plantilla común: header, footer y elementos fijos tomados de index.html
# ---------------------------------------------------------------------------
INDEX = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
HEADER = INDEX[INDEX.index("    <header>"):INDEX.index("</header>") + 9]
FOOTER = INDEX[INDEX.index("    <!-- Footer -->"):INDEX.index("</footer>") + 9]
TAIL = INDEX[INDEX.index("    <!-- Barra de acciones fija en móvil -->"):INDEX.index("    <!-- JavaScript logic -->")] \
    if "    <!-- JavaScript logic -->" in INDEX else \
    INDEX[INDEX.index("    <!-- Barra de acciones fija en móvil -->"):INDEX.index('    <script src="recupera-i18n.js')]


def absolutize(fragment):
    """Enlaces de la portada -> rutas absolutas válidas desde cualquier carpeta."""
    fragment = re.sub(r'href="#(inicio|nosotros|areas|cobros|proceso|equipo|contacto)"', r'href="/#\1"', fragment)
    fragment = fragment.replace('href="recupera.html"', 'href="/recupera.html"')
    fragment = fragment.replace('href="privacidad.html"', 'href="/privacidad.html"')
    fragment = fragment.replace('href="aviso-legal.html"', 'href="/aviso-legal.html"')
    fragment = fragment.replace('src="images/', 'src="/images/')
    fragment = fragment.replace(' class="nav-link active"', ' class="nav-link"')
    return fragment


def translate(fragment, lang):
    """Sustituye cada elemento con data-translate por el texto del idioma pedido."""
    d = T[lang]

    def repl_text(m):
        key = m.group(3)
        if key not in d:
            return m.group(0)
        return m.group(1) + esc(d[key]) + m.group(5)

    # Elementos de texto simple: <tag ... data-translate="key" ...>texto</tag>
    fragment = re.sub(
        r'(<(\w+)\b[^>]*\sdata-translate="([\w]+)"[^>]*>)([^<]*)(</\2>)',
        repl_text, fragment)

    # Campos con placeholder
    def repl_ph(m):
        tag = m.group(0)
        key = re.search(r'data-translate="(\w+)"', tag).group(1)
        if key in d:
            tag = re.sub(r'placeholder="[^"]*"', f'placeholder="{esc(d[key])}"', tag)
        return tag
    fragment = re.sub(r'<(?:input|textarea)\b[^>]*data-translate="\w+"[^>]*>', repl_ph, fragment)
    return fragment


EN_LINKS = [
    ('href="/#', 'href="/en/#'),
    ('href="/recupera.html', 'href="/en/recupera.html'),
    ('href="/"', 'href="/en/"'),
]


def to_english_links(fragment):
    for a, b in EN_LINKS:
        fragment = fragment.replace(a, b)
    for _, es, en, _ in AREA_ORDER:
        fragment = fragment.replace(f'href="/areas/{es}.html"', f'href="/en/practice-areas/{en}.html"')
    for _, slug in TEAM_ORDER:
        fragment = fragment.replace(f'href="/equipo/{slug}.html"', f'href="/en/team/{slug}.html"')
    return fragment


def head(lang, title, desc, path, alt_es, alt_en, image, jsonld):
    locale = "es_DO" if lang == "es" else "en_US"
    ld = "\n".join(
        f'    <script type="application/ld+json">\n{json.dumps(j, ensure_ascii=False, indent=2)}\n    </script>'
        for j in jsonld)
    return f'''<!DOCTYPE html>
<html lang="{lang}" data-page-lang="{lang}" data-alt-es="{alt_es}" data-alt-en="{alt_en}">
<head>
    <meta charset="UTF-8">
    <script>document.documentElement.classList.add('js');</script>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{esc(title)}</title>
    <meta name="description" content="{esc(desc)}">
    <link rel="canonical" href="{DOMAIN}{path}">
    <link rel="alternate" hreflang="es" href="{DOMAIN}{alt_es}">
    <link rel="alternate" hreflang="en" href="{DOMAIN}{alt_en}">
    <link rel="alternate" hreflang="x-default" href="{DOMAIN}{alt_es}">
    <meta name="theme-color" content="#003660">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="{locale}">
    <meta property="og:site_name" content="Yeara Vidal &amp; Asociados">
    <meta property="og:title" content="{esc(title)}">
    <meta property="og:description" content="{esc(desc)}">
    <meta property="og:url" content="{DOMAIN}{path}">
    <meta property="og:image" content="{DOMAIN}{image}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="shortcut icon" href="/images/favicon.png" type="image/png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap">
    <link rel="stylesheet" href="/style.css?v={VERSION}">
{ld}
</head>
'''


def page(lang, title, desc, path, alt_es, alt_en, image, jsonld, main, active=None):
    hdr = absolutize(HEADER)
    ftr = absolutize(FOOTER)
    tail = absolutize(TAIL)
    if active == "cobros":
        hdr = hdr.replace('<a href="/recupera.html" class="nav-link"', '<a href="/recupera.html" class="nav-link active" data-static-active="true" aria-current="page"', 1)
    elif active:
        hdr = hdr.replace(f'<a href="/#{active}" class="nav-link"', f'<a href="/#{active}" class="nav-link active" data-static-active="true"', 1)
    body = f'''<body class="page-sub">
    <a href="#contenido" class="skip-link" data-translate="skip_link">Saltar al contenido</a>
    <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>

{hdr}

    <main id="contenido">
{main}
    </main>

{ftr}

{tail}    <script src="/recupera-i18n.js?v={VERSION}"></script>
    <script src="/app.js?v={VERSION}"></script>
</body>
</html>
'''
    doc = head(lang, title, desc, path, alt_es, alt_en, image, jsonld) + body
    if lang == "en":
        doc = translate(to_english_links(doc), "en")
        doc = doc.replace('<button class="lang-btn active" id="lang-es">', '<button class="lang-btn" id="lang-es">')
        doc = doc.replace('<button class="lang-btn" id="lang-en">', '<button class="lang-btn active" id="lang-en">')
    return doc


def write(path, content):
    full = os.path.join(ROOT, path.lstrip("/"))
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, "w", encoding="utf-8").write(content)


# ---------------------------------------------------------------------------
# Textos propios de estas páginas
# ---------------------------------------------------------------------------
L = {
    "es": {
        "home": "Inicio", "team": "Equipo", "areas": "Áreas de Práctica",
        "education": "Formación", "experience": "Experiencia",
        "contact_person": "Contactar", "back_team": "Ver todo el equipo",
        "cta_title": "¿Necesita asesoría en esta área?",
        "cta_text": "Cuéntenos su caso y le responderemos con una evaluación personalizada.",
        "cta_btn": "Solicitar consulta", "call": "Llamar",
        "other_areas": "Otras áreas de práctica",
        "firm": "Yeara Vidal & Asociados · Firma de abogados desde 1990",
        "area_desc_suffix": " Yeara Vidal & Asociados, abogados en Santo Domingo desde 1990.",
        "team_desc": "{name}, {role} en Yeara Vidal & Asociados, firma de abogados en Santo Domingo, República Dominicana.",
    },
    "en": {
        "home": "Home", "team": "Team", "areas": "Practice Areas",
        "education": "Education", "experience": "Experience",
        "contact_person": "Contact", "back_team": "See the whole team",
        "cta_title": "Need advice in this area?",
        "cta_text": "Tell us about your matter and we will reply with a personalized assessment.",
        "cta_btn": "Request a consultation", "call": "Call",
        "other_areas": "Other practice areas",
        "firm": "Yeara Vidal & Associates · Law firm since 1990",
        "area_desc_suffix": " Yeara Vidal & Associates, attorneys in Santo Domingo since 1990.",
        "team_desc": "{name}, {role} at Yeara Vidal & Associates, a law firm in Santo Domingo, Dominican Republic.",
    },
}

FIRM_ID = {"@id": f"{DOMAIN}/#firma"}


def breadcrumb(items):
    return {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": DOMAIN + u}
            for i, (n, u) in enumerate(items)
        ],
    }


def crumbs_html(items):
    parts = []
    for i, (n, u) in enumerate(items):
        if i < len(items) - 1:
            parts.append(f'<a href="{u}">{esc(n)}</a>')
        else:
            parts.append(f'<span aria-current="page">{esc(n)}</span>')
    return '<nav class="breadcrumb" aria-label="Breadcrumb">' + ' <span class="sep">/</span> '.join(parts) + '</nav>'


def strip_tags(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s)).strip()


# ---------------------------------------------------------------------------
# Perfiles del equipo
# ---------------------------------------------------------------------------
def build_team():
    for lang in ("es", "en"):
        tx = L[lang]
        for key, slug in TEAM_ORDER:
            m = TEAM[key]
            role = T[lang][m["roleKey"]]
            path = url_team(slug, lang)
            home = "/" if lang == "es" else "/en/"
            items = [(tx["home"], home), (tx["team"], home + "#equipo"), (m["name"], path)]
            desc = tx["team_desc"].format(name=m["name"], role=role)
            first_par = strip_tags(m[lang]["experience"])[:150]
            desc = (desc + " " + first_par)[:155].rsplit(" ", 1)[0]
            person = {
                "@context": "https://schema.org", "@type": "Person",
                "name": m["name"], "jobTitle": role, "image": DOMAIN + "/" + m["photo"],
                "email": m["email"], "url": DOMAIN + path,
                "worksFor": {"@type": "LegalService", "name": "Yeara Vidal & Asociados", **FIRM_ID},
            }
            linkedin = m.get("linkedin") or ""
            link_html = ""
            if linkedin.startswith("http") and linkedin.rstrip("/") not in ("https://linkedin.com", "https://www.linkedin.com"):
                link_html = f'<a href="{esc(linkedin)}" target="_blank" rel="noopener" class="profile-link">LinkedIn</a>'
            main = f'''        <section class="page-hero page-hero-compact">
            <div class="container">
                {crumbs_html(items)}
            </div>
        </section>

        <section class="section-padding profile-section">
            <div class="container profile-grid">
                <aside class="profile-card">
                    <img src="/{m["photo"]}" alt="{esc(m["name"])}" width="320" height="320">
                    <h1>{esc(m["name"])}</h1>
                    <p class="profile-role">{esc(role)}</p>
                    <div class="profile-actions">
                        <a href="mailto:{esc(m["email"])}" class="btn btn-primary">{tx["contact_person"]}</a>
                        {link_html}
                    </div>
                    <p class="profile-email"><a href="mailto:{esc(m["email"])}">{esc(m["email"])}</a></p>
                </aside>
                <article class="profile-body">
                    <h2>{tx["experience"]}</h2>
                    <div class="bio">{m[lang]["experience"]}</div>
                    <h2>{tx["education"]}</h2>
                    <div class="bio">{m[lang]["education"]}</div>
                    <p class="profile-back"><a href="{home}#equipo">&larr; {tx["back_team"]}</a></p>
                </article>
            </div>
        </section>
'''
            doc = page(lang, f"{m['name']} | {role} | Yeara Vidal", desc, path,
                       url_team(slug, "es"), url_team(slug, "en"), "/" + m["photo"],
                       [person, breadcrumb(items)], main, active="equipo")
            write(path, doc)


# ---------------------------------------------------------------------------
# Áreas de práctica
# ---------------------------------------------------------------------------
def build_areas():
    for lang in ("es", "en"):
        tx = L[lang]
        for key, es_slug, en_slug, n in AREA_ORDER:
            a = AREAS[key]
            title = T[lang][a["titleKey"]]
            intro = T[lang][f"{n}_desc"]
            path = url_area(key, lang)
            home = "/" if lang == "es" else "/en/"
            items = [(tx["home"], home), (tx["areas"], home + "#areas"), (title, path)]
            desc = (intro + tx["area_desc_suffix"])
            if len(desc) > 155:
                desc = intro[:152].rsplit(" ", 1)[0] + "…"
            others = "".join(
                f'<li><a href="{url_area(k, lang)}">{esc(T[lang][AREAS[k]["titleKey"]])}</a></li>'
                for k, _, _, _ in AREA_ORDER if k != key)
            service = {
                "@context": "https://schema.org", "@type": "Service",
                "name": title, "serviceType": title, "description": intro,
                "url": DOMAIN + path, "areaServed": {"@type": "Country", "name": "República Dominicana" if lang == "es" else "Dominican Republic"},
                "provider": {"@type": "LegalService", "name": "Yeara Vidal & Asociados", **FIRM_ID},
            }
            main = f'''        <section class="page-hero">
            <div class="container">
                {crumbs_html(items)}
                <div class="page-hero-title">
                    <div class="page-hero-icon">{a["icon"]}</div>
                    <h1>{esc(title)}</h1>
                </div>
                <p class="page-hero-lead">{esc(intro)}</p>
            </div>
        </section>

        <section class="section-padding">
            <div class="container page-body">
                <article class="page-content area-content">
                    {a[lang]}
                </article>
                <aside class="page-aside">
                    <div class="aside-cta">
                        <h2>{tx["cta_title"]}</h2>
                        <p>{tx["cta_text"]}</p>
                        <a href="{home}#contacto" class="btn btn-primary">{tx["cta_btn"]}</a>
                        <a href="tel:+18095406229" class="btn btn-ghost-dark">{tx["call"]} +1 (809) 540-6229</a>
                    </div>
                    <div class="aside-links">
                        <h2>{tx["other_areas"]}</h2>
                        <ul>{others}</ul>
                    </div>
                </aside>
            </div>
        </section>
'''
            doc = page(lang, f"{title} | Abogados en RD | Yeara Vidal" if lang == "es"
                       else f"{title} | Dominican Republic Lawyers | Yeara Vidal",
                       desc, path, url_area(key, "es"), url_area(key, "en"), "/images/og-image.jpg",
                       [service, breadcrumb(items)], main, active="areas")
            # Títulos <= 60 caracteres cuando sea posible
            write(path, doc)


# ---------------------------------------------------------------------------
# Versiones en inglés de la portada y de YV Recupera
# ---------------------------------------------------------------------------
def faq_jsonld(doc, lang):
    """FAQPage a partir de los <details> con claves *_qN / *_aN presentes en la página."""
    d = T[lang]
    qs = re.findall(r'<summary data-translate="(\w+_q(\d+))">', doc)
    items = []
    for qkey, n in qs:
        akey = qkey[:-len("q" + n)] + "a" + n
        if qkey in d and akey in d:
            items.append({"@type": "Question", "name": d[qkey],
                          "acceptedAnswer": {"@type": "Answer", "text": d[akey]}})
    if not items:
        return doc
    block = ('    <script type="application/ld+json" id="faq-ld">\n'
             + json.dumps({"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": lang,
                           "mainEntity": items}, ensure_ascii=False, indent=2)
             + '\n    </script>\n')
    doc = re.sub(r'    <script type="application/ld\+json" id="faq-ld">.*?</script>\n', '', doc, flags=re.S)
    return doc.replace('</head>', block + '</head>', 1)


def root_relative(doc):
    """Rutas relativas de una página de la raíz -> absolutas."""
    doc = re.sub(r'(href|src)="index\.html#', r'\1="/#', doc)
    doc = doc.replace('href="index.html"', 'href="/"')
    for f in ("recupera.html", "privacidad.html", "aviso-legal.html", "style.css", "app.js", "recupera-i18n.js"):
        doc = doc.replace(f'href="{f}', f'href="/{f}').replace(f'src="{f}', f'src="/{f}')
    doc = doc.replace('src="images/', 'src="/images/').replace('href="images/', 'href="/images/')
    doc = doc.replace("url('images/", "url('/images/")
    return doc


def build_english_mains():
    pairs = [
        ("index.html", "/", "/en/", "/en/index.html",
         "Corporate & Foreign Investment Lawyers | Yeara Vidal",
         "Law firm in Santo Domingo since 1990: foreign investment, corporate, tax, real estate, intellectual property and debt collection."),
        ("recupera.html", "/recupera.html", "/en/recupera.html", "/en/recupera.html",
         "YV Recupera | Debt Collection in the Dominican Republic",
         "Pre-legal, compulsory and judicial debt collection for banks, lenders and businesses, with more than 15 years of experience and legal backing."),
    ]
    for src, es_url, en_url, out, title, desc in pairs:
        s = open(os.path.join(ROOT, src), encoding="utf-8").read()
        s = re.sub(r'<html lang="es"[^>]*>', f'<html lang="es" data-page-lang="es" data-alt-es="{es_url}" data-alt-en="{en_url}">', s, 1)
        s = re.sub(r'    <link rel="alternate" hreflang="[^"]+" href="[^"]+">\n', '', s)
        hre = (f'    <link rel="alternate" hreflang="es" href="{DOMAIN}{es_url}">\n'
               f'    <link rel="alternate" hreflang="en" href="{DOMAIN}{en_url}">\n'
               f'    <link rel="alternate" hreflang="x-default" href="{DOMAIN}{es_url}">\n')
        s = s.replace('    <meta name="theme-color"', hre + '    <meta name="theme-color"', 1)
        s = re.sub(r'\?v=\d+\w?"', f'?v={VERSION}"', s)
        s = faq_jsonld(s, "es")
        open(os.path.join(ROOT, src), "w", encoding="utf-8").write(s)

        e = root_relative(s)
        if src == "index.html":
            e = e.replace('href="/#', 'href="#')   # anclas internas de la propia portada
        e = to_english_links(e)
        e = translate(e, "en")
        e = faq_jsonld(e, "en")
        e = re.sub(r'<html lang="es"[^>]*>', f'<html lang="en" data-page-lang="en" data-alt-es="{es_url}" data-alt-en="{en_url}">', e, 1)
        e = re.sub(r"<title>.*?</title>", f"<title>{esc(title)}</title>", e, 1)
        for pat, val in ((r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc(desc)}">'),
                         (r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{DOMAIN}{en_url}">'),
                         (r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{DOMAIN}{en_url}">'),
                         (r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{esc(title)}">'),
                         (r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{esc(desc)}">'),
                         (r'<meta name="twitter:title" content="[^"]*">', f'<meta name="twitter:title" content="{esc(title)}">'),
                         (r'<meta name="twitter:description" content="[^"]*">', f'<meta name="twitter:description" content="{esc(desc)}">')):
            e = re.sub(pat, val, e, count=1)
        e = e.replace('<meta property="og:locale" content="es_DO">', '<meta property="og:locale" content="en_US">')
        e = e.replace('<meta property="og:locale:alternate" content="en_US">', '<meta property="og:locale:alternate" content="es_DO">')
        e = e.replace('<button class="lang-btn active" id="lang-es">', '<button class="lang-btn" id="lang-es">')
        e = e.replace('<button class="lang-btn" id="lang-en">', '<button class="lang-btn active" id="lang-en">')
        write(out, e)


# ---------------------------------------------------------------------------
# Sitemap con alternativas de idioma
# ---------------------------------------------------------------------------
def build_sitemap():
    pairs = [("/", "/en/", "1.0"), ("/recupera.html", "/en/recupera.html", "0.9")]
    pairs += [(url_area(k, "es"), url_area(k, "en"), "0.8") for k, *_ in AREA_ORDER]
    pairs += [(url_team(s, "es"), url_team(s, "en"), "0.6") for _, s in TEAM_ORDER]
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for es, en, pr in pairs:
        for loc in (es, en):
            lines.append(f'  <url><loc>{DOMAIN}{loc}</loc><lastmod>2026-12-01</lastmod><priority>{pr}</priority>'
                         f'<xhtml:link rel="alternate" hreflang="es" href="{DOMAIN}{es}"/>'
                         f'<xhtml:link rel="alternate" hreflang="en" href="{DOMAIN}{en}"/>'
                         f'<xhtml:link rel="alternate" hreflang="x-default" href="{DOMAIN}{es}"/></url>')
    for p in ("/privacidad.html", "/aviso-legal.html"):
        lines.append(f'  <url><loc>{DOMAIN}{p}</loc><lastmod>2026-12-01</lastmod><priority>0.3</priority></url>')
    lines.append('</urlset>')
    write("/sitemap.xml", "\n".join(lines) + "\n")


if __name__ == "__main__":
    build_team()
    build_areas()
    build_english_mains()
    build_sitemap()
    print("ok")
