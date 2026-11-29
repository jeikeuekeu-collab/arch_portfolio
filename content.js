/* 다이어리 페이지 내용. 문장은 발표 PPT(ORBIT)와 최종 패널(공존의 풍경화) 원문 그대로. */
const O='img/orbit/',C='img/coex/';
const fig=(src,alt,cls='',style='')=>`<figure class="fig ${cls}" style="${style}" data-full="${src}"><img src="${src}" alt="${alt}" loading="lazy"></figure>`;
const P=(sec,title,date,body,extra='')=>({sec,html:`<div class="pg ${extra}"><div class="head"><b>${title}</b><span class="hand">${date}</span></div><div class="body">${body}</div><div class="foot"><span>${sec==='orbit'?'ORBIT':sec==='coex'?'LANDSCAPE OF COEXISTENCE':''}</span><span class="pnum"></span></div></div>`});
const OD='2025 . FALL',CD='2026 . FALL';

const PAGES=[];
const add=(...p)=>PAGES.push(...p);

/* ---------- 표지 ---------- */
add({sec:'cover',hard:true,html:`<div class="pg leather">
<div class="stitch"></div>
<div class="emb"><span class="hand">architecture diary</span><b>ARCHI<br>DIARY</b><i>2025 – 26</i></div>
<div class="owner">신구대학교 건축학과 · 유시윤</div>
<div class="band"></div>
<div class="flap"><div class="stitch"></div><svg class="studs" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="stud" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#c9ccd1"/><stop offset="1" stop-color="#5d6168"/></radialGradient></defs><circle cx="60.0" cy="60.0" r="4.2" fill="url(#stud)"/><circle cx="75.0" cy="60.0" r="5.7" fill="url(#stud)"/><circle cx="67.5" cy="73.0" r="5.7" fill="url(#stud)"/><circle cx="52.5" cy="73.0" r="5.7" fill="url(#stud)"/><circle cx="45.0" cy="60.0" r="5.7" fill="url(#stud)"/><circle cx="52.5" cy="47.0" r="5.7" fill="url(#stud)"/><circle cx="67.5" cy="47.0" r="5.7" fill="url(#stud)"/><circle cx="89.0" cy="67.7" r="6.3" fill="url(#stud)"/><circle cx="81.3" cy="81.2" r="6.3" fill="url(#stud)"/><circle cx="67.8" cy="89.0" r="6.3" fill="url(#stud)"/><circle cx="52.3" cy="89.0" r="6.3" fill="url(#stud)"/><circle cx="38.8" cy="81.3" r="6.3" fill="url(#stud)"/><circle cx="31.0" cy="67.8" r="6.3" fill="url(#stud)"/><circle cx="31.0" cy="52.3" r="6.3" fill="url(#stud)"/><circle cx="38.7" cy="38.8" r="6.3" fill="url(#stud)"/><circle cx="52.2" cy="31.0" r="6.3" fill="url(#stud)"/><circle cx="67.7" cy="31.0" r="6.3" fill="url(#stud)"/><circle cx="81.2" cy="38.7" r="6.3" fill="url(#stud)"/><circle cx="89.0" cy="52.2" r="6.3" fill="url(#stud)"/><circle cx="105.0" cy="60.0" r="6.8" fill="url(#stud)"/><circle cx="102.3" cy="75.4" r="6.8" fill="url(#stud)"/><circle cx="94.5" cy="88.9" r="6.8" fill="url(#stud)"/><circle cx="82.5" cy="99.0" r="6.8" fill="url(#stud)"/><circle cx="67.8" cy="104.3" r="6.8" fill="url(#stud)"/><circle cx="52.2" cy="104.3" r="6.8" fill="url(#stud)"/><circle cx="37.5" cy="99.0" r="6.8" fill="url(#stud)"/><circle cx="25.5" cy="88.9" r="6.8" fill="url(#stud)"/><circle cx="17.7" cy="75.4" r="6.8" fill="url(#stud)"/><circle cx="15.0" cy="60.0" r="6.8" fill="url(#stud)"/><circle cx="17.7" cy="44.6" r="6.8" fill="url(#stud)"/><circle cx="25.5" cy="31.1" r="6.8" fill="url(#stud)"/><circle cx="37.5" cy="21.0" r="6.8" fill="url(#stud)"/><circle cx="52.2" cy="15.7" r="6.8" fill="url(#stud)"/><circle cx="67.8" cy="15.7" r="6.8" fill="url(#stud)"/><circle cx="82.5" cy="21.0" r="6.8" fill="url(#stud)"/><circle cx="94.5" cy="31.1" r="6.8" fill="url(#stud)"/><circle cx="102.3" cy="44.6" r="6.8" fill="url(#stud)"/></svg></div>
<svg class="charm" viewBox="0 0 220 330" aria-hidden="true"><defs>
<linearGradient id="slv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f5f7"/><stop offset=".5" stop-color="#a9adb4"/><stop offset="1" stop-color="#e3e5e8"/></linearGradient>
<radialGradient id="riv" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#7b8088"/></radialGradient></defs>
<path d="M70 0 C 66 30, 74 56, 80 78" stroke="url(#slv)" stroke-width="3.4" stroke-dasharray="0.1 5.2" stroke-linecap="round" fill="none"/>
<circle cx="82" cy="96" r="17" fill="none" stroke="url(#slv)" stroke-width="7"/>
<g transform="translate(96 168) rotate(-14)">
<path d="M0-62 L17-21 L60-19 L26 8 L38 50 L0 26 L-38 50 L-26 8 L-60-19 L-17-21Z" fill="#1d1b20" stroke="#0a090b" stroke-width="2"/>
<path d="M0-62 L17-21 L60-19 L26 8 L38 50 L0 26 L-38 50 L-26 8 L-60-19 L-17-21Z" fill="none" stroke="#4a464e" stroke-width="1" stroke-dasharray="3 3" transform="scale(.86)"/>
<circle cy="-44" r="5" fill="url(#riv)"/><circle cx="42" cy="-14" r="4" fill="url(#riv)"/><circle cx="-42" cy="-14" r="4" fill="url(#riv)"/><circle cx="26" cy="36" r="4" fill="url(#riv)"/><circle cx="-26" cy="36" r="4" fill="url(#riv)"/>
<text y="4" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="700" font-size="11" letter-spacing=".5" fill="#e9e6df" transform="rotate(-8)">YOO SIYOON</text></g>
<path d="M88 214 v18" stroke="url(#slv)" stroke-width="2.4"/><circle cx="88" cy="236" r="4" fill="none" stroke="url(#slv)" stroke-width="2"/>
<path d="M76 246 h24 v-10 l-12 -10 l-12 10z M76 246 v22 h24 v-22" fill="url(#slv)" stroke="#8a8e95" stroke-width="1"/><rect x="85" y="255" width="6" height="13" fill="#6f737a"/>
<path d="M128 206 v26" stroke="url(#slv)" stroke-width="2.4"/><circle cx="128" cy="236" r="4" fill="none" stroke="url(#slv)" stroke-width="2"/>
<path d="M128 242 l5 11 l12 1 l-9 8 l3 12 l-11-6 l-11 6 l3-12 l-9-8 l12-1z" fill="url(#slv)" stroke="#8a8e95" stroke-width="1"/><circle cx="128" cy="258" r="2.2" fill="#A32857"/></svg>
</div>`});

/* ---------- 목차 ---------- */
add({sec:'index',html:`<div class="pg"><div class="head"><b>THIS DIARY BELONGS TO</b><span class="hand">since 2025</span></div><div class="body" style="justify-content:center;gap:22px">
<div class="hand" style="font-size:40px;color:var(--red)">유시윤</div>
<dl class="kv"><dt>학교</dt><dd>신구대학교 건축학과</dd><dt>학번</dt><dd>2025135027</dd><dt>작품</dt><dd>ORBIT · LANDSCAPE OF COEXISTENCE</dd></dl>
<p class="note">"공존하기 때문에 발생하는 문제를 공간으로 해결할 수 있는가?" — 서로 다른 사람들이 부딪히지 않고 함께 사는 방법을 공간으로 고민하는 신구대학교 건축학과 유시윤의 포트폴리오입니다.</p>
<p class="xs">오른쪽 인덱스 탭을 누르면 그 장으로 넘어가요. 페이지를 누르거나 ← → 키로도 넘길 수 있어요. 사진은 누르면 크게 보여요.</p>
</div><div class="foot"><span></span><span class="pnum"></span></div></div>`});
add({sec:'index',html:`<div class="pg"><div class="head"><b>CONTENTS</b><span class="hand">목차</span></div><div class="body"><ul class="toc" id="toc"></ul></div><div class="foot"><span></span><span class="pnum"></span></div></div>`});

/* ---------- 01 ORBIT ---------- */
add({sec:'orbit',divider:true,html:`<div class="pg divider" style="--sc:var(--red)"><div class="num">01</div><div><h2>ORBIT<small>Centripetal Force of Coexistence · 공존의 구심력</small></h2><p class="meta" style="margin-top:18px">Residential · 2025.Fall · 1학년 2학기</p></div></div>`});
add({sec:'orbit',toc:'ORBIT — 표지',html:`<div class="pg bleed" style="--sc:var(--red)">${fig(O+'00_cover_render.jpg','ORBIT 커버 렌더','cover')}<div class="over"><h2>ORBIT : Centripetal Force of Coexistence<small>서로 다른 시간을 사는 30대 비혈연 4인을 위한 공동주택. 원형 선큰 거실(CORE)로 모으고, 1.4m 순환 복도(LOOP)로 돌게 하고, 아트리움(NEXUS)으로 시선을 잇는다.</small></h2></div></div>`});
add(P('orbit','01 SITE CONDITION · 대지 현황',OD,`${fig(O+'01_site_aerial.jpg','대지 항공사진','tape','height:250px')}
<h3>SITE OVERVIEW (대지 개요)</h3><dl class="kv"><dt>Location</dt><dd>경기도 성남시 수정구 창곡동 591번지</dd><dt>Area</dt><dd>286.30 ㎡</dd><dt>Zoning</dt><dd>제1종 전용주거지역</dd><dt>Scale</dt><dd>건폐율 50%, 용적률 100%</dd></dl>
<h3>URBAN CONTEXT (도시적 맥락)</h3><ul class="sm"><li><b>The Urban Link (도시적 연결):</b> 북측의 공원과 남서측의 상업지구 사이에 위치하여, 주거의 쾌적함과 도시의 활력을 잇는 가교 역할.</li><li><b>Infrastructure (인프라):</b> 단지 내 보행로는 공원 산책로와 연결되며, 인접한 남위례역을 통해 도심 접근성이 우수한 교통의 교차점.</li><li><b>Balance (균형):</b> 자연의 여유와 도시의 편의가 공존하는 입지적 특성을 반영하여, 외부와 소통 가능한 주거 환경을 제안함.</li></ul>`));
PAGES[PAGES.length-1].toc='대지 현황';
add(Object.assign(P('orbit','02 SITE ANALYSIS · 대지 분석',OD,`${fig(O+'02_site_analysis_map.jpg','대지 분석 지도','tape','height:270px')}
<h3>KEY ISSUES (현황 분석)</h3><ul class="sm"><li><b>The Dilemma (딜레마):</b> 대지의 유일하게 트인 면인 도로변은 개방감을 줄 수 있는 장점이지만, 동시에 행인들의 시선에 노출되어 프라이버시 침해가 우려됨.</li><li><b>Openness vs. Privacy (개방감과 사생활의 충돌):</b> 2층 서재에서는 밖을 내다보고 싶지만, 밖에서는 안이 보이지 않아야 하는 모순적인 조건이 필요함.</li></ul>
<h3>DESIGN STRATEGY (해결 전략)</h3><ul class="sm"><li><b>Brick Screen (벽돌 스크린):</b> 완전히 막힌 벽 대신, 구멍이 뚫린 영롱쌓기를 도로변에 설치함.</li><li><b>Visual Filtering (시선 필터링):</b> 안에서는 밖이 보이고, 밖에서는 안이 안 보이는 시각적 필터를 만들어 개방감과 프라이버시를 동시에 해결.</li></ul>`),{toc:'대지 분석'}));
add(Object.assign(P('orbit','03 USER SCENARIO · Who They Are',OD,`${fig(O+'03_user_persona.jpg','사용자 페르소나','','height:200px')}
<p><span class="chip">#고등학교 동창생</span><span class="chip">#비혼주의</span></p>
<table><tr><th>구성원</th><th>직업</th><th>성향</th><th>요구</th></tr>
<tr><td>A · 30</td><td>인문학 계열 대학원생</td><td>조용하고 은폐된 공간 선호. 하루의 대부분을 책상 앞에서 보내며 늦게 자고 늦게 일어남.</td><td>외부자극 차단 필요</td></tr>
<tr><td>B · 30</td><td>프리랜서 예술가</td><td>오픈/작업 중심 공간 선호. 불규칙적인 생활패턴, 잦은 밤 작업</td><td>도구 및 작업물 보관, 전시 공간 요구</td></tr>
<tr><td>C · 30</td><td>직장인</td><td>규칙적이고 정리정돈 된 선호. 아침 7시 출근, 밤 11시 취침</td><td>조용한 공간 선호. 책을 보관할 서재 요구</td></tr>
<tr><td>D · 30</td><td>플로리스트</td><td>빛, 바람, 자연이 있는 공간 선호. 새벽 출근 → 꽃시장, 오후에 여유있는 생활</td><td>자연과 가까운 생활 요구</td></tr></table>`),{toc:'사용자 시나리오'}));
add(P('orbit','03 USER SCENARIO · The Time Difference',OD,`${fig(O+'04_time_difference.jpg','생활 시간 차이','tape grow')}
<h3>The Conflict (12시간의 마찰)</h3><p class="sm">새벽 4시에 자는 사람과 4시 반에 일어나는 사람. 하루 중 12시간 이상 활동과 수면이 겹쳐 소음 및 동선 간섭이 발생함.</p>
<h3>Orbit Circulation (순환 궤도)</h3><p class="sm">물리적 거리를 확보하되 순환형 복도로 연결하여, 서로 다른 시간대를 사는 이들이 충돌 없이 공존하는 건축적 장치.</p>`));
add(Object.assign(P('orbit','MAIN CONCEPT · PROJECT CONCEPT : ORBIT',OD,`<h2 style="--sc:var(--red);font-size:34px;margin-top:20px">건축적 중력<small>타인을 묶는 보이지 않는 힘</small></h2>
<div style="display:grid;gap:18px;margin-top:20px">
<div><h3>1. The Definition</h3><p>오늘날의 가족은 혈연을 넘어 '관계의 지속성'으로 확장되고 있다. 본 프로젝트는 서로 다른 궤적을 그려온 30대 4인이 타인에서 우리가 되어가는 과정을 담는 건축적 그릇이다.</p></div>
<div><h3>2. The Solution</h3><p>우리는 이들이 지속 가능한 유대를 맺기 위해 필요한 것은 억지스러운 통합이 아니라, 서로를 강력하게 끌어당기는 구심점(Core)이라고 정의했다. 이 집은 단순한 거주 공간을 넘어, 흩어지려는 개인들을 안으로 당기는 건축적 중력 장치이다.</p></div>
<div><h3>3. The Strategy</h3><p class="note">[CORE]로 모으고, [LOOP]로 순환하며, [NEXUS]로 연결한다. 서로 다른 속도의 삶이 부딪히지 않고 공존하는 우주적 질서를 통해, 타인은 비로소 가족이 된다.</p></div></div>`),{toc:'메인 컨셉'}));
add(Object.assign(P('orbit','DESIGN STRATEGY : 3 ORBIT LOGICS',OD,[
 ['05_logic1_core.jpg','1 · CORE','Sunken Living','대지 중앙에 30cm 낮춘 원형 선큰 거실을 배치하여, 흩어진 개인들을 안쪽으로 끌어당기는 강력한 심리적 구심점을 형성한다.'],
 ['06_logic2_loop.jpg','2 · LOOP','1.4m Circulation Loop','직각의 개인방 사이를 연결하는 곡선형 순환 복도는, 서로 다른 시간대를 사는 거주자들이 좁은 복도에서 충돌 없이 유연하게 교차하는 조율 장치이다.'],
 ['07_logic3_nexus.jpg','3 · NEXUS','Void & Atrium','1층과 2층을 수직으로 관통하는 아트리움(Void)을 통해 시선이 끊임없이 교차하며, 물리적 거리는 두되 심리적 유대는 유지하는 느슨한 연대를 구축한다.']
].map(([i,a,b,d])=>`<div style="display:grid;grid-template-columns:190px 1fr;gap:14px;align-items:center">${fig(O+i,a,'','height:190px')}<div><h3 style="color:var(--red)">${a}</h3><p class="xs" style="margin-bottom:4px">${b}</p><p class="sm">${d}</p></div></div>`).join('')),{toc:'3 ORBIT LOGICS'}));
const tbl=(rows,tot)=>`<table><tr><th>구분</th><th>실 명칭</th><th class="n">면적(㎡)</th><th class="n">평수(약)</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="n">${r[2]}</td><td class="n">${r[3]}</td></tr>`).join('')}<tr class="tot"><td>합계</td><td>${tot[0]}</td><td class="n">${tot[1]}</td><td class="n">${tot[2]}</td></tr></table>`;
add(Object.assign(P('orbit','SPACE PROGRAM',OD,`<div class="g2" style="--sc:var(--red)"><div><h3>1F : Interaction Ground (교류)</h3><ul class="sm"><li>Public: 선큰 거실(18㎡), 주방/다이닝(15㎡)</li><li>Private: 방1, 방2 (활동적인 작업 공간)</li><li>Core: 가장 넓은 순환 복도(40㎡)가 모든 실을 연결</li></ul></div>
<div><h3>2F : Contemplation Gallery (사색)</h3><ul class="sm"><li>Private: 방3, 방4 (독립된 휴식 공간)</li><li>Library: 복도를 활용한 오픈 서재(16㎡)</li><li>Feature: 주거 기능에 집중된 정적인 조닝</li></ul></div></div>
<h3>1F 면적표</h3><div style="--sc:var(--red)">${tbl([['공용 공간','거실','18.09','5.5'],['공용 공간','주방 및 다이닝','14.90','4.5'],['침실','방 1','15.60','4.7'],['침실','방 2','14.42','4.4'],['서비스/기타','화장실','8.50','2.6'],['서비스/기타','다용도실','6.40','1.9'],['서비스/기타','창고','4.60','1.4'],['서비스/기타','보일러실','3.00','0.9'],['이동/진입','복도','39.60','12.0'],['이동/진입','계단실','6.82','2.1'],['이동/진입','현관','3.91','1.2']],['1F Total','135.84','41.1'])}</div>`),{toc:'스페이스 프로그램'}));
add(P('orbit','SPACE PROGRAM',OD,`<h3>2F 면적표</h3><div style="--sc:var(--red)">${tbl([['가족 공용','오픈 서재','15.60','4.7'],['침실','방 3','13.98','4.2'],['침실','방 4','12.95','3.9'],['서비스/기타','화장실','8.50','2.6'],['서비스/기타','창고','4.59','1.4'],['이동 동선','복도','27.00','8.2'],['이동 동선','계단실','6.82','2.1']],['2F Total','89.44','27.1'])}</div>
<div class="g2" style="margin-top:10px"><div><div class="xs">연면적 (1F + 2F)</div><div class="big" style="--sc:var(--red);font-size:46px">225.28<span style="font-size:20px"> ㎡</span></div></div><div><div class="xs">대지면적</div><div class="big" style="--sc:var(--ink);font-size:46px;opacity:.75">286.30<span style="font-size:20px"> ㎡</span></div></div></div>
<h3 style="margin-top:14px">ZONING : Active Orbit vs. Filtering Layer</h3>
<div><b class="sm">1F : ACTIVE ORBIT (동적 순환 궤도)</b><ul class="sm"><li>Loop Connection: 중앙의 선큰 거실(Core)을 원형 복도가 감싸고, 개별 실들이 이 궤도에 접속하는 구조</li><li>Interaction: 복도는 단순히 지나가는 통로가 아니라, 거실의 활동이 확장되고 각자의 동선이 빈번하게 섞이는 교류의 링(Ring) 역할</li></ul></div>
<div><b class="sm">2F : FILTERING LAYER</b><ul class="sm"><li>Buffer Zone: 2층의 복도의 일부는 오픈 서재로 기능하며, 공용 공간(Void)과 사적 공간(Room) 사이의 완충 지대 역할</li><li>Privacy: 1층과 달리, 2층의 궤도는 소음과 시선을 걸러내고 침실의 독립성을 보호하는 장치</li></ul></div>`));
add(Object.assign(P('orbit','MASS PROCESS',OD,`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px" class="grow">${[['08_mass1_core_generation.jpg','1. Core Generation'],['09_mass2_function_attachment.jpg','2. Function Attachment'],['10_mass3_orbit_connection.jpg','3. Orbit Connection'],['11_mass4_mass_unification.jpg','4. Mass Unification'],['12_mass5_visual_filtering.jpg','5. Visual Filtering']].map(([i,t],k)=>`<div style="${k==4?'grid-column:1/3':''};display:flex;flex-direction:column;min-height:0">${fig(O+i,t,'grow','')}<div class="cap"><b style="color:var(--red)">${t}</b></div></div>`).join('')}</div>`),{toc:'매스 프로세스'}));
add(Object.assign(P('orbit','MATERIAL : RED BRICK',OD,`<div class="g2" style="height:280px">${fig(O+'13_material_red_brick.jpg','붉은 벽돌','tape')}${fig(O+'14_detail_honeycomb_screen.jpg','영롱쌓기 스크린','tape')}</div>
<div><h3 style="color:var(--red)">IDENTITY : Red Brick</h3><p>시간이 흐를수록 고풍스러운 깊이를 더하는 붉은 벽돌은, 비혈연 공동체의 관계가 층층이 쌓여가는 시간의 적층과 따뜻한 궤도의 정체성을 상징한다.</p></div>
<div><h3 style="color:var(--red)">DETAIL : Honeycomb Screen (영롱쌓기)</h3><p>도로변 2층 매스에 적용된 이중 외피(Double Skin) 시스템.</p><ul><li><b>Block In (차단):</b> 외부 시선은 벽돌 스크린에 막혀 프라이버시를 완벽하게 보호함.</li><li><b>View Out (조망):</b> 내부에서는 벽돌 틈 사이로 답답함 없이 외부 풍경을 조망함.</li></ul></div>`),{toc:'재료 : Red Brick'}));
add(Object.assign(P('orbit','DRAWINGS · 배치도',OD,`${fig(O+'15_site_plan.jpg','배치도','grow')}<div class="cap">배치도</div>`),{toc:'도면 — 배치도 · 평면도'}));
add(P('orbit','DRAWINGS · 1층 평면도',OD,`${fig(O+'16_floor_plan_1F.jpg','1층 평면도','grow')}<div class="cap">1층 평면도</div>`));
add(P('orbit','DRAWINGS · 2층 평면도',OD,`${fig(O+'17_floor_plan_2F.jpg','2층 평면도','grow')}<div class="cap">2층 평면도</div>`));
add(Object.assign(P('orbit','DRAWINGS · 입면도',OD,`${[['18_elevation_front.jpg','정면도'],['19_elevation_rear.jpg','후면도']].map(([i,t])=>`<div style="display:flex;flex-direction:column;flex:1;min-height:0">${fig(O+i,t,'grow')}<div class="cap">${t}</div></div>`).join('')}`),{toc:'도면 — 입면 · 단면'}));
add(P('orbit','DRAWINGS · 입면도',OD,`${[['20_elevation_right.jpg','우측면도'],['21_elevation_left.jpg','좌측면도']].map(([i,t])=>`<div style="display:flex;flex-direction:column;flex:1;min-height:0">${fig(O+i,t,'grow')}<div class="cap">${t}</div></div>`).join('')}`));
add(P('orbit','DRAWINGS · 단면도',OD,`${[['22_section_AA.jpg',"단면도 A-A'"],['23_section_BB.jpg',"단면도 B-B'"]].map(([i,t])=>`<div style="display:flex;flex-direction:column;flex:1;min-height:0">${fig(O+i,t,'grow')}<div class="cap">${t}</div></div>`).join('')}`));
add(Object.assign(P('orbit','VISUALIZATION · 3D Modeling',OD,`<div class="g2 grow" style="grid-template-rows:1fr 1fr">${[['24_model_exterior_1.jpg','Exterior'],['25_model_exterior_2.jpg','Exterior'],['26_model_interior_1.jpg','Interior'],['27_model_interior_2.jpg','Interior']].map(([i,t])=>`<div style="display:flex;flex-direction:column;min-height:0">${fig(O+i,t,'grow cover')}<div class="cap">${t}</div></div>`).join('')}</div>`),{toc:'3D 모델링 · 렌더링'}));
add({sec:'orbit',html:`<div class="pg bleed">${fig(O+'28_render_library_screen.jpg','렌더링','cover')}</div>`});
add(P('orbit','VISUALIZATION · Rendering',OD,`${fig(O+'29_render_atrium_view.jpg','렌더링','grow cover')}${fig(O+'30_render_sunken_living.jpg','렌더링','grow cover')}`));

/* ---------- 02 LANDSCAPE OF COEXISTENCE ---------- */
const V='style="--sc:var(--viv)"';
add({sec:'coex',divider:true,html:`<div class="pg divider" style="--sc:var(--viv)"><div class="num">02</div><div><h2>LANDSCAPE OF COEXISTENCE<small>공존의 풍경화 — 각자의 공간, 하나의 지붕</small></h2><p class="meta" style="margin-top:18px">Public · 2026.Fall · 2학년 2학기</p></div></div>`});
add({sec:'coex',toc:'공존의 풍경화 — 표지',html:`<div class="pg bleed">${fig(C+'00_main_render.jpg','공존의 풍경화 메인 렌더','cover')}<div class="over"><p style="font-size:14px;opacity:.9">공존하기에 발생하는 갈등을, 공간으로 해결할 수 있는가?</p><h2>LANDSCAPE OF COEXISTENCE<small>네 세대가 같은 나무를 바라보는 소규모 복합문화시설 · 설계 스튜디오 · 2025135027 유시윤</small></h2></div></div>`});
add(Object.assign(P('coex','PROJECT DATA',CD,`<h2 ${V} style="--sc:var(--viv);margin:16px 0 10px">각자의 공간,<br>하나의 지붕</h2>
<table style="font-size:13px">${[['대지위치','경기도 성남시 분당구 정자동 219-1, 219-2'],['지역·지구','근린상업지역, 지구단위계획구역'],['주용도','소규모 공공 복합문화시설'],['대지면적','1,448㎡'],['건축면적','551㎡ (지붕 수평투영 기준)'],['건폐율','38.1%'],['연면적','2,387㎡ (지상 1,133㎡ + 지하 1,254㎡)'],['용적률','78.2% (지상층 연면적 기준)'],['규모','지하 1층, 지상 4층'],['최고높이','25.34m']].map(r=>`<tr><th style="width:90px">${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`),{toc:'Project Data'}));
add(Object.assign(P('coex','01 WHO LIVES HERE · 동네의 얼굴',CD,`${fig(C+'01_who_lives_here.jpg','대지 300m 세대 분포','','height:250px')}
<table><tr><th>세대</th><th class="n">대지 300m</th><th class="n">정자3동</th></tr>${[['10~19세','11%','12%'],['20~39세','30%','27%'],['40~59세','36%','38%'],['60세 이상','23%','23%']].map(r=>`<tr><td>${r[0]}</td><td class="n"><b>${r[1]}</b></td><td class="n">${r[2]}</td></tr>`).join('')}</table>
<p class="xs">예상: 전원마을 = 노년층의 동네 (60+ 중심) ※ 조사 전 가정 — 실제 수치 아님 · 자료: SGIS 통계지리정보서비스(국가데이터처) — 대지 반경 300m 집계구 기준</p>
<p class="note">→ 한 세대를 위한 시설이 아니라, 모두가 들르는 동네의 거점이 필요하다</p>`),{toc:'01 Who Lives Here'}));
add(Object.assign(P('coex','02 CONFLICT · 세대 갈등',CD,`<p>카페는 가장 흔한 공공의 거실이지만, 이제는 나이로 사람을 가른다. 아이는 노키즈존에서, 노인은 노시니어존에서 돌아선다.</p>
<table>${[['2017','국가인권위원회','노키즈존 운영은 나이를 이유로 한 차별'],['2023','노키즈존','전국 500곳 이상 (노키즈존 지도 기준)'],['2023.05','주택가 카페',"'노시니어존 60세 이상 출입제한'"],['2024.05','제천 공공 수영장','개장 직후 노시니어존 도입 요구']].map(r=>`<tr><td class="n" style="text-align:left"><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>
<div style="margin-top:18px" ${V}><div class="big">71.8%</div><p style="font:700 18px/1.4 'IBM Plex Sans KR';margin-top:8px">국민 10명 중 7명은 세대 간 갈등이 심각하다고 본다.</p><p class="xs" style="margin-top:4px">국민통합위원회「5대 사회갈등 국민인식조사」(2025.11~12 조사, 18세 이상 7,000명)</p></div>
<p class="xs" style="margin-top:auto">출처: 국가인권위원회 판단(2017, 아시아경제 2019.9.5) · 서울신문 2024.12.9 · 서울신문 2023.5.9 · 아시아경제 2024.5.15 · 헤럴드경제 2026.2.10</p>`),{toc:'02 Conflict'}));
add(Object.assign(P('coex','03 FROM CONFLICT TO DISTANCE',CD,`<p class="xs">섞는 대신, 같은 풍경을 바라보게</p>${fig(C+'03_conflict_to_distance.jpg','갈등에서 거리로','','height:190px')}
<div class="g3 sm"><div><h3>갈등</h3>선택권 없는 근접 — 시선이 닿고 마찰이 생긴다</div><div><h3>배제</h3>노키즈존 · 노시니어존 — 입구에서 나이로 돌려보낸다</div><div><h3 style="color:var(--viv)">공존</h3>인사할 의무 없는 거리에서 같은 풍경을 겪는다 → 거리를 각자 고른다</div></div>
<div style="margin-top:12px;border-top:1px solid var(--rule);padding-top:14px"><b style="font:700 12px Archivo;letter-spacing:.06em;color:var(--viv)">04 LANDSCAPE OF COEXISTENCE · 공존의 풍경화</b>
<p style="font:700 19px/1.45 'IBM Plex Sans KR';margin:8px 0">나무를 바라보면, 그 너머로 다른 세대의 자연스러운 일상이 보인다.</p>
<p>공존은 섞임이 아니라 함께 있음이다. 낯선 타인은 다가가면 부담이 되지만, 한 걸음 떨어져 보면 풍경이 된다. 공존의 풍경화는 각자의 삶이 서로의 배경이 되어, 하나의 그림 안에 나란히 놓이는 장면이다.</p></div>`),{toc:'03 · 04 Conflict to Distance'}));
add(Object.assign(P('coex','05 CONTEXT · 06 SITE ANALYSIS',CD,`<p class="xs">낮아지는 도시 스카이라인을 잇는 지붕</p>${fig(C+'05_context.jpg','도시 스카이라인','','height:150px')}
<p class="sm"><b>서측 약 +25m → 동측으로 낮아지는 곡면 지붕</b> — 아파트와 주택지의 스케일을 잇는다</p>
${fig(C+'06_site_analysis.jpg','대지 분석','grow')}
<div class="g2 sm"><div><h3>1 주변 시설 · 보행</h3>→ 북측 필로티 + 보이드 마당을 지나는 남북 관통 보행로</div><div><h3>2 일조 · 바람</h3>→ 유리면 · 테라스는 보이드와 남동측으로 연다</div></div>`),{toc:'05 Context · 06 Site Analysis'}));
add(Object.assign(P('coex','07 SITE PLAN',CD,`<p class="xs">남북으로 관통하는 보행, 가운데 보이드와 나무</p>${fig(C+'07_site_plan.jpg','배치도','grow')}
<p class="xs">지붕 등고선 0.5m (진한 선 2.5m)</p>`),{toc:'07 Site Plan'}));
add(Object.assign(P('coex','08 STRATEGY · 시선 전략',CD,`<p class="quote" ${V}>Triangulation — the process by which some external stimulus provides a linkage between people and prompts strangers to talk to each other as if they were not. — William H. Whyte</p>
<p><b>→ 이 건물에서는 나무가 그 외부 자극이다. 눈을 마주칠 부담 대신, 같은 것을 보고 있다는 감각.</b></p>
${fig(C+'08_strategy.jpg','거리 다이어그램','','height:90px')}
<h3>보이드는 인사하지 않아도 되는 거리</h3>
<table><tr><td class="n" style="text-align:left">0m</td><td>친밀 · 개인</td></tr><tr><td class="n" style="text-align:left">1.2m</td><td>사회적</td></tr><tr><td class="n" style="text-align:left">3.7m</td><td>공적 (근)</td></tr><tr><td class="n" style="text-align:left">7.6m</td><td>공적 (원) — 관여할 의무가 없다</td></tr></table>
<p class="sm">나무 아래 마당 1~3m — 다가가기는 선택 · <b style="color:var(--viv)">방 ↔ 방 10.7~13.5m</b></p>`),{toc:'08 Strategy'}));
add(Object.assign(P('coex','09 SEPARATE PATHS, SHARED VIEW',CD,`<p class="xs">각자의 공간, 중심의 공유</p>${fig(C+'09_separate_paths.jpg','단면 다이어그램','grow')}
<h3>거리를 고른다</h3><div class="g3 sm"><div><b>1. 실내</b><br>유리 너머로 본다</div><div><b>2. 문턱(테라스)</b><br>나와서 기대어 본다</div><div><b>3. 나무 아래 마당</b><br>가까이 다가간다</div></div>`),{toc:'09 Separate Paths, Shared View'}));
add(Object.assign(P('coex','10 MASS PROCESS',CD,`<p class="xs">분리는 매스가, 공존은 지붕과 보이드가</p>${fig(C+'10_mass_process.jpg','매스 프로세스','','height:200px')}
<ol class="steps" ${V}><li><span><b>최대 볼륨</b> — 건축 가능 영역</span></li><li><span><b>비운다</b> — 가운데 보이드, 북측 필로티</span></li><li><span><b>나눈다</b> — 세대별 볼륨</span></li><li><span><b>덮는다</b> — 각자의 방, 하나의 지붕 아래</span></li><li><span><b>연다</b> — 문턱 1.5m · 통유리</span></li></ol>`),{toc:'10 Mass Process'}));
add(Object.assign(P('coex','11 ZONING',CD,`<p class="xs">층마다 다른 세대, 가운데 하나의 보이드</p>${fig(C+'11_zoning.jpg','조닝 다이어그램','grow')}
<h3>각자의 공간, 하나의 지붕 — 세 가지 장치</h3><div class="g3 sm"><div><b style="color:var(--viv)">영역의 구분</b><br>세대별 주점유 영역을 층과 레벨로 나눈다</div><div><b style="color:var(--viv)">시선의 중심 공유</b><br>서로가 아니라 가운데 나무를 본다</div><div><b style="color:var(--viv)">일상의 배경화</b><br>다른 세대가 마찰이 아닌 살아가는 풍경이 된다</div></div>`),{toc:'11 Zoning'}));
add(Object.assign(P('coex','12 PROGRAM',CD,`<p class="xs">공용실, 시간대별 공간의 주인</p>
<table style="font-size:12px"><tr><th>공용실</th><th><span class="swatch" style="background:#6f8f7a"></span>09–12시<br><span class="xs">60대 이상</span></th><th><span class="swatch" style="background:#6c7fa6"></span>12–16시<br><span class="xs">40·50대</span></th><th><span class="swatch" style="background:#c4a86a"></span>16–19시<br><span class="xs">10대</span></th><th><span class="swatch" style="background:#c08a85"></span>19–22시<br><span class="xs">20·30대</span></th></tr>
${[['공공 라운지 1F','산책 후 모임','하원 대기','방과 후 쉼','퇴근길 카페'],['동호회실 B 2F','동아리','학부모 모임','동아리','스터디'],['공방·메이커 B1','목공·바느질','생활 공예','메이커 수업','개인 작업'],['선큰 라운지 B1','등원 후 모임','영화·강좌','아지트','공연·네트워킹'],['다목적 운동실 B1','체조·요가','필라테스','댄스','운동'],['밴드 연습실 B1','—','합창·악기','밴드','합주']].map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>
<p class="note">세대별 방은 코어 1·2로 따로 오르고, 아래층 공용실은 시간을 나눠 쓴다.</p>`),{toc:'12 Program'}));
add(Object.assign(P('coex','13 DETAIL · 화분상세도 지붕상세도',CD,`${fig(C+'13_detail.jpg','상세도','','height:220px')}
<div class="g2 sm"><div><h3>보이드 화분 단면 상세</h3><p class="xs">나무 한 그루가 서는 인공지반</p><ul><li>① 보이드 교목 H11m</li><li>화분 벽 t460 – 걸터앉는 높이 +450</li><li>뿌리분 고정 – 각재·와이어·앵커</li><li>② 흙 1,500 (자연토 600 + 경량토 900)</li><li>③ 배수층 + 방수층 t100</li><li>④ 전이판 t650 → 지하 기둥</li></ul></div>
<div><h3>곡면 지붕 단면 상세</h3><p class="xs">하나의 지붕, 네 겹 (위 → 아래)</p><ul><li>① 금속 패널 + 투습방수</li><li>② 바탕판 t18 + 단열 t200 + 데크 H70</li><li>알루미늄 하지 50</li><li>③ 철골 리브 350×100 @2,670</li><li>④ 목재 띠 220×30 @260 (천장)</li></ul></div></div>`),{toc:'13 Detail'}));
add(Object.assign({sec:'coex',html:`<div class="pg bleed">${fig(C+'r1_void_interior.jpg','보이드 실내 렌더','cover')}</div>`},{toc:'Perspective'}));
add(P('coex','PERSPECTIVE',CD,`${fig(C+'r2_void_courtyard.jpg','렌더','grow cover')}${fig(C+'r3_pilotis_library.jpg','렌더','grow cover')}`));
const plan=(i,f,fl,rooms)=>`<div style="display:flex;flex-direction:column;min-height:0;flex:1"><div class="cap" style="margin:0 0 4px"><b style="color:var(--viv)">${f}</b> FL ${fl}</div>${fig(C+i,f+' 평면도','grow')}<p class="xs" style="margin-top:4px">${rooms}</p></div>`;
add(Object.assign(P('coex','14 FLOOR PLAN · S=1/400',CD,`<div class="g2 grow">${plan('14a_plan_B1.jpg','B1','-4.4','22 밴드 연습실 1·2 / 23 주차 14대 / 24 다목적 운동실 / 25 선큰 라운지 / 26 공방·메이커스페이스')}${plan('14b_plan_1F.jpg','1F','±0.0','17 어린이 도서관 / 18 60+ 재능공유 1 / 19 필로티 / 20 조별 1·2·3 / 21 공공 라운지')}</div>`),{toc:'14 Floor Plan'}));
add(P('coex','14 FLOOR PLAN · S=1/400',CD,`<div class="g2 grow">${plan('14c_plan_2F.jpg','2F','+4.5','11 4050 개인 공간 / 12 60+ 생활체육실 / 13 60+ 재능공유 2 / 14 동호회실 B / 15 10대 라운지 2 / 16 10대 라운지')}${plan('14d_plan_3F.jpg','3F','+8.1','5 협업 1 / 6 공용 테라스 / 7 60+ 옥상 마당 / 8 협업 2 / 9 2030 회의실 / 10 2030 집중석')}</div>`));
add(P('coex','14 FLOOR PLAN · S=1/400',CD,`<div class="g2 grow">${plan('14e_plan_4F.jpg','4F','+11.7','1 도서관동 옥상 마당 / 2 문턱 테라스 / 3 옥상 마당 (코어1 쪽) / 4 2030 휴게공간')}${plan('14f_plan_RF.jpg','RF','+15.3','27 설비 (실외기·환기) + 계단실')}</div>`));
add(Object.assign(P('coex',"15 SECTION · E-E′ 남북 단면 · S=1/250",CD,`${fig(C+'15_section_EE.jpg','E-E′ 남북 단면도','grow')}`),{toc:'15 Section'}));
add(Object.assign(P('coex','16 ELEVATION · S=1/250',CD,`<div style="display:flex;flex-direction:column;flex:1;min-height:0">${fig(C+'16a_elev_east.jpg','동측 입면도','grow')}<div class="cap">EAST ELEVATION 동측 입면</div></div><div style="display:flex;flex-direction:column;flex:1;min-height:0">${fig(C+'16b_elev_south.jpg','남측 입면도','grow')}<div class="cap">SOUTH ELEVATION 남측 입면</div></div>`),{toc:'16 Elevation'}));

/* ---------- 03 3D ---------- */
add({sec:'model',divider:false,toc:'3D 모델 — 돌려보기 · 잘라보기',html:`<div class="pg" style="--sc:#6f8db3"><div class="head"><b>03 3D MODEL</b><span class="hand">drag to rotate</span></div><div class="body" id="m-ctrl" style="gap:14px">
<h2 style="color:var(--ink)">3D Model<small>마우스로 돌리고, 휠로 확대하고, 높이로 잘라 실내를 봐요.</small></h2>
<div><div class="xs">모델</div><div class="seg" id="m-pick"><button data-m="orbit" class="on">ORBIT</button><button data-m="coex">공존의 풍경화</button></div></div>
<div><h3 id="m-title"></h3><p class="sm" id="m-desc"></p></div>
<dl class="kv" id="m-facts"></dl>
<div><div class="xs">SECTION VIEW · 높이로 자르기</div><div class="seg" id="m-cuts" style="margin-top:6px"></div>
<input type="range" id="m-range" step="0.1" aria-label="자르는 높이"><div class="xs" id="m-hv"></div></div>
<div class="seg"><button id="m-rot" class="on">Auto Rotate</button><button id="m-reset">Reset View</button></div>
</div><div class="foot"><span></span><span class="pnum"></span></div></div>`});
add({sec:'model',html:`<div class="pg" style="padding:30px"><div class="viewer noflip" id="viewer"><div class="msg" id="m-msg">모델 불러오는 중…</div></div></div>`});

/* ---------- 04 ABOUT ---------- */
add({sec:'about',toc:'About · Contact',html:`<div class="pg"><div class="head"><b>04 ABOUT</b><span class="hand">contact</span></div><div class="body" style="gap:16px">
<div class="hand" style="font-size:44px;color:var(--red)">유시윤</div>
<p style="font-weight:600">신구대학교 건축학과<br><span class="xs">Architecture Student, Shingu University</span></p>
<p>"공존하기 때문에 발생하는 문제를 공간으로 해결할 수 있는가?" — 서로 다른 사람들이 부딪히지 않고 함께 사는 방법을 공간으로 고민하는 신구대학교 건축학과 유시윤의 포트폴리오입니다.</p>
<h3>디지털 툴체인</h3>
<table><tr><th>01. Modeling</th><td>Rhino</td><td class="xs">도면 선 추출</td></tr><tr><th>02. Rendering</th><td>D5 Render / Lumion</td><td class="xs">공간 렌더링 및 시각화</td></tr><tr><th>03. Presentation</th><td>Illustrator · Photoshop · PowerPoint</td><td class="xs">패널 레이아웃 및 프레젠테이션</td></tr></table>
<h3>Contact</h3><p class="sm">GitHub — <a href="https://github.com/jeikeuekeu-collab/archAI">github.com/jeikeuekeu-collab/archAI</a></p>
</div><div class="foot"><span></span><span class="pnum"></span></div></div>`});
add({sec:'about',html:`<div class="pg" style="justify-content:center;align-items:center;text-align:center"><div class="hand" style="font-size:30px;color:var(--mute)">to be continued…</div><p class="xs" style="margin-top:10px">© 2026 유시윤 · Architecture Diary</p></div>`});
add({sec:'end',hard:true,html:`<div class="pg leather back-leather"><div class="stitch"></div><div class="emb" style="top:auto;bottom:60px"><i>ARCHI DIARY · 2025–26</i></div></div>`});
