import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, ExternalLink, Cpu, Database, BrainCircuit, Factory, Code2, Trophy, GraduationCap, ChevronDown, MapPin, CalendarDays } from 'lucide-react';
import './styles.css';

const projects = [
  {
    n: '01',
    cat: 'AUTONOMOUS SYSTEMS',
    title: 'Hava Araçları İçin Ağırlık Merkezi Tespiti ve Otonom Dengeleme',
    sub: 'codenGe',
    image: '/Picture2.jpg',
    desc: 'Hava araçlarının kalkış öncesi ağırlık merkezini gerçek zamanlı olarak tespit eden ve hedef konuma taşıyan donanım-yazılım entegrasyonlu otonom platform.',
    details: [
      'Gerçek Zamanlı Ağırlık Merkezi Tespiti: Köşe yük hücreleri (load cell) ve HX711 modülleriyle hava aracının anlık ağırlık merkezi değişimlerini yüksek hassasiyetle izleyen bir sensör altyapısı kurdum.',
      'Otonom Dengeleme Mekanizması: Algılanan dengesizlikleri, step motor ve lead-screw mekanizması yardımıyla hareket eden akıllı karşı ağırlık sistemi sayesinde otomatik olarak ortadan kaldırdım.',
      'Uçtan Uca Sistem Entegrasyonu: Arduino tabanlı gömülü donanım mimarisini, Python ve Tkinter ile geliştirilen masaüstü kontrol arayüzüyle birleştirerek işlevsel bir siber-fiziksel platform oluşturdum.',
      'Yayın ve CI/CD Süreci: Sistem web sitesini React.js ile geliştirip GitHub/Vercel üzerinden canlıya aldım.'
    ],
    tags: ['Arduino', 'Load Cell', 'HX711', 'Python', 'Tkinter', 'Step Motor', 'Lead-Screw', 'React.js', 'CI/CD'],
    aw: ['TUSAŞ LIFT UP en iyi 10 projeden biri', 'Genç Beyinler en iyi 5 proje içinde', 'TÜBİTAK 2209-B', 'EMO BPS'],
    github: 'https://github.com/YasinAnber/codenge_Project',
    demo: 'https://codenge.vercel.app/',
    featured: true
  },
  {
    n: '02',
    cat: 'DEEP LEARNING',
    title: 'Physics-Informed Deep Learning',
    sub: 'Dynamic Balance Prediction',
    desc: 'Sensör verilerinden hava aracının dinamik dengesini tahmin etmek için 1D CNN, LSTM ve özel Physics-Informed Attention yaklaşımını birleştiren derin öğrenme çalışması.',
    tags: ['Python', 'PyTorch', '1D CNN', 'LSTM', 'Attention', 'Physics-Informed'],
    github: 'https://github.com/YasinAnber/Deep_Learning-project',
    article: 'https://medium.com/@ysnemrefb02/teaching-physics-to-ai-dynamic-balance-prediction-with-lstm-and-physics-informed-attention-86c4d4a1ce18'
  },
  {
    n: '03',
    cat: 'MACHINE LEARNING',
    title: 'Bank Marketing Prediction',
    sub: 'Veri Analizi & Makine Öğrenmesi',
    desc: 'Bankacılık müşterilerinin kampanya sonucunu tahmin etmek amacıyla veri ön işleme, özellik seçimi, dengesiz veri yönetimi ve makine öğrenmesi modellerinin kullanıldığı proje.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
    github: 'https://github.com/YasinAnber/Machine_Learning_Project',
    demo: 'https://bank-marketing-ml-ysn.streamlit.app/'
  },
  {
    n: '04',
    cat: 'SOFTWARE & OOP',
    title: 'Tetris Oyunu',
    sub: 'Java & Nesne Tabanlı Programlama',
    desc: 'Java ile Nesne Tabanlı Programlama (OOP) prensiplerini uygulayarak; oyun döngüsü, tetromino parçaları ve çarpışma mekanizmalarını modüler sınıf (class) mimarisi üzerinden modelledim.',
    tags: ['Java', 'OOP', 'Game Loop']
  },
  {
    n: '05',
    cat: 'SOFTWARE & DATABASE',
    title: 'Araç Kiralama Sistemi',
    sub: 'Java & MySQL',
    desc: 'Kullanıcı, araç ve kiralama işlemlerini yöneten veritabanı entegreli uygulama.',
    details: [
      'Araç kiralama yönetimi için MySQL üzerinde normalize edilmiş tablo yapıları, ilişkisel veritabanı mimarisi (ER Diyagramı) ve karmaşık SQL sorguları kurguladım.'
    ],
    tags: ['Java', 'MySQL', 'SQL', 'ER Diagram']
  }
];

const skills = [
  ['Yazılım Geliştirme', Code2, ['C/C++', 'C#', 'Java', 'Python', 'JavaScript', 'React.js', '.NET', 'MySQL', 'Git', 'OOP', 'UI/HMI', 'Katmanlı Mimari']],
  ['Veri & Yapay Zeka', BrainCircuit, ['NumPy', 'Pandas', 'Scikit-learn', 'PyTorch', 'Veri Ön İşleme', 'Model Eğitimi', 'Makine Öğrenmesi']],
  ['Endüstriyel Otomasyon', Factory, ['PLC', 'HIPASE', 'HES', 'Kontrol Sistemleri', 'Otomasyon Altyapıları', 'Sistem Entegrasyonu', 'HMI/SCADA']],
  ['Gömülü Sistemler', Cpu, ['Arduino', 'STM32', 'ARM LPC2148', 'Sensör Entegrasyonu', 'Elektronik Devreler', 'Mikrodenetleyiciler']]
];

function Label({ children }) {
  return (
    <div className="label">
      <i />{children}
    </div>
  );
}

function App() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <div>
      <nav className={`nav ${scroll ? 'scrolled' : ''}`}>
        <a href="#top" className="brand" onClick={closeMenu}>
          <img src="/vesikalık.jpeg" alt="Yasin Anber" className="brand-img" /> YASİN ANBER
        </a>
        <button onClick={() => setOpen(!open)} className="menub">
          {open ? <X /> : <Menu />}
        </button>
        <div className={`navlinks ${open ? 'open' : ''}`}>
          {[
            { label: 'Hakkımda', id: 'hakkimda' },
            { label: 'Yetenekler', id: 'yetenekler' },
            { label: 'Projeler', id: 'projeler' },
            { label: 'Deneyim', id: 'deneyim' },
            { label: 'Eğitim', id: 'egitim' },
            { label: 'Başarılar', id: 'basarilar' }
          ].map(item => (
            <a onClick={closeMenu} href={`#${item.id}`} key={item.id}>
              {item.label}
            </a>
          ))}
          <a href="#iletisim" onClick={closeMenu}>İletişim <ArrowUpRight size={14} /></a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="grid" />
        <div className="orb a" />
        <div className="orb b" />
        <div className="wrap heroIn">
          <div className="kicker">
            <span /> BİLGİSAYAR MÜHENDİSİ · AUTOMATION & AUTONOMOUS SYSTEMS
          </div>
          <h1>Yazılımı <em>fiziksel sistemlerle</em><br />buluşturan mühendislik.</h1>
          <p>Gömülü sistemler, endüstriyel otomasyon, sensör verileri, veri analizi ve yapay zeka kesişiminde gerçek dünya problemlerine teknik çözümler geliştiriyorum.</p>
          <div className="actions">
            <a className="primary" href="#projeler">Projeleri İncele <ArrowUpRight size={17} /></a>
            <a className="ghost" href="https://github.com/YasinAnber" target="_blank" rel="noreferrer">
              <Github size={17} /> GitHub
            </a>
            <a className="ghost" href="https://www.linkedin.com/in/yasinanber" target="_blank" rel="noreferrer">
              <Linkedin size={17} /> LinkedIn
            </a>
          </div>
          <div className="meta">
            <span><GraduationCap /> TED Üniversitesi</span>
            <span><Database /> Uygulamalı Veri Analizi Ek Dalı</span>
            <span><MapPin /> Türkiye (Askerlik: Tecilli 2028)</span>
          </div>
        </div>
        <a className="scroll" href="#hakkimda"><ChevronDown /> SCROLL</a>
      </section>

      <div className="strip">
        <div className="wrap stripgrid">
          {['Yazılım|Geliştirme', 'Endüstriyel|Otomasyon', 'Gömülü|Sistemler', 'Veri &|Yapay Zeka'].map((x, i) => {
            let [a, b] = x.split('|');
            return (
              <div key={x}>
                <b>0{i + 1}</b>
                <span>{a}<br />{b}</span>
              </div>
            );
          })}
        </div>
      </div>

      <section id="hakkimda" className="section">
        <div className="wrap twocol">
          <div>
            <Label>HAKKIMDA</Label>
            <h2>Donanımın, yazılımın ve verinin kesişiminde.</h2>
          </div>
          <div className="copy">
            <p>Bilgisayar Mühendisliği eğitimim boyunca yazılım geliştirme, veri analizi, gömülü sistemler ve endüstriyel otomasyon alanlarında kendimi geliştirdim. Özellikle <strong>Nesne Tabanlı Programlama (OOP), algoritma geliştirme, katmanlı mimari ve Kullanıcı Arayüzü (UI/HMI)</strong> konularında proje ve staj deneyimleri edindim.</p>
            <p><strong>Yazılım ile fiziksel sistemlerin kesiştiği</strong> problemlere özel ilgi duyuyorum. Sensörlerden veri toplayan, bu verileri gerçek zamanlı işleyen ve elde edilen sonuçlara göre sistem davranışını yönlendiren uygulamalar geliştirmeye odaklanıyorum.</p>
            <p>Andritz Hydro'daki otomasyon mühendisliği stajımda <strong>PLC tabanlı HIPASE ve HES kontrol altyapıları</strong> ile entegre HMI ve SCADA uygulamaları üzerinde çalıştım. Limak Teknoloji'de ise <strong>React.js ve .NET</strong> kullanarak kurumsal yazılım geliştirme süreçlerine katkı sağladım.</p>
            <p>En kapsamlı çalışmalarım arasında, TUSAŞ LIFT UP kapsamında geliştirdiğimiz <strong>CODENGE – Hava Araçları İçin Ağırlık Merkezi Tespiti ve Otonom Dengeleme Sistemi</strong> yer alıyor. Projede Load Cell ve HX711 tabanlı sensör sistemi, gerçek zamanlı veri işleme, ağırlık merkezi hesaplama ve hareketli mekanik karşı ağırlık sistemi üzerinde çalışarak <strong>fiziksel bir sistemin yazılım aracılığıyla otonom şekilde dengelenmesini sağlayan</strong> bir platform geliştirdim.</p>
            <p>Kariyerimde havacılık ve savunma sanayii başta olmak üzere; <strong>gömülü sistemler, endüstriyel otomasyon, veri analizi, yapay zeka ve otonom sistemlerin kesişiminde</strong> çalışmayı hedefliyorum. Öğrenmeye açık bir mühendis olarak, yazılım ve donanımı bir araya getiren gerçek dünya problemlerine çözüm üretmeye devam etmek istiyorum.</p>
          </div>
        </div>
      </section>

      <section id="yetenekler" className="section dark">
        <div className="wrap">
          <Label>TEKNİK YETKİNLİKLER</Label>
          <div className="head">
            <h2>Teknik altyapım</h2>
            <p>Projelerimde kullandığım teknoloji ve odak alanları.</p>
          </div>
          <div className="skills">
            {skills.map(([title, IconComp, items]) => (
              <article key={title}>
                <IconComp />
                <h3>{title}</h3>
                <div className="tags">
                  {items.map(x => <span key={x}>{x}</span>)}
                </div>
              </article>
            ))}
          </div>
          <div className="tools">
            <span>Ek Araçlar & Süreçler</span>
            <div>
              {['MATLAB', 'Linux / Ubuntu', 'Wireshark', 'Nmap', 'VMware', 'Vercel', 'Docker', 'CI/CD', 'SDLC', 'UML', 'Agile/Scrum', 'İngilizce (C1)', 'Almanca (A2.1)'].map(x => <b key={x}>{x}</b>)}
            </div>
          </div>
          <div className="tools" style={{ paddingTop: '14px' }}>
            <span style={{ color: 'var(--accent)' }}>Sertifikalar</span>
            <div>
              {['Java Eğitimi', 'Python Eğitimi', 'Web Geliştirme', 'Software Engineering (UML)', 'Supervised Learning', 'Arduino Eğitimi'].map(x => <b key={x} style={{ color: '#c4cad4', borderBottom: '1px dotted var(--accent)' }}>{x}</b>)}
            </div>
          </div>
        </div>
      </section>

      <section id="projeler" className="section">
        <div className="wrap">
          <Label>SEÇİLİ PROJELER</Label>
          <div className="head">
            <h2>Mühendislikten ürüne.</h2>
            <p>Problemi tanımlıyor, sistemi tasarlıyor ve çalışan bir çözüm ortaya çıkarıyorum.</p>
          </div>
          <div className="projects">
            {projects.map(p => (
              <article className={`project ${p.featured ? 'featured' : ''}`} key={p.title}>
                <div className="ptop">
                  <span>{p.n}</span>
                  <small>{p.cat}</small>
                </div>
                <div className="pmain">
                  
                  <div className="p-text">
                    <h3>{p.title}</h3>
                    <h4>{p.sub}</h4>
                    <p>{p.desc}</p>
                    {p.details && (
                      <ul className="project-details">
                        {p.details.map((detail, idx) => (
                          <li key={idx}>{detail}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="p-visuals">
                    {p.image && (
                      <img src={p.image} alt={p.title} className="project-image" />
                    )}
                    {p.aw && (
                      <div className="awards">
                        {p.aw.map(a => (
                          <span key={a}><Trophy size={13} />{a}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                </div>
                <div className="pbot">
                  <div className="tags">
                    {p.tags.map(x => <span key={x}>{x}</span>)}
                  </div>
                  <div className="links">
                    {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub <Github size={14} /></a>}
                    {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Proje Web Sitesi <ExternalLink size={14} /></a>}
                    {p.article && <a href={p.article} target="_blank" rel="noreferrer">Medium <ArrowUpRight size={14} /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="deneyim" className="section dark">
        <div className="wrap">
          <Label>DENEYİM</Label>
          <div className="timeline">
            <article>
              <time><CalendarDays /> Temmuz 2025 — Ağustos 2025</time>
              <div className="dot" />
              <div>
                <div className="exp-header">
                  <img src="/andritz.png" alt="Andritz Hydro" className="exp-logo" />
                  <small>ANDRITZ HYDRO</small>
                </div>
                <h3>Otomasyon Mühendisliği Stajyeri</h3>
                <p>Endüstriyel otomasyon sistemlerinin geliştirilmesi ve kontrol süreçleri üzerine çalıştım.</p>
                <ul>
                  <li>Endüstriyel otomasyon sistemlerinin çalışma prensiplerini ve kontrol altyapılarını inceledim.</li>
                  <li><strong>PLC tabanlı HIPASE</strong> sistemi üzerinde çalışarak endüstriyel kontrol süreçlerinde uygulamalı deneyim kazandım.</li>
                  <li>Otomasyon sistemlerinin bileşenleri arasındaki sistem entegrasyonu ve kontrol süreçlerini gözlemledim.</li>
                  <li><strong>HMI ve SCADA ekranları geliştirerek</strong> gerçek zamanlı sistem verilerinin görselleştirilmesi ve operatör kontrol arayüzlerinin tasarımında aktif rol aldım.</li>
                </ul>
                <div className="minitags">
                  <span>Industrial Automation</span><span>PLC</span><span>HES</span><span>Control Systems</span><span>HMI / SCADA</span>
                </div>
              </div>
            </article>
            <article>
              <time><CalendarDays /> Temmuz 2024 — Ağustos 2024</time>
              <div className="dot" />
              <div>
                <div className="exp-header">
                  <img src="/limak.png" alt="Limak Teknoloji" className="exp-logo" />
                  <small>LİMAK TEKNOLOJİ</small>
                </div>
                <h3>Yazılım Geliştirme Stajyeri</h3>
                <p>Kurumsal yazılım projelerinde frontend ve backend geliştirme süreçlerine katkı sağladım.</p>
                <ul>
                  <li><strong>React.js</strong> kullanarak frontend geliştirme süreçlerinde görev aldım.</li>
                  <li><strong>.NET</strong> tabanlı backend geliştirme çalışmalarına katkıda bulundum.</li>
                  <li>Frontend ve backend bileşenlerinin birlikte çalıştığı kurumsal yazılım mimarisini deneyimledim.</li>
                  <li>Kurumsal web projelerinde <strong>Katmanlı Mimari (Layered Architecture)</strong> prensiplerine uygun olarak kod geliştirdim.</li>
                  <li><strong>Git</strong> tabanlı süreçlerle <strong>Agile/Scrum</strong> takım çalışmalarına entegre oldum.</li>
                </ul>
                <div className="minitags">
                  <span>React.js</span><span>.NET</span><span>JavaScript</span><span>Frontend</span><span>Backend</span><span>Agile/Scrum</span><span>Katmanlı Mimari</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="egitim" className="section">
        <div className="wrap edu">
          <div>
            <Label>EĞİTİM</Label>
            
            <div className="edu-header">
              <img src="/tedu.png" alt="TED Üniversitesi Logosu" className="edu-logo" />
              <h2>TED Üniversitesi</h2>
            </div>
            
            <p>Bilgisayar Mühendisliği — Lisans</p>
            <div className="edumeta">
              <span>2021 — 2026</span>
              <span>%100 İngilizce</span>
              <span>GPA 3.38 / 4.00</span>
            </div>
          </div>
          <div className="minor">
            <small>EK DAL</small>
            <h3>Uygulamalı Veri Analizi</h3>
            <p>Veri analizi, istatistiksel yöntemler ve makine öğrenmesi alanlarında çalışmalar.</p>
            <div className="minitags">
              <span>Data Analysis</span><span>Statistics</span><span>Machine Learning</span>
            </div>
          </div>
        </div>
      </section>

      <section id="basarilar" className="section accent">
        <div className="wrap">
          <Label>BAŞARILAR</Label>
          <div className="ach">
            <h2>Ürettiğim sistemler<br />sahada karşılık buluyor.</h2>
            <div>
              {[
                ['Top 10', 'TUSAŞ LIFT UP — 350+ proje arasından'],
                ['Top 5', 'Genç Beyinler Yeni Fikirler Yarışması'],
                ['2209-B', 'TÜBİTAK Proje Desteği'],
                ['EMO BPS', 'Proje Sergisi Katılımı']
              ].map(([a, b]) => (
                <p key={a}><strong>{a}</strong><span>{b}</span></p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="iletisim" className="contact">
        <div className="wrap contactin">
          <div>
            <Label>İLETİŞİM</Label>
            <h2>Bir proje, fikir veya teknik konu hakkında konuşalım.</h2>
          </div>
          <div className="clinks">
            <a href="mailto:yasin.anber@tedu.edu.tr">
              <Mail /> yasin.anber@tedu.edu.tr <ArrowUpRight />
            </a>
            <a href="https://www.linkedin.com/in/yasinanber" target="_blank" rel="noreferrer">
              <Linkedin /> LinkedIn <ArrowUpRight />
            </a>
            <a href="https://github.com/YasinAnber" target="_blank" rel="noreferrer">
              <Github /> GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} Yasin Anber</span>
          <span>Computer Engineering · Automation · Autonomous Systems</span>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);