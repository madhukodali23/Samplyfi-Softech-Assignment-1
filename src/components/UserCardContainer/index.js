import {UserCardBgContainer, UserName, 
        UserDetailsContainer, UserProfilePicture,
        UserDetails, UserDetailsLabel
} from './styledComponents'

const UserCardContainer = (props) => {
    const {userDetails} = props 
    const {name, email, address, phone, website, company} = userDetails
    return (
        <UserCardBgContainer>
            <UserProfilePicture src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${name}&options[mood][]=happy`}/>
           <UserDetailsContainer>
                <UserName>
                    {name}
                </UserName>
                <UserDetails>
                    <UserDetailsLabel>
                        Email: {" "}
                    </UserDetailsLabel>
                    {email}
                </UserDetails>
                <UserDetails>
                    <UserDetailsLabel>
                        Phone: {" "}
                    </UserDetailsLabel>
                   {phone}
                </UserDetails>
                <UserDetails>
                    <UserDetailsLabel>
                        Company: {" "}
                    </UserDetailsLabel>
                   {company.name}
                </UserDetails>
                 <UserDetails>
                    <UserDetailsLabel>
                        Website: {" "}
                    </UserDetailsLabel>
                   {website}
                </UserDetails>
                <UserDetails>
                    <UserDetailsLabel>
                        Address: {" "}
                    </UserDetailsLabel>
                   {`${address.street}, ${address.suite}, ${address.city}, ${address.zipcode}`}
                </UserDetails>
           </UserDetailsContainer>
        </UserCardBgContainer>
    )
}

export default UserCardContainer
