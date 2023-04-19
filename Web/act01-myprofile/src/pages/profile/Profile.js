import Title from '../../components/Title';
import ProgressBar from '../../components/ProgressBar';

function Profile(){

    const name = 'Tello';
    return(

      <div>
<Title 
  title = 'My Profile'
  name = {name}
  city = 'Monterrey'
/>

<h1>Progress Bar</h1>
<ProgressBar />



</div>
    );
}

export default Profile;