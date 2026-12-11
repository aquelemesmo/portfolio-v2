export const contactConfig = {
    whatsapp: {
        number: "5511956528772",
        display: "+55 (11) 95652-8772",
        message: "Desejo realizar um serviço!",
    },
    discord: {
        display: "@aql_lucas",
        url: "",
    },
    email: {
        address: "lucasgcosta1807@gmail.com",
    },
    formSubmit: {
        endpoint: "https://formsubmit.co/ajax/lucasgcosta1807@gmail.com",
    },
} as const;

export const getWhatsAppUrl = () => {
    const digits = contactConfig.whatsapp.number.replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(contactConfig.whatsapp.message)}`;
};
