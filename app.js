const VOWELS = "AEIOU";
const CONSONANTS = "BCDFGHJKLMNPRSTVW";
const SMALL_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const LARGE_NUMBERS = [25, 50, 75, 100];
const CONUNDRUMS = [
  "ADVENTURE", "BROADCAST", "DREAMLAND", "ELEVENTHS", "FREQUENCY",
  "HIGHLIGHT", "HOSPITALS", "IMPORTANT", "KNOWLEDGE", "LIGHTNING",
  "MATERIALS", "NOTEBOOKS", "PAINTINGS", "THOUSANDS", "VOLUMETER"
];
const WORDS = `
able about above absent accept across act action active actor add adjust admire admit adopt adult advice afford after again agency agent agree ahead alarm album alert alike alive allow almost alone along alter always amaze ambition among amount amused ancient anger angle angry animal announce annual answer anyone appeal appear apple apply april arch area argue arise arm around arrange arrive arrow art artist as asset assist assume athlete atlas attack attend august aunt author autumn avoid awake award aware away awful baby back badge bake balance ball banana band bank base basic basket bath battle beach bean bear beat beauty because become bed been before begin behave behind believe bell belong below belt bench bend berry beside best better between beyond bicycle bid big bird birth black blade blame blank blast blend bless block blood blossom blue board boast boat body bold bone bonus book border bottle bottom bounce brain brand brave bread break breathe breeze brick bridge brief bright bring broad broken brother brown brush budget build burn burst business butter button buyer cabin cable cactus cage cake call calm camera camp can cancel candy canvas capable capital capture car card care career carpet carry case cash cast casual cat catch cause cave celebrate cell center certain chain chair chalk champion change chaos chapter charge charm chart chase chat cheap check cheek cheese chef chemical chest chief child choice choose chorus circle city civil claim class clean clear clever climb close club coach coast coat code coffee cold collect college color comfort comic common company compare compete complete complex concern condition connect consider contact contain content continue control cook cool copy coral correct cost cotton could country couple course court cousin cover cow crash crazy cream create credit crew crop cross crowd cry cultural cup cute cycle daily damage dance danger daring dark data date daughter dawn day dead deal dear debate decide decide decision decorate degree delay deliver demand depend depth describe deserve design desire desk detail develop diamond diary did die differ dinner direction direct dirt discover discuss dish distance divide doctor does dog dollar domestic done double down draft drag drama draw dream dress drink drive drop drug drum dry duck due during duty each eagle early earn earth ease east easy eat echo edge edit education effect effort egg eight either elbow elder election electric elegant element else email embrace emerge emotion empire employ empty enable end enemy energy engage engine enjoy enough enter entire environment equal escape estate evening event ever every exact example excellent except exchange excite excuse exist expect experience expert explain express extend extra eye fabric face fact fail faith fall false family famous fan fancy fantastic farm fashion fast fat father fault favorite fear feature feed feel feet fellow fence festival fever few fiber field fight figure fill film final finance find fine finger finish fire firm first fish fit five flag flame flash flat flavor float floor flower fly focus fold food foot for force forest forget form fort fortune forum forward found four frame free freedom fresh friend from front fruit full funny future gain game garage garden gas gate gather gave general gentle get gift girl give glad glass global goal gold golf gone good goodbye govern grain grand grant grass grateful great green greeting grew grey grill ground group grow guess guide gun habit had hair half hand handle happen happy hard has hat have he head health hear heart heat heaven heavy hello help her here hero hide high hill himself history hit hold hole holiday home honest honor hope horse hospital host hot hour house how huge human humble humor hundred hungry hunt hurry hurt ice idea ideal ignore image imagine impact improve include increase indeed index industry infant information inner innocent input insect inside insist install instant instead instrument interest into invent invent invite involve iron is island issue item jacket jam jar jazz jeans jelly jewel job join joke journey joy judge juice jump jury just keep key kick kid kind king kiss knee knew knife know known lab label labor lack ladder lady lake lamp land language large last late later laugh launch law layer lead learn least leave lecture left leg leisure lend length less lesson let letter level library lie life light like limit line link list listen little live load loan lock lonely long look loose lord lose loud love low loyal lucky lunch machine magazine magic mail main major make male man manage manner many map march mark market marry mask master match matter may maybe meal mean measure meat media meet member memory mention menu mere message metal method middle might million mind mine mirror miss mistake mix model modern moment money monkey month mood moon more morning most mother motion mountain mouth move much music must mutual my myself mystery name narrow nation native natural nature nearby neat necessary neck need neither nerve never new news next nice night nine no noble nobody noise noon nor normal north nose note notice novel nowhere nuclear number nurse nut object observe obtain obvious occur ocean odd offer office often oil okay old on once one onion online only open opera opinion opportunity opposite orange orbit order ordinary organic organize origin other ought our out outside oven own pace pack page pain paint pair pale pan paper parent park part partner party pass past path pattern pause pay peace peak pear pen people pepper perfect perform period person pet phone photograph phrase physical piano pick picture piece pig pile pilot pink pipe pitch pizza place plain plan plant plate play please plenty poem point poison pole police polite pond pony pool poor popular position possible post potato pound power practice praise pray prefer prepare present pretty prevent price pride primary print prior private prize problem process produce product program promise proof proud prove provide public pull puzzle quality quarter queen question quick quiet quite rabbit race radio rail rain raise ran ranch range rank rapid rare rate rather reach read ready real reason receive record red reduce refer reflect refuse region regular reject relate relax release rely remain remember remind remote remove rent repair repeat replace reply report request rescue rest result return reveal review rice rich rid ride right ring rise risk river road roast rob robot rock role room root rope rose rough round route row royal rubber rude rule run rural sad safe sail salad salary sale salt same sample sand save say scale scan scare scene school science score scream screen sea search season seat second secret section secure see seed seek seem select sell send sense series serious serve set settle seven several severe sew shadow share shark she shelf shine ship shirt shoe shoot shop shore short should shout show shrimp shy sick side sight sign signal silent simple since sing single sister sit site situation size skate skill skin skirt sky sleep slice slide slow small smart smell smile smooth snap snow so soap soccer social soft soil solar solid solution solve some song soon sorry sort soul sound soup sour source south space spare speak speed spell spend spice spider spin spirit split spoil spoon sport spot spread spring square stage stair stand star start state stay steak steal steam steel stem step stick still sting stock stone stood stop store storm story stove straight strange street stretch strike string strong student study stuff style subject succeed such sudden sugar suit summer sun sunny super supply sure surface surprise surround survey suspect sweet swim swing switch symbol system table tail take talk tall target task taste taxi tea teach team tear technology teen tell ten tend tennis term test text than thank that theater their them theme then theory there these they thick thin thing think third thirsty this though thought thousand three through throw thumb thunder ticket tidy tie tiger time tiny title to today toe together tomorrow tone tongue tonight tool tooth top total touch tough tour toward towel tower town toy track trade train travel treat tree trend trick trip trouble true trust truth try tune turn twenty twice twin two type typical ugly ultimate unable under understand unique unit universe unless until unusual up upon upper upset urban use useful usual vacation valley value vanish variety vast vegetable vehicle venture verb very video view village violent virtual visit voice volume vote wait wake walk wall want war warm was wash waste watch water wave way we weather web wedding week weight welcome well went were west wet whale what when where which while white whole why wide wife wild will win wind window wine wing winter wire wise wish with woman wonder wood word work world worry worth would write wrong yard year yell yes yet young youth
`.trim().split(/\s+/);
WORDS.push("stare");
WORDS.push(...`
abandon ability absorb abstract abuse academy access accident account achieve acid acquire adapt address admire admit advance adventure advertise affect afternoon afterward agriculture aid aim air airport alarm algebra album alcohol alive alley alphabet amateur ambition amount ancient announce annual anxiety apartment apology apparent appetite approach approval architect archive argument arise army arrival article artist ashamed aspect athlete atmosphere attach attempt attitude attract audience author autumn available average avoid awake awkward balance balcony balloon band bargain barrier basic basket bathroom battery beach beard beast bedroom begin behavior benefit bicycle biology birthday blanket bless blind blossom blouse border borrow bother bottle bottom bound brain brand brass breakfast brilliant broken bronze bubble building burglar burden button cable calculate calendar camera campaign campaign cancel candidate canyon capable capacity capital captain capture carpet castle category celebrate ceiling century ceremony cereal certain challenge champion chapter character charity charming chemistry chicken childhood chimney chocolate choice circle citizen civilization clarify classic climate clinic clock clue clumsy coach coastal coconut collect colony column combine comedy comfort command comment committee community company compare compass compete complaint complete complex composer concentrate concept concern concert conclude condition confidence confirm conflict confuse congress connect conquer conscience consider consistent constant construction contact contain context continue contract contrast contribute control convenient conversation convince cookie cooperate coordinate correct corridor costume courage cousin creature credit criminal crisis critic crucial cruise curious customer cycle damage dangerous darkness deadline debate decade decorate decrease dedicate defend defense define degree deliver democracy demonstrate dentist department depend deposit describe desert design desperate destroy determine develop device dictionary difference difficult dinner dinosaur direction disability disappear disaster discover discussion disease distance district divide document domestic dominate dramatic drought during eager eagle earthquake economic economy edition educate effective efficient effort eighty either elderly element elevator eleven elite embrace emerge emergency emotion employee employer empty enable encourage end enemy energy engage engine enhance enormous enough enrich enroll entertain enthusiasm entire entrance envelope episode equal equipment error escape essential estimate ethics evening every evidence exact examine example excellent exception excitement exercise exhibit exist expand expectation expensive experience experiment expert explain explore express extend extensive extra extraordinary eye eyebrow fabric facility failure familiar family fantasy farmer fashion father fatigue fault feature federal feedback fence festival fiber fiction figure finance firefighter flourish focus follow foolish forbid foreign forever forgotten formal formula fortune forward fragile fragrance frequently fresh friction friend frighten furniture galaxy gambling gasoline gather general geography geometry genuine gesture ghost giant glimpse gloomy glove govern graceful graduate grocery guarantee guardian guilty guitar handful handsome happiness harvest haunted hazard health helicopter helpful hesitate highlight historical honesty horizon hospital human humble humorous hurricane identify identity illustrate imaginary immediate immigrant immense immunity impact important improve incredible independent indicate individual industrial infection influence ingredient initial inject injury insect inside insist instance instant intention interesting interfere international interview introduce invent investment invitation involve island jacket jealous jelly jeopardy journal journey joyful judge justify kingdom kitchen knowledge labor laboratory landscape language lantern laughter lawyer leader leather legend leisure lesson letter lightning luggage machinery magazine magnet magnitude maintenance majority marriage material mathematics maximum meadow meaning mechanic medal medicine medieval memory mention merchant mercy message midnight military million miniature minimum miracle miserable mistake mixture moisture monkey monument morning mosquito motion mountain movement museum music mystery native natural naughty necklace negative neighbor nephew nervous network neutral nightmare nineteen nervous neutral nobody notice novel nutrient observe occasion occur ocean office opponent opportunity opposite orchestra ordinary original ornament outdoor outline owner oxygen package paddle palace paragraph parade parent parking passenger passion patient pattern payment peaceful penalty pension percent perfect perform perfume permission person personality persuade photograph physics pianist picnic pioneer pirate planet plastic playground pleasant pleasant pocket position positive possibility powerful precious prefer prejudice preparation presence pressure prevent previous principal principle priority prison prisoner private probable problem procedure process professional professor progress project promise promote propose proud province public puppy purchase quality quantity quarter question quiet rabbit railroad rainbow raise random rapidly rapid rather reaction reader realistic reason receive recipe recognize record recycle reduce refer reflection regular relationship relief remember remind remove replace reply report research resident resource respond restaurant result revenge rhythm ridiculous rocket romance rotation rubber routine rural safety science scissors scratch schedule scheme scholarship scissors sculpture season secretary section serious session several severe shelter sheriff shoulder sickness silence similar simplicity sincerely singer situation skeleton skilled solution somehow somebody somewhere species specialist speech squirrel stadium strategy strength stretching structure struggle student study subject submit subway succeed success sudden suffer support suppose surgery surprise surround survival swimmer symbol sympathy system tablet talent talkative tapestry telescope temperature terrible territory theater thirsty thorough thousand thunder thirsty ticket tonight topic tourist toward towel tournament tradition traffic tragedy transfer transform translate transport travel treasure triangle tropical trouble truth typical ugly umbrella unable unaware uncertain uncle uncover undergo uniform unique united universe unknown unlikely unusual upright upward urgent useful vacation vacuum valley valuable variation vehicle velvet venture vertical victory video village vinegar violent visible visitor vitamin volunteer voyage waitress weather website wedding weekday welcome western whisper whistle wildlife wisdom without wonderful wooden worker worried worship worthless wound writer yearbook yellow yesterday youthful zucchini
`.trim().split(/\s+/));

class LetterSolver {
  constructor(dictionary) {
    this.dictionary = [...new Set(dictionary.map((word) => word.toUpperCase().replace(/[^A-Z]/g, "")))]
      .filter((word) => word.length > 0);
  }

  canMakeWord(word, tiles) {
    const available = new Map();
    for (const tile of tiles) {
      const letter = String(tile).toUpperCase();
      if (/^[A-Z]$/.test(letter)) {
        available.set(letter, (available.get(letter) || 0) + 1);
      }
    }

    for (const letter of String(word).toUpperCase()) {
      const count = available.get(letter) || 0;
      if (count === 0) return false;
      available.set(letter, count - 1);
    }
    return true;
  }

  findBestWord(tiles, limit = 12) {
    const words = this.dictionary
      .filter((word) => word.length <= 9 && this.canMakeWord(word, tiles))
      .sort((a, b) => b.length - a.length || a.localeCompare(b));

    return {
      best: words[0] || null,
      words: words.slice(0, limit)
    };
  }
}

const letterSolver = new LetterSolver(WORDS);
window.LetterSolver = LetterSolver;
window.letterSolver = letterSolver;

const letters = [];
const numbers = [];
let target = null;
let largeCount = 0;
let lettersTimerId = null;
let numbersTimerId = null;
let conundrumTimerId = null;
let roundNumber = 1;
const playerScores = { one: 0, two: 0 };
let conundrumAnswer = "";
let conundrumLetters = [];
let musicContext = null;
let musicGain = null;
let musicTimerId = null;
let musicEnabled = false;

const letterBoard = document.querySelector("#letter-board");
const numberBoard = document.querySelector("#number-board");
const wordFeedback = document.querySelector("#word-feedback");
const wordInput = document.querySelector("#word-answer");

function renderLetters() {
  letterBoard.replaceChildren();
  for (let index = 0; index < 9; index += 1) {
    const letter = letters[index];
    const tile = document.createElement("div");
    tile.className = `letter-tile${letter ? (VOWELS.includes(letter) ? " is-vowel" : "") : " is-empty"}`;
    tile.textContent = letter || "·";
    tile.setAttribute("aria-label", letter ? `Letter ${letter}` : `Empty tile ${index + 1}`);
    letterBoard.append(tile);
  }
  document.querySelectorAll("[data-kind]").forEach((button) => {
    button.disabled = letters.length === 9;
  });
}

function renderNumbers() {
  numberBoard.replaceChildren();
  for (let index = 0; index < 6; index += 1) {
    const value = numbers[index];
    const tile = document.createElement("div");
    const isLarge = value !== undefined && LARGE_NUMBERS.includes(value);
    tile.className = `number-tile${isLarge ? " is-large" : ""}${value === undefined ? " is-empty" : ""}`;
    tile.textContent = value === undefined ? "·" : String(value);
    tile.setAttribute("aria-label", value === undefined ? `Empty tile ${index + 1}` : `Number ${value}`);
    numberBoard.append(tile);
  }
  document.querySelector('[data-number-kind="small"]').disabled = numbers.length === 6;
  document.querySelector('[data-number-kind="large"]').disabled = numbers.length === 6 || largeCount === 4;
  document.querySelector("#generate-target").disabled = numbers.length !== 6;
}

function renderConundrum() {
  const board = document.querySelector("#conundrum-board");
  board.replaceChildren();
  for (let index = 0; index < 9; index += 1) {
    const tile = document.createElement("div");
    tile.className = "letter-tile";
    tile.textContent = conundrumLetters[index] || "·";
    tile.setAttribute("aria-label", conundrumLetters[index] ? `Letter ${conundrumLetters[index]}` : `Empty tile ${index + 1}`);
    board.append(tile);
  }
}

function chooseConundrum() {
  conundrumAnswer = CONUNDRUMS[Math.floor(Math.random() * CONUNDRUMS.length)];
  conundrumLetters = conundrumAnswer.split("");
  for (let index = conundrumLetters.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [conundrumLetters[index], conundrumLetters[swap]] = [conundrumLetters[swap], conundrumLetters[index]];
  }
  if (conundrumLetters.join("") === conundrumAnswer) {
    conundrumLetters.push(conundrumLetters.shift());
  }
  document.querySelector("#conundrum-answer").value = "";
  document.querySelector("#conundrum-feedback").textContent = "";
  document.querySelector("#conundrum-feedback").className = "feedback";
  document.querySelector("#conundrum-result").hidden = true;
  document.querySelector("#conundrum-timer").textContent = "30";
  document.querySelector("#start-conundrum").disabled = false;
  renderConundrum();
}

function checkConundrum() {
  const answer = document.querySelector("#conundrum-answer").value.trim().toUpperCase();
  const feedback = document.querySelector("#conundrum-feedback");
  if (!answer) {
    feedback.textContent = "Enter your nine-letter answer.";
    feedback.className = "feedback is-bad";
  } else if (answer === conundrumAnswer) {
    feedback.textContent = "Correct! 1 point.";
    feedback.className = "feedback is-good";
  } else {
    feedback.textContent = "Not this time.";
    feedback.className = "feedback is-bad";
  }
}

function playStudioTone(frequency, duration, volume = 0.05, type = "triangle") {
  if (!musicContext || !musicGain) return;
  const oscillator = musicContext.createOscillator();
  const envelope = musicContext.createGain();
  const now = musicContext.currentTime;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  envelope.gain.setValueAtTime(0.0001, now);
  envelope.gain.exponentialRampToValueAtTime(volume, now + 0.01);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(envelope);
  envelope.connect(musicGain);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

function playClockTick() {
  if (!musicContext || !musicGain) return;

  const now = musicContext.currentTime;
  const noiseLength = Math.floor(musicContext.sampleRate * 0.035);
  const noiseBuffer = musicContext.createBuffer(1, noiseLength, musicContext.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);

  for (let index = 0; index < noiseLength; index += 1) {
    const decay = 1 - index / noiseLength;
    noiseData[index] = (Math.random() * 2 - 1) * decay * decay;
  }

  const noise = musicContext.createBufferSource();
  const highPass = musicContext.createBiquadFilter();
  const noiseEnvelope = musicContext.createGain();
  noise.buffer = noiseBuffer;
  highPass.type = "highpass";
  highPass.frequency.value = 1500;
  noiseEnvelope.gain.setValueAtTime(0.16, now);
  noiseEnvelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
  noise.connect(highPass);
  highPass.connect(noiseEnvelope);
  noiseEnvelope.connect(musicGain);
  noise.start(now);
  noise.stop(now + 0.04);

  const body = musicContext.createOscillator();
  const bodyEnvelope = musicContext.createGain();
  body.type = "triangle";
  body.frequency.setValueAtTime(1750, now);
  body.frequency.exponentialRampToValueAtTime(850, now + 0.028);
  bodyEnvelope.gain.setValueAtTime(0.08, now);
  bodyEnvelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
  body.connect(bodyEnvelope);
  bodyEnvelope.connect(musicGain);
  body.start(now);
  body.stop(now + 0.035);
}

function playCountdownEnd() {
  if (!musicEnabled) return;
  playStudioTone(392, 0.18, 0.09, "square");
  window.setTimeout(() => playStudioTone(392, 0.18, 0.09, "square"), 220);
  window.setTimeout(() => playStudioTone(784, 0.6, 0.07, "triangle"), 260);
}

function stopCountdownMusic() {
  if (musicTimerId) window.clearInterval(musicTimerId);
  musicTimerId = null;
}

function startCountdownMusic() {
  if (!musicEnabled) return;
  stopCountdownMusic();
  playClockTick();
  musicTimerId = window.setInterval(() => {
    playClockTick();
  }, 1000);
}

function addLetter(kind) {
  if (letters.length === 9) {
    wordFeedback.textContent = "The letters round is limited to nine tiles.";
    wordFeedback.className = "feedback is-bad";
    return;
  }
  const pool = kind === "vowel" ? VOWELS : CONSONANTS;
  letters.push(pool[Math.floor(Math.random() * pool.length)]);
  renderLetters();
  clearLetterResult();
  wordFeedback.textContent = "";
  wordFeedback.className = "feedback";
}

function clearLetterResult() {
  document.querySelector("#letters-result").hidden = true;
}

function addNumber(kind) {
  if (numbers.length === 6) return;
  if (kind === "large" && largeCount === 4) return;
  const pool = kind === "large" ? LARGE_NUMBERS : SMALL_NUMBERS;
  const value = pool[Math.floor(Math.random() * pool.length)];
  numbers.push(value);
  if (kind === "large") largeCount += 1;
  renderNumbers();
  document.querySelector("#numbers-result").hidden = true;
  if (numbers.length === 6) {
    generateNumberTarget();
  } else {
    target = null;
    document.querySelector("#target-number").textContent = "---";
  }
}

function generateNumberTarget() {
  const reachable = new Set();
  const seen = new Set();

  function search(items) {
    items.forEach((value) => {
      if (Number.isInteger(value) && value > 0) reachable.add(value);
    });
    if (items.length === 1) return;

    const signature = [...items].sort((a, b) => a - b).join(",");
    if (seen.has(signature)) return;
    seen.add(signature);

    for (let leftIndex = 0; leftIndex < items.length; leftIndex += 1) {
      for (let rightIndex = leftIndex + 1; rightIndex < items.length; rightIndex += 1) {
        const left = items[leftIndex];
        const right = items[rightIndex];
        const remaining = items.filter((_, index) => index !== leftIndex && index !== rightIndex);
        const results = [left + right, left * right];
        if (left > right) results.push(left - right);
        else if (right > left) results.push(right - left);
        if (right !== 0 && left % right === 0) results.push(left / right);
        if (left !== 0 && right % left === 0) results.push(right / left);

        results.forEach((value) => {
          if (Number.isInteger(value) && value > 0) search([...remaining, value]);
        });
      }
    }
  }

  search([...numbers]);
  const possibleTargets = [...reachable].filter((value) => value >= 101 && value <= 999);
  target = possibleTargets.length
    ? possibleTargets[Math.floor(Math.random() * possibleTargets.length)]
    : Math.floor(Math.random() * 899) + 101;
  document.querySelector("#target-number").textContent = String(target);
  document.querySelector("#numbers-result").hidden = true;
}

function chooseNumbers() {
  numbers.length = 0;
  largeCount = Math.floor(Math.random() * 5);
  const largePool = [...LARGE_NUMBERS];
  for (let index = largePool.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [largePool[index], largePool[swap]] = [largePool[swap], largePool[index]];
  }
  numbers.push(...largePool.slice(0, largeCount));
  for (let index = largeCount; index < 6; index += 1) {
    numbers.push(SMALL_NUMBERS[Math.floor(Math.random() * SMALL_NUMBERS.length)]);
  }
  for (let index = numbers.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [numbers[index], numbers[swap]] = [numbers[swap], numbers[index]];
  }
  generateNumberTarget();
  renderNumbers();
  document.querySelector("#numbers-result").hidden = true;
}

function startTimer(kind) {
  const timer = document.querySelector(`#${kind}-timer`);
  const startButton = document.querySelector(`#start-${kind}`);
  const previous = kind === "letters" ? lettersTimerId : kind === "numbers" ? numbersTimerId : conundrumTimerId;
  if (previous) window.clearInterval(previous);
  let seconds = 30;
  timer.textContent = String(seconds);
  startButton.disabled = true;
  startCountdownMusic();
  const timerId = window.setInterval(() => {
    seconds -= 1;
    timer.textContent = String(seconds);
    if (seconds <= 0) {
      window.clearInterval(timerId);
      stopCountdownMusic();
      playCountdownEnd();
      startButton.disabled = false;
      timer.textContent = "0";
    }
  }, 1000);
  if (kind === "letters") lettersTimerId = timerId;
  else if (kind === "numbers") numbersTimerId = timerId;
  else conundrumTimerId = timerId;
}

function canMakeWord(word, tiles) {
  return letterSolver.canMakeWord(word, tiles);
}

function checkWord() {
  const word = wordInput.value.trim().toUpperCase();
  if (word.length === 0) {
    wordFeedback.textContent = "Enter a word to check.";
    wordFeedback.className = "feedback is-bad";
    return;
  }
  if (word.length > 9) {
    wordFeedback.textContent = "Words can be no longer than nine letters.";
    wordFeedback.className = "feedback is-bad";
    return;
  }
  if (letters.length !== 9) {
    wordFeedback.textContent = "Choose all nine letters before checking your word.";
    wordFeedback.className = "feedback is-bad";
    return;
  }
  if (!canMakeWord(word, letters)) {
    wordFeedback.textContent = "That word uses a letter you don't have.";
    wordFeedback.className = "feedback is-bad";
    return;
  }
  if (!WORDS.includes(word.toLowerCase())) {
    wordFeedback.textContent = "That word isn't in this game's built-in word list.";
    wordFeedback.className = "feedback is-bad";
    return;
  }
  wordFeedback.textContent = `Valid ${word.length}-letter word!`;
  wordFeedback.className = "feedback is-good";
}

function solveLetters() {
  const result = document.querySelector("#letters-result");
  if (letters.length !== 9) {
    result.innerHTML = "<p>Choose all nine letters first, then ask for the best words.</p>";
    result.hidden = false;
    return;
  }
  const { best, words } = letterSolver.findBestWord(letters);
  result.replaceChildren();
  const heading = document.createElement("h3");
  heading.textContent = best ? "Best word" : "No words found";
  result.append(heading);
  if (best) {
    const bestWord = document.createElement("p");
    bestWord.className = "solution";
    bestWord.textContent = `${best} (${best.length})`;
    result.append(bestWord);

    if (words.length > 1) {
      const alternatives = document.createElement("p");
      alternatives.textContent = `Alternatives: ${words.slice(1).map((word) => `${word} (${word.length})`).join(" · ")}`;
      result.append(alternatives);
    }
  } else {
    const note = document.createElement("p");
    note.textContent = "Try another letter mix. Results use the game's built-in word list.";
    result.append(note);
  }
  result.hidden = false;
}

function solveNumbers() {
  const result = document.querySelector("#numbers-result");
  if (numbers.length !== 6 || target === null) {
    result.innerHTML = "<p>Choose six numbers first, then ask for a solution.</p>";
    result.hidden = false;
    return;
  }

  let best = null;
  const seen = new Set();
  function consider(candidate) {
    const distance = Math.abs(candidate.value - target);
    if (!best || distance < best.distance ||
        (distance === best.distance && candidate.steps.length < best.steps.length)) {
      best = { ...candidate, distance };
    }
  }

  function search(items) {
    items.forEach(consider);
    if (items.length === 1) {
      return;
    }

    const signature = items.map((item) => item.value).sort((a, b) => a - b).join(",");
    if (seen.has(signature)) return;
    seen.add(signature);

    for (let leftIndex = 0; leftIndex < items.length; leftIndex += 1) {
      for (let rightIndex = leftIndex + 1; rightIndex < items.length; rightIndex += 1) {
        const left = items[leftIndex];
        const right = items[rightIndex];
        const remaining = items.filter((_, index) => index !== leftIndex && index !== rightIndex);
        const pairs = [
          { value: left.value + right.value, expression: `(${left.expression} + ${right.expression})` },
          { value: left.value * right.value, expression: `(${left.expression} × ${right.expression})` }
        ];
        if (left.value > right.value) {
          pairs.push({ value: left.value - right.value, expression: `(${left.expression} − ${right.expression})` });
        } else if (right.value > left.value) {
          pairs.push({ value: right.value - left.value, expression: `(${right.expression} − ${left.expression})` });
        }
        if (right.value !== 0 && left.value % right.value === 0) {
          pairs.push({ value: left.value / right.value, expression: `(${left.expression} ÷ ${right.expression})` });
        }
        if (left.value !== 0 && right.value % left.value === 0) {
          pairs.push({ value: right.value / left.value, expression: `(${right.expression} ÷ ${left.expression})` });
        }
        for (const pair of pairs) {
          if (pair.value <= 0 || !Number.isInteger(pair.value)) continue;
          search([...remaining, { ...pair, steps: [...left.steps, ...right.steps, pair.expression] }]);
        }
      }
    }
  }

  search(numbers.map((value) => ({ value, expression: String(value), steps: [] })));
  result.replaceChildren();
  const heading = document.createElement("h3");
  heading.textContent = best.distance === 0 ? "Exact solution" : `Closest solution (${best.value})`;
  result.append(heading);
  const solution = document.createElement("p");
  solution.className = "solution";
  solution.textContent = best.expression;
  result.append(solution);
  if (best.distance !== 0) {
    const note = document.createElement("p");
    note.textContent = `${best.distance} away from the target of ${target}.`;
    result.append(note);
  }
  result.hidden = false;
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const activeId = tab.id;
    document.querySelectorAll(".tab").forEach((item) => {
      const active = item.id === activeId;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
    document.querySelector("#letters-panel").hidden = activeId !== "letters-tab";
    document.querySelector("#numbers-panel").hidden = activeId !== "numbers-tab";
    document.querySelector("#conundrum-panel").hidden = activeId !== "conundrum-tab";
  });
});

document.querySelectorAll("[data-kind]").forEach((button) => {
  button.addEventListener("click", () => addLetter(button.dataset.kind));
});
document.querySelectorAll("[data-number-kind]").forEach((button) => {
  button.addEventListener("click", () => addNumber(button.dataset.numberKind));
});
document.querySelector("#clear-letters").addEventListener("click", () => {
  letters.length = 0;
  renderLetters();
  clearLetterResult();
  wordFeedback.textContent = "";
  wordFeedback.className = "feedback";
});
document.querySelector("#clear-numbers").addEventListener("click", () => {
  numbers.length = 0;
  largeCount = 0;
  target = null;
  document.querySelector("#target-number").textContent = "---";
  renderNumbers();
  document.querySelector("#numbers-result").hidden = true;
});
document.querySelector("#check-word").addEventListener("click", checkWord);
wordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkWord();
});
document.querySelector("#solve-letters").addEventListener("click", solveLetters);
document.querySelector("#solve-numbers").addEventListener("click", solveNumbers);
document.querySelector("#generate-target").addEventListener("click", generateNumberTarget);
document.querySelector("#start-letters").addEventListener("click", () => startTimer("letters"));
document.querySelector("#start-numbers").addEventListener("click", () => startTimer("numbers"));
document.querySelector("#start-conundrum").addEventListener("click", () => startTimer("conundrum"));
document.querySelector("#check-conundrum").addEventListener("click", checkConundrum);
document.querySelector("#conundrum-answer").addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkConundrum();
});
document.querySelector("#reveal-conundrum").addEventListener("click", () => {
  const result = document.querySelector("#conundrum-result");
  result.replaceChildren();
  const heading = document.createElement("h3");
  heading.textContent = "The answer";
  const answer = document.createElement("p");
  answer.className = "solution";
  answer.textContent = conundrumAnswer;
  result.append(heading, answer);
  result.hidden = false;
});

document.querySelector("#music-toggle").addEventListener("click", async () => {
  if (!musicContext) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      document.querySelector("#music-label").textContent = "Unavailable";
      return;
    }
    musicContext = new AudioContext();
    musicGain = musicContext.createGain();
    musicGain.gain.value = 0.7;
    musicGain.connect(musicContext.destination);
  }
  if (musicContext.state === "suspended") await musicContext.resume();

  musicEnabled = !musicEnabled;
  const toggle = document.querySelector("#music-toggle");
  toggle.setAttribute("aria-pressed", String(musicEnabled));
  document.querySelector("#music-label").textContent = musicEnabled ? "Music on" : "Music off";
  if (musicEnabled) {
    playClockTick();
  } else {
    stopCountdownMusic();
  }
});

document.querySelectorAll(".score-adjust").forEach((button) => {
  button.addEventListener("click", () => {
    const player = button.dataset.player;
    const change = Number(button.dataset.change);
    playerScores[player] = Math.max(0, playerScores[player] + change);
    document.querySelector(`#player-${player}-score`).textContent = String(playerScores[player]);
  });
});

document.querySelector("#next-round").addEventListener("click", () => {
  roundNumber += 1;
  document.querySelector("#round-number").textContent = String(roundNumber);
  chooseNumbers();
  chooseConundrum();
});

document.querySelector("#reset-game").addEventListener("click", () => {
  roundNumber = 1;
  playerScores.one = 0;
  playerScores.two = 0;
  document.querySelector("#round-number").textContent = "1";
  document.querySelector("#player-one-score").textContent = "0";
  document.querySelector("#player-two-score").textContent = "0";
  document.querySelector("#player-one-name").value = "PLAYER 1";
  document.querySelector("#player-two-name").value = "PLAYER 2";
  chooseNumbers();
  chooseConundrum();
});

renderLetters();
renderNumbers();
chooseNumbers();
chooseConundrum();
