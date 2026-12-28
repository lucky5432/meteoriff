import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Cloud, CloudRain, CloudSun, Globe2, Headphones, Heart, MapPin, Moon, Music2, Pause, Play, Search, Share2, Shuffle, SkipBack, SkipForward, Sun, Wind, Droplets, Smile, Sparkles, Volume2 } from "lucide-react";
import "./style.css";

const cities = [
  { name: "Zürich", country: "Schweiz", temp: 12, feel: 13, condition: "Sonnig", wind: 8, humidity: 52, mood: "Sunny Vibes", sky: "sunny" },
  { name: "London", country: "United Kingdom", temp: 9, feel: 7, condition: "Leichter Regen", wind: 14, humidity: 78, mood: "Rainy Day", sky: "rain" },
  { name: "Tokyo", country: "Japan", temp: 18, feel: 19, condition: "Wolkig", wind: 6, humidity: 61, mood: "Cloud Nine", sky: "cloud" },
  { name: "Reykjavík", country: "Island", temp: 3, feel: 0, condition: "Schneeschauer", wind: 19, humidity: 83, mood: "Winter Dreams", sky: "snow" }
];

const tracks = {
  sunny: { title: "Sunny Vibes", subtitle: "METEORIFF ORIGINAL", time: "3:28" },
  rain: { title: "Rainy Day", subtitle: "SOFT LO-FI MOMENTS", time: "4:02" },
  cloud: { title: "Cloud Nine", subtitle: "FLOAT ABOVE IT ALL", time: "3:46" },
  snow: { title: "Winter Dreams", subtitle: "A QUIET ESCAPE", time: "3:51" }
};

function WeatherScene({ sky }) {
  return <div className={`scene scene-${sky}`} aria-label="Animierte Wetterlandschaft">
    <div className="scene-glow" />
    <div className="sun-orb"><span /></div>
    <div className="moon-orb" />
    <div className="cloud cloud-a"><i /><b /><em /></div>
    <div className="cloud cloud-b"><i /><b /><em /></div>
    <div className="mountain mountain-back" />
    <div className="mountain mountain-front" />
    <div className="lake" />
    <div className="shore" />
    <div className="hill hill-left" />
    <div className="hill hill-right" />
    <div className="sparkle sparkle-one">✦</div><div className="sparkle sparkle-two">✧</div>
    {sky === "rain" && <div className="rain-layer">{Array.from({length: 34}, (_, i) => <span key={i} style={{left: `${(i*17)%100}%`, animationDelay: `${(i%9)*-.37}s`}} />)}</div>}
    {sky === "snow" && <div className="snow-layer">{Array.from({length: 28}, (_, i) => <span key={i} style={{left: `${(i*23)%100}%`, animationDelay: `${(i%8)*-.6}s`}} />)}</div>}
    <div className="scene-vignette" />
  </div>;
}

function Mascot({ sky }) {
  return <div className={`mascot mascot-${sky}`} aria-label="METEORIFF Wetter-Maskottchen">
    <div className="mascot-rays"><i/><i/><i/><i/><i/><i/><i/><i/></div>
    <div className="mascot-face"><div className="eyes"><i/><i/></div><div className="cheeks"><i/><i/></div><div className="smile" /></div>
    <div className="headphones"><i/><b/><em/></div>
    <div className="mascot-caption"><Headphones size={13}/> good vibes only</div>
  </div>;
}

function App() {
  const [city, setCity] = useState(cities[0]);
  const [query, setQuery] = useState("");
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [language, setLanguage] = useState("DE");
  const [showSearch, setShowSearch] = useState(false);
  const track = tracks[city.sky];
  const forecast = useMemo(() => city.sky === "rain"
    ? [{t:"Jetzt",v:9,k:"rain"},{t:"15 Uhr",v:9,k:"rain"},{t:"18 Uhr",v:8,k:"cloud"},{t:"21 Uhr",v:7,k:"moon"},{t:"00 Uhr",v:6,k:"moon"}]
    : city.sky === "snow"
    ? [{t:"Jetzt",v:3,k:"snow"},{t:"15 Uhr",v:2,k:"snow"},{t:"18 Uhr",v:1,k:"cloud"},{t:"21 Uhr",v:0,k:"moon"},{t:"00 Uhr",v:-1,k:"moon"}]
    : [{t:"Jetzt",v:city.temp,k:"sun"},{t:"15 Uhr",v:city.temp+2,k:"sun"},{t:"18 Uhr",v:city.temp,k:"cloudsun"},{t:"21 Uhr",v:city.temp-3,k:"moon"},{t:"00 Uhr",v:city.temp-4,k:"moon"}], [city]);
  const filtered = cities.filter(c => (c.name+" "+c.country).toLowerCase().includes(query.toLowerCase()));
  const chooseCity = c => { setCity(c); setQuery(""); setShowSearch(false); };
  const iconFor = k => k === "rain" ? <CloudRain/> : k === "cloud" ? <Cloud/> : k === "moon" ? <Moon/> : k === "snow" ? <Cloud/> : k === "cloudsun" ? <CloudSun/> : <Sun/>;

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={() => setActiveTab("Home")}><span className="brand-mark"><CloudSun size={30}/><Music2 size={17}/></span><span><strong>METEO<span>RIFF</span></strong><small>FEEL THE FORECAST. PLAY YOUR MOOD.</small></span></a>
      <nav>{["Home","Wetter","Musik","Städte","Mood"].map((t,i)=><button key={t} className={activeTab===t?"nav-active":""} onClick={()=>setActiveTab(t)}>{[<Sun/>,<Cloud/>,<Music2/>,<MapPin/>,<Smile/>][i]}<span>{t}</span></button>)}</nav>
      <div className="top-actions"><button className="language" onClick={()=>setLanguage(language==="DE"?"EN":"DE")}><Globe2 size={16}/>{language}⌄</button><button className="icon-button" onClick={()=>setShowSearch(!showSearch)} aria-label="Stadt suchen"><Search/></button></div>
    </header>

    {showSearch && <div className="search-popover"><Search size={18}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Stadt suchen …"/><button onClick={()=>setShowSearch(false)}>Schliessen</button>{query && <div className="search-results">{filtered.map(c=><button key={c.name} onClick={()=>chooseCity(c)}>{c.name}, {c.country}</button>)}{filtered.length===0&&<p>Keine Demo-Stadt gefunden.</p>}</div>}</div>}

    <section className={`hero hero-${city.sky}`}>
      <WeatherScene sky={city.sky}/>
      <div className="hero-content">
        <div className="weather-copy">
          <button className="city-select" onClick={()=>setShowSearch(!showSearch)}><MapPin size={18}/>{city.name}, {city.country}<span>⌄</span></button>
          <div className="now-label">DAS WETTER JETZT <span className="live-dot"/></div>
          <div className="temperature"><span className="weather-symbol">{iconFor(city.sky)}</span><strong>{city.temp}°</strong><span className="degree">C</span></div>
          <div className="condition">{city.condition}</div>
          <div className="weather-meta"><span>Gefühlt {city.feel}°</span><i/> <span><Wind size={14}/> {city.wind} km/h</span><i/> <span><Droplets size={14}/> {city.humidity}%</span></div>
        </div>
        <div className="speech-card"><Sparkles size={17}/><p>{city.sky==="rain"?"Auch Regentage haben ihren eigenen Soundtrack.":city.sky==="snow"?"Draussen kalt. Drinnen voller Magie.": "Sonne im Gesicht. Lieblingssong im Ohr. Dein Moment."}</p></div>
        <Mascot sky={city.sky}/>
        <div className="music-card">
          <div className="album-art"><div className="album-sun"/><div className="album-horizon"/></div>
          <div className="track-info"><strong>{track.title}</strong><small>{track.subtitle}</small><div className="progress"><span/></div></div>
          <button className="heart" onClick={()=>setLiked(!liked)} aria-label="Favorit"><Heart fill={liked?"currentColor":"none"} color={liked?"#ff82bc":"currentColor"}/></button>
          <div className="player-controls"><button aria-label="Zufall"><Shuffle/></button><button aria-label="Zurück"><SkipBack/></button><button className="play-button" onClick={()=>setPlaying(!playing)} aria-label={playing?"Pause":"Abspielen"}>{playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</button><button aria-label="Weiter"><SkipForward/></button><button aria-label="Wiederholen"><Volume2/></button></div>
          <span className="track-time">0:42 / {track.time}</span>
        </div>
        <div className="forecast-strip"><div className="strip-title">STUNDEN-ÜBERSICHT</div>{forecast.map((f,i)=><div className={i===0?"forecast-item current":"forecast-item"} key={f.t}><small>{f.t}</small>{iconFor(f.k)}<strong>{f.v}°</strong></div>)}</div>
        <div className="week-strip"><div className="strip-title">DIE NÄCHSTEN TAGE</div>{["Di","Mi","Do","Fr","Sa"].map((d,i)=><div className="week-item" key={d}><small>{d}</small>{iconFor(i===2?"rain":i===1?"cloudsun":"sun")}<strong>{city.temp+2-i}°</strong><span>{city.temp-5-i}°</span></div>)}</div>
      </div>
      <div className="hero-bottom"><button onClick={()=>setActiveTab("Musik")}><Music2/><span>Wetter-Soundtracks</span></button><button onClick={()=>setActiveTab("Wetter")}><Share2/><span>Wetterkarte teilen</span></button><button onClick={()=>setActiveTab("Mood")}><Smile/><span>Tages-Mood & Sprüche</span></button><button onClick={()=>setActiveTab("Wetter")}><Sparkles/><span>7-Tage-Prognose</span></button><button onClick={()=>setShowSearch(true)}><Globe2/><span>Städte weltweit</span></button></div>
    </section>
    <footer><span>© 2026 METEORIFF</span><span>WEATHER HAS A SOUNDTRACK <Music2 size={13}/></span><span>Ein kleines bisschen Magie bei jedem Wetter.</span></footer>
  </main>;
}

createRoot(document.getElementById("root")).render(<App/>);