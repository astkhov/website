import type { TextBlock } from './texts'

/** Renders paragraphs and subtitles; consecutive list items are grouped into one list. */
export function ProjectText({ blocks }: { blocks: TextBlock[] }) {
  const groups: TextBlock[][] = []
  for (const block of blocks) {
    const last = groups[groups.length - 1]
    if (block.type === 'li' && last?.[0].type === 'li') last.push(block)
    else groups.push([block])
  }

  return (
    <div className="project__text">
      {groups.map((group) => {
        const [{ type, indent, text }] = group
        if (type === 'li')
          return (
            <ul key={text}>
              {group.map((item) => (
                <li key={item.text}>{item.text}</li>
              ))}
            </ul>
          )
        if (type === 'subtitle') return <h4 key={text}>{text}</h4>
        return (
          <p key={text} className={indent ? 'indent' : undefined}>
            {text}
          </p>
        )
      })}
    </div>
  )
}
