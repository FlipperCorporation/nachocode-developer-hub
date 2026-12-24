import CodeBlock from '@theme/CodeBlock';
import React, { useState } from 'react';

interface CodePanelProps {
  /** 이름 → 코드. 두 개 이상이면 헤더가 탭이 된다. */
  snippets: Record<string, string>;
  language?: string;
  /** 강조할 줄. 예: '{2}' */
  highlight?: string;
  className?: string;
}

/** 랜딩 페이지의 어두운 코드 패널. 본문은 문서와 같은 테마 CodeBlock을 쓴다. */
const CodePanel: React.FC<CodePanelProps> = ({
  snippets,
  language = 'javascript',
  highlight,
  className = '',
}) => {
  const names = Object.keys(snippets);
  const [selected, setSelected] = useState(names[0]);
  // 같은 자리에서 snippets가 바뀌어도 없는 이름을 가리키지 않게 한다.
  const current = selected in snippets ? selected : names[0];

  return (
    <div
      className={`home-code flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-[#1d1b19] ${className}`}
    >
      <div className="flex items-center gap-1 overflow-x-auto border-0 border-b border-solid border-[#ffffff14] px-4 py-3">
        {names.length === 1 ? (
          <span className="px-2 py-1 text-[14px] font-medium text-neutral-gray-400">
            {names[0]}
          </span>
        ) : (
          names.map(name => (
            <button
              key={name}
              type="button"
              aria-pressed={name === current}
              onClick={() => setSelected(name)}
              className={`whitespace-nowrap rounded-square border-0 px-3 py-1 text-[14px] font-medium leading-[24px] transition-colors ${
                name === current
                  ? 'bg-[#ffffff1f] text-neutral-gray-white'
                  : 'bg-transparent text-neutral-gray-400 hover:text-neutral-gray-white'
              }`}
            >
              {name}
            </button>
          ))
        )}
      </div>
      <CodeBlock language={language} metastring={highlight}>
        {snippets[current]}
      </CodeBlock>
    </div>
  );
};

export default CodePanel;
