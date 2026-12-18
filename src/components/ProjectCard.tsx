import { useI18n } from '../i18n';
import { LocalizedLink } from './LocalizedLink';
import { projectPath, type Project } from '../content/projects';

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <LocalizedLink className={'project-card ' + project.tone} to={projectPath(project.id)}>
      <span>{t(project.category)}</span>
      <h3>{t(project.title)}</h3>
      <p>{t(project.summary)}</p>
      <strong>{t('Read overview')}</strong>
    </LocalizedLink>
  );
}
