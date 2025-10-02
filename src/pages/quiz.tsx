import React, { useState, useEffect } from "react";
import { IonContent } from "@ionic/react";

import logo from "../img/logo.png";
import icon from "../img/cresta.png";

type Question = {
    question: string;
    options: { text: string; correct: boolean }[];
};

const questionsData: Question[] = [
    {
        question: "What does Famosa's name symbolize?",
        options: [
            { text: "A famous landmark", correct: false },
            { text: "Being legendary and iconic", correct: true },
            { text: "A traditional dance", correct: false }
        ]
    },
    {
        question: "What is Famosa's country of origin?",
        options: [
			{ text: "Guatemala", correct: true },
            { text: "Mexico", correct: false },
            { text: "Costa Rica", correct: false }
        ]
    },
    {
        question: "What festival or celebration is Famosa commonly enjoyed at?",
        options: [
            { text: "Weddings", correct: true },
            { text: "Independence Day celebrations", correct: true },
            { text: "New Year's Eve", correct: true }
        ]
    },
    {
        question: "What is the bitterness level (IBU) of Famosa?",
        options: [
            { text: "8-10", correct: false },
            { text: "30+", correct: false },
			{ text: "19-22", correct: true }
        ]
    },
    {
        question: "Which award has Famosa won multiple times?",
        options: [
            { text: "Best Ale in Latin America", correct: false },
            { text: "World Beer Cup", correct: false },
			{ text: "Gold Medal from the IIQS", correct: true }
        ]
    },
    {
        question: "What is Famosa's bottle color?",
        options: [
            { text: "Green", correct: false },
            { text: "Amber", correct: true },
            { text: "Clear", correct: false }
        ]
    },
    {
        question: "What is Famosa's icon?",
        options: [
            { text: "A rooster", correct: true },
            { text: "A bottle", correct: false },
            { text: "Famosa", correct: false }
        ]
    },
    {
        question: "What is the carbonation level of Famosa?",
        options: [
            { text: "Low", correct: false },
            { text: "Moderate", correct: true },
            { text: "High", correct: false }
        ]
    },
    {
        question: "What color is Famosa's bottle cap?",
        options: [
            { text: "Red", correct: false },
            { text: "Black", correct: false },
			{ text: "Gold", correct: true }
        ]
    },
    {
        question: "What colors are there in Famosa's label?",
        options: [
			{ text: "Gold, Red, and Black", correct: true },
            { text: "Blue and Yellow", correct: false },
            { text: "Blue and White", correct: false }
        ]
    },
    {
        question: "Where is Famosa brewed?",
        options: [
            { text: "Cervecería", correct: false },
            { text: "Cervecería Nacional", correct: false },
			{ text: "Cervecería Centroamericana", correct: true }
        ]
    },
    {
        question: "What is the primary flavor of Famosa?",
        options: [
			{ text: "Smooth and Crisp", correct: true },
            { text: "Sweet and Fruity", correct: false },
            { text: "Dry", correct: false }
        ]
    },
    {
        question: "What type of water is used in brewing Famosa?",
        options: [
            { text: "Filtered Tap Water", correct: false },
            { text: "Ocean Water", correct: false },
			{ text: "Mountain Spring Water", correct: true }
        ]
    },
    {
        question: "What sizes are Famosa's cans?",
        options: [
			{ text: "12oz, 16oz, 24oz", correct: true },
            { text: "12oz, 18oz, 35oz", correct: false },
            { text: "7oz, 16oz, 36oz", correct: false }
        ]
    },
    {
        question: "How old is Famosa?",
        options: [
            { text: "100 years", correct: false },
            { text: "More than 126 years", correct: true },
            { text: "50 years", correct: false }
        ]
    },
    {
        question: "How does Famosa connect to Guatemala's culture?",
        options: [
            { text: "Inspired by Mayan recipes", correct: false },
            { text: "Imported from Spain", correct: false },
			{ text: "Represents national pride", correct: true }
        ]
    }
];

const Quiz: React.FC = () => {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [quizComplete, setQuizComplete] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

    useEffect(() => {
        setQuestions(questionsData.sort(() => Math.random() - 0.5));
    }, []);

    const handleAnswer = (index: number, correct: boolean) => {
        if (selectedAnswer === null) {
            setSelectedAnswer(index);
            if (correct) {
                setScore(score + 0.625);
            }
            setTimeout(() => {
                setSelectedAnswer(null);
                if (currentQuestionIndex < questions.length - 1) {
                    setCurrentQuestionIndex(currentQuestionIndex + 1);
                } else {
                    setQuizComplete(true);
                }
            }, 1000);
        }
    };

    const restartQuiz = () => {
        setScore(0);
        setCurrentQuestionIndex(0);
        setQuizComplete(false);
        setQuestions(questionsData.sort(() => Math.random() - 0.5));
    };

    const getFeedbackMessage = () => {
        if (score <= 6) return "Keep improving!";
        if (score <= 9) return "Good job! You are almost an expert!";
        return "Cheers to you! You are a Famosa Beer Expert!";
    };

    return (
        <IonContent>
            <main>
                <nav>
                    <img src={logo} alt="Famosa" />
                </nav>
                <h1>Challenge Yourself</h1>
				<p>Try our fun quiz and discover if you're a true Famosa expert—it might surprise you!</p>
                <div className="quiz">
                    <img src={icon} alt="Famosa" />
                    <span className="step">
                        <span className="current">{currentQuestionIndex + 1}</span> / <span className="total">{questions.length}</span>
                    </span>

                    {quizComplete ? (
                        <div className="score">
                            <h2>Your Score</h2>
							<span className="points">{Math.round(score)}</span>
                            <p>{getFeedbackMessage()}</p>
                            {score <= 6 ? (
                                <button className="btn" onClick={restartQuiz}><i className="fa-solid fa-rotate-right"></i>Retry Quiz</button>
                            ) : (
                                <div className="prize">
									<small>Enter for a chance to win with Famosa every month!</small>
                                    <a className="btn filled" href="https://codeguate.online/famosa-giveaway/" target="_blank"><i className="fa-solid fa-gift-card"></i>Click Here Now</a>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="question">
                            <h2>{questions[currentQuestionIndex]?.question}</h2>
                            <div className="options">
                                {questions[currentQuestionIndex]?.options.map((option, index) => (
                                    <button
                                        key={index}
                                        className={`option-button ${selectedAnswer !== null
                                            ? index === selectedAnswer
                                                ? option.correct
                                                    ? "correct"
                                                    : "incorrect"
                                                : option.correct
                                                    ? "correct"
                                                    : ""
                                            : ""
                                            }`}
                                        onClick={() => handleAnswer(index, option.correct)}
                                        disabled={selectedAnswer !== null}
                                    >
                                        {option.text}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <small className="reminder">Answer a few fun questions for a chance to win a prize. Cheers!</small>
                </div>
            </main>
        </IonContent>
    );
};

export default Quiz;
