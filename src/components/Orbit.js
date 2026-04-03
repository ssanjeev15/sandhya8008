import React from 'react';
import { 
  FaPython, FaDocker, FaDatabase, FaGitAlt, FaBrain, FaRobot, 
  FaUsers, FaChartBar, FaTable, FaCubes, FaLayerGroup, 
  FaNetworkWired, FaProjectDiagram, FaEye, FaComments, FaChartPie
} from 'react-icons/fa';
import { 
  SiPytorch, SiTensorflow, SiOpencv, SiFastapi, SiMongodb, 
  SiPowerbi, SiTableau, SiMicrosoftexcel 
} from 'react-icons/si';
import './Orbit.css';

const OrbitingCircles = ({ children, radius = 100, duration = 10, reverse = false }) => {
  return (
    <div className="orbit-track" style={{ width: radius * 2, height: radius * 2 }}>
      <div className={`orbit-path ${reverse ? 'orbit-reverse' : ''}`} style={{ animationDuration: `${duration}s` }}>
        {children}
      </div>
    </div>
  );
};

const OrbitItem = ({ icon: Icon, label, angle = 0, radius = 100, color = "#fff", reverse = false, duration = 10 }) => {
  return (
    <div 
      className="orbit-item-container"
      style={{
        transform: `rotate(${angle}deg) translateX(${radius}px)`,
        '--hover-color': color
      }}
    >
      <div 
        className="orbit-item"
        style={{ 
          animation: `counter-spin ${duration}s linear infinite ${reverse ? 'reverse' : ''}`
        }}
      >
        <div style={{ transform: `rotate(-${angle}deg)` }} className="orbit-icon-wrapper">
          <Icon />
          <span className="tooltip">{label}</span>
        </div>
      </div>
    </div>
  );
};

const Orbit = () => {
  return (
    <div className="orbit-container">
      <div className="orbit-center">
        <div className="orbit-center-icon">
          <FaLayerGroup aria-hidden />
        </div>
      </div>

      {/* Inner Orbit (Radius 120, 5 items) */}
      <OrbitingCircles radius={130} duration={35}>
        <OrbitItem icon={FaPython} label="Python" angle={0} radius={130} color="#3776AB" duration={35} />
        <OrbitItem icon={SiPytorch} label="PyTorch" angle={72} radius={130} color="#EE4C2C" duration={35} />
        <OrbitItem icon={SiTensorflow} label="TensorFlow" angle={144} radius={130} color="#FF6F00" duration={35} />
        <OrbitItem icon={SiFastapi} label="FastAPI" angle={216} radius={130} color="#009688" duration={35} />
        <OrbitItem icon={FaBrain} label="Deep learning" angle={288} radius={130} color="#c05660" duration={35} />
      </OrbitingCircles>

      {/* Middle Orbit (Radius 240, 7 items) */}
      <OrbitingCircles radius={230} duration={50} reverse>
        <OrbitItem icon={FaEye} label="YOLO" angle={0} radius={230} color="#00FFFF" reverse duration={50} />
        <OrbitItem icon={SiOpencv} label="OpenCV" angle={51.4} radius={230} color="#5C3EE8" reverse duration={50} />
        <OrbitItem icon={FaDocker} label="Docker" angle={102.8} radius={230} color="#2496ED" reverse duration={50} />
        <OrbitItem icon={FaDatabase} label="SQL" angle={154.2} radius={230} color="#336791" reverse duration={50} />
        <OrbitItem icon={SiMongodb} label="MongoDB" angle={205.6} radius={230} color="#47A248" reverse duration={50} />
        <OrbitItem icon={FaGitAlt} label="Git" angle={257} radius={230} color="#F05032" reverse duration={50} />
        <OrbitItem icon={SiPowerbi} label="Power BI" angle={308.4} radius={230} color="#F2C811" reverse duration={50} />
      </OrbitingCircles>

      {/* Outer Orbit (Radius 360, 8 items) */}
      <OrbitingCircles radius={340} duration={65}>
        <OrbitItem icon={FaRobot} label="Transformers" angle={0} radius={340} color="#3b82f6" duration={65} />
        <OrbitItem icon={FaComments} label="LLMs" angle={45} radius={340} color="#FFB800" duration={65} />
        <OrbitItem icon={FaNetworkWired} label="Multi-agent systems" angle={90} radius={340} color="#9B51E0" duration={65} />
        <OrbitItem icon={SiTableau} label="Tableau" angle={135} radius={340} color="#E97627" duration={65} />
        <OrbitItem icon={SiMicrosoftexcel} label="Excel" angle={180} radius={340} color="#217346" duration={65} />
        <OrbitItem icon={FaCubes} label="Adaptability" angle={225} radius={340} color="#56CCF2" duration={65} />
        <OrbitItem icon={FaUsers} label="Team collaboration" angle={270} radius={340} color="#EB5757" duration={65} />
        <OrbitItem icon={FaProjectDiagram} label="Communication" angle={315} radius={340} color="#61DAFB" duration={65} />
      </OrbitingCircles>
    </div>
  );
};

export default Orbit;
