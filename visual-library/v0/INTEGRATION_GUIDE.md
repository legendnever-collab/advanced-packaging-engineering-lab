# Application integration · 0.1.0

Pack을 별도 정적 폴더에 놓고 ASSET_MANIFEST.json에서 assetId로 경로를 얻는다. 경로는 Pack root 상대 경로이다. UI는 State ID를 저장한다. B005-06은 Exposure and development, B005-07은 Cu electroplating이다.

```tsx
const asset = manifest.assets.find(a => a.assetId === 'B005')!;
const step = asset.states.find(s => s.stateId === 'B005-07')!;
<object type="image/svg+xml" data={base + '/' + step.svgPath}
  aria-label={step.title} onLoad={e => {
    const doc = e.currentTarget.contentDocument;
    doc?.querySelectorAll<SVGGElement>('[data-material="cu"]').forEach(group => {
      group.style.stroke = '#143c4b';
      group.style.strokeWidth = '3';
    });
  }} />
```

동일 Origin object의 내부 Document에서 Element ID나 data-material을 선택한다. 정적인 img 표시에는 내부 DOM 접근이 필요 없다. 개별 g ID는 해당 Revision 내 정밀 선택에 사용한다.

**React 연결** — preview/catalog.js와 templates/apel.js를 순서대로 로드하고 preview/style.css와 TypeScript 선언 templates/apel.d.ts를 포함한다. 스타일을 격리할 때는 각 Template의 index.html을 iframe으로 연다.

```tsx
import { useEffect, useRef } from 'react';

function ProcessPlayer({ assetId }: { assetId: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!host.current) return;
    const view = window.APEL.mount(host.current, 'T002', assetId);
    return () => view.destroy();
  }, [assetId]);
  return <div ref={host} />;
}
```

T001은 FC-BGA A003 기준 Stack-up을 탐색한다. T002는 process sequence, T005는 E001–E005를 지원한다. T003은 입구 직경 D, 깊이 H, 수직축 기준 각 θ에 대해 출구 D−2H tanθ, AR=H/D를 계산한다. 법선 Seed 두께 t를 적용한 횡방향 감소량은 각 벽 t/cosθ이다. T004는 같은 직경의 인접 Pillar와 Cap의 단순 단면이며 Edge clearance=pitch−diameter이다.

**교체와 버전** — Master SVG, State SVG, PNG, Metadata 및 내장 catalog를 한 Revision으로 갱신한다. 기존 Asset·State ID를 유지하고 의미 변경 또는 폐기에는 Migration table을 추가한다. M0에서 실제 Loader를 연결하는 작업은 후속 통합 단계이다.
