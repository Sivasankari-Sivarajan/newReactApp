import React, { useState, useRef } from 'react';

export default function OnlineExamTimer() {
  const [timeLeft, setTimeLeft] = useState(60);
  const [status, setStatus] = useState('Not Started');
  const [submitted, setSubmitted] = useState(false);

  const intervalRef = useRef(null);

  const startExam = () => {
    if (intervalRef.current || submitted) return;

    setStatus('Exam Running...');

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setStatus('Exam Submitted');
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const pauseExam = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resumeExam = () => {
    if (!intervalRef.current && !submitted && timeLeft > 0) {
      startExam();
    }
  };

  const submitExam = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setSubmitted(true);
    setStatus('Exam Submitted');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-3xl p-8 text-center w-full max-w-md">
        <h1 className="text-3xl font-bold mb-4">Online Exam Timer</h1>

        <div className="text-5xl font-bold text-blue-600 mb-6">
          {timeLeft}s
        </div>

        <p className="text-lg font-medium mb-6">{status}</p>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={startExam}
            className="bg-green-500 text-white p-2 rounded-xl"
          >
            Start Exam
          </button>

          <button
            onClick={pauseExam}
            className="bg-yellow-500 text-white p-2 rounded-xl"
          >
            Pause Exam
          </button>

          <button
            onClick={resumeExam}
            className="bg-blue-500 text-white p-2 rounded-xl"
          >
            Resume Exam
          </button>

          <button
            onClick={submitExam}
            className="bg-red-500 text-white p-2 rounded-xl"
          >
            Submit Exam
          </button>
        </div>
      </div>
    </div>
  );
}
