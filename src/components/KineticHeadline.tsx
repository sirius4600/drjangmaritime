// 첫 화면 큰 제목: 글자 하나하나가 물결처럼 차례로 솟아오른다.
// 화면 읽기 프로그램에는 문장 전체(aria-label)를 그대로 읽어 준다.
export function KineticHeadline({ text, className = "" }: { text: string; className?: string }) {
  let n = 0;
  // 쉼표 뒤에서 줄을 바꿔 "…하고," / "그 미래를…" 처럼 의미 단위로 끊는다
  const lines = text.split(/(?<=[,，、.。])\s*/).filter((x) => x.trim());
  return (
    <h1 aria-label={text} className={className}>
      {lines.map((line, l) => (
        <span key={l} aria-hidden="true" className="block">
          {line.split(" ").map((word, w, words) => (
            <span key={w} className="inline-block whitespace-nowrap">
              {[...word].map((ch, c) => {
                const i = n++;
                return (
                  <span key={c} className="kinetic-char" style={{ ["--c" as string]: i }}>
                    {ch}
                  </span>
                );
              })}
              {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
