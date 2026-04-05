const prices = [
  { symbol: 'BTC', name: 'Bitcoin', value: 68214.42, delta: '+2.8%' },
  { symbol: 'ETH', name: 'Ethereum', value: 3478.11, delta: '+1.9%' },
  { symbol: 'SOL', name: 'Solana', value: 182.66, delta: '-0.4%' },
  { symbol: 'DOGE', name: 'Dogecoin', value: 0.18, delta: '+4.1%' },
];

const commentaryByMood = {
  bullish:
    'The oracle vines are leaning upward. Liquidity looks bright, momentum is expanding, and the garden smells like a fresh breakout.',
  bearish:
    'A cold wind moved through the feed. If support cracks, the oracle patches will wither before the next block finishes.',
  neutral:
    'Signals are balanced. The safest read is patience: let the market breathe, watch the wick shapes, and wait for confirmation.',
};

const priceGrid = document.getElementById('priceGrid');
const commentaryText = document.getElementById('commentaryText');
const feedStatus = document.getElementById('feedStatus');
const refreshBtn = document.getElementById('refreshBtn');

function renderPrices() {
  priceGrid.innerHTML = prices
    .map(
      (item) => `
        <article class="price-card">
          <div class="symbol">${item.symbol}</div>
          <div class="name">${item.name}</div>
          <div class="value">$${item.value.toLocaleString(undefined, {
            minimumFractionDigits: item.value < 1 ? 2 : 2,
            maximumFractionDigits: item.value < 1 ? 2 : 2,
          })}</div>
          <div class="delta">${item.delta}</div>
        </article>
      `,
    )
    .join('');
}

function setCommentary(mood) {
  commentaryText.textContent = commentaryByMood[mood];
}

function refreshFeeds() {
  feedStatus.textContent = 'Live oracle feed refreshed';
  const moods = Object.keys(commentaryByMood);
  const nextMood = moods[Math.floor(Math.random() * moods.length)];
  setCommentary(nextMood);
}

document.querySelectorAll('[data-mood]').forEach((button) => {
  button.addEventListener('click', () => setCommentary(button.dataset.mood));
});

refreshBtn.addEventListener('click', refreshFeeds);

renderPrices();
setCommentary('neutral');
