import styled from 'styled-components'

export const UserCardBgContainer = styled.div`
    background-color: #ffffff;
    margin-bottom: 16px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: row;
`

export const UserName = styled.h1`
    font-size: 32px;
    font-weight: 500;
    margin: 2px;
    margin-left: 6px;
`
export const UserDetailsContainer = styled.div`
    padding: 12px;
`

export const UserDetailsLabel = styled.span`
    font-weight: bold;
`

export const UserDetails = styled.p`
    margin: 8px;
`

export const UserProfilePicture = styled.img`
    height: 200px;
    width: 200px;
    margin-left: 16px;
`