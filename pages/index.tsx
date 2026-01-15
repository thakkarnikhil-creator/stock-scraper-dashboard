import { useState } from 'react';
import Head from 'next/head';

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "What is AI?",
      subtitle: "Artificial Intelligence Fundamentals",
      content: [
        "AI is the simulation of human intelligence by machines",
        "Systems that can learn, reason, and solve problems",
        "Encompasses multiple technologies and approaches",
        "Transforms how we interact with technology"
      ]
    },
    {
      title: "Types of AI",
      subtitle: "Understanding AI Categories",
      content: [
        "Narrow AI: Specialized for specific tasks (e.g., voice assistants)",
        "General AI: Human-level intelligence across domains (theoretical)",
        "Machine Learning: Learning from data without explicit programming",
        "Deep Learning: Neural networks inspired by the human brain"
      ]
    },
    {
      title: "How AI Works",
      subtitle: "The Technology Behind AI",
      content: [
        "Data Collection: Gathering large amounts of training data",
        "Algorithm Training: Teaching systems to recognize patterns",
        "Model Testing: Validating accuracy and performance",
        "Continuous Learning: Improving through experience and feedback"
      ]
    },
    {
      title: "Real-World Applications",
      subtitle: "AI in Everyday Life",
      content: [
        "Healthcare: Disease diagnosis and drug discovery",
        "Transportation: Self-driving cars and traffic optimization",
        "Finance: Fraud detection and algorithmic trading",
        "Entertainment: Personalized recommendations and content creation"
      ]
    },
    {
      title: "The Future of AI",
      subtitle: "What Lies Ahead",
      content: [
        "More powerful and efficient AI systems",
        "Better human-AI collaboration",
        "Ethical AI development and responsible use",
        "AI addressing global challenges like climate change"
      ]
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <>
      <Head>
        <title>AI Presentation</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="presentation-container">
        <div className="slide">
          <h1 className="slide-title">{slides[currentSlide].title}</h1>
          <h2 className="slide-subtitle">{slides[currentSlide].subtitle}</h2>
          <ul className="slide-content">
            {slides[currentSlide].content.map((item, index) => (
              <li key={index} className="slide-item">{item}</li>
            ))}
          </ul>
        </div>

        <div className="controls">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="nav-button"
          >
            ← Previous
          </button>

          <div className="slide-indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                aria-label={`Go to slide ${index + 1}`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="nav-button"
          >
            Next →
          </button>
        </div>

        <div className="slide-counter">
          Slide {currentSlide + 1} of {slides.length}
        </div>
      </div>

      <style jsx>{`
        .presentation-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .slide {
          background: white;
          border-radius: 20px;
          padding: 4rem;
          max-width: 900px;
          width: 100%;
          min-height: 500px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideIn 0.5s ease-out;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .slide-title {
          font-size: 3rem;
          margin-bottom: 0.5rem;
          color: #667eea;
          font-weight: 700;
        }

        .slide-subtitle {
          font-size: 1.5rem;
          color: #666;
          margin-bottom: 2rem;
          font-weight: 400;
        }

        .slide-content {
          list-style: none;
          padding: 0;
        }

        .slide-item {
          font-size: 1.25rem;
          line-height: 2;
          color: #333;
          padding-left: 2rem;
          position: relative;
          margin-bottom: 1rem;
        }

        .slide-item::before {
          content: "▸";
          position: absolute;
          left: 0;
          color: #667eea;
          font-weight: bold;
        }

        .controls {
          display: flex;
          gap: 2rem;
          align-items: center;
          margin-top: 2rem;
        }

        .nav-button {
          background: white;
          border: none;
          padding: 1rem 2rem;
          font-size: 1rem;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          color: #667eea;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
        }

        .nav-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .nav-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .slide-indicators {
          display: flex;
          gap: 0.5rem;
        }

        .indicator {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid white;
          background: transparent;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .indicator:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .indicator.active {
          background: white;
          color: #667eea;
        }

        .slide-counter {
          color: white;
          margin-top: 1rem;
          font-size: 1rem;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .slide {
            padding: 2rem;
            min-height: 400px;
          }

          .slide-title {
            font-size: 2rem;
          }

          .slide-subtitle {
            font-size: 1.2rem;
          }

          .slide-item {
            font-size: 1rem;
          }

          .controls {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>

      <style jsx global>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          overflow-x: hidden;
        }
      `}</style>
    </>
  );
}
