import React from "react";
import { useSettings } from "../contexts/SettingsContext";

const LogoLoader = ({
  size = "md",
  animation = "spin",
  showText = true,
  text = "Loading...",
  className = "",
  staticLogo = false,
}) => {
  const { settings } = useSettings();

  // Size configurations
  const sizeConfig = {
    sm: { logo: "w-8 h-8", text: "text-sm", container: "gap-2" },
    md: { logo: "w-16 h-16", text: "text-lg", container: "gap-4" },
    lg: { logo: "w-24 h-24", text: "text-xl", container: "gap-6" },
    xl: { logo: "w-32 h-32", text: "text-2xl", container: "gap-8" },
  };

  // Animation configurations
  const animationConfig = {
    spin: "animate-spin",
    pulse: "animate-pulse",
    bounce: "animate-bounce",
    infinity: "animate-infinity-move",
    wobble: "animate-wobble",
    float: "animate-float",
  };

  const currentSize = sizeConfig[size];
  const currentAnimation = animationConfig[animation];

  return (
    <div
      className={`flex flex-col items-center justify-center ${currentSize.container} ${className}`}
    >
      {/* Custom CSS animations */}
      <style jsx>{`
        @keyframes infinity-move {
          0% {
            transform: translateX(0) translateY(0) rotate(0deg);
          }
          25% {
            transform: translateX(20px) translateY(-10px) rotate(90deg);
          }
          50% {
            transform: translateX(0) translateY(-20px) rotate(180deg);
          }
          75% {
            transform: translateX(-20px) translateY(-10px) rotate(270deg);
          }
          100% {
            transform: translateX(0) translateY(0) rotate(360deg);
          }
        }

        @keyframes wobble {
          0%,
          100% {
            transform: rotate(0deg);
          }
          15% {
            transform: rotate(-5deg);
          }
          30% {
            transform: rotate(5deg);
          }
          45% {
            transform: rotate(-3deg);
          }
          60% {
            transform: rotate(3deg);
          }
          75% {
            transform: rotate(-1deg);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-infinity-move {
          animation: infinity-move 3s ease-in-out infinite;
        }

        .animate-wobble {
          animation: wobble 2s ease-in-out infinite;
        }

        .animate-float {
          animation: float 2s ease-in-out infinite;
        }
      `}</style>

      {/* Logo with Animation */}
      <div className="relative">
        {/* Outer glow ring for enhanced effect */}
        <div
          className={`absolute inset-0 rounded-full ${currentSize.logo} ${
            settings.darkMode ? "bg-blue-400" : "bg-blue-500"
          } opacity-20 animate-ping`}
        ></div>

        {/* Main logo container */}
        <div
          className={`relative ${currentSize.logo} ${
            staticLogo ? "" : currentAnimation
          } transition-all duration-300`}
        >
          <img
            src="/app-logo.png"
            alt="Loading"
            className={`${currentSize.logo} object-contain drop-shadow-lg`}
            onError={(e) => {
              // Fallback to a styled div if logo fails to load
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />

          {/* Fallback animated div if logo doesn't exist */}
          <div
            className={`${
              currentSize.logo
            } rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg hidden items-center justify-center text-white font-bold ${
              size === "sm"
                ? "text-xs"
                : size === "md"
                ? "text-sm"
                : size === "lg"
                ? "text-lg"
                : "text-xl"
            }`}
            style={{ display: "none" }}
          >
            T
          </div>
        </div>
      </div>

      {/* Loading text with optional dots animation */}
      {showText && (
        <div className="text-center">
          <p
            className={`${
              currentSize.text
            } font-medium transition-colors duration-300 ${
              settings.darkMode ? "text-gray-200" : "text-gray-700"
            }`}
          >
            {text}
          </p>

          {/* Animated dots */}
          <div className="flex items-center justify-center space-x-1 mt-2">
            <div
              className={`w-1.5 h-1.5 rounded-full animate-bounce ${
                settings.darkMode ? "bg-blue-400" : "bg-blue-500"
              }`}
              style={{ animationDelay: "0ms" }}
            ></div>
            <div
              className={`w-1.5 h-1.5 rounded-full animate-bounce ${
                settings.darkMode ? "bg-blue-400" : "bg-blue-500"
              }`}
              style={{ animationDelay: "150ms" }}
            ></div>
            <div
              className={`w-1.5 h-1.5 rounded-full animate-bounce ${
                settings.darkMode ? "bg-blue-400" : "bg-blue-500"
              }`}
              style={{ animationDelay: "300ms" }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogoLoader;
