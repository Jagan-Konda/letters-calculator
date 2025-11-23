import './index.css'
import {Component} from 'react'

class LettersCalculator extends Component {
  state = {count: 0}

  onInput = event => {
    this.setState({count: event.target.value.length})
  }

  render() {
    const {count} = this.state
    return (
      <div className="bg-container">
        <div className="text-container">
          <h1 className="heading">Calculate the Letters you enter</h1>
          <label className="label" htmlFor="input">
            Enter the phrase
          </label>
          <br />
          <input
            onChange={this.onInput}
            id="input"
            className="input"
            placeholder="Enter the phrase"
          />
          <p className="count">No.of letters: {count}</p>
        </div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
          alt="letters calculator"
          className="image"
        />
      </div>
    )
  }
}

export default LettersCalculator
