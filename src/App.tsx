import React, { useEffect, useRef, useState } from 'react';
import './App.css';
import Word from "./components/Word/Word.tsx";
import { getRandomWord } from "./helpers/random-word.ts";
import Timer from "./components/Timer/Timer.tsx";
import Finished from "./components/Finished/Finished.tsx";
import { MAX_TYPED_KEYS, WORD_ANIMATION_INTERVAL, TIMER_DURATION_SECONDS } from './helpers/configs.ts';
import CompletedWords from "./components/CompletedWords/CompletedWords.tsx";

const isValidKey = (key: string, word: string) => {
    if (!word) {
        return false;
    }
    return word.split('').includes(key);
}

function App() {

    const [typedKeys, setTypedKeys] = useState<string[]>([]);
    const [validKeys, setValidKeys] = useState<string[]>([]);
    const [completedWords, setCompletedWords] = useState<string[]>([]);
    const [timerRunning, setTimerRunning] = useState(false);
    const [word, setWord] = useState<string>(() => getRandomWord());
    const [finished, setFinished] = useState<boolean>(false);

    const containerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (containerRef) {
            containerRef?.current?.focus();
        }
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent)=> {
        e.preventDefault();
        if (finished) {
            return;
        }
        const key = e.key.toLowerCase();
        if (!/^[a-z]$/.test(key)) {
            return;
        }
        if (!timerRunning) {
            setTimerRunning(true);
        }

        setTypedKeys(() => [...typedKeys, key].slice(MAX_TYPED_KEYS * -1));

        if (isValidKey(key, word)) {
            setValidKeys((prev) => {
                const isValidLength = prev.length <= word.length;
                const isNextChar = isValidLength && word[prev.length] === key;
                return (isNextChar) ? [...prev, key] : prev;
            });

            const nextValidKeys = [...validKeys, key];
            const wordFromValidKeys = nextValidKeys.join('').toLowerCase();
            if (word === wordFromValidKeys) {
                setTimeout(() => {
                    let newWord: string;
                    do {
                        newWord = getRandomWord();
                    } while (completedWords.includes(newWord));

                    setWord(newWord);
                    setValidKeys([]);
                    setCompletedWords(prev => [...prev, wordFromValidKeys]);
                }, WORD_ANIMATION_INTERVAL);
            }
        }
    }

    const getTimerValue = (t: number) => {
        if (t > 0) {
            return;
        }
        setTimerRunning(false);
        setFinished(true);
    }

    const onRestart = () => {
        setTypedKeys([]);
        setValidKeys([]);
        setCompletedWords([]);
        setWord(getRandomWord());
        setTimerRunning(false);
        setFinished(false);

        if (containerRef) {
            containerRef?.current?.focus();
        }
    }

  return (
    <>
        <div className="container" tabIndex={0} onKeyDown={handleKeyDown} ref={containerRef}>
            <Timer duration={TIMER_DURATION_SECONDS} isRunning={timerRunning} getValue={getTimerValue} />

            <div className="valid-keys">
                <Word word={word} validKeys={validKeys} />
            </div>

            <div className="typed-keys">{typedKeys ? typedKeys.join(' ') : null}</div>

            <CompletedWords data={completedWords} />
            <Finished isFinished={finished} completedWords={completedWords} onRestart={onRestart} />
        </div>
    </>
  )
}

export default App;
