import { useState, useEffect } from "react";
import { UserProfilesContainer, LoaderContainer} from "./styledComponents";
import {ThreeDots} from 'react-loader-spinner'
import UserCardContainer from "../UserCardContainer";

const UserProfiles = () => {
  const [userProfileDetails, setUserProfileDetails] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getUserProfileDetails = async () => {
    setIsLoading(true);
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (response.ok) {
      setIsLoading(false);
      const data = await response.json();
      setUserProfileDetails(data);
    }
  };

  useEffect(() => {
    getUserProfileDetails();
  }, []);

  return (
    <UserProfilesContainer>
      {isLoading ? (
        <LoaderContainer>
            <ThreeDots height="80" width="80" color="#000000" />
        </LoaderContainer>
      ) : (userProfileDetails.map((eachUser) => (
        <UserCardContainer key={eachUser.id} userDetails={eachUser} />
      )))}
    </UserProfilesContainer>
  );
};

export default UserProfiles;
