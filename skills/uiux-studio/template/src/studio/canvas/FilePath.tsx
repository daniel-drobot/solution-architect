import { Fragment } from 'react'

export function FilePath({ path }: { path: string }) {
  const parts = path.split('/')
  return parts.map((part, index) => (
    <Fragment key={parts.slice(0, index + 1).join('/')}>
      {part}
      {index < parts.length - 1 && '/'}
      <wbr />
    </Fragment>
  ))
}
