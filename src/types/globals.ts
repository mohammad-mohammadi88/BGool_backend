export interface TelegramData {
    id: number;
    first_name: string;
    last_name?: string;
    username?: string;
    photo_url?: string;
    auth_data: string | number;
    hash: string;
}
