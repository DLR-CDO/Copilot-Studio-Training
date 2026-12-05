import type { ConceptBlock } from '../../content/types'
import { RichText } from './RichText'
import { ScreenshotFigure } from './ScreenshotFigure'
import { Table } from '../ui/Table'
import { SectionHeading } from './SectionHeading'

interface ConceptSectionProps {
  blocks: ConceptBlock[]
  goodToKnow?: ConceptBlock[]
}

function ConceptBlocks({ blocks }: { blocks: ConceptBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === 'paragraph') {
          return (
            <p key={i}>
              <RichText tokens={block.tokens} />
            </p>
          )
        }
        if (block.type === 'list') {
          return (
            <ul key={i} className="space-y-2.5">
              {block.items.map((item, j) => (
                <li key={j} className="relative pl-6">
                  <span
                    className="absolute left-1 top-[0.7em] size-1.5 rounded-full bg-teal"
                    aria-hidden="true"
                  />
                  <RichText tokens={item} />
                </li>
              ))}
            </ul>
          )
        }
        if (block.type === 'figure') {
          return <ScreenshotFigure key={i} shot={block.shot} />
        }
        return <Table key={i} headers={block.headers} rows={block.rows} caption={block.caption} />
      })}
    </>
  )
}

export function ConceptSection({ blocks, goodToKnow }: ConceptSectionProps) {
  return (
    <section id="concept" className="scroll-mt-24">
      <SectionHeading>In plain words</SectionHeading>
      <div className="space-y-4">
        <ConceptBlocks blocks={blocks} />
      </div>
      {goodToKnow && goodToKnow.length > 0 ? (
        <details className="mt-5 border-y border-line open:pb-4">
          <summary className="cursor-pointer py-2.5 font-semibold">
            Good to know <span className="font-normal text-muted">(not on the quiz)</span>
          </summary>
          <div className="mt-2 space-y-4 text-ink-soft">
            <ConceptBlocks blocks={goodToKnow} />
          </div>
        </details>
      ) : null}
    </section>
  )
}
