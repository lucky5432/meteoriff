import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Cloud, CloudMoon, CloudRain, CloudSun, Globe2, Headphones, Heart, MapPin, Moon, Music2, Pause, Play, Search, Share2, Shuffle, SkipBack, SkipForward, Sun, Wind, Droplets, Smile, Sparkles, Volume2 } from "lucide-react";
import "./style.css";

const cities = [
  { name: "Zürich", country: "Switzerland", lat: 47.3769, lon: 8.5417, temp: 12, feel: 13, condition: "Sonnig", wind: 8, humidity: 52, mood: "Sunny Vibes", sky: "sunny" },
  { name: "London", country: "United Kingdom", temp: 9, feel: 7, condition: "Leichter Regen", wind: 14, humidity: 78, mood: "Rainy Day", sky: "rain" },
  { name: "Tokyo", country: "Japan", temp: 18, feel: 19, condition: "Wolkig", wind: 6, humidity: 61, mood: "Cloud Nine", sky: "cloud" },
  { name: "Reykjavík", country: "Iceland", temp: 3, feel: 0, condition: "Schneeschauer", wind: 19, humidity: 83, mood: "Winter Dreams", sky: "snow" }
];

const normalizeCityCountry = (name, country) => {
  const normalizedName = String(name || "").trim().normalize("NFC").toLocaleLowerCase("de-CH");
  if (normalizedName === "zürich" || normalizedName === "zurich") return "Switzerland";
  return country || "";
};
const normalizeCityCoordinates = (name, lat, lon) => {
  const normalizedName = String(name || "").trim().normalize("NFC").toLocaleLowerCase("de-CH");
  if (normalizedName === "zürich" || normalizedName === "zurich") return { lat: 47.3769, lon: 8.5417 };
  return Number.isFinite(Number(lat)) && Number.isFinite(Number(lon)) ? { lat: Number(lat), lon: Number(lon) } : {};
};
const normalizeCityTimeZone = (name, timeZone) => {
  const normalizedName = String(name || "").trim().normalize("NFC").toLocaleLowerCase("de-CH");
  return normalizedName === "zürich" || normalizedName === "zurich" ? "Europe/Zurich" : (timeZone || "UTC");
};
const countryCodes = {"Switzerland":"CH","Schweiz":"CH","United States":"US","United States of America":"US","USA":"US","United Kingdom":"GB","Germany":"DE","Deutschland":"DE","France":"FR","Japan":"JP","Iceland":"IS","Island":"IS","United Arab Emirates":"AE","Singapore":"SG","Australia":"AU","South Africa":"ZA","Brazil":"BR","Canada":"CA","Italy":"IT","Spain":"ES","Austria":"AT","Netherlands":"NL","Belgium":"BE","Portugal":"PT","Ireland":"IE","Norway":"NO","Sweden":"SE","Denmark":"DK","Finland":"FI","Poland":"PL","Türkiye":"TR","Turkey":"TR","India":"IN","China":"CN","South Korea":"KR","New Zealand":"NZ","Mexico":"MX","Argentina":"AR","Egypt":"EG","Saudi Arabia":"SA","Thailand":"TH","Indonesia":"ID","Greece":"GR","Ukraine":"UA","Czechia":"CZ","Czech Republic":"CZ","Romania":"RO","Croatia":"HR","Serbia":"RS","Hungary":"HU","Luxembourg":"LU"};
const localizeCountry = (country, language) => {
  if (!country) return "";
  const code = countryCodes[country] || country;
  try { return new Intl.DisplayNames([language === "DE" ? "de-CH" : "en"], { type: "region" }).of(code) || country; }
  catch { return country; }
};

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
    feel:"Gefühlte Temperatur", search:"Stadt suchen …", close:"Schliessen", noCity:"Keine Demo-Stadt gefunden.",
    conditions:{"Sonnig":"Sonnig","Leichter Regen":"Leichter Regen","Wolkig":"Wolkig","Schneeschauer":"Schneeschauer"},
    countries:{"Schweiz":"Schweiz","Switzerland":"Schweiz","United Kingdom":"Vereinigtes Königreich","Japan":"Japan","Island":"Island","Iceland":"Island"},
    rain:"Auch Regentage haben ihren eigenen Soundtrack.", snow:"Draussen kalt. Drinnen voller Magie.",
    sunny:"Sonne im Gesicht. Lieblingssong im Ohr. Dein Moment.",
    hourly:"STUNDEN-ÜBERSICHT", days:"DIE NÄCHSTEN TAGE", nowTime:"Jetzt", weekDays:["Di","Mi","Do","Fr","Sa"],
    actions:["Wetter-Soundtracks","Wetterkarte teilen","Tages-Mood & Sprüche","3-Tage-Prognose","Städte weltweit"],
    tagline:"Ein kleines bisschen Magie bei jedem Wetter."
  },
  EN: {
    nav:["Home","Weather","Music","Cities","Mood"], now:"WEATHER RIGHT NOW",
    feel:"Feels like", search:"Search for a city …", close:"Close", noCity:"No demo city found.",
    conditions:{"Sonnig":"Sunny","Leichter Regen":"Light rain","Wolkig":"Cloudy","Schneeschauer":"Snow showers"},
    countries:{"Schweiz":"Switzerland","Switzerland":"Switzerland","United Kingdom":"United Kingdom","Japan":"Japan","Island":"Iceland","Iceland":"Iceland"},
    rain:"Even rainy days have their own soundtrack.", snow:"Cold outside. A little magic inside.",
    sunny:"Sun on your face. Your favourite song in your ears. Your moment.",
    hourly:"HOURLY FORECAST", days:"THE NEXT FEW DAYS", nowTime:"Now", weekDays:["Tue","Wed","Thu","Fri","Sat"],
    actions:["Weather soundtracks","Share weather card","Daily mood & quotes","3-day forecast","Cities worldwide"],
    tagline:"A little bit of magic in every kind of weather."
  }
};

function WeatherScene({ sky, isNight }) {
  return <div className={`scene scene-${sky}${isNight ? " scene-night" : ""}`} aria-label="Animierte Wetterlandschaft">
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

function Mascot({ sky, isNight }) {
  const kind = isNight ? "moon" : sky === "snow" ? "snowman" : sky === "rain" ? "rain" : "sun";
  const labels = { moon: "METEORIFF Mond-Maskottchen", snowman: "METEORIFF Schneemann-Maskottchen", rain: "METEORIFF Regenwolken-Maskottchen", sun: "METEORIFF Sonnen-Maskottchen" };
  return <div className={`mascot mascot-${kind}`} aria-label={labels[kind]}>
    {kind === "moon" ? <>
      <div className="moon-mascot-body"><span className="moon-mascot-crater crater-one"/><span className="moon-mascot-crater crater-two"/><span className="moon-mascot-eye eye-one"/><span className="moon-mascot-eye eye-two"/><span className="moon-mascot-cheek cheek-one"/><span className="moon-mascot-cheek cheek-two"/><span className="moon-mascot-smile"/></div>
      <div className="moon-mascot-stars"><i>✦</i><b>✧</b><em>✦</em></div>
      <div className="moon-mascot-headphones"><i/><b/><em/></div>
    </> : kind === "snowman" ? <>
      <div className="snowman-hat"><i/></div>
      <div className="snowman-body"/>
      <div className="snowman-head"><i className="snowman-eye eye-one"/><i className="snowman-eye eye-two"/><i className="snowman-nose"/><i className="snowman-smile"/></div>
      <div className="snowman-scarf"/>
      <div className="snowman-arm arm-left"/><div className="snowman-arm arm-right"/>
      <div className="snowman-headphones"><i/><b/></div>
    </> : kind === "rain" ? <>
      <div className="rain-mascot-cloud"><i/><b/><em/><span className="rain-face-eye eye-one"/><span className="rain-face-eye eye-two"/><span className="rain-face-smile"/></div>
      <div className="rain-mascot-drops"><i/><i/><i/></div>
      <div className="rain-mascot-headphones"/>
    </> : <>
      <div className="mascot-rays"><i/><i/><i/><i/><i/><i/><i/><i/></div>
      <div className="mascot-face"><div className="eyes"><i/><i/></div><div className="cheeks"><i/><i/></div><div className="smile" /></div>
      <div className="headphones"><i/><b/><em/></div>
      <div className="mascot-caption"><Headphones size={13}/> good vibes only</div>
    </>}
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

function MorningConcert({ language }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [concertStarted, setConcertStarted] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [isMorningWindow, setIsMorningWindow] = useState(() => {
    const now = new Date();
    return now.getHours() >= 7 && now.getHours() < 10;
  });
  const [concertDay, setConcertDay] = useState(() => new Date().getDay());

  useEffect(() => {
    const updateLocalTime = () => {
      const now = new Date();
      const visible = now.getHours() >= 7 && now.getHours() < 10;
      setIsMorningWindow(visible);
      setConcertDay(now.getDay());
      if (!visible && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setPlaying(false);
        setConcertStarted(false);
      }
    };
    updateLocalTime();
    const timer = window.setInterval(updateLocalTime, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setAudioError(false);
      setConcertStarted(true);
      setPlaying(true);
    } catch {
      setAudioError(true);
      setPlaying(false);
    }
  };
  const stopConcert = () => {
    setPlaying(false);
    setConcertStarted(false);
    if (audioRef.current) audioRef.current.pause();
  };
  if (!isMorningWindow) return null;

  const isFriday = concertDay === 5;
  const isWednesday = concertDay === 3;
  const isThursday = concertDay === 4;
  const song = isThursday
    ? "/music/Grave%20Brutal.mp3"
    : isFriday
      ? "/music/My Morning, My Rules_rock_friday.mp3"
      : isWednesday
        ? "/music/Jua%20Linawaka_wednesday.mp3.mp3"
        : "/music/SUNRISE%20ABOVE%20THE%20CLOUDS.mp3";
  const mascot = isThursday
    ? "/images/Mascot.thursday.GIF"
    : isFriday
      ? "/images/mascot-rock.gif.GIF"
      : isWednesday
        ? "/images/Mascot-afrohouse.gif.GIF"
        : "/images/meteoriff-morning-mascot.gif";
  const kicker = isThursday
    ? "🔥 METEORIFF · THURSDAY PHONK LIVE"
    : isFriday
      ? "🎸 METEORIFF · FRIDAY ROCK LIVE"
      : isWednesday
        ? "🌴 METEORIFF · WEDNESDAY AFRO HOUSE LIVE"
        : "☀️ METEORIFF · " + (language === "EN" ? "MORNING LIVE" : "MORGENKONZERT");
  const heading = isThursday
    ? (language === "EN" ? "Thursday: Feel the Bass!" : "Donnerstag: Spür den Bass!")
    : isFriday
      ? (language === "EN" ? "Friday Rock Morning!" : "Freitag ist Rockmorgen!")
      : isWednesday
        ? (language === "EN" ? "Wednesday Afro House Sunrise!" : "Mittwoch im Afro-House-Rhythmus!")
        : (language === "EN" ? "Good morning, superstar!" : "Guten Morgen, Superstar!");
  const description = isThursday
    ? (language === "EN" ? "Deep vocals. Heavy bass. One massive drop. Welcome to Grave Brutal." : "Tiefe Männerstimme. Schwerer Bass. Ein brutaler Drop. Willkommen bei Grave Brutal.")
    : isFriday
      ? (language === "EN" ? "Wake up, turn it up and start the day with rock." : "Aufwachen, aufdrehen und mit Rock in den Tag starten.")
      : isWednesday
        ? (language === "EN" ? "Feel the African rhythm, catch the sunrise and move into your day." : "Spüre den Afro-House-Rhythmus, geniesse den Sonnenaufgang und tanz in deinen Tag.")
        : (language === "EN" ? "A little song to make your day brighter." : "Ein kleiner Song für einen strahlenden Start in deinen Tag.");
  const mascotAlt = isThursday
    ? "METEORIFF DJ-Maskottchen tanzt zum Brazilian-Phonk-Bass"
    : isFriday
      ? "METEORIFF Rock-Maskottchen spielt Gitarre"
      : isWednesday
        ? "METEORIFF Afro-House-Maskottchen tanzt zur Musik"
        : "METEORIFF Sonnen-Maskottchen singt und tanzt auf der Bühne";
  return <section className="morning-concert" aria-label={language === "EN" ? "METEORIFF morning concert" : "METEORIFF Morgenkonzert"}>
    <div className="concert-copy">
      <span className="concert-kicker">{kicker}</span>
      <h2>{heading}</h2>
      <p>{description}</p>
      {concertStarted && <div className={"concert-mascot-display" + (playing ? " concert-mascot-enter" : " concert-mascot-paused")}>
        <img className="concert-mascot-gif" src={mascot} alt={mascotAlt} />
      </div>}
      <button className="concert-play" type="button" onClick={toggle}><span>{playing ? "Ⅱ" : "▶"}</span>{playing ? (language === "EN" ? "Pause concert" : "Konzert pausieren") : (language === "EN" ? "Start the concert" : "Konzert starten")}</button>
      {audioError && <small className="concert-error">{language === "EN" ? "The song could not be played. Please check the audio file." : "Der Song konnte nicht abgespielt werden. Bitte Audiodatei prüfen."}</small>}
      <audio key={song} ref={audioRef} src={song} preload="metadata" onEnded={stopConcert} onError={() => { setAudioError(true); stopConcert(); }} />
    </div>
  </section>;
}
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
      fun: [
        {de:"Dein Lächeln hat heute Überstunden. Bitte wenigstens eine Kaffeepause einlegen. ☀️",en:"Your smile is working overtime today. Remember to take a coffee break. ☀️"},
        {de:"Heute strahlst du heller als mein Bildschirm bei 100 Prozent.",en:"You're shining brighter than a screen at 100 percent."},
        {de:"Sonnenmodus an. Schlechte Laune bitte draussen warten lassen.",en:"Sunshine mode on. Bad vibes can wait outside."},
        {de:"Dein Optimismus braucht heute wahrscheinlich eine Sonnenbrille. 😎",en:"Your optimism might need sunglasses today. 😎"},
        {de:"Wenn gute Laune Strom erzeugen würde, wärst du heute ein Kraftwerk.",en:"If good vibes made electricity, you'd be a power station today."},
        {de:"Dein innerer Sonnenschein hat den Wetterbericht offenbar ignoriert.",en:"Your inner sunshine clearly ignored the weather forecast."},
        {de:"Heute ist dein Tag. Der Kalender hat es nur noch nicht verstanden.",en:"Today is your day. The calendar just hasn't caught up yet."},
        {de:"Bitte lächeln: Du bist gerade die beste Wetterlage im Raum.",en:"Smile: you're currently the best weather in the room."}
      ],
      motivation: [
        {de:"Du musst nicht auf den perfekten Moment warten. Mach heute deinen eigenen daraus.",en:"You don't have to wait for the perfect moment. Make one today."},
        {de:"Ein kleiner Schritt heute ist mehr wert als ein grosser Plan für irgendwann.",en:"One small step today is worth more than a big plan for someday."},
        {de:"Dein Tempo ist richtig, solange du nicht stehen bleibst.",en:"Your pace is right as long as you keep moving."},
        {de:"Mach heute etwas, worauf dein zukünftiges Ich stolz sein wird.",en:"Do something today that your future self will be proud of."},
        {de:"Du hast schon schwierigere Tage geschafft. Vertraue dir.",en:"You've made it through harder days. Trust yourself."},
        {de:"Warte nicht auf Motivation. Fang an – sie kommt oft unterwegs.",en:"Don't wait for motivation. Start moving and it often follows."},
        {de:"Deine Möglichkeiten sind grösser als deine Zweifel.",en:"Your possibilities are bigger than your doubts."},
        {de:"Heute muss nicht perfekt werden. Es darf einfach besser werden.",en:"Today doesn't have to be perfect. It can simply be better."}
      ]
    },
    calm: {
      fun: [
        {de:"Dein Ruhemodus ist aktiviert. Die Welt kann kurz in der Warteschleife bleiben. 🌊",en:"Your chill mode is on. The world can stay on hold for a while. 🌊"},
        {de:"Du bist heute so entspannt, sogar deine To-do-Liste macht Yoga.",en:"You're so relaxed today, even your to-do list is doing yoga."},
        {de:"Puls niedrig, Erwartungen gemütlich. Das ist ein guter Plan.",en:"Low pulse, comfortable expectations. That's a solid plan."},
        {de:"Heute bitte keine unnötige Dramatik. Die Wolken machen schon genug.",en:"No unnecessary drama today, please. The clouds are doing enough."},
        {de:"Dein innerer Ozean hat gerade Ebbe bei Stress.",en:"Your inner ocean is currently experiencing low stress tides."},
        {de:"Langsam ist heute das neue Schnell. Und ziemlich elegant.",en:"Slow is the new fast today. And rather elegant."},
        {de:"Du bist nicht spät dran. Du bist im Energiesparmodus.",en:"You're not running late. You're in energy-saving mode."},
        {de:"Ein tiefer Atemzug: kostenlos und ohne Ladegerät.",en:"One deep breath: free and no charger required."}
      ],
      motivation: [
        {de:"Ruhig bleiben ist keine Pause vom Fortschritt. Kleine Schritte bringen dich weiter.",en:"Staying calm isn't stepping away from progress. Small steps move you forward."},
        {de:"Du darfst Dinge in deinem eigenen Rhythmus wachsen lassen.",en:"You can let things grow at your own rhythm."},
        {de:"Nicht jede Antwort muss heute gefunden werden. Gib dir Raum.",en:"Not every answer needs to be found today. Give yourself room."},
        {de:"Beständigkeit schlägt Hektik. Bleib bei dem, was dir wichtig ist.",en:"Consistency beats chaos. Stay with what matters to you."},
        {de:"Deine Ruhe ist eine Stärke. Schütze sie und nutze sie.",en:"Your calm is a strength. Protect it and use it."},
        {de:"Auch ein leiser Fortschritt ist Fortschritt.",en:"Quiet progress is still progress."},
        {de:"Du kannst nicht alles kontrollieren, aber deinen nächsten Schritt.",en:"You can't control everything, but you can choose your next step."},
        {de:"Gib dir dieselbe Geduld, die du anderen schenkst.",en:"Give yourself the same patience you offer others."}
      ]
    },
    blue: {
      fun: [
        {de:"Heute darf dein Kopf Wolken zählen statt Probleme. Regenpause für die Gedanken! 🌧️",en:"Count clouds instead of problems today. Give your thoughts a rain break! 🌧️"},
        {de:"Dein Kopf hat heute Ruhetag. Bitte keine unnötigen Updates installieren.",en:"Your mind is taking a day off. No unnecessary updates, please."},
        {de:"Selbst graue Wolken haben einen ziemlich guten Softbox-Look.",en:"Even grey clouds have a pretty good softbox look."},
        {de:"Heute ist Kuscheldecken-Wetter – auch für deine Gedanken.",en:"Today is blanket weather, including for your thoughts."},
        {de:"Deine Gedanken dürfen heute im Regen tanzen. Schirm optional.",en:"Your thoughts can dance in the rain today. Umbrella optional."},
        {de:"Wenn dein Tag ein Film wäre: Heute läuft die gemütliche Szene.",en:"If your day were a movie, today would be the cosy scene."},
        {de:"Nicht jeder Regentropfen ist ein Drama. Manche sind nur Deko.",en:"Not every raindrop is drama. Some are just decoration."},
        {de:"Heute bitte sanft mit dir umgehen. Du bist kein kaputter Toaster.",en:"Be gentle with yourself today. You're not a broken toaster."}
      ],
      motivation: [
        {de:"Du musst heute nicht alles verstehen. Ein kleiner Schritt reicht.",en:"You don't have to figure everything out today. One small step is enough."},
        {de:"Auch nach langen Regentagen wird der Himmel wieder heller.",en:"Even after long rainy days, the sky gets brighter again."},
        {de:"Es ist okay, langsam zu gehen. Wichtig ist, dass du weitergehst.",en:"It's okay to move slowly. What matters is that you keep going."},
        {de:"Ein schwieriger Moment ist nicht deine ganze Geschichte.",en:"A difficult moment is not your whole story."},
        {de:"Du musst nicht jeden Tag glänzen, um wertvoll zu sein.",en:"You don't have to shine every day to matter."},
        {de:"Lass heute los, was du gerade nicht ändern kannst.",en:"Let go today of what you cannot change right now."},
        {de:"Sei stolz darauf, dass du weitermachst – auch leise.",en:"Be proud that you keep going, even quietly."},
        {de:"Nach jedem Kapitel kommt eine neue Seite. Schreib sie in deinem Tempo.",en:"A new page follows every chapter. Write it at your own pace."}
      ]
    },
    bold: {
      fun: [
        {de:"Dein Energielevel ist verdächtig hoch. Bitte keine Möbel umstellen. ⚡",en:"Your energy is suspiciously high. Please don't rearrange the furniture. ⚡"},
        {de:"Heute könntest du Berge versetzen. Fang vielleicht mit dem Wäschekorb an.",en:"You could move mountains today. Maybe start with the laundry basket."},
        {de:"Dein innerer Motor läuft. Bitte Sicherheitsgurt anlegen.",en:"Your inner engine is running. Please fasten your seatbelt."},
        {de:"Wenn Tatendrang ein Sport wäre, hättest du heute Gold.",en:"If drive were a sport, you'd win gold today."},
        {de:"Achtung: Diese Person könnte spontan gute Ideen haben.",en:"Warning: this person may spontaneously have great ideas."},
        {de:"Dein Akku ist voll. Die Steckdose kann Feierabend machen.",en:"Your battery is full. The charger can clock off."},
        {de:"Heute ist selbst dein Kaffee nervös wegen deiner Energie.",en:"Even your coffee is nervous about your energy today."},
        {de:"Mach Wellen – aber bitte nicht im Wohnzimmer.",en:"Make waves today – just not in the living room."}
      ],
      motivation: [
        {de:"Setz deine Energie für etwas ein, das dir wirklich wichtig ist. Fang an.",en:"Put your energy into something that truly matters. Start now."},
        {de:"Mut bedeutet nicht keine Angst zu haben. Es bedeutet trotzdem loszugehen.",en:"Courage isn't having no fear. It's moving forward anyway."},
        {de:"Du bist nicht hier, um dich klein zu halten.",en:"You're not here to make yourself smaller."},
        {de:"Triff heute eine Entscheidung, die dich deinem Ziel näherbringt.",en:"Make one decision today that brings you closer to your goal."},
        {de:"Deine Ideen verdienen eine Chance. Gib ihnen eine.",en:"Your ideas deserve a chance. Give them one."},
        {de:"Weniger zweifeln, mehr ausprobieren. Du lernst auf dem Weg.",en:"Doubt less, experiment more. You'll learn along the way."},
        {de:"Fang unperfekt an. Stärke entsteht durch Bewegung.",en:"Start imperfectly. Strength grows through action."},
        {de:"Du musst nicht lauter sein als alle anderen. Sei klar in deinem Ziel.",en:"You don't need to be louder than everyone. Be clear about your goal."}
      ]
    },
    dreamy: {
      fun: [
        {de:"Dein Kopf ist schon im Wolkenkino. Popcorn nicht vergessen. 🌙",en:"Your mind is already at the cloud cinema. Don't forget popcorn. 🌙"},
        {de:"Heute schwebst du gedanklich. Parkschein für Wolke sieben nicht vergessen.",en:"You're mentally floating today. Don't forget your parking ticket for cloud nine."},
        {de:"Deine Fantasie hat heute Überstunden und verlangt Sternenstaub-Zuschlag.",en:"Your imagination is working overtime and wants a stardust bonus."},
        {de:"Realität lädt noch? Kein Problem, träum ruhig weiter.",en:"Reality still loading? No problem, keep dreaming."},
        {de:"Du hast heute den Blick eines Menschen, der gerade einen Kometen bestellt.",en:"You have the look of someone who just ordered a comet."},
        {de:"Gedanklich schon am Meer. Körperlich leider noch beim Abwasch.",en:"Mentally by the sea. Physically, unfortunately, still doing the dishes."},
        {de:"Dein Tag braucht vielleicht weniger Plan und mehr Sternenhimmel.",en:"Your day might need fewer plans and more starlight."},
        {de:"Bitte Träume nicht im Flugmodus vergessen.",en:"Please don't leave your dreams in airplane mode."}
      ],
      motivation: [
        {de:"Auch langsame Tage zählen. Gib dir Zeit und bleib deinem Tempo treu.",en:"Slow days count too. Give yourself time and stay true to your pace."},
        {de:"Deine Vorstellungskraft ist der Anfang von etwas, das es noch nicht gibt.",en:"Your imagination is the beginning of something that doesn't exist yet."},
        {de:"Grosse Dinge beginnen oft als leiser Gedanke.",en:"Great things often begin as a quiet thought."},
        {de:"Bewahre dir deine Träume – und gib ihnen einen kleinen Platz im Alltag.",en:"Keep your dreams alive and give them a small place in everyday life."},
        {de:"Du darfst deinen eigenen Weg wählen, auch wenn er anders aussieht.",en:"You are allowed to choose your own path, even if it looks different."},
        {de:"Manchmal entsteht Klarheit, wenn du dir erlaubst, kurz still zu werden.",en:"Sometimes clarity arrives when you allow yourself a quiet moment."},
        {de:"Lass dich von Möglichkeiten überraschen, nicht von Zweifeln bremsen.",en:"Let possibilities surprise you instead of letting doubts slow you down."},
        {de:"Ein Traum wird greifbarer, wenn du heute einen Schritt auf ihn zugehst.",en:"A dream becomes more real when you take one step towards it today."}
      ]
    }
  };
  const moodPool = moodDailyTexts[chosenMood][moodDayType];
  const dailyMoodText = moodPool[Math.floor(moodDayNumber / 2) % moodPool.length];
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
  const cityCountry = localizeCountry(city.country, language);
  const iconFor = k => k === "rain" || k === "rain-night" ? <CloudRain/> : k === "cloud" ? <Cloud/> : k === "cloud-night" ? <CloudMoon/> : k === "moon" ? <Moon/> : k === "snow" ? <Cloud/> : k === "snow-night" ? <CloudMoon/> : k === "cloudsun" ? <CloudSun/> : <Sun/>;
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
    setCity({name:item.name,country:normalizeCityCountry(item.name,item.country),...normalizeCityCoordinates(item.name,item.lat,item.lon),temp:0,feel:0,condition:"",wind:0,humidity:0,mood:"",sky:"sunny"});
    window.history.pushState({}, "", language === "EN" ? "/en/weather/" : "/de/wetter/");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  if (route === "cities") return <section className="content-page">
    <button className="page-back" onClick={onBack}><span aria-hidden="true">←</span> {language === "EN" ? "Back" : "Zurück"}</button>
    <div className="page-heading"><span className="eyebrow">{en ? "EXPLORE THE WORLD" : "ENTDECKE DIE WELT"}</span><h1>{en ? "Weather in every city." : "Wetter in jeder Stadt."}</h1><p>{en ? "Find a place anywhere on Earth and see its live weather." : "Finde Orte auf der ganzen Welt und entdecke ihr aktuelles Wetter."}</p></div>
    <div className="city-search-large"><Search/><input value={cityQuery} onChange={e=>setCityQuery(e.target.value)} placeholder={en ? "Search a city or country…" : "Stadt oder Land suchen…"} />{citySearching && <span className="search-spinner">{en?"Searching…":"Suche…"}</span>}</div>
    {cityError && <p className="page-error">{cityError}</p>}
    {cityQuery.trim().length >= 2 ? <><h2>{en?"Search results":"Suchergebnisse"}</h2><div className="city-grid">{cityResults.map((item,i)=><button className="city-card" key={item.id || item.name+i} onClick={()=>selectCity(item)}><span className="city-card-icon"><Globe2/></span><strong>{item.name}</strong><small>{item.region ? item.region+", " : ""}{localizeCountry(item.country, language)}</small><span className="city-card-link">{en?"View weather":"Wetter ansehen"} <span>→</span></span></button>)}</div>{!citySearching && cityResults.length===0 && !cityError && <p>{en?"No cities found. Try another spelling.":"Keine Stadt gefunden. Versuche eine andere Schreibweise."}</p>}</>
    : <><h2>{en?"Popular destinations":"Beliebte Städte"}</h2><div className="city-grid">{featuredCities.map(item=><button className="city-card" key={item.name} onClick={()=>selectCity(item)}><span className="city-card-icon"><MapPin/></span><strong>{item.name}</strong><small>{localizeCountry(item.country, language)}</small><span className="city-card-link">{en?"View live weather":"Live-Wetter ansehen"} <span>→</span></span></button>)}</div></>}
  </section>;

  if (route === "weather") return <section className="content-page">
    <button className="page-back" onClick={onBack}><span aria-hidden="true">←</span> {language === "EN" ? "Back" : "Zurück"}</button>
    <div className="page-heading"><span className="eyebrow">{en?"LIVE CONDITIONS":"AKTUELLE BEDINGUNGEN"}</span><h1>{en?"Weather forecast":"Wettervorhersage"}</h1><p>{en?"A closer look at the weather where you are — or anywhere you choose.":"Alle wichtigen Wetterdaten für deinen Ort oder eine Stadt deiner Wahl."}</p></div>
    <div className="weather-detail-card"><div><span className="eyebrow">{city.name}, {cityCountry}</span><div className="detail-temp">{weatherLoading ? "…" : weatherError ? "—" : city.temp+"°"}<small>{weatherLoading || weatherError ? "" : "C"}</small></div><h2>{weatherLoading ? (en ? "Loading live weather…" : "Aktuelle Wetterdaten werden geladen…") : weatherError ? (en ? "Weather unavailable" : "Wetter nicht verfügbar") : (city.condition || (en ? "Live conditions unavailable" : "Keine aktuellen Wetterdaten"))}</h2></div><div className="detail-stats"><div><Wind/><span>{en?"Wind":"Wind"}</span><strong>{weatherLoading || weatherError ? "—" : city.wind+" km/h"}</strong></div><div><Droplets/><span>{en?"Humidity":"Luftfeuchtigkeit"}</span><strong>{weatherLoading || weatherError ? "—" : city.humidity+"%"}</strong></div><div><Sun/><span>{en?"Feels like":"Gefühlte Temperatur"}</span><strong>{weatherLoading || weatherError ? "—" : city.feel+"°C"}</strong></div></div></div>
    {weatherLoading && <p className="page-muted">{en?"Updating live weather…":"Aktualisiere Wetterdaten…"}</p>}{weatherError && <p className="page-error">{weatherError}</p>}
    <h2>{en?"Hourly forecast":"Stundenprognose"}</h2><div className="forecast-grid">{forecast.map((item,i)=><div className="forecast-card" key={item.t+i}><small>{item.t}</small>{iconFor(item.k)}<strong>{item.v}°</strong></div>)}</div>
    <h2>{en?"Multi-day outlook":"Weitere Tage"}</h2><div className="forecast-grid">{weatherDays.map((item,i)=><div className="forecast-card" key={item.label+i}><small>{item.label}</small>{iconFor(item.sky)}<strong>{item.max}°</strong><span>{item.min}°</span></div>)}</div>
    <p className="page-note">{en?"Weather data updates automatically. Forecast availability depends on your WeatherAPI plan.":"Die Wetterdaten werden automatisch aktualisiert. Der verfügbare Prognosezeitraum hängt von deinem WeatherAPI-Tarif ab."}</p>
  </section>;

  if (route === "music") return <section className="content-page">
    <button className="page-back" onClick={onBack}><span aria-hidden="true">←</span> {language === "EN" ? "Back" : "Zurück"}</button>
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

const weatherLearning = [
  {de:["Wolken können sehr schwer sein","Eine grosse Gewitterwolke kann viele Tonnen Wasser in Form winziger Tröpfchen enthalten. Die Tröpfchen sind so fein verteilt, dass die Wolke trotzdem am Himmel schwebt."],en:["Clouds can be surprisingly heavy","A large thunderstorm cloud can contain many tonnes of water in tiny droplets. They are spread out so finely that the cloud can remain suspended in the atmosphere."]},
  {de:["Warum ist der Himmel tagsüber blau?","Luftmoleküle streuen kurzwelliges blaues Licht stärker als rotes Licht. Darum sehen wir den Himmel meist blau."],en:["Why does the sky look blue?","Air molecules scatter short-wavelength blue light more strongly than red light. That is why the daytime sky usually looks blue."]},
  {de:["Regen hat einen eigenen Duft","Der typische Geruch nach Regen heisst Petrichor. Er entsteht unter anderem durch Stoffe aus Pflanzen und durch Bodenmikroorganismen."],en:["Rain has its own scent","The earthy smell after rain is called petrichor. It comes partly from compounds released by plants and soil microorganisms."]},
  {de:["Blitze sind extrem heiss","Ein Blitzkanal kann kurzzeitig ungefähr 30'000 °C erreichen – deutlich heisser als die Oberfläche der Sonne."],en:["Lightning is extremely hot","A lightning channel can briefly reach around 30,000 °C – much hotter than the surface of the Sun."]},
  {de:["Schnee ist nicht immer weiss","Einzelne Schneekristalle sind durchsichtig. Viele Kristalle streuen gemeinsam das Licht und lassen Schnee weiss erscheinen."],en:["Snow is not always white","Individual snow crystals are transparent. Together, many crystals scatter light and make snow appear white."]},
  {de:["Wind kann plötzlich stärker werden","Böen können deutlich stärker sein als der angegebene Durchschnittswind. Darum lohnt sich bei Wind immer auch ein Blick auf die Böenspitzen."],en:["Wind can suddenly get stronger","Gusts can be much stronger than the reported average wind speed. That is why it is useful to check gust speeds too."]}
];
const weatherQuiz = [
  {q:["Was misst ein Hygrometer?","What does a hygrometer measure?"],a:[["Luftfeuchtigkeit","Humidity"],["Windgeschwindigkeit","Wind speed"],["Luftdruck","Air pressure"]],correct:0,why:["Ein Hygrometer misst die Luftfeuchtigkeit.","A hygrometer measures humidity."]},
  {q:["Wie nennt man den Geruch nach Regen?","What is the smell after rain called?"],a:[["Aurora","Aurora"],["Petrichor","Petrichor"],["Mistral","Mistral"]],correct:1,why:["Der typische Erdgeruch nach Regen heisst Petrichor.","The earthy smell after rain is called petrichor."]},
  {q:["Welche Wolken bringen oft Gewitter?","Which clouds often bring thunderstorms?"],a:[["Cirrus","Cirrus"],["Cumulonimbus","Cumulonimbus"],["Stratus","Stratus"]],correct:1,why:["Cumulonimbus sind mächtige Gewitterwolken.","Cumulonimbus are towering thunderstorm clouds."]},
  {q:["Bei welcher Temperatur gefriert Wasser ungefähr?","At what temperature does water freeze?"],a:[["0 °C","0 °C"],["20 °C","20 °C"],["100 °C","100 °C"]],correct:0,why:["Bei normalem Luftdruck gefriert Wasser bei 0 °C.","At standard atmospheric pressure, water freezes at 0 °C."]},
  {q:["Warum sehen wir Blitze vor dem Donner?","Why do we see lightning before hearing thunder?"],a:[["Licht ist schneller als Schall","Light travels faster than sound"],["Donner entsteht später","Thunder happens later"],["Wolken blockieren den Schall","Clouds block the sound"]],correct:0,why:["Licht erreicht uns viel schneller als Schall.","Light reaches us much faster than sound."]}
];

function DailyWeatherQuiz({ language }) {
  const en = language === "EN";
  const dayNumber = Math.floor(Date.now() / 86400000);
  const fact = weatherLearning[dayNumber % weatherLearning.length][en ? "en" : "de"];
  const quiz = weatherQuiz[dayNumber % weatherQuiz.length];
  const [answer,setAnswer] = useState(null);
  return <div className="weather-learning-grid">
    <article className="weather-fact-card"><span className="weather-learning-kicker"><Sparkles size={14}/> {en ? "WEATHER FACT OF THE DAY" : "WETTERFAKT DES TAGES"}</span><h3>{fact[0]}</h3><p>{fact[1]}</p><span className="weather-learning-day">{en ? "A new fact every day" : "Jeden Tag ein neuer Fakt"}</span></article>
    <article className="weather-quiz-card"><span className="weather-learning-kicker"><CloudSun size={14}/> {en ? "DAILY WEATHER QUIZ" : "TÄGLICHES WETTERQUIZ"}</span><h3>{en ? quiz.q[1] : quiz.q[0]}</h3>
      <div className="weather-quiz-options">{quiz.a.map((option,index)=><button type="button" key={index} className={answer===index ? (index===quiz.correct?"is-correct":"is-wrong") : ""} onClick={()=>setAnswer(index)} disabled={answer!==null}>{en?option[1]:option[0]}</button>)}</div>
      {answer!==null && <p className={"weather-quiz-feedback "+(answer===quiz.correct?"is-correct":"is-wrong")}>{answer===quiz.correct?(en?"Correct! ":"Richtig! "):(en?"Not quite. ":"Nicht ganz. ")}{en?quiz.why[1]:quiz.why[0]}</p>}
      <button type="button" className="weather-quiz-reset" onClick={()=>setAnswer(null)}>{en?"Try again":"Nochmal versuchen"}</button>
    </article>
  </div>;
}

const memeLines = {
 sunny:{fun:[["ICH WOLLTE NUR KURZ RAUS.","BIN JETZT SEIT 3 STUNDEN IN DER SONNE. 😎","SUNSHINE MODE ON."],["UV-INDEX HOCH.","MOTIVATION AUCH. ☀️","GUTE LAUNE INKLUSIVE."],["SONNE IM GESICHT.","PROBLEME IM FLUGMODUS. ✈️","LET YOUR LIGHT SHINE."]],motivation:[["DEIN TAG. DEIN MOMENT.","LASS DEIN LICHT LEUCHTEN. ✨","MAKE TODAY COUNT."],["KLEINE SCHRITTE.","GROSSE SONNENAUFGÄNGE. 🌅","KEEP MOVING FORWARD."],["DU MUSST NICHT PERFEKT SEIN.","NUR MUTIG GENUG, ANZUFANGEN. 💛","START WHERE YOU ARE."]]},
 rain:{fun:[["ICH WOLLTE NUR KURZ RAUS.","WETTER: DAS WAR WOHL ZU OPTIMISTISCH. 🌧️","UMBRELLA? TOO LATE."],["REGEN?","MEIN HAAR HAT SCHON GEKÜNDIGT. ☔","FREE SHOWER TODAY."],["DAS IST KEIN REGEN.","DAS IST EIN HIMMEL-LEAK. 💧","SKY UPDATE FAILED."]],motivation:[["AUCH REGEN HAT EINEN SINN.","WACHSE TROTZDEM WEITER. 🌱","KEEP GROWING."],["GRAUE WOLKEN SIND NICHT DAS ENDE.","DAHINTER WARTET LICHT. 🌈","THE SUN WILL RETURN."],["JEDER STURM ZIEHT WEITER.","BLEIB IN BEWEGUNG. 💙","YOU'VE GOT THIS."]]},
 cloud:{fun:[["HIMMEL IM LADEBILDSCHIRM.","SONNE KOMMT… VIELLEICHT. ☁️","PLEASE WAIT…"],["ICH BIN NICHT UNENTSCHLOSSEN.","ICH BIN TEILWEISE BEWÖLKT. 😅","PARTLY CLOUDY MOOD."],["50 % SONNE, 50 % WOLKE.","100 % GRUND FÜR KAFFEE. ☕","COFFEE FIRST."]],motivation:[["AUCH HINTER WOLKEN","BLEIBT DEIN LICHT. 🌤️","YOUR LIGHT IS STILL THERE."],["NICHT ALLES IST SOFORT SICHTBAR.","BLEIB DRAN. 💫","KEEP BELIEVING."],["EIN SCHRITT REICHT.","DU MUSST NICHT ALLES HEUTE SCHAFFEN. 💙","ONE STEP AT A TIME."]]},
 snow:{fun:[["ICH BIN NICHT LANGSAM.","ICH BIN IM SCHNEE-SPARMODUS. ❄️","WINTER MODE."],["DRAUSSEN EISZEIT.","DRINNEN DECKEN-MEETING. 🧣","STAY COSY."],["SCHNEE IST ROMANTISCH.","BIS MAN PARKEN MUSS. 🚗","SNOW PROBLEMS."]],motivation:[["AUCH IM WINTER WÄCHST ETWAS.","VERTRAUE DEINEM TEMPO. ❄️","TRUST YOUR PACE."],["KALTE TAGE, STARKER GEIST.","DU SCHAFFST DAS. 💪","YOU'VE GOT THIS."],["SCHRITT FÜR SCHRITT.","AUCH EIN SCHNEEWEG FÜHRT ANS ZIEL. 🥾","KEEP GOING."]]}}
function DailyWeatherMoment({city,language}) {
 const day=Math.floor(Date.now()/86400000), type="fun", sky=memeLines[city.sky]?city.sky:"cloud", pool=memeLines[sky].fun, item=pool[day%pool.length];
 const share=async()=>{const text="METEORIFF · "+item[0]+" "+item[1];try{if(navigator.share)await navigator.share({title:"METEORIFF · Weather Moment",text,url:location.href});else await navigator.clipboard.writeText(text+" "+location.href)}catch{}};
 const character=sky==="rain"?"☔":sky==="snow"?"❄️":sky==="cloud"?"☁️":"☀️";
 return <section className={"daily-meme daily-meme-"+sky} aria-label="METEORIFF weather moment">
  <div className="daily-meme-copy"><span className="daily-meme-kicker"><Sparkles size={13}/> METEORIFF · {language==="EN"?"A LITTLE WEATHER HUMOUR":"WETTER MIT HUMOR"}</span><span className="daily-meme-type">{language==="EN"?"A FUNNY WEATHER MOMENT":"EIN WETTER-SPRUCH ZUM SCHMUNZELN"}</span><h2>{language==="EN"?item[2]:item[0]}<br/><em>{language==="EN"?item[0]:item[1]}</em></h2><span className="daily-meme-weather">{character} {city.condition||"Weather"} · {city.temp}°C</span><div className="daily-meme-footer"><strong>METEORIFF</strong><span>{language==="EN"?"A LITTLE MAGIC IN EVERY WEATHER":"EIN BISSCHEN MAGIE BEI JEDEM WETTER"}</span></div></div>
  <div className="daily-meme-character" aria-hidden="true"><span>{character}</span><i>{sky==="rain"?"💧":sky==="snow"?"✨":sky==="cloud"?"🌤️":"😎"}</i></div>
  <button className="daily-meme-share" type="button" onClick={share}><Share2 size={15}/>{language==="EN"?"Share this moment":"Spruch teilen"}</button>
 </section>;
}


const mysteryMessagePools = {
  sunny: {
    fun: [
      {de:"Du hast heute grosse Pläne. Zumindest in deinem Kopf. Der erste Kaffee zählt bereits als Vorbereitung. ☕",en:"You have big plans today. At least in your head. The first coffee already counts as preparation. ☕"},
      {de:"Du wirkst manchmal organisiert. Wir verraten niemandem, dass du innerlich gerade 17 Tabs offen hast. 😄",en:"You sometimes look organised. We won't tell anyone you actually have 17 tabs open in your mind. 😄"},
      {de:"Ein bisschen Sonne, ein bisschen Chaos – und irgendwie bekommst du es meistens doch hin. ☀️",en:"A little sunshine, a little chaos – and somehow you usually make it work. ☀️"},
      {de:"Du wolltest heute nur eine Sache erledigen. Mutig, diesen Plan so früh am Tag zu haben. 😉",en:"You planned to do just one thing today. Bold move, making that plan this early. 😉"},
      {de:"Manchmal brauchst du keinen neuen Plan. Nur gute Musik und fünf Minuten, in denen dich niemand etwas fragt. 🎧",en:"Sometimes you don't need a new plan. Just good music and five minutes without anyone asking you anything. 🎧"},
      {de:"Du kannst erstaunlich viel schaffen – besonders nachdem du aufgehört hast, alles gleichzeitig zu beginnen. 😅",en:"You can get surprisingly much done – especially once you stop starting everything at the same time. 😅"}
    ],
    motivation: [
      {de:"Du siehst oft zuerst, was noch fehlt. Vergiss heute nicht, wie weit du bereits gekommen bist. ✨",en:"You often notice what is still missing first. Today, remember how far you've already come. ✨"},
      {de:"Du musst nicht jeden überzeugen. Es reicht, wenn du deinem nächsten Schritt vertraust. 💛",en:"You don't have to convince everyone. It's enough to trust your next step. 💛"},
      {de:"Vielleicht ist heute nicht der Tag für einen grossen Sprung. Ein ehrlicher kleiner Schritt zählt genauso. 🌱",en:"Maybe today isn't the day for a giant leap. One honest little step counts just as much. 🌱"},
      {de:"Du darfst stolz auf Dinge sein, die niemand sonst bemerkt. Nicht jeder Fortschritt macht Lärm. 🌤️",en:"You can be proud of things nobody else notices. Not every kind of progress makes a noise. 🌤️"},
      {de:"Du bist nicht zu spät für deinen eigenen Weg. Geh in deinem Tempo – aber gib dich nicht auf. 💫",en:"You're not too late for your own path. Move at your pace, but don't give up on yourself. 💫"},
      {de:"Heute musst du nicht perfekt sein. Sei einfach da, probier es und gib dir selbst etwas Spielraum. ☀️",en:"You don't have to be perfect today. Show up, give it a try, and leave yourself a little room. ☀️"}
    ]
  },
  rain: {
    fun: [
      {de:"Du hast vielleicht einen Plan für heute. Der Himmel hat offenbar einen anderen. Regenschirm-Teammeeting? ☔",en:"You may have a plan for today. The sky apparently has another one. Umbrella team meeting? ☔"},
      {de:"Du bist nicht dramatisch. Du hast nur manchmal die emotionale Atmosphäre eines Films mit Regen am Fenster. 🎬",en:"You're not dramatic. Sometimes you just have the emotional atmosphere of a movie with rain on the window. 🎬"},
      {de:"Heute ist ein guter Tag, um spontan gemütlich zu werden. Du darfst das als offizielle Erlaubnis verstehen. 🧦",en:"Today is a good day to get cosy spontaneously. Consider this your official permission. 🧦"},
      {de:"Du wolltest frische Luft. Der Himmel hat das Konzept etwas zu wörtlich genommen. 🌧️",en:"You wanted some fresh air. The sky took that idea a little too literally. 🌧️"},
      {de:"Manchmal ist dein grösster Erfolg, nicht auf jede Nachricht sofort zu antworten. Auch das ist Selbstfürsorge. 😄",en:"Sometimes your biggest achievement is not replying to every message instantly. That counts as self-care too. 😄"},
      {de:"Deine Gedanken machen heute vielleicht Überstunden. Bitte erinnere sie daran, dass es keine Nachtzulage gibt. 🌙",en:"Your thoughts may be working overtime today. Please remind them there is no night-shift bonus. 🌙"}
    ],
    motivation: [
      {de:"Nicht jeder graue Tag ist ein schlechter Tag. Manches wächst leise, auch wenn du es gerade nicht siehst. 🌱",en:"Not every grey day is a bad day. Some things grow quietly, even when you can't see them yet. 🌱"},
      {de:"Du musst nicht so tun, als wäre alles leicht. Du darfst langsam machen und trotzdem weitergehen. 💙",en:"You don't have to pretend everything is easy. You can slow down and still keep moving. 💙"},
      {de:"Wenn heute vieles offen bleibt, ist das kein Beweis für Stillstand. Manches braucht einfach Zeit. 💧",en:"If many things remain unresolved today, it doesn't mean you're standing still. Some things simply need time. 💧"},
      {de:"Du hast schon Tage überstanden, von denen du dachtest, sie würden nie enden. Vergiss deine Stärke nicht. ✨",en:"You've made it through days you thought would never end. Don't forget your strength. ✨"},
      {de:"Gönn dir dieselbe Geduld, die du anderen so selbstverständlich gibst. Auch du verdienst sie. 💛",en:"Give yourself the same patience you so freely offer others. You deserve it too. 💛"},
      {de:"Ein schwieriger Moment ist nicht deine ganze Geschichte. Lass dem morgigen Kapitel noch Platz. 📖",en:"A difficult moment isn't your whole story. Leave some room for tomorrow's chapter. 📖"}
    ]
  },
  cloud: {
    fun: [
      {de:"Du hast heute mehrere Gedanken gleichzeitig. Einer davon sucht seit zehn Minuten den Ausgang. ☁️",en:"You have several thoughts at once today. One of them has been looking for the exit for ten minutes. ☁️"},
      {de:"Du bist manchmal schwer zu durchschauen. Nicht geheimnisvoll – du hast nur selbst noch nicht entschieden. 😅",en:"You're sometimes hard to figure out. Not mysterious – you just haven't made up your mind yet. 😅"},
      {de:"Dein Kopf sagt: produktiv sein. Dein Körper sagt: erst einmal schauen, was es zu essen gibt. 🍪",en:"Your mind says: be productive. Your body says: let's first see what's available to eat. 🍪"},
      {de:"Du kannst aus einer kleinen Entscheidung eine ausführliche Konferenz machen. Die Sitzung ist hiermit vertagt. 😉",en:"You can turn a tiny decision into a full conference. This meeting is now postponed. 😉"},
      {de:"Vielleicht brauchst du heute Klarheit. Oder einen Snack. Die Forschung läuft noch. 🍫",en:"Maybe you need clarity today. Or a snack. Research is still ongoing. 🍫"},
      {de:"Du bist nicht unentschlossen. Du prüfst nur gerne alle 46 Möglichkeiten. ☁️",en:"You're not indecisive. You just like to review all 46 possibilities. ☁️"}
    ],
    motivation: [
      {de:"Nicht alles muss heute klar sein. Du darfst den nächsten Schritt gehen, auch wenn du das Ziel noch nicht siehst. 💫",en:"Not everything has to be clear today. You can take the next step even if you can't see the destination yet. 💫"},
      {de:"Du musst nicht wissen, wie alles ausgeht, um heute etwas Gutes anzufangen. 🌤️",en:"You don't need to know how everything will turn out to begin something good today. 🌤️"},
      {de:"Manchmal entsteht Mut nicht vor dem ersten Schritt, sondern erst während du ihn gehst. ✨",en:"Sometimes courage doesn't appear before the first step. It arrives while you're taking it. ✨"},
      {de:"Gib deinen Gedanken etwas Raum, aber lass sie nicht jede Entscheidung für dich treffen. 💙",en:"Give your thoughts some space, but don't let them make every decision for you. 💙"},
      {de:"Du darfst deine Meinung ändern. Wachstum bedeutet nicht, für immer derselbe Mensch zu bleiben. 🌱",en:"You're allowed to change your mind. Growth doesn't mean staying the same person forever. 🌱"},
      {de:"Auch wenn dein Weg gerade unscharf wirkt: Du kannst trotzdem einen guten nächsten Schritt wählen. 🧭",en:"Even if your path looks blurry right now, you can still choose a good next step. 🧭"}
    ]
  },
  snow: {
    fun: [
      {de:"Du hast heute zwei Modi: grosse Träume und unter einer Decke verschwinden. Beides ist verständlich. ❄️",en:"You have two modes today: big dreams and disappearing under a blanket. Both are understandable. ❄️"},
      {de:"Du bist vielleicht ein bisschen stur. Aber immerhin nennt man das bei Bergen Standhaftigkeit. 🏔️",en:"You may be a little stubborn. At least when mountains do it, we call it resilience. 🏔️"},
      {de:"Dein innerer Schweinehund trägt heute Schal und hat eine sehr überzeugende Ausrede. 🧣",en:"Your inner couch potato is wearing a scarf today and has a very convincing excuse. 🧣"},
      {de:"Du brauchst keine grosse Abenteuerreise. Manchmal ist schon das Verlassen der warmen Wohnung ein Erfolg. 😄",en:"You don't need a grand adventure. Sometimes just leaving the warm house is an achievement. 😄"},
      {de:"Du wirkst ruhig. In Wirklichkeit laufen in deinem Kopf wahrscheinlich die Winterspiele. 🥇",en:"You look calm. Meanwhile, your mind is probably hosting the Winter Olympics. 🥇"},
      {de:"Heute darfst du langsam auftauen. Niemand erwartet von dir einen Hochgeschwindigkeitsstart. ☕",en:"You can take your time warming up today. Nobody expects a high-speed start from you. ☕"}
    ],
    motivation: [
      {de:"Auch wenn gerade alles still wirkt, kann sich unter der Oberfläche schon etwas entwickeln. Vertraue deinem Prozess. ❄️",en:"Even when everything seems still, something may already be developing beneath the surface. Trust your process. ❄️"},
      {de:"Du musst nicht schnell sein, um voranzukommen. Beständigkeit bringt dich weiter als Druck. 💙",en:"You don't have to be fast to make progress. Consistency takes you further than pressure. 💙"},
      {de:"Manche deiner stärksten Seiten zeigen sich erst, wenn es schwierig wird. Unterschätze dich nicht. 🏔️",en:"Some of your strongest qualities only show up when things get difficult. Don't underestimate yourself. 🏔️"},
      {de:"Du darfst dich ausruhen, ohne deinen Traum aufzugeben. Pause und Aufgeben sind nicht dasselbe. ✨",en:"You can rest without giving up on your dream. Resting and quitting are not the same thing. ✨"},
      {de:"Ein ruhiger Fortschritt ist immer noch Fortschritt. Bleib freundlich zu dir und geh weiter. 🌟",en:"Quiet progress is still progress. Be kind to yourself and keep going. 🌟"},
      {de:"Du hast mehr Ausdauer, als du dir an manchen Tagen zutraust. Heute reicht es, dranzubleiben. 💫",en:"You have more endurance than you give yourself credit for on some days. Today, simply keep going. 💫"}
    ]
  }
};

function MysteryEnvelope({ language, city }) {
  const sharedMessage = new URLSearchParams(window.location.search).get("note");
  const [opened, setOpened] = useState(() => Boolean(sharedMessage));
  const en = language === "EN";
  const day = (() => { const now = new Date(); return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000); })();
  const sky = mysteryMessagePools[city?.sky] ? city.sky : "cloud";
  const style = day % 2 === 0 ? "fun" : "motivation";
  const pool = mysteryMessagePools[sky][style];
  const note = pool[Math.floor(day / 2) % pool.length];
  const message = sharedMessage || (en ? note.en : note.de);
  const openEnvelope = () => {
    if (!opened) {
      const audio = new Audio("/sounds/Sealed%20Sparkle.mp3");
      audio.volume = 0.72;
      audio.play().catch(() => {});
    }
    setOpened(value => !value);
  };
  const shareNote = async () => {
    const text = "METEORIFF · " + message;
    const shareUrl = new URL(window.location.href);
    shareUrl.searchParams.set("note", message);
    shareUrl.hash = "";
    const url = shareUrl.toString();
    try {
      if (navigator.share) await navigator.share({ title: en ? "A little message for you · METEORIFF" : "Eine kleine Botschaft für dich · METEORIFF", text, url });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(text + "\n\n" + url); }
      else window.prompt(en ? "Copy your message:" : "Kopiere deine Botschaft:", text + "\n\n" + url);
    } catch {}
  };
  return <section className={"mystery-section" + (opened ? " is-open" : "")} aria-label="METEORIFF mystery message">
    <div className="mystery-heading"><span className="experience-kicker">✦ METEORIFF · A LITTLE MOMENT FOR YOU</span>
      <h2>{en ? "A little message for you" : "Eine kleine Botschaft für dich"}</h2>
      <p>{en ? "A little note, chosen for today's sky." : "Ein kleiner Brief – passend zum heutigen Himmel."}</p>
    </div>
    <button type="button" className="mystery-envelope-button" onClick={openEnvelope} aria-expanded={opened} aria-label={en ? (opened ? "Close your mystery letter" : "Open your mystery letter") : (opened ? "Geheimbrief schliessen" : "Geheimbrief öffnen")}>
      <span className="mystery-glow"/>
      <span className="mystery-paper"><span className="mystery-paper-kicker">{en ? "A NOTE FOR YOU" : "EINE NACHRICHT FÜR DICH"}</span><strong>{message}</strong><span className="mystery-paper-sign">— METEORIFF ✦</span></span>
      <img className="mystery-envelope-image" src="/images/mystery-envelope.png.PNG" alt={en ? "A sealed mystery envelope" : "Ein versiegelter geheimnisvoller Briefumschlag"} />
      <span className="mystery-seal" aria-hidden="true">✦</span>
    </button>
    <p className="mystery-hint">{opened ? (en ? "Your little message is waiting above." : "Deine kleine Botschaft wartet oben auf dich.") : (en ? "Tap the envelope to open your message" : "Tippe auf den Umschlag, um deine Botschaft zu öffnen")}</p>
    {opened && <button className="mystery-share" type="button" onClick={shareNote}><Share2 size={16}/>{en ? "Share this message" : "Botschaft teilen"}</button>}
  </section>;
}

function CookieConsent({ language }) {
  const [consent, setConsent] = useState(() => {
    try { return localStorage.getItem("meteoriff-analytics-consent") || ""; }
    catch { return ""; }
  });
  useEffect(() => {
    if (consent === "accepted" && typeof window.loadMeteoriffAnalytics === "function") {
      window.loadMeteoriffAnalytics();
    }
  }, [consent]);
  const choose = value => {
    try { localStorage.setItem("meteoriff-analytics-consent", value); } catch {}
    setConsent(value);
  };
  if (consent) return null;
  return <aside className="cookie-consent" role="dialog" aria-live="polite" aria-label={language === "EN" ? "Analytics preferences" : "Analyse-Einstellungen"}>
    <div className="cookie-consent-copy">
      <strong>{language === "EN" ? "Your privacy matters" : "Deine Privatsphäre ist wichtig"}</strong>
      <p>{language === "EN" ? "METEORIFF uses optional Google Analytics to understand site usage. Analytics is only enabled if you accept." : "METEORIFF verwendet optional Google Analytics, um die Nutzung der Website zu verstehen. Die Analyse wird nur aktiviert, wenn du zustimmst."}</p>
      <a href={language === "EN" ? "/en/privacy/" : "/de/datenschutz/"}>{language === "EN" ? "Privacy policy" : "Datenschutzerklärung"}</a>
    </div>
    <div className="cookie-consent-actions">
      <button type="button" className="cookie-reject" onClick={() => choose("rejected")}>{language === "EN" ? "Reject" : "Ablehnen"}</button>
      <button type="button" className="cookie-accept" onClick={() => choose("accepted")}>{language === "EN" ? "Accept analytics" : "Analyse erlauben"}</button>
    </div>
  </aside>;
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
  const routeSlugs = {DE:{home:"",weather:"wetter",music:"musik",cities:"staedte",mood:"stimmung",imprint:"impressum",privacy:"datenschutz",contact:"kontakt"},EN:{home:"",weather:"weather",music:"music",cities:"cities",mood:"mood",imprint:"imprint",privacy:"privacy",contact:"contact"}};
  const parseLocalizedPath = (pathname) => {
    const parts = pathname.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
    const lang = parts[0] === "en" ? "EN" : "DE";
    const slug = parts[1] || "";
    const route = Object.keys(routeSlugs[lang]).find(key => routeSlugs[lang][key] === slug) || "home";
    return {lang, route};
  };
  const initialPath = parseLocalizedPath(window.location.pathname);
  const [language, setLanguage] = useState(initialPath.lang);
  const [route, setRoute] = useState(initialPath.route);
  const localizedPath = (next, lang=language) => {
    const prefix = lang === "EN" ? "en" : "de";
    const slug = routeSlugs[lang][next] || "";
    return slug ? `/${prefix}/${slug}/` : `/${prefix}/`;
  };
  const navigate = (next, lang=language) => {
    window.history.pushState({}, "", localizedPath(next, lang));
    setLanguage(lang);
    setRoute(next);
    setActiveTab(next === "home" ? "Home" : next[0].toUpperCase()+next.slice(1));
    setPanel("");
    setShowSearch(false);
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const switchLanguage = () => navigate(route, language === "DE" ? "EN" : "DE");
  const [showSearch, setShowSearch] = useState(false);
  const [panel, setPanel] = useState("");
  const [notice, setNotice] = useState("");
  const [weatherHourly, setWeatherHourly] = useState([]);
  const [decisionHours, setDecisionHours] = useState([]);
  const [decisionActivity, setDecisionActivity] = useState("walk");
  const [weatherDays, setWeatherDays] = useState([]);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState("");
  const [cityTimeZone, setCityTimeZone] = useState("Europe/Zurich");
  const [clockNow, setClockNow] = useState(() => Date.now());
  const [moodIndex, setMoodIndex] = useState(0);
  const [smartMomentsEnabled, setSmartMomentsEnabled] = useState(() => { try { return localStorage.getItem("meteoriff-smart-moments") === "on"; } catch { return false; } });
  const [smartMoment, setSmartMoment] = useState(null);
  const [smartIntroOpen, setSmartIntroOpen] = useState(false);
  const [rainExpectedSoon, setRainExpectedSoon] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState(() => typeof Notification !== "undefined" ? Notification.permission : "unsupported");

  useEffect(() => {
    let cancelled = false;
    const loadWeather = async () => {
      setWeatherLoading(true);
      setWeatherError("");
      setCityTimeZone("UTC");
      setWeatherHourly([]);
      setDecisionHours([]);
      setWeatherDays([]);
      setRainExpectedSoon(false);
      try {
        const coordinates = normalizeCityCoordinates(city.name, city.lat, city.lon);
        const weatherQuery = coordinates.lat != null && coordinates.lon != null ? `${coordinates.lat},${coordinates.lon}` : [city.name, city.country].filter(Boolean).join(", ");
        const response = await fetch(`/api/weather?city=${encodeURIComponent(weatherQuery)}&lang=${language.toLowerCase()}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Wetterdaten konnten nicht geladen werden.");
        if (cancelled) return;

        const current = data.current;
        setCityTimeZone(normalizeCityTimeZone(city.name, data.location?.tz_id));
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
          country: normalizeCityCountry(city.name, previous.country),
          temp: Math.round(current.temp_c),
          feel: Math.round(current.feelslike_c),
          condition: conditionText,
          wind: Math.round(current.wind_kph),
          humidity: current.humidity,
          sky,
          weatherTrackId,
          isDay: current.is_day !== 0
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
            k: hour.snow_cm > 0 ? (hour.is_day === 0 ? "snow-night" : "snow")
              : hour.will_it_snow ? (hour.is_day === 0 ? "snow-night" : "snow")
              : hour.will_it_rain || hour.precip_mm > 0 ? (hour.is_day === 0 ? "rain-night" : "rain")
              : hour.cloud > 65 ? (hour.is_day === 0 ? "cloud-night" : "cloud")
              : hour.is_day === 0 ? "moon" : "sun"
          }));
        setWeatherHourly(hours);
        setDecisionHours(allHours.filter(hour => hour.time_epoch >= now).slice(0, 12).map(hour => ({
          time: hour.time_epoch,
          temp: Number(hour.temp_c),
          feels: Number(hour.feelslike_c ?? hour.temp_c),
          rain: Number(hour.chance_of_rain ?? (hour.will_it_rain ? 100 : 0)),
          snow: Number(hour.chance_of_snow ?? (hour.will_it_snow ? 100 : 0)),
          precip: Number(hour.precip_mm || 0),
          snowCm: Number(hour.snow_cm || 0),
          wind: Number(hour.wind_kph || 0),
          gust: Number(hour.gust_kph || hour.wind_kph || 0),
          condition: hour.condition?.text || ""
        })));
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
  }, [city.name, city.country, city.lat, city.lon, language]);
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
  const decisionProfiles = {
    walk: { rain: 1, windLimit: 42, cold: -2, hot: 32 },
    bike: { rain: 1.35, windLimit: 25, cold: 2, hot: 32 },
    run: { rain: 1.1, windLimit: 38, cold: -4, hot: 29 },
    picnic: { rain: 1.5, windLimit: 24, cold: 15, hot: 31 },
    photo: { rain: 1.15, windLimit: 32, cold: -5, hot: 34 }
  };
  const decisionResult = useMemo(() => {
    if (!decisionHours.length || weatherLoading || weatherError) return null;
    const profile = decisionProfiles[decisionActivity] || decisionProfiles.walk;
    const scored = decisionHours.map(hour => {
      let score = 100;
      score -= Math.min(65, hour.rain * 0.65 * profile.rain);
      score -= Math.min(35, hour.snow * 0.45);
      score -= Math.max(0, hour.precip - 0.1) * 12;
      score -= Math.max(0, hour.wind - profile.windLimit) * 1.4;
      score -= Math.max(0, hour.gust - profile.windLimit - 8) * 0.6;
      if (hour.temp < profile.cold) score -= Math.min(24, (profile.cold - hour.temp) * 1.8);
      if (hour.feels > profile.hot) score -= Math.min(25, (hour.feels - profile.hot) * 1.8);
      if (hour.rain < 20 && hour.snow < 15 && hour.precip < 0.1) score += 5;
      return { ...hour, score: Math.max(0, Math.min(100, Math.round(score))) };
    });
    const windows = scored.map((hour, index) => {
      const pair = scored.slice(index, index + 2);
      return { start: hour.time, end: pair[pair.length - 1].time + 3600, score: Math.round(pair.reduce((sum, item) => sum + item.score, 0) / pair.length), rain: Math.max(...pair.map(item => item.rain)), wind: Math.max(...pair.map(item => item.wind)), temp: hour.temp, precip: pair.reduce((sum,item)=>sum+item.precip,0) };
    }).filter((window, index) => scored[index + 1]);
    return windows.sort((a,b)=>b.score-a.score)[0] || null;
  }, [decisionHours, decisionActivity, weatherLoading, weatherError]);
  const decisionActivities = [
    {id:"walk",de:"Spaziergang",en:"Walk",emoji:"🚶"},
    {id:"bike",de:"Fahrrad",en:"Cycling",emoji:"🚴"},
    {id:"run",de:"Joggen",en:"Running",emoji:"🏃"},
    {id:"picnic",de:"Picknick",en:"Picnic",emoji:"🧺"},
    {id:"photo",de:"Fotos",en:"Photos",emoji:"📸"}
  ];
  const decisionTime = timestamp => new Intl.DateTimeFormat(language === "DE" ? "de-CH" : "en-GB", {timeZone:cityTimeZone,hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date(timestamp * 1000));

  const enableSmartMoments = async () => {
    let permission = notificationPermission;
    if (typeof Notification !== "undefined" && permission === "default") {
      try { permission = await Notification.requestPermission(); } catch { permission = "denied"; }
      setNotificationPermission(permission);
    }
    setSmartMomentsEnabled(true);
    try { localStorage.setItem("meteoriff-smart-moments", "on"); } catch {}
    setSmartIntroOpen(false);
    setSmartMoment({ title: language === "EN" ? "Smart Moments are on" : "Smart Moments sind aktiv", body: language === "EN" ? "Weather moments appear at 07:00, 12:00 and 20:00 while METEORIFF is open." : "Wetter-Momente erscheinen um 07:00, 12:00 und 20:00 – solange METEORIFF geöffnet ist.", kind: "welcome" });
  };
  const toggleSmartMoments = () => {
    if (!smartMomentsEnabled) setSmartIntroOpen(true);
    else {
      setSmartMomentsEnabled(false);
      try { localStorage.setItem("meteoriff-smart-moments", "off"); } catch {}
      setSmartMoment({ title: language === "EN" ? "Smart Moments paused" : "Smart Moments pausiert", body: language === "EN" ? "You can turn them back on anytime." : "Du kannst sie jederzeit wieder einschalten.", kind: "welcome" });
    }
  };
  useEffect(() => {
    if (!smartMomentsEnabled || weatherLoading || weatherError) return;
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
  }, [smartMomentsEnabled, cityTimeZone, city.name, rainExpectedSoon, language, weatherLoading, weatherError]);
  useEffect(() => {
    if (!smartMoment) return;
    const timer = setTimeout(() => setSmartMoment(null), 12000);
    return () => clearTimeout(timer);
  }, [smartMoment]);
  const seoSections = {
    DE: {
      home: [["Wetter weltweit entdecken","METEORIFF verbindet eine Wetteransicht mit der Möglichkeit, Städte auf der ganzen Welt zu suchen. Wähle einen Ort und informiere dich über verfügbare aktuelle Wetterbedingungen wie Temperatur, gefühlte Temperatur, Wind und Luftfeuchtigkeit."],["Wetterprognose für die nächsten Stunden","Mit der verfügbaren Stundenprognose kannst du den voraussichtlichen Wetterverlauf besser einschätzen. Je nach Datenlage stehen zusätzlich Vorhersagen für weitere Tage zur Verfügung."],["Instrumentale Musik passend zum Wetter","Entdecke originale instrumentale Soundtracks, deren Klangwelten von Sonne, Regen, Wolken, Gewitter, Schnee und verschiedenen Jahreszeiten inspiriert sind."],["Tägliche Stimmung und kleine Gedanken","Wähle deine aktuelle Stimmung und entdecke einen passenden Gedanken und Soundtrack – als kleinen täglichen Moment für dich."],["Wetter, Musik und Mood an einem Ort","Erkunde das Wetter einer anderen Stadt, wähle einen Soundtrack oder erlebe deinen täglichen Mood-Moment. METEORIFF vereint diese drei Bereiche in einer Web-Erfahrung."]],
      weather: [["Aktuelle Wetterbedingungen","Entdecke das Wetter für eine Stadt deiner Wahl. Die verfügbare Übersicht kann die aktuelle Wetterlage, Temperatur, gefühlte Temperatur, Wind und Luftfeuchtigkeit enthalten."],["Wettervorhersage für die nächsten Stunden","Prüfe die verfügbare Stundenübersicht und erkenne, wie sich die Bedingungen im Laufe des Tages voraussichtlich verändern. Der Umfang kann je nach Ort und Datenverfügbarkeit variieren."],["Wetterprognose für mehrere Tage","Wenn entsprechende Prognosedaten verfügbar sind, kannst du auch einen Blick auf die kommenden Tage werfen."],["Wetter weltweit erkunden","Nutze die Stadtsuche, um eine Stadt oder ein Land einzugeben und die Wetteransicht des gewünschten Ortes zu öffnen."],["Wetterdaten richtig einordnen","Temperatur, gefühlte Temperatur, Wind und Luftfeuchtigkeit beschreiben unterschiedliche Aspekte des Wetters. Betrachte die Angaben gemeinsam."]],
      music: [["Sunrise Above the Clouds – ein heller Anfang","Eine von Sonnenschein inspirierte Klangwelt für neue Anfänge, weite Himmel und positive Momente."],["Rainfall Memories – die Atmosphäre des Regens","Ein Track rund um Regenwetter und nachdenkliche Momente. Er gehört zur ruhigeren Seite der METEORIFF-Sammlung."],["Thunderbolt – Energie im Gewitter","Thunderbolt ist von Gewittern und eindrucksvoller Wetterstimmung inspiriert und steht für das kraftvolle Thema der Sammlung."],["Frozen Kingdom – eine winterliche Klangwelt","Eine cineastische Ambient-Richtung, inspiriert von Schnee und Eis."],["Vier weitere wetterinspirierte Tracks","Above the Sky steht für bewölkten Himmel, Summer Pulse für Sommer und Hitze, After Dark für die Nacht und Rainbow Horizon für den Moment nach dem Regen."],["So hörst du Musik auf METEORIFF","Wähle im Player einen Track und nutze die Steuerung zum Starten, Pausieren, Wechseln und Anpassen der Lautstärke."]],
      cities: [["Orte auf der ganzen Welt suchen","Nutze die Stadtsuche, um eine Stadt oder ein Land einzugeben und einen Ort zu finden, den du entdecken möchtest."],["Reiseziele aus verschiedenen Regionen","Suche bekannte Städte wie New York, London, Tokio, Paris, Zürich, Dubai, Singapur, Sydney, Reykjavík, Kapstadt, Rio de Janeiro und Toronto."],["Die Wetteransicht einer Stadt öffnen","Wähle ein Suchergebnis aus. Je nach Datenverfügbarkeit können aktuelle Bedingungen, Temperatur, gefühlte Temperatur, Wind, Luftfeuchtigkeit und Prognosedaten angezeigt werden."],["Wetter für Reiseideen und Neugier","Vergleiche Wetterbedingungen verschiedener Reiseziele oder erkunde das Wetter in anderen Teilen der Welt. Für wichtige Entscheidungen prüfe zusätzlich eine offizielle lokale Wettervorhersage."],["Tipps für die Suche","Gib den Stadtnamen möglichst eindeutig ein und ergänze das Land, wenn mehrere Orte denselben Namen tragen."]],
      mood: [["Fünf Möglichkeiten, deine Stimmung auszudrücken","Wähle die Stimmung, die deinem Moment am nächsten kommt: fröhlich, ruhig, nachdenklich, voller Energie oder müde und verträumt."],["Ein täglicher Gedanke mit wechselndem Ton","Das Mood-Erlebnis verbindet kurze Texte mit deiner ausgewählten Stimmung. Der Stil wechselt zwischen leichtem Humor und Motivation."],["Musik passend zu deinem Moment","Jede Stimmung ist mit einem Soundtrack aus der METEORIFF-Instrumentalsammlung verbunden."],["Ein einfacher täglicher Check-in","Achte darauf, wie du dich fühlst, wähle die passende Stimmung und entdecke den dazugehörigen Gedanken und Soundtrack. METEORIFF ist ein kreatives Erlebnis, keine Diagnose und kein Ersatz für professionelle Unterstützung."]]
    },
    EN: {
      home: [["Explore weather around the world","METEORIFF brings a city-based weather view together with worldwide city search. Choose a location and explore available current conditions, including temperature, feels-like temperature, wind and humidity."],["Check the hourly weather forecast","Use the available hourly outlook to get a better sense of how conditions may change during the day. Forecasts for additional days may also be shown when data is available."],["Original instrumental music for every kind of sky","Discover original instrumental soundtracks inspired by sunshine, rain, clouds, storms, snow and changing seasons."],["A daily moment for your mood","Choose how you feel and discover a fitting thought and soundtrack, creating a small daily moment for yourself."],["Weather, music and mood in one place","Explore weather in another city, choose a soundtrack or enjoy a daily mood moment. METEORIFF brings these three experiences together."]],
      weather: [["Current weather conditions","Explore the weather for a city you choose. The available overview can include current conditions, temperature, feels-like temperature, wind and humidity."],["Hourly weather forecast","Check the available hourly outlook to see how conditions may change during the day. Forecast coverage can vary by location and data availability."],["Multi-day forecast","Where forecast data is available, review the outlook for upcoming days."],["Explore weather around the world","Use city search to look up a city or country and open its weather view."],["Understand the weather details","Temperature, feels-like temperature, wind and humidity each describe a different part of the weather. Consider the full overview."]],
      music: [["Sunrise Above the Clouds – a brighter beginning","A sunshine-inspired sound world for fresh starts, open skies and uplifting moments."],["Rainfall Memories – the atmosphere of rain","A track inspired by rainy weather and reflective moments, part of the softer side of the METEORIFF collection."],["Thunderbolt – energy in the storm","Inspired by thunderstorms and dramatic weather, Thunderbolt represents the powerful side of the collection."],["Frozen Kingdom – a winter sound world","A cinematic ambient direction inspired by snow and ice."],["Four more weather-inspired tracks","Above the Sky explores cloudy skies; Summer Pulse is inspired by summer and heat; After Dark takes its theme from night; Rainbow Horizon reflects the moment after rain."],["How to listen to METEORIFF music","Select a track in the player and use the controls to play, pause, skip between tracks and adjust the volume."]],
      cities: [["Search for places around the world","Use METEORIFF city search to look up a city or country and find a destination you want to explore."],["Explore destinations across regions","Look up cities such as New York, London, Tokyo, Paris, Zürich, Dubai, Singapore, Sydney, Reykjavík, Cape Town, Rio de Janeiro and Toronto."],["Open a city's weather view","Choose a result to open weather information for that location. Depending on data availability, the view can include current conditions, temperature, feels-like temperature, wind, humidity and forecast details."],["Weather search for travel ideas","Compare conditions between destinations or explore another part of the world. Check an official local forecast for important travel or safety decisions."],["Search tips","Enter the city name clearly and include the country when several places share the same name."]],
      mood: [["Five ways to describe your mood","Choose the mood closest to your moment: bright and happy, calm, reflective, energetic, or sleepy and dreamy."],["A daily thought with a changing tone","The mood experience pairs short messages with your selected mood. The style alternates between light humour and encouragement."],["Music that follows the moment","Each mood is connected to a soundtrack from the METEORIFF instrumental collection."],["A simple daily check-in","Notice how you feel, choose a mood and explore its message and music. METEORIFF is a light creative experience, not a diagnosis or a substitute for professional support."]]
    }
  };
  const navKeys = ["home","weather","music","cities","mood"];
  useEffect(() => {
    const onPop = () => {
      const parsed = parseLocalizedPath(window.location.pathname);
      setLanguage(parsed.lang);
      setRoute(parsed.route);
      setActiveTab(parsed.route === "home" ? "Home" : parsed.route[0].toUpperCase()+parsed.route.slice(1));
      setPanel("");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    const titles = language === "EN"
      ? {home:"METEORIFF — Live Weather, Music & Daily Mood",weather:"Weather Forecast & Live Conditions | METEORIFF",music:"Weather-Inspired Music & Soundtracks | METEORIFF",cities:"Weather Around the World | METEORIFF",mood:"Daily Mood & Weather Moments | METEORIFF"}
      : {home:"METEORIFF — Live-Wetter, Musik & tägliche Stimmung",weather:"Wettervorhersage & aktuelle Bedingungen | METEORIFF",music:"Musik und Soundtracks passend zum Wetter | METEORIFF",cities:"Wetter weltweit entdecken | METEORIFF",mood:"Tägliche Stimmung und Wettermomente | METEORIFF"};
    const descriptions = language === "EN"
      ? {home:"Explore live weather, local forecasts, original weather-inspired music and daily mood moments with METEORIFF.",weather:"Check current weather conditions, temperature, wind, humidity and the hourly forecast for cities around the world.",music:"Discover original soundtracks and music moods inspired by sunshine, rain, snow and the changing sky.",cities:"Explore weather conditions and forecasts for cities around the world with METEORIFF.",mood:"Find a daily mood moment inspired by the weather, with uplifting thoughts and original soundtracks."}
      : {home:"Entdecke aktuelles Wetter, lokale Vorhersagen, eigene Wettersoundtracks und tägliche Stimmungsmomente mit METEORIFF.",weather:"Prüfe aktuelle Wetterbedingungen, Temperatur, Wind, Luftfeuchtigkeit und Stundenprognosen für Städte weltweit.",music:"Entdecke eigene Soundtracks und Musikstimmungen, inspiriert von Sonne, Regen, Schnee und wechselndem Wetter.",cities:"Entdecke aktuelle Wetterbedingungen und Vorhersagen für Städte auf der ganzen Welt mit METEORIFF.",mood:"Entdecke tägliche Stimmungsmomente passend zum Wetter, mit inspirierenden Gedanken und eigenen Soundtracks."};
    const url = new URL(localizedPath(route, language), window.location.origin).href;
    document.documentElement.lang = language === "EN" ? "en" : "de";
    document.title = titles[route];
    let description = document.querySelector('meta[name="description"]');
    if (!description) { description = document.createElement("meta"); description.name = "description"; document.head.appendChild(description); }
    description.content = descriptions[route];
    const socialMeta = (property, value) => {
      let tag = document.querySelector('meta[property="' + property + '"]');
      if (!tag) { tag = document.createElement("meta"); tag.setAttribute("property", property); document.head.appendChild(tag); }
      tag.content = value;
    };
    socialMeta("og:title", titles[route]);
    socialMeta("og:description", descriptions[route]);
    socialMeta("og:url", url);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = url;
    ["en","de"].forEach(code => {
      let alternate = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`);
      if (!alternate) { alternate = document.createElement("link"); alternate.rel = "alternate"; alternate.hreflang = code; document.head.appendChild(alternate); }
      alternate.href = new URL(localizedPath(route, code === "en" ? "EN" : "DE"), window.location.origin).href;
    });
    let xDefault = document.querySelector('link[rel="alternate"][hreflang="x-default"]');
    if (!xDefault) { xDefault = document.createElement("link"); xDefault.rel = "alternate"; xDefault.hreflang = "x-default"; document.head.appendChild(xDefault); }
    xDefault.href = new URL("/en/", window.location.origin).href;
  }, [route, language]);
  const moodMessages = language === "EN" ? ["Make today your kind of sunshine.","A little rain can make room for a brighter story.","Take a breath. Your moment is here."] : ["Mach heute zu deinem Sonnentag.","Nach Regen kommt wieder Licht.","Atme durch. Dieser Moment gehört dir."];
  const en = language === "EN";
  const onBack = () => navigate("home");
  const tr = copy[language];
  const cityCountry = localizeCountry(city.country, language);
  const condition = weatherLoading ? (language === "EN" ? "Loading live weather…" : "Aktuelle Wetterdaten werden geladen…") : weatherError ? (language === "EN" ? "Weather unavailable" : "Wetter nicht verfügbar") : (tr.conditions[city.condition] || city.condition);
  const demoForecast = useMemo(() => city.sky === "rain"
    ? [{t:copy[language].nowTime,v:9,k:"rain"},{t:"15 Uhr",v:9,k:"rain"},{t:"18 Uhr",v:8,k:"cloud"},{t:"21 Uhr",v:7,k:"moon"},{t:"00 Uhr",v:6,k:"moon"}]
    : city.sky === "snow"
    ? [{t:copy[language].nowTime,v:3,k:"snow"},{t:"15 Uhr",v:2,k:"snow"},{t:"18 Uhr",v:1,k:"cloud"},{t:"21 Uhr",v:0,k:"moon"},{t:"00 Uhr",v:-1,k:"moon"}]
    : [{t:copy[language].nowTime,v:city.temp,k:"sun"},{t:"15 Uhr",v:city.temp+2,k:"sun"},{t:"18 Uhr",v:city.temp,k:"cloudsun"},{t:"21 Uhr",v:city.temp-3,k:"moon"},{t:"00 Uhr",v:city.temp-4,k:"moon"}], [city, language]);
  const forecast = weatherHourly.length ? weatherHourly : (weatherLoading || weatherError ? [] : demoForecast);
  const chooseCity = c => { const nextCountry = normalizeCityCountry(c.name, c.country || c.region || city.country); const nextCoordinates = normalizeCityCoordinates(c.name, c.lat, c.lon); if (c.name !== city.name || nextCountry !== city.country || nextCoordinates.lat !== city.lat || nextCoordinates.lon !== city.lon) { setWeatherLoading(true); setWeatherError(""); setWeatherHourly([]); setDecisionHours([]); setWeatherDays([]); setRainExpectedSoon(false); } setCity(previous => ({...previous, name:c.name, country:nextCountry, ...nextCoordinates})); setQuery(""); setCityResults([]); setCitySearchError(""); setShowSearch(false); };
  const iconFor = k => {
    if (k === "rain" || k === "rain-night") return <CloudRain/>;
    if (k === "cloud-night" || k === "snow-night") return <CloudMoon/>;
    if (k === "cloud") return <Cloud/>;
    if (k === "moon") return <Moon/>;
    if (k === "snow") return <Cloud/>;
    if (k === "cloudsun") return <CloudSun/>;
    return <Sun/>;
  };

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={(e) => {e.preventDefault();navigate("home");}}><span className="brand-mark"><CloudSun size={30}/><Music2 size={17}/></span><span><strong>METEO<span>RIFF</span></strong><small>FEEL THE FORECAST. PLAY YOUR MOOD.</small></span></a>
      <nav>{tr.nav.map((t,i)=><button key={t} className={route===navKeys[i]?"nav-active":""} onClick={()=>navigate(navKeys[i])}>{[<Sun/>,<Cloud/>,<Music2/>,<MapPin/>,<Smile/>][i]}<span>{t}</span></button>)}<a className="blog-nav-link" href={language === "EN" ? "/en/blog/" : "/de/blog/"}>Blog</a><a className="blog-nav-link" href="/widget/">Widget</a></nav>
      <div className="top-actions"><button className={"smart-bell" + (smartMomentsEnabled ? " is-on" : "")} onClick={toggleSmartMoments} aria-label={language === "EN" ? "Toggle Smart Moments" : "Smart Moments einschalten oder pausieren"} title={language === "EN" ? "Smart Moments" : "Smart Moments"}><Sparkles size={17}/></button><button className="language" onClick={switchLanguage} aria-label="Change language"><Globe2 size={16}/>{language}⌄</button><button className="icon-button" onClick={()=>setShowSearch(!showSearch)} aria-label="Stadt suchen"><Search/></button></div>
    </header>

    {route === "home" && showSearch && <div className="search-popover"><Search size={18}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder={tr.search}/><button onClick={()=>setShowSearch(false)}>{tr.close}</button>{query.trim().length >= 2 && <div className="search-results">{citySearchLoading && <p>{language === "EN" ? "Searching cities…" : "Städte werden gesucht…"}</p>}{citySearchError && <p>{citySearchError}</p>}{!citySearchLoading && !citySearchError && cityResults.map((c,i)=><button key={`${c.id || c.name}-${c.country}-${i}`} onClick={()=>chooseCity(c)}>{c.name}{c.region ? `, ${c.region}` : ""}, {localizeCountry(c.country, language)}</button>)}{!citySearchLoading && !citySearchError && cityResults.length===0 && <p>{language === "EN" ? "No cities found. Try another spelling." : "Keine Stadt gefunden. Versuche eine andere Schreibweise."}</p>}</div>}</div>}

    {route === "home" && <section className={`hero hero-${city.sky}${city.isDay === false ? " hero-night" : ""}`}>
      <WeatherScene sky={city.sky} isNight={city.isDay === false}/>
      <div className="hero-content">
        {smartMoment && <div className={"smart-moment-toast smart-moment-" + smartMoment.kind} role="status"><button className="smart-moment-close" onClick={() => setSmartMoment(null)} aria-label={language === "EN" ? "Dismiss" : "Schliessen"}>×</button><span className="smart-moment-label"><Sparkles size={13}/> METEORIFF SMART MOMENT</span><strong>{smartMoment.title}</strong><p>{smartMoment.body}</p></div>}
        <div className="weather-copy">
          <button className="city-select" onClick={()=>setShowSearch(!showSearch)}><MapPin size={18}/>{city.name}, {cityCountry}<span>⌄</span></button>
          <div className="now-label">{tr.now} <span className="live-dot"/>{weatherLoading ? (language === "EN" ? " UPDATING" : " LÄDT") : ""}<span className="city-local-clock">{language === "EN" ? "LOCAL TIME" : "ORTSZEIT"} {weatherLoading || weatherError ? "—" : cityLocalTime}</span></div>{weatherError && <div className="weather-error">{weatherError}</div>}
          <div className="temperature"><span className="weather-symbol">{iconFor(city.isDay === false ? (city.sky === "rain" ? "rain-night" : city.sky === "cloud" ? "cloud-night" : city.sky === "snow" ? "snow-night" : "moon") : city.sky)}</span><strong>{weatherLoading ? "…" : weatherError ? "—" : city.temp}°</strong><span className="degree">C</span></div>
          <div className="condition">{condition}</div>
          <div className="weather-meta"><span>{tr.feel} {weatherLoading || weatherError ? "—" : city.feel+"°C"}</span><i/> <span><Wind size={14}/> {weatherLoading || weatherError ? "—" : city.wind+" km/h"}</span><i/> <span><Droplets size={14}/> {weatherLoading || weatherError ? "—" : city.humidity+"%"}</span></div>
        </div>
        <div className="speech-card"><Sparkles size={17}/><p>{city.sky==="rain"?tr.rain:city.sky==="snow"?tr.snow:tr.sunny}</p></div>
        <Mascot sky={city.sky} isNight={city.isDay === false}/>
        <div className="forecast-strip"><div className="strip-title">{tr.hourly}</div>{forecast.map((f,i)=><div className={i===0?"forecast-item current":"forecast-item"} key={f.t}><small>{f.t}</small>{iconFor(f.k)}<strong>{f.v}°</strong></div>)}</div>
        <div className="week-strip"><div className="strip-title">{tr.days}</div>{(weatherDays.length ? weatherDays : tr.weekDays.map((d,i)=>({label:d,max:city.temp+2-i,min:city.temp-5-i,sky:i===2?"rain":i===1?"cloudsun":"sun"}))).map((d,i)=><div className="week-item" key={d.label+i}><small>{d.label}</small>{iconFor(d.sky)}<strong>{d.max}°</strong><span>{d.min}°</span></div>)}</div>
      </div>
    </section>}
    {route === "home" && <MorningConcert language={language}/>}
    {route === "home" && <section className="should-go-section" aria-labelledby="should-go-title">
      <div className="should-go-heading"><span className="experience-kicker">METEORIFF DAILY DECISION</span><h2 id="should-go-title">{language === "EN" ? "Should I Go Now?" : "Soll ich jetzt los?"}</h2><p>{language === "EN" ? "Find the best weather window for what you want to do." : "Finde das beste Wetter-Zeitfenster für das, was du vorhast."}</p></div>
      <div className="should-go-card">
        <div className="should-go-controls"><strong>{language === "EN" ? "What are you planning?" : "Was hast du vor?"}</strong><div className="should-go-activities">{decisionActivities.map(item=><button type="button" key={item.id} className={decisionActivity===item.id?"active":""} onClick={()=>setDecisionActivity(item.id)} aria-pressed={decisionActivity===item.id}><span>{item.emoji}</span>{language==="EN"?item.en:item.de}</button>)}</div></div>
        {weatherLoading ? <div className="should-go-result"><span className="should-go-status">{language==="EN"?"Checking the forecast…":"Wetter wird geprüft…"}</span><p>{language==="EN"?"Updating the hourly forecast for ":"Wir aktualisieren die Stundenprognose für "}{city.name}.</p></div>
        : weatherError || !decisionResult ? <div className="should-go-result should-go-unavailable"><span className="should-go-status">{language==="EN"?"No reliable recommendation yet":"Noch keine verlässliche Empfehlung"}</span><p>{language==="EN"?"Please try again when fresh hourly weather data is available.":"Sobald aktuelle Stunden-Wetterdaten verfügbar sind, können wir ein Zeitfenster empfehlen."}</p></div>
        : <div className="should-go-result"><div className="should-go-result-top"><span className="should-go-status">{decisionResult.score >= 78 ? (language==="EN"?"Good time to go":"Guter Zeitpunkt zum Losgehen") : decisionResult.score >= 52 ? (language==="EN"?"A possible weather window":"Ein mögliches Zeitfenster") : (language==="EN"?"No ideal window ahead":"Kein ideales Zeitfenster in Sicht")}</span><span className="should-go-score">{decisionResult.score}/100</span></div><h3>{decisionResult.score >= 78 ? (decisionResult.start <= Math.floor(clockNow / 1000) + 3600 ? (language==="EN"?"Go for it!":"Jetzt losgehen!") : (language==="EN"?"A better window is coming":"Später ist es günstiger")) : decisionResult.score >= 52 ? (language==="EN"?"A short outing could work":"Ein kurzer Ausflug könnte passen") : (language==="EN"?"Consider waiting":"Lieber noch abwarten")}</h3><p>{language==="EN"?"Best next window: ":"Bestes nächstes Zeitfenster: "}<strong>{decisionTime(decisionResult.start)}–{decisionTime(decisionResult.end)}</strong>. {decisionResult.rain >= 50 ? (language==="EN"?"Rain is possible during this period.":"In diesem Zeitraum ist Regen möglich.") : decisionResult.wind > 25 ? (language==="EN"?"Expect noticeable wind.":"Rechne mit spürbarem Wind.") : (language==="EN"?"The forecast looks relatively favourable.":"Die Vorhersage sieht vergleichsweise günstig aus.")}</p><div className="should-go-metrics"><span>☔ {Math.round(decisionResult.rain)}% {language==="EN"?"rain chance":"Regenchance"}</span><span>🌡️ {Math.round(decisionResult.temp)}°C</span><span>💨 {Math.round(decisionResult.wind)} km/h</span></div></div>}
        <div className="should-go-footnote">{language==="EN"?"Based on the hourly forecast for ":"Basierend auf der Stundenprognose für "}{city.name}. {language==="EN"?"Forecasts can change; this is a guide, not a guarantee.":"Vorhersagen können sich ändern – dies ist eine Orientierung, keine Garantie."}</div>
      </div>
    </section>}
    {route === "home" && <DailyWeatherMoment city={city} language={language}/>}
    {route === "home" && <MysteryEnvelope language={language} city={city}/>}
    {route === "home" && <section className="home-experiences-section" aria-label={language === "EN" ? "Explore METEORIFF" : "METEORIFF entdecken"}>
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
    {smartIntroOpen && <div className="smart-intro-backdrop" role="presentation" onClick={() => setSmartIntroOpen(false)}><section className="smart-intro" role="dialog" aria-modal="true" aria-labelledby="smart-intro-title" onClick={event => event.stopPropagation()}><button className="smart-intro-close" onClick={() => setSmartIntroOpen(false)} aria-label={language === "EN" ? "Close" : "Schliessen"}>×</button><span className="smart-moment-label"><Sparkles size={14}/> METEORIFF SMART MOMENTS</span><h2 id="smart-intro-title">{language === "EN" ? "Little weather moments, right on time." : "Kleine Wetter-Momente – genau zur richtigen Zeit."}</h2><p>{language === "EN" ? "METEORIFF checks the local forecast and surprises you with helpful or uplifting messages throughout the day." : "METEORIFF schaut auf die lokale Wettervorhersage und überrascht dich tagsüber mit hilfreichen oder aufmunternden Nachrichten."}</p><div className="smart-intro-times"><div><strong>07:00</strong><span>{language === "EN" ? "Morning · e.g. umbrella reminder" : "Morgen · z. B. Regenschirm-Erinnerung"}</span></div><div><strong>12:00</strong><span>{language === "EN" ? "Midday · weather or little break" : "Mittag · Wetterhinweis oder kleine Pause"}</span></div><div><strong>20:00</strong><span>{language === "EN" ? "Evening · slow down and unwind" : "Abend · entspannen und abschalten"}</span></div></div><p className="smart-intro-note">{language === "EN" ? "Only while the app is open. Browser notifications are optional and depend on your device." : "Nur solange die App geöffnet ist. Browser-Mitteilungen sind optional und hängen von deinem Gerät ab."}</p><div className="smart-intro-actions"><button className="smart-intro-secondary" onClick={() => setSmartIntroOpen(false)}>{language === "EN" ? "Not now" : "Später"}</button><button className="smart-intro-primary" onClick={enableSmartMoments}>{language === "EN" ? "Enable Smart Moments" : "Smart Moments aktivieren"}</button></div></section></div>}
    {["imprint","privacy","contact"].includes(route) && <section className="content-page legal-page"><button className="page-back" onClick={()=>navigate("home")}>← {language==="EN"?"Home":"Startseite"}</button>{route==="imprint" ? <><h1>{language==="EN"?"Imprint":"Impressum"}</h1><h2>{language==="EN"?"Website operator":"Angaben zum Betreiber"}</h2><p>Mohamed Warsame<br/>Glärnischstrasse 7<br/>5432 Neuenhof<br/>Switzerland</p><h2>{language==="EN"?"Contact":"Kontakt"}</h2><p><a href="mailto:mohamedwarsame_817@hotmail.com">mohamedwarsame_817@hotmail.com</a></p><h2>{language==="EN"?"Responsible for content":"Verantwortlich für Inhalte"}</h2><p>Mohamed Warsame</p><h2>{language==="EN"?"Disclaimer":"Haftungshinweis"}</h2><p>{language==="EN"?"The content of this website is prepared with care. No guarantee is given as to accuracy, completeness or timeliness. Weather information is provided for general guidance and may be delayed or inaccurate. Do not rely on it for safety-critical decisions.":"Die Inhalte dieser Website werden mit Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität wird keine Gewähr übernommen. Wetterinformationen dienen der allgemeinen Orientierung und können verzögert oder ungenau sein. Verlasse dich bei sicherheitsrelevanten Entscheidungen nicht allein darauf."}</p><p>{language==="EN"?"External links are the responsibility of their respective operators.":"Für externe Links sind ausschliesslich deren jeweilige Betreiber verantwortlich."}</p></> : route==="contact" ? <><h1>{language==="EN"?"Contact":"Kontakt"}</h1><p>{language==="EN"?"For questions about METEORIFF, privacy or this website, contact:":"Bei Fragen zu METEORIFF, zum Datenschutz oder zur Website erreichst du mich unter:"}</p><p><a href="mailto:mohamedwarsame_817@hotmail.com">mohamedwarsame_817@hotmail.com</a></p></> : <><h1>{language==="EN"?"Privacy Policy":"Datenschutzerklärung"}</h1><p><strong>{language==="EN"?"Controller":"Verantwortlicher"}:</strong><br/>Mohamed Warsame, Glärnischstrasse 7, 5432 Neuenhof, Switzerland<br/><a href="mailto:mohamedwarsame_817@hotmail.com">mohamedwarsame_817@hotmail.com</a></p><h2>{language==="EN"?"1. Scope and purpose":"1. Geltungsbereich und Zweck"}</h2><p>{language==="EN"?"This notice explains how personal data may be processed when you visit or use METEORIFF. Data is processed to operate the website, provide weather and music features, maintain security, respond to enquiries and display advertising.":"Diese Erklärung informiert darüber, wie Personendaten beim Besuch und bei der Nutzung von METEORIFF bearbeitet werden können. Die Bearbeitung dient dem Betrieb der Website, den Wetter- und Musikfunktionen, der Sicherheit, der Beantwortung von Anfragen und der Anzeige von Werbung."}</p><h2>{language==="EN"?"2. Server logs and hosting":"2. Serverprotokolle und Hosting"}</h2><p>{language==="EN"?"The website is hosted using Cloudflare Pages. When pages are requested, technical data such as IP address, date and time, requested URL, browser information and error logs may be processed for delivery, security and troubleshooting. Cloudflare may process data in countries outside Switzerland.":"Die Website wird über Cloudflare Pages bereitgestellt. Beim Aufruf können technische Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene URL, Browserinformationen und Fehlerprotokolle zur Auslieferung, Sicherheit und Fehlerbehebung bearbeitet werden. Cloudflare kann Daten auch ausserhalb der Schweiz bearbeiten."}</p><h2>{language==="EN"?"3. Weather data":"3. Wetterdaten"}</h2><p>{language==="EN"?"METEORIFF uses WeatherAPI to retrieve weather information for a selected location. Search terms or location-related query data may be transmitted to the weather service to provide the requested forecast.":"METEORIFF verwendet WeatherAPI, um Wetterinformationen für einen ausgewählten Ort abzurufen. Suchbegriffe oder ortsbezogene Abfragedaten können an den Wetterdienst übermittelt werden, damit die gewünschte Wetterprognose bereitgestellt werden kann."}</p><h2>{language==="EN"?"4. Advertising and third-party technologies":"4. Werbung und Technologien Dritter"}</h2><p>{language==="EN"?"If third-party advertising is enabled on the website or through its hosting configuration, the advertising provider may process technical request data and related identifiers to deliver and measure advertisements. The provider and applicable settings should be identified here before advertising is activated.":"Falls Werbung über die Website oder ihre Hosting-Konfiguration durch einen Drittanbieter aktiviert ist, kann dieser technische Zugriffsdaten und zugehörige Kennungen zur Auslieferung und Messung von Werbung bearbeiten. Anbieter und geltende Einstellungen müssen vor der Aktivierung hier konkret angegeben werden."}</p><p>{language==="EN"?"You can restrict cookies and similar technologies in your browser settings. Blocking them may affect some functions. Where applicable law requires consent or an objection mechanism, the relevant controls must be provided before the corresponding non-essential processing takes place.":"Du kannst Cookies und ähnliche Technologien in den Einstellungen deines Browsers einschränken. Das kann einzelne Funktionen beeinträchtigen. Soweit das anwendbare Recht eine Einwilligung oder Widerspruchsmöglichkeit verlangt, müssen entsprechende Einstellungen vor der betreffenden nicht notwendigen Bearbeitung angeboten werden."}</p><h2>{language==="EN"?"5. Music and media":"5. Musik und Medien"}</h2><p>{language==="EN"?"Audio files and cover images are delivered from the website's hosting environment. Your browser requests these files when you use the music features.":"Audiodateien und Coverbilder werden über die Hosting-Umgebung der Website ausgeliefert. Dein Browser ruft diese Dateien ab, wenn du die Musikfunktionen nutzt."}</p><h2>{language==="EN"?"6. Contact requests":"6. Kontaktanfragen"}</h2><p>{language==="EN"?"If you email me, I process the information you provide, including your email address and message, to respond and handle the request.":"Wenn du mir eine E-Mail sendest, bearbeite ich die von dir übermittelten Angaben einschliesslich E-Mail-Adresse und Nachricht, um deine Anfrage zu beantworten und zu bearbeiten."}</p><h2>{language==="EN"?"7. Retention, security and international transfers":"7. Aufbewahrung, Sicherheit und Auslandübermittlung"}</h2><p>{language==="EN"?"Data is retained only as long as necessary for the stated purposes or legal obligations. Service providers may process data abroad; the applicable safeguards depend on the provider and destination.":"Daten werden nur so lange aufbewahrt, wie es für die genannten Zwecke oder gesetzliche Pflichten erforderlich ist. Dienstleister können Daten im Ausland bearbeiten; die anwendbaren Garantien hängen vom Anbieter und Empfängerland ab."}</p><h2>{language==="EN"?"8. Your rights and contact":"8. Deine Rechte und Kontakt"}</h2><p>{language==="EN"?"Under applicable Swiss data protection law, you may request information about personal data concerning you and, where legally available, request correction, deletion or restriction. Contact:":"Nach dem anwendbaren Schweizer Datenschutzrecht kannst du Auskunft über deine Personendaten verlangen und – soweit gesetzlich vorgesehen – Berichtigung, Löschung oder Einschränkung beantragen. Kontakt:"} <a href="mailto:mohamedwarsame_817@hotmail.com">mohamedwarsame_817@hotmail.com</a>.</p><p>{language==="EN"?"Last updated: 1 January 2027. This notice must be reviewed whenever services, advertising settings or data flows change.":"Stand: 1. Januar 2027. Diese Erklärung muss angepasst werden, wenn sich Dienste, Werbeeinstellungen oder Datenflüsse ändern."}</p></>}</section>}
    {route !== "home" && !["imprint","privacy","contact"].includes(route) && <FullPage route={route} language={language} city={city} setCity={setCity} forecast={forecast} weatherDays={weatherDays} weatherLoading={weatherLoading} weatherError={weatherError} moodMessages={moodMessages} moodIndex={moodIndex} setMoodIndex={setMoodIndex} onBack={()=>navigate(route === "weather" && returnRoute === "cities" ? "cities" : "home")} onSelectCity={()=>setReturnRoute("cities")}/>}
    {panel && route === "home" && <section className="detail-panel"><button onClick={()=>{setPanel("");setNotice("");}}>{tr.close} ✕</button><h2>{panel==="Weather"?(language==="EN"?"Weather forecast":"Wettervorhersage"):panel==="Music"?(language==="EN"?"Weather soundtracks":"Wetter-Soundtracks"):panel==="Cities"?(language==="EN"?"Explore cities":"Städte entdecken"):(language==="EN"?"Daily mood":"Tages-Mood")}</h2>{notice && <p>{notice}</p>}{panel==="Cities" && cities.map(c=><button key={c.name} onClick={()=>{chooseCity(c);setPanel("");}}>{c.name}, {tr.countries[c.country]||c.country} · {c.temp}°C</button>)}{panel==="Weather" && <p>{city.name}: {forecast.map(x=>x.t+" "+x.v+"°").join(" · ")}</p>}{panel==="Music" && <p>{language==="EN"?"Selected soundtrack:":"Ausgewählter Soundtrack:"} {track.title}. {language==="EN"?"Open Music to play it.":"Öffne Musik, um ihn abzuspielen."}</p>}{panel==="Mood" && <><p>{moodMessages[moodIndex]}</p><button onClick={()=>setMoodIndex((moodIndex+1)%moodMessages.length)}>{language==="EN"?"Another mood":"Neuer Mood"}</button></>}</section>}
    {!["imprint","privacy","contact"].includes(route) && seoSections[language]?.[route] && <section className="seo-content" aria-labelledby="seo-content-title"><div className="seo-content-inner"><h2 id="seo-content-title">{language === "EN" ? "Discover more about METEORIFF" : "Mehr über METEORIFF entdecken"}</h2>{seoSections[language][route].map(([heading,body]) => <article className="seo-content-item" key={heading}><h3>{heading}</h3><p>{body}</p></article>)}</div></section>}
    {!["imprint","privacy","contact"].includes(route) && <section className="quick-discover" aria-label={language === "EN" ? "Explore METEORIFF" : "METEORIFF entdecken"}><div className="quick-discover-inner"><span className="experience-kicker">{language === "EN" ? "MAKE THE MOST OF YOUR DAY" : "MACH MEHR AUS DEINEM TAG"}</span><h2>{language === "EN" ? "Your next weather moment starts here." : "Dein nächster Wetter-Moment beginnt hier."}</h2><p>{language === "EN" ? "Check the forecast, discover a new city or find a soundtrack for the sky." : "Prüfe die Vorhersage, entdecke eine neue Stadt oder finde den passenden Soundtrack zum Himmel."}</p><div className="quick-discover-actions"><button type="button" onClick={() => navigate("weather")}>{language === "EN" ? "3-day forecast" : "3-Tage-Vorhersage"} <span>↗</span></button><button type="button" onClick={() => navigate("cities")}>{language === "EN" ? "Explore cities" : "Städte entdecken"} <span>↗</span></button><button type="button" onClick={() => navigate("music")}>{language === "EN" ? "Weather music" : "Wetter-Musik"} <span>↗</span></button></div><DailyWeatherQuiz language={language}/></div></section>}
    <CookieConsent language={language}/>
  </main>;
}

createRoot(document.getElementById("root")).render(<App/>);