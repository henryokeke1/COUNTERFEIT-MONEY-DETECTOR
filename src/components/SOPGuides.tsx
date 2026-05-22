import React, { useState } from "react";
import { Shield, BookOpen, UserCheck, AlertTriangle, Printer, HelpCircle, Check, X, ArrowRight } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const TRAINING_QUIZ: Question[] = [
  {
    id: 1,
    question: "Under a UV Blacklight, what color does the vertical safety thread on a genuine USD $100 bill glow?",
    options: ["Bright neon green", "Soft fluorescent yellow", "Bright fluorescent pink/red", "It does not glow at all"],
    correct: 2,
    explanation: "On a real USD $100 note, the vertical thread embedded on the left side of Franklin's portrait glows vibrant pink/red under UV. A $20 glows green, and a $50 glows yellow."
  },
  {
    id: 2,
    question: "What is the correct physical behavior of the blue 3D Security Ribbon woven into a genuine USD $100 bill when you tilt it?",
    options: [
      "The bells and 100s change color from copper to brilliant emerald green",
      "The bells and 100s move back and forth in opposite directions depending on tilt",
      "It remains completely static and reflective",
      "The ribbon disappears entirely under backlight"
    ],
    correct: 1,
    explanation: "When you tilt the bill forward and backward, the bells and 100s inside the 3D ribbon slide back and forth in opposite directions. This is an active micro-optic feature embedded into the paper mesh."
  },
  {
    id: 3,
    question: "On a genuine Europa-series $50 note, what color-shift happens to the emerald-green number in the corner when you tilt it?",
    options: [
      "It shifts from emerald green to deep metallic purple",
      "It shifts from emerald green to deep metallic blue, casting a stripe of light upwards",
      "It shifts from green to solid reflective silver",
      "It remains green but turns transparent"
    ],
    correct: 1,
    explanation: "The shiny corner emerald number on the $50 and $20 notes casts a shiny roll of light that moves vertically, shifting cleanly from metallic emerald green to deep blue."
  },
  {
    id: 4,
    question: "If you run your finger over a genuine banknote's portrait collar (especially USD, EUR, or GBP polymer), how should it feel?",
    options: [
      "Completely flat, smooth, and wax-like",
      "Waxy, sticky, or slightly damp",
      "Distinctly rough, with raised texture (intaglio printing plates)",
      "It should feel like standard laser office paper"
    ],
    correct: 2,
    explanation: "Genuine banknotes use dynamic intaglio printing. The ink is heavily raised, creating a textured rough surface that you can physically feel. Commercial copiers print flat or slightly glossy ink."
  },
  {
    id: 5,
    question: "What should you do physically with a highly suspicious counterfeit bill handed to you by a customer?",
    options: [
      "Mark it with a black marker, throw it in the trash, and let them leave",
      "Safely keep the note, do not search for a physical fight, note descriptions, and notify authorities",
      "Shout at the customer and physically detain them in the backroom until police arrive",
      "Tell them to pay with a different card and give the suspicious bill right back"
    ],
    correct: 1,
    explanation: "Safety is number one. Write down customer descriptors and vehicle plate details. Place the note in a protective sleeve/envelope without touching it heavily to protect physical prints for forensic units."
  }
];

export default function SOPGuides() {
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const handleAnswerSubmit = (optionIdx: number) => {
    if (selectedAns !== null) return;
    setSelectedAns(optionIdx);
    setShowExplanation(true);
    if (optionIdx === TRAINING_QUIZ[quizIdx].correct) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAns(null);
    setShowExplanation(false);
    if (quizIdx < TRAINING_QUIZ.length - 1) {
      setQuizIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setSelectedAns(null);
    setShowExplanation(false);
    setQuizScore(0);
    setQuizFinished(false);
  };

  return (
    <div id="sop-manual-container" className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans">
      
      {/* Printable SOP Guidelines handbook */}
      <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-6">
        <div className="flex justify-between items-start border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2">
            <div className="bg-amber-100 p-2 rounded-lg text-amber-800">
              <BookOpen size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-950">Teller Standard Operating Procedure (SOP)</h2>
              <p className="text-[11px] text-gray-400">Step-by-step protocol for cashiers handling counterfeit bills</p>
            </div>
          </div>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-1 text-[10px] uppercase font-bold text-gray-500 hover:text-gray-900 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded transition"
          >
            <Printer size={12} />
            <span>Print SOP</span>
          </button>
        </div>

        <div className="space-y-4 text-xs leading-relaxed text-gray-700">
          <div className="bg-rose-50 border border-rose-100/50 p-4 rounded-xl flex items-start gap-3">
            <AlertTriangle className="text-rose-600 shrink-0 mt-0.5" size={16} />
            <div className="space-y-1">
              <span className="font-bold text-rose-950 block">CRITICAL PRECEPT: Personal Safety First</span>
              <span>Do NOT under any circumstances initiate physical fights, locking cashiers doors, or yell at individuals. Counterfeit passing is sometimes done by innocent victims who have zero clue the note is fake.</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-gray-950 uppercase tracking-wider text-[10px] font-mono">1. Confrontation Protocols</h3>
            <ol className="list-decimal list-inside space-y-2.5 pl-1.5">
              <li>
                <span className="font-bold text-gray-900">Do Not Return the Bill:</span> If safe and feasible, keep the banknote. State calmly: <span className="italic">"My optical plate checker flagged an alignment issue. Let me have my manager review the series."</span>
              </li>
              <li>
                <span className="font-bold text-gray-900">Delay the Presenter:</span> If the presenter agrees to wait, use standard questions (e.g. asking for card forms or secondary identification) to delay their departure.
              </li>
              <li>
                <span className="font-bold text-gray-900">Note physical descriptions:</span> Write down height, weight, hair dye color, accent patterns, scars/tattoos, and count of companions. If they leave, follow to safely note vehicle license plates & travel direction.
              </li>
            </ol>
          </div>

          <div className="space-y-3 pt-3 border-t border-gray-100">
            <h3 className="font-bold text-gray-950 uppercase tracking-wider text-[10px] font-mono">2. Banknote Quarantine & Forensics</h3>
            <ol className="list-decimal list-inside space-y-2.5 pl-1.5" start={4}>
              <li>
                <span className="font-bold text-gray-900">Do Not Mark heavily:</span> Avoid writing with standard pens directly on suspicious stamps, except in watermarks margins. Avoid handling the bill with bare greasy skin to preserve active latent prints.
              </li>
              <li>
                <span className="font-bold text-gray-900">Envelope quarantine:</span> Place the note inside a clean plastic envelope, protective sleeve, or paper clip pouch. Write your terminal ID, name, date, and time index on the exterior envelope sleeve.
              </li>
              <li>
                <span className="font-bold text-gray-900">Alert Central Authorities:</span> Dial non-emergencies authorities or log into Federal Central Reserve portals (U.S. Secret Service offices map) to register a forensic note audit report.
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Interactive quiz element */}
      <div id="quiz-training-card" className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3 mb-4">
            <div className="bg-blue-100 p-2 rounded-lg text-blue-800">
              <UserCheck size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-950">Cashier Verification Training</h2>
              <p className="text-[11px] text-gray-400">Validate security feature awareness and get certified</p>
            </div>
          </div>

          {/* Quiz in progress */}
          {!quizFinished ? (
            <div className="space-y-4">
              <div className="flex justify-between text-[10px] font-mono font-bold text-gray-400">
                <span>QUESTION {quizIdx + 1} OF {TRAINING_QUIZ.length}</span>
                <span className="text-blue-600">Score: {quizScore}</span>
              </div>

              <h3 className="text-xs font-bold text-gray-800 leading-relaxed min-h-[44px]">
                {TRAINING_QUIZ[quizIdx].question}
              </h3>

              <div className="space-y-2">
                {TRAINING_QUIZ[quizIdx].options.map((opt, idx) => {
                  let btnStyle = "border-gray-200 hover:bg-gray-50 text-gray-700 bg-white";
                  if (selectedAns !== null) {
                    if (idx === TRAINING_QUIZ[quizIdx].correct) {
                      btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-800";
                    } else if (idx === selectedAns) {
                      btnStyle = "border-rose-500 bg-rose-50 text-rose-800";
                    } else {
                      btnStyle = "border-gray-100 bg-gray-50 text-gray-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={`opt-${idx}`}
                      disabled={selectedAns !== null}
                      id={`quiz-opt-${idx}`}
                      onClick={() => handleAnswerSubmit(idx)}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs font-medium transition-all ${btnStyle}`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded text-[10px] font-bold">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quiz feedback details explanation */}
              {showExplanation && (
                <div id="quiz-explanation-card" className="bg-gray-50 border border-gray-200 p-3.5 rounded-xl text-[11px] text-gray-600 leading-relaxed animate-fade-in space-y-1">
                  <div className="flex items-center gap-1 font-bold text-gray-800 mb-0.5">
                    {selectedAns === TRAINING_QUIZ[quizIdx].correct ? (
                      <span className="text-emerald-700 flex items-center gap-1">
                        <Check size={12} strokeWidth={3} /> Correct Verdict
                      </span>
                    ) : (
                      <span className="text-rose-700 flex items-center gap-1">
                        <X size={12} strokeWidth={3} /> Incorrect Verdict
                      </span>
                    )}
                  </div>
                  <p>{TRAINING_QUIZ[quizIdx].explanation}</p>
                </div>
              )}
            </div>
          ) : (
            /* Finished screen details */
            <div className="text-center space-y-4 py-6 animate-fade-in">
              <span className="text-[44px]">🏆</span>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-gray-900">Quiz Completed!</h3>
                <p className="text-[11px] text-gray-400 max-w-xs mx-auto">
                  You scored {quizScore} out of {TRAINING_QUIZ.length} correct checks on high security plates.
                </p>
              </div>

              <div className="text-xs bg-gray-50 p-4 rounded-xl border border-gray-100 inline-block font-bold">
                {quizScore === TRAINING_QUIZ.length ? (
                  <span className="text-emerald-700">✓ LEVEL Aforensic expert Certification</span>
                ) : quizScore >= 3 ? (
                  <span className="text-amber-700">✓ LEVEL B Teller Certified</span>
                ) : (
                  <span className="text-rose-700">Requires Review of Banknotes Details</span>
                )}
              </div>

              <button
                onClick={resetQuiz}
                className="block mx-auto py-2 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all"
              >
                Retake Training
              </button>
            </div>
          )}
        </div>

        {/* Next Question Control */}
        {!quizFinished && selectedAns !== null && (
          <button
            onClick={handleNextQuestion}
            className="w-full mt-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 text-xs transition"
          >
            <span>{quizIdx === TRAINING_QUIZ.length - 1 ? "Finish and Score" : "Next Question"}</span>
            <ArrowRight size={14} />
          </button>
        )}
      </div>

    </div>
  );
}
