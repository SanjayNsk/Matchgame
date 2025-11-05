import {useState, useEffect, useRef} from 'react'
import TabItem from '../TabItem'
import ImageItem from '../ImageItem'
import ScoreCard from '../ScoreCard'
import './index.css'

function MatchGame(props) {
  const {tabsList, imagesList} = props
  const [activeTab, setActiveTab] = useState('FRUIT')
  const [score, setScore] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(60)
  const [isGameOver, setIsGameOver] = useState(false)
  const [currentMatchImageUrl, setCurrentMatchImageUrl] = useState(
    imagesList[0].imageUrl,
  )
  const timerRef = useRef()

  useEffect(() => {
    if (!isGameOver) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current)
            setIsGameOver(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [isGameOver])

  const onClickTab = id => setActiveTab(id)

  const getFilteredList = () =>
    imagesList.filter(img => img.category === activeTab)

  const onClickThumbnail = clicked => {
    if (clicked.imageUrl === currentMatchImageUrl) {
      setScore(p => p + 1)
      const rand = Math.floor(Math.random() * imagesList.length)
      setCurrentMatchImageUrl(imagesList[rand].imageUrl)
    } else {
      clearInterval(timerRef.current)
      setIsGameOver(true)
    }
  }

  const onClickPlayAgain = () => {
    clearInterval(timerRef.current)
    setActiveTab('FRUIT')
    setScore(0)
    setTimeRemaining(60)
    setCurrentMatchImageUrl(imagesList[0].imageUrl)
    setIsGameOver(false)
  }

  return (
    <div className="bg">
      <div className="header">
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
          alt="website logo"
          className="logo"
        />

        <div className="score-timer">
          <p className="score">
            Score:<span>{score}</span>
          </p>
          <div className="timer-block">
            <img
              className="img"
              src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
              alt="timer"
            />
            <p className="score">
              <span>{timeRemaining}</span> sec
            </p>
          </div>
        </div>
      </div>

      {!isGameOver ? (
        <>
          <ul>
            <li>
              <img
                src={currentMatchImageUrl}
                alt="match"
                className="match-img"
              />
            </li>
          </ul>
          <ul className="tabs">
            {tabsList.map(t => (
              <TabItem
                key={t.tabId}
                tab={t}
                isActive={activeTab === t.tabId}
                onClickTab={onClickTab}
              />
            ))}
          </ul>

          <ul className="thumbnails">
            {getFilteredList().map(img => (
              <ImageItem
                key={img.id}
                image={img}
                onClickThumbnail={onClickThumbnail}
              />
            ))}
          </ul>
        </>
      ) : (
        <ScoreCard score={score} onClickPlayAgain={onClickPlayAgain} />
      )}
    </div>
  )
}

export default MatchGame
