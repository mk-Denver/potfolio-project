import { profile } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <div>
          <p className="footerBrand">{profile.name}</p>
          <p className="footerMeta">
            Specs, code, and writing · {profile.location}
          </p>
        </div>
        <div className="footerLinks">
          <a href={profile.github} target="_blank" rel="noreferrer">github</a>
          <a href={profile.x} target="_blank" rel="noreferrer">x</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin</a>
          <a href={profile.pullos} target="_blank" rel="noreferrer">pullos</a>
          <a href={profile.bitcoinPlusPlus} target="_blank" rel="noreferrer">bitcoin++</a>
          <a href={profile.email}>email</a>
        </div>
      </div>
    </footer>
  );
}
