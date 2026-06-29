import './index.css'

const AppointmentItem = props => {
  const {item, isStarClicked} = props
  const {title, date, isStar, id} = item
  const star = isStar
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const Click = () => {
    isStarClicked(id)
  }
  return (
    <li className="item">
      <div className="upper-item">
        <p className="item-title">{title}</p>
        <button
          className="button"
          data-testid="star"
          type="button"
          onClick={Click}
        >
          <img src={star} alt="star" />
        </button>
      </div>
      <p className="date">Date: {date}</p>
    </li>
  )
}
export default AppointmentItem
