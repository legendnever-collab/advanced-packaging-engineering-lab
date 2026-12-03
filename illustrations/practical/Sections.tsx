const cu = "#C38C48",
  glass = "#A7D5E1",
  si = "#517AA6",
  film = "#8EB19A",
  pr = "#A897C9",
  tin = "#A4ABB4",
  ubm = "#737E8A",
  gold = "#D9B84C",
  red = "#C65353";
function b(x: number, y: number, w: number, h: number, color: string) {
  return <rect x={x} y={y} width={w} height={h} fill={color} />;
}
function label(x: number, y: number, text: string) {
  return (
    <text x={x} y={y} fontSize="13" textAnchor="middle" fill="#15353c">
      {text}
    </text>
  );
}
export function Process({
  step,
  after,
  open,
}: {
  step: number;
  after: boolean;
  open: (k: number) => void;
}) {
  const s = step - (after ? 0 : 1),
    done = s >= 14,
    die = s >= 11,
    contact = s >= 13,
    top = done ? 0 : -12;
  function target(x: number, title: string, i: number) {
    return (
      <g
        className="svg-action"
        tabIndex={0}
        role="button"
        aria-label={title}
        onClick={() => open(i)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open(i);
          }
        }}
      >
        <rect x={x} y="268" width="163" height="37" rx="5" fill="#e0eee8" />
        {label(x + 81, 291, title)}
      </g>
    );
  }
  return (
    <svg
      viewBox="0 0 400 318"
      data-drawing="GX01"
      role="group"
      aria-label="Glass Interposer 단면과 장비 검사 바로가기"
    >
      <title>GX01 • A면 기준, 다음 층과 연결되는 Filled TGV</title>
      {label(
        200,
        21,
        s < 0
          ? "Glass blank"
          : s === 0
            ? "Laser modification + etch"
            : s === 1
              ? "Clean wall"
              : s === 2
                ? "Cu fill + planarization"
                : s === 3
                  ? "PID opening"
                  : s === 4
                    ? "Continuous seed"
                    : s === 5
                      ? "PR mold"
                      : s === 6
                        ? "Cu / PR"
                        : s === 7
                          ? "Exposed seed"
                          : s === 8
                            ? "Isolated RDL"
                            : s === 9
                              ? "A ↔ B routing"
                              : s === 10
                                ? "ENEPIG land"
                                : s < 14
                                  ? "Die-side process · face down"
                                  : s === 14
                                    ? "Solder joint"
                                    : s === 15
                                      ? "Underfill"
                                      : "Cross-section · A3",
      )}
      {b(24, 148, 352, 56, glass)}
      {s >= 0 && b(209, 148, 32, 56, s >= 2 ? cu : "#fff")}
      {s === 0 && (
        <path d="M211 157v9m28 8v15" stroke="#737E8A" strokeWidth="4" />
      )}
      {s >= 3 && (
        <>
          {b(24, 129, 185, 19, film)}
          {b(241, 129, 135, 19, film)}
        </>
      )}
      {s >= 4 && (
        <path
          d={
            s < 8
              ? "M24 128H210V147H240V128H376"
              : "M65 128H210V147H240V128H265 M300 128H349"
          }
          stroke={cu}
          strokeWidth="3"
          fill="none"
        />
      )}
      {(s === 5 || s === 6) && (
        <>
          {b(24, 96, 38, 31, pr)}
          {b(268, 96, 29, 31, pr)}
          {b(352, 96, 24, 31, pr)}
          {label(166, 85, "PR opening")}
        </>
      )}
      {s >= 6 && (
        <>
          {b(209, 125, 32, 23, cu)}
          {b(s < 8 ? 62 : 65, 113, s < 8 ? 206 : 200, 15, cu)}
          {b(s < 8 ? 297 : 300, 113, s < 8 ? 55 : 49, 15, cu)}
        </>
      )}
      {s >= 9 && (
        <>
          {b(24, 204, 185, 17, film)}
          {b(241, 204, 135, 17, film)}
          {b(209, 204, 32, 17, cu)}
          {b(183, 221, 167, 13, cu)}
          {label(256, 254, "B · to substrate")}
        </>
      )}
      {s >= 10 && (
        <>
          {b(24, 113, 41, 16, film)}
          {b(265, 113, 35, 16, film)}
          {b(349, 113, 27, 16, film)}
          {b(24, 104, 46, 9, film)}
          {b(132, 104, 244, 9, film)}
          {b(70, 107, 62, 6, ubm)}
          {b(70, 104, 62, 3, done ? ubm : gold)}
          {b(24, 221, 159, 22, film)}
          {b(183, 234, 111, 9, film)}
          {b(350, 221, 26, 22, film)}
          {b(294, 234, 56, 6, ubm)}
          {b(294, 240, 56, 3, gold)}
        </>
      )}
      {s >= 15 && b(42, 61, 133, 43, "#D2B49C")}
      {die && (
        <g transform={"translate(0 " + top + ")"}>
          {b(42, 38, 133, 23, si)}
          {b(73, 56, 56, 9, cu)}
          {b(contact ? 77 : 42, 65, contact ? 48 : 133, 5, ubm)}
          {!contact && (
            <>
              {b(42, 70, 39, 36, pr)}
              {b(121, 70, 54, 36, pr)}
            </>
          )}
          {s >= 12 && (
            <>
              {b(81, 70, 40, 22, cu)}
              {b(81, 92, 40, 12, tin)}
            </>
          )}
          {label(265, 55, "Die Pad / UBM")}
          {label(265, 77, s === 11 ? "PR mold" : "Cu pillar + cap")}
        </g>
      )}
      {s === 16 && b(81, 101, 28, 3, red)}
      {label(103, 181, "Glass")}
      {s >= 2 && label(302, 181, "Cu · TGV")}
      {s >= 8 && s < 11 && label(122, 95, "A · Land")}
      {target(26, "장비 보기 ↗", 1)}
      {target(211, "검사 결과 ↗", 2)}
    </svg>
  );
}
export function Joint({ mode, bad = false }: { mode: number; bad?: boolean }) {
  const gap = [80, 58, 55, 32, 20, 0][mode],
    y = 52 + gap;
  return (
    <svg
      viewBox={"0 0 330 " + (y + 57)}
      role="img"
      data-drawing="GX02"
      aria-label={
        [
          "BGA",
          "Solder bump",
          "Cu Pillar + Solder",
          "Microbump",
          "Direct Cu–Cu",
          "Hybrid",
        ][mode] + (bad ? " 국부 틈" : " 정상 계면")
      }
    >
      <title>GX02 • 상대 Pad의 금속 계면</title>
      {b(19, 12, 292, 30, mode === 0 ? "#7D8D61" : si)}
      {b(19, 42, 292, 10, film)}
      {b(19, y, 292, 10, film)}
      {b(
        19,
        y + 10,
        292,
        30,
        mode === 0
          ? "#7D8D61"
          : mode === 2
            ? glass
            : mode === 1
              ? "#7D8D61"
              : si,
      )}
      {b(124, 34, 82, 18, cu)}
      {b(124, y, 82, 18, cu)}
      {mode < 4 && (
        <>
          {b(124, 47, 82, 5, ubm)}
          {b(124, y, 82, 5, ubm)}
        </>
      )}
      {mode < 2 && (
        <path
          fill={tin}
          d={`M128 52Q${mode === 0 ? 85 : 103} ${52 + gap / 2} 128 ${y}H202Q${mode === 0 ? 245 : 227} ${52 + gap / 2} 202 52Z`}
        />
      )}
      {(mode === 2 || mode === 3) && (
        <>
          {b(137, 52, 56, gap - 15, cu)}
          {b(133, y - 15, 64, 15, tin)}
          {bad && b(133, y - 3, 45, 4, red)}
        </>
      )}
      {mode === 4 && b(136, 52, 58, gap, cu)}
      {mode >= 4 && (
        <path
          d={mode === 4 ? "M136 62H194" : "M19 52H311"}
          stroke="#15353c"
          strokeDasharray="3 3"
        />
      )}
      {gap > 0 && (
        <>
          <path d={`M64 52h12m-6 0V${y}m-6 0h12`} stroke="#15353c" />
          {label(46, 56 + gap / 2, "h")}
        </>
      )}
      {label(260, 33, mode === 0 ? "Package" : "Die")}
      {label(
        255,
        y + 31,
        ["PCB", "Substrate", "Glass RDL", "Si RDL", "Die", "Die"][mode],
      )}
    </svg>
  );
}
// The overview keeps the whole assembly in view even when the selected process removes a layer.
export function Overview({ index }: { index: number }) {
  const y =
    index < 4
      ? 101
      : index <= 8
        ? 78
        : index === 9
          ? 124
          : index === 10
            ? 67
            : index <= 13
              ? 48
              : 60;
  return (
    <svg
      viewBox="0 0 360 202"
      data-drawing="GX04"
      role="img"
      aria-label="완성 시험 구조, 붉은 표식이 현재 공정 위치"
    >
      <title>GX04 · Glass Interposer test vehicle</title>
      {b(40, 13, 120, 23, si)}
      {b(77, 32, 38, 9, cu)}
      {b(77, 41, 38, 4, ubm)}
      {b(82, 45, 28, 15, cu)}
      {b(82, 60, 28, 9, tin)}
      {b(24, 69, 202, 17, film)}
      {b(74, 69, 38, 4, ubm)}
      {b(74, 73, 122, 9, cu)}
      {b(171, 82, 25, 4, cu)}
      {b(24, 86, 202, 30, glass)}
      {b(171, 86, 25, 30, cu)}
      {b(24, 116, 202, 17, film)}
      {b(171, 116, 25, 12, cu)}
      {b(128, 120, 59, 8, cu)}
      {b(128, 128, 31, 5, cu)}
      {b(128, 133, 31, 10, tin)}
      {b(24, 143, 202, 25, "#7D8D61")}
      {b(128, 143, 31, 5, cu)}
      {label(284, 28, "Die")}
      {label(284, 55, "Pillar + cap")}
      {label(284, 80, "A · RDL")}
      {label(284, 105, "Glass / TGV")}
      {label(284, 129, "B · RDL")}
      {label(284, 160, "Substrate")}
      {label(178, 192, "GX04 · Rev 1 · Not to scale")}
      <circle
        cx={index < 4 ? 184 : index <= 8 ? 144 : index === 9 ? 164 : 96}
        cy={y}
        r="11"
        fill="none"
        stroke={red}
        strokeWidth="3"
      />
    </svg>
  );
}
