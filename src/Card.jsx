import React, { useState } from "react";

const Card = ({
  onLevelSelect,
  customQuizCount = 0,
  customQuizTitle = "Custom Quiz",
  customQuizQuestions = []
}) => {
  const [selectedLevel, setSelectedLevel] = useState(null);

  const levels = [
    {
      title: "Beginner",
      questions: 30,
      description: "Perfect for getting started with basic concepts",
      color: "bg-green-500",
      hoverColor: "hover:bg-green-600"
    },
    {
      title: "Intermediate",
      questions: 30,
      description: "Challenge yourself with moderate difficulty",
      color: "bg-blue-500",
      hoverColor: "hover:bg-blue-600"
    },
    {
      title: "Advanced",
      questions: 30,
      description: "Test your expertise with complex questions",
      color: "bg-red-500",
      hoverColor: "hover:bg-red-600"
    },
    {
      title: customQuizCount > 0 ? customQuizTitle : "Custom Quiz",
      questions: customQuizCount || 0,
      description:
        customQuizCount > 0
          ? "Play your custom created quiz"
          : "Create your own personalized quiz",
      color: "bg-purple-500",
      hoverColor: "hover:bg-purple-600",
      customQuestions: customQuizQuestions
    }
  ];

  const handleLevelClick = (level) => {
    setSelectedLevel(level);
    onLevelSelect(level);
  };

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {levels.map((level, index) => (
        <div
          key={index}
          className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer border-2 ${
            selectedLevel?.title === level.title
              ? "border-blue-500 ring-2 ring-blue-200"
              : "border-gray-200 hover:border-gray-300"
          }`}
          onClick={() => handleLevelClick(level)}
        >
          <div className="text-center">
            <div
              className={`w-12 h-12 ${level.color} rounded-full flex items-center justify-center mx-auto mb-4`}
            >
              <span className="text-white font-bold text-lg">
                {level.title.charAt(0)}
              </span>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {level.title}
            </h3>
            <p className="text-gray-600 mb-3 text-sm">{level.description}</p>

            <div className="bg-gray-100 rounded-lg py-2 px-3 mb-4">
              <p className="text-gray-700 font-medium text-sm">
                {level.title === "Custom Quiz" && level.questions === 0
                  ? "Create Questions"
                  : `Total ${level.questions} Questions`}
              </p>
            </div>

            {level.customQuestions && level.customQuestions.length > 0 && (
              <div className="bg-blue-50 rounded-lg p-3 mb-3 text-left">
                <p className="text-xs font-semibold text-blue-700 mb-2">
                  Questions:
                </p>
                {level.customQuestions.slice(0, 2).map((q, idx) => (
                  <p
                    key={idx}
                    className="text-xs text-blue-600 mb-1 truncate"
                  >
                    {idx + 1}. {q.question}
                  </p>
                ))}
                {level.customQuestions.length > 2 && (
                  <p className="text-xs text-blue-500">
                    +{level.customQuestions.length - 2} more...
                  </p>
                )}
              </div>
            )}

            {selectedLevel?.title === level.title && (
              <div className="text-blue-500 font-medium text-sm">
                ✓ Selected
              </div>
            )}

            {level.title === "Custom Quiz" && level.questions === 0 && (
              <div className="text-purple-500 text-xs mt-2">
                Click to create your quiz
              </div>
            )}

            {level.customQuestions && level.customQuestions.length > 0 && (
              <div className="text-green-500 text-xs mt-2">Ready to play!</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
