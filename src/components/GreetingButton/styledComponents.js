import styled from 'styled-components'

export const GreetButton = styled.button`
background-color: ${props => (props.isActive ? '#db1c48' : '#ffffff')};
color: ${props => (props.isActive ? '#ffffff' : '#1e293b')};
`
