import './index.css'

const Greeting = props => {
  const {activeLanguageData} = props
  const {imageAltText, imageUrl} = activeLanguageData
  // console.log(activeLanguageData)

  return (
    <>
      <img src={imageUrl} alt={imageAltText} className="image" />
    </>
  )
}

export default Greeting
