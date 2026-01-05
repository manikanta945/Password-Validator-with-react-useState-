import {useState} from 'react'

import {BgContainer, InnerContainer, ErrorMsg, Header} from './styledComponents'

const PasswordValidator = () => {
  const [isCorrectPassword, setCorrectPassword] = useState(true)
  const [passwordInput, setPasswordInput] = useState('')
  const onChangePassword = event => {
    setPasswordInput(event.target.value)
    if (passwordInput.length <= 8) {
      setCorrectPassword(true)
    } else {
      setCorrectPassword(false)
    }
  }
  return (
    <BgContainer className="bg-container">
      <InnerContainer className="innerContainer">
        <Header>Password Validator</Header>
        <p>Check how strong and secure is your password</p>
        <input type="password" width="50px" onChange={onChangePassword} />
        {isCorrectPassword && (
          <ErrorMsg>Your password must be at least 8 characters</ErrorMsg>
        )}
      </InnerContainer>
    </BgContainer>
  )
}

export default PasswordValidator
