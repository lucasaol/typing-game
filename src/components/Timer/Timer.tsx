import './Timer.css';
import {useEffect, useState} from "react";
import {secondsToTime} from "../../helpers/seconds-to-time.ts";

type TimerProps = {
    duration: number;
    isRunning: boolean;
    getValue: (t: number) => void;
}
const Timer = (props: TimerProps) => {
    const { duration, isRunning, getValue } = props;
    const [startDate, setStartDate] = useState<Date | null>(new Date());
    const [currentDate, setCurrentDate] = useState<Date | null>(new Date());
    const [time, setTime] = useState<number>(0);

    useEffect(() => {
        let interval = null;
        if (isRunning) {
            setStartDate(new Date());
            interval = setInterval(() => {
                setCurrentDate(new Date());
            }, 1000);
        } else {
            setStartDate(null);
            setCurrentDate(null);
        }

        return () => {
            if (interval) {
                clearInterval(interval);
            }
        }
    }, [isRunning]);


    useEffect(() => {
        if (!startDate || !currentDate) return;

        const currentTime = currentDate.getTime();
        const startTime = startDate.getTime();

        const time = Number.parseInt(
            ((currentTime - startTime) / 1000).toString(),
            10
        );

        setTime(time);
        getValue(duration - time);
    }, [startDate, currentDate, duration, getValue]);

    if (!startDate || !currentDate) {
        return <div className="timer">{secondsToTime(duration)}</div>;
    }

    return (
        <>
            <div className="timer">{secondsToTime(duration - time)}</div>
        </>
    );
}

export default Timer;