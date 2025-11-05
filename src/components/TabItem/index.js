import './index.css'

const TabItem = ({tab, isActive, onClickTab}) => {
  const {tabId, displayText} = tab

  const handleClick = () => onClickTab(tabId)

  return (
    <li>
      <button
        type="button"
        className={isActive ? 'tab active' : 'tab'}
        onClick={handleClick}
        data-testid={`${tabId.toLowerCase()}Tab`}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
