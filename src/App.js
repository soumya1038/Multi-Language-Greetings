import {Component} from 'react'
import './App.css'
import Greeting from './components/Greeting'
import GreetingButton from './components/GreetingButton'

const languageGreetingsList = [
  {
    id: 'bfdf40eb-eec9-4a66-a493-752fe689f0d0',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/english-greetings-img.png',
    buttonText: 'English',
    imageAltText: 'english',
  },
  {
    id: '0ceda891-2a0c-49e2-8c62-68e78180bac6',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/tamil-greetings-img.png',
    buttonText: 'Tamil',
    imageAltText: 'tamil',
  },
  {
    id: '89537778-7a46-4c58-988c-0adc931d087c',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/telugu-greetings-img.png',
    buttonText: 'Telugu',
    imageAltText: 'telugu',
  },
]

// Replace your code here
class App extends Component {
  state = {activeLanguageData: languageGreetingsList[0]}

  onchangeActiveLanguage = id => {
    const data = languageGreetingsList.filter(each => each.id === id)
    // console.log(data)
    this.setState({activeLanguageData: data[0]})
  }

  render() {
    const {activeLanguageData} = this.state
    // console.log(activeLanguageData)
    return (
      <div className="main-container">
        <h1 className="main-heading">Multilingual Greetings</h1>
        <ul className="button-list-container">
          {languageGreetingsList.map(each => (
            <GreetingButton
              activeLanguageButton={each}
              key={each.id}
              isActive={each.id === activeLanguageData.id}
              onchangeActiveLanguage={this.onchangeActiveLanguage}
            />
          ))}
        </ul>
        <Greeting activeLanguageData={activeLanguageData} />
      </div>
    )
  }
}

export default App
