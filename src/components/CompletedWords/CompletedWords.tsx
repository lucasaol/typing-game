import './CompletedWords.css';

type CompletedWordsProps = {
    data: string[];
}
const CompletedWords = (props: CompletedWordsProps) => {
    const { data } = props;
    if (!data) {
        return null;
    }
    return (
        <>
            <div className="completed-words">
                <ol>
                    {data.map((word, i) => (
                        <li key={i}>{word}</li>
                    ))}
                </ol>
            </div>
        </>
);
}

export default CompletedWords;