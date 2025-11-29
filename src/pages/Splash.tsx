import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import nexaLogo from "@/assets/nexa-logo.png";

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/auth");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary/90 to-secondary flex items-center justify-center">
      <div className="animate-fade-in">
        <img 
          src={nexaLogo} 
          alt="Nexa" 
          className="w-80 h-auto drop-shadow-2xl"
        />
      </div>
    </div>
  );
};

export default Splash;
