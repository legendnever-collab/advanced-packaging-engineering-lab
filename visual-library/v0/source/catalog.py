# id • title • ordered views • engineering interpretation • source keys
rows="""A001|Multilayer PCB|Laminated section|PTH는 외층 사이를 관통한다. Blind via는 한 외층에서 내층에 닿고 Buried via의 양 끝은 적층 뒤 기판 내부에 위치한다.|M8
A002|HDI PCB|First build-up / Second build-up / Third build-up|왼쪽은 채운 Microvia 위에 다음 Via를 정렬한다. 오른쪽은 Landing pad에서 옆으로 배선해 다음 Via를 연결한다. 각 상태는 적층·개구·도금을 묶은 단면이다.|M7 PCB
A003|FC-BGA Package|Die to board interface|Die 아래 Bump가 ABF 배선에 접속한다. Underfill은 Die와 기판 사이를 채우며 BGA는 Board 접속을 맡는다. 기판 내부에서 단면 밖으로 나가는 배선은 생략했다.|F M7
A004|2.5D Silicon Interposer Package|Logic and HBM|Logic과 HBM이 Microbump로 공통 Interposer에 접속한다. 절연된 TSV가 상부 배선을 하부 Package substrate로 인출한다. HBM 내부 배선은 생략했다.|F G
A005|Glass Interposer Package|Separate interposer|유리 양면 RDL을 TGV로 연결한다. 하부 Bump에서 별도 Package substrate로 넘어가는 계면을 확인한다.|G F
A006|Glass Core Substrate|Core within substrate|Glass는 Package substrate 자체의 Core이다. 양면 Organic build-up과 TGV가 Die와 BGA 사이를 연결한다. A005와 하부 접속 계면을 비교한다.|G M7
B001|Copper Clad Laminate|Reinforced core|양면 Cu foil 사이에 Glass fiber와 Resin 복합재가 있다. 단면의 타원은 섬유 다발이며 직조 방향과 함량은 단순화했다.|M8
B002|Vacuum Lamination|Vacuum lay-up / Heat and press / Cure|진공에서 적층한 Film이 열·압력에 의해 Cu 단차 사이로 흐른다. 가교가 진행되면 흐름이 제한된다. 온도와 압력의 적용 구간은 겹칠 수 있다.|M7
B003|Laser Microvia Formation|Irradiation / Partial ablation / Target exposure|Dielectric을 국부 제거해 Cu pad를 노출한다. Taper와 바닥 잔사는 재료 및 조사 조건에 의존하며 과도한 조사는 Target을 손상시킬 수 있다.|PCB M7
B004|Desmear and Surface Treatment|Before desmear / Cleaning / Conditioned surface|잔사를 제거해야 후속 금속이 Pad와 접촉한다. 표면 조화량은 수지와 후속 Seed 방식에 따라 달라진다.|M7 PCB
B005|SAP Process Sequence|Dielectric preparation / Via formation / Desmear / Seed formation / Photoresist lamination / Exposure and development / Cu electroplating / Resist stripping / Seed etching / Final copper pattern|연속 Seed가 도금 전류 경로를 제공한다. Resist 개구에서 Cu를 성장시킨 뒤 Resist와 노출 Seed를 차례로 제거해 회로를 분리한다. 마지막은 완성 단면 확인이다.|M7 PCB
B006|Subtractive vs SAP vs mSAP|Starting conductor / Pattern definition / Isolated traces|왼쪽은 Resist가 보호하는 Foil을 남긴다. 가운데는 얇은 Seed, 오른쪽은 얇은 Cu foil에서 도금을 시작한다. 제거할 Cu가 두꺼우면 측면 식각 관리 부담이 커진다. 경사는 정성 예시다.|MS M8
C001|Glass Material and Surface Preparation|Incoming inspection|세정 전후 Particle과 고정된 Pit를 구분하고 Edge chip을 확인한다. TTV는 지정 영역에서 최대 두께와 최소 두께의 차이다. Roughness는 국부 표면 성분으로 따로 계측한다.|TTV G
C002|Laser Direct Ablation for TGV|Irradiation / Blind cavity / Breakthrough|조사 중 Glass가 직접 제거된다. Rim 재응고물과 열영향부가 생길 수 있으며 정도는 Pulse와 재료에 의존한다.|TGV
C003|Laser Modification and Selective Etching|Write modification / Latent track / Selective etching|Laser가 내부에 변성 경로를 기록한다. Track은 아직 고체이며 Etchant가 이를 우선 제거하면 관통공이 열린다.|TGV
C004|TGV Seed Layer Formation|PVD adhesion and seed / Electroless Cu / Coverage defect|앞의 두 단면은 대안 경로다. PVD는 입사 방향과 Shadowing, 무전해 경로는 표면 활성화 및 용액 접근의 영향을 받는다. 세 번째는 국부 피복 누락이다.|G TGV
C005|TGV Copper Electroplating|Seeded cathode / Conformal plating / Fully filled via|용해성 Cu 양극을 사용한 예다. 음극 Seed에서 Cu 이온이 환원된다. Conformal은 중공을 남기며 Full fill은 별도 충전 목표다. 첨가제와 전류 조건이 성장 전면에 영향을 준다.|TGV
C006|Double-sided RDL Process|Dielectric lamination / Via opening / Seed formation / Lithography / Cu plating / Strip and seed etch / Additional build-up|TGV 단부를 노출하고 Seed와 Resist를 이용해 배선을 형성한다. 다음 층의 Via는 앞 층의 RDL에 착지한다. 상하 단면은 접속 구조를 비교하기 위한 대칭 예시다.|G M7
C007|Silicon TSV vs Glass TGV|Insulated Si TSV / Glass TGV|Si의 대표 Cu TSV는 DRIE로 형성하고 절연 Liner와 확산 Barrier를 사용한다. Glass는 자체 절연성이 있으나 접착층이나 Barrier가 필요할 수 있다. C002·C003은 서로 다른 Glass 개구 경로다.|G TGV F
D001|Under Bump Metallization|Functional metal stack|Passivation opening에서 접착층·확산 방지층·젖음층을 Pad에 연결한다. 단일 금속이 여러 역할을 맡을 수 있어 실제 층 수는 Stack에 의존한다.|BUMP MAT
D002|C4 Solder Bump Formation|UBM and seed / Resist pattern / Solder plating / Resist stripping / Field metal removal / Reflow|개구에 Solder를 도금하고 Field metal을 제거한 뒤 Reflow한다. Ball loading 등 다른 경로도 존재한다.|BUMP IMAPS
D003|Cu Pillar Bump Formation|UBM and seed / Thick resist / Cu electroplating / Solder cap / Resist stripping / Seed etching / Reflow|Resist가 Pillar의 폭을 제한하고 도금량이 높이에 영향을 준다. Reflow에서는 Solder cap 형상이 변한다. 식각 선택비는 UBM Stack에 의존한다.|IMAPS BUMP
D004|Substrate Solder on Pad|Finished pad / Solder deposit / Reflowed SOP|Substrate pad의 Finish 위에 Solder를 공급하고 Reflow한다. 높이는 Finish 면에서 정점까지 측정한다. 공급량과 젖음 면적이 함께 형상에 영향을 준다.|PRINT
D005|Microbump Thermocompression Bonding|Alignment / First contact / Heat and compression / Capillary underfill|Head가 정렬된 Bump에 하중과 열을 가해 접합한다. Cu와 Solder 계면에 IMC가 성장한다. 접합 후 Capillary underfill 경로를 택했으며 NCF 선적용 경로도 있다.|TCB MAT
D006|Hybrid Bonding|Before CMP / Planarized surfaces / Surface activation / Alignment / Dielectric prebond / Cu-Cu anneal|CMP로 표면과 Cu recess를 제어한다. 활성화·정렬 후 유전체를 먼저 접합하고 열처리로 Cu 접촉을 완성하는 대표 경로다. 접합면에 용융 Solder가 없다.|HB
E001|TGV Copper Void and Seam|Normal fill / Seed discontinuity / Premature closure / Internal void / Center seam|Seed 불연속, 젖음 부족, 입구 조기 폐쇄가 후보 원인이다. CT로 공동을 찾고 연마 단면 또는 FIB로 벽면과 Seam을 확인한다. 도금 중단 시편을 비교하면 성장 이력을 좁힐 수 있다.|TGV
E002|Glass Microcrack|Intact glass / Laser-associated flaw / Edge crack / Via-wall propagation|Laser 가공, 절단·취급, Cu와 Glass의 CTE 차이가 후보 원인이다. 투과 광학 검사로 기점을 찾고 열사이클 전후 동일 위치를 비교한 뒤 단면으로 깊이를 확인한다.|TGV
E003|Delamination|Intact interface / Adhesion loss / Moisture-assisted separation / Thermomechanical shear|접착력 저하, 수분과 열기계 전단이 계면 분리에 기여할 수 있다. C-SAM 반사 이상을 단면과 대조하고 흡습·열이력별 대조군으로 가설을 검토한다.|MAT FA
E004|Package Warpage|Symmetric reference / Cu imbalance / Concave / Convex|Cu 분포 비대칭, CTE 차이와 경화 수축은 굽힘의 후보 원인이다. 윗면 중앙이 내려가거나 올라간다. 온도별 Shadow moiré 또는 높이 지도와 Stack-up 실측을 대조한다.|WARP FA
E005|Bump Failure Mechanisms|Nominal joints / Open / Bridging / Non-wetting / Coplanarity failure / IMC fracture / Solder fatigue crack|Open·Short를 전기적으로 확인한다. X-ray로 Bridge, 높이 계측으로 Coplanarity를 평가한다. 젖음과 IMC 및 피로 균열은 단면·SEM과 열이력을 대조한다.|FA MAT"""
refs={
'F':['Advanced Packaging Fundamentals for Semiconductor Engineers (2025)','PDF pp. 7–10, Package types and Advanced-package components',''],
'M7':['Lu & Wong, Materials for Advanced Packaging (2009)','Ch. 7, PDF pp. 263, 274, organic build-up and SAP',''],
'M8':['Materials for Advanced Packaging','Ch. 8, PDF p. 296, Cu foil and PCB',''],
'MAT':['Materials for Advanced Packaging','Ch. 5 solder; Ch. 9 underfills, PDF p. 323 interfacial separation',''],
'WARP':['Materials for Advanced Packaging','PDF p. 204, thermal cycling and warpage',''],
'G':['A Review of Glass Substrate Technologies','§2 TGV, metallization and RDL','https://www.mdpi.com/2674-0729/4/3/37'],
'TGV':['Process Integration and Reliability Challenges of Through-Glass Vias for Glass-Based Advanced Packaging','Via formation, seed, Cu filling and defects','https://www.mdpi.com/2072-666X/17/6/720'],
'PCB':['Microvia Process Guidelines','Laser drilling, desmear and Cu filling','https://escies.org/download/webDocumentFile?id=68305'],
'MS':['Yu et al., SLP+, IPC','Modified semi-additive process flow','https://www.ipc.org/system/files/technical_resource/E41%26S11_02%20-%20Michael%20Glickman.pdf'],
'IMAPS':['DuPont, IMAPS 2016','Process Flow and Design Goals, resist strip, seed etch, reflow','https://www.dupont.com/content/dam/electronics/amer/us/en/electronics/public/documents/en/888-00027.pdf'],
'BUMP':['Amkor Wafer Bumping Services','Bumping metallurgy and process routes','https://amkor.com/cn/wp-content/uploads/2018/02/Wafer_Bumping_SS15.pdf'],
'PRINT':['NXP AN11761 Flip chip die','§4.1 stencil printing of solder paste; deposition principle','https://www.nxp.com/docs/en/application-note/AN11761.pdf'],
'TCB':['NASA NEPP, Heterogeneous Integration Packaging Technologies','Microbump assembly process; TCB and CUF','https://nepp.nasa.gov/docs/etw/2023/13-JUN-TUE/1605_Suh_CL23-3179.pdf'],
'HB':['Newport, Hybrid Bonding White Paper','Bond layer preparation, activation and annealing','https://www.newport.com/medias/sys_master/npresources/he9/h62/9958506987550/DS-092401%20Hybrid%20Bonding%20White%20Paper/DS-092401-Hybrid-Bonding-White-Paper.pdf'],
'FA':['Failure Modes in Wire Bonded and Flip Chip Packages','Flip chip assembly and failure analysis','https://www.ipc.org/system/files/technical_resource/E2%26S09_03.pdf'],
'TTV':['SEMI Compilation of Terms','total thickness variation','https://www.semi.org/sites/semi.org/files/2024-07/CompilationTerms0624.pdf']}
# Per-state failure evidence. Each entry links one observation to a discriminating check.
diagnosis={
'E001':[
('연속 충전 단면','기준 시편','연마 단면과 연속 저항을 기록한다.'),
('벽면 도금이 국부적으로 비어 있다.','초기 피복 누락 또는 국부 박리','도금 전 Seed 단면과 FIB 단면을 같은 깊이에서 비교한다.'),
('입구 안쪽에 공동이 갇혀 있다.','입구 근처 우선 성장 또는 수송 제한','도금 중단 시편의 입구와 중앙 성장 두께를 비교한다.'),
('Cu 내부에 독립된 공동이 있다.','기포 포획, 젖음 부족 또는 조기 폐쇄','CT의 공동 위치를 단면과 대조한다.'),
('중앙에 가는 합류선이 보인다.','성장 전면 합류 시 접합 불완전 가능성','서로 다른 절단 방향에서 고배율 단면을 확인한다.')],
'E002':[
('Glass에 가시적 균열이 없는 기준 단면','기준 시편','열사이클 전 동일 위치 이미지를 기록한다.'),
('입구 Rim 인근에 균열이 있다.','Laser 가공 손상 또는 후속 열하중','가공 직후·열처리 후 동일 Rim을 비교한다.'),
('절단면에서 안쪽으로 균열이 이어진다.','Singulation 또는 취급 충격','Edge 현미경 관찰과 절단 방향을 비교한다.'),
('Cu 인접 Glass에서 균열이 연장된다.','잔류 응력 또는 열팽창 차이','열사이클 전후 동일 Via를 추적하고 단면 기점을 확인한다.')],
'E003':[
('밀착된 계면','기준 시편','C-SAM 기준 반사를 기록한다.'),
('금속 인접 계면에서 분리가 보인다.','오염 또는 접착력 저하','파단면 조성 및 표면 전처리 대조군을 비교한다.'),
('흡습 이력 후 계면 분리가 보인다.','수분과 열이력의 복합 영향','건조·흡습 대조군의 C-SAM과 단면을 대조한다.'),
('열이력 후 계면 분리가 보인다.','층간 전단 또는 잔류 응력','온도 이력별 분리 위치와 CTE 조합을 비교한다.')],
'E004':[
('상하 Cu가 대칭인 기준 단면','기준 적층 예시','온도별 평면 높이 지도를 기록한다.'),
('양면 Cu 면적이 다르다.','Cu 분포 및 층 두께 비대칭','실제 Cu density와 적층 두께를 계측한다.'),
('윗면 중앙이 낮다.','CTE 차이 또는 경화 수축의 조합','지지 조건과 온도를 고정해 Shadow moiré를 비교한다.'),
('윗면 중앙이 높다.','재료 조합과 잔류 응력의 반대 굽힘 모멘트','가열·냉각 중 곡률의 부호와 이력 차이를 확인한다.')],
'E005':[
('인접 접합부가 분리돼 있고 상하 Pad가 연결된다.','기준 시편','기준 도통 저항과 단면을 기록한다.'),
('Pad와 Solder 사이 간극이 있다.','높이 부족, 변형 또는 접촉 하중 부족','도통 불량 위치를 단면 간극과 대조한다.'),
('인접 Joint 사이에 Solder가 연결된다.','과잉 Solder 또는 정렬 오차','인접 Net 간 저항 및 X-ray 투영을 확인한다.'),
('Solder 접촉 면적이 좁다.','산화, 오염, 열이력 부족','단면 젖음 면적과 표면 분석 결과를 비교한다.'),
('한 Joint만 상대 Pad에 닿지 않는다.','Bump 높이 분산 또는 기판 변형','접합 전 높이 분포와 불량 위치를 비교한다.'),
('IMC 영역을 따라 균열이 보인다.','계면 취약화 또는 과하중','파단면 SEM·EDS로 기점과 IMC를 확인한다.'),
('Solder 내부에 균열이 보인다.','반복 열기계 변형 또는 기계 하중','열사이클별 저항과 단면 균열 길이를 비교한다.')]}
