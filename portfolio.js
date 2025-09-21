const text = "I Am Prasanna Gharat Java Full Stack Developer";
    const target = document.getElementById('type');
    let i = 0;
    let direction = 1; // 1 = typing, -1 = deleting

    function animate() {
      target.textContent = text.slice(0, i);

      i += direction;

      if (i > text.length) {
        direction = -1; // Start deleting
        i = text.length;
      } else if (i < 0) {
        direction = 1; // Start typing again
        i = 0;
      }

      setTimeout(animate, 150); // Speed: 150ms per letter
    }

    animate();
