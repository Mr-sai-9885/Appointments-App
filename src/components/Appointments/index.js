import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {format, parseISO} from 'date-fns'
import AppointmentItem from '../AppointmentItem'
import './index.css'

class Appointments extends Component {
  state = {list: [], title: '', date: {}, star: false}

  titleChange = event => {
    this.setState({title: event.target.value})
  }

  dateChange = event => {
    this.setState({date: event.target.value})
  }

  submitted = event => {
    event.preventDefault()
    const {title, date} = this.state
    const dateObject = parseISO(date)
    if (title === '' || date === '') return
    const newObject = {
      id: uuidv4(),
      title,
      date: format(dateObject, 'dd MMMM yyyy, EEEE'),
      isStar: false,
    }
    this.setState(prev => ({
      list: [...prev.list, newObject],
      title: '',
      date: '',
    }))
  }

  isStarClicked = id => {
    this.setState(prev => ({
      list: prev.list.map(each => {
        if (id === each.id) {
          return {...each, isStar: !each.isStar}
        }
        return each
      }),
    }))
  }

  allStar = () => {
    this.setState(prev => ({star: !prev.star}))
  }

  render() {
    const {list, title, date, star} = this.state
    const filtered = star ? list.filter(each => each.isStar === true) : list
    return (
      <div className="container">
        <div className="inner">
          <div className="form-inner">
            <form className="form">
              <h1 className="head">Add Appointment</h1>
              <label className="labe" htmlFor="title">
                TITLE
              </label>
              <input
                value={title}
                type="text"
                id="title"
                onChange={this.titleChange}
              />
              <label className="label" htmlFor="date">
                DATE
              </label>
              <input
                value={date}
                type="date"
                id="date"
                onChange={this.dateChange}
              />
              <button
                className="add-button"
                type="button"
                onClick={this.submitted}
              >
                Add
              </button>
            </form>
            <img
              className="appointments-img"
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
            />
          </div>
          <hr className="line" />
          <div className="buttons">
            <h1 className="second-head">Appointments</h1>
            <button
              className="star-button"
              type="button"
              onClick={this.allStar}
            >
              Starred
            </button>
          </div>
          <ul className="list">
            {filtered.map(each => (
              <AppointmentItem
                item={each}
                key={each.id}
                isStarClicked={this.isStarClicked}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default Appointments
