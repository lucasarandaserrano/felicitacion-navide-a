import { useState } from "react";
import "./Nevada.css";

export default function Nevada() {
  const [nevando, setNevando] = useState(false);
  const copos = Array.from({ length: 40 }, (_, i) => i);

  return (
    <div>
      <button className="boton-nieve" onClick={() => setNevando(!nevando)}>
        {nevando ? "Parar la nevada" : "Activar nevada"}
      </button>

      {nevando && (
        <div className="nieve">
          {copos.map((i) => (
            <span
              key={i}
              className="copo"
              style={{
                left: `${(i * 37) % 100}%`,
                width: `${6 + (i % 4) * 2}px`,
                height: `${6 + (i % 4) * 2}px`,
                animationDuration: `${4 + (i % 5)}s`,
                animationDelay: `${(i % 7) * 0.6}s`,
              }}
            ></span>
          ))}
        </div>
      )}
    </div>
  );
}