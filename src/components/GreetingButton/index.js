import {GreetButton} from './styledComponents'
import './index.css'

const GreetingButton = props => {
  const {activeLanguageButton, onchangeActiveLanguage, isActive} = props
  const {buttonText, id} = activeLanguageButton
  const onclickButton = () => {
    onchangeActiveLanguage(id)
  }
  console.log(isActive)

  return (
    <>
      <li className="button-li">
        <GreetButton
          type="button"
          className="button"
          onClick={onclickButton}
          isActive={isActive}
        >
          {buttonText}
        </GreetButton>
      </li>
    </>
  )
}

export default GreetingButton
