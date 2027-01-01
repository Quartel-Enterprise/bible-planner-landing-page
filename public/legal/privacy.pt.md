---
title: Política de Privacidade
updated: 2027-01-01
---

## 1. Introdução {#introduction}

Bem-vindo ao Bible Planner! Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações quando você utiliza nosso aplicativo (disponível para Android, iOS, macOS, Windows e Web) e nosso site. O Bible Planner é desenvolvido pela PI Software LTDA ("nós", "nosso"). Ao usar o App, você concorda com a coleta e uso de informações de acordo com esta Política.

## 2. Informações que Coletamos {#information-we-collect}

### 2.1 Dados de Conta (Ao Fazer Login)

Fazer login é opcional: sem conta, você pode seguir os planos, ler a Bíblia e acompanhar seu progresso. O login é necessário para os estudos com IA, o chat, a narração dos capítulos e os episódios do Pro. Se você optar por entrar com sua conta Google ou Apple (via Supabase Auth), coletamos:

- Nome e endereço de e-mail associados à sua conta Google ou Apple
- Foto de perfil (se disponibilizada pelo provedor de login)
- Provedor de autenticação utilizado e data/hora dos seus logins
- Nome de exibição e foto de perfil personalizados, caso você opte por editá-los no App (a foto enviada por você é armazenada em nosso serviço de armazenamento em nuvem, Supabase Storage)

### 2.2 Dispositivos Conectados e Sincronização

Quando você faz login, o Bible Planner permite gerenciar os dispositivos conectados à sua conta na tela 'Detalhes da Conta'. Para isso, armazenamos:

- Nome e modelo do dispositivo
- Data do último login em cada dispositivo
- Localização aproximada (cidade e país) do dispositivo, estimada a partir do endereço IP quando você entra na conta ou abre o App. Para isso, o endereço IP é consultado no serviço ipapi.co; guardamos apenas a cidade e o país, e não coletamos localização GPS precisa

### 2.3 Dados de Uso do Aplicativo

O Bible Planner armazena as seguintes informações relacionadas ao seu uso do aplicativo:

- Progresso de Leitura: status de leitura de livros, capítulos e versículos, e as datas de conclusão dos dias do plano
- Notas Pessoais: anotações que você cria nos dias do plano de leitura e nos versículos
- Marcações: versículos destacados (com as cores escolhidas) e versículos salvos
- Favoritos e Preferências: livros favoritados, plano de leitura selecionado, versão da Bíblia, tema visual, cores dinâmicas (Material You), idioma e aparência da leitura
- Episódios: até onde você ouviu cada episódio, quais concluiu e se marcou que gostou ou não gostou

### 2.4 Recursos com Inteligência Artificial

O App oferece estudos do dia e do capítulo e um chat sobre a Bíblia, gerados por inteligência artificial. Para isso, nosso servidor utiliza a API do Google Gemini:

- Estudos: enviamos ao Gemini a passagem bíblica, a versão e o idioma selecionados. O estudo gerado pode ser reaproveitado para outros leitores da mesma passagem, pois não contém dados seus
- Chat: enviamos ao Gemini a sua pergunta, as mensagens recentes da mesma conversa e, quando houver, a passagem que você está lendo. Não enviamos seu nome nem seu e-mail
- Histórico do chat: suas perguntas, as respostas e os rascunhos não enviados ficam salvos em sua conta, para que você possa continuar a conversa em qualquer dispositivo. Você pode apagar cada conversa pelo App
- Limites de uso: registramos quais estudos você desbloqueou e quantas perguntas fez, para aplicar os limites do plano gratuito
- Recomendamos não incluir no chat dados pessoais sensíveis, seus ou de outras pessoas

### 2.5 Dados de Assinatura (Opcional)

Se você optar por assinar o Bible Planner Pro, a compra é processada pela Google Play Store (Android), pela Apple App Store (iOS e macOS) ou, nas versões para Windows e Web, por uma página de checkout operada pela RevenueCat. Utilizamos a RevenueCat para gerenciar o status da sua assinatura em todas as plataformas.

- Não coletamos nem armazenamos detalhes de pagamento ou cartões de crédito.
- Recebemos a confirmação da assinatura e informações sobre ela, como plano, loja e validade, para desbloquear os recursos Pro e permitir que você a gerencie.
- A RevenueCat recebe um identificador da sua conta do Bible Planner (ou um identificador aleatório, se você não fez login), para que a assinatura valha em todos os seus dispositivos.
- Nos aplicativos para Android, iOS e macOS, a RevenueCat também pode receber o identificador de instalação do Firebase, usado para contabilizar as compras em nossas métricas.

### 2.6 Dados de Analytics e Diagnóstico

Nos aplicativos para Android, iOS e macOS, utilizamos o Firebase Analytics, o Firebase Crashlytics, o Firebase Remote Config e, nas plataformas Apple, o Firebase Performance Monitoring, para entender como o App é utilizado, identificar falhas e melhorar sua experiência. No aplicativo para Windows, usamos para isso o Google Analytics, com um identificador aleatório da instalação, e o Sentry, que recebe os relatórios de falha. Isso inclui:

- Telas visitadas e ações realizadas no App (ex: concluir um dia de leitura, abrir um plano, iniciar ou concluir um episódio)
- Nas buscas, apenas informações como o tamanho do texto pesquisado, nunca o texto em si. O conteúdo das suas notas e das mensagens do chat também não é enviado ao analytics
- Relatórios de erros e falhas do aplicativo
- Informações técnicas do dispositivo: modelo, sistema operacional, versão do App, idioma e tema
- Se você é assinante Pro (sem detalhes da assinatura) — usado apenas para segmentar métricas de uso
- Esses dados são tratados de forma agregada e, na maioria dos casos, não são vinculados diretamente ao seu nome ou e-mail

Na versão Web do App, usamos o Google Analytics (Firebase) somente se você aceitar no aviso que o App mostra. Até lá, e se você recusar, nenhum código de analytics é carregado e nada é enviado ao Google Analytics. Se você aceitar, ele recebe as telas que você visita, as ações que você realiza, se você é assinante Pro, informações técnicas do seu navegador e dispositivo, seu idioma e sua localização aproximada, e usa cookies (_ga e _ga_NB0EFEKLPG) com um identificador aleatório do navegador. Não os usamos para publicidade. Você pode mudar sua escolha a qualquer momento em Perfil, em "Cookies de análise"; recusar interrompe a coleta e apaga esses cookies.

Na versão Web, também enviamos relatórios de erros e falhas ao Firebase Crashlytics, quer você aceite o analytics ou não. Ele recebe um registro quando uma visita começa, o que nos permite contar as visitas de cada instalação e ver em quantas delas há falhas, e, quando algo falha, o tipo, a mensagem e o rastreamento técnico do erro, junto com a versão do App, um identificador aleatório da visita e um identificador aleatório de instalação do Firebase guardado no seu navegador. Como em qualquer requisição na web, seu endereço IP e a identificação do seu navegador (user agent) chegam ao Google quando esses dados são enviados. Não acrescentamos a esses relatórios seu nome, e-mail ou identificador de conta, embora a mensagem ou o rastreamento técnico de um erro possa eventualmente conter informações sobre você.

### 2.7 Publicidade (Vídeos com Recompensa)

No Android e no iOS, o App pode oferecer a opção de assistir a um vídeo curto com recompensa para desbloquear mais um estudo com IA, quando os gratuitos acabarem, ou a narração de um capítulo. Assistir é sempre opcional: você também pode assinar o Pro ou simplesmente não desbloquear o conteúdo. Os vídeos são exibidos pelo Google AdMob, que pode coletar:

- Identificador de publicidade do dispositivo (Advertising ID no Android; no iOS não solicitamos permissão de rastreamento, então o IDFA não é usado)
- Informações técnicas do dispositivo, como modelo, sistema operacional, endereço IP e idioma
- Interações com o anúncio, como visualizações, cliques e se a recompensa foi concedida
- Onde a lei exigir consentimento (por exemplo, no Espaço Econômico Europeu, no Reino Unido e em alguns estados dos EUA), pedimos sua escolha por meio da plataforma de consentimento do Google antes de exibir qualquer anúncio; você pode alterá-la a qualquer momento em Perfil > Opções de privacidade
- Registramos em nosso servidor quais estudos e capítulos foram desbloqueados e quando, para aplicar os limites do plano gratuito

### 2.8 Medição de Anúncios e de Instalações

Divulgamos o Bible Planner em plataformas de anúncios, como os anúncios do ChatGPT (OpenAI). Para medir se esses anúncios funcionam, utilizamos:

- No site (bibleplanner.app, e não na versão Web do App): o Google Analytics (Firebase), que registra páginas visitadas e cliques; o pixel de medição da OpenAI e o Meta Pixel, que registram páginas visitadas e cliques nos botões de download e usam cookies próprios do site (como __oppref e __obref) para associar a visita ao anúncio clicado
- No link para a Google Play: repassamos o identificador da campanha e do clique no anúncio, para que o App saiba de qual anúncio veio a instalação
- No App Android, na primeira abertura: enviamos ao nosso servidor um identificador aleatório da instalação, o identificador do clique no anúncio (se houver) e o ID de publicidade do Google (exceto se você tiver desativado a personalização de anúncios). Nosso servidor repassa esses dados à OpenAI, junto com o endereço IP e o tipo de dispositivo, apenas para atribuir a instalação à campanha
- Esses dados não incluem seu nome, e-mail ou conteúdo do App. Você pode redefinir ou desativar o ID de publicidade nas configurações do Android

### 2.9 Áudio dos Capítulos e Episódios

Você pode ouvir capítulos narrados e os episódios sobre os livros da Bíblia:

- A narração dos capítulos usa vozes geradas pelo serviço de fala da Microsoft Azure, que recebe apenas o texto bíblico, sem dados seus. Para ouvir, é preciso entrar na conta
- Os áudios e vídeos são entregues pela Cloudflare, que processa dados técnicos da conexão, como o endereço IP
- Se você estiver no plano gratuito, registramos quais capítulos desbloqueou para ouvir e quando, para aplicar o limite diário
- Sua posição nos episódios e seus votos de gostei ou não gostei são vinculados à sua conta quando você faz login
- Episódios baixados ficam no seu dispositivo, e você pode apagá-los pelo App

### 2.10 Microfone, Câmera e Fotos

Estes acessos são opcionais e usados somente quando você aciona o recurso:

- Microfone e reconhecimento de voz: usados para a busca por voz. A fala é convertida em texto pelo serviço de reconhecimento do seu sistema ou navegador (como os do Google ou da Apple), que pode processar o áudio nos servidores dele. Não gravamos nem armazenamos o áudio
- Câmera e fotos: usadas para a foto de perfil, que é enviada ao nosso armazenamento na nuvem, e para criar imagens de versículos, com uma foto sua como fundo se você quiser. As imagens de versículos são criadas no seu dispositivo e só saem dele se você as compartilhar

### 2.11 Segurança e Prevenção de Abuso

Para confirmar que os pedidos ao nosso servidor vêm do App legítimo, utilizamos o Firebase App Check. Ele recorre ao Play Integrity (Android), ao App Attest ou DeviceCheck (Apple) e ao reCAPTCHA Enterprise (Web), que analisam informações técnicas do dispositivo ou do navegador. No Windows, nosso servidor pergunta à Microsoft Store se o App foi obtido por ela, com um código que a loja gera para a sua conta Microsoft e que não nos diz quem você é. Também enviamos ao nosso servidor a versão do App e a plataforma.

### 2.12 Dados que NÃO Coletamos

O Bible Planner NÃO coleta:

- Informações de contatos do seu dispositivo
- Histórico de navegação de outros aplicativos ou sites
- Dados biométricos (impressão digital, reconhecimento facial)
- Localização GPS precisa
- Gravações da sua voz
- Dados de cartão ou conta bancária (processados exclusivamente pelas lojas de aplicativos ou pelo checkout na web)

## 3. Como Utilizamos suas Informações {#how-we-use-your-information}

Utilizamos as informações coletadas para:

- Manter e sincronizar seu progresso de leitura, marcações, notas, episódios e preferências entre dispositivos
- Autenticar sua conta e permitir o gerenciamento de dispositivos conectados
- Gerar os estudos com IA e as respostas do chat que você solicita
- Entregar a narração dos capítulos e os episódios
- Entender quais episódios agradam, para melhorar os próximos
- Processar e validar assinaturas Pro e aplicar os limites do plano gratuito
- Entender como o App é utilizado, corrigir falhas e priorizar melhorias
- Proteger nossos serviços contra fraude e uso indevido
- Exibir, quando você escolher, vídeos com recompensa que desbloqueiam conteúdo
- Medir o desempenho das nossas campanhas de anúncios
- Cumprir obrigações legais, quando aplicável

## 4. Armazenamento e Transferência de Dados {#data-storage-and-transfers}

### 4.1 Armazenamento Local

Seu progresso de leitura, marcações, notas, preferências e downloads são armazenados localmente no seu dispositivo. Na versão Web, ficam no armazenamento do seu navegador, junto com a sua sessão de login e o identificador de instalação do Firebase usado nos relatórios de falha, a sua escolha sobre os cookies de análise e, se você aceitar, esses cookies (Seção 2.6); limpar os dados do site no navegador os apaga. Se você não fizer login, seu progresso, suas marcações e suas notas permanecem apenas no seu dispositivo.

### 4.2 Sincronização na Nuvem (Ao Fazer Login)

Ao fazer login, seu progresso, marcações, notas, favoritos, preferências, conversas do chat, progresso e votos nos episódios e a lista de dispositivos conectados também são armazenados em nosso banco de dados na nuvem, hospedado pelo Supabase, para permitir sincronização entre dispositivos. Os servidores utilizados por nossos provedores (como Supabase, Google, Cloudflare, RevenueCat e Sentry) podem estar localizados fora do Brasil; nesses casos, adotamos os cuidados exigidos pela legislação aplicável para proteger seus dados em transferências internacionais.

### 4.3 Retenção de Dados

Mantemos seus dados de conta enquanto ela estiver ativa. Quando você exclui sua conta pelo App, os dados vinculados a ela são apagados do nosso banco de dados ativo no momento da exclusão, exceto quando a retenção for exigida por lei. Cópias de segurança mantidas pelo provedor do banco de dados podem conter esses dados por um período limitado, até serem substituídas. Registros mantidos por terceiros, como os de compras nas lojas de aplicativos e na RevenueCat, os dados de analytics e os relatórios de falha, seguem os prazos de retenção desses serviços.

## 5. Compartilhamento de Dados e Serviços de Terceiros {#data-sharing-and-third-party-services}

O Bible Planner não vende seus dados. Compartilhamos informações apenas com os serviços necessários para o funcionamento, a melhoria e a divulgação do App:

- Supabase: autenticação de conta, banco de dados na nuvem, armazenamento de arquivos (foto de perfil), sincronização em tempo real e execução do nosso servidor
- Google Gemini: geração dos estudos com IA e das respostas do chat
- Microsoft Azure: geração das vozes que narram os capítulos (recebe apenas o texto bíblico)
- Cloudflare: hospedagem do site e da versão Web e entrega dos áudios e vídeos
- Firebase e Google Analytics (Google): analytics, relatório de falhas (Crashlytics), desempenho, configuração remota de recursos e verificação do App (App Check)
- Sentry: relatórios de falha do aplicativo para Windows
- Microsoft Store: distribuição do aplicativo para Windows e verificação do App
- ipapi.co: estimativa da cidade e do país a partir do endereço IP, para a lista de dispositivos conectados
- Google AdMob: exibição dos vídeos com recompensa opcionais e gestão do consentimento de publicidade
- RevenueCat: gerenciamento e validação de assinaturas (nas versões para Windows e Web, também o checkout)
- Google Sign-In e Sign in with Apple: autenticação de conta
- Lojas de Aplicativos (Apple/Google): processamento de pagamentos
- OpenAI (anúncios do ChatGPT) e Meta: medição de campanhas de anúncios (visitas ao site, cliques de download e instalações atribuídas)

## 6. Seus Direitos (LGPD) {#your-privacy-rights}

De acordo com a Lei Geral de Proteção de Dados (LGPD) e legislações de privacidade aplicáveis, você tem o direito de:

- Confirmar a existência de tratamento dos seus dados
- Acessar, corrigir ou atualizar seus dados
- Solicitar a exclusão ou anonimização dos seus dados pessoais
- Solicitar a portabilidade dos seus dados
- Revogar seu consentimento a qualquer momento
- Obter informações sobre com quem seus dados são compartilhados

## 7. Exclusão de Conta e Dados {#account-and-data-deletion}

Você pode excluir sua conta diretamente no App, na opção "Excluir conta" do Perfil. A exclusão é permanente e apaga dos nossos servidores sua conta, foto de perfil, progresso, marcações, notas, conversas e rascunhos do chat, registros de uso da IA e de conteúdos desbloqueados, dados de episódios, preferências e dispositivos conectados. Cópias de segurança e registros de compra seguem a Seção 4.3. A exclusão não cancela a assinatura Pro: cancele-a antes na loja ou no App, na versão para Windows ou Web, onde você assinou. Se não tiver acesso ao App, peça a exclusão pelo e-mail quare.software@gmail.com, informando o e-mail utilizado no login. Você também pode apagar o progresso de leitura pelo próprio App, sem excluir a conta.

## 8. Privacidade de Crianças {#childrens-privacy}

O Bible Planner não é direcionado a crianças menores de 13 anos e não coletamos intencionalmente dados pessoais de crianças nessa faixa etária. Se tomarmos conhecimento de que coletamos dados pessoais de uma criança sem o consentimento dos pais ou responsáveis, tomaremos medidas para excluir essas informações.

## 9. Segurança {#security}

Adotamos medidas técnicas e organizacionais razoáveis para proteger seus dados contra acesso não autorizado, perda ou alteração. No entanto, nenhum método de transmissão ou armazenamento eletrônico é 100% seguro, e não podemos garantir segurança absoluta.

## 10. Alterações a esta Política {#changes-to-this-policy}

Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças no App ou em requisitos legais. A data de 'Última atualização' no topo desta página indica a versão mais recente. Recomendamos revisar esta página regularmente.

## 11. Contato {#contact-us}

Se você tiver dúvidas sobre esta Política de Privacidade ou quiser exercer seus direitos de privacidade, entre em contato conosco pelo e-mail quare.software@gmail.com.

> **Resumo**
>
> O Bible Planner funciona offline para o progresso básico de leitura e oferece login opcional (Google/Apple) para sincronizar seus dados entre dispositivos e usar recursos como os estudos com IA, o chat e a narração dos capítulos. Ao fazer login, coletamos seu nome, e-mail, foto de perfil e a localização aproximada dos dispositivos conectados à sua conta. As perguntas do chat são processadas pelo Google Gemini e ficam salvas na sua conta até você apagá-las. Utilizamos Firebase, Google Analytics e, no Windows, o Sentry para entender o uso do App e do site e corrigir falhas (na versão Web, o analytics só com o seu aceite), e medimos nossas campanhas de anúncios com os pixels da OpenAI e da Meta. Anúncios no App aparecem apenas como vídeos com recompensa opcionais. Não vendemos seus dados. Você pode excluir sua conta e seus dados a qualquer momento pelo próprio App ou pelo e-mail quare.software@gmail.com.
