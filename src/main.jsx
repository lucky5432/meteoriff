import React, { useEffect, useMemo, useRef, useState } from "react";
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
  sunny: { id: "sunrise", title: "Sunrise Above the Clouds", subtitle: "SUNRISE · MELODIC HOUSE", file: "/music/SUNRISE%20ABOVE%20THE%20CLOUDS.mp3", cover: "/covers/514CEE7F-20FF-48D0-B3F3-C209027BC8E0.png" },
  rain: { id: "rainfall", title: "Rainfall Memories", subtitle: "RAIN · ATMOSPHERIC CHILL", file: "/music/RAINFALL%20MEMORIES.mp3", cover: "/covers/BDDAFE3B-BFFE-4D53-8FD5-75CC4ED9A307.png" },
  cloud: { id: "above", title: "Above the Sky", subtitle: "CLOUDS · DREAMY PROGRESSIVE", file: "/music/ABOVE%20THE%20SKY.mp3", cover: "/covers/28752CAA-A2F2-4939-987F-DD815EE9982B.png" },
  snow: { id: "frozen", title: "Frozen Kingdom", subtitle: "SNOW · CINEMATIC AMBIENT", file: "/music/FROZEN%20KINGDOM.mp3", cover: "/covers/C5924D32-EE12-4F25-B26A-33935AB489E0.png" }
};

const musicLibrary = [
  { id: "sunrise", title: "Sunrise Above the Clouds", mood: "Sunshine", file: "/music/SUNRISE%20ABOVE%20THE%20CLOUDS.mp3", cover: "/covers/514CEE7F-20FF-48D0-B3F3-C209027BC8E0.png" },
  { id: "rainfall", title: "Rainfall Memories", mood: "Rain", file: "/music/RAINFALL%20MEMORIES.mp3", cover: "/covers/BDDAFE3B-BFFE-4D53-8FD5-75CC4ED9A307.png" },
  { id: "thunderbolt", title: "Thunderbolt", mood: "Thunderstorm", file: "/music/THUNDERBOLT.mp3", cover: "/covers/CEC1436F-5905-48E7-99ED-8EE50BCB0D37.png" },
  { id: "frozen", title: "Frozen Kingdom", mood: "Snow & Ice", file: "/music/FROZEN%20KINGDOM.mp3", cover: "/covers/C5924D32-EE12-4F25-B26A-33935AB489E0.png" },
  { id: "above", title: "Above the Sky", mood: "Cloudy skies", file: "/music/ABOVE%20THE%20SKY.mp3", cover: "/covers/28752CAA-A2F2-4939-987F-DD815EE9982B.png" },
  { id: "summer", title: "Summer Pulse", mood: "Summer & Heat", file: "/music/SUMMER%20PULSE.mp3", cover: "/covers/0FD59DE2-00F7-4D56-9AB8-256D5E0EBED7.png" },
  { id: "afterdark", title: "After Dark", mood: "Night", file: "/music/AFTER%20DARK.mp3", cover: "/covers/03D61427-305A-4FE4-BD3F-53E6F2ACCD35.png" },
  { id: "rainbow", title: "Rainbow Horizon", mood: "After the rain", file: "/music/RAINBOW%20HORIZON.mp3", cover: "/covers/BF59BB0B-80D8-42B5-B623-349A488DE24B.png" }
];


const copy = {
  DE: {
    nav:["Home","Wetter","Musik","Städte","Mood"], now:"DAS WETTER JETZT",
    feel:"Gefühlt", search:"Stadt suchen …", close:"Schliessen", noCity:"Keine Demo-Stadt gefunden.",
    conditions:{"Sonnig":"Sonnig","Leichter Regen":"Leichter Regen","Wolkig":"Wolkig","Schneeschauer":"Schneeschauer"},
    countries:{"Schweiz":"Schweiz","United Kingdom":"Vereinigtes Königreich","Japan":"Japan","Island":"Island"},
    rain:"Auch Regentage haben ihren eigenen Soundtrack.", snow:"Draussen kalt. Drinnen voller Magie.",
    sunny:"Sonne im Gesicht. Lieblingssong im Ohr. Dein Moment.",
    hourly:"STUNDEN-ÜBERSICHT", days:"DIE NÄCHSTEN TAGE", nowTime:"Jetzt", weekDays:["Di","Mi","Do","Fr","Sa"],
    actions:["Wetter-Soundtracks","Wetterkarte teilen","Tages-Mood & Sprüche","7-Tage-Prognose","Städte weltweit"],
    tagline:"Ein kleines bisschen Magie bei jedem Wetter."
  },
  EN: {
    nav:["Home","Weather","Music","Cities","Mood"], now:"WEATHER RIGHT NOW",
    feel:"Feels like", search:"Search for a city …", close:"Close", noCity:"No demo city found.",
    conditions:{"Sonnig":"Sunny","Leichter Regen":"Light rain","Wolkig":"Cloudy","Schneeschauer":"Snow showers"},
    countries:{"Schweiz":"Switzerland","United Kingdom":"United Kingdom","Japan":"Japan","Island":"Iceland"},
    rain:"Even rainy days have their own soundtrack.", snow:"Cold outside. A little magic inside.",
    sunny:"Sun on your face. Your favourite song in your ears. Your moment.",
    hourly:"HOURLY FORECAST", days:"THE NEXT FEW DAYS", nowTime:"Now", weekDays:["Tue","Wed","Thu","Fri","Sat"],
    actions:["Weather soundtracks","Share weather card","Daily mood & quotes","7-day forecast","Cities worldwide"],
    tagline:"A little bit of magic in every kind of weather."
  }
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


const featuredCities = [
  {name:"New York",country:"United States"},{name:"London",country:"United Kingdom"},
  {name:"Tokyo",country:"Japan"},{name:"Paris",country:"France"},
  {name:"Zürich",country:"Switzerland"},{name:"Dubai",country:"United Arab Emirates"},
  {name:"Singapore",country:"Singapore"},{name:"Sydney",country:"Australia"},
  {name:"Reykjavík",country:"Iceland"},{name:"Cape Town",country:"South Africa"},
  {name:"Rio de Janeiro",country:"Brazil"},{name:"Toronto",country:"Canada"}
];

function FullPage({ route, language, city, setCity, forecast, weatherDays, weatherLoading, weatherError, moodMessages, moodIndex, setMoodIndex, onBack, onSelectCity }) {
  const [selectedTrackId, setSelectedTrackId] = useState(tracks[city.sky]?.id || "sunrise");
  const [chosenMood, setChosenMood] = useState("bright");
  const moodAudioRef = React.useRef(null);
  const [moodPlaying, setMoodPlaying] = useState(false);
  const moodTrackIds = {bright:"sunrise",calm:"above",blue:"rainfall",bold:"thunderbolt",dreamy:"afterdark"};
  const moodDayNumber = Math.floor(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 86400000);
  const moodDayType = moodDayNumber % 2 === 0 ? "fun" : "motivation";
  const moodDailyTexts = {
    bright: {
      fun: { de: "Dein Lächeln hat heute Überstunden. Bitte wenigstens eine Kaffeepause einlegen. ☀️", en: "Your smile is working overtime today. Remember to take at least one coffee break. ☀️" },
      motivation: { de: "Du musst nicht auf den perfekten Moment warten. Mach heute deinen eigenen daraus.", en: "You don't have to wait for the perfect moment. Make one for yourself today." }
    },
    calm: {
      fun: { de: "Dein Ruhemodus ist aktiviert. Die Welt kann kurz in der Warteschleife bleiben. 🌊", en: "Your chill mode is on. The world can stay on hold for a little while. 🌊" },
      motivation: { de: "Ruhig bleiben ist keine Pause vom Fortschritt. Auch kleine Schritte bringen dich weiter.", en: "Staying calm is not stepping away from progress. Small steps still move you forward." }
    },
    blue: {
      fun: { de: "Heute darf dein Kopf Wolken zählen statt Probleme. Regenpause für die Gedanken! 🌧️", en: "Today your mind can count clouds instead of problems. Give those thoughts a rain break! 🌧️" },
      motivation: { de: "Du musst heute nicht alles verstehen. Es reicht, wenn du einen kleinen Schritt weitergehst.", en: "You don't have to figure everything out today. One small step forward is enough." }
    },
    bold: {
      fun: { de: "Dein Energielevel ist verdächtig hoch. Bitte keine Möbel umstellen, nur weil dir danach ist. ⚡", en: "Your energy level is suspiciously high. Please don't rearrange the furniture just because you can. ⚡" },
      motivation: { de: "Nimm deine Energie und setz sie für etwas ein, das dir wirklich wichtig ist. Fang einfach an.", en: "Put your energy into something that truly matters to you. Just get started." }
    },
    dreamy: {
      fun: { de: "Dein Kopf ist schon im Wolkenkino. Popcorn nicht vergessen. 🌙", en: "Your mind is already at the cloud cinema. Don't forget the popcorn. 🌙" },
      motivation: { de: "Auch langsame Tage zählen. Gib dir Zeit und bleib deinem eigenen Tempo treu.", en: "Slow days count too. Give yourself time and stay true to your own pace." }
    }
  };
  const dailyMoodText = moodDailyTexts[chosenMood][moodDayType];
  const playMoodTrack = async (moodId) => {
    setChosenMood(moodId);
    const track = musicLibrary.find(item => item.id === moodTrackIds[moodId]);
    const audio = moodAudioRef.current;
    if (!track || !audio) return;
    setSelectedTrackId(track.id);
    audio.pause();
    audio.src = track.file;
    audio.load();
    try { await audio.play(); setMoodPlaying(true); }
    catch (error) { setMoodPlaying(false); }
  };
  const toggleMoodTrack = async () => {
    const audio = moodAudioRef.current;
    if (!audio) return;
    try { if (audio.paused) { await audio.play(); setMoodPlaying(true); } else { audio.pause(); setMoodPlaying(false); } }
    catch (error) { setMoodPlaying(false); }
  };
  const moodProfiles = {
    bright:{emoji:"☀️",de:"GOLDEN STATE",en:"GOLDEN STATE",nameDe:"Sonnenkind",nameEn:"Sun chaser",color:"gold",lineDe:"Du bringst heute dein eigenes Licht mit.",lineEn:"You bring your own light today.",track:"Sunrise Above the Clouds"},
    calm:{emoji:"🌊",de:"OCEAN MIND",en:"OCEAN MIND",nameDe:"Ruhiger Ozean",nameEn:"Ocean soul",color:"blue",lineDe:"Deine Stärke liegt heute in deiner Ruhe.",lineEn:"Your strength today is in your calm.",track:"Above the Sky"},
    blue:{emoji:"🌧️",de:"SOFT RAIN",en:"SOFT RAIN",nameDe:"Leise Gedanken",nameEn:"Quiet thinker",color:"rain",lineDe:"Auch ein stiller Tag kann dich weiterbringen.",lineEn:"Even a quiet day can move you forward.",track:"Rainfall Memories"},
    bold:{emoji:"⚡",de:"ELECTRIC SOUL",en:"ELECTRIC SOUL",nameDe:"Pure Energie",nameEn:"Electric spirit",color:"storm",lineDe:"Du hast heute Energie, Dinge in Bewegung zu bringen.",lineEn:"You have the energy to set things in motion.",track:"Thunderbolt"},
    dreamy:{emoji:"🌙",de:"MIDNIGHT GLOW",en:"MIDNIGHT GLOW",nameDe:"Nachtträumer",nameEn:"Night dreamer",color:"night",lineDe:"Gönn dir Raum für Ruhe und neue Gedanken.",lineEn:"Make room for rest and new thoughts.",track:"After Dark"}
  };
  const activeMood = { ...moodProfiles[chosenMood], lineDe: dailyMoodText.de, lineEn: dailyMoodText.en };
  const shareMood = async () => {
    const title = en ? "My METEORIFF Mood DNA" : "Meine METEORIFF Mood DNA";
    const message = en ? "My mood today: " + activeMood.nameEn + " — " + activeMood.lineEn + " Soundtrack: " + activeMood.track + ". Discover your mood: https://meteoriff.pages.dev/mood/" : "Mein Mood heute: " + activeMood.nameDe + " — " + activeMood.lineDe + " Soundtrack: " + activeMood.track + ". Entdecke deinen Mood: https://meteoriff.pages.dev/mood/";
    try { if (navigator.share) await navigator.share({title:title,text:message,url:"https://meteoriff.pages.dev/mood/"}); else if (navigator.clipboard) { await navigator.clipboard.writeText(message); window.alert(en?"Mood copied to clipboard.":"Mood wurde kopiert."); } else window.prompt(en?"Copy your mood:":"Kopiere deinen Mood:",message); }
    catch (error) { if (error && error.name !== "AbortError") window.prompt(en?"Copy your mood:":"Kopiere deinen Mood:",message); }
  };
  const [cityQuery, setCityQuery] = useState("");
  const [cityResults, setCityResults] = useState([]);
  const [citySearching, setCitySearching] = useState(false);
  const [cityError, setCityError] = useState("");
  const en = language === "EN";
  const iconFor = k => k === "rain" ? <CloudRain/> : k === "cloud" ? <Cloud/> : k === "moon" ? <Moon/> : k === "snow" ? <Cloud/> : k === "cloudsun" ? <CloudSun/> : <Sun/>;
  useEffect(() => {
    if (route !== "cities" || cityQuery.trim().length < 2) { setCityResults([]); setCityError(""); return; }
    let cancelled = false;
    const timer = setTimeout(async () => {
      setCitySearching(true); setCityError("");
      try {
        const response = await fetch(`/api/cities?q=${encodeURIComponent(cityQuery.trim())}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "City search failed.");
        if (!cancelled) setCityResults(data);
      } catch (error) {
        if (!cancelled) setCityError(error.message);
      } finally { if (!cancelled) setCitySearching(false); }
    }, 350);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [cityQuery, route]);

  const selectCity = (item) => {
    onSelectCity();
    setCity({name:item.name,country:item.country,temp:0,feel:0,condition:"",wind:0,humidity:0,mood:"",sky:"sunny"});
    window.history.pushState({}, "", "/weather/");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  if (route === "cities") return <section className="content-page">
    <button className="page-back" onClick={onBack}><span aria-hidden="true">←</span> {language === "EN" ? "Back" : "Zurück"}</button>
    <div className="page-heading"><span className="eyebrow">{en ? "EXPLORE THE WORLD" : "ENTDECKE DIE WELT"}</span><h1>{en ? "Weather in every city." : "Wetter in jeder Stadt."}</h1><p>{en ? "Find a place anywhere on Earth and see its live weather." : "Finde Orte auf der ganzen Welt und entdecke ihr aktuelles Wetter."}</p></div>
    <div className="city-search-large"><Search/><input value={cityQuery} onChange={e=>setCityQuery(e.target.value)} placeholder={en ? "Search a city or country…" : "Stadt oder Land suchen…"} />{citySearching && <span className="search-spinner">{en?"Searching…":"Suche…"}</span>}</div>
    {cityError && <p className="page-error">{cityError}</p>}
    {cityQuery.trim().length >= 2 ? <><h2>{en?"Search results":"Suchergebnisse"}</h2><div className="city-grid">{cityResults.map((item,i)=><button className="city-card" key={item.id || item.name+i} onClick={()=>selectCity(item)}><span className="city-card-icon"><Globe2/></span><strong>{item.name}</strong><small>{item.region ? item.region+", " : ""}{item.country}</small><span className="city-card-link">{en?"View weather":"Wetter ansehen"} <span>→</span></span></button>)}</div>{!citySearching && cityResults.length===0 && !cityError && <p>{en?"No cities found. Try another spelling.":"Keine Stadt gefunden. Versuche eine andere Schreibweise."}</p>}</>
    : <><h2>{en?"Popular destinations":"Beliebte Städte"}</h2><div className="city-grid">{featuredCities.map(item=><button className="city-card" key={item.name} onClick={()=>selectCity(item)}><span className="city-card-icon"><MapPin/></span><strong>{item.name}</strong><small>{item.country}</small><span className="city-card-link">{en?"View live weather":"Live-Wetter ansehen"} <span>→</span></span></button>)}</div></>}
  </section>;

  if (route === "weather") return <section className="content-page">
    <button className="page-back" onClick={onBack}><span aria-hidden="true">←</span> {language === "EN" ? "Back" : "Zurück"}</button>
    <div className="page-heading"><span className="eyebrow">{en?"LIVE CONDITIONS":"AKTUELLE BEDINGUNGEN"}</span><h1>{en?"Weather forecast":"Wettervorhersage"}</h1><p>{en?"A closer look at the weather where you are — or anywhere you choose.":"Alle wichtigen Wetterdaten für deinen Ort oder eine Stadt deiner Wahl."}</p></div>
    <div className="weather-detail-card"><div><span className="eyebrow">{city.name}, {city.country}</span><div className="detail-temp">{city.temp}°<small>C</small></div><h2>{city.condition || (en?"Loading live conditions…":"Lade aktuelle Wetterdaten…")}</h2></div><div className="detail-stats"><div><Wind/><span>{en?"Wind":"Wind"}</span><strong>{city.wind} km/h</strong></div><div><Droplets/><span>{en?"Humidity":"Luftfeuchtigkeit"}</span><strong>{city.humidity}%</strong></div><div><Sun/><span>{en?"Feels like":"Gefühlt"}</span><strong>{city.feel}°C</strong></div></div></div>
    {weatherLoading && <p className="page-muted">{en?"Updating live weather…":"Aktualisiere Wetterdaten…"}</p>}{weatherError && <p className="page-error">{weatherError}</p>}
    <h2>{en?"Hourly forecast":"Stundenprognose"}</h2><div className="forecast-grid">{forecast.map((item,i)=><div className="forecast-card" key={item.t+i}><small>{item.t}</small>{iconFor(item.k)}<strong>{item.v}°</strong></div>)}</div>
    <h2>{en?"Multi-day outlook":"Weitere Tage"}</h2><div className="forecast-grid">{weatherDays.map((item,i)=><div className="forecast-card" key={item.label+i}><small>{item.label}</small>{iconFor(item.sky)}<strong>{item.max}°</strong><span>{item.min}°</span></div>)}</div>
    <p className="page-note">{en?"Weather data updates automatically. Forecast availability depends on your WeatherAPI plan.":"Die Wetterdaten werden automatisch aktualisiert. Der verfügbare Prognosezeitraum hängt von deinem WeatherAPI-Tarif ab."}</p>
  </section>;

  if (route === "music") return <section className="content-page">
    <button className="page-back" onClick={onBack}><span aria-hidden="true">←</span> {language === "EN" ? "Back" : "Zurück"}</button>
    <div className="page-heading"><span className="eyebrow">METEORIFF SOUND</span><h1>{en?"A soundtrack for every sky.":"Jeder Himmel hat seinen Sound."}</h1><p>{en?"Discover original music moods inspired by weather, seasons and the moment.":"Entdecke Musikstimmungen inspiriert von Wetter, Jahreszeiten und dem Moment."}</p></div>
    <MusicLibrary language={language} city={city} selectedTrackId={selectedTrackId} onSelectTrack={setSelectedTrackId}/>
  </section>;

  return <section className="content-page">
    <button className="page-back" onClick={onBack}><span aria-hidden="true">←</span> {language === "EN" ? "Back" : "Zurück"}</button>
    <div className="page-heading"><span className="eyebrow">{en?"A LITTLE DAILY MAGIC":"TÄGLICH EIN KLEINES WUNDER"}</span><h1>{en?"Your mood. Your forecast.":"Dein Mood. Dein Wetter."}</h1><p>{en?"A small thought for whatever the sky brings today.":"Ein kleiner Gedanke – ganz gleich, was der Himmel heute bringt."}</p></div>
    <div className={"mood-orbit mood-world-"+activeMood.color}>
      <div className="mood-orbit-top"><span className="eyebrow">{en?"YOUR MOMENT, YOUR WAY":"DEIN MOMENT, DEIN GEFÜHL"}</span><span className="mood-live-dot"/> <small>{en?"MOOD CHECK-IN":"STIMMUNGS-CHECK-IN"}</small></div>
      <h2>{en?"How are you feeling right now?":"Wie fühlst du dich gerade?"}</h2>
      <p>{en?"Pick the feeling closest to you. METEORIFF will shape a little moment around it.":"Wähle das Gefühl, das gerade am besten passt. METEORIFF gestaltet daraus deinen kleinen Moment."}</p>
      <div className="mood-choices">
        {[{id:"bright",emoji:"☀️",de:"Leicht & glücklich",en:"Bright & happy",subde:"Lass die gute Energie weiterziehen.",suben:"Let the good energy carry you.",thoughtde:"Heute darf sich Leichtigkeit gross anfühlen.",thoughten:"Let lightness take up space today.",track:"Sunrise Above the Clouds"},{id:"calm",emoji:"🌊",de:"Ruhig & gelassen",en:"Calm & peaceful",subde:"Atme durch und komm bei dir an.",suben:"Breathe out and settle in.",thoughtde:"Du musst nicht alles heute lösen. Ein ruhiger Moment reicht.",thoughten:"You don't have to solve it all today. One calm moment is enough.",track:"Above the Sky"},{id:"blue",emoji:"🌧️",de:"Nachdenklich",en:"A little reflective",subde:"Auch leise Tage haben ihren Wert.",suben:"Quiet days have their own kind of beauty.",thoughtde:"Du darfst langsam sein. Auch das ist ein Weg nach vorn.",thoughten:"You are allowed to move slowly. That is still moving forward.",track:"Rainfall Memories"},{id:"bold",emoji:"⚡",de:"Voller Energie",en:"Full of energy",subde:"Nutze den Schwung für etwas Schönes.",suben:"Use that spark for something good.",thoughtde:"Deine Energie ist heute der Anfang von etwas Gutem.",thoughten:"Your energy can be the beginning of something good.",track:"Thunderbolt"},{id:"dreamy",emoji:"🌙",de:"Müde & verträumt",en:"Sleepy & dreamy",subde:"Mach es dir leicht und gemütlich.",suben:"Keep it soft and easy.",thoughtde:"Nicht jeder Tag muss laut sein, um besonders zu sein.",thoughten:"Not every day has to be loud to be special.",track:"After Dark"}].map(m=><button className={"mood-choice "+(chosenMood===m.id?"selected":"")} onClick={()=>playMoodTrack(m.id)} key={m.id}><span className="mood-choice-emoji">{m.emoji}</span><strong>{en?m.en:m.de}</strong><small>{en?m.suben:m.subde}</small></button>)}
      </div>
      <div className="mood-result">
        <div><span className="eyebrow">{en?"YOUR METEORIFF MOMENT":"DEIN METEORIFF-MOMENT"}</span><p>{dailyMoodText[en?"en":"de"]}</p></div>
        <div className="mood-result-track"><Music2/><span>{en?"SOUNDTRACK MATCH":"PASSENDER SOUNDTRACK"}</span><strong>{({bright:"Sunrise Above the Clouds",calm:"Above the Sky",blue:"Rainfall Memories",bold:"Thunderbolt",dreamy:"After Dark"})[chosenMood]}</strong></div>
      </div>
      <div className="mood-dna-card">
        <div className="mood-dna-top"><span>{en?"YOUR MOOD DNA":"DEINE MOOD DNA"}</span><span>METEORIFF ✦</span></div>
        <div className="mood-dna-main"><span className="mood-dna-emoji">{activeMood.emoji}</span><div><small>{en?"TODAY'S MOOD SIGNATURE":"DEINE STIMMUNGS-SIGNATUR"}</small><h3>{en?activeMood.nameEn:activeMood.nameDe}</h3><strong>{activeMood[en?"en":"de"]}</strong></div></div>
        <p>{en?activeMood.lineEn:activeMood.lineDe}</p>
        <div className="mood-dna-cover"><img src={musicLibrary.find(item=>item.id===moodTrackIds[chosenMood])?.cover} alt={musicLibrary.find(item=>item.id===moodTrackIds[chosenMood])?.title}/></div>
        <div className="mood-dna-footer"><span><Music2/> {musicLibrary.find(item=>item.id===moodTrackIds[chosenMood])?.title}</span><button type="button" onClick={toggleMoodTrack}>{moodPlaying?(en?"Pause":"Pausieren"):(en?"Play soundtrack":"Musik abspielen")} {moodPlaying?"Ⅱ":"▶"}</button><button type="button" onClick={shareMood}>{en?"Share my Mood":"Mood teilen"} <span>↗</span></button></div>
        <audio ref={moodAudioRef} preload="none" onEnded={()=>setMoodPlaying(false)} onPause={()=>setMoodPlaying(false)} onPlay={()=>setMoodPlaying(true)} />
      </div>
    </div>
    <div className="daily-mood-card"><Sparkles/><span className="eyebrow">{en ? (moodDayType === "fun" ? "TODAY: A LITTLE FUN" : "TODAY: A LITTLE MOTIVATION") : (moodDayType === "fun" ? "HEUTE: EINE PORTION HUMOR" : "HEUTE: EIN SCHUB MOTIVATION")}</span><blockquote>“{dailyMoodText[en?"en":"de"]}”</blockquote></div>
  </section>;
}

function MusicLibrary({ language, city, selectedTrackId, onSelectTrack }) {
  const audioRef = React.useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [audioError, setAudioError] = useState(false);
  const en = language === "EN";
  const recommended = tracks[city.sky]?.id || "sunrise";
  const active = musicLibrary.find(track => track.id === selectedTrackId) || musicLibrary[0];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.src = active.file;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
    setPlaying(false);
    setAudioError(false);
  }, [active.id]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) { await audio.play(); setPlaying(true); }
      else { audio.pause(); setPlaying(false); }
    } catch (_) { setAudioError(true); setPlaying(false); }
  };
  const formatTime = value => {
    if (!Number.isFinite(value)) return "0:00";
    return Math.floor(value / 60) + ":" + String(Math.floor(value % 60)).padStart(2, "0");
  };
  const chooseTrack = id => {
    onSelectTrack(id);
    if (audioRef.current) { audioRef.current.pause(); setPlaying(false); }
  };

  return <section className="meteoriff-music-library">
    <div className="page-heading"><span className="eyebrow">METEORIFF ORIGINAL SOUNDTRACK</span><h1>{en ? "A soundtrack for every sky." : "Jeder Himmel hat seinen Sound."}</h1><p>{en ? "Eight original instrumentals, matched to weather and mood." : "Acht eigene Instrumentals – passend zu Wetter und Stimmung."}</p></div>
    <div className="music-feature">
      <div className="music-feature-art"><img src={active.cover} alt={active.title+" cover"} /><div className="feature-sun"/></div>
      <div className="music-player-content">
        <span className="eyebrow">{en ? "NOW SELECTED" : "AUSGEWÄHLTER TRACK"}</span>
        <h2>{active.title}</h2>
        <p>{en ? "Weather mood: " : "Wetter-Mood: "}{active.mood}</p>
        <audio ref={audioRef} preload="metadata" onTimeUpdate={e=>setCurrentTime(e.currentTarget.currentTime)} onLoadedMetadata={e=>setDuration(e.currentTarget.duration)} onEnded={()=>setPlaying(false)} onError={()=>{setAudioError(true);setPlaying(false);}} />
        <div className="music-progress-row">
          <span>{formatTime(currentTime)}</span>
          <input aria-label={en ? "Track position" : "Wiedergabeposition"} type="range" min="0" max={duration || 0} step="0.1" value={Math.min(currentTime,duration || 0)} onChange={e=>{if(audioRef.current)audioRef.current.currentTime=Number(e.target.value);}} />
          <span>{formatTime(duration)}</span>
        </div>
        <div className="music-player-actions">
          <button onClick={()=>chooseTrack(musicLibrary[(musicLibrary.findIndex(t=>t.id===active.id)+musicLibrary.length-1)%musicLibrary.length].id)} aria-label={en?"Previous track":"Vorheriger Track"}><SkipBack/></button>
          <button className="play-button" onClick={togglePlayback} aria-label={playing?(en?"Pause":"Pause"):(en?"Play":"Abspielen")}>{playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</button>
          <button onClick={()=>chooseTrack(musicLibrary[(musicLibrary.findIndex(t=>t.id===active.id)+1)%musicLibrary.length].id)} aria-label={en?"Next track":"Nächster Track"}><SkipForward/></button>
          <Volume2/>
          <input aria-label={en?"Volume":"Lautstärke"} type="range" min="0" max="1" step="0.01" value={volume} onChange={e=>setVolume(Number(e.target.value))}/>
        </div>
        {audioError && <p className="page-error">{en ? "Audio file not found. The MP3 files still need to be uploaded to the site's public/music folder." : "Audiodatei nicht gefunden. Die MP3-Dateien müssen noch in den Ordner public/music der Website hochgeladen werden."}</p>}
      </div>
    </div>
    <h2>{en ? "All eight sound worlds" : "Alle acht Soundwelten"}</h2>
    <div className="meteoriff-track-grid">{musicLibrary.map((track,index)=><button type="button" className={"meteoriff-track-card"+(active.id===track.id?" is-active":"")} key={track.id} onClick={()=>chooseTrack(track.id)}>
      <span className={"sound-art sound-"+(["sunny","rain","storm","snow","cloud","summer","night","rainbow"][index])}><img src={track.cover} alt={track.title+" cover"} loading="lazy"/><span className="cover-fallback"><Music2/></span></span>
      <strong>{track.title}</strong><small>{track.mood}</small><span className="track-select-label">{active.id===track.id?(en?"SELECTED":"AUSGEWÄHLT"):(en?"PLAY TRACK":"TRACK WÄHLEN")}</span>
    </button>)}</div>
    <p className="page-note">{en ? "Playback starts only when you press Play. Use the playlist to change tracks." : "Die Wiedergabe startet erst, wenn du auf Abspielen drückst. Über die Trackliste kannst du jederzeit wechseln."}</p>
  </section>;
}

function App() {
  const [city, setCity] = useState(cities[0]);
  const [query, setQuery] = useState("");
  const [cityResults, setCityResults] = useState([]);
  const [citySearchLoading, setCitySearchLoading] = useState(false);
  const [citySearchError, setCitySearchError] = useState("");
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [returnRoute, setReturnRoute] = useState("home");
  const [route, setRoute] = useState(() => {
    const path = window.location.pathname.replace(/^\/+|\/+$/g, "");
    return ["weather","music","cities","mood"].includes(path) ? path : "home";
  });
  const navigate = (next) => {
    const path = next === "home" ? "/" : `/${next}/`;
    window.history.pushState({}, "", path);
    setRoute(next);
    setActiveTab(next === "home" ? "Home" : next[0].toUpperCase()+next.slice(1));
    setPanel("");
    setShowSearch(false);
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const [language, setLanguage] = useState("DE");
  const [showSearch, setShowSearch] = useState(false);
  const [panel, setPanel] = useState("");
  const [notice, setNotice] = useState("");
  const [weatherHourly, setWeatherHourly] = useState([]);
  const [weatherDays, setWeatherDays] = useState([]);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");
  const [cityTimeZone, setCityTimeZone] = useState("Europe/Zurich");
  const [clockNow, setClockNow] = useState(() => Date.now());
  const [moodIndex, setMoodIndex] = useState(0);
  const [smartMomentsEnabled, setSmartMomentsEnabled] = useState(() => { try { return localStorage.getItem("meteoriff-smart-moments") === "on"; } catch { return false; } });
  const [smartMoment, setSmartMoment] = useState(null);
  const [rainExpectedSoon, setRainExpectedSoon] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState(() => typeof Notification !== "undefined" ? Notification.permission : "unsupported");

  useEffect(() => {
    let cancelled = false;
    const loadWeather = async () => {
      setWeatherLoading(true);
      setWeatherError("");
      try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city.name)}&lang=${language.toLowerCase()}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Wetterdaten konnten nicht geladen werden.");
        if (cancelled) return;

        const current = data.current;
        if (data.location?.tz_id) setCityTimeZone(data.location.tz_id);
        const conditionText = current.condition?.text || "Unbekannt";
        const conditionLower = conditionText.toLowerCase();
        const sky = current.snow_cm > 0 || conditionLower.includes("snow") || conditionLower.includes("schnee") ? "snow"
          : conditionLower.includes("thunder") || conditionLower.includes("gewitter") ? "rain"
          : current.precip_mm > 0 || conditionLower.includes("rain") || conditionLower.includes("regen") || conditionLower.includes("drizzle") ? "rain"
          : current.cloud > 65 ? "cloud"
          : "sunny";
        const weatherTrackId = conditionLower.includes("thunder") || conditionLower.includes("gewitter") ? "thunderbolt"
          : sky === "snow" ? "frozen"
          : sky === "rain" ? "rainfall"
          : (current.is_day === 0) ? "afterdark"
          : current.temp_c >= 30 ? "summer"
          : sky === "cloud" ? "above"
          : "sunrise";
        setCity(previous => ({
          ...previous,
          country: data.location?.country || previous.country,
          temp: Math.round(current.temp_c),
          feel: Math.round(current.feelslike_c),
          condition: conditionText,
          wind: Math.round(current.wind_kph),
          humidity: current.humidity,
          sky,
          weatherTrackId
        }));

        const now = Math.floor(Date.now() / 1000);
        const allHours = (data.forecast?.forecastday || []).flatMap(day => day.hour || []);
        const hours = allHours
          .filter(hour => hour.time_epoch >= now)
          .filter((hour, index) => index % 3 === 0)
          .slice(0, 5)
          .map(hour => ({
            t: new Intl.DateTimeFormat(language === "DE" ? "de-CH" : "en-GB", {
              timeZone: data.location?.tz_id || "UTC", hour: "2-digit", minute: "2-digit", hour12: false
            }).format(new Date(hour.time_epoch * 1000)),
            v: Math.round(hour.temp_c),
            k: hour.snow_cm > 0 ? "snow"
              : hour.will_it_snow ? "snow"
              : hour.will_it_rain || hour.precip_mm > 0 ? "rain"
              : hour.cloud > 65 ? "cloud" : "sun"
          }));
        setWeatherHourly(hours);
        const nextThreeHours = allHours.filter(hour => hour.time_epoch >= now && hour.time_epoch <= now + 3 * 60 * 60);
        setRainExpectedSoon(nextThreeHours.some(hour => hour.will_it_rain || hour.will_it_snow || hour.precip_mm >= 0.2 || hour.snow_cm > 0));

        const days = (data.forecast?.forecastday || []).map(day => ({
          label: new Date(day.date + "T12:00:00Z").toLocaleDateString(language === "DE" ? "de-CH" : "en-GB", {
            weekday: "short", timeZone: data.location?.tz_id || "UTC"
          }),
          max: Math.round(day.day.maxtemp_c),
          min: Math.round(day.day.mintemp_c),
          sky: day.day.daily_will_it_snow ? "snow"
            : day.day.daily_will_it_rain ? "rain"
            : day.day.avg_cloud > 65 ? "cloud" : "sun"
        }));
        setWeatherDays(days);
      } catch (error) {
        if (!cancelled) setWeatherError(error.message || "Wetterdaten sind momentan nicht verfügbar.");
      } finally {
        if (!cancelled) setWeatherLoading(false);
      }
    };
    loadWeather();
    return () => { cancelled = true; };
  }, [city.name, language]);
  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      setCityResults([]);
      setCitySearchError("");
      setCitySearchLoading(false);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      setCitySearchLoading(true);
      setCitySearchError("");
      try {
        const response = await fetch(`/api/cities?q=${encodeURIComponent(term)}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || (language === "EN" ? "City search failed." : "Stadtsuche fehlgeschlagen."));
        if (!cancelled) setCityResults(Array.isArray(data) ? data : []);
      } catch (error) {
        if (!cancelled) {
          setCityResults([]);
          setCitySearchError(error.message || (language === "EN" ? "City search unavailable." : "Stadtsuche momentan nicht verfügbar."));
        }
      } finally {
        if (!cancelled) setCitySearchLoading(false);
      }
    }, 300);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [query, language]);

  useEffect(() => {
    const timer = setInterval(() => setClockNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const cityLocalTime = new Intl.DateTimeFormat(language === "DE" ? "de-CH" : "en-GB", {
    timeZone: cityTimeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  }).format(clockNow);
  const track = musicLibrary.find(item => item.id === (city.weatherTrackId || tracks[city.sky]?.id)) || tracks[city.sky];
  const toggleSmartMoments = async () => {
    if (!smartMomentsEnabled) {
      let permission = notificationPermission;
      if (typeof Notification !== "undefined" && permission === "default") {
        try { permission = await Notification.requestPermission(); } catch { permission = "denied"; }
        setNotificationPermission(permission);
      }
      setSmartMomentsEnabled(true);
      try { localStorage.setItem("meteoriff-smart-moments", "on"); } catch {}
      setSmartMoment({ title: language === "EN" ? "Smart Moments are on" : "Smart Moments sind aktiv", body: language === "EN" ? "METEORIFF will create weather moments at 07:00, 12:00 and 20:00 while the app is open." : "METEORIFF überrascht dich um 07:00, 12:00 und 20:00 – solange die App geöffnet ist.", kind: "welcome" });
    } else {
      setSmartMomentsEnabled(false);
      try { localStorage.setItem("meteoriff-smart-moments", "off"); } catch {}
      setSmartMoment({ title: language === "EN" ? "Smart Moments paused" : "Smart Moments pausiert", body: language === "EN" ? "You can turn them back on anytime." : "Du kannst sie jederzeit wieder einschalten.", kind: "welcome" });
    }
  };
  useEffect(() => {
    if (!smartMomentsEnabled) return;
    const checkMoment = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: cityTimeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
      const hour = Number(values.hour), minute = Number(values.minute);
      const slot = hour === 7 ? "morning" : hour === 12 ? "midday" : hour === 20 ? "evening" : "";
      if (!slot || minute > 9) return;
      const dayKey = values.year + values.month + values.day;
      const key = "meteoriff-smart-fired-" + city.name + "-" + dayKey + "-" + slot;
      try { if (localStorage.getItem(key)) return; } catch {}
      let title, body, kind = slot;
      if (slot === "morning" && rainExpectedSoon) {
        title = language === "EN" ? "Don't forget your umbrella! ☔" : "Regenschirm nicht vergessen! ☔";
        body = language === "EN" ? "Rain is expected in the next few hours in " + city.name + ". Take an umbrella with you." : "In " + city.name + " wird in den nächsten Stunden Regen erwartet. Pack deinen Schirm ein!";
        kind = "rain";
      } else if (slot === "morning") {
        title = language === "EN" ? "A fresh start awaits ☀️" : "Ein neuer Tag wartet auf dich ☀️";
        body = language === "EN" ? "Take a breath, check the sky and make today yours." : "Einmal durchatmen, kurz zum Himmel schauen und den Tag zu deinem machen.";
      } else if (slot === "midday") {
        title = rainExpectedSoon ? (language === "EN" ? "A change in the sky 🌦️" : "Der Himmel verändert sich 🌦️") : (language === "EN" ? "Take a little sunshine break ☀️" : "Zeit für eine kleine Pause ☀️");
        body = rainExpectedSoon ? (language === "EN" ? "Keep an eye on the weather in " + city.name + "." : "Behalte das Wetter in " + city.name + " im Blick.") : (language === "EN" ? "A little break can change your whole day." : "Eine kleine Pause kann deinem Tag richtig guttun.");
      } else {
        title = language === "EN" ? "Time to slow down 🌙" : "Zeit, runterzufahren 🌙";
        body = language === "EN" ? "Let the day fade out with a soundtrack that fits your sky." : "Lass den Tag mit einem Soundtrack ausklingen, der zu deinem Himmel passt.";
      }
      try { localStorage.setItem(key, "sent"); } catch {}
      setSmartMoment({ title, body, kind });
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        try { new Notification(title, { body, tag: key }); } catch {}
      }
    };
    checkMoment();
    const timer = setInterval(checkMoment, 30000);
    return () => clearInterval(timer);
  }, [smartMomentsEnabled, cityTimeZone, city.name, rainExpectedSoon, language]);
  useEffect(() => {
    if (!smartMoment) return;
    const timer = setTimeout(() => setSmartMoment(null), 12000);
    return () => clearTimeout(timer);
  }, [smartMoment]);
  const navKeys = ["home","weather","music","cities","mood"];
  useEffect(() => {
    const onPop = () => {
      const path = window.location.pathname.replace(/^\/+|\/+$/g, "");
      const next = ["weather","music","cities","mood"].includes(path) ? path : "home";
      setRoute(next);
      setActiveTab(next === "home" ? "Home" : next[0].toUpperCase()+next.slice(1));
      setPanel("");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const moodMessages = language === "EN" ? ["Make today your kind of sunshine.","A little rain can make room for a brighter story.","Take a breath. Your moment is here."] : ["Mach heute zu deinem Sonnentag.","Nach Regen kommt wieder Licht.","Atme durch. Dieser Moment gehört dir."];
  const en = language === "EN";
  const onBack = () => navigate("home");
  const tr = copy[language];
  const cityCountry = tr.countries[city.country] || city.country;
  const condition = tr.conditions[city.condition] || city.condition;
  const demoForecast = useMemo(() => city.sky === "rain"
    ? [{t:copy[language].nowTime,v:9,k:"rain"},{t:"15 Uhr",v:9,k:"rain"},{t:"18 Uhr",v:8,k:"cloud"},{t:"21 Uhr",v:7,k:"moon"},{t:"00 Uhr",v:6,k:"moon"}]
    : city.sky === "snow"
    ? [{t:copy[language].nowTime,v:3,k:"snow"},{t:"15 Uhr",v:2,k:"snow"},{t:"18 Uhr",v:1,k:"cloud"},{t:"21 Uhr",v:0,k:"moon"},{t:"00 Uhr",v:-1,k:"moon"}]
    : [{t:copy[language].nowTime,v:city.temp,k:"sun"},{t:"15 Uhr",v:city.temp+2,k:"sun"},{t:"18 Uhr",v:city.temp,k:"cloudsun"},{t:"21 Uhr",v:city.temp-3,k:"moon"},{t:"00 Uhr",v:city.temp-4,k:"moon"}], [city, language]);
  const forecast = weatherHourly.length ? weatherHourly : demoForecast;
  const chooseCity = c => { setCity(previous => ({...previous, name:c.name, country:c.country || c.region || previous.country})); setQuery(""); setCityResults([]); setCitySearchError(""); setShowSearch(false); };
  const iconFor = k => k === "rain" ? <CloudRain/> : k === "cloud" ? <Cloud/> : k === "moon" ? <Moon/> : k === "snow" ? <Cloud/> : k === "cloudsun" ? <CloudSun/> : <Sun/>;

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={(e) => {e.preventDefault();navigate("home");}}><span className="brand-mark"><CloudSun size={30}/><Music2 size={17}/></span><span><strong>METEO<span>RIFF</span></strong><small>FEEL THE FORECAST. PLAY YOUR MOOD.</small></span></a>
      <nav>{tr.nav.map((t,i)=><button key={t} className={route===navKeys[i]?"nav-active":""} onClick={()=>navigate(navKeys[i])}>{[<Sun/>,<Cloud/>,<Music2/>,<MapPin/>,<Smile/>][i]}<span>{t}</span></button>)}</nav>
      <div className="top-actions"><button className={"smart-bell" + (smartMomentsEnabled ? " is-on" : "")} onClick={toggleSmartMoments} aria-label={language === "EN" ? "Toggle Smart Moments" : "Smart Moments einschalten oder pausieren"} title={language === "EN" ? "Smart Moments" : "Smart Moments"}><Sparkles size={17}/></button><button className="language" onClick={()=>setLanguage(language==="DE"?"EN":"DE")} aria-label="Change language"><Globe2 size={16}/>{language}⌄</button><button className="icon-button" onClick={()=>setShowSearch(!showSearch)} aria-label="Stadt suchen"><Search/></button></div>
    </header>

    {route === "home" && showSearch && <div className="search-popover"><Search size={18}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder={tr.search}/><button onClick={()=>setShowSearch(false)}>{tr.close}</button>{query.trim().length >= 2 && <div className="search-results">{citySearchLoading && <p>{language === "EN" ? "Searching cities…" : "Städte werden gesucht…"}</p>}{citySearchError && <p>{citySearchError}</p>}{!citySearchLoading && !citySearchError && cityResults.map((c,i)=><button key={`${c.id || c.name}-${c.country}-${i}`} onClick={()=>chooseCity(c)}>{c.name}{c.region ? `, ${c.region}` : ""}, {c.country}</button>)}{!citySearchLoading && !citySearchError && cityResults.length===0 && <p>{language === "EN" ? "No cities found. Try another spelling." : "Keine Stadt gefunden. Versuche eine andere Schreibweise."}</p>}</div>}</div>}

    {route === "home" && <section className={`hero hero-${city.sky}`}>
      <WeatherScene sky={city.sky}/>
      <div className="hero-content">
        <div className="weather-copy">
          <button className="city-select" onClick={()=>setShowSearch(!showSearch)}><MapPin size={18}/>{city.name}, {cityCountry}<span>⌄</span></button>
          <div className="now-label">{tr.now} <span className="live-dot"/>{weatherLoading ? (language === "EN" ? " UPDATING" : " LÄDT") : ""}<span className="city-local-clock">{language === "EN" ? "LOCAL TIME" : "ORTSZEIT"} {cityLocalTime}</span></div>{weatherError && <div className="weather-error">{weatherError}</div>}
          <div className="temperature"><span className="weather-symbol">{iconFor(city.sky)}</span><strong>{city.temp}°</strong><span className="degree">C</span></div>
          <div className="condition">{condition}</div>
          <div className="weather-meta"><span>{tr.feel} {city.feel}°</span><i/> <span><Wind size={14}/> {city.wind} km/h</span><i/> <span><Droplets size={14}/> {city.humidity}%</span></div>
        </div>
        <div className="speech-card"><Sparkles size={17}/><p>{city.sky==="rain"?tr.rain:city.sky==="snow"?tr.snow:tr.sunny}</p></div>
        {smartMoment && <div className={"smart-moment-toast smart-moment-" + smartMoment.kind} role="status"><button className="smart-moment-close" onClick={()=>setSmartMoment(null)} aria-label={language === "EN" ? "Dismiss" : "Schliessen"}>×</button><span className="smart-moment-label"><Sparkles size={13}/> METEORIFF SMART MOMENT</span><strong>{smartMoment.title}</strong><p>{smartMoment.body}</p></div>}
        <Mascot sky={city.sky}/>
        <div className="forecast-strip"><div className="strip-title">{tr.hourly}</div>{forecast.map((f,i)=><div className={i===0?"forecast-item current":"forecast-item"} key={f.t}><small>{f.t}</small>{iconFor(f.k)}<strong>{f.v}°</strong></div>)}</div>
        <div className="week-strip"><div className="strip-title">{tr.days}</div>{(weatherDays.length ? weatherDays : tr.weekDays.map((d,i)=>({label:d,max:city.temp+2-i,min:city.temp-5-i,sky:i===2?"rain":i===1?"cloudsun":"sun"}))).map((d,i)=><div className="week-item" key={d.label+i}><small>{d.label}</small>{iconFor(d.sky)}<strong>{d.max}°</strong><span>{d.min}°</span></div>)}</div>
      </div>
      <div className="hero-experiences">
        <button className="experience-card experience-sound" onClick={()=>navigate("music")} style={{"--experience-cover":`url("${track.cover}")`}}>
          <span className="experience-kicker"><span className="experience-pulse"/> {language==="EN"?"THE SOUND OF RIGHT NOW":"DER SOUND VON JETZT"}</span>
          <span className="experience-main-title">{language==="EN"?"Your sky. Your sound.":"Dein Himmel. Dein Sound."}</span>
          <span className="experience-description">{language==="EN"?"A soundtrack made for the weather above you.":"Ein Soundtrack, passend zu deinem aktuellen Wetter."}</span>
          <span className="experience-footer"><span className="experience-cover"><img src={track.cover} alt="" /></span><span className="experience-track"><strong>{track.title}</strong><small>{language==="EN"?"YOUR WEATHER SOUNDTRACK":"DEIN WETTER-SOUNDTRACK"}</small></span><span className="experience-arrow">↗</span></span>
        </button>
        <button className="experience-card experience-mood" onClick={()=>navigate("mood")}>
          <span className="experience-icon"><Smile/></span><span className="experience-kicker">{language==="EN"?"A LITTLE DAILY MAGIC":"DEIN TÄGLICHER MOMENT"}</span>
          <strong>{language==="EN"?"Mood of the day":"Mood des Tages"}</strong>
          <small>{language==="EN"?"Fresh thoughts. Your kind of mood.":"Neue Gedanken. Passend zu deiner Stimmung."}</small><span className="experience-arrow">↗</span>
        </button>
        <button className="experience-card experience-world" onClick={()=>navigate("cities")}>
          <span className="experience-icon"><Globe2/></span><span className="experience-kicker">{language==="EN"?"EXPLORE THE PLANET":"ENTDECKE DIE WELT"}</span>
          <strong>{language==="EN"?"World Sky":"Wetter weltweit"}</strong>
          <small>{language==="EN"?"Step into weather around the world.":"Entdecke Wetterwelten rund um den Globus."}</small><span className="experience-arrow">↗</span>
        </button>
        <button className="experience-card experience-share" onClick={async()=>{try{if(navigator.share){await navigator.share({title:"METEORIFF",text:city.name+" "+city.temp+"°C – "+condition,url:location.href});}else{await navigator.clipboard.writeText(location.href);setNotice(language==="EN"?"Skyprint link copied":"Skyprint-Link kopiert");}}catch(e){setNotice(language==="EN"?"Sharing unavailable":"Teilen nicht verfügbar");}}}>
          <span className="experience-icon"><Share2/></span><span className="experience-kicker">{language==="EN"?"CAPTURE THIS MOMENT":"HALTE DEN MOMENT FEST"}</span>
          <strong>{language==="EN"?"Create your Skyprint":"Dein Skyprint"}</strong>
          <small>{language==="EN"?"A weather card worth sharing.":"Deine Wetterstimmung als Share-Karte."}</small><span className="experience-arrow">↗</span>
        </button>
      </div>
    </section>}
    {route !== "home" && <FullPage route={route} language={language} city={city} setCity={setCity} forecast={forecast} weatherDays={weatherDays} weatherLoading={weatherLoading} weatherError={weatherError} moodMessages={moodMessages} moodIndex={moodIndex} setMoodIndex={setMoodIndex} onBack={()=>navigate(route === "weather" && returnRoute === "cities" ? "cities" : "home")} onSelectCity={()=>setReturnRoute("cities")}/>}
    {panel && route === "home" && <section className="detail-panel"><button onClick={()=>{setPanel("");setNotice("");}}>{tr.close} ✕</button><h2>{panel==="Weather"?(language==="EN"?"Weather forecast":"Wettervorhersage"):panel==="Music"?(language==="EN"?"Weather soundtracks":"Wetter-Soundtracks"):panel==="Cities"?(language==="EN"?"Explore cities":"Städte entdecken"):(language==="EN"?"Daily mood":"Tages-Mood")}</h2>{notice && <p>{notice}</p>}{panel==="Cities" && cities.map(c=><button key={c.name} onClick={()=>{chooseCity(c);setPanel("");}}>{c.name}, {tr.countries[c.country]||c.country} · {c.temp}°C</button>)}{panel==="Weather" && <p>{city.name}: {forecast.map(x=>x.t+" "+x.v+"°").join(" · ")}</p>}{panel==="Music" && <p>{language==="EN"?"Audio tracks are not connected yet; playback is not available.":"Musikdateien sind noch nicht eingebunden; Wiedergabe ist noch nicht verfügbar."} {track.title}</p>}{panel==="Mood" && <><p>{moodMessages[moodIndex]}</p><button onClick={()=>setMoodIndex((moodIndex+1)%moodMessages.length)}>{language==="EN"?"Another mood":"Neuer Mood"}</button></>}</section>}
    <footer><span>© 2026 METEORIFF</span><span>WEATHER HAS A SOUNDTRACK <Music2 size={13}/></span><span>{tr.tagline}</span></footer>
  </main>;
}

createRoot(document.getElementById("root")).render(<App/>);