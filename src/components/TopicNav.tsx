import { isTopicIndexable, topicDefinitions, topicPath } from '../topics'

export function TopicNav({ current, lang = 'ru' }: { current?: string, lang?: 'ru' | 'en' }) {
  return (
    <nav className="topic-nav" aria-label={lang === 'en' ? 'Topics' : 'Темы'}>
      {topicDefinitions.filter((topic) => isTopicIndexable(topic.slug)).map((topic) => (
        <a
          key={topic.slug}
          href={topicPath(topic.slug)}
          hrefLang="ru"
          aria-current={topic.slug === current ? 'page' : undefined}
        >
          {(lang === 'en' && topic.enLabel) || topic.label}
        </a>
      ))}
    </nav>
  )
}
