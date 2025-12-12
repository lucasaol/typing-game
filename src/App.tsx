import React, {useEffect, useRef, useState} from 'react';
import './App.css';
import Word from "./components/Word/Word.tsx";
import { getRandomWord } from "./helpers/random-word.ts";

const MAX_TYPED_KEYS = 30;
const WORD_ANIMATION_INTERVAL = 750;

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

    const containerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (containerRef) {
            containerRef?.current?.focus();
        }
    }, []);

    const [word, setWord] = useState<string>(() => getRandomWord());

    const handleKeyDown = (e: React.KeyboardEvent)=> {
        e.preventDefault();
        const key = e.key.toLowerCase();
        if (!/^[a-z]$/.test(key)) {
            return;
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

  return (
    <>
        <div className="container" tabIndex={0} onKeyDown={handleKeyDown} ref={containerRef}>
            <div className="valid-keys">
                <Word word={word} validKeys={validKeys} />
            </div>

            <div className="typed-keys">{typedKeys ? typedKeys.join(' ') : null}</div>

            <div className="completed-words">
                <ol>
                    {completedWords.map((word, i) => (
                        <li key={i}>{word}</li>
                    ))}
                </ol>
            </div>
        </div>
    </>
  )
}

export default App;
