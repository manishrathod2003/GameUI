import React, { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Zap, Settings, Cpu, Activity, Target, Power, Gauge } from "lucide-react";

// Grid component
function Grid({ 
  rows = 15, 
  cols = 20, 
  speed = 160, 
  running = true, 
  cellSize = 22 
}) {
  const [waveCol, setWaveCol] = useState(0);
  const [hue, setHue] = useState(200);
  const [dir, setDir] = useState(1);

  const dirRef = React.useRef(1);
  const timerRef = React.useRef(null);

  React.useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (!running) return;

    timerRef.current = setInterval(() => {
      setWaveCol((prev) => {
        let next = prev + dirRef.current;
        if (next >= cols - 1 || next <= 0) {
          dirRef.current = -dirRef.current;
          setDir(dirRef.current);
        }
        return next;
      });

      setHue((prev) => (prev + 2) % 360);
    }, speed);

    return () => clearInterval(timerRef.current);
  }, [speed, cols, running]);

  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let dist = dir > 0 ? waveCol - c : c - waveCol;
      if (dist < 0) dist = Infinity;

      const intensity = Math.max(0, 1 - dist / 5);
      const power = Math.pow(intensity, 1.5);
      const alpha = power * 0.9;
      
      const bg = intensity > 0
        ? `hsla(${hue}, 100%, ${35 + power * 50}%, ${alpha})`
        : "#0a0a0a";

      const glow = intensity > 0
        ? `0 0 ${Math.max(3, power * 18)}px hsla(${hue}, 100%, 60%, ${alpha})`
        : "none";

      cells.push(
        <div
          key={`${r}-${c}`}
          style={{
            width: cellSize,
            height: cellSize,
            background: bg,
            boxShadow: glow,
            transition: "all 120ms linear",
            borderRadius: 2,
            border: intensity > 0.1 ? `1px solid hsla(${hue}, 80%, 60%, 0.3)` : "1px solid #1a1a1a"
          }}
        />
      );
    }
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
        gap: 1,
        padding: 20,
        background: "radial-gradient(circle at center, #0f0f0f 0%, #000 100%)",
        borderRadius: 12,
        border: "2px solid #00ffff20",
        boxShadow: "0 0 30px rgba(0, 255, 255, 0.1), inset 0 0 30px rgba(0, 255, 255, 0.05)"
      }}
    >
      {cells}
    </div>
  );
}

export default function GameUI() {
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(160);
  const [rows, setRows] = useState(15);
  const [cols, setCols] = useState(20);
  const [cellSize, setCellSize] = useState(18);
  const [score, setScore] = useState(0);
  const [energy, setEnergy] = useState(100);

  useEffect(() => {
    if (running) {
      const interval = setInterval(() => {
        setScore(prev => prev + Math.floor(Math.random() * 10) + 1);
        setEnergy(prev => Math.max(0, prev - 0.1));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [running]);

  const handleReset = () => {
    setScore(0);
    setEnergy(100);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(140deg, #0f0f23 0%, #1a1a3a 30%, #2d1b69 60%, #1a0d4a 100%)',
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      color: '#e2e8f0',
      overflow: 'hidden',
      position: 'relative'
    }}>
      
      {/* Animated Background Grid */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        animation: 'gridMove 20s linear infinite',
        zIndex: 0
      }}></div>

      {/* Floating Particles */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1
      }}>
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
              borderRadius: '50%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div style={{
        position: 'relative',
        zIndex: 2,
        padding: '2rem',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '3rem',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '300px',
            height: '60px',
            background: 'radial-gradient(ellipse at center, rgba(147, 51, 234, 0.3) 0%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(20px)'
          }}></div>
          
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: 'bold',
            margin: 0,
            background: 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 50%, #45b7d1 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(255, 107, 107, 0.5)',
            letterSpacing: '0.05em',
            position: 'relative'
          }}>
            WAVEFORM NEXUS
          </h1>
          
          <div style={{
            marginTop: '0.5rem',
            fontSize: '0.9rem',
            color: '#64748b',
            fontWeight: '500',
            letterSpacing: '0.3em'
          }}>
            ⚡ PULSE SIMULATION PROTOCOL ⚡
          </div>
        </div>

        {/* Main Grid Container */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '3rem',
          position: 'relative'
        }}>
          <div style={{
            position: 'relative',
            padding: '2rem',
            borderRadius: '20px',
            background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            boxShadow: `
              0 20px 60px rgba(0, 0, 0, 0.4),
              inset 0 1px 0 rgba(255, 255, 255, 0.1),
              0 0 0 1px rgba(59, 130, 246, 0.1)
            `
          }}>
            
            {/* Corner Indicators */}
            {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(corner => (
              <div
                key={corner}
                style={{
                  position: 'absolute',
                  width: '20px',
                  height: '20px',
                  ...(corner.includes('top') ? { top: '-10px' } : { bottom: '-10px' }),
                  ...(corner.includes('left') ? { left: '-10px' } : { right: '-10px' }),
                  border: '2px solid #4ecdc4',
                  borderRadius: '4px',
                  background: 'rgba(15, 23, 42, 0.9)',
                  animation: 'pulse 2s ease-in-out infinite'
                }}
              >
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'radial-gradient(circle, #4ecdc4 30%, transparent 70%)',
                  borderRadius: '2px'
                }}></div>
              </div>
            ))}
            
            <Grid rows={rows} cols={cols} speed={speed} running={running} cellSize={cellSize} />
          </div>
        </div>

        {/* Control Panels */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          
          {/* System Status */}
          <div style={{
            background: 'linear-gradient(145deg, rgba(22, 78, 99, 0.3) 0%, rgba(15, 23, 42, 0.6) 100%)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            borderRadius: '16px',
            padding: '1.5rem',
            backdropFilter: 'blur(10px)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #06b6d4, transparent)',
              animation: 'scanline 3s linear infinite'
            }}></div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                padding: '0.5rem',
                borderRadius: '8px',
                background: 'rgba(6, 182, 212, 0.2)'
              }}>
                <Gauge size={18} color="#06b6d4" />
              </div>
              <h3 style={{
                margin: 0,
                fontSize: '1rem',
                fontWeight: '600',
                color: '#06b6d4',
                letterSpacing: '0.05em'
              }}>
                SYSTEM DIAGNOSTICS
              </h3>
              <div style={{
                marginLeft: 'auto',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: running ? '#22c55e' : '#ef4444',
                boxShadow: running ? '0 0 10px #22c55e' : '0 0 10px #ef4444',
                animation: 'pulse 2s ease-in-out infinite'
              }}></div>
            </div>
            
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Score</span>
                <span style={{
                  color: '#06b6d4',
                  fontWeight: 'bold',
                  fontSize: '1.1rem',
                  fontFamily: 'monospace'
                }}>
                  {score.toLocaleString()}
                </span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Status</span>
                <span style={{
                  color: running ? '#22c55e' : '#ef4444',
                  fontWeight: 'bold',
                  fontSize: '0.9rem'
                }}>
                  {running ? '● ACTIVE' : '○ IDLE'}
                </span>
              </div>
              
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem'
                }}>
                  <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Energy</span>
                  <span style={{
                    color: '#10b981',
                    fontWeight: 'bold',
                    fontSize: '0.9rem',
                    fontFamily: 'monospace'
                  }}>
                    {Math.round(energy)}%
                  </span>
                </div>
                <div style={{
                  height: '8px',
                  background: 'rgba(15, 23, 42, 0.8)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  border: '1px solid rgba(16, 185, 129, 0.3)'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${energy}%`,
                    background: 'linear-gradient(90deg, #10b981, #34d399)',
                    borderRadius: '3px',
                    transition: 'width 0.3s ease',
                    boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)'
                  }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Control Center */}
          <div style={{
            background: 'linear-gradient(145deg, rgba(88, 28, 135, 0.3) 0%, rgba(15, 23, 42, 0.6) 100%)',
            border: '1px solid rgba(147, 51, 234, 0.3)',
            borderRadius: '16px',
            padding: '1.5rem',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                padding: '0.5rem',
                borderRadius: '8px',
                background: 'rgba(147, 51, 234, 0.2)'
              }}>
                <Power size={18} color="#9333ea" />
              </div>
              <h3 style={{
                margin: 0,
                fontSize: '1rem',
                fontWeight: '600',
                color: '#9333ea',
                letterSpacing: '0.05em'
              }}>
                OPERATION CENTER
              </h3>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <button
                onClick={() => setRunning(!running)}
                style={{
                  padding: '0.75rem',
                  borderRadius: '10px',
                  border: 'none',
                  background: running 
                    ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                    : 'linear-gradient(135deg, #22c55e, #16a34a)',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease',
                  boxShadow: running 
                    ? '0 4px 15px rgba(239, 68, 68, 0.3)'
                    : '0 4px 15px rgba(34, 197, 94, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = running 
                    ? '0 8px 25px rgba(239, 68, 68, 0.4)'
                    : '0 8px 25px rgba(34, 197, 94, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = running 
                    ? '0 4px 15px rgba(239, 68, 68, 0.3)'
                    : '0 4px 15px rgba(34, 197, 94, 0.3)';
                }}
              >
                {running ? <Pause size={16} /> : <Play size={16} />}
                {running ? 'STOP' : 'START'}
              </button>
              
              <button
                onClick={handleReset}
                style={{
                  padding: '0.75rem',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(14, 165, 233, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(14, 165, 233, 0.3)';
                }}
              >
                <RotateCcw size={16} />
                RESET
              </button>
            </div>
          </div>

          {/* Configuration Panel */}
          <div style={{
            background: 'linear-gradient(145deg, rgba(180, 83, 9, 0.3) 0%, rgba(15, 23, 42, 0.6) 100%)',
            border: '1px solid rgba(251, 146, 60, 0.3)',
            borderRadius: '16px',
            padding: '1.5rem',
            backdropFilter: 'blur(10px)',
            gridColumn: 'span 2'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                padding: '0.5rem',
                borderRadius: '8px',
                background: 'rgba(251, 146, 60, 0.2)'
              }}>
                <Settings size={18} color="#fb923c" />
              </div>
              <h3 style={{
                margin: 0,
                fontSize: '1rem',
                fontWeight: '600',
                color: '#fb923c',
                letterSpacing: '0.05em'
              }}>
                WAVE PARAMETERS
              </h3>
            </div>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem'
            }}>
              {[
                { label: 'Pulse Speed', value: speed, min: 50, max: 500, setter: setSpeed, unit: 'ms' },
                { label: 'Grid Rows', value: rows, min: 10, max: 25, setter: setRows, unit: '' },
                { label: 'Grid Cols', value: cols, min: 15, max: 30, setter: setCols, unit: '' },
                { label: 'Node Size', value: cellSize, min: 12, max: 30, setter: setCellSize, unit: 'px' }
              ].map(({ label, value, min, max, setter, unit }) => (
                <div key={label}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '0.5rem'
                  }}>
                    <span style={{ color: '#e2e8f0', fontSize: '0.85rem' }}>{label}</span>
                    <span style={{
                      color: '#fb923c',
                      fontWeight: 'bold',
                      fontSize: '0.85rem',
                      fontFamily: 'monospace'
                    }}>
                      {value}{unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    value={value}
                    onChange={(e) => setter(Number(e.target.value))}
                    style={{
                      width: '100%',
                      height: '4px',
                      borderRadius: '2px',
                      background: '#334155',
                      outline: 'none',
                      cursor: 'pointer',
                      appearance: 'none'
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(0.95); }
        }
        
        @keyframes scanline {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: linear-gradient(45deg, #fb923c, #f97316);
          cursor: pointer;
          border: 2px solid #1e293b;
          box-shadow: 0 0 15px rgba(251, 146, 60, 0.5);
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: linear-gradient(45deg, #fb923c, #f97316);
          cursor: pointer;
          border: 2px solid #1e293b;
          box-shadow: 0 0 15px rgba(251, 146, 60, 0.5);
        }
      `}</style>
    </div>
  );
}