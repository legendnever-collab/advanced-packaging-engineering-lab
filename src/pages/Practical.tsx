import { useState, useRef } from "react";
import {
  stages,
  machines,
  references,
  story,
  observations,
  joints,
  budgets,
  type Ref,
} from "../../content/book/practical";
import {
  Overview,
  Process,
  Joint,
} from "../../illustrations/practical/Sections";
import "./practical.css";
function Source({ id, label = "공개 원문" }: { id: Ref; label?: string }) {
  return (
    <a href={references[id]} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  );
}
function Equipment({ list }: { list: string }) {
  return (
    <div className="eq-list">
      {list.split(" ").map((id) => {
        const [name, ref, sample, note, price] = machines[id];
        return (
          <div key={id} className="eq">
            <strong>{name}</strong>
            <small>{sample}</small>
            <p>{note}</p>
            <b>{price || "공개 가격 미확인 · RFQ"}</b>　<Source id={ref} />
          </div>
        );
      })}
    </div>
  );
}
function Costs() {
  const [all, show] = useState(false);
  return (
    <details className="costs">
      <summary>장비 가격표와 투자 범위 · 2026-12-03</summary>
      <p>
        Published Data · 원문 버튼은 온라인용이다. 아래 금액은 장비 등록 취득가
        또는 당시 경영진 발언이다. 각 건은 단일 장비 기준이며 옵션 명세,
        설치·교육·부가세 포함 여부는 미확인이다. 원통화를 유지했다. 중고가와
        근거 없는 추정은 제외했다.
      </p>
      <button aria-pressed={all} onClick={() => show(!all)}>
        {all
          ? "가격 근거 4건만 보기"
          : "RFQ 포함 전체 " + Object.keys(machines).length + "종 보기"}
      </button>
      <Equipment
        list={all ? Object.keys(machines).join(" ") : "mask xrf pico old"}
      />
      <p>
        Canon과 Besi TC Next, EVG XT는 제조사 제품 페이지, Corus 8M은 제품
        자료로 확인했다. <Source id="hbd:1" label="Besi 세대별 주문 공시" />와{" "}
        <Source id="hbd" label="협업 발표" />는 공급 이력 근거다. 공식 대체
        관계, 현 주문 가능 여부와 국내 지원은 모델별 서면 확인이 필요하다.
        제조사 공개 사양을 현물 성적서로 사용하지 않는다.
      </p>
      <h4>한 대와 한 라인의 차이</h4>
      <div className="budget">
        {budgets.map(([kind, ...row]) => (
          <div key={kind}>
            <strong>{kind}</strong>
            {row.map((v, i) => (
              <p key={v}>
                <small>
                  {["본체", "자동화·Handling", "설치·시설", "반복비"][i]}
                </small>
                {v}
              </p>
            ))}
          </div>
        ))}
      </div>
      <p>
        동일 가동 기간의 총비용은 초기 세 항목과 기간 중 반복비를 더해 비교한다.
        Wet 단일 Cell 견적에 폐수 처리와 전처리 라인이 빠져 있으면 턴키 견적과
        직접 비교할 수 없다. 공용 시설의 잔여 용량과 중복 계상도 확인한다.
      </p>
    </details>
  );
}
function Acceptance({ i }: { i: number }) {
  const [drafts, edit] = useState<Record<number, string>>({});
  const [s, tools, , , test, gate, owner] = stages[i];
  const names = (a: string) =>
    a
      .split(" ")
      .map((t) => machines[t][0])
      .join(", ");
  const text = [
    "[Demo / RFQ 요청] " + s,
    "검토 모델 및 동등 대안 • " + names(tools),
    "시편 • " +
      (i >= 11 && i < 14
        ? "Passivation 창이 있는 Si Die Wafer, Cu Pillar / Solder cap Mask 및 절단 Die"
        : i >= 14
          ? "Cu Pillar + Solder cap Die와 ENEPIG Glass Interposer 조립 Coupon"
          : "Glass Coupon, TGV·양면 RDL Test vehicle과 동일 Stack의 Witness") +
      ". 실제 도면 Rev [  ], 크기/두께 [  ] mm, Carrier [  ], Lot 수 [  ], 목표 처리량 [  ].",
    "입력·제출 항목 • " + owner,
    "CTQ와 Sampling • " + gate,
    "측정 후보 • " +
      names(test) +
      ". 측정 조건·기준면·교정·반복성 및 판정 한계 [  ]를 착수 전 합의하십시오.",
    "검수 • 중앙·네 모서리와 최악 위치를 동일 ID로 매칭해 원자료 CSV, 단면 사진, 불합격 및 미검사 목록을 제출하십시오. 목표 규격 [  ], 수량 [  ], 재시험 기준 [  ]. 측정 불가 항목은 합격에서 제외합니다.",
    "견적 • 본체, 옵션·자동화, 설치·시설, 교육, 연간 정비·소모품, 세금과 통화, 납기·보증 및 신품 공급/후속 모델을 구분해 회신 바랍니다.",
  ].join("\n\n");
  return (
    <details className="rfq">
      <summary>내재화·외주 평가표와 Demo / RFQ 작성</summary>
      <p>
        Engineering Estimation · 역량 보유 여부에 따라 바꿀 초기 분담안이다. 각
        행에서 한정 표본 외 위치와 장기 신뢰성은 미검사로 남긴다. Witness가
        제품의 밀도·열이력·지지 조건을 재현하지 못하면 제품 인수를 대신할 수
        없다.
      </p>
      <h4>{s} · 빈칸을 현물 조건으로 채운 뒤 사용</h4>
      <textarea
        key={i}
        aria-label="장비 평가 요청서"
        value={drafts[i] ?? text}
        onChange={(e) => edit({ ...drafts, [i]: e.target.value })}
      />
      <button
        onClick={() => {
          const url = URL.createObjectURL(
            new Blob(["\ufeff", drafts[i] ?? text], {
              type: "text/plain;charset=utf-8",
            }),
          );
          const a = document.createElement("a");
          a.href = url;
          a.download = "APEL_RFQ_" + (i + 1) + ".txt";
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 2000);
        }}
      >
        작성한 요청서 저장 ↓
      </button>
      <small>
        편집 내용은 장을 벗어나면 사라진다. 저장한 TXT를 검토한 후 사용한다.
      </small>
      <div className="accept">
        {stages.map(([title, , , , method, check, plan]) => (
          <div key={title}>
            <strong>{title}</strong>
            <p>{plan}</p>
            <p>
              <small>Coupon 인수 검사 · {names(method)}</small>
              {check}
            </p>
          </div>
        ))}
      </div>
    </details>
  );
}
function Diagnosis() {
  const [point, pick] = useState(2),
    [reverse, flip] = useState(false);
  const at = (p: number) => "ABC"[Math.floor(p / 3)] + ((p % 3) + 1);
  const maps = [
    ["안정", "안정", "간헐", "안정", "안정", "안정", "안정", "안정", "안정"],
    [
      "기준",
      "기준",
      reverse ? "낮음" : "기준",
      "기준",
      "기준",
      "기준",
      "기준",
      "기준",
      "기준",
    ],
    [
      "벌어짐",
      "기준",
      reverse ? "벌어짐" : "기준",
      "기준",
      "기준",
      "기준",
      "기준",
      "기준",
      "기준",
    ],
  ];
  return (
    <section className="diag">
      <small>EDUCATIONAL EXAMPLE　/　GX03 · REV 1</small>
      <h3>외곽 A3의 저항이 왜 튈까?</h3>
      <p>
        Die 쪽에서 본 좌상단을 A1로 고정했다. Flip 전 높이는 좌우를 반전해
        등록했다. 아래는 독립된 짧은 Chain의 가상 상대값이다. 같은 칸을 누르면
        세 Map과 해당 단면이 함께 바뀐다.
      </p>
      <div className="maps">
        {maps.map((m, k) => (
          <div key={k}>
            <strong>
              {["열이력 중 저항", "접합 전 높이", "열간 상대 Gap"][k]}
            </strong>
            <div>
              {m.map((v, p) => (
                <button
                  key={p}
                  aria-label={k + "번 Map " + at(p)}
                  aria-pressed={point === p}
                  onClick={() => pick(p)}
                >
                  <small>{at(p)}</small>
                  {v}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="pair">
        {[4, point].map((p, i) => (
          <div key={i}>
            <Joint mode={2} bad={p === 2} />
            <small>
              {i ? "선택" : "대조"} · {at(p)}　
              {p === 2 ? "국부 틈" : "연속 접촉"} · NTS
            </small>
          </div>
        ))}
      </div>
      <p>
        <b>{at(point)} 관찰</b>　{maps.map((m) => m[point]).join(" / ")}.{" "}
        {point === 2
          ? "투과 X-ray에 큰 Void가 없어도 얇은 틈은 남을 수 있다. 이 절단면 하나로 젖음과 접촉을 구분할 수 없다."
          : point === 0
            ? "가열 중 Gap이 커져도 이 위치는 도통한다. 휨만으로는 A3를 설명하지 못한다."
            : "선택한 절단면은 정상으로 보인다. 절단면 밖 결함과 스캔 사이의 순간 단절은 미확인이다."}
      </p>
      <button
        onClick={() => {
          flip(!reverse);
          pick(2);
        }}
        aria-pressed={reverse}
      >
        {reverse
          ? "원래 사례로 돌아가기"
          : "반대 가정 · A3가 낮고 열간 Gap도 크다면?"}
      </button>
      <details>
        <summary>추가 검사와 교수자의 판단 · A3</summary>
        <p>
          {reverse
            ? "A3의 낮은 Cap과 큰 Gap이 겹친다. 직교 재절단에서 틈은 사라지고 지지 조건을 바꾸자 Open이 감소했다. 접촉 부족을 우선한다. 동일 Finish로 Head 평행도와 지지 방식만 바꿔 재현한다."
            : "A3 높이는 대조군과 유사하다. 직교 반복 단면에 미젖음이 남고 Shear 후 계면 파단이 집중됐다. 젖음 불량을 우선한다. 산화로 확정할 수는 없다. 동일 하중·온도에서 보관 이력과 세정 조건을 분리한 Coupon으로 파단 위치와 열사이클 저항을 재측정한다."}
        </p>
        <p>
          Warpage 측정은 실제 Head 구속 상태와 다를 수 있다. 광학 높이는
          급경사에서 누락되고, EDS만으로 얇은 유기막을 배제할 수 없다. Probe
          접촉을 바꿔 재검한 뒤 고속 저항 로그와 표면 분석을 추가한다. 재현성과
          개선 효과를 확인하기 전에는 Lot 인수와 Finish 변경을 보류한다.
        </p>
      </details>
      <a className="cp-link" href="#coupon">다른 시험편으로 비교하기 · Coupon CSV 실습 →</a>
    </section>
  );
}
function Bonding() {
  const [j, set] = useState(2);
  return (
    <section className="joints">
      <small>GX02　/　REV 1 · NOT TO SCALE</small>
      <h3>두 Pad 사이에 무엇을 남길까?</h3>
      <div className="switches">
        {joints.map(([name], k) => (
          <button key={name} aria-pressed={j === k} onClick={() => set(k)}>
            {name}
          </button>
        ))}
      </div>
      <div className="pair">
        <div>
          <Joint mode={j} />
          <small>
            {j === 5
              ? "점선 · Cu와 절연막이 함께 만나는 면"
              : j === 4
                ? "점선 · Cu 접합면, 양옆은 Gap"
                : "h · Pad 사이의 상대 Standoff"}
          </small>
        </div>
        <div>
          <strong>{joints[j][1]}</strong>
          <p>{joints[j][2]}</p>
        </div>
      </div>
      <details>
        <summary>접합 장비와 공개 근거</summary>
        <Equipment list={joints[j][3]} />
        <Source
          id="technical"
          label="Cu Thermocompression과 Hybrid 비교 논문"
        />
      </details>
      <p>
        같은 Die I/O를 연결한다고 하자. Glass 위 Solder용 Land를 그대로 두면
        Reflow와 TCB를 먼저 비교한다. Cu 직접 접합은 상대 금속과 평탄도를,
        Hybrid는 주변 절연막까지 다시 설계해야 한다. Pitch 하나만으로 전환점을
        정할 수 없다.
      </p>
      <p>
        Cu–Solder 접합에서는 OSP의 보관·재가열 후 젖음을 본다. Ni 장벽이
        필요하면 ENIG의 Ni 부식과 취성 파단을 검사한다. Wire와 Solder가 공존하면
        ENEPIG의 Pd층을 검토하되 Wire pull과 Solder shear를 각각 수행한다. 상대
        금속, Flux와 실제 열이력이 같은 대조군 없이는 Finish를 바꾸지 않는다.
      </p>
    </section>
  );
}
export function Practical({ chapter }: { chapter: number }) {
  const start = [0, 9, 11][chapter - 4],
    end = [8, 10, 16][chapter - 4];
  const [i, set] = useState(start),
    [after, toggle] = useState(true),
    [tab, choose] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const [title, tools, explain, trade, test, gate, plan] = stages[i];
  function open(k: number) {
    panel.current?.scrollTo(0, 0);
    choose(k);
    if (window.innerWidth < 780)
      panel.current?.scrollIntoView({ block: "start" });
  }
  function move(k: number) {
    panel.current?.scrollTo(0, 0);
    set(k);
    choose(0);
    toggle(true);
  }
  return (
    <section className="practice" id="glass-lab">
      <small>
        GLASS INTERPOSER　 /　{chapter - 3} OF 3　 ·　 EDUCATIONAL EXAMPLE
      </small>
      <h2>
        {
          [
            "Glass에 전류가 흐르는 길 만들기",
            "두 번째 면에서 Land까지",
            "Pillar에서 간헐 Open까지",
          ][chapter - 4]
        }
      </h2>
      <p>{story[chapter - 4]}</p>
      <p className="note">
        가상 시험편 G · 한 가지 제조 예시다. 이 구간의 본문을 순서대로 읽거나
        아래 단면에서 다른 공정으로 이동할 수 있다.
      </p>
      <div className="pair overview">
        <Overview index={i} />
        <div>
          <h4>완성 단면 · {title}</h4>
          <p>
            붉은 원에서 시작하자. 위에서 내려온 전류는 갈색 Cu를 따라 오른쪽
            TGV를 통과한 뒤 아래쪽 Land를 거쳐 Substrate에 들어간다. 아래 단면은
            두 RDL 사이를 확대했다.
          </p>
          <p>
            아래 공정명을 누르면 해당 단계로 이동한다. 실제 제작에서는 Die와
            Glass를 별도의 라인에서 준비한다.
          </p>
        </div>
      </div>
      <div className="reading">
        {stages.slice(start, end + 1).map(([name, , body], k) => (
          <p key={name}>
            <button
              onClick={() => {
                move(start + k);
                document.getElementById("g-stage")?.scrollIntoView();
              }}
            >
              {start + k + 1}　{name} ↘
            </button>{" "}
            {body}
          </p>
        ))}
      </div>
      <div id="g-stage" className="stage">
        <div className="stage-head">
          <small>
            G　 /　{String(i + 1).padStart(2, "0")} OF {stages.length}
          </small>
          <select
            aria-label="Glass 공정 선택"
            value={i}
            onChange={(e) => move(+e.target.value)}
          >
            {stages.map(([t], k) => (
              <option key={t} value={k}>
                {k + 1}. {t}
              </option>
            ))}
          </select>
        </div>
        <div className="pair">
          <div className="drawing">
            <div className="switches">
              {["공정 전", "공정 후"].map((s, k) => (
                <button
                  key={s}
                  aria-pressed={after === !!k}
                  onClick={() => toggle(!!k)}
                >
                  {s}
                </button>
              ))}
            </div>
            <Process step={i} after={after} open={open} />
            <small>GX01 · Rev 1 · Not to scale　/　A면 위</small>
            <small>
              청록 Glass　갈색 Cu　녹색 Dielectric　보라 PR　회색 Solder　빨강
              틈
            </small>
          </div>
          <div ref={panel} className="panel">
            <div className="switches">
              {["공정", "장비", "검사"].map((s, k) => (
                <button
                  key={s}
                  aria-pressed={tab === k}
                  onClick={() => choose(k)}
                >
                  {s}
                </button>
              ))}
            </div>
            <h3>{title}</h3>
            <small>
              {i === 15
                ? "선택 · 충전 신뢰성 평가"
                : "시험 구조 필수 · 구현 방식은 변경 가능"}
            </small>
            {tab === 0 ? (
              <>
                <p>{explain}</p>
                <h4>공정창을 좁히는 조건</h4>
                <p>{trade}</p>
                {i < 11 ? (
                  <Source id="tsvglass" label="TGV 공정과 신뢰성 리뷰" />
                ) : (
                  <Source
                    id={machines[tools.split(" ")[0]][1]}
                    label="해당 장비 공개 자료"
                  />
                )}
              </>
            ) : tab === 1 ? (
              <>
                <p>{trade}</p>
                <Equipment list={tools} />
              </>
            ) : (
              <>
                <p>
                  <b>가상 관찰　</b>
                  {observations[i]}
                </p>
                <p>{gate}</p>
                <p>{plan}</p>
                <Equipment list={test} />
              </>
            )}
          </div>
        </div>
        <div className="step-nav">
          <button
            disabled={!i}
            onClick={() => {
              move(i - 1);
              document.getElementById("g-stage")?.scrollIntoView();
            }}
          >
            ← 이전 공정
          </button>
          <button
            disabled={i === 16}
            onClick={() => {
              move(i + 1);
              document.getElementById("g-stage")?.scrollIntoView();
            }}
          >
            다음 공정 →
          </button>
        </div>
      </div>
      <p className="note">
        2026-12-03 조사 · 장비 카드는 공개 사양과 Demo 우선순위를 보여준다. 현물
        검증 전이다. 비용과 공급 조건은 아래에서 확인한다.
      </p>
      <Costs />
      {chapter === 6 && (
        <>
          <Bonding />
          <Diagnosis />
        </>
      )}
      <Acceptance i={i} />
    </section>
  );
}
