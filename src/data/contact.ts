export const contactConfig = {
    whatsapp: {
        // Coloque seu número com DDI + DDD, apenas dígitos (ex: "5511999999999")
        number: "5511956528772",
        // Texto exibido no card de WhatsApp
        display: "+55 (11) 95652-8772",
        // Mensagem preenchida automaticamente ao clicar no botão do WhatsApp
        message: "Desejo realizar um serviço!",
    },
    discord: {
        // Seu usuário ou nome do servidor exibido no card do Discord
        display: "@aql_lucas",
        // Opcional: link do seu perfil ou servidor (ex: "https://discord.com/users/SEU_ID").
        // Se ficar vazio (""), clicar no card copia o usuário automaticamente.
        url: "",
    },
    email: {
        address: "lucasgcosta1807@gmail.com",
    },
    formSubmit: {
        // No primeiro envio, o FormSubmit enviará um e-mail de ativação para lucasgcosta1807@gmail.com.
        // Após ativar, você pode manter este endpoint ou substituir pelo hash gerado pelo FormSubmit.
        endpoint: "https://formsubmit.co/ajax/lucasgcosta1807@gmail.com",
    },
} as const;

export const getWhatsAppUrl = () => {
    const digits = contactConfig.whatsapp.number.replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(contactConfig.whatsapp.message)}`;
};
