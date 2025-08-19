import { useEffect } from 'react';
import './CalculatorPage.css';
import Navbar from '../components/Navbar';

function CalculatorPage() {
  useEffect(() => {
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const balls = [];

    function isOverlapping(newBall, existingBalls) {
      return existingBalls.some(b => {
        const dx = b.x - newBall.x;
        const dy = b.y - newBall.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < b.radius + newBall.radius;
      });
    }

    let attempts = 0;
    const maxAttempts = 1000;

    while (balls.length < 30 && attempts < maxAttempts) {
      attempts++;
      const radius = Math.random() * 40 + 30;
      const newBall = {
        x: Math.random() * (canvas.width - 2 * radius) + radius,
        y: Math.random() * (canvas.height - 2 * radius) + radius,
        dx: (Math.random() - 0.5) * 2,
        dy: (Math.random() - 0.5) * 2,
        radius,
      };

      if (!isOverlapping(newBall, balls)) {
        balls.push(newBall);
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      balls.forEach((b, i) => {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < b.radius + a.radius) {
            b.dx *= -1;
            b.dy *= -1;
            a.dx *= -1;
            a.dy *= -1;
          }
        }

        b.x += b.dx;
        b.y += b.dy;

        if (b.x + b.radius > canvas.width || b.x - b.radius < 0) b.dx *= -1;
        if (b.y + b.radius > canvas.height || b.y - b.radius < 0) b.dy *= -1;

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#ad42f5';
        ctx.shadowColor = '#ad42f5aa';
        ctx.shadowBlur = 40;
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    draw();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <>
      <Navbar />
      <canvas id="bg-canvas"></canvas>
    </>
  );
}

export default CalculatorPage;
