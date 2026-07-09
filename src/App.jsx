import { useState } from 'react'
import logo from './assets/millionaire-logo.png'
import './App.css'

// Här sparar vi alla frågor. Varje objekt har en fråga, fyra svar och vilket svar som är rätt.
const questionBank = [
  {
    question: 'Vad används React främst till?',
    answers: ['Att bygga användargränssnitt', 'Att hantera databaser', 'Att styla bilder', 'Att skicka e-post'],
    correctAnswer: 'Att bygga användargränssnitt',
  },
  {
    question: 'Vad låter JSX dig skriva i JavaScript?',
    answers: ['Kod som liknar HTML', 'SQL-frågor', 'Endast CSS-animationer', 'Serverlösenord'],
    correctAnswer: 'Kod som liknar HTML',
  },
  {
    question: 'Vad är en React-komponent?',
    answers: ['En återanvändbar del av gränssnittet', 'En webbläsarinställning', 'En databastabell', 'En CSS-färg'],
    correctAnswer: 'En återanvändbar del av gränssnittet',
  },
  {
    question: 'Vilken hook används ofta för att spara data som kan ändras i en komponent?',
    answers: ['useState', 'usePaint', 'usePage', 'useClass'],
    correctAnswer: 'useState',
  },
  {
    question: 'Vad är props i React?',
    answers: ['Data som skickas till en komponent', 'Filer bara för bilder', 'Webbläsarflikar', 'Endast felmeddelanden'],
    correctAnswer: 'Data som skickas till en komponent',
  },
  {
    question: 'Vilket kommando startar oftast en Vite-utvecklingsserver?',
    answers: ['npm run dev', 'npm start vite now', 'react öppna', 'node webbläsare'],
    correctAnswer: 'npm run dev',
  },
  {
    question: 'Vad bör varje sak i en lista som renderas oftast ha?',
    answers: ['En key-prop', 'Ett lösenord', 'En kantbild', 'Ett konsolnamn'],
    correctAnswer: 'En key-prop',
  },
  {
    question: 'Vad händer när state ändras i React?',
    answers: ['Komponenten kan renderas om', 'Datorn stängs av', 'CSS raderas', 'Webbläsaren stängs'],
    correctAnswer: 'Komponenten kan renderas om',
  },
  {
    question: 'Vilken fil kopplar vanligtvis React till HTML-sidan?',
    answers: ['main.jsx', 'package-lock.json', 'README.md', 'favicon.ico'],
    correctAnswer: 'main.jsx',
  },
  {
    question: 'Vad är ett bra nybörjarsätt att dela upp ett stort React-gränssnitt?',
    answers: ['Skapa mindre komponenter', 'Lägg allt på en rad', 'Ta bort all state', 'Undvik funktioner'],
    correctAnswer: 'Skapa mindre komponenter',
  },
]

// Den här funktionen blandar en array utan att ändra originalet.
function shuffleArray(items) {
  const shuffled = [...items]

  // Vi går baklänges genom arrayen och byter plats på varje svar med ett slumpat svar.
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    const currentItem = shuffled[index]
    shuffled[index] = shuffled[randomIndex]
    shuffled[randomIndex] = currentItem
  }

  return shuffled
}

// Varje ny spelomgång får samma frågor, men svarsalternativen hamnar i ny ordning.
function createGameQuestions() {
  return questionBank.map((question) => ({
    ...question,
    answers: shuffleArray(question.answers),
  }))
}

function App() {
  // State är data som React kommer ihåg och som kan ändras när användaren spelar.
  const [gameQuestions, setGameQuestions] = useState(createGameQuestions)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [status, setStatus] = useState('playing')

  // Här räknar vi ut information som behövs för den fråga som visas just nu.
  const question = gameQuestions[currentQuestion]
  const hasAnswered = selectedAnswer !== ''
  const isCorrect = selectedAnswer === question.correctAnswer

  function handleAnswer(answer) {
    // Om spelaren redan har svarat ska knapparna inte kunna ändra svaret.
    if (hasAnswered || status !== 'playing') return

    setSelectedAnswer(answer)

    // Fel svar avslutar spelet direkt.
    if (answer !== question.correctAnswer) {
      setStatus('lost')
    }
  }

  function goToNextQuestion() {
    // Om spelaren klarade sista frågan är hela spelet vunnet.
    if (currentQuestion === gameQuestions.length - 1) {
      setStatus('won')
      return
    }

    setCurrentQuestion(currentQuestion + 1)
    setSelectedAnswer('')
  }

  function restartGame() {
    // När spelet startas om blandas svaren igen.
    setGameQuestions(createGameQuestions())
    setCurrentQuestion(0)
    setSelectedAnswer('')
    setStatus('playing')
  }

  return (
    <main className="quiz-page">
      <section className="quiz-shell" aria-label="React-frågesport">
        <img className="logo" src={logo} alt="Vem vill bli miljonär-logotyp" />

        <div className="question-card">
          <p className="progress">Fråga {currentQuestion + 1} av {gameQuestions.length}</p>
          <h1>{question.question}</h1>
        </div>

        <div className="answers">
          {/* map skapar en knapp för varje svar i arrayen. */}
          {question.answers.map((answer) => {
            const showCorrect = hasAnswered && answer === question.correctAnswer
            const showWrong = selectedAnswer === answer && !isCorrect

            return (
              <button
                className={`answer-button ${showCorrect ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                disabled={hasAnswered}
                key={answer}
                onClick={() => handleAnswer(answer)}
                type="button"
              >
                <span className="diamond" aria-hidden="true" />
                {answer}
              </button>
            )
          })}
        </div>

        {/* Den här rutan visas bara när svaret är rätt och spelet fortfarande pågår. */}
        {hasAnswered && status === 'playing' && (
          <div className="message success">
            <p>Rätt! Svaret är {question.correctAnswer}.</p>
            <button onClick={goToNextQuestion} type="button">Nästa fråga</button>
          </div>
        )}

        {/* Den här rutan visas bara när spelaren har svarat fel. */}
        {status === 'lost' && (
          <div className="message danger">
            <p>Spelet är slut. Rätt svar var {question.correctAnswer}.</p>
            <button onClick={restartGame} type="button">Försök igen</button>
          </div>
        )}

        {/* Den här rutan visas bara när spelaren har klarat alla frågor. */}
        {status === 'won' && (
          <div className="message success">
            <p>Du svarade rätt på alla 10 React-frågor!</p>
            <button onClick={restartGame} type="button">Spela igen</button>
          </div>
        )}
      </section>
    </main>
  )
}

export default App