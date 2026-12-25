import profileKatakana from 'assets/katakana-profile.svg?url';
import profileImg from 'assets/home_about.jpg';
import { DecoderText } from 'components/DecoderText';
import { Divider } from 'components/Divider';
import { Heading } from 'components/Heading';
import { Image } from 'components/Image';
import { Link } from 'components/Link';
import { Section } from 'components/Section';
import { Text } from 'components/Text';
import { Transition } from 'components/Transition';
import { Fragment, useState } from 'react';
import { media } from 'utils/style';
import styles from './Profile.module.css';

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="About Us" start={visible} delay={500} />
    </Heading>
    <Text>
      The Finance and Analytics Club at IIT Kanpur aims to spread financial literacy
      across the campus and help everyone manage their personal finances with confidence.
      We work where finance meets analytics, using data and economics to tackle real-world
      problems. Our work spans algorithmic trading, statistical modelling, investment
      strategy and data analytics.
    </Text>
    <br />
    <br />
    <Text>
      With partners from industry, we run training sessions, networking opportunities and
      workshops that bridge the gap between academics and the professional world, building
      a community of students and faculty who learn by doing.
    </Text>
    <br />
    <br />
    <Text>
      Through the year we host lectures, discussions, summer projects, certified
      workshops, competitions, and guest talks with Q&A sessions.
    </Text>
    <br />
    <br />
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {visible => (
          <div className={styles.content}>
            <div className={styles.column}>
              <ProfileText visible={visible} titleId={titleId} />
            </div>
            <div className={styles.column}>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  About Us
                </div>
              </div>
              <div className={styles.image}>
                <Image
                  reveal
                  delay={100}
                  placeholder={profileImg}
                  srcSet={[profileImg]}
                  sizes={`(max-width: ${media.mobile}px) 100vw, 480px`}
                  alt="Students at a Finance and Analytics Club hackathon in an IIT Kanpur lecture hall"
                />
                {/* <svg
                  aria-hidden="true"
                  width="135"
                  height="765"
                  viewBox="0 0 135 765"
                  className={styles.svg}
                  data-visible={visible}
                >
                  <use href={`${profileKatakana}#katakana-profile`} />
                </svg> */}
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
