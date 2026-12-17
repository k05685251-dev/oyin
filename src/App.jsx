
import React, { useState } from "react";
import "./App.css";

const comparisonData = [
  {
    category: "Dasturlash",
    school: "Python asoslari, Scratch, o‘zgaruvchilar, shartlar va sikllar.",
    university: "Python, C++, Java, OOP va professional dastur yaratish.",
    connection: "Ikkalasida ham dasturlash va kod yozish o‘rgatiladi.",
    difference: "Universitetda murakkab dasturlar va professional usullar o‘rganiladi.",
    connected: true,
  },
  {
    category: "Algoritmlar",
    school: "Algoritm tushunchasi, chiziqli, tarmoqlanuvchi va takrorlanuvchi algoritmlar.",
    university: "Murakkab algoritmlar, saralash, qidirish va algoritmlar samaradorligi.",
    connection: "Masalalarni bosqichma-bosqich yechish o‘rgatiladi.",
    difference: "Universitetda algoritmlarning tezligi va xotira sarfi ham tahlil qilinadi.",
    connected: true,
  },
  {
    category: "Ma’lumotlar bazasi",
    school: "Ma’lumotlar bazasi va jadvallar bilan tanishish.",
    university: "SQL, MySQL, MongoDB va ma’lumotlar bazasini boshqarish.",
    connection: "Ma’lumotlarni saqlash va tartiblash umumiy maqsad hisoblanadi.",
    difference: "Universitetda katta hajmdagi ma’lumotlar va murakkab so‘rovlar o‘rganiladi.",
    connected: true,
  },
  {
    category: "Kompyuter qurilmalari",
    school: "Protsessor, monitor, klaviatura, xotira va boshqa qurilmalar.",
    university: "Kompyuter arxitekturasi, protsessor ishlashi va operatsion tizimlar.",
    connection: "Kompyuterning ishlash prinsiplari o‘rganiladi.",
    difference: "Universitetda qurilmalarning ichki tuzilishi chuqur tahlil qilinadi.",
    connected: true,
  },
  {
    category: "Kompyuter tarmoqlari",
    school: "Internet, lokal tarmoq va tarmoq qurilmalari.",
    university: "Tarmoq protokollari, serverlar va tarmoq arxitekturasi.",
    connection: "Kompyuterlar o‘rtasida ma’lumot almashish o‘rganiladi.",
    difference: "Universitetda tarmoqlarni loyihalash va boshqarish o‘rgatiladi.",
    connected: true,
  },
  {
    category: "Axborot xavfsizligi",
    school: "Kuchli parol, shaxsiy ma’lumotlar va internet xavfsizligi.",
    university: "Kriptografiya, kiberxavfsizlik va himoyalangan tizimlar.",
    connection: "Axborotni himoya qilish ikkala bosqichda ham muhim.",
    difference: "Universitetda xavfsizlik texnologiyalari va ularning nazariyasi chuqur o‘rganiladi.",
    connected: true,
  },
  {
    category: "Veb dasturlash",
    school: "HTML, CSS va oddiy veb-sahifalar yaratish.",
    university: "Frontend, backend, ma’lumotlar bazasi va veb-tizimlar.",
    connection: "Ikkalasida ham veb-sayt yaratish asoslari mavjud.",
    difference: "Universitetda to‘liq ishlaydigan veb-ilovalar yaratiladi.",
    connected: true,
  },
  {
    category: "Sun’iy intellekt",
    school: "Sun’iy intellekt haqida boshlang‘ich tushunchalar va qo‘llanilishi.",
    university: "Machine Learning, neyron tarmoqlar va ma’lumotlarni tahlil qilish.",
    connection: "Sun’iy intellekt va uning imkoniyatlari o‘rganiladi.",
    difference: "Universitetda AI modellarini yaratish va ishlash prinsiplari o‘rganiladi.",
    connected: true,
  },
  {
    category: "Matematika",
    school: "Sonlar, mantiqiy amallar va oddiy hisoblashlar.",
    university: "Diskret matematika, chiziqli algebra, ehtimollar nazariyasi.",
    connection: "Matematika informatikaning muhim asosidir.",
    difference: "Universitetda matematik formulalar va nazariy isbotlar chuqurroq o‘rganiladi.",
    connected: true,
  },
  {
    category: "Ofis dasturlari",
    school: "Word, Excel va PowerPoint dasturlaridan foydalanish.",
    university: "Ma’lumotlarni professional tahlil qilish va maxsus dasturiy vositalar.",
    connection: "Raqamli vositalardan samarali foydalanish ko‘nikmasi shakllanadi.",
    difference: "Universitetda oddiy ofis amaliyotidan tashqari mutaxassislikka oid vositalar ishlatiladi.",
    connected: true,
  },
  {
    category: "Ilmiy tadqiqot",
    school: "Tayyor topshiriqlar va kichik amaliy mashqlar.",
    university: "Ilmiy izlanish, tajriba, tahlil va mustaqil loyihalar.",
    connection: "Bilimlarni amalda qo‘llash maqsadi mavjud.",
    difference: "Universitetda ilmiy uslub va mustaqil tadqiqot muhim o‘rin tutadi.",
    connected: false,
  },
  {
    category: "Dasturiy injiniring",
    school: "Oddiy dasturlar va kichik loyihalar yaratish.",
    university: "Dasturiy tizimlarni loyihalash, testlash va boshqarish.",
    connection: "Dastur yaratish jarayoni ikkala bosqichda ham uchraydi.",
    difference: "Universitetda katta loyihalar va jamoaviy ishlab chiqish o‘rganiladi.",
    connected: true,
  },
];

const sources = [
  {
    name: "O‘zbekiston Bilim va malakalarni baholash agentligi",
    detail: "Maktab informatika fanidan o‘quv dasturlari.",
    url: "https://uzbmb.uz/page/informatika_dastur11",
  },
  {
    name: "Chirchiq davlat pedagogika universiteti",
    detail: "Axborot tizimlari va texnologiyalari bakalavriat fanlari.",
    url: "https://cspu.uz/en/department-of-information-technologies-and-artificial-intelligence",
  },
  {
    name: "Toshkent axborot texnologiyalari universiteti",
    detail: "Bakalavriat o‘quv dasturlari.",
    url: "https://tuit.uz/en/oquv-dasturlari-bakalavriat",
  },
  {
    name: "KIUT — Amaliy informatika",
    detail: "Dasturlash, algoritmlar, ma’lumotlar bazasi va boshqa fanlar.",
    url: "https://kiut.uz/media/filer_public/fe/ff/feffeb77-6831-4e3e-96f0-30c6b929166e/amaliy_informatika_predmety-en.pdf",
  },
  {
    name: "Informatik.uz",
    detail: "5–11-sinflar informatika darsliklari va mavzulari.",
    url: "https://www.informatik.uz/textbooks/category/general-education",
  },
  {
    name: "Lex.uz",
    detail: "Informatika va axborot texnologiyalari bo‘yicha davlat ta’lim standartlari.",
    url: "https://lex.uz/uz/acts/-3153714",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("comparison");

  const filteredData = comparisonData.filter((item) => {
    const matchesSearch = (
      item.category +
      item.school +
      item.university +
      item.connection +
      item.difference
    ).toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "connected" && item.connected) ||
      (filter === "different" && !item.connected);

    return matchesSearch && matchesFilter;
  });

  const connectedCount = comparisonData.filter((item) => item.connected).length;
  const differentCount = comparisonData.length - connectedCount;

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon">I</span>
          INFO<span>EDU</span>
        </a>

        <nav>
          <a href="#home">Bosh sahifa</a>
          <a href="#comparison">Taqqoslash</a>
          <a href="#conclusion">Xulosa</a>
          <a href="#sources">Manbalar</a>
        </nav>

        <a href="#comparison" className="nav-button">
          Ko‘rish <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              INFORMATIKA TA’LIMI TAHLILI
            </div>

       <h1>
  Maktab va universitet
  <br />
  <span>informatika darsi</span>
</h1>
            <p>
              Maktab va universitet informatika darsliklarining
              o‘xshashliklari, farqlari va o‘zaro bog‘liqligini
              bir joyda o‘rganing.
            </p>

            <div className="hero-actions">
              <a href="#comparison" className="primary-btn">
                Taqqoslashni boshlash <span>→</span>
              </a>
              <a href="#conclusion" className="secondary-btn">
                Xulosani ko‘rish
              </a>
            </div>

            <div className="hero-bottom">
              <div>
                <strong>12</strong>
                <span>Taqqoslash yo‘nalishi</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Ta’lim bosqichi</span>
              </div>
              <div>
                <strong>06</strong>
                <span>Internet manbasi</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="visual-card card-school">
              <div className="visual-icon">🎓</div>
              <span>01 / SCHOOL</span>
              <h3>Maktab</h3>
              <p>Bilimning boshlanishi</p>
              <div className="visual-line"></div>
              <small>ASOSIY TUSHUNCHALAR</small>
            </div>

            <div className="connection-line">
              <span>→</span>
            </div>

            <div className="visual-card card-uni">
              <div className="visual-icon">💻</div>
              <span>02 / UNIVERSITY</span>
              <h3>Universitet</h3>
              <p>Chuqur bilim va tajriba</p>
              <div className="visual-line"></div>
              <small>PROFESSIONAL TA’LIM</small>
            </div>

            <div className="floating-code">
              <span>01</span> &lt;code /&gt;
              <br />
              <span>02</span> algorithm()
              <br />
              <span>03</span> future = true
            </div>
          </div>
        </section>

        <section className="intro section" id="comparison">
          <div className="section-heading">
            <span className="section-label">01 — TAQQOSLASH</span>
            <h2>Ikki bosqich. Bitta fan.</h2>
            <p>
              Quyidagi jadvalda maktab informatika darslari va
              universitetdagi informatika yo‘nalishlari
              mavzular bo‘yicha taqqoslangan.
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-icon">📚</span>
              <strong>{comparisonData.length}</strong>
              <p>Taqqoslangan yo‘nalish</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🔗</span>
              <strong>{connectedCount}</strong>
              <p>O‘zaro bog‘liq yo‘nalish</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon">↔️</span>
              <strong>{differentCount}</strong>
              <p>Mustaqil yo‘nalish</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🎯</span>
              <strong>2</strong>
              <p>Ta’lim bosqichi</p>
            </div>
          </div>

          <div className="comparison-panel">
            <div className="panel-top">
              <div>
                <span className="section-label">TA’LIM TAHLILI</span>
                <h3>Taqqoslash jadvali</h3>
              </div>
              <span className="live-badge">● TAYYOR TAHLIL</span>
            </div>

            <div className="toolbar">
              <div className="search-box">
                <span>⌕</span>
                <input
                  type="text"
                  placeholder="Mavzu bo‘yicha qidirish..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">Barcha mavzular</option>
                <option value="connected">Bog‘liq jihatlar</option>
                <option value="different">Farqli jihatlar</option>
              </select>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>№ / YO‘NALISH</th>
                    <th>🏫 MAKTAB DARSLIGI</th>
                    <th>🎓 UNIVERSITET DARSLIGI</th>
                    <th>🔗 BOG‘LIQLIGI</th>
                    <th>↔ FARQLI JIHATLARI</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr key={item.category}>
                      <td>
                        <div className="topic-cell">
                          <span className="topic-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <strong>{item.category}</strong>
                        </div>
                      </td>
                      <td>{item.school}</td>
                      <td>{item.university}</td>
                      <td>
                        <span className="connection-tag">
                          {item.connection}
                        </span>
                      </td>
                      <td>{item.difference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredData.length === 0 && (
                <div className="empty-state">
                  Hech qanday mavzu topilmadi.
                </div>
              )}
            </div>

            <div className="table-footer">
              <span>
                Jami: {filteredData.length} ta mavzu ko‘rsatilmoqda
              </span>
              <span>MANBA: INTERNETDAGI O‘QUV DASTURLARI</span>
            </div>
          </div>
        </section>

        <section className="difference-section section">
          <div className="section-heading">
            <span className="section-label">02 — ASOSIY FARQLAR</span>
            <h2>Bilim qanday rivojlanadi?</h2>
            <p>
              Maktab bilim beradi, universitet esa shu bilimni
              chuqurlashtirib, amaliy mutaxassislikka aylantiradi.
            </p>
          </div>

          <div className="learning-grid">
            <div className="learning-card school-learning">
              <div className="learning-top">
                <span>01</span>
                <span>🏫 MAKTAB</span>
              </div>
              <h3>Fundamental bilim</h3>
              <p>
                Maktabda o‘quvchi informatikaning asosiy
                tushunchalarini o‘zlashtiradi va kompyuterdan
                foydalanish ko‘nikmasini shakllantiradi.
              </p>
              <ul>
                <li>Kompyuter savodxonligi</li>
                <li>Oddiy algoritmlar</li>
                <li>Dasturlashga kirish</li>
                <li>Ofis dasturlari</li>
                <li>Internet xavfsizligi</li>
              </ul>
              <div className="learning-footer">BOSHLANG‘ICH VA TAYANCH BILIM</div>
            </div>

            <div className="learning-card university-learning">
              <div className="learning-top">
                <span>02</span>
                <span>🎓 UNIVERSITET</span>
              </div>
              <h3>Chuqur mutaxassislik</h3>
              <p>
                Universitetda mavjud bilimlar rivojlantirilib,
                murakkab tizimlar, dasturlar va texnologiyalar
                bilan ishlash o‘rgatiladi.
              </p>
              <ul>
                <li>Professional dasturlash</li>
                <li>Murakkab algoritmlar</li>
                <li>Ma’lumotlar bazasi</li>
                <li>Sun’iy intellekt</li>
                <li>Dasturiy injiniring</li>
              </ul>
              <div className="learning-footer">CHUQUR NAZARIYA VA AMALIYOT</div>
            </div>
          </div>
        </section>

        <section className="relationship section">
          <div className="section-heading">
            <span className="section-label">03 — BOG‘LIQLIK</span>
            <h2>Ta’limning uzluksiz rivojlanishi</h2>
            <p>
              Universitetdagi ko‘plab murakkab fanlar maktabda
              olingan boshlang‘ich bilimlarga tayanadi.
            </p>
          </div>

          <div className="roadmap">
            <div className="roadmap-item">
              <div className="roadmap-number">01</div>
              <div>
                <span>MAKTAB</span>
                <h3>Asoslarni o‘rganish</h3>
                <p>Kompyuter, axborot, algoritm va dasturlash bilan tanishish.</p>
              </div>
            </div>
            <div className="roadmap-arrow">↓</div>
            <div className="roadmap-item">
              <div className="roadmap-number">02</div>
              <div>
                <span>OLIY TA’LIM</span>
                <h3>Bilimni chuqurlashtirish</h3>
                <p>Murakkab algoritmlar, dasturlash tillari va tizimlarni o‘rganish.</p>
              </div>
            </div>
            <div className="roadmap-arrow">↓</div>
            <div className="roadmap-item">
              <div className="roadmap-number">03</div>
              <div>
                <span>AMALIYOT</span>
                <h3>Mustaqil loyihalar</h3>
                <p>Veb-saytlar, ilovalar va axborot tizimlarini ishlab chiqish.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="conclusion section" id="conclusion">
          <div className="conclusion-content">
            <span className="section-label">04 — YAKUNIY XULOSA</span>
            <h2>
              Bir fan.
              <br />
              Ikki bosqich.
              <br />
              <span>Katta imkoniyatlar.</span>
            </h2>
            <p>
              Maktab va universitet informatika ta’limi bir-biri
              bilan chambarchas bog‘liq. Maktabda olingan
              boshlang‘ich bilimlar universitetda chuqur
              nazariy va amaliy bilimlarga aylanadi. Ularning
              asosiy farqi o‘qitish darajasi, murakkabligi,
              mustaqil izlanish va amaliy loyihalar hajmidadir.
            </p>
          </div>
          <div className="conclusion-mark">
            <span>INFO</span>
            <strong>+</strong>
            <span>EDU</span>
            <div>KNOWLEDGE → FUTURE</div>
          </div>
        </section>

        <section className="sources section" id="sources">
          <div className="section-heading">
            <span className="section-label">05 — FOYDALANILGAN MANBALAR</span>
            <h2>Ma’lumotlar qayerdan olindi?</h2>
            <p>
              Taqqoslash uchun ta’lim muassasalari va o‘quv
              dasturlarining internetdagi ochiq ma’lumotlaridan
              foydalanildi.
            </p>
          </div>

          <div className="sources-grid">
            {sources.map((source, index) => (
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="source-card"
                key={source.name}
              >
                <span className="source-number">
                  SOURCE / 0{index + 1}
                </span>
                <h3>{source.name}</h3>
                <p>{source.detail}</p>
                <span className="source-link">
                  Manbani ochish ↗
                </span>
              </a>
            ))}
          </div>
          <p className="source-note">
            Izoh: Jadval umumlashtirilgan taqqoslashdir. Maktab
            mavzulari sinf va o‘quv dasturiga, universitet fanlari
            esa ta’lim yo‘nalishi hamda oliygoh o‘quv rejasiga qarab
            farqlanishi mumkin.
          </p>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          <span className="logo-icon">I</span>
          INFO<span>EDU</span>
        </a>
        <p>INFORMATIKA TA’LIMI TAQQOSLASH LOYIHASI · 2026</p>
        <a href="#home">Yuqoriga ↑</a>
      </footer>
    </div>
  );
}

export default App;
