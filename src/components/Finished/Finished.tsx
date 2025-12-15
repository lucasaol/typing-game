import './Finished.css';

type FinishedProps = {
    isFinished: boolean;
    completedWords: string[];
    onRestart: () => void;
}
const Finished = (props: FinishedProps) => {
    const { isFinished, completedWords, onRestart } = props;
    if (!isFinished) {
        return null;
    }
    return (
        <>
            <div className="finished">
                <h2>Time's up</h2>
                <p>{completedWords.length} completed words.</p>
                <button onClick={onRestart}>Restart</button>
            </div>
        </>
    );
}

export default Finished;