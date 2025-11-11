import PropTypes from 'prop-types'
import Card from './Card.jsx'

export default function UserProfile({UserData, theme = 'light'}) {
  return (
    <div className={`profile-card theme-${theme}`}>
        <Card title={UserData.name}>
            <p>Email: {UserData.email}</p> 
            <img
                className="profile-avatar"
                src={UserData.avatarUrl}
                alt={UserData.name}
                style={{
                  width: UserData.imageSize,
                  height: UserData.imageSize,
                }}
            />
        </Card>
    </div>   
  );
}

UserProfile.propTypes = {
    UserData: PropTypes.shape({
        name: PropTypes.string.isRequired,
        email: PropTypes.string.isRequired,
        avatarUrl: PropTypes.string,
        imageSize: PropTypes.number
    }).isRequired,
    theme: PropTypes.oneOf(['light', 'dark'])
}