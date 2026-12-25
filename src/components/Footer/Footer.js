import { Icon } from 'components/Icon';
import { Link } from 'components/Link';
import { Text } from 'components/Text';
import { classes } from 'utils/style';
import { socialLinks } from '../Navbar/navData';
import styles from './Footer.module.css';

export const CLUB_EMAIL = 'financeanalyticsclub.iitk@gmail.com';

export const Footer = ({ className }) => (
  <footer className={classes(styles.footer, className)}>
    <Text className={styles.links} size="s" as="div">
      <Link href={`mailto:${CLUB_EMAIL}`}>{CLUB_EMAIL}</Link>
      <Link href="/partner/">Partner with us</Link>
    </Text>
    <ul className={styles.social} aria-label="Find us online">
      {socialLinks.map(({ label, url, icon }) => (
        <li key={label}>
          <a
            className={styles.socialLink}
            href={url}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon icon={icon} />
          </a>
        </li>
      ))}
    </ul>
    <Text size="s" align="center">
      {`${new Date().getFullYear()} | Finance & Analytics Club, IIT Kanpur`}
    </Text>
  </footer>
);
