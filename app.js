// 출처: 그명언.md
const quotes = [
  {
    text: "성경의 인물들은 우리가 흉내 낼 영웅이 아니라, 하나님이 누구시며 어떻게 일하시는지를 드러내는 증인이다.",
    author: "박영선 목사",
    years: "1948–현재",
  },
  {
    text: "사랑받기만 원하는 사람은 이 세상에서 참된 만족과 기쁨을 얻을 수 없다.",
    author: "정원 목사",
    years: "1956–2015",
  },
  {
    text: "교만한 사람은 늘 아래를 내려다본다. 그래서 자기 위에 계신 하나님을 볼 수 없다.",
    author: "C. S. 루이스",
    years: "1898–1963",
  },
  {
    text: "그리스도께서 사람을 부르실 때, 그는 그 사람에게 와서 죽으라고 명하신다.",
    author: "디트리히 본회퍼",
    years: "1906–1945",
  },
  {
    text: "하나님은 십자가에서 자신의 사랑을 증명하셨다. 그리스도께서 달리고 피 흘리고 죽으실 때, 하나님은 세상에 “내가 너를 사랑한다”고 말씀하셨다.",
    author: "빌리 그레이엄",
    years: "1918–2018",
  },
  {
    text: "우리의 사랑은 진리로 강해지지 않으면 무르고, 우리의 진리는 사랑으로 부드러워지지 않으면 딱딱해진다.",
    author: "존 스토트",
    years: "1921–2011",
  },
  {
    text: "하나님은 서두르지 않으신다. 하나님께는 반드시 맞춰야 할 마감 시간이 없다.",
    author: "A. W. 토저",
    years: "1897–1963",
  },
  {
    text: "세상을 바라보면 괴롭고, 자신을 바라보면 낙심하지만, 하나님을 바라보면 안식을 얻는다.",
    author: "코리 텐 붐",
    years: "1892–1983",
  },
  {
    text: "나는 이제 한 가지 소원만 있다. 주님을 위해 모든 힘을 쏟아, 거리낌 없이 헌신하는 삶을 사는 것이다.",
    author: "엘리자베스 엘리엇",
    years: "1926–2015",
  },
  {
    text: "우리 모두가 위대한 일을 할 수는 없다. 그러나 작은 일을 큰 사랑으로 할 수는 있다.",
    author: "마더 테레사",
    years: "1910–1997",
  },
  {
    text: "그리스도인의 확신의 중심은 우리가 하나님을 얼마나 붙드는가가 아니라, 하나님이 우리를 얼마나 흔들림 없이 붙드시는가에 있다.",
    author: "팀 켈러",
    years: "1950–2023",
  },
  {
    text: "네 삶에서 가장 중요한 것은 네가 무엇을 이루었는가가 아니라, 네가 어떤 사람이 되어 가는가이다.",
    author: "달라스 윌라드",
    years: "1935–2013",
  },
  {
    text: "하나님은 네가 태어나기 전에도 너를 사랑하셨고, 네가 죽은 뒤에도 너를 사랑하실 것이다.",
    author: "헨리 나우웬",
    years: "1932–1996",
  },
  {
    text: "하나님을 아는 사람은 그분께 알려진 사람이다.",
    author: "J. I. 패커",
    years: "1926–2020",
  },
  {
    text: "만일 내가 예수 그리스도께 붙잡혀 있다면, 나는 진정으로 자유롭다.",
    author: "프랜시스 쉐퍼",
    years: "1912–1984",
  },
  {
    text: "은혜는 우리가 바라는 것보다 더 깊은 곳에서 우리를 찾아온다.",
    author: "브레넌 매닝",
    years: "1934–2013",
  },
  {
    text: "제자도는 예수님의 말을 듣고 감동하는 데서 끝나지 않고, 그분의 길을 실제로 걷는 데서 시작된다.",
    author: "유진 피터슨",
    years: "1932–2018",
  },
  {
    text: "믿음은 질문을 없애지 않는다. 다만 그 질문을 어디로 가져가야 하는지 안다.",
    author: "엘리자베스 엘리엇",
    years: "1926–2015",
  },
  {
    text: "기도에 있어서 도취는 목표가 아니다. 그것은 도피가 될 수 있다. 우리는 계속 더 깊은 계단으로 올라가야 한다.",
    author: "정원 목사",
    years: "1956–2015",
  },
  {
    text: "하나님은 실패한 자를 버리시는 분이 아니라, 다시 돌려 쓰시는 분이다.",
    author: "박영선 목사",
    years: "1948–현재",
  },
];

const quoteText = document.getElementById("quote-text");
const authorName = document.getElementById("author-name");
const authorYears = document.getElementById("author-years");
const quoteCount = document.getElementById("quote-count");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentIndex = 0;

function formatQuoteHtml(text) {
  const parts = text.split(/(?<=[,.])\s*/).filter((part) => part.trim());

  return parts
    .map((part, index) => {
      const openQuote = index === 0 ? "\u201C" : "";
      const closeQuote = index === parts.length - 1 ? "\u201D" : "";

      return `<span class="quote-text">${openQuote}${part.trim()}${closeQuote}</span>`;
    })
    .join("<br>");
}

function showQuote(index) {
  currentIndex = (index + quotes.length) % quotes.length;
  const quote = quotes[currentIndex];

  quoteText.innerHTML = formatQuoteHtml(quote.text);
  authorName.textContent = quote.author;
  authorYears.textContent = quote.years;
  quoteCount.textContent = `${currentIndex + 1} / ${quotes.length}`;
}

prevBtn.addEventListener("click", () => {
  showQuote(currentIndex - 1);
});

nextBtn.addEventListener("click", () => {
  showQuote(currentIndex + 1);
});

showQuote(Math.floor(Math.random() * quotes.length));
