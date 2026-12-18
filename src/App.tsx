import { BusinessHeader, ContactSection, Footer, LocationSection, SocialLinksSection } from './components/BusinessPage';

export default function App() {
  return <><a className="skip-link" href="#connect">Skip to contact links</a><div id="home" className="page-shell"><main><BusinessHeader /><LocationSection /><SocialLinksSection /><ContactSection /></main><Footer /></div></>;
}
