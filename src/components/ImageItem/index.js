import './index.css'

const ImageItem = ({image, onClickThumbnail}) => {
  const handleClick = () => onClickThumbnail(image)

  return (
    <li>
      <button
        type="button"
        className="thumb-btn"
        onClick={handleClick}
        data-testid="thumbnail"
      >
        <img
          src={image.thumbnailUrl}
          alt="thumbnail"
          className="thumb-img"
        />
      </button>
    </li>
  )
}

export default ImageItem
