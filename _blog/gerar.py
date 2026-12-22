"""Monta blog.html, os guias e o sitemap a partir de guias.py.

  python _blog/gerar.py --ate 2027-01-06   so o que ja pode ir ao ar ate a data
  python _blog/gerar.py --todos            previa local com os quatro
Guia ainda nao liberado e apagado da raiz (o texto continua em guias.py)."""
import sys, re, json, html, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from guias import GUIAS
RAIZ = pathlib.Path(__file__).resolve().parent.parent
BASE = 'https://angelo-portfolio-tan.vercel.app/'
MES = 'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split()
if '--todos' in sys.argv: ate = '9999'
elif '--ate' in sys.argv: ate = sys.argv[sys.argv.index('--ate') + 1]
else: sys.exit(__doc__)
no_ar = [g for g in GUIAS if g['data'] <= ate]

def data_br(d): a, m, x = d.split('-'); return f'{int(x)} de {MES[int(m)-1]} de {a}'
def minutos(g): return max(2, round(len(re.sub('<[^>]+>', ' ', g['corpo']).split()) / 200))
def ler(p): return (RAIZ / p).read_text(encoding='utf-8')

molde = ler('case-solar-ruby.html')
topo, resto = molde.split('<main id="conteudo">')
rodape = resto.split('</main>', 1)[1]
capa = {}
for g in GUIAS:
    f = g['case'][3]
    if f:
        m = re.search(r'<img[^>]*src="(teste\.site/assets/img/(?!Imagens)[^"]+)"', ler(f)[ler(f).find('<main'):])
        capa[f] = m.group(1) if m else None

def cabeca(titulo, desc, arq, ld):
    t = topo
    t = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m[1] + html.escape(desc), t)
    t = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m[1] + html.escape(desc), t)
    t = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m[1] + html.escape(titulo), t)
    t = re.sub(r'<title>[^<]*', lambda m: '<title>' + html.escape(titulo), t)
    t = t.replace(BASE + 'case-solar-ruby.html', BASE + arq)
    if ld['@type'] == 'BlogPosting': t = t.replace('property="og:type" content="website"', 'property="og:type" content="article"')
    extra = '<link href="teste.site/assets/css/blog.css?v=4" rel="stylesheet">\n<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>\n</head>'
    return t.replace('</head>', extra)

def cartao(g, destaque=False):
    img, alt = g['capa']
    return f'''      <a class="blog-card{' blog-card--destaque' if destaque else ''}" href="{g['arquivo']}">
        <span class="blog-foto"><img {'fetchpriority="high"' if destaque else 'loading="lazy"'} decoding="async" src="{img}" alt="{alt}"></span>
        <span class="blog-texto">
          <span class="blog-tema">{g['tema']}</span>
          <strong class="blog-titulo">{g['titulo']}</strong>
          <span class="blog-desc">{g['desc']}</span>
          <span class="blog-info">{data_br(g['data'])} · {minutos(g)} min de leitura</span>
        </span>
      </a>'''

def indice(corpo):
    itens = []
    def poe(m):
        itens.append(re.sub('<[^>]+>', '', m[1])); return f'<h2 id="p{len(itens)}">{m[1]}</h2>'
    corpo = re.sub(r'<h2>(.*?)</h2>', poe, corpo)
    return corpo, ''.join(f'<li><a href="#p{i}">{t}</a></li>' for i, t in enumerate(itens, 1))

autor = {'@type': 'Person', 'name': 'Angelo Felipe', 'url': BASE}
for g in GUIAS:
    alvo = RAIZ / g['arquivo']
    if g not in no_ar:
        alvo.unlink(missing_ok=True); continue
    ld = {'@context': 'https://schema.org', '@type': 'BlogPosting', 'headline': g['titulo'], 'description': g['desc'], 'datePublished': g['data'],
          'author': autor, 'image': BASE + g['capa'][0], 'mainEntityOfPage': BASE + g['arquivo'], 'inLanguage': 'pt-BR'}
    link, nome, sub, f = g['case']
    img = f'<img loading="lazy" decoding="async" src="{capa[f]}" alt="Projeto {nome}">' if f and capa.get(f) else ''
    fontes = ''
    if g['fontes']:
        fontes = '\n      <div class="artigo-fontes"><h2>Fontes</h2><ul>' + ''.join(
            f'<li><a href="{u}"' + (' target="_blank" rel="noopener noreferrer"' if u.startswith('http') else '') + f'>{n}</a></li>' for n, u in g['fontes']) + '</ul></div>'
    fontes += '\n      <p class="artigo-fotos">Fotos ilustrativas: ' + ' e '.join(f'<a href="https://unsplash.com/photos/{i}" target="_blank" rel="noopener noreferrer">{n}</a>' for n, i in g['fotos']) + ', na Unsplash.</p>'
    outros = [o for o in reversed(no_ar) if o is not g][:3]
    mais = ''
    if outros: mais = '\n    <section class="artigo-mais">\n      <h2>Continue lendo</h2>\n      <div class="blog-lista">\n' + '\n'.join(map(cartao, outros)) + '\n      </div>\n    </section>'
    texto, itens = indice(g['corpo'])
    corpo = f'''<main id="conteudo">
    <article class="artigo">
      <header class="artigo-topo">
        <div>
          <a class="artigo-volta" href="blog.html">Blog</a>
          <h1>{g['titulo']}</h1>
          <p class="artigo-meta">Por Angelo Felipe · {data_br(g['data'])} · {minutos(g)} min de leitura</p>
          <div class="artigo-resumo"><span>Resposta rápida</span><p>{g['resumo']}</p></div>
        </div>
        <div class="artigo-capa"><img fetchpriority="high" decoding="async" src="{g['capa'][0]}" alt="{g['capa'][1]}"></div>
      </header>
      <div class="artigo-grade">
        <nav class="artigo-indice" aria-label="Neste guia"><strong>Neste guia</strong><ol>{itens}</ol></nav>
        <div class="artigo-texto">
{texto}
          <a class="artigo-case" href="{link}">{img}<span><strong>{nome}</strong>{sub}</span></a>{fontes}
        </div>
        <aside class="artigo-cta">
          <h2>Quer saber o valor do seu projeto?</h2>
          <p>Responda quatro perguntas rápidas e eu volto pelo WhatsApp com prazo e valor.</p>
          <a href="#" class="artigo-botao" data-qualifica>Pedir meu orçamento</a>
        </aside>
      </div>
    </article>{mais}
  </main>'''
    p = cabeca(g['seo'], g['desc'], g['arquivo'], ld) + corpo + rodape
    alvo.write_text(p.replace('<body>', f'<body data-guia="{html.escape(g["titulo"])}">'), encoding='utf-8', newline='\n')

desc = 'Guias curtos sobre site, design e preço para quem tem empresa e quer decidir sem enrolação.'
ld = {'@context': 'https://schema.org', '@type': 'Blog', 'name': 'Blog do Angelo Felipe', 'description': desc, 'url': BASE + 'blog.html', 'author': autor, 'inLanguage': 'pt-BR'}
(RAIZ / 'blog.html').write_text(cabeca('Blog: site, design e preço para sua empresa | Angelo Felipe', desc, 'blog.html', ld) + f'''<main id="conteudo">
    <section class="blog">
      <div class="blog-topo"><h1>Blog</h1><p class="blog-intro">{desc}</p></div>
{cartao(no_ar[-1], True)}
      <div class="blog-lista">
{chr(10).join(map(cartao, reversed(no_ar[:-1])))}
      </div>
    </section>
  </main>''' + rodape, encoding='utf-8', newline='\n')

fixas = ['', 'case-ai-comet.html', 'case-solar-ruby.html', 'case-hard-flow.html', 'case-social-ai-comet.html', 'case-social-ativasolar.html', 'case-social-hive.html', 'precos.html', 'blog.html']
urls = [f'  <url><loc>{BASE}{p}</loc></url>' for p in fixas] + [f"  <url><loc>{BASE}{g['arquivo']}</loc><lastmod>{g['data']}</lastmod></url>" for g in no_ar]
(RAIZ / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(urls) + '\n</urlset>\n', encoding='utf-8', newline='\n')
print('no ar:', [g['arquivo'] for g in no_ar])
