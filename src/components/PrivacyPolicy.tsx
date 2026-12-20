import { useTranslation } from 'react-i18next';

export function PrivacyPolicy() {
    const { i18n } = useTranslation();
    const currentLang = i18n.language.split('-')[0];

    const content = {
        pt: {
            title: "Política de Privacidade",
            lastUpdate: "Última atualização: 18 de dezembro de 2026",
            sections: [
                {
                    title: "1. Introdução",
                    content: "Bem-vindo ao Bible Planner! Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações quando você utiliza nosso aplicativo (disponível para Android, iOS, macOS e Web) e nosso site. O Bible Planner é desenvolvido pela PI Software LTDA (\"nós\", \"nosso\"). Ao usar o App, você concorda com a coleta e uso de informações de acordo com esta Política."
                },
                {
                    title: "2. Informações que Coletamos",
                    subsections: [
                        {
                            title: "2.1 Dados de Conta (Ao Fazer Login)",
                            content: "Fazer login é opcional: sem conta, você pode seguir os planos, ler a Bíblia e acompanhar seu progresso. O login é necessário para os estudos com IA, o chat, a narração dos capítulos e os episódios do Pro. Se você optar por entrar com sua conta Google ou Apple (via Supabase Auth), coletamos:",
                            list: [
                                "Nome e endereço de e-mail associados à sua conta Google ou Apple",
                                "Foto de perfil (se disponibilizada pelo provedor de login)",
                                "Provedor de autenticação utilizado e data/hora dos seus logins",
                                "Nome de exibição e foto de perfil personalizados, caso você opte por editá-los no App (a foto enviada por você é armazenada em nosso serviço de armazenamento em nuvem, Supabase Storage)"
                            ]
                        },
                        {
                            title: "2.2 Dispositivos Conectados e Sincronização",
                            content: "Quando você faz login, o Bible Planner permite gerenciar os dispositivos conectados à sua conta na tela 'Detalhes da Conta'. Para isso, armazenamos:",
                            list: [
                                "Nome e modelo do dispositivo",
                                "Data do último login em cada dispositivo",
                                "Localização aproximada (cidade e país) do dispositivo, estimada a partir do endereço IP quando você entra na conta ou abre o App. Para isso, o endereço IP é consultado no serviço ipapi.co; guardamos apenas a cidade e o país, e não coletamos localização GPS precisa"
                            ]
                        },
                        {
                            title: "2.3 Dados de Uso do Aplicativo",
                            content: "O Bible Planner armazena as seguintes informações relacionadas ao seu uso do aplicativo:",
                            list: [
                                "Progresso de Leitura: status de leitura de livros, capítulos e versículos, e as datas de conclusão dos dias do plano",
                                "Notas Pessoais: anotações que você cria nos dias do plano de leitura e nos versículos",
                                "Marcações: versículos destacados (com as cores escolhidas) e versículos salvos",
                                "Favoritos e Preferências: livros favoritados, plano de leitura selecionado, versão da Bíblia, tema visual, cores dinâmicas (Material You), idioma e aparência da leitura",
                                "Episódios: até onde você ouviu cada episódio, quais concluiu e se marcou que gostou ou não gostou"
                            ]
                        },
                        {
                            title: "2.4 Recursos com Inteligência Artificial",
                            content: "O App oferece estudos do dia e do capítulo e um chat sobre a Bíblia, gerados por inteligência artificial. Para isso, nosso servidor utiliza a API do Google Gemini:",
                            list: [
                                "Estudos: enviamos ao Gemini a passagem bíblica, a versão e o idioma selecionados. O estudo gerado pode ser reaproveitado para outros leitores da mesma passagem, pois não contém dados seus",
                                "Chat: enviamos ao Gemini a sua pergunta, as mensagens recentes da mesma conversa e, quando houver, a passagem que você está lendo. Não enviamos seu nome nem seu e-mail",
                                "Histórico do chat: suas perguntas, as respostas e os rascunhos não enviados ficam salvos em sua conta, para que você possa continuar a conversa em qualquer dispositivo. Você pode apagar cada conversa pelo App",
                                "Limites de uso: registramos quais estudos você desbloqueou e quantas perguntas fez, para aplicar os limites do plano gratuito",
                                "Recomendamos não incluir no chat dados pessoais sensíveis, seus ou de outras pessoas"
                            ]
                        },
                        {
                            title: "2.5 Dados de Assinatura (Opcional)",
                            content: "Se você optar por assinar o Bible Planner Pro, a compra é processada pela Google Play Store (Android), pela Apple App Store (iOS e macOS) ou, na versão Web, por uma página de checkout operada pela RevenueCat. Utilizamos a RevenueCat para gerenciar o status da sua assinatura em todas as plataformas.",
                            list: [
                                "Não coletamos nem armazenamos detalhes de pagamento ou cartões de crédito.",
                                "Recebemos a confirmação da assinatura e informações sobre ela, como plano, loja e validade, para desbloquear os recursos Pro e permitir que você a gerencie.",
                                "A RevenueCat recebe um identificador da sua conta do Bible Planner (ou um identificador aleatório, se você não fez login), para que a assinatura valha em todos os seus dispositivos.",
                                "Nos aplicativos, a RevenueCat também pode receber o identificador de instalação do Firebase, usado para contabilizar as compras em nossas métricas."
                            ]
                        },
                        {
                            title: "2.6 Dados de Analytics e Diagnóstico",
                            content: "Nos aplicativos para Android, iOS e macOS, utilizamos o Firebase Analytics, o Firebase Crashlytics, o Firebase Remote Config e, nas plataformas Apple, o Firebase Performance Monitoring, para entender como o App é utilizado, identificar falhas e melhorar sua experiência. A versão Web do App não envia esses dados de analytics. Isso inclui:",
                            list: [
                                "Telas visitadas e ações realizadas no App (ex: concluir um dia de leitura, abrir um plano, iniciar ou concluir um episódio)",
                                "Nas buscas, apenas informações como o tamanho do texto pesquisado, nunca o texto em si. O conteúdo das suas notas e das mensagens do chat também não é enviado ao analytics",
                                "Relatórios de erros e falhas do aplicativo",
                                "Informações técnicas do dispositivo: modelo, sistema operacional, versão do App, idioma e tema",
                                "Se você é assinante Pro (sem detalhes da assinatura) — usado apenas para segmentar métricas de uso",
                                "Esses dados são tratados de forma agregada e, na maioria dos casos, não são vinculados diretamente ao seu nome ou e-mail",
                                "As versões para Windows e Linux foram descontinuadas em dezembro de 2026. Quem ainda usa uma versão antiga continua enviando relatórios de falha ao Sentry e dados de uso ao Google Analytics"
                            ]
                        },
                        {
                            title: "2.7 Publicidade (Vídeos com Recompensa)",
                            content: "No Android e no iOS, o App pode oferecer a opção de assistir a um vídeo curto com recompensa para desbloquear mais um estudo com IA, quando os gratuitos acabarem, ou a narração de um capítulo. Assistir é sempre opcional: você também pode assinar o Pro ou simplesmente não desbloquear o conteúdo. Os vídeos são exibidos pelo Google AdMob, que pode coletar:",
                            list: [
                                "Identificador de publicidade do dispositivo (Advertising ID no Android; no iOS não solicitamos permissão de rastreamento, então o IDFA não é usado)",
                                "Informações técnicas do dispositivo, como modelo, sistema operacional, endereço IP e idioma",
                                "Interações com o anúncio, como visualizações, cliques e se a recompensa foi concedida",
                                "Onde a lei exigir consentimento (por exemplo, no Espaço Econômico Europeu, no Reino Unido e em alguns estados dos EUA), pedimos sua escolha por meio da plataforma de consentimento do Google antes de exibir qualquer anúncio; você pode alterá-la a qualquer momento em Perfil > Opções de privacidade",
                                "Registramos em nosso servidor quais estudos e capítulos foram desbloqueados e quando, para aplicar os limites do plano gratuito"
                            ]
                        },
                        {
                            title: "2.8 Medição de Anúncios e de Instalações",
                            content: "Divulgamos o Bible Planner em plataformas de anúncios, como os anúncios do ChatGPT (OpenAI). Para medir se esses anúncios funcionam, utilizamos:",
                            list: [
                                "No site (bibleplanner.app, e não na versão Web do App): o Google Analytics (Firebase), que registra páginas visitadas e cliques; o pixel de medição da OpenAI e o Meta Pixel, que registram páginas visitadas e cliques nos botões de download e usam cookies próprios do site (como __oppref e __obref) para associar a visita ao anúncio clicado",
                                "No link para a Google Play: repassamos o identificador da campanha e do clique no anúncio, para que o App saiba de qual anúncio veio a instalação",
                                "No App Android, na primeira abertura: enviamos ao nosso servidor um identificador aleatório da instalação, o identificador do clique no anúncio (se houver) e o ID de publicidade do Google (exceto se você tiver desativado a personalização de anúncios). Nosso servidor repassa esses dados à OpenAI, junto com o endereço IP e o tipo de dispositivo, apenas para atribuir a instalação à campanha",
                                "Esses dados não incluem seu nome, e-mail ou conteúdo do App. Você pode redefinir ou desativar o ID de publicidade nas configurações do Android"
                            ]
                        },
                        {
                            title: "2.9 Áudio dos Capítulos e Episódios",
                            content: "Você pode ouvir capítulos narrados e os episódios sobre os livros da Bíblia:",
                            list: [
                                "A narração dos capítulos usa vozes geradas pelo serviço de fala da Microsoft Azure, que recebe apenas o texto bíblico, sem dados seus. Para ouvir, é preciso entrar na conta",
                                "Os áudios e vídeos são entregues pela Cloudflare, que processa dados técnicos da conexão, como o endereço IP",
                                "Se você estiver no plano gratuito, registramos quais capítulos desbloqueou para ouvir e quando, para aplicar o limite diário",
                                "Sua posição nos episódios e seus votos de gostei ou não gostei são vinculados à sua conta quando você faz login",
                                "Episódios baixados ficam no seu dispositivo, e você pode apagá-los pelo App"
                            ]
                        },
                        {
                            title: "2.10 Microfone, Câmera e Fotos",
                            content: "Estes acessos são opcionais e usados somente quando você aciona o recurso:",
                            list: [
                                "Microfone e reconhecimento de voz: usados para a busca por voz. A fala é convertida em texto pelo serviço de reconhecimento do seu sistema ou navegador (como os do Google ou da Apple), que pode processar o áudio nos servidores dele. Não gravamos nem armazenamos o áudio",
                                "Câmera e fotos: usadas para a foto de perfil, que é enviada ao nosso armazenamento na nuvem, e para criar imagens de versículos, com uma foto sua como fundo se você quiser. As imagens de versículos são criadas no seu dispositivo e só saem dele se você as compartilhar"
                            ]
                        },
                        {
                            title: "2.11 Segurança e Prevenção de Abuso",
                            content: "Para confirmar que os pedidos ao nosso servidor vêm do App legítimo, utilizamos o Firebase App Check. Ele recorre ao Play Integrity (Android), ao App Attest ou DeviceCheck (Apple) e ao reCAPTCHA Enterprise (Web), que analisam informações técnicas do dispositivo ou do navegador. Também enviamos ao nosso servidor a versão do App e a plataforma."
                        },
                        {
                            title: "2.12 Dados que NÃO Coletamos",
                            content: "O Bible Planner NÃO coleta:",
                            list: [
                                "Informações de contatos do seu dispositivo",
                                "Histórico de navegação de outros aplicativos ou sites",
                                "Dados biométricos (impressão digital, reconhecimento facial)",
                                "Localização GPS precisa",
                                "Gravações da sua voz",
                                "Dados de cartão ou conta bancária (processados exclusivamente pelas lojas de aplicativos ou pelo checkout na web)"
                            ]
                        }
                    ]
                },
                {
                    title: "3. Como Utilizamos suas Informações",
                    content: "Utilizamos as informações coletadas para:",
                    list: [
                        "Manter e sincronizar seu progresso de leitura, marcações, notas, episódios e preferências entre dispositivos",
                        "Autenticar sua conta e permitir o gerenciamento de dispositivos conectados",
                        "Gerar os estudos com IA e as respostas do chat que você solicita",
                        "Entregar a narração dos capítulos e os episódios",
                        "Entender quais episódios agradam, para melhorar os próximos",
                        "Processar e validar assinaturas Pro e aplicar os limites do plano gratuito",
                        "Entender como o App é utilizado, corrigir falhas e priorizar melhorias",
                        "Proteger nossos serviços contra fraude e uso indevido",
                        "Exibir, quando você escolher, vídeos com recompensa que desbloqueiam conteúdo",
                        "Medir o desempenho das nossas campanhas de anúncios",
                        "Cumprir obrigações legais, quando aplicável"
                    ]
                },
                {
                    title: "4. Armazenamento e Transferência de Dados",
                    subsections: [
                        {
                            title: "4.1 Armazenamento Local",
                            content: "Seu progresso de leitura, marcações, notas, preferências e downloads são armazenados localmente no seu dispositivo. Na versão Web, ficam no armazenamento do seu navegador, junto com a sua sessão de login; limpar os dados do site no navegador os apaga. Se você não fizer login, seu progresso, suas marcações e suas notas permanecem apenas no seu dispositivo."
                        },
                        {
                            title: "4.2 Sincronização na Nuvem (Ao Fazer Login)",
                            content: "Ao fazer login, seu progresso, marcações, notas, favoritos, preferências, conversas do chat, progresso e votos nos episódios e a lista de dispositivos conectados também são armazenados em nosso banco de dados na nuvem, hospedado pelo Supabase, para permitir sincronização entre dispositivos. Os servidores utilizados por nossos provedores (como Supabase, Google, Cloudflare e RevenueCat) podem estar localizados fora do Brasil; nesses casos, adotamos os cuidados exigidos pela legislação aplicável para proteger seus dados em transferências internacionais."
                        },
                        {
                            title: "4.3 Retenção de Dados",
                            content: "Mantemos seus dados de conta enquanto ela estiver ativa. Quando você exclui sua conta pelo App, os dados vinculados a ela são apagados do nosso banco de dados ativo no momento da exclusão, exceto quando a retenção for exigida por lei. Cópias de segurança mantidas pelo provedor do banco de dados podem conter esses dados por um período limitado, até serem substituídas. Registros mantidos por terceiros, como os de compras nas lojas de aplicativos e na RevenueCat e os dados de analytics, seguem os prazos de retenção desses serviços."
                        }
                    ]
                },
                {
                    title: "5. Compartilhamento de Dados e Serviços de Terceiros",
                    content: "O Bible Planner não vende seus dados. Compartilhamos informações apenas com os serviços necessários para o funcionamento, a melhoria e a divulgação do App:",
                    list: [
                        "Supabase: autenticação de conta, banco de dados na nuvem, armazenamento de arquivos (foto de perfil), sincronização em tempo real e execução do nosso servidor",
                        "Google Gemini: geração dos estudos com IA e das respostas do chat",
                        "Microsoft Azure: geração das vozes que narram os capítulos (recebe apenas o texto bíblico)",
                        "Cloudflare: hospedagem do site e da versão Web e entrega dos áudios e vídeos",
                        "Firebase e Google Analytics (Google): analytics, relatório de falhas (Crashlytics), desempenho, configuração remota de recursos e verificação do App (App Check)",
                        "ipapi.co: estimativa da cidade e do país a partir do endereço IP, para a lista de dispositivos conectados",
                        "Google AdMob: exibição dos vídeos com recompensa opcionais e gestão do consentimento de publicidade",
                        "RevenueCat: gerenciamento e validação de assinaturas (na versão Web, também o checkout)",
                        "Google Sign-In e Sign in with Apple: autenticação de conta",
                        "Lojas de Aplicativos (Apple/Google): processamento de pagamentos",
                        "OpenAI (anúncios do ChatGPT) e Meta: medição de campanhas de anúncios (visitas ao site, cliques de download e instalações atribuídas)"
                    ]
                },
                {
                    title: "6. Seus Direitos (LGPD)",
                    content: "De acordo com a Lei Geral de Proteção de Dados (LGPD) e legislações de privacidade aplicáveis, você tem o direito de:",
                    list: [
                        "Confirmar a existência de tratamento dos seus dados",
                        "Acessar, corrigir ou atualizar seus dados",
                        "Solicitar a exclusão ou anonimização dos seus dados pessoais",
                        "Solicitar a portabilidade dos seus dados",
                        "Revogar seu consentimento a qualquer momento",
                        "Obter informações sobre com quem seus dados são compartilhados"
                    ]
                },
                {
                    title: "7. Exclusão de Conta e Dados",
                    content: "Você pode excluir sua conta diretamente no App, na opção \"Excluir conta\" do Perfil. A exclusão é permanente e apaga dos nossos servidores sua conta, foto de perfil, progresso, marcações, notas, conversas e rascunhos do chat, registros de uso da IA e de conteúdos desbloqueados, dados de episódios, preferências e dispositivos conectados. Cópias de segurança e registros de compra seguem a Seção 4.3. A exclusão não cancela a assinatura Pro: cancele-a antes na loja ou na versão Web do App, onde você assinou. Se não tiver acesso ao App, peça a exclusão pelo e-mail quare.software@gmail.com, informando o e-mail utilizado no login. Você também pode apagar o progresso de leitura pelo próprio App, sem excluir a conta."
                },
                {
                    title: "8. Privacidade de Crianças",
                    content: "O Bible Planner não é direcionado a crianças menores de 13 anos e não coletamos intencionalmente dados pessoais de crianças nessa faixa etária. Se tomarmos conhecimento de que coletamos dados pessoais de uma criança sem o consentimento dos pais ou responsáveis, tomaremos medidas para excluir essas informações."
                },
                {
                    title: "9. Segurança",
                    content: "Adotamos medidas técnicas e organizacionais razoáveis para proteger seus dados contra acesso não autorizado, perda ou alteração. No entanto, nenhum método de transmissão ou armazenamento eletrônico é 100% seguro, e não podemos garantir segurança absoluta."
                },
                {
                    title: "10. Alterações a esta Política",
                    content: "Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças no App ou em requisitos legais. A data de 'Última atualização' no topo desta página indica a versão mais recente. Recomendamos revisar esta página regularmente."
                },
                {
                    title: "11. Contato",
                    content: "Se você tiver dúvidas sobre esta Política de Privacidade ou quiser exercer seus direitos de privacidade, entre em contato conosco pelo e-mail quare.software@gmail.com."
                },
                {
                    title: "Resumo",
                    content: "O Bible Planner funciona offline para o progresso básico de leitura e oferece login opcional (Google/Apple) para sincronizar seus dados entre dispositivos e usar recursos como os estudos com IA, o chat e a narração dos capítulos. Ao fazer login, coletamos seu nome, e-mail, foto de perfil e a localização aproximada dos dispositivos conectados à sua conta. As perguntas do chat são processadas pelo Google Gemini e ficam salvas na sua conta até você apagá-las. Utilizamos Firebase e Google Analytics para entender o uso do App e do site, e medimos nossas campanhas de anúncios com os pixels da OpenAI e da Meta. Anúncios no App aparecem apenas como vídeos com recompensa opcionais. Não vendemos seus dados. Você pode excluir sua conta e seus dados a qualquer momento pelo próprio App ou pelo e-mail quare.software@gmail.com.",
                    highlight: true
                }
            ]
        },
        en: {
            title: "Privacy Policy",
            lastUpdate: "Last updated: December 18, 2026",
            sections: [
                {
                    title: "1. Introduction",
                    content: "Welcome to Bible Planner! This Privacy Policy explains how we collect, use, store, and protect your information when you use our application (available on Android, iOS, macOS, and Web) and our website. Bible Planner is developed by PI Software LTDA (\"we\", \"us\", \"our\"). By using the App, you agree to the collection and use of information in accordance with this Policy."
                },
                {
                    title: "2. Information We Collect",
                    subsections: [
                        {
                            title: "2.1 Account Data (When You Sign In)",
                            content: "Signing in is optional: without an account, you can follow the plans, read the Bible, and track your progress. Signing in is required for AI studies, the chat, chapter narration, and Pro episodes. If you choose to sign in with Google or Apple (via Supabase Auth), we collect:",
                            list: [
                                "Name and email address associated with your Google or Apple account",
                                "Profile photo (if provided by the sign-in provider)",
                                "Authentication provider used and the date/time of your sign-ins",
                                "A custom display name and profile photo, if you choose to edit them in the App (a photo you upload is stored in our cloud storage service, Supabase Storage)"
                            ]
                        },
                        {
                            title: "2.2 Connected Devices and Sync",
                            content: "When you sign in, Bible Planner lets you manage devices connected to your account on the 'Account Details' screen. To do this, we store:",
                            list: [
                                "Device name and model",
                                "Date of the last sign-in on each device",
                                "Approximate device location (city and country), estimated from the IP address when you sign in or open the App. To do this, the IP address is looked up with the ipapi.co service; we keep only the city and country, and we do not collect precise GPS location"
                            ]
                        },
                        {
                            title: "2.3 App Usage Data",
                            content: "Bible Planner stores the following information related to your use of the app:",
                            list: [
                                "Reading Progress: reading status of books, chapters, and verses, and the completion dates of your plan's days",
                                "Personal Notes: notes you create on reading plan days and on verses",
                                "Annotations: highlighted verses (with the colors you choose) and saved verses",
                                "Favorites and Preferences: favorited books, selected reading plan, Bible version, visual theme, dynamic colors (Material You), language, and reading appearance",
                                "Episodes: how far you listened to each episode, which ones you finished, and whether you liked or disliked them"
                            ]
                        },
                        {
                            title: "2.4 Artificial Intelligence Features",
                            content: "The App offers day and chapter studies and a chat about the Bible, generated by artificial intelligence. To do this, our server uses the Google Gemini API:",
                            list: [
                                "Studies: we send Gemini the selected Bible passage, translation, and language. A generated study may be reused for other readers of the same passage, since it contains none of your data",
                                "Chat: we send Gemini your question, the recent messages of the same conversation and, when there is one, the passage you are reading. We do not send your name or email",
                                "Chat history: your questions, the answers, and unsent drafts are saved to your account so you can continue the conversation on any device. You can delete each conversation in the App",
                                "Usage limits: we record which studies you unlocked and how many questions you asked, to apply the limits of the free plan",
                                "We recommend not including sensitive personal data, yours or anyone else's, in the chat"
                            ]
                        },
                        {
                            title: "2.5 Subscription Data (Optional)",
                            content: "If you choose to subscribe to Bible Planner Pro, the purchase is processed by the Google Play Store (Android), the Apple App Store (iOS and macOS) or, in the Web version, a checkout page operated by RevenueCat. We use RevenueCat to manage your subscription status on every platform.",
                            list: [
                                "We do not collect or store payment details or credit cards.",
                                "We receive confirmation of your subscription and information about it, such as plan, store, and expiration, to unlock Pro features and let you manage it.",
                                "RevenueCat receives an identifier of your Bible Planner account (or a random identifier if you have not signed in), so that the subscription works on all your devices.",
                                "In the apps, RevenueCat may also receive the Firebase installation identifier, used to count purchases in our metrics."
                            ]
                        },
                        {
                            title: "2.6 Analytics and Diagnostics Data",
                            content: "In the Android, iOS, and macOS apps, we use Firebase Analytics, Firebase Crashlytics, Firebase Remote Config and, on Apple platforms, Firebase Performance Monitoring to understand how the App is used, identify crashes, and improve your experience. The Web version of the App does not send this analytics data. This includes:",
                            list: [
                                "Screens visited and actions taken in the App (e.g., completing a reading day, opening a plan, starting or finishing an episode)",
                                "For searches, only information such as the length of the text searched, never the text itself. The content of your notes and chat messages is not sent to analytics either",
                                "App error and crash reports",
                                "Technical device information: model, operating system, App version, language, and theme",
                                "Whether you are a Pro subscriber (no subscription details) — used only to segment usage metrics",
                                "This data is handled in aggregate and, in most cases, is not directly linked to your name or email",
                                "The Windows and Linux versions were discontinued in December 2026. Anyone still using an old version continues to send crash reports to Sentry and usage data to Google Analytics"
                            ]
                        },
                        {
                            title: "2.7 Advertising (Rewarded Videos)",
                            content: "On Android and iOS, the App may offer to show a short rewarded video that unlocks one more AI study, once the free ones run out, or the narration of a chapter. Watching is always optional: you can also subscribe to Pro or simply not unlock it. The videos are served by Google AdMob, which may collect:",
                            list: [
                                "Your device's advertising identifier (Advertising ID on Android; on iOS we do not ask for tracking permission, so the IDFA is not used)",
                                "Technical device information, such as model, operating system, IP address and language",
                                "Interactions with the ad, such as views, clicks and whether the reward was granted",
                                "Where the law requires consent (for example in the European Economic Area, the United Kingdom and some US states), we ask for your choice through Google's consent platform before any ad is shown; you can change it at any time in Profile > Privacy options",
                                "Our server records which studies and chapters were unlocked and when, to apply the limits of the free plan"
                            ]
                        },
                        {
                            title: "2.8 Ad and Install Measurement",
                            content: "We promote Bible Planner on ad platforms, such as ChatGPT ads (OpenAI). To measure whether these ads work, we use:",
                            list: [
                                "On the website (bibleplanner.app, not the Web version of the App): Google Analytics (Firebase), which records pages visited and clicks; the OpenAI measurement pixel and the Meta Pixel, which record pages visited and clicks on the download buttons, and use the site's own cookies (such as __oppref and __obref) to link the visit to the ad that was clicked",
                                "On the Google Play link: we pass along the campaign and ad-click identifiers so the App knows which ad the install came from",
                                "In the Android App, on first launch: we send our server a random install identifier, the ad-click identifier (if any), and your Google Advertising ID (unless you have opted out of ad personalization). Our server forwards this data to OpenAI, together with the IP address and device type, only to attribute the install to the campaign",
                                "This data does not include your name, email, or App content. You can reset or turn off the Advertising ID in your Android settings"
                            ]
                        },
                        {
                            title: "2.9 Chapter Audio and Episodes",
                            content: "You can listen to narrated chapters and to the episodes about the books of the Bible:",
                            list: [
                                "Chapter narration uses voices generated by Microsoft Azure's speech service, which receives only the Bible text and none of your data. You need to sign in to listen",
                                "Audio and video are delivered by Cloudflare, which processes technical connection data such as the IP address",
                                "If you are on the free plan, we record which chapters you unlocked to listen to and when, to apply the daily limit",
                                "Your position in episodes and your like or dislike votes are linked to your account when you sign in",
                                "Downloaded episodes stay on your device, and you can delete them in the App"
                            ]
                        },
                        {
                            title: "2.10 Microphone, Camera, and Photos",
                            content: "This access is optional and used only when you use the feature:",
                            list: [
                                "Microphone and speech recognition: used for voice search. Your speech is turned into text by your system's or browser's recognition service (such as Google's or Apple's), which may process the audio on its servers. We do not record or store the audio",
                                "Camera and photos: used for your profile photo, which is uploaded to our cloud storage, and to create verse images, with one of your photos as the background if you like. Verse images are created on your device and only leave it if you share them"
                            ]
                        },
                        {
                            title: "2.11 Security and Abuse Prevention",
                            content: "To confirm that requests to our server come from the genuine App, we use Firebase App Check. It relies on Play Integrity (Android), App Attest or DeviceCheck (Apple), and reCAPTCHA Enterprise (Web), which analyze technical information about the device or browser. We also send our server the App version and platform."
                        },
                        {
                            title: "2.12 Data We Do NOT Collect",
                            content: "Bible Planner does NOT collect:",
                            list: [
                                "Contact information from your device",
                                "Browsing history from other apps or websites",
                                "Biometric data (fingerprint, facial recognition)",
                                "Precise GPS location",
                                "Recordings of your voice",
                                "Card or bank account data (processed exclusively by the app stores or the web checkout)"
                            ]
                        }
                    ]
                },
                {
                    title: "3. How We Use Your Information",
                    content: "We use the information we collect to:",
                    list: [
                        "Maintain and sync your reading progress, annotations, notes, episodes, and preferences across devices",
                        "Authenticate your account and let you manage connected devices",
                        "Generate the AI studies and chat answers you request",
                        "Deliver chapter narration and episodes",
                        "Understand which episodes people enjoy, to improve the next ones",
                        "Process and validate Pro subscriptions and apply the limits of the free plan",
                        "Understand how the App is used, fix crashes, and prioritize improvements",
                        "Protect our services against fraud and misuse",
                        "Show, when you choose to, rewarded videos that unlock content",
                        "Measure the performance of our ad campaigns",
                        "Comply with legal obligations, when applicable"
                    ]
                },
                {
                    title: "4. Data Storage and Transfers",
                    subsections: [
                        {
                            title: "4.1 Local Storage",
                            content: "Your reading progress, annotations, notes, preferences, and downloads are stored locally on your device. In the Web version, they are kept in your browser's storage, along with your sign-in session; clearing the site's data in the browser erases them. If you do not sign in, your progress, annotations, and notes stay only on your device."
                        },
                        {
                            title: "4.2 Cloud Sync (When You Sign In)",
                            content: "When you sign in, your progress, annotations, notes, favorites, preferences, chat conversations, episode progress and votes, and connected devices list are also stored in our cloud database, hosted by Supabase, to enable syncing across devices. The servers used by our providers (such as Supabase, Google, Cloudflare, and RevenueCat) may be located outside Brazil; in these cases, we take the precautions required by applicable law to protect your data in international transfers."
                        },
                        {
                            title: "4.3 Data Retention",
                            content: "We keep your account data while your account is active. When you delete your account in the App, the data linked to it is erased from our active database at the time of deletion, except where retention is required by law. Backup copies kept by our database provider may contain that data for a limited time, until they are replaced. Records kept by third parties, such as purchase records at the app stores and RevenueCat and analytics data, follow those services' retention periods."
                        }
                    ]
                },
                {
                    title: "5. Data Sharing and Third-Party Services",
                    content: "Bible Planner does not sell your data. We share information only with the services needed to run, improve, and promote the App:",
                    list: [
                        "Supabase: account authentication, cloud database, file storage (profile photo), real-time sync, and running our server",
                        "Google Gemini: generating AI studies and chat answers",
                        "Microsoft Azure: generating the voices that narrate chapters (receives only the Bible text)",
                        "Cloudflare: hosting the website and the Web version, and delivering audio and video",
                        "Firebase and Google Analytics (Google): analytics, crash reporting (Crashlytics), performance, remote feature configuration, and App verification (App Check)",
                        "ipapi.co: estimating the city and country from the IP address, for the connected devices list",
                        "Google AdMob: showing the optional rewarded videos and managing advertising consent",
                        "RevenueCat: subscription management and validation (in the Web version, the checkout too)",
                        "Google Sign-In and Sign in with Apple: account authentication",
                        "App Stores (Apple/Google): payment processing",
                        "OpenAI (ChatGPT ads) and Meta: ad campaign measurement (website visits, download clicks, and attributed installs)"
                    ]
                },
                {
                    title: "6. Your Privacy Rights",
                    content: "Under Brazil's General Data Protection Law (LGPD) and other applicable privacy laws, you have the right to:",
                    list: [
                        "Confirm whether we process your data",
                        "Access, correct, or update your data",
                        "Request deletion or anonymization of your personal data",
                        "Request portability of your data",
                        "Withdraw your consent at any time",
                        "Obtain information about who your data is shared with"
                    ]
                },
                {
                    title: "7. Account and Data Deletion",
                    content: "You can delete your account directly in the App, with the \"Delete account\" option in your Profile. Deletion is permanent and erases from our servers your account, profile photo, progress, annotations, notes, chat conversations and drafts, AI usage and unlocked content records, episode data, preferences, and connected devices. Backup copies and purchase records follow Section 4.3. Deletion does not cancel your Pro subscription: cancel it first in the store or in the Web version of the App, wherever you subscribed. If you cannot access the App, request deletion by email at quare.software@gmail.com, stating the email used to sign in. You can also erase your reading progress in the App itself, without deleting your account."
                },
                {
                    title: "8. Children's Privacy",
                    content: "Bible Planner is not directed at children under 13 and we do not knowingly collect personal data from children in that age group. If we become aware that we have collected personal data from a child without parental consent, we will take steps to delete that information."
                },
                {
                    title: "9. Security",
                    content: "We adopt reasonable technical and organizational measures to protect your data against unauthorized access, loss, or alteration. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security."
                },
                {
                    title: "10. Changes to This Policy",
                    content: "We may update this Privacy Policy periodically to reflect changes to the App or legal requirements. The 'Last updated' date at the top of this page indicates the most recent version. We recommend reviewing this page regularly."
                },
                {
                    title: "11. Contact Us",
                    content: "If you have questions about this Privacy Policy or want to exercise your privacy rights, contact us at quare.software@gmail.com."
                },
                {
                    title: "Summary",
                    content: "Bible Planner works offline for basic reading progress and offers optional sign-in (Google/Apple) to sync your data across devices and use features such as AI studies, the chat, and chapter narration. When you sign in, we collect your name, email, profile photo, and the approximate location of the devices connected to your account. Chat questions are processed by Google Gemini and stay saved in your account until you delete them. We use Firebase and Google Analytics to understand how the App and the website are used, and we measure our ad campaigns with the OpenAI and Meta pixels. Ads in the App appear only as optional rewarded videos. We do not sell your data. You can delete your account and your data at any time in the App itself or by email at quare.software@gmail.com.",
                    highlight: true
                }
            ]
        },
        es: {
            title: "Política de Privacidad",
            lastUpdate: "Última actualización: 18 de diciembre de 2026",
            sections: [
                {
                    title: "1. Introducción",
                    content: "¡Bienvenido a Bible Planner! Esta Política de Privacidad explica cómo recopilamos, usamos, almacenamos y protegemos tu información cuando utilizas nuestra aplicación (disponible en Android, iOS, macOS y Web) y nuestro sitio web. Bible Planner es desarrollado por PI Software LTDA (\"nosotros\"). Al usar la App, aceptas la recopilación y el uso de información de acuerdo con esta Política."
                },
                {
                    title: "2. Información que Recopilamos",
                    subsections: [
                        {
                            title: "2.1 Datos de Cuenta (Al Iniciar Sesión)",
                            content: "Iniciar sesión es opcional: la mayoría de las funciones funcionan sin una cuenta. Si eliges iniciar sesión con Google o Apple (a través de Supabase Auth), recopilamos:",
                            list: [
                                "Nombre y correo electrónico asociados a tu cuenta de Google o Apple",
                                "Foto de perfil (si el proveedor de inicio de sesión la proporciona)",
                                "Proveedor de autenticación utilizado y fecha/hora de tus inicios de sesión",
                                "Nombre de usuario y foto de perfil personalizados, si eliges editarlos en la App (la foto que subes se almacena en nuestro servicio de almacenamiento en la nube, Supabase Storage)"
                            ]
                        },
                        {
                            title: "2.2 Dispositivos Conectados y Sincronización",
                            content: "Al iniciar sesión, Bible Planner te permite gestionar los dispositivos conectados a tu cuenta en la pantalla 'Detalles de la Cuenta'. Para ello, almacenamos:",
                            list: [
                                "Nombre y modelo del dispositivo",
                                "Fecha del último inicio de sesión en cada dispositivo",
                                "Ubicación aproximada del dispositivo (ciudad y país), estimada a partir de la dirección IP cuando inicias sesión o abres la App. Para ello, la dirección IP se consulta en el servicio ipapi.co; guardamos solo la ciudad y el país, y no recopilamos ubicación GPS precisa"
                            ]
                        },
                        {
                            title: "2.3 Datos de Uso de la Aplicación",
                            content: "Bible Planner almacena la siguiente información relacionada con tu uso de la aplicación:",
                            list: [
                                "Progreso de Lectura: estado de lectura de libros, capítulos y versículos, y las fechas en que completaste los días del plan",
                                "Notas Personales: notas que creas en los días del plan de lectura y en los versículos",
                                "Anotaciones: versículos destacados (con los colores elegidos) y versículos guardados",
                                "Favoritos y Preferencias: libros favoritos, plan de lectura seleccionado, versión de la Biblia, tema visual, colores dinámicos (Material You), idioma y apariencia de la lectura",
                                "Episodios: hasta dónde escuchaste cada episodio, cuáles completaste y si marcaste que te gustó o no te gustó"
                            ]
                        },
                        {
                            title: "2.4 Funciones con Inteligencia Artificial",
                            content: "La App ofrece estudios del día y del capítulo y un chat sobre la Biblia, generados por inteligencia artificial. Para ello, nuestro servidor utiliza la API de Google Gemini:",
                            list: [
                                "Estudios: enviamos a Gemini el pasaje bíblico, la versión y el idioma seleccionados. El estudio generado puede reutilizarse para otros lectores del mismo pasaje, ya que no contiene datos tuyos",
                                "Chat: enviamos a Gemini tu pregunta, los mensajes recientes de la misma conversación y, cuando lo hay, el pasaje que estás leyendo. No enviamos tu nombre ni tu correo electrónico",
                                "Historial del chat: tus preguntas, las respuestas y los borradores no enviados se guardan en tu cuenta para que puedas continuar la conversación en cualquier dispositivo. Puedes eliminar cada conversación desde la App",
                                "Límites de uso: registramos qué estudios desbloqueaste y cuántas preguntas hiciste, para aplicar los límites del plan gratuito",
                                "Recomendamos no incluir en el chat datos personales sensibles, tuyos o de otras personas"
                            ]
                        },
                        {
                            title: "2.5 Datos de Suscripción (Opcional)",
                            content: "Si eliges suscribirte a Bible Planner Pro, la compra se procesa a través de Google Play Store (Android), de Apple App Store (iOS y macOS) o, en la versión Web, de una página de pago operada por RevenueCat. Utilizamos RevenueCat para gestionar el estado de tu suscripción en todas las plataformas.",
                            list: [
                                "No recopilamos ni almacenamos detalles de pago ni tarjetas de crédito.",
                                "Recibimos la confirmación de la suscripción e información sobre ella, como plan, tienda y vigencia, para desbloquear las funciones Pro y permitirte gestionarla.",
                                "RevenueCat recibe un identificador de tu cuenta de Bible Planner (o un identificador aleatorio, si no has iniciado sesión), para que la suscripción funcione en todos tus dispositivos.",
                                "En las aplicaciones, RevenueCat también puede recibir el identificador de instalación de Firebase, usado para contabilizar las compras en nuestras métricas."
                            ]
                        },
                        {
                            title: "2.6 Datos de Analítica y Diagnóstico",
                            content: "En las aplicaciones para Android, iOS y macOS, utilizamos Firebase Analytics, Firebase Crashlytics, Firebase Remote Config y, en las plataformas de Apple, Firebase Performance Monitoring, para entender cómo se utiliza la App, identificar fallos y mejorar tu experiencia. La versión Web de la App no envía estos datos de analítica. Esto incluye:",
                            list: [
                                "Pantallas visitadas y acciones realizadas en la App (ej.: completar un día de lectura, abrir un plan, iniciar o completar un episodio)",
                                "En las búsquedas, solo información como la longitud del texto buscado, nunca el texto en sí. El contenido de tus notas y de los mensajes del chat tampoco se envía a la analítica",
                                "Informes de errores y fallos de la aplicación",
                                "Información técnica del dispositivo: modelo, sistema operativo, versión de la App, idioma y tema",
                                "Si eres suscriptor Pro (sin detalles de la suscripción) — usado solo para segmentar métricas de uso",
                                "Estos datos se tratan de forma agregada y, en la mayoría de los casos, no se vinculan directamente a tu nombre o correo electrónico",
                                "Las versiones para Windows y Linux se descontinuaron en diciembre de 2026. Quien aún use una versión antigua sigue enviando informes de fallos a Sentry y datos de uso a Google Analytics"
                            ]
                        },
                        {
                            title: "2.7 Publicidad (Videos con Recompensa)",
                            content: "En Android e iOS, la App puede ofrecerte ver un video corto con recompensa para desbloquear un estudio con IA más, cuando se acaben los gratuitos, o la narración de un capítulo. Verlo es siempre opcional: también puedes suscribirte a Pro o simplemente no desbloquearlo. Los videos los muestra Google AdMob, que puede recopilar:",
                            list: [
                                "El identificador de publicidad del dispositivo (Advertising ID en Android; en iOS no pedimos permiso de seguimiento, por lo que no se usa el IDFA)",
                                "Información técnica del dispositivo, como modelo, sistema operativo, dirección IP e idioma",
                                "Interacciones con el anuncio, como visualizaciones, clics y si se otorgó la recompensa",
                                "Donde la ley exige consentimiento (por ejemplo, en el Espacio Económico Europeo, el Reino Unido y algunos estados de EE. UU.), pedimos tu elección mediante la plataforma de consentimiento de Google antes de mostrar cualquier anuncio; puedes cambiarla en cualquier momento en Perfil > Opciones de privacidad",
                                "Nuestro servidor registra qué estudios y capítulos se desbloquearon y cuándo, para aplicar los límites del plan gratuito"
                            ]
                        },
                        {
                            title: "2.8 Medición de Anuncios e Instalaciones",
                            content: "Promocionamos Bible Planner en plataformas de anuncios, como los anuncios de ChatGPT (OpenAI). Para medir si estos anuncios funcionan, utilizamos:",
                            list: [
                                "En el sitio web (bibleplanner.app, no en la versión Web de la App): Google Analytics (Firebase), que registra las páginas visitadas y los clics; el píxel de medición de OpenAI y el Meta Pixel, que registran las páginas visitadas y los clics en los botones de descarga, y usan cookies propias del sitio (como __oppref y __obref) para asociar la visita al anuncio en el que se hizo clic",
                                "En el enlace a Google Play: transmitimos los identificadores de la campaña y del clic en el anuncio, para que la App sepa de qué anuncio provino la instalación",
                                "En la App de Android, en la primera apertura: enviamos a nuestro servidor un identificador aleatorio de la instalación, el identificador del clic en el anuncio (si existe) y tu ID de publicidad de Google (salvo que hayas desactivado la personalización de anuncios). Nuestro servidor reenvía estos datos a OpenAI, junto con la dirección IP y el tipo de dispositivo, solo para atribuir la instalación a la campaña",
                                "Estos datos no incluyen tu nombre, correo electrónico ni el contenido de la App. Puedes restablecer o desactivar el ID de publicidad en los ajustes de Android"
                            ]
                        },
                        {
                            title: "2.9 Audio de los Capítulos y Episodios",
                            content: "Puedes escuchar capítulos narrados y los episodios sobre los libros de la Biblia:",
                            list: [
                                "La narración de los capítulos usa voces generadas por el servicio de voz de Microsoft Azure, que recibe solo el texto bíblico, sin datos tuyos. Para escuchar es necesario iniciar sesión",
                                "Los audios y videos son entregados por Cloudflare, que procesa datos técnicos de la conexión, como la dirección IP",
                                "Si estás en el plan gratuito, registramos qué capítulos desbloqueaste para escuchar y cuándo, para aplicar el límite diario",
                                "Tu posición en los episodios y tus votos de me gusta o no me gusta se vinculan a tu cuenta cuando inicias sesión",
                                "Los episodios descargados permanecen en tu dispositivo y puedes eliminarlos desde la App"
                            ]
                        },
                        {
                            title: "2.10 Micrófono, Cámara y Fotos",
                            content: "Estos accesos son opcionales y se usan solo cuando utilizas la función:",
                            list: [
                                "Micrófono y reconocimiento de voz: usados para la búsqueda por voz. El servicio de reconocimiento de tu sistema o navegador (como los de Google o Apple) convierte el habla en texto y puede procesar el audio en sus servidores. No grabamos ni almacenamos el audio",
                                "Cámara y fotos: usadas para la foto de perfil, que se envía a nuestro almacenamiento en la nube, y para crear imágenes de versículos, con una foto tuya como fondo si lo deseas. Las imágenes de versículos se crean en tu dispositivo y solo salen de él si las compartes"
                            ]
                        },
                        {
                            title: "2.11 Seguridad y Prevención de Abusos",
                            content: "Para confirmar que las solicitudes a nuestro servidor provienen de la App legítima, utilizamos Firebase App Check. Este recurre a Play Integrity (Android), a App Attest o DeviceCheck (Apple) y a reCAPTCHA Enterprise (Web), que analizan información técnica del dispositivo o del navegador. También enviamos a nuestro servidor la versión de la App y la plataforma."
                        },
                        {
                            title: "2.12 Datos que NO Recopilamos",
                            content: "Bible Planner NO recopila:",
                            list: [
                                "Información de contactos de tu dispositivo",
                                "Historial de navegación de otras aplicaciones o sitios web",
                                "Datos biométricos (huella digital, reconocimiento facial)",
                                "Ubicación GPS precisa",
                                "Grabaciones de tu voz",
                                "Datos de tarjeta o cuenta bancaria (procesados exclusivamente por las tiendas de aplicaciones o por la página de pago web)"
                            ]
                        }
                    ]
                },
                {
                    title: "3. Cómo Utilizamos tu Información",
                    content: "Utilizamos la información recopilada para:",
                    list: [
                        "Mantener y sincronizar tu progreso de lectura, anotaciones, notas, episodios y preferencias entre dispositivos",
                        "Autenticar tu cuenta y permitir la gestión de dispositivos conectados",
                        "Generar los estudios con IA y las respuestas del chat que solicitas",
                        "Entregar la narración de los capítulos y los episodios",
                        "Entender qué episodios gustan, para mejorar los próximos",
                        "Procesar y validar suscripciones Pro y aplicar los límites del plan gratuito",
                        "Entender cómo se utiliza la App, corregir fallos y priorizar mejoras",
                        "Proteger nuestros servicios contra el fraude y el uso indebido",
                        "Mostrar, cuando tú lo elijas, videos con recompensa que desbloquean contenido",
                        "Medir el rendimiento de nuestras campañas publicitarias",
                        "Cumplir con obligaciones legales, cuando corresponda"
                    ]
                },
                {
                    title: "4. Almacenamiento y Transferencia de Datos",
                    subsections: [
                        {
                            title: "4.1 Almacenamiento Local",
                            content: "Tu progreso de lectura, anotaciones, notas, preferencias y descargas se almacenan localmente en tu dispositivo. En la versión Web, se guardan en el almacenamiento de tu navegador, junto con tu sesión; borrar los datos del sitio en el navegador los elimina. Si no inicias sesión, tu progreso, tus anotaciones y tus notas permanecen solo en tu dispositivo."
                        },
                        {
                            title: "4.2 Sincronización en la Nube (Al Iniciar Sesión)",
                            content: "Al iniciar sesión, tu progreso, anotaciones, notas, favoritos, preferencias, conversaciones del chat, progreso y votos en los episodios y la lista de dispositivos conectados también se almacenan en nuestra base de datos en la nube, alojada por Supabase, para permitir la sincronización entre dispositivos. Los servidores utilizados por nuestros proveedores (como Supabase, Google, Cloudflare y RevenueCat) pueden estar ubicados fuera de Brasil; en esos casos, adoptamos los cuidados exigidos por la legislación aplicable para proteger tus datos en transferencias internacionales."
                        },
                        {
                            title: "4.3 Retención de Datos",
                            content: "Mantenemos los datos de tu cuenta mientras esté activa. Cuando eliminas tu cuenta desde la App, los datos vinculados a ella se borran de nuestra base de datos activa en el momento de la eliminación, excepto cuando la ley exija su retención. Las copias de seguridad que mantiene el proveedor de la base de datos pueden contener esos datos durante un período limitado, hasta que se reemplacen. Los registros mantenidos por terceros, como los de compras en las tiendas de aplicaciones y en RevenueCat y los datos de analítica, siguen los plazos de retención de esos servicios."
                        }
                    ]
                },
                {
                    title: "5. Compartición de Datos y Servicios de Terceros",
                    content: "Bible Planner no vende tus datos. Compartimos información solo con los servicios necesarios para el funcionamiento, la mejora y la promoción de la App:",
                    list: [
                        "Supabase: autenticación de cuenta, base de datos en la nube, almacenamiento de archivos (foto de perfil), sincronización en tiempo real y ejecución de nuestro servidor",
                        "Google Gemini: generación de los estudios con IA y de las respuestas del chat",
                        "Microsoft Azure: generación de las voces que narran los capítulos (recibe solo el texto bíblico)",
                        "Cloudflare: alojamiento del sitio y de la versión Web y entrega de los audios y videos",
                        "Firebase y Google Analytics (Google): analítica, informes de fallos (Crashlytics), rendimiento, configuración remota de funciones y verificación de la App (App Check)",
                        "ipapi.co: estimación de la ciudad y el país a partir de la dirección IP, para la lista de dispositivos conectados",
                        "Google AdMob: visualización de los videos con recompensa opcionales y gestión del consentimiento publicitario",
                        "RevenueCat: gestión y validación de suscripciones (en la versión Web, también el pago)",
                        "Google Sign-In y Sign in with Apple: autenticación de cuenta",
                        "Tiendas de Aplicaciones (Apple/Google): procesamiento de pagos",
                        "OpenAI (anuncios de ChatGPT) y Meta: medición de campañas publicitarias (visitas al sitio, clics de descarga e instalaciones atribuidas)"
                    ]
                },
                {
                    title: "6. Tus Derechos de Privacidad",
                    content: "De acuerdo con la Ley General de Protección de Datos de Brasil (LGPD) y otras leyes de privacidad aplicables, tienes derecho a:",
                    list: [
                        "Confirmar si tratamos tus datos",
                        "Acceder, corregir o actualizar tus datos",
                        "Solicitar la eliminación o anonimización de tus datos personales",
                        "Solicitar la portabilidad de tus datos",
                        "Revocar tu consentimiento en cualquier momento",
                        "Obtener información sobre con quién se comparten tus datos"
                    ]
                },
                {
                    title: "7. Eliminación de Cuenta y Datos",
                    content: "Puedes eliminar tu cuenta directamente en la App, con la opción \"Eliminar cuenta\" del Perfil. La eliminación es permanente y borra de nuestros servidores tu cuenta, foto de perfil, progreso, anotaciones, notas, conversaciones y borradores del chat, registros de uso de la IA y de contenidos desbloqueados, datos de episodios, preferencias y dispositivos conectados. Las copias de seguridad y los registros de compra siguen la Sección 4.3. La eliminación no cancela la suscripción Pro: cancélala antes en la tienda o en la versión Web de la App, donde te hayas suscrito. Si no tienes acceso a la App, solicita la eliminación por correo a quare.software@gmail.com, indicando el correo utilizado para iniciar sesión. También puedes borrar tu progreso de lectura desde la propia App, sin eliminar la cuenta."
                },
                {
                    title: "8. Privacidad de los Niños",
                    content: "Bible Planner no está dirigido a niños menores de 13 años y no recopilamos intencionalmente datos personales de niños en ese rango de edad. Si tomamos conocimiento de que hemos recopilado datos personales de un niño sin el consentimiento de sus padres o tutores, tomaremos medidas para eliminar esa información."
                },
                {
                    title: "9. Seguridad",
                    content: "Adoptamos medidas técnicas y organizativas razonables para proteger tus datos contra el acceso no autorizado, la pérdida o la alteración. Sin embargo, ningún método de transmisión o almacenamiento electrónico es 100% seguro, y no podemos garantizar una seguridad absoluta."
                },
                {
                    title: "10. Cambios a esta Política",
                    content: "Podemos actualizar esta Política de Privacidad periódicamente para reflejar cambios en la App o en los requisitos legales. La fecha de 'Última actualización' en la parte superior de esta página indica la versión más reciente. Recomendamos revisar esta página regularmente."
                },
                {
                    title: "11. Contacto",
                    content: "Si tienes preguntas sobre esta Política de Privacidad o deseas ejercer tus derechos de privacidad, contáctanos en quare.software@gmail.com."
                },
                {
                    title: "Resumen",
                    content: "Bible Planner funciona sin conexión para el progreso básico de lectura y ofrece inicio de sesión opcional (Google/Apple) para sincronizar tus datos entre dispositivos y usar funciones como los estudios con IA, el chat y la narración de los capítulos. Al iniciar sesión, recopilamos tu nombre, correo electrónico, foto de perfil y la ubicación aproximada de los dispositivos conectados a tu cuenta. Las preguntas del chat son procesadas por Google Gemini y se guardan en tu cuenta hasta que las elimines. Utilizamos Firebase y Google Analytics para entender el uso de la App y del sitio, y medimos nuestras campañas publicitarias con los píxeles de OpenAI y Meta. Los anuncios en la App aparecen solo como videos con recompensa opcionales. No vendemos tus datos. Puedes eliminar tu cuenta y tus datos en cualquier momento desde la propia App o por correo a quare.software@gmail.com.",
                    highlight: true
                }
            ]
        }
    };

    const lang = content[currentLang as keyof typeof content] || content.en;

    return (
        <div className="legal-page" style={{ padding: '4rem 0', minHeight: '100vh' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h1 className="animate-slide-up" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--color-text)' }}>
                    {lang.title}
                </h1>
                <p className="animate-slide-up delay-100" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '3rem' }}>
                    {lang.lastUpdate}
                </p>

                {lang.sections.map((section, index) => (
                    <div key={index} className="animate-slide-up" style={{ marginBottom: '2.5rem', animationDelay: `${(index + 2) * 0.1}s` }}>
                        <h2 style={{
                            fontSize: section.highlight ? '1.8rem' : '1.5rem',
                            marginBottom: '1rem',
                            color: section.highlight ? 'var(--color-primary)' : 'var(--color-text)',
                            fontWeight: section.highlight ? 700 : 600
                        }}>
                            {section.title}
                        </h2>

                        {section.content && (
                            <p style={{
                                lineHeight: 1.8,
                                color: 'var(--color-text-secondary)',
                                marginBottom: section.list ? '1rem' : 0,
                                backgroundColor: section.highlight ? 'var(--color-surface)' : 'transparent',
                                padding: section.highlight ? '1.5rem' : 0,
                                borderRadius: section.highlight ? '0.5rem' : 0,
                                border: section.highlight ? '1px solid var(--color-border)' : 'none'
                            }}>
                                {section.content}
                            </p>
                        )}

                        {section.list && (
                            <ul style={{ lineHeight: 1.8, color: 'var(--color-text-secondary)', paddingLeft: '1.5rem' }}>
                                {section.list.map((item, i) => (
                                    <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                ))}
                            </ul>
                        )}

                        {section.subsections && section.subsections.map((subsection, subIndex) => (
                            <div key={subIndex} style={{ marginTop: '1.5rem', marginLeft: '1rem' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', color: 'var(--color-text)', fontWeight: 600 }}>
                                    {subsection.title}
                                </h3>
                                <p style={{ lineHeight: 1.8, color: 'var(--color-text-secondary)', marginBottom: ('list' in subsection && subsection.list) ? '0.75rem' : 0 }}>
                                    {subsection.content}
                                </p>
                                {'list' in subsection && subsection.list && (
                                    <ul style={{ lineHeight: 1.8, color: 'var(--color-text-secondary)', paddingLeft: '1.5rem' }}>
                                        {subsection.list.map((item: string, i: number) => (
                                            <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
