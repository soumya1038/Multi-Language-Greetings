import {GreetButton} from './styledComponents'

const GreetingButton = props => {
  const {activeLanguageButton, onchangeActiveLanguage, isActive} = props
  const {buttonText, id} = activeLanguageButton
  const onclickButton = () => {
    onchangeActiveLanguage(id)
  }
  console.log(isActive)

  return (
    <>
      <li>
        <GreetButton type="button" onClick={onclickButton} isActive={isActive}>
          {buttonText}
        </GreetButton>
      </li>
    </>
  )
}

export default GreetingButton
