//your code here
const imageClasses = ['img1', 'img2', 'img3', 'img4', 'img5'];
    const INITIAL_PROMPT = 'Please click on the identical tiles to verify that you are not a robot.';

    const gridEl = document.getElementById('image-grid');
    const resetBtn = document.getElementById('reset');
    const verifyBtn = document.getElementById('verify');
    const headingEl = document.getElementById('h');
    const paraEl = document.getElementById('para');

    let selectedImages = [];
    let verified = false;

    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function renderTiles() {
      gridEl.innerHTML = '';

      // Pick one of img1..img5 at random to duplicate so there are 5 unique + 1 duplicate = 6 tiles
      const duplicateClass = imageClasses[Math.floor(Math.random() * imageClasses.length)];
      const sixTiles = shuffleArray([...imageClasses, duplicateClass]);

      sixTiles.forEach((cls, index) => {
        const img = document.createElement('img');
        img.className = cls;
        img.dataset.tileId = String(index);
        img.dataset.imageType = cls;
        img.alt = `Tile ${index + 1}`;
        img.addEventListener('click', () => handleTileClick(img));
        gridEl.appendChild(img);
      });
    }

    function syncControls() {
      if (verified) {
        resetBtn.classList.remove('hidden');
        verifyBtn.classList.add('hidden');
        return;
      }

      if (selectedImages.length === 0) {
        resetBtn.classList.add('hidden');
        verifyBtn.classList.add('hidden');
      } else if (selectedImages.length === 1) {
        resetBtn.classList.remove('hidden');
        verifyBtn.classList.add('hidden');
      } else if (selectedImages.length === 2) {
        resetBtn.classList.remove('hidden');
        verifyBtn.classList.remove('hidden');
      } else {
        // Clicking more than 2 distinct tiles hides Verify
        resetBtn.classList.remove('hidden');
        verifyBtn.classList.add('hidden');
      }
    }

    function handleTileClick(img) {
      if (verified) return;

      // Ignore clicking the already-selected tile again (prevents double-click on same tile from triggering Verify)
      if (selectedImages.includes(img)) {
        return;
      }

      img.classList.add('selected');
      selectedImages.push(img);
      paraEl.textContent = '';
      syncControls();
    }

    function resetState() {
      selectedImages.forEach((img) => img.classList.remove('selected'));
      selectedImages = [];
      verified = false;
      headingEl.textContent = INITIAL_PROMPT;
      paraEl.textContent = '';
      syncControls();
    }

    function verifySelection() {
      if (selectedImages.length !== 2 || verified) return;

      verified = true;
      verifyBtn.classList.add('hidden');

      const [first, second] = selectedImages;
      const isIdentical = first.dataset.imageType === second.dataset.imageType;

      if (isIdentical) {
        paraEl.textContent = 'You are a human. Congratulations!';
      } else {
        paraEl.textContent = "We can't verify you as a human. You selected the non-identical tiles.";
      }

      syncControls();
    }

    resetBtn.addEventListener('click', resetState);
    verifyBtn.addEventListener('click', verifySelection);

    renderTiles();
    syncControls();