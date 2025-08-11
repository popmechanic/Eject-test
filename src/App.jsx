import React, { useState, useEffect } from "react"
import { callAI } from "call-ai"
import { useFireproof } from "use-fireproof"
import { ImgGen } from "use-vibes"


export default function FortuneCookieFactory() {
  const { database, useLiveQuery, useDocument } = useFireproof("fortune-cookies")
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedFortune, setSelectedFortune] = useState(null)
  const [showAnimation, setShowAnimation] = useState(false)
  const [userMood, setUserMood] = useState("")
  
  const { docs: fortunes } = useLiveQuery("type", { 
    key: "fortune",
    descending: true,
    limit: 12
  })

  const { docs: images } = useLiveQuery("type", {
    key: "image",
    descending: true
  })

  const zodiacSigns = ["♈ Aries", "♉ Taurus", "♊ Gemini", "♋ Cancer", "♌ Leo", "♍ Virgo", 
                       "♎ Libra", "♏ Scorpio", "♐ Sagittarius", "♑ Capricorn", "♒ Aquarius", "♓ Pisces"]

  const generateFortune = async () => {
    setIsGenerating(true)
    setShowAnimation(true)
    
    try {
      const moodContext = userMood ? `for someone feeling ${userMood}` : ""
      const response = await callAI(
        `Generate a unique fortune cookie message ${moodContext}. Include a lucky number (1-99), a zodiac sign that will have extra luck today, and a quirky life tip. Make it whimsical but meaningful.`,
        {
          schema: {
            properties: {
              fortune: { type: "string" },
              luckyNumber: { type: "integer" },
              luckyZodiac: { type: "string" },
              lifeTip: { type: "string" },
              cookiePrompt: { type: "string" }
            }
          }
        }
      )
      
      const fortuneData = JSON.parse(response)
      
      const newFortune = await database.put({
        type: "fortune",
        fortune: fortuneData.fortune,
        luckyNumber: fortuneData.luckyNumber,
        luckyZodiac: fortuneData.luckyZodiac,
        lifeTip: fortuneData.lifeTip,
        prompt: fortuneData.cookiePrompt || `A magical fortune cookie with the number ${fortuneData.luckyNumber} glowing on it, decorated with ${fortuneData.luckyZodiac} constellation patterns, digital art style`,
        createdAt: Date.now(),
        mood: userMood || "mysterious"
      })
      
      setSelectedFortune(newFortune.id)
      setTimeout(() => setShowAnimation(false), 600)
    } catch (error) {
      console.error("Fortune generation failed:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const generateDemoData = async () => {
    await generateFortune()
  }

  const CookieCracker = ({ fortune }) => (
    <div 
      className={`relative cursor-pointer transform transition-all duration-300 hover:scale-105 ${
        selectedFortune === fortune._id ? 'ring-4 ring-[#ffd670] shadow-xl' : ''
      }`}
      onClick={() => setSelectedFortune(fortune._id)}
    >
      <div className="bg-[#ff9770] border-4 border-[#242424] rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 bg-[#70d6ff] rounded-bl-full border-l-4 border-b-4 border-[#242424] flex items-center justify-center">
          <span className="text-2xl font-bold text-[#242424]">{fortune.luckyNumber}</span>
        </div>
        
        <div className="absolute bottom-0 left-0 opacity-10">
          <div className="w-32 h-32 bg-[#e9ff70] rounded-tr-full"></div>
        </div>
        
        <div className="relative z-10">
          <p className="text-[#242424] font-bold mb-3 italic text-lg leading-tight">
            "{fortune.fortune}"
          </p>
          <div className="flex items-center justify-between mt-4">
            <span className="text-[#242424] text-sm font-bold">{fortune.luckyZodiac}</span>
            <span className="text-[#242424] text-xs opacity-75">
              {new Date(fortune.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#ffd670] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-40 h-40 bg-[#ff70a6] rounded-full"></div>
        <div className="absolute top-1/3 right-20 w-60 h-60 bg-[#70d6ff] transform rotate-45"></div>
        <div className="absolute bottom-20 left-1/4 w-32 h-32 bg-[#e9ff70] rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-20 bg-[#ff9770] origin-bottom"
              style={{ transform: `rotate(${i * 45}deg)` }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        <header className="text-center mb-8">
          <h1 className="text-6xl font-black text-[#242424] mb-4 transform -rotate-2">
            🥠 Fortune Cookie Factory 🥠
          </h1>
          <p className="text-[#242424] text-lg italic max-w-2xl mx-auto">
            *Crack open a digital fortune cookie! Each one contains a personalized message from the universe, 
            lucky numbers, and zodiac wisdom. Tell us your mood for a more personal fortune, or let fate decide!*
          </p>
        </header>

        <div className="bg-[#ffffff] border-4 border-[#242424] rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <input
              type="text"
              placeholder="How are you feeling today? (optional)"
              value={userMood}
              onChange={(e) => setUserMood(e.target.value)}
              className="flex-1 px-4 py-3 border-4 border-[#242424] rounded-xl text-[#242424] font-bold placeholder-gray-500 bg-[#e9ff70]"
            />
            <button
              onClick={generateFortune}
              disabled={isGenerating}
              className={`px-8 py-3 bg-[#ff70a6] text-[#242424] font-black rounded-xl border-4 border-[#242424] transform transition-all ${
                isGenerating ? 'opacity-50' : 'hover:scale-105 hover:bg-[#ff9770]'
              }`}
            >
              {isGenerating ? '🔮 DIVINING...' : '🎰 CRACK COOKIE'}
            </button>
            {fortunes.length === 0 && (
              <button
                onClick={generateDemoData}
                className="px-6 py-3 bg-[#70d6ff] text-[#242424] font-bold rounded-xl border-4 border-[#242424] hover:scale-105 transition-transform"
              >
                Demo Fortune
              </button>
            )}
          </div>
        </div>

        {showAnimation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="text-8xl animate-bounce">🥠</div>
          </div>
        )}

        {selectedFortune && fortunes.find(f => f._id === selectedFortune) && (
          <div className="bg-[#ffffff] border-4 border-[#242424] rounded-2xl p-6 mb-8 shadow-lg">
            <h2 className="text-2xl font-black text-[#242424] mb-4">✨ Your Fortune Revealed ✨</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="bg-[#e9ff70] border-4 border-[#242424] rounded-xl p-4 mb-4">
                  <p className="text-xl font-bold text-[#242424] italic">
                    "{fortunes.find(f => f._id === selectedFortune).fortune}"
                  </p>
                </div>
                <div className="bg-[#70d6ff] border-4 border-[#242424] rounded-xl p-4 mb-4">
                  <p className="font-bold text-[#242424]">🎯 Life Tip:</p>
                  <p className="text-[#242424]">{fortunes.find(f => f._id === selectedFortune).lifeTip}</p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-[#ff70a6] border-4 border-[#242424] rounded-xl px-4 py-2">
                    <span className="text-[#242424] font-bold">Lucky #: {fortunes.find(f => f._id === selectedFortune).luckyNumber}</span>
                  </div>
                  <div className="bg-[#ff9770] border-4 border-[#242424] rounded-xl px-4 py-2">
                    <span className="text-[#242424] font-bold">{fortunes.find(f => f._id === selectedFortune).luckyZodiac}</span>
                  </div>
                </div>
              </div>
              <div className="bg-[#ffd670] border-4 border-[#242424] rounded-xl p-2">
                <ImgGen _id={selectedFortune} database={database} />
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {fortunes.map((fortune) => (
            <CookieCracker key={fortune._id} fortune={fortune} />
          ))}
        </div>

        {fortunes.length > 0 && (
          <div className="mt-12 text-center">
            <p className="text-[#242424] font-bold text-lg">
              🌟 You've cracked {fortunes.length} cookie{fortunes.length !== 1 ? 's' : ''} so far! 🌟
            </p>
          </div>
        )}

        <footer className="mt-12 text-center text-[#242424] text-sm">
          <p className="font-bold">Remember: Fortunes are for entertainment! Make your own luck! 🍀</p>
        </footer>
      </div>
    </div>
  )
}