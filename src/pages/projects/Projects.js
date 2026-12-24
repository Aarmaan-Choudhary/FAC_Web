import { Button } from 'components/Button';
import { Footer } from 'components/Footer';
import { Heading } from 'components/Heading';
import { Meta } from 'components/Meta';
import { Text } from 'components/Text';
import {
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
} from 'layouts/Project';
import { Fragment } from 'react';
import cardStyles from '../research/Research.module.css';
import { earlierProjects, projects } from './archive';
import styles from './Projects.module.css';

const title = 'Project Archive';
const description =
  'Projects built by members of the Finance & Analytics Club, IIT Kanpur, in trading systems, derivatives, risk and portfolio allocation, with links to the code.';

export const Projects = () => (
  <Fragment>
    <Meta title={title} description={description} />
    <ProjectContainer>
      <ProjectHeader title={title} description={description} />
      <ProjectSection padding="none" className={cardStyles.listSection}>
        <ProjectSectionContent width="l">
          <ul className={cardStyles.list}>
            {projects.map(project => (
              <li key={project.slug} id={project.slug}>
                <article className={cardStyles.card}>
                  <Text className={cardStyles.eyebrow} size="s" secondary>
                    {`${project.type} · ${project.period}`}
                  </Text>
                  <Heading level={4} as="h2">
                    {project.title}
                  </Heading>
                  {project.award && (
                    <Text className={styles.award} size="s" as="p">
                      {project.award}
                    </Text>
                  )}
                  {project.mentor && (
                    <Text className={styles.meta} size="s" as="p">
                      {`Guided by ${project.mentor}`}
                    </Text>
                  )}
                  {!!project.team?.length && (
                    <Text className={styles.meta} size="s" as="p">
                      {project.team.join(', ')}
                    </Text>
                  )}
                  <Text className={cardStyles.cardSummary} size="m" as="p" secondary>
                    {project.summary}
                  </Text>
                  {!!project.highlights?.length && (
                    <ul className={styles.highlights}>
                      {project.highlights.map(highlight => (
                        <li key={highlight}>
                          <Text size="s" as="span" secondary>
                            {highlight}
                          </Text>
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className={cardStyles.keywords} aria-label="Topics and tools">
                    {project.tags.map(tag => (
                      <li key={tag} className={cardStyles.keyword}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {!!project.links?.length && (
                    <div className={cardStyles.actions}>
                      {project.links.map(link => (
                        <Button
                          key={link.href}
                          className={styles.link}
                          secondary
                          icon={link.icon}
                          href={link.href}
                          aria-label={`${link.label}: ${project.title}`}
                        >
                          {link.label}
                        </Button>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            ))}
          </ul>
          <Heading className={styles.earlierHeading} level={3} as="h2">
            Earlier projects
          </Heading>
          <ul className={styles.earlier}>
            {earlierProjects.map(project => (
              <li key={project.title} className={styles.earlierItem}>
                <Heading level={5} as="h3">
                  {project.title}
                </Heading>
                <Text className={styles.earlierText} size="s" as="p" secondary>
                  {project.text}
                </Text>
              </li>
            ))}
          </ul>
          <div className={styles.earlierActions}>
            <Button iconHoverShift iconEnd="arrowRight" href="/projects/smart-sparrow/">
              See earlier projects
            </Button>
          </div>
        </ProjectSectionContent>
      </ProjectSection>
    </ProjectContainer>
    <Footer />
  </Fragment>
);
