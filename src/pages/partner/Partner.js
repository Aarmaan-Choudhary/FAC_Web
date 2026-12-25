import partnerPhoto from 'assets/home_events.jpg';
import { Button } from 'components/Button';
import { CLUB_EMAIL, Footer } from 'components/Footer/Footer';
import { Heading } from 'components/Heading';
import { Image } from 'components/Image';
import { Meta } from 'components/Meta';
import { Text } from 'components/Text';
import {
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
} from 'layouts/Project';
import { Fragment } from 'react';
import styles from './Partner.module.css';
import { formats, partners, stats } from './partner';

const title = 'Partner with us';
const description =
  'Work with the Finance & Analytics Club to reach IIT Kanpur students through workshops, competitions, talks and projects.';
const mailLink = `mailto:${CLUB_EMAIL}?subject=${encodeURIComponent(
  'Partnering with the Finance & Analytics Club, IIT Kanpur'
)}`;

const Actions = () => (
  <div className={styles.actions}>
    <Button iconHoverShift iconEnd="arrowRight" href={mailLink}>
      Email us
    </Button>
    <Button secondary icon="link" href="/FAC-Brochure-2026-27.pdf" target="_blank">
      Read the 2026–27 brochure (PDF)
    </Button>
  </div>
);

const Items = ({ items }) => (
  <ul className={styles.grid}>
    {items.map(item => (
      <li key={item.title} className={styles.item}>
        <Heading level={5} as="h3">
          {item.title}
        </Heading>
        <Text className={styles.itemText} size="s" as="p" secondary>
          {item.text}
        </Text>
      </li>
    ))}
  </ul>
);

export const Partner = () => (
  <Fragment>
    <Meta title={title} description={description} />
    <ProjectContainer>
      <ProjectHeader title={title} description={description} />
      <ProjectSection padding="none" className={styles.section}>
        <ProjectSectionContent width="l">
          <Actions />
          <dl className={styles.stats}>
            {stats.map(({ value, label }) => (
              <div key={label} className={styles.stat}>
                <dt className={styles.statLabel}>{label}</dt>
                <dd className={styles.statValue}>{value}</dd>
              </div>
            ))}
          </dl>
          <Image
            className={styles.photo}
            srcSet={[partnerPhoto]}
            placeholder={partnerPhoto}
            alt="Winners of the Convolve 4.0 Quant Track, powered by Quadeye, on stage at IIT Kanpur"
            sizes="(max-width: 1040px) 100vw, 960px"
          />
          <Heading className={styles.heading} level={3} as="h2">
            Ways to work together
          </Heading>
          <Items items={formats} />
          <Heading className={styles.heading} level={3} as="h2">
            Who we have worked with
          </Heading>
          <Items items={partners.map(({ name, text }) => ({ title: name, text }))} />
          <Heading className={styles.heading} level={3} as="h2">
            Get in touch
          </Heading>
          <Text as="p" secondary>
            Tell us what you have in mind and we will suggest a format that fits.
          </Text>
          <Actions />
        </ProjectSectionContent>
      </ProjectSection>
    </ProjectContainer>
    <Footer />
  </Fragment>
);
