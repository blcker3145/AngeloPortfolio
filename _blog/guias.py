# Conteudo dos guias do blog. Quem monta as paginas e o gerar.py.
TIC = ('TIC Empresas 2025, Cetic.br', 'https://cetic.br/media/docs/publicacoes/2/pt-br/20260831091252/TIC_EMPRESAS_2025_PT_RE.pdf')
ABSOLAR = ('ABSOLAR, pelo Canal Solar, agosto de 2024', 'https://canalsolar.com.br/gd-solar-unidades-consumidoras-mercado-cativo')
PRECOS = ('Tabela de preços de design, valores consultados em 22/09/2026', 'precos.html')

GUIAS = [
{
 'arquivo': 'guia-quanto-custa-um-site.html', 'capa': ('teste.site/assets/img/blog/preco-calculadora.webp', 'Pessoa fazendo contas com calculadora e caderno ao lado do notebook'), 'fotos': [('Jakub Żerdzicki', 'LNnmSumlwO4'), ('Tran Mau Tri Tam', 'XyaFyD87o6E')], 'data': '2026-12-22', 'tema': 'Preço',
 'titulo': 'Quanto custa um site ou uma landing page?',
 'seo': 'Quanto custa um site ou landing page no Brasil | Angelo Felipe',
 'desc': 'Valores de referência para landing page, site institucional e loja virtual, o que muda o preço e o que perguntar antes de fechar o orçamento.',
 'resumo': 'Uma landing page simples fica por volta de <strong>R$ 1.300</strong>. A completa, com formulário e integrações, por volta de <strong>R$ 3.200</strong>. Um site institucional de 5 a 10 páginas, por volta de <strong>R$ 3.500</strong>. São referências do mercado brasileiro, não um orçamento fechado.',
 'corpo': '''
<h2>Os valores de referência</h2>
<p>Reuni os preços que plataformas de freelancers, guias de precificação e fornecedores publicam no Brasil. Cada valor abaixo é o ponto central da faixa, arredondado.</p>
<div class="artigo-tabela"><table>
<thead><tr><th>O que você precisa</th><th>Referência</th></tr></thead>
<tbody>
<tr><td>Landing page simples, feita em modelo pronto</td><td>R$ 1.300</td></tr>
<tr><td>Só o design da landing page, sem programação</td><td>R$ 1.600</td></tr>
<tr><td>Landing page completa, com formulário e integrações</td><td>R$ 3.200</td></tr>
<tr><td>Site institucional, de 5 a 10 páginas</td><td>R$ 3.500</td></tr>
<tr><td>Loja virtual em plataforma pronta</td><td>R$ 4.000</td></tr>
<tr><td>Landing page com estratégia e testes contínuos</td><td>R$ 5.500</td></tr>
</tbody></table></div>
<p>A lista inteira, com identidade visual, posts e impressos, está na <a href="precos.html">tabela de preços</a>.</p>

<h2>Por que o preço varia tanto</h2>
<p>Dois orçamentos para "um site" podem ter valores muito diferentes porque não falam da mesma coisa. Quatro pontos explicam quase toda a diferença:</p>
<ul>
<li><strong>Design ou site funcionando.</strong> Um layout aprovado na tela ainda não é uma página no ar. Confirme se a programação está incluída.</li>
<li><strong>Quem escreve o texto.</strong> Se você entrega o texto pronto, custa menos. Se alguém precisa entender o seu negócio e escrever, isso entra na conta.</li>
<li><strong>Quantidade de páginas.</strong> Cada página nova pede conteúdo, layout e revisão.</li>
<li><strong>Integrações.</strong> Formulário que envia para um sistema, agendamento e pagamento somam trabalho.</li>
</ul>

<figure><img loading="lazy" decoding="async" src="teste.site/assets/img/case-solar-ruby/showcase.webp" alt="Landing page da Solar Ruby aberta em um monitor"><figcaption>Landing page que desenhei para a Solar Ruby.</figcaption></figure>

<h2>O que você paga além da criação</h2>
<p>Dois custos costumam aparecer depois e pegar gente de surpresa:</p>
<ul>
<li><strong>Domínio.</strong> É o endereço, como suaempresa.com.br. Você paga por ano, e o registro deve ficar no seu nome. O valor atual está no <a href="https://registro.br" target="_blank" rel="noopener noreferrer">Registro.br</a>.</li>
<li><strong>Hospedagem.</strong> É onde o site fica guardado. O preço muda conforme o tipo de site: uma página simples custa bem menos que uma loja virtual.</li>
</ul>

<h2>O que perguntar antes de fechar</h2>
<ol>
<li>O valor inclui a programação ou só o design?</li>
<li>Quem escreve os textos?</li>
<li>Quantas rodadas de ajuste estão incluídas?</li>
<li>O domínio fica registrado no meu nome?</li>
<li>Quanto eu pago por ano depois que o site estiver no ar?</li>
<li>Qual é o prazo, contado a partir de quando?</li>
</ol>
<p>Se a resposta vier vaga, peça por escrito. Um orçamento claro protege os dois lados.</p>

<figure><img loading="lazy" decoding="async" src="teste.site/assets/img/blog/preco-telas.webp" alt="Dois monitores com layouts de site abertos"><figcaption>Quanto mais telas para desenhar, maior o trabalho.</figcaption></figure>

<h2>Vale começar pelo mais simples?</h2>
<p>Na maioria dos casos, sim. Se você vende um serviço principal e atende pelo WhatsApp, uma boa landing page resolve o começo. O site maior faz sentido quando você tem vários serviços para explicar.</p>
''',
 'fontes': [PRECOS],
 'case': ('precos.html', 'Tabela de preços', 'Veja o valor de referência de cada serviço', None),
},
{
 'arquivo': 'guia-site-para-energia-solar.html', 'capa': ('teste.site/assets/img/blog/solar-instalador.webp', 'Instalador colocando um painel solar no telhado de uma casa'), 'fotos': [('Bill Mead', 'wmaP3Tl80ww'), ('Sergio Martins', 'VAegToqdX3A')], 'data': '2027-01-06', 'tema': 'Energia solar',
 'titulo': 'Site para empresa de energia solar: o que precisa ter',
 'seo': 'Site para empresa de energia solar: o que precisa ter | Angelo Felipe',
 'desc': 'O que colocar no site de uma empresa de energia solar para passar confiança e gerar pedidos de orçamento, com o exemplo da Solar Ruby.',
 'resumo': 'O site precisa responder rápido a três dúvidas: <strong>quanto eu economizo, posso confiar em vocês e o que acontece depois que eu chamar</strong>. A ficha técnica do painel vem depois.',
 'corpo': '''
<h2>O cliente existe, e compara</h2>
<p>Em agosto de 2024, a energia solar de geração própria atendia 4 milhões de contas de luz no Brasil. Isso era só 4,5% do total de consumidores do mercado cativo, segundo a ABSOLAR. Ou seja: muita gente ainda vai pesquisar o assunto pela primeira vez.</p>
<p>O problema é que muitas empresas do setor se apresentam do mesmo jeito: foto de painel, texto verde e promessa de economia. Quando todas parecem iguais, sobra decidir pelo menor preço.</p>

<figure><img loading="lazy" decoding="async" src="teste.site/assets/img/blog/solar-telhado.webp" alt="Painéis solares em um telhado de telha cerâmica"><figcaption>O cliente quer se imaginar com o painel no próprio telhado.</figcaption></figure>

<h2>1. Comece pela conta de luz</h2>
<p>Quem visita o site não acorda pensando em potência de placa. Pensa na fatura que chega todo mês. Abra a página por aí e deixe a parte técnica para quem quiser se aprofundar.</p>
<p class="artigo-exemplo"><strong>Em vez de:</strong> "Sistemas fotovoltaicos de alta eficiência".<br><strong>Tente:</strong> "Descubra quanto a sua conta de luz pode baixar".</p>

<h2>2. Mostre obras de verdade</h2>
<p>Foto de banco de imagem não prova nada. Mostre instalações suas, com cidade, tipo de imóvel e tamanho do sistema. Três obras reais valem mais que uma galeria genérica.</p>

<h2>3. Explique o caminho em poucos passos</h2>
<p>É uma compra cara e cheia de etapas. Diga o que acontece depois do contato, em ordem: análise da conta, visita, projeto, aprovação na distribuidora e instalação. Quem entende o processo tem menos medo de começar.</p>

<h2>4. Responda ao que trava a decisão</h2>
<ul>
<li>Em quanto tempo o investimento volta?</li>
<li>O que acontece em dia nublado e à noite?</li>
<li>Qual é a garantia do equipamento e a da instalação?</li>
<li>Quem cuida da papelada com a distribuidora?</li>
<li>Dá para financiar?</li>
</ul>
<p>Responda com os números da sua empresa e só prometa o que puder comprovar. Economia depende do consumo, do telhado e da região.</p>

<h2>5. Peça pouco no formulário</h2>
<p>Nome, WhatsApp, cidade e valor médio da conta já bastam para a primeira conversa. O resto você pergunta depois.</p>

<figure><img loading="lazy" decoding="async" src="teste.site/assets/img/case-solar-ruby/hero-palco.webp" alt="Marca, site e aplicações da Solar Ruby em um tablet"><figcaption>A identidade da Solar Ruby aplicada em site, fachada, frota e celular.</figcaption></figure>

<h2>Como isso ficou na Solar Ruby</h2>
<p>Desenhei a landing page da Solar Ruby como um caminho até o orçamento: proposta direta no topo, prova social, benefícios, processo em quatro passos e depoimentos. No visual, saí do padrão "painel com texto verde" e usei roxo profundo com botões em verde neon, para o pedido de orçamento aparecer na página inteira.</p>
''',
 'fontes': [ABSOLAR],
 'case': ('case-solar-ruby.html', 'Solar Ruby', 'Landing page para energia solar', 'case-solar-ruby.html'),
},
{
 'arquivo': 'guia-landing-page-ou-site.html', 'capa': ('teste.site/assets/img/blog/landing-wireframe.webp', 'Notebook com o rascunho das telas de um site'), 'fotos': [('Amper', 'FvpVY7TpwNY'), ('Kelly Sikkema', 'gcHFXsdcmJE')], 'data': '2027-01-21', 'tema': 'Site',
 'titulo': 'Landing page ou site completo: qual a sua empresa precisa?',
 'seo': 'Landing page ou site completo: qual escolher? | Angelo Felipe',
 'desc': 'A diferença entre landing page e site institucional, quando usar cada um e um teste rápido para decidir sem gastar à toa.',
 'resumo': 'Se você quer que a pessoa faça <strong>uma coisa só</strong>, como pedir orçamento, vá de landing page. Se ela precisa <strong>conhecer vários serviços</strong> antes de decidir, vá de site completo.',
 'corpo': '''
<h2>A diferença, sem enrolação</h2>
<div class="artigo-tabela"><table>
<thead><tr><th></th><th>Landing page</th><th>Site completo</th></tr></thead>
<tbody>
<tr><td>Tamanho</td><td>Uma página</td><td>Várias páginas</td></tr>
<tr><td>Objetivo</td><td>Uma ação só</td><td>Apresentar a empresa</td></tr>
<tr><td>Combina com</td><td>Anúncio, link na bio, lançamento</td><td>Vários serviços, busca no Google</td></tr>
<tr><td>Referência de preço</td><td>R$ 1.300 a R$ 3.200</td><td>R$ 3.500</td></tr>
</tbody></table></div>
<p>Os valores são referências de mercado. O detalhe de cada um está na <a href="precos.html">tabela de preços</a>.</p>

<figure><img loading="lazy" decoding="async" src="teste.site/assets/img/blog/landing-rascunho.webp" alt="Mão desenhando no papel a sequência de telas de um site"><figcaption>Antes do visual, decida o caminho que a pessoa vai fazer.</figcaption></figure>

<h2>Escolha landing page se</h2>
<ul>
<li>você tem um serviço ou produto principal;</li>
<li>vai fazer anúncio e precisa de uma página para receber quem clicou;</li>
<li>seu atendimento acontece pelo WhatsApp;</li>
<li>quer começar com menos investimento e crescer depois.</li>
</ul>

<h2>Escolha site completo se</h2>
<ul>
<li>você oferece serviços diferentes, para públicos diferentes;</li>
<li>o cliente pesquisa bastante antes de contratar;</li>
<li>quer aparecer no Google para várias buscas, com uma página para cada assunto;</li>
<li>precisa mostrar equipe, projetos, unidades ou documentos.</li>
</ul>

<h2>E se eu só usar o Instagram?</h2>
<p>Você não estaria sozinho. Em 2025, 53% das empresas brasileiras tinham site, e as pequenas costumam ficar em um canal só, geralmente a rede social. A mesma pesquisa mostra que, entre as empresas que vendem pela internet, 79% usam WhatsApp ou Telegram.</p>
<p>Isso não quer dizer que rede social seja errada. Quer dizer que o site trabalha junto: a rede chama a atenção, o site explica e o WhatsApp fecha. E o site é seu, não depende das regras de uma plataforma.</p>

<figure><img loading="lazy" decoding="async" src="teste.site/assets/img/case-social-ai-comet/showcase.webp" alt="Posts do AI Comet em azul, com a mesma identidade do site"><figcaption>Posts do AI Comet: a mesma base visual do site.</figcaption></figure>

<h2>Teste rápido</h2>
<p>Complete a frase: <strong>"Quando a pessoa entrar na página, eu quero que ela..."</strong></p>
<p>Se você terminou com uma ação só, comece pela landing page. Se precisou de três ou quatro, o caminho é o site.</p>

<h2>Dá para começar pequeno e crescer</h2>
<p>Dá, desde que a primeira página já nasça com um padrão: mesmas cores, letras e botões. Foi assim que pensei o AI Comet, um projeto próprio em que marca, site, sistema e posts usam a mesma base. Quando a base existe, cada página nova sai mais rápido e continua parecendo da mesma empresa.</p>
''',
 'fontes': [TIC, PRECOS],
 'case': ('case-ai-comet.html', 'AI Comet', 'Identidade e site, projeto próprio', 'case-ai-comet.html'),
},
{
 'arquivo': 'guia-posts-para-energia-solar.html', 'capa': ('teste.site/assets/img/blog/posts-celular.webp', 'Pessoa abrindo as redes sociais no celular, em uma mesa de madeira'), 'fotos': [('Swello', 'DLmjwSgXGQg'), ('Markus Spiske', 'rNn_TU8dvoY')], 'data': '2027-02-05', 'tema': 'Energia solar',
 'titulo': 'Posts para energia solar: o que publicar para atrair cliente',
 'seo': 'Posts para energia solar: ideias do que publicar | Angelo Felipe',
 'desc': 'Ideias de posts para empresa de energia solar que começam pela conta de luz do cliente, com um modelo de semana e o exemplo da AtivaSolar.',
 'resumo': 'Publique sobre <strong>a conta de luz do cliente</strong>, não sobre a placa. Cada post responde a uma dúvida que ele já tem e termina com um próximo passo.',
 'corpo': '''
<h2>O erro mais comum do setor</h2>
<p>Falar em kWh com quem pensa em reais. Potência, inversor e payback importam, mas só para quem já se interessou. Quem está rolando o feed para quando vê o próprio problema.</p>

<h2>12 ideias prontas para usar</h2>
<h3>Para chamar a atenção</h3>
<ul>
<li>Por que a sua conta de luz subiu este mês?</li>
<li>Quanto do seu ano vai embora em energia?</li>
<li>Três aparelhos que mais pesam na conta</li>
</ul>
<h3>Para tirar dúvida</h3>
<ul>
<li>Funciona em dia nublado?</li>
<li>E à noite, de onde vem a energia?</li>
<li>Meu telhado serve?</li>
<li>Ainda vale a pena investir?</li>
</ul>
<h3>Para passar confiança</h3>
<ul>
<li>Antes e depois da conta de um cliente, com autorização</li>
<li>Um dia de instalação, do começo ao fim</li>
<li>O que está incluído na garantia</li>
</ul>
<h3>Para vender</h3>
<ul>
<li>Mande a sua conta e receba uma simulação</li>
<li>Como funciona o financiamento, passo a passo</li>
</ul>

<figure><img loading="lazy" decoding="async" src="teste.site/assets/img/blog/posts-obra.webp" alt="Instalador parafusando um painel solar"><figcaption>Um dia de instalação rende foto, vídeo e resposta para dúvida.</figcaption></figure>

<h2>Um modelo de semana</h2>
<div class="artigo-tabela"><table>
<thead><tr><th>Dia</th><th>Tipo</th><th>Exemplo</th></tr></thead>
<tbody>
<tr><td>Segunda</td><td>Problema</td><td>Por que a conta subiu?</td></tr>
<tr><td>Quarta</td><td>Dúvida</td><td>Funciona em dia nublado?</td></tr>
<tr><td>Sexta</td><td>Prova ou convite</td><td>Obra da semana, com link do WhatsApp</td></tr>
</tbody></table></div>
<p>Três por semana, com constância, ajudam mais do que sete em uma semana e nenhum na outra.</p>

<h2>Monte um padrão antes de produzir</h2>
<p>Se cada post nasce do zero, o ritmo quebra. Defina uma vez as cores, o lugar da marca, o tamanho do título e o jeito de encerrar. Depois, só o assunto muda.</p>

<figure><img loading="lazy" decoding="async" src="teste.site/assets/img/case-social-ativasolar/gallery-1.webp" alt="Três posts da AtivaSolar lado a lado"><figcaption>Três peças da AtivaSolar: muda o assunto, o padrão fica.</figcaption></figure>

<h2>Como isso ficou na AtivaSolar</h2>
<p>Na AtivaSolar, cada peça abre com a pergunta que o cliente já se faz: quanto dá para economizar, em quanto tempo o investimento volta, se ainda vale a pena. O azul-petróleo marca o problema e o amarelo marca o ganho. Os blocos são sempre os mesmos, e é isso que permite produzir em volume sem o perfil parecer feito por pessoas diferentes.</p>

<h2>Um cuidado</h2>
<p>Não prometa um valor de economia igual para todo mundo. Use casos reais, com autorização, e diga que o resultado depende do consumo, do telhado e da região.</p>
''',
 'fontes': [],
 'case': ('case-social-ativasolar.html', 'AtivaSolar', 'Sistema de posts para energia solar', 'case-social-ativasolar.html'),
},
]
