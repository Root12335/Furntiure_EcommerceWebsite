import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import '../styles/Countdown.css';
import saleImage from '../assets/images/Sleek-Furniture-for-Modern.png';

const Countdown = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="countdown-section">
      <div className="container">
        <div className="countdown-content">
          <motion.div 
            className="countdown-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="countdown-label">Limited Time Offer</span>
            <h2 className="countdown-title">
              Exclusive Sale
              <br />
              <span className="highlight">Up to 40% Off</span>
            </h2>
            <p className="countdown-description">
              Don't miss out on our biggest sale of the season. Premium furniture at unbeatable prices.
            </p>

            <div className="countdown-timer-inline">
              <div className="timer-unit">
                <div className="timer-value">{String(timeLeft.days).padStart(2, '0')}</div>
                <div className="timer-label">Days</div>
              </div>
              <div className="timer-separator">:</div>
              <div className="timer-unit">
                <div className="timer-value">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="timer-label">Hours</div>
              </div>
              <div className="timer-separator">:</div>
              <div className="timer-unit">
                <div className="timer-value">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="timer-label">Minutes</div>
              </div>
              <div className="timer-separator">:</div>
              <div className="timer-unit">
                <div className="timer-value">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="timer-label">Seconds</div>
              </div>
            </div>

            <button className="btn btn-primary" onClick={() => navigate('/shop')}>Shop Sale Now</button>
          </motion.div>

          <motion.div 
            className="countdown-image"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src={saleImage} alt="Sale - Premium Chair" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Countdown;
