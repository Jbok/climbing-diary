type TotalScoreProps = {
  totalProblemNum: number
  completeProblemNum: number
}

function TotalScore({ totalProblemNum, completeProblemNum }: TotalScoreProps) {
  const completionRate = totalProblemNum === 0 ? 0 : ((completeProblemNum / totalProblemNum) * 100).toFixed(1)

  return (
    <p
      style={{
        fontSize: 20,
        fontFamily: 'Verdana, sans-serif',
        fontWeight: 900,
        margin: 10
      }}>
      {completeProblemNum} / {totalProblemNum} ({completionRate} %)
    </p>
  )
}

export default TotalScore
