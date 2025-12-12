import './Word.css';

type WordParams = {
    word: string;
    validKeys: string[];
}
const Word = (params: WordParams) => {
    const { word, validKeys } = params;
    if (!word) {
        return null;
    }

    const joinedKeys = validKeys.join('');
    const matched = word.slice(0, joinedKeys.length);
    const remainder = word.slice(joinedKeys.length);

    const matchedClass = 'matched' + (joinedKeys === word ? ' completed' : '');

    return (
        <>
            <span className={matchedClass}>{matched}</span>
            <span className="remainder">{remainder}</span>
        </>
    );
}

export default Word;