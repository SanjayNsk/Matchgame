import './index.css'

const ScoreCard = ({score, onClickPlayAgain}) => (
  <div className="score-card">
    <img
      src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
      alt="trophy"
      className="trophy"
    />
    <p className="your-score">Your Score</p>
    <p className="score-num">{score}</p>

    <button type="button" className="again-btn" onClick={onClickPlayAgain}>
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
        alt="reset"
        className="reset-icon"
      />
      PLAY AGAIN
    </button>
  </div>
)

export default ScoreCard
