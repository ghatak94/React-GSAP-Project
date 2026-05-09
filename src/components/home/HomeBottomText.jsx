import React from "react";
import { Link, useNavigate } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-2 relative">
      <p className="absolute xxl:w-[17vw] w-64 xxl:right-20 right-0 bottom-28  xxl:bottom-72 font-[font1] xxl:text-lg text-sm xxl:leading-relaxed leading-tight m-10">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        K72 est une agence qui pense chaque action pour nourrir la marque.
        Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée
        l’étincelle pour générer de l’émotion. Pour assurer une relation
        honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui
        doit être fait.
      </p>
      <div className="xxl:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] xxl:h-33 flex items-center px-3 pt-1 px-14 border-white rounded-full uppercase">
        <Link className="text-[5vw]" to="/projects">
          Projects
        </Link>
      </div>
      <div className="xxl:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50]  xxl:h-33 flex items-center px-3 pt-1 px-14 border-white rounded-full uppercase">
        <Link className="text-[5vw]" to="/agency">
          agence
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
