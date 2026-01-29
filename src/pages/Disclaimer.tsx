import { Helmet } from 'react-helmet-async';

export default function Disclaimer() {
  return (
    <>
      <Helmet>
        <title>Disclaimer & Legal - LOL Esports</title>
      </Helmet>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">Disclaimer & Legal Notice</h1>
        <div className="prose dark:prose-invert max-w-none">
          <h2>Unofficial Fan Site</h2>
          <p>
            This website is a personal fan project created for educational and entertainment purposes. It is <strong>NOT</strong> endorsed by, directly affiliated with, maintained, authorized, or sponsored by Riot Games.
          </p>
          
          <h2>Trademarks</h2>
          <p>
            League of Legends and Riot Games are trademarks or registered trademarks of Riot Games, Inc. All other trademarks are the property of their respective owners.
          </p>
          
          <h2>Content</h2>
          <p>
            All game images, champion art, and esports logos are property of their respective owners. This site claims no ownership over these assets.
          </p>
          
          <h2>Accuracy of Information</h2>
          <p>
            While we strive to keep information up to date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose.
          </p>
        </div>
      </div>
    </>
  );
}
