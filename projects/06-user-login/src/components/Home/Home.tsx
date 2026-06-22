import classes from './Home.module.css';
import Card from '../UI/Card/Card';

interface HomeProps {
   onLogout: () => void;
}

const Home = ({ onLogout }: HomeProps) => {
   // eslint-disable-next-line no-void
   void onLogout;
   return (
      <Card className={classes.home}>
         <h1>Welcome back!</h1>
      </Card>
   );
};

export default Home;
