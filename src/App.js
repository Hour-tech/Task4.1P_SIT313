import './App.css';
import Header from './components/Header';
import HeadImage from './components/HeadImage';
import EmailSignUp from './components/EmailSignUp';
import FeatureArticle from './components/FeatureArticle';
import FeatureTutorial from './components/FeatureTutorial';
import Footer from './components/Footer';
function App() {
  return (
    <div className="App">
      <Header/>
      <HeadImage/>
      <FeatureArticle />
      <FeatureTutorial />
      <EmailSignUp/>
      <Footer />
    </div>
  );
}

export default App;
