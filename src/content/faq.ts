export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O IPTV Brasileirão transmite todas as 38 rodadas da Série A e Série B ao vivo?",
    a: "Sim. A grade do IPTV Brasileirão reúne os canais esportivos nacionais e pay-per-view com cobertura completa das 38 rodadas da Série A, Série B, Copa do Brasil, estaduais e torneios sul-americanos, além de mais de 35.000 canais, filmes e séries em 4K, Full HD, HD e SD.",
  },
  {
    q: "A transmissão trava em clássicos de domingo ou jogos decisivos?",
    a: "Não. Nossa infraestrutura utiliza compressão H265 (HEVC) com rotas brasileiras dedicadas e balanceamento automático de carga pensado especificamente para picos de audiência de quarta à noite e domingo às 16h, garantindo fluidez em 60fps e baixa latência.",
  },
  {
    q: "Posso fazer um teste grátis do IPTV Brasileirão em dia de jogo?",
    a: "Sim! Você pode solicitar seu teste grátis pelo WhatsApp sem precisar cadastrar cartão de crédito. O acesso é liberado em minutos para você validar a estabilidade dos canais esportivos, o atraso reduzido do gol e a qualidade 4K na sua própria TV.",
  },
  {
    q: "Em quais aparelhos consigo assistir aos jogos pelo IPTV Brasileirão?",
    a: "O serviço funciona em Smart TVs (Samsung Tizen, LG webOS, Android TV, Google TV e Roku), TV Box, Amazon Fire TV Stick, celulares Android e iPhone, tablets, computadores e receptores MAG, com suporte total a listas M3U, HLS, MPEGTS e RTMP.",
  },
  {
    q: "Além de futebol brasileiro, o catálogo inclui filmes, séries e outros canais?",
    a: "Sim. Todos os planos liberam o catálogo completo: mais de 35.000 canais ao vivo, filmes recém-saídos do cinema, séries completas dubladas e legendadas, esportes internacionais (Champions, Premier League, NBA, UFC, F1), programação infantil e categoria adulto (+18) protegida por senha.",
  },
  {
    q: "Como funciona o pagamento e em quanto tempo meu acesso fica ativo?",
    a: "Você escolhe o plano (Mensal R$35, Trimestral R$90, Semestral R$170 ou Anual R$280), realiza o pagamento seguro por Pix ou cartão pelo link oficial e recebe suas credenciais com guia de instalação pelo WhatsApp em poucos minutos, com suporte humano todos os dias.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual a velocidade de internet ideal para assistir ao Brasileirão em 4K sem travar?",
    a: "Recomendamos no mínimo 15 Mbps estáveis para canais Full HD e 30 Mbps para transmissões em 4K H265. Sempre que possível, conecte sua Smart TV ou TV Box via cabo Ethernet ou rede Wi-Fi 5 GHz próxima ao roteador para evitar oscilações.",
  },
  {
    q: "O atraso (delay) do gol no IPTV Brasileirão é grande?",
    a: "Trabalhamos com rotas diretas no Brasil e streams otimizados em H265 e HLS/MPEGTS que reduzem drasticamente a latência em comparação a listas genéricas. Com a configuração certa do player, você acompanha os lances praticamente em tempo real.",
  },
  {
    q: "Posso usar minha assinatura em mais de uma tela ao mesmo tempo?",
    a: "Cada plano padrão garante uma conexão simultânea ativa. Você pode instalar o aplicativo na TV da sala e no celular para acompanhar jogos fora de casa, usando um por vez — ou solicitar pontos adicionais diretamente no nosso WhatsApp.",
  },
  {
    q: "Como renovo meu plano quando o período terminar?",
    a: "Não há cobrança automática no cartão nem fidelidade. Quando seu ciclo estiver perto de vencer, basta chamar nossa equipe no WhatsApp para renovar em minutos mantendo sua mesma lista, canais favoritos e organização intactos.",
  },
];
