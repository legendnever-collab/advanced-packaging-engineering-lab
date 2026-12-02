export const sources = {
 book: ['B. Appelt · Advanced Substrates', 'Lu & Wong (eds.), Materials for Advanced Packaging, Ch. 7. 인쇄 p. 244의 기판 분류, p. 248의 CCL·PTH·Blind via, p. 259의 방향별 열팽창과 OSP를 확인했다. 당시 제품 치수는 설계 목표로 옮기지 않았다.', 'https://link.springer.com/book/10.1007/978-0-387-78219-5'],
 underfill: ['Materials for Advanced Packaging · Flip-Chip Underfill', 'Ch. 9, 인쇄 p. 308. Si와 Organic substrate의 열팽창 차이 및 Underfill 하중 분담 원리를 적용했다.', 'https://link.springer.com/book/10.1007/978-0-387-78219-5'],
 amkor: ['Amkor · Flip Chip BGA Package', 'Bare die FCBGA cross section과 조립 설명. Die attach와 Board attach의 상대 위치를 확인했다.', 'https://amkor.com/packaging/laminate/fcbga/'],
 tsmc: ['TSMC · CoWoS', 'CoWoS-S, -R, -L의 공개 설명과 단면. 재료와 국부 Si의 범위를 확인했다. 강의 그림은 기능별 대표 구조다.', 'https://3dfabric.tsmc.com/english/dedicatedFoundry/technology/cowos.htm'],
 bridge: ['Intel Foundry · EMIB Technology Brief', 'pp. 1–2, Figs. 1–2. Classic EMIB의 국부 Bridge와 수직 연결 기능을 추가한 EMIB-T를 구분한다.', 'https://www.intel.com/content/dam/www/central-libraries/us/en/documents/2025-07/emib-product-brief.pdf'],
 ecss: ['ECSS-Q-ST-70-12C · PCB design', '2014판 §11.3, Fig. 11-1의 Stacked와 Staggered 기하를 참고했다. 우주용 제품 승인 기준은 이 예시에 적용하지 않았다.', 'https://ecss.nl/wp-content/uploads/standards/ecss-q/ECSS-Q-ST-70-12C14July2014.pdf'],
 glickman: ['M. Yu et al. · SLP+', 'IPC 기술 발표, Fig. 3의 mSAP 공정도. 얇은 Foil, Via metallization, Pattern plating과 기저 Cu 제거의 순서를 확인했다.', 'https://www.electronics.org/system/files/technical_resource/E41%26S11_02%20-%20Michael%20Glickman.pdf'],
 tsv: ['Microsystems & Nanoengineering · Ultra-deep TSV', 'Fig. 6a와 본문. DRIE, Liner, Barrier/Seed, Cu, 후면 노출의 기능을 확인했다. 논문은 PI/Ni와 환형 Cu를 쓴 사례다. 강의는 별도로 표시한 Filled via 모식도다.', 'https://doi.org/10.1038/s41378-024-00713-5'],
 filled: ['Dielectric liner reliability in via-middle TSVs', '공개 초록의 Liner, Barrier, Seed, Cu fill, CMP 순서. 이 실험의 치수와 재료값은 사용하지 않았다.', 'https://www.sciencedirect.com/science/article/pii/S016793171630034X'],
 tgv: ['Process Integration and Reliability Challenges of Through-Glass Vias', '§§2–3 및 Metallization·Filling 논의. Hole formation, Wall coverage, Cu filling의 상호 의존성을 확인했다.', 'https://www.mdpi.com/2072-666X/17/6/720'],
 glass: ['Glass Substrate Technologies · Review', '§2.1의 TGV와 Glass substrate 배선. 대표 구조의 연결 관계를 설명하며 Glass grade에 따른 수치 차이는 일반화하지 않았다.', 'https://www.mdpi.com/2674-0729/4/3/37'],
 ltcc: ['KYOCERA · LTCC Packages / Substrates', 'Glass를 섞은 세라믹과 등급별 Co-fired conductor 표. 이 페이지가 공개한 LTCC 기판 범위에서만 설명한다.', 'https://global.kyocera.com/prdct/semicon/search_material/detail/ltcc.html'],
 finish: ['IPC-4556 · ENEPIG', '공개 Scope와 목차만 확인했다. Soldering, Wire bonding 적용 범위만 인용하며 두께·합격 수치는 제시하지 않는다.', 'https://www.ipc.org/TOC/IPC-4556.pdf'],
 enig: ['Uyemura · ENIG, IPC-4552 Rev A FAQ', 'ENIG의 Ni 부식과 공정 관리에 관한 공급사 설명. 로트의 부식 여부나 특정 제품 승인으로 확대하지 않는다.', 'https://www.uyemura.com/images/pcb-finishes/faqs.html']
} as const;
