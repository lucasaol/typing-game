import React, { useEffect, useState } from 'react';
import './App.css';
import { getRandomWord } from "./helpers/random-word.ts";
import Word from "./components/Word/Word.tsx";

const MAX_TYPED_KEYS = 30;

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
                let newWord: string;
                do {
                    newWord = getRandomWord();
                } while (completedWords.includes(newWord));

                setWord(newWord);
                setValidKeys([]);
                setCompletedWords(prev => [...prev, wordFromValidKeys]);
            }
        }
    }

  return (
    <>
        <div className="container" tabIndex={0} onKeyDown={handleKeyDown}>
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
