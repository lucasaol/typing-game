import words from '../resources/words.json';

export const getRandomWord = () => {
    const index = Math.floor(Math.random() * words.length);
    return words[index].toLowerCase();
}