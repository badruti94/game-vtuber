export interface ItemConfig {
    key: string;
    score: number;
    color: number;
    speed: number;
}

export const ITEMS_LIST: ItemConfig[] = [
    { key: 'pos_1', score: 1, color: 0x2ecc71, speed: 200 },
    { key: 'pos_2', score: 2, color: 0x1abc9c, speed: 240 },
    { key: 'pos_3', score: 3, color: 0x27ae60, speed: 280 },
    { key: 'pos_4', score: 5, color: 0xf1c40f, speed: 330 },
    { key: 'neg_1', score: -1, color: 0xe67e22, speed: 210 },
    { key: 'neg_2', score: -2, color: 0xe74c3c, speed: 250 },
    { key: 'neg_3', score: -3, color: 0xc0392b, speed: 290 },
    { key: 'neg_4', score: -5, color: 0x8e44ad, speed: 340 },
];