import { Footer } from 'components/Footer';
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
import { media } from 'utils/style';
import styles from './Achievements.module.css';
import { competitions, interIIT } from './achievements';

const title = 'Achievements';
const description =
  'Medals and competition results won by members of the Finance & Analytics Club, IIT Kanpur, from the Inter IIT Tech Meet to global investment banking and trading contests.';

const Achievement = ({
  event,
  where,
  result,
  label,
  title,
  text,
  team,
  image,
  imageAlt,
}) => (
  <article className={styles.card} data-image={!!image}>
    {image && (
      <Image
        className={styles.photo}
        srcSet={[image]}
        placeholder={image}
        alt={imageAlt}
        sizes={`(max-width: ${media.tablet}px) 100vw, 50vw`}
      />
    )}
    <div className={styles.body}>
      <Text className={styles.eyebrow} size="s" secondary>
        {event}
      </Text>
      <span className={styles.badge} data-result={result}>
        {label}
      </span>
      <Heading level={5} as="h3">
        {title}
      </Heading>
      {where && (
        <Text className={styles.where} size="s" as="p" secondary>
          {where}
        </Text>
      )}
      <Text className={styles.text} size="s" as="p" secondary>
        {text}
      </Text>
      {!!team?.length && (
        <Text className={styles.team} size="s" as="p">
          {`Team: ${team.join(', ')}`}
        </Text>
      )}
    </div>
  </article>
);

export const Achievements = () => (
  <Fragment>
    <Meta title={title} description={description} />
    <ProjectContainer>
      <ProjectHeader title={title} description={description} />
      <ProjectSection padding="none" className={styles.section}>
        <ProjectSectionContent width="l">
          <Heading className={styles.groupHeading} level={3} as="h2">
            Inter IIT Tech Meet
          </Heading>
          <ul className={styles.list}>
            {interIIT.map(({ slug, ...item }) => (
              <li key={slug} id={slug}>
                <Achievement {...item} />
              </li>
            ))}
          </ul>
          <Heading className={styles.groupHeading} level={3} as="h2">
            National and global competitions
          </Heading>
          <ul className={styles.grid}>
            {competitions.map(({ slug, ...item }) => (
              <li key={slug} id={slug}>
                <Achievement {...item} />
              </li>
            ))}
          </ul>
        </ProjectSectionContent>
      </ProjectSection>
    </ProjectContainer>
    <Footer />
  </Fragment>
);
