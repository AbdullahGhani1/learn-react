import { useState } from 'react';

import './App.css';
import Alert from './components/Alert';
import Button from './components/Button';
import ExpandableText from './components/ExpandableText';
import Like from './components/Like';
import ListGroup from './components/ListGroup';

function App() {
   const [alertVisible, setAlertVisible] = useState(false);
   const [selectedCity, setSelectedCity] = useState<string | null>(null);

   const ohioCities: string[] = [
      'Columbus',
      'Cleveland',
      'Cincinnati',
      'Toledo',
      'Akron',
      'Dayton',
      'Parma',
      'Canton',
      'Youngstown',
      'Lorain',
      'Hamilton',
      'Springfield',
      'Kettering',
      'Elyria',
      'Lakewood',
      'Middletown',
      'Dublin',
      'Mentor',
      'Mansfield',
      'Newark',
      'Warren',
      'Lima',
      'Huber Heights',
      'Marion',
      'Grove City',
      'Lancaster',
      'Delaware',
      'Hilliard',
      'Upper Arlington',
      'Westlake',
   ];
   const handleSelectedItem = (item: string) => {
      setSelectedCity(item);
      console.log(item);
   };
   return (
      <main className="app-root">
         <header className="app-header">
            <div>
               <h1 className="header-title">
                  Ohio <span>Cities</span>
               </h1>
            </div>
            <div className="header-actions">
               <Like />
               <Button
                  color="primary"
                  onClick={() => setAlertVisible(!alertVisible)}
               >
                  {alertVisible ? 'Hide Alert' : 'Show Alert'}
               </Button>
            </div>
         </header>

         {/* Alert */}
         {alertVisible && (
            <Alert onClose={() => setAlertVisible(false)}>
               You're exploring Ohio's 30 largest cities. Click any to select.
            </Alert>
         )}
         {/* Main Grid */}
         <div className="content-grid">
            {/* Left Column */}
            <div>
               <div className="app-card">
                  <p className="card-label">About</p>
                  <ExpandableText maxChars={200}>
                     Ohio is a state in the Midwestern United States, known for
                     its diverse cities, rich industrial history, and vibrant
                     cultural scene. From the bustling streets of Columbus — the
                     state capital and largest city — to the cultural heartbeat
                     of Cleveland and the scenic waterfront of Cincinnati,
                     Ohio's urban landscape offers a remarkable variety of
                     experiences. The state has been home to seven U.S.
                     Presidents and continues to be a major hub for education,
                     healthcare, and technology innovation in the American
                     Midwest.
                  </ExpandableText>
                  {selectedCity && (
                     <div className="selected-toast">
                        Selected: <strong>{selectedCity}</strong>
                     </div>
                  )}
               </div>
            </div>

            {/* Right Column — City List */}
            <ListGroup
               items={ohioCities}
               heading="Cities"
               onSelectedItem={(city) => handleSelectedItem(city)}
            />
         </div>
      </main>
   );
}

export default App;
