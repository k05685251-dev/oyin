
import { useState } from "react";
import "./App.css";

function App() {
  // 4. Yoshni aniqlash
  const [birthYear, setBirthYear] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!birthYear || birthYear < 1900 || birthYear > new Date().getFullYear()) {
      setAge("Yilni to'g'ri kiriting!");
      return;
    }

    setAge(new Date().getFullYear() - Number(birthYear));
  };

  // 5. Kalkulyator
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (operator) => {
    const a = Number(num1);
    const b = Number(num2);

    if (num1 === "" || num2 === "") {
      setResult("Ikkala sonni kiriting!");
      return;
    }

    switch (operator) {
      case "+":
        setResult(a + b);
        break;
      case "-":
        setResult(a - b);
        break;
      case "*":
        setResult(a * b);
        break;
      case "/":
        setResult(b === 0 ? "Nolga bo'lish mumkin emas!" : a / b);
        break;
      default:
        break;
    }
  };

  // 6. Rang almashtirish
  const colors = ["#2563eb", "#dc2626", "#16a34a", "#9333ea", "#ea580c"];
  const [color, setColor] = useState("#2563eb");

  const changeColor = () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  // 7. Tasodifiy son
  const [randomNumber, setRandomNumber] = useState(null);

  const generateNumber = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
  };

  // 8. Parol tekshirish
  const [password, setPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const checkPassword = () => {
    if (password === "12345") {
      setPasswordMessage("Xush kelibsiz!");
    } else {
      setPasswordMessage("Parol noto'g'ri!");
    }
  };

  // 9. Checkbox
  const [agreed, setAgreed] = useState(false);

  // 10. Oddiy test
  const [answer, setAnswer] = useState("");
  const [testResult, setTestResult] = useState("");

  const checkAnswer = () => {
    if (!answer) {
      setTestResult("Iltimos, javobni tanlang!");
    } else if (answer === "4") {
      setTestResult("To'g'ri javob! Barakalla!");
    } else {
      setTestResult("Noto'g'ri javob. Qayta urinib ko'ring!");
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>React Amaliyot</h1>
        <p>4–10-topshiriqlar</p>
      </header>

      <main className="container">

        {/* 4. Yoshni aniqlash */}
        <section className="card">
          <span className="number">04</span>
          <h2>Yoshni aniqlash</h2>
          <p>Tug'ilgan yilingizni kiriting.</p>

          <input
            type="number"
            placeholder="Masalan: 2005"
            value={birthYear}
            onChange={(e) => setBirthYear(e.target.value)}
          />

          <button onClick={calculateAge}>Yoshni hisoblash</button>

          {age !== null && (
            <h3 className="result">
              {typeof age === "number" ? `Siz ${age} yoshdasiz!` : age}
            </h3>
          )}
        </section>

        {/* 5. Kalkulyator */}
        <section className="card">
          <span className="number">05</span>
          <h2>Kalkulyator</h2>
          <p>Ikki son ustida amallar bajaring.</p>

          <input
            type="number"
            placeholder="Birinchi son"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />

          <input
            type="number"
            placeholder="Ikkinchi son"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />

          <div className="operators">
            <button onClick={() => calculate("+")}>+</button>
            <button onClick={() => calculate("-")}>−</button>
            <button onClick={() => calculate("*")}>×</button>
            <button onClick={() => calculate("/")}>÷</button>
          </div>

          {result !== null && (
            <h3 className="result">Natija: {result}</h3>
          )}
        </section>

        {/* 6. Rang almashtirish */}
        <section className="card">
          <span className="number">06</span>
          <h2>Rang almashtirish</h2>
          <p>Tugmani bosib rangni o'zgartiring.</p>

          <div
            className="color-box"
            style={{ backgroundColor: color }}
          ></div>

          <button onClick={changeColor}>Rangni o'zgartirish</button>
        </section>

        {/* 7. Tasodifiy son */}
        <section className="card">
          <span className="number">07</span>
          <h2>Tasodifiy son</h2>
          <p>1 dan 100 gacha tasodifiy son chiqaring.</p>

          <div className="random-number">
            {randomNumber === null ? "?" : randomNumber}
          </div>

          <button onClick={generateNumber}>Son chiqarish</button>
        </section>

        {/* 8. Parol tekshirish */}
        <section className="card">
          <span className="number">08</span>
          <h2>Parol tekshirish</h2>
          <p>Parolni kiriting va tekshiring.</p>

          <input
            type="password"
            placeholder="Parolni kiriting"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={checkPassword}>Tekshirish</button>

          {passwordMessage && (
            <h3 className="result">{passwordMessage}</h3>
          )}

          <small>Sinov paroli: 12345</small>
        </section>

        {/* 9. Checkbox */}
        <section className="card">
          <span className="number">09</span>
          <h2>Checkbox</h2>
          <p>Rozilik bildirish uchun belgilang.</p>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            Roziman
          </label>

          {agreed && (
            <h3 className="result">Siz rozilik bildirdingiz!</h3>
          )}
        </section>

        {/* 10. Oddiy test */}
        <section className="card">
          <span className="number">10</span>
          <h2>Oddiy test</h2>
          <p>2 + 2 nechaga teng?</p>

          <div className="answers">
            <label>
              <input
                type="radio"
                name="answer"
                value="3"
                checked={answer === "3"}
                onChange={(e) => setAnswer(e.target.value)}
              />
              3
            </label>

            <label>
              <input
                type="radio"
                name="answer"
                value="4"
                checked={answer === "4"}
                onChange={(e) => setAnswer(e.target.value)}
              />
              4
            </label>

            <label>
              <input
                type="radio"
                name="answer"
                value="5"
                checked={answer === "5"}
                onChange={(e) => setAnswer(e.target.value)}
              />
              5
            </label>
          </div>

          <button onClick={checkAnswer}>Javobni tekshirish</button>

          {testResult && (
            <h3 className="result">{testResult}</h3>
          )}
        </section>

      </main>

      <footer>
        <p>React Amaliyot © 2026 | Barcha huquqlar himoyalangan</p>
      </footer>
    </div>
  );
}

export default App;
