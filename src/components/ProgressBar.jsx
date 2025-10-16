import React, { useEffect, useRef, useState } from 'react'
import { INTERVAL_SPEED_IN_MS, INTERVAL_SPEED_INCREMENT, MAX_VALUE, MIN_VALUE } from '../utils/constants';

const ProgressBar = () => {

  const [bar, setBar] = useState(MIN_VALUE);
  const progressBarTimerRef = useRef(null);

  useEffect(() => {

    progressBarTimerRef.current = setInterval(() => {
        setBar((prevBarValue) => prevBarValue + INTERVAL_SPEED_INCREMENT);
    }, INTERVAL_SPEED_IN_MS);

    return () => {
        clearInterval(progressBarTimerRef.current)
        progressBarTimerRef.current = null;
    };

  }, []);

  useEffect(() => {

    if (bar === MAX_VALUE) {
        clearInterval(progressBarTimerRef.current);
    }

  }, [bar]);

  return (
    <div className='container'>
        <div className="progress" style={{transform: `translateX(${bar - MAX_VALUE}%)`}}></div>
    </div>
  )
}

export default ProgressBar