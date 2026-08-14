"use client";

import React, { useState, useEffect } from "react";
import { Mic, MicOff, Loader2 } from "lucide-react";

interface VoiceSearchButtonProps {
  onTranscript: (transcript: string) => void;
  className?: string;
}

export default function VoiceSearchButton({
  onTranscript,
  className = "",
}: VoiceSearchButtonProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        setIsSupported(true);
      }
    }
  }, []);

  const handleStartListening = () => {
    if (!isSupported) {
      alert("Voice search is not supported in this browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    try {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-IN"; // English (India) accent optimized

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join("");
        onTranscript(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error("Voice search start error:", err);
      setIsListening(false);
    }
  };

  if (!isSupported) return null;

  return (
    <button
      type="button"
      onClick={handleStartListening}
      className={`relative p-2 rounded-xl border transition-all ${
        isListening
          ? "bg-red-500 text-white border-red-500 animate-pulse shadow-lg"
          : "bg-secondary/40 text-muted-foreground hover:text-foreground border-border hover:bg-secondary"
      } ${className}`}
      title={isListening ? "Listening... Speak your apparel command" : "Search using Voice Command"}
      aria-label="Voice Search"
    >
      {isListening ? (
        <div className="flex items-center space-x-1">
          <Mic className="h-4 w-4 animate-bounce text-white" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider hidden sm:inline">
            Listening...
          </span>
        </div>
      ) : (
        <Mic className="h-4 w-4" />
      )}
    </button>
  );
}
