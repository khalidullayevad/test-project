import axios from "axios";

const bitrix = axios.create({
    baseURL: process.env.BITRIX_WEBHOOK_URL,
});

export async function createContact(name: string, email: string) {
    try {
        const response = await bitrix.post("crm.contact.add.json", {
            fields: {
                NAME: name,
                EMAIL: [{ VALUE: email, VALUE_TYPE: "WORK" }],
            },
            params: { REGISTER_SONET_EVENT: "Y" },
        });

        return response.data;
    } catch (error: any) {
        console.error("Bitrix error:", error.response?.data || error.message);
        throw new Error(
            "Ошибка при создании контакта в Bitrix: " +
            JSON.stringify(error.response?.data || error.message)
        );
    }
}

const BITRIX_WEBHOOK = process.env.BITRIX_WEBHOOK!;

export async function updateContact(contactId: string, fields: any) {
    const res = await fetch(`${BITRIX_WEBHOOK}/crm.contact.update.json`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: contactId,
            fields,
        }),
    });
    return res.json();
}
