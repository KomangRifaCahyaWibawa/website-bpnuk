import { useState } from 'react'
import Festival from './Festival'
import GetInvolved from './GetInvolved'

export default function CommunityPathways() {
  const [joinIntent, setJoinIntent] = useState('join')

  return (
    <>
      <Festival onIntent={setJoinIntent} />
      <GetInvolved intent={joinIntent} onIntent={setJoinIntent} />
    </>
  )
}
