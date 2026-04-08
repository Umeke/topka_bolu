(function () {
  const childCountInput = document.getElementById('childCount');
  const showBtn = document.getElementById('showBtn');
  const cardsEl = document.getElementById('cards');
  const IMG_SRC = 'asyk.png';

  function shuffle(arr) {
    var i, j, t;
    for (i = arr.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }

  function showCards() {
    var n = parseInt(childCountInput.value, 10);
    if (isNaN(n) || n < 2 || n > 50) {
      alert('Бала саны 2-ден 50-ге дейін болуы керек.');
      return;
    }

    var half = Math.floor(n / 2);
    var teams = [];
    for (var t = 0; t < half; t++) teams.push('1 топ');
    for (var t = half; t < n; t++) teams.push('2 топ');
    shuffle(teams);

    cardsEl.innerHTML = '';
    for (var i = 0; i < n; i++) {
      var card = document.createElement('div');
      card.className = 'card';
      card.tabIndex = 0;
      card.dataset.team = teams[i];
      card.innerHTML =
        '<img src="' + IMG_SRC + '" alt="Асық">' +
        '<span class="result"></span>';
      card.addEventListener('click', function () {
        if (this.classList.contains('revealed')) return;
        this.querySelector('.result').textContent = this.dataset.team;
        this.classList.add('revealed');
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
      cardsEl.appendChild(card);
    }
    cardsEl.classList.add('visible');
  }

  showBtn.addEventListener('click', showCards);
})();
